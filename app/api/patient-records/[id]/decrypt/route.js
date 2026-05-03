import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import mongoose from 'mongoose';
import { v2 as cloudinary } from 'cloudinary';
import { NextResponse } from 'next/server';
import { clerkClient, getAuth } from '@clerk/nextjs/server';
import { connectToDb } from '@/lib/db';
import PatientRecord from '@/models/PatientRecord';

export const runtime = 'nodejs';

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.CLOUD_API_KEY,
  api_secret: process.env.CLOUD_API_SECRET,
});

const getClerkUser = async (userId) => {
  const client = typeof clerkClient === 'function' ? await clerkClient() : clerkClient;
  if (!client?.users?.getUser) {
    throw new Error('Clerk client is not available');
  }
  return client.users.getUser(userId);
};

const normalizePrivateKey = (value) => {
  if (!value) return null;
  const cleaned = value.replace(/\\n/g, '\n').trim().replace(/^"|"$/g, '');
  const pemMatch = cleaned.match(
    /-----BEGIN ([^-]+)-----([\s\S]+?)-----END \1-----/
  );
  const header = pemMatch?.[1] || 'PRIVATE KEY';
  const body = (pemMatch?.[2] || cleaned).replace(/\s+/g, '');
  const wrapped = body.match(/.{1,64}/g)?.join('\n');
  if (!wrapped) return null;
  return `-----BEGIN ${header}-----\n${wrapped}\n-----END ${header}-----`;
};

const readPemFile = (filePath) => {
  const resolved = path.isAbsolute(filePath)
    ? filePath
    : path.join(process.cwd(), filePath);
  return fs.readFileSync(resolved, 'utf8');
};

const getPemValue = (envValue, fileEnvName) => {
  const filePath = process.env[fileEnvName];
  if (filePath) return readPemFile(filePath);
  if (envValue?.startsWith('file:')) return readPemFile(envValue.slice(5));
  return envValue || null;
};

export async function GET(req, { params }) {
  try {
    const { id } = params;
    const { searchParams } = new URL(req.url);
    const inline = searchParams.get('inline') === '1';

    const { userId } = getAuth(req);
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const user = await getClerkUser(userId);
    const primaryEmail =
      user.emailAddresses?.find(
        (email) => email.id === user.primaryEmailAddressId
      )?.emailAddress || user.emailAddresses?.[0]?.emailAddress || '';
    const p_email = primaryEmail.toLowerCase();
    const role = user?.publicMetadata?.role || '';

    if (!p_email) {
      return NextResponse.json({ error: 'Email not available for your account' }, { status: 400 });
    }

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: 'Invalid id' }, { status: 400 });
    }

    await connectToDb();
    const record = await PatientRecord.findById(id);

    if (!record) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 });
    }

    if (role !== 'doctor' && record.p_email !== p_email) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    if (!record.img_id) {
      return NextResponse.json({ error: 'Missing file reference' }, { status: 400 });
    }

    const privateKey = normalizePrivateKey(
      getPemValue(process.env.SERVER_PRIVATE_KEY_PEM, 'SERVER_PRIVATE_KEY_PEM_FILE')
    );
    if (!privateKey) {
      return NextResponse.json({ error: 'SERVER_PRIVATE_KEY_PEM is missing' }, { status: 500 });
    }

    let privateKeyObject;
    try {
      privateKeyObject = crypto.createPrivateKey(privateKey);
    } catch (error) {
      return NextResponse.json(
        { error: 'Invalid SERVER_PRIVATE_KEY_PEM', detail: error.message },
        { status: 500 }
      );
    }

    const fileUrl = cloudinary.url(record.img_id, {
      resource_type: 'raw',
      secure: true,
    });

    const encryptedResponse = await fetch(fileUrl);
    if (!encryptedResponse.ok) {
      return NextResponse.json({ error: 'Encrypted file not found' }, { status: 404 });
    }

    const encryptedBuffer = Buffer.from(await encryptedResponse.arrayBuffer());
    const aesKey = crypto.privateDecrypt(
      {
        key: privateKeyObject,
        padding: crypto.constants.RSA_PKCS1_OAEP_PADDING,
        oaepHash: 'sha256',
      },
      Buffer.from(record.encr_aes_key, 'base64')
    );

    const decipher = crypto.createDecipheriv(
      'aes-256-gcm',
      aesKey,
      Buffer.from(record.aes_iv, 'base64')
    );
    decipher.setAuthTag(Buffer.from(record.aes_tag, 'base64'));

    const decryptedBuffer = Buffer.concat([
      decipher.update(encryptedBuffer),
      decipher.final(),
    ]);

    const rawFileName = record.file_name || `record-${record._id}`;
    const safeFileName = rawFileName.replace(/"/g, '');
    const mimeType = record.mime_type || 'application/octet-stream';

    const dispositionType = inline ? 'inline' : 'attachment';

    return new Response(decryptedBuffer, {
      status: 200,
      headers: {
        'Content-Type': mimeType,
        'Content-Disposition': `${dispositionType}; filename="${safeFileName}"`,
      },
    });
  } catch (err) {
    return NextResponse.json({ error: 'Decrypt failed', detail: err.message }, { status: 500 });
  }
}
