import { NextResponse } from 'next/server';
import { clerkClient, getAuth } from '@clerk/nextjs/server';
import { connectToDb } from '@/lib/db';
import PatientRecord from '@/models/PatientRecord';

export const runtime = 'nodejs';

const getClerkUser = async (userId) => {
  const client = typeof clerkClient === 'function' ? await clerkClient() : clerkClient;
  if (!client?.users?.getUser) {
    throw new Error('Clerk client is not available');
  }
  return client.users.getUser(userId);
};

export async function GET(req) {
  try {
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

    await connectToDb();
    const records = await PatientRecord.find({ p_email })
      .sort({ createdAt: -1 })
      .select('img_id file_name mime_type date time createdAt');

    return NextResponse.json({ success: true, data: records }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal Server Error', detail: error.message },
      { status: 500 }
    );
  }
}
