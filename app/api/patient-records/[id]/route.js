import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import { v2 as cloudinary } from 'cloudinary';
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

export async function DELETE(req, { params }) {
	try {
		const { userId } = getAuth(req);
		if (!userId) {
			return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
		}

		const { id } = params;
		if (!mongoose.Types.ObjectId.isValid(id)) {
			return NextResponse.json({ error: 'Invalid id' }, { status: 400 });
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
		const record = await PatientRecord.findById(id);

		if (!record) {
			return NextResponse.json({ error: 'Not found' }, { status: 404 });
		}

		if (record.p_email !== p_email) {
			return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
		}

		if (record.img_id) {
			await cloudinary.uploader.destroy(record.img_id, { resource_type: 'raw' });
		}

		await PatientRecord.findByIdAndDelete(id);

		return NextResponse.json({ success: true }, { status: 200 });
	} catch (error) {
		return NextResponse.json(
			{ error: 'Delete failed', detail: error.message },
			{ status: 500 }
		);
	}
}
