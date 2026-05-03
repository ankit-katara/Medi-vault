import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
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

const normalizePublicKey = (value) => {
  if (!value) return null;
  const cleaned = value.replace(/\\n/g, '\n').trim().replace(/^"|"$/g, '');
  const pemMatch = cleaned.match(
    /-----BEGIN ([^-]+)-----([\s\S]+?)-----END \1-----/
  );
  const header = pemMatch?.[1] || 'PUBLIC KEY';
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

const DEFAULT_GEMINI_MODEL = 'gemini-2.5-flash';
const GEMINI_FALLBACK_MODELS = ['gemini-2.5-flash', 'gemini-2.0-flash', 'gemini-1.5-flash'];

const withApiKey = (baseUrl, key) => {
  if (baseUrl.includes('key=')) return baseUrl;
  const separator = baseUrl.includes('?') ? '&' : '?';
  return `${baseUrl}${separator}key=${encodeURIComponent(key)}`;
};

const buildGeminiUrlForModel = (model) => {
  const configuredUrl = process.env.GEMINI_VERIFY_URL?.trim();
  if (configuredUrl?.includes('/models/') && configuredUrl.includes(':generateContent')) {
    return configuredUrl.replace(/\/models\/[^/:?]+:generateContent/, `/models/${model}:generateContent`);
  }

  const fallbackBase =
    'https://generativelanguage.googleapis.com/v1beta/models';
  return `${fallbackBase}/${encodeURIComponent(model)}:generateContent`;
};

const parseGeminiJson = (text) => {
  if (!text) return null;

  const trimmed = String(text).trim();
  try {
    return JSON.parse(trimmed);
  } catch (error) {
    // Continue with fallback parsing.
  }

  const fenceMatch = trimmed.match(/```(?:json)?\s*([\s\S]*?)\s*```/i);
  if (fenceMatch?.[1]) {
    try {
      return JSON.parse(fenceMatch[1]);
    } catch (error) {
      // Continue with brace extraction.
    }
  }

  const firstBrace = trimmed.indexOf('{');
  const lastBrace = trimmed.lastIndexOf('}');
  if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
    const candidate = trimmed.slice(firstBrace, lastBrace + 1);
    try {
      return JSON.parse(candidate);
    } catch (error) {
      return null;
    }
  }

  return null;
};

const verifyWithGemini = async (base64Data, mimeType) => {
  const key = process.env.GEMINI_API_KEY;
  if (!key) {
    throw new Error('GEMINI_API_KEY is not configured');
  }

  const configuredModel = (process.env.GEMINI_MODEL || '').trim();
  const modelCandidates = Array.from(
    new Set([configuredModel || DEFAULT_GEMINI_MODEL, ...GEMINI_FALLBACK_MODELS])
  );

  const prompt = [
    'You are verifying whether an uploaded file is a medical record.',
    'Return ONLY strict JSON with this exact shape:',
    '{"is_medical_record": boolean, "confidence": number, "reason": string}',
    'Classify true for doctor prescriptions, lab reports, discharge summaries, scans, hospital slips.',
    'Classify false for selfies, random photos, non-medical documents, invoices, screenshots unrelated to healthcare.',
  ].join('\n');

  let lastError = 'Unknown Gemini error';
  for (const model of modelCandidates) {
    const url = withApiKey(buildGeminiUrlForModel(model), key);

    const resp = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': key,
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              { text: prompt },
              {
                inline_data: {
                  mime_type: mimeType || 'application/octet-stream',
                  data: base64Data,
                },
              },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.0,
          responseMimeType: 'application/json',
        },
      }),
    });

    const text = await resp.text();
    if (!resp.ok) {
      const notFoundModel =
        resp.status === 404 ||
        text.includes('is not found') ||
        text.includes('NOT_FOUND');

      if (notFoundModel) {
        lastError = `Model ${model} unavailable: ${text.slice(0, 240)}`;
        continue;
      }

      throw new Error(`Gemini API error (${model}): ${resp.status} ${text.slice(0, 300)}`);
    }

    let outer = {};
    try {
      outer = text ? JSON.parse(text) : {};
    } catch (err) {
      throw new Error(`Gemini response parse failed: ${text.slice(0, 300)}`);
    }

    const responseText =
      outer?.candidates?.[0]?.content?.parts
        ?.map((part) => part?.text || '')
        .join('\n')
        .trim() || '';

    const json = parseGeminiJson(responseText);
    if (!json) {
      throw new Error(`Gemini classification JSON missing or invalid: ${responseText.slice(0, 300)}`);
    }

    const isMedical = Boolean(json.is_medical_record);
    return { ok: isMedical, details: { ...json, model_used: model } };
  }

  throw new Error(`No supported Gemini model available. Last error: ${lastError}`);
};

