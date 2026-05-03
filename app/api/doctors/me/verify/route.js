import { NextResponse } from "next/server";
import { clerkClient, getAuth } from "@clerk/nextjs/server";
import { connectToDb } from "@/lib/db";
import Doctor from "@/models/Doctor";

export const runtime = "nodejs";

const getClerkClient = async () => {
  const client = typeof clerkClient === "function" ? await clerkClient() : clerkClient;
  if (!client?.users?.getUser) {
    throw new Error("Clerk client is not available");
  }
  return client;
};

const getPrimaryEmail = (user) => {
  return (
    user.emailAddresses?.find(
      (email) => email.id === user.primaryEmailAddressId
    )?.emailAddress || user.emailAddresses?.[0]?.emailAddress || ""
  );
};

export async function POST(req) {
  try {
    const { userId } = getAuth(req);
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const client = await getClerkClient();
    const user = await client.users.getUser(userId);
    const email = getPrimaryEmail(user).toLowerCase();

    await connectToDb();
    const doctor = await Doctor.findOne({
      $or: [{ clerk_user_id: userId }, { d_email: email }],
    });

    if (!doctor) {
      return NextResponse.json({ error: "Doctor profile not found" }, { status: 404 });
    }

    if (doctor.verification_status === "verified") {
      return NextResponse.json({ success: true, status: "verified" }, { status: 200 });
    }

    await Doctor.findByIdAndUpdate(doctor._id, { verification_status: "pending" });

    return NextResponse.json({ success: true, status: "pending" }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: "Verification failed", detail: error.message },
      { status: 500 }
    );
  }
}
