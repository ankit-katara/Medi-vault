import { NextResponse } from "next/server";
import { clerkClient, getAuth } from "@clerk/nextjs/server";
import { connectToDb } from "@/lib/db";
import Patient from "@/models/Patient";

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

export async function GET(req) {
  try {
    const { userId } = getAuth(req);
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const client = await getClerkClient();
    const user = await client.users.getUser(userId);
    const email = getPrimaryEmail(user).toLowerCase();

    await connectToDb();
    const patient = await Patient.findOne({
      $or: [{ clerk_user_id: userId }, { p_email: email }],
    });

    if (!patient) {
      return NextResponse.json({ error: "Patient profile not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: patient }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to load patient", detail: error.message },
      { status: 500 }
    );
  }
}