export async function POST(req) {
  try {
    const formData = await req.formData();
    const file = formData.get('file');
    const publicKey = normalizePublicKey(
      getPemValue(process.env.SERVER_PUBLIC_KEY_PEM, 'SERVER_PUBLIC_KEY_PEM_FILE')
    );

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    if (!publicKey) {
      return NextResponse.json({ error: 'SERVER_PUBLIC_KEY_PEM is missing' }, { status: 500 });
    }

    let publicKeyObject;
    try {
      publicKeyObject = crypto.createPublicKey(publicKey);
    } catch (error) {
      return NextResponse.json(
        { error: 'Invalid SERVER_PUBLIC_KEY_PEM', detail: error.message },
        { status: 500 }
      );
    }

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

    if (!p_email) {
      return NextResponse.json({ error: 'Email not available for your account' }, { status: 400 });
    }

    const fileName = typeof file?.name === 'string' && file.name.trim()
      ? file.name.trim()
      : 'record.bin';
    const mimeType = typeof file?.type === 'string' && file.type.trim()
      ? file.type.trim()
      : 'application/octet-stream';
    const buffer = Buffer.from(await file.arrayBuffer());

    // Run Gemini verification before encrypting/saving. Expect environment:
    // GEMINI_VERIFY_URL and GEMINI_API_KEY. The endpoint must return JSON with
    // { is_medical_record: boolean, confidence?: number, ... }
    try {
      const base64Raw = buffer.toString('base64');
      const verify = await verifyWithGemini(base64Raw, mimeType);
      if (!verify.ok) {
        return NextResponse.json(
          { error: 'Upload rejected', detail: 'File not recognized as a medical record', verification: verify.details },
          { status: 422 }
        );
      }
    } catch (err) {
      return NextResponse.json({ error: 'Verification failed', detail: err.message }, { status: 500 });
    }

    const aesKey = crypto.randomBytes(32);
    const iv = crypto.randomBytes(12);
    const cipher = crypto.createCipheriv('aes-256-gcm', aesKey, iv);
    const encryptedBuffer = Buffer.concat([cipher.update(buffer), cipher.final()]);
    const authTag = cipher.getAuthTag();

    const encryptedKey = crypto.publicEncrypt(
      {
        key: publicKeyObject,
        padding: crypto.constants.RSA_PKCS1_OAEP_PADDING,
        oaepHash: 'sha256',
      },
      aesKey
    );

    const base64File = `data:application/octet-stream;base64,${encryptedBuffer.toString('base64')}`;

    const result = await cloudinary.uploader.upload(base64File, {
      folder: 'vault-uploads',
      resource_type: 'raw',
    });

    await connectToDb();
    const now = new Date();
    const iso = now.toISOString();
    const record = await PatientRecord.create({
      p_email,
      img_id: result.public_id,
      file_name: fileName,
      mime_type: mimeType,
      encr_aes_key: encryptedKey.toString('base64'),
      aes_iv: iv.toString('base64'),
      aes_tag: authTag.toString('base64'),
      date: iso.slice(0, 10),
      time: iso.slice(11, 19),
    });

    return NextResponse.json(
      {
        success: true,
        data: {
          recordId: record._id,
          img_id: result.public_id,
          url: result.secure_url,
        },
      },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json({ error: 'Upload failed', detail: err.message }, { status: 500 });
  }
}
