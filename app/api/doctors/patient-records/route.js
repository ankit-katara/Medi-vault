import { NextResponse } from "next/server";
import { clerkClient, getAuth } from "@clerk/nextjs/server";
import { connectToDb } from "@/lib/db";
import Patient from "@/models/Patient";
import PatientRecord from "@/models/PatientRecord";

export const runtime = "nodejs";

const getClerkClient = async () => {
  const client = typeof clerkClient === "function" ? await clerkClient() : clerkClient;
  if (!client?.users?.getUser) {
    throw new Error("Clerk client is not available");
  }
  return client;
};

export async function POST(req) {
  try {
    const { userId } = getAuth(req);
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const client = await getClerkClient();
    const user = await client.users.getUser(userId);
    const role = user?.publicMetadata?.role || "";

    if (role !== "doctor") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const body = await req.json();
    const patientId = typeof body?.patient_id === "string" ? body.patient_id.trim() : "";

    if (!patientId) {
      return NextResponse.json({ error: "patient_id is required" }, { status: 400 });
    }

    await connectToDb();
    const patient = await Patient.findOne({ patient_id: patientId }).select(
      "patient_id p_name p_email p_dob p_address"
    );

    if (!patient) {
      return NextResponse.json({ error: "Patient not found" }, { status: 404 });
    }

    const records = await PatientRecord.find({ p_email: patient.p_email })
      .sort({ createdAt: -1 })
      .select("file_name mime_type date time createdAt");

    return NextResponse.json(
      { success: true, data: { patient, records } },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch records", detail: error.message },
      { status: 500 }
    );
  }
}
