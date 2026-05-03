import crypto from "crypto";
import { NextResponse } from "next/server";
import { clerkClient, getAuth } from "@clerk/nextjs/server";
import { connectToDb } from "@/lib/db";
import Patient from "@/models/Patient";
import Doctor from "@/models/Doctor";

export const runtime = "nodejs";

const APIFY_ACTOR_ID =
  process.env.APIFY_NMC_ACTOR_ID ||
  "jungle_synthesizer~india-nmc-doctor-registry-scraper";

const normalizeValue = (value) =>
  String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const normalizeReg = (value) => {
  const cleaned = String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
  if (/^\d+$/.test(cleaned)) {
    const trimmed = cleaned.replace(/^0+/, "");
    return trimmed || "0";
  }
  return cleaned;
};

const SMC_ID_MAP = {
  "andhra pradesh medical council": 1,
  "bihar medical council": 4,
  "delhi medical council": 6,
  "gujarat medical council": 8,
  "karnataka medical council": 13,
  "maharashtra medical council": 16,
  "tamil nadu medical council": 21,
  "uttar pradesh medical council": 23,
  "west bengal medical council": 25,
};

const verifyDoctorWithApify = async ({
  name,
  regNo,
  regYear,
  council,
}) => {
  const token = process.env.APIFY_TOKEN;
  if (!token) {
    return {
      status: "pending",
      reason: "APIFY_TOKEN is missing",
    };
  }

  const normalizedCouncil = normalizeValue(council);
  const smc_id = SMC_ID_MAP[normalizedCouncil];
  const yearValue = Number.parseInt(regYear, 10);

  const normalizedRegInput = normalizeReg(regNo);
  const callApify = async (input) => {
    const actorId = APIFY_ACTOR_ID.includes("/")
      ? APIFY_ACTOR_ID.replace("/", "~")
      : APIFY_ACTOR_ID;
    const url = `https://api.apify.com/v2/acts/${encodeURIComponent(actorId)}/run-sync-get-dataset-items?token=${token}`;
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });

    const responseText = await response.text();

    if (!response.ok) {
      return {
        error: `Apify error: ${response.status} ${responseText}`,
      };
    }

    let items;
    try {
      items = JSON.parse(responseText);
    } catch (error) {
      return {
        error: `Apify response is not JSON: ${responseText.slice(0, 200)}`,
      };
    }

    if (!Array.isArray(items)) {
      return { error: "Unexpected Apify response" };
    }

    return { items };
  };

  const input = {
    maxItems: 50,
    name,
    registration_no: normalizedRegInput || regNo,
    allow_full_enumeration: false,
  };

  if (!Number.isNaN(yearValue)) {
    input.year = yearValue;
  }
  if (smc_id) {
    input.smc_id = smc_id;
  }

  const firstResult = await callApify(input);
  if (firstResult.error) {
    return { status: "pending", reason: firstResult.error };
  }

  let items = firstResult.items;
  if (items.length === 0 && input.name) {
    const fallbackInput = { ...input };
    delete fallbackInput.name;
    const fallbackResult = await callApify(fallbackInput);
    if (fallbackResult.error) {
      return { status: "pending", reason: fallbackResult.error };
    }
    if (fallbackResult.items.length > 0) {
      items = fallbackResult.items;
    }
  }

  const normalizedName = normalizeValue(name);
  const normalizedReg = normalizeReg(regNo);
  const normalizedYear = String(regYear).trim();

  const match = items.find((item) => {
    const itemName = normalizeValue(item?.doctor_name);
    const itemCouncil = normalizeValue(item?.state_medical_council);
    const itemReg = normalizeReg(item?.registration_number);
    const itemYear = String(item?.year_of_registration || "").trim();

    return (
      itemName === normalizedName &&
      itemCouncil === normalizedCouncil &&
      itemReg === normalizedReg &&
      itemYear === normalizedYear
    );
  });

  if (!match) {
    // Fallback 1: exact registration number + council
    const fallbackByRegAndCouncil = items.find((item) => {
      const itemReg = normalizeReg(item?.registration_number);
      const itemCouncil = normalizeValue(item?.state_medical_council);
      return itemReg === normalizedReg && itemCouncil === normalizedCouncil;
    });

    if (fallbackByRegAndCouncil) {
      return {
        status: "verified",
        nmc_doctor_id: fallbackByRegAndCouncil?.doctor_id || "",
        nmc_profile_url: fallbackByRegAndCouncil?.profile_url || "",
        reason: "Matched by registration number and council (fallback)",
      };
    }

    // Fallback 2: registration number only
    const fallbackByReg = items.find((item) => normalizeReg(item?.registration_number) === normalizedReg);
    if (fallbackByReg) {
      return {
        status: "verified",
        nmc_doctor_id: fallbackByReg?.doctor_id || "",
        nmc_profile_url: fallbackByReg?.profile_url || "",
        reason: "Matched by registration number (fallback)",
      };
    }

    // Fallback 3: fuzzy name match with council
    const fallbackByName = items.find((item) => {
      const itemName = normalizeValue(item?.doctor_name);
      const itemCouncil = normalizeValue(item?.state_medical_council);
      if (itemCouncil !== normalizedCouncil) return false;
      return (
        itemName.includes(normalizedName) ||
        normalizedName.includes(itemName)
      );
    });

    if (fallbackByName) {
      return {
        status: "verified",
        nmc_doctor_id: fallbackByName?.doctor_id || "",
        nmc_profile_url: fallbackByName?.profile_url || "",
        reason: "Fuzzy name match with council (fallback)",
      };
    }

    return {
      status: "pending",
      reason: "No matching doctor found in NMC registry",
    };
  }

  return {
    status: "verified",
    nmc_doctor_id: match?.doctor_id || "",
    nmc_profile_url: match?.profile_url || "",
  };
};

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

const generatePatientId = async () => {
  for (let i = 0; i < 5; i += 1) {
    const candidate = `PT-${crypto.randomBytes(4).toString("hex").toUpperCase()}`;
    const exists = await Patient.exists({ patient_id: candidate });
    if (!exists) return candidate;
  }
  return `PT-${crypto.randomBytes(6).toString("hex").toUpperCase()}`;
};

export async function POST(req) {
  try {
    const { userId } = getAuth(req);
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const role = typeof body?.role === "string" ? body.role.trim().toLowerCase() : "";

    if (!role || !["patient", "doctor"].includes(role)) {
      return NextResponse.json({ error: "Role is required" }, { status: 400 });
    }

    const client = await getClerkClient();
    const user = await client.users.getUser(userId);
    const email = getPrimaryEmail(user).toLowerCase();

    if (!email) {
      return NextResponse.json(
        { error: "Email not available for your account" },
        { status: 400 }
      );
    }

    await connectToDb();

    if (role === "patient") {
      const p_name = typeof body?.p_name === "string" ? body.p_name.trim() : "";
      const p_dob = typeof body?.p_dob === "string" ? body.p_dob.trim() : "";
      const p_address = typeof body?.p_address === "string" ? body.p_address.trim() : "";

      if (!p_name || !p_dob || !p_address) {
        return NextResponse.json(
          { error: "Patient name, dob, and address are required" },
          { status: 400 }
        );
      }

      const existingPatient = await Patient.findOne({
        $or: [{ clerk_user_id: userId }, { p_email: email }],
      }).select("patient_id");
      const patient_id = existingPatient?.patient_id || (await generatePatientId());

      const payload = {
        clerk_user_id: userId,
        patient_id,
        p_email: email,
        p_name,
        p_dob,
        p_address,
      };

      const patient = await Patient.findOneAndUpdate(
        { $or: [{ clerk_user_id: userId }, { p_email: email }] },
        payload,
        { new: true, upsert: true, setDefaultsOnInsert: true, runValidators: true }
      );

      await client.users.updateUser(userId, {
        publicMetadata: { ...(user.publicMetadata || {}), role: "patient" },
      });

      return NextResponse.json(
        { success: true, data: { role: "patient", id: patient._id } },
        { status: 200 }
      );
    }

    const d_name = typeof body?.d_name === "string" ? body.d_name.trim() : "";
    const d_dob = typeof body?.d_dob === "string" ? body.d_dob.trim() : "";
    const reg_no = typeof body?.reg_no === "string" ? body.reg_no.trim() : "";
    const reg_year =
      typeof body?.reg_year === "string" ? body.reg_year.trim() : "";
    const state_medical_council =
      typeof body?.state_medical_council === "string"
        ? body.state_medical_council.trim()
        : "";
    const clinic_add =
      typeof body?.clinic_add === "string" ? body.clinic_add.trim() : "";

    if (
      !d_name ||
      !d_dob ||
      !reg_no ||
      !reg_year ||
      !state_medical_council ||
      !clinic_add
    ) {
      return NextResponse.json(
        { error: "Doctor name, dob, reg. no., registration year, state medical council, and clinic address are required" },
        { status: 400 }
      );
    }

    const payload = {
      clerk_user_id: userId,
      d_email: email,
      d_name,
      d_dob,
      reg_no,
      reg_year,
      state_medical_council,
      clinic_add,
    };

    const verification = await verifyDoctorWithApify({
      name: d_name,
      regNo: reg_no,
      regYear: reg_year,
      council: state_medical_council,
    });

    payload.verification_status = verification.status;
    payload.verification_checked_at = new Date();
    payload.verification_source = "apify-nmc";
    payload.verification_reason = verification.reason || "";
    payload.nmc_doctor_id = verification.nmc_doctor_id || "";
    payload.nmc_profile_url = verification.nmc_profile_url || "";

    const doctor = await Doctor.findOneAndUpdate(
      { $or: [{ clerk_user_id: userId }, { d_email: email }] },
      { $set: payload },
      { new: true, upsert: true, setDefaultsOnInsert: true, runValidators: true }
    );

    await client.users.updateUser(userId, {
      publicMetadata: { ...(user.publicMetadata || {}), role: "doctor" },
    });

    return NextResponse.json(
      { success: true, data: { role: "doctor", id: doctor._id } },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Onboarding failed", detail: error.message },
      { status: 500 }
    );
  }
}
