"use client";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Space_Grotesk } from "next/font/google";
import { useUser, UserButton } from "@clerk/nextjs";

const spaceGrotesk = Space_Grotesk({ subsets: ["latin"] });

const COUNCIL_OPTIONS = [
  "Andhra Pradesh Medical Council",
  "Arunachal Pradesh Medical Council",
  "Assam Medical Council",
  "Bihar Medical Council",
  "Chhattisgarh Medical Council",
  "Delhi Medical Council",
  "Goa Medical Council",
  "Gujarat Medical Council",
  "Haryana Medical Council",
  "Himachal Pradesh Medical Council",
  "Jammu and Kashmir Medical Council",
  "Jharkhand Medical Council",
  "Karnataka Medical Council",
  "Kerala State Medical Council",
  "Madhya Pradesh Medical Council",
  "Maharashtra Medical Council",
  "Manipur Medical Council",
  "Meghalaya Medical Council",
  "Mizoram Medical Council",
  "Nagaland Medical Council",
  "Odisha Medical Council",
  "Punjab Medical Council",
  "Rajasthan Medical Council",
  "Sikkim Medical Council",
  "Tamil Nadu Medical Council",
  "Telangana State Medical Council",
  "Tripura Medical Council",
  "Uttar Pradesh Medical Council",
  "Uttarakhand Medical Council",
  "West Bengal Medical Council",
  "Puducherry Medical Council",
];

export default function OnboardingPage() {
  const { user, isLoaded, isSignedIn } = useUser();
  const router = useRouter();
  const searchParams = useSearchParams();
  const editParam = searchParams.get("edit");
  const isEditMode = editParam === "1" || editParam === "true";
  const [role, setRole] = useState("patient");
  const [form, setForm] = useState({
    name: "",
    dob: "",
    address: "",
    reg_no: "",
    reg_year: "",
    state_medical_council: "",
    clinic_add: "",
  });
  const [councilSelection, setCouncilSelection] = useState("");
  const [prefillDone, setPrefillDone] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const email = user?.primaryEmailAddress?.emailAddress || "";

  useEffect(() => {
    if (!user) return;
    if (user.fullName && !form.name) {
      setForm((prev) => ({ ...prev, name: user.fullName }));
    }
  }, [user, form.name]);

  useEffect(() => {
    if (!isLoaded || !isSignedIn) return;
    const currentRole = user?.publicMetadata?.role;
    if (currentRole && isEditMode) {
      setRole(currentRole);
      return;
    }
    if (currentRole === "doctor") {
      router.replace("/doctor/profile");
    }
    if (currentRole === "patient") {
      router.replace("/profile");
    }
  }, [isLoaded, isSignedIn, user, router, isEditMode]);

  useEffect(() => {
    if (!isLoaded || !isSignedIn || !isEditMode || prefillDone) return;
    const currentRole = user?.publicMetadata?.role;
    if (!currentRole) return;

    const loadProfile = async () => {
      try {
        const endpoint =
          currentRole === "doctor" ? "/api/doctors/me" : "/api/patients/me";
        const res = await fetch(endpoint);
        const data = await parseResponse(res);

        if (!res.ok) {
          setError(data?.error || "Failed to load profile data");
          return;
        }

        if (currentRole === "patient") {
          setForm((prev) => ({
            ...prev,
            name: data?.data?.p_name || prev.name,
            dob: data?.data?.p_dob || prev.dob,
            address: data?.data?.p_address || prev.address,
          }));
        } else {
          const council = data?.data?.state_medical_council || "";
          setForm((prev) => ({
            ...prev,
            name: data?.data?.d_name || prev.name,
            dob: data?.data?.d_dob || prev.dob,
            reg_no: data?.data?.reg_no || prev.reg_no,
            reg_year: data?.data?.reg_year || prev.reg_year,
            state_medical_council: council || prev.state_medical_council,
            clinic_add: data?.data?.clinic_add || prev.clinic_add,
          }));

          if (COUNCIL_OPTIONS.includes(council)) {
            setCouncilSelection(council);
          } else if (council) {
            setCouncilSelection("__other__");
          }
        }
      } catch (err) {
        setError(err?.message || "Failed to load profile data");
      } finally {
        setPrefillDone(true);
      }
    };

    loadProfile();
  }, [isLoaded, isSignedIn, isEditMode, prefillDone, user]);

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const roleLocked = isEditMode && Boolean(user?.publicMetadata?.role);

  const parseResponse = async (res) => {
    const contentType = res.headers.get("content-type") || "";
    if (contentType.includes("application/json")) {
      return res.json();
    }
    const text = await res.text();
    return { error: text || "Unexpected response" };
  };

  const submitProfile = async (event) => {
    event.preventDefault();
    setError("");

    if (!isSignedIn) {
      setError("Please sign in to continue.");
      return;
    }

    if (!email) {
      setError("Email not available for your account.");
      return;
    }

    const nameValue = form.name.trim();
    const dobValue = form.dob.trim();

    if (!nameValue || !dobValue) {
      setError("Name and date of birth are required.");
      return;
    }

    if (role === "patient" && !form.address.trim()) {
      setError("Address is required for patients.");
      return;
    }

    if (role === "doctor") {
      if (
        !form.reg_no.trim() ||
        !form.reg_year.trim() ||
        !form.state_medical_council.trim() ||
        !form.clinic_add.trim()
      ) {
        setError(
          "Reg. No., registration year, state medical council, and clinic address are required for doctors.",
        );
        return;
      }
    }

    const payload =
      role === "patient"
        ? {
            role,
            p_name: nameValue,
            p_dob: dobValue,
            p_address: form.address.trim(),
          }
        : {
            role,
            d_name: nameValue,
            d_dob: dobValue,
            reg_no: form.reg_no.trim(),
            reg_year: form.reg_year.trim(),
            state_medical_council: form.state_medical_council.trim(),
            clinic_add: form.clinic_add.trim(),
          };

    try {
      setSubmitting(true);
      const res = await fetch("/api/onboarding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await parseResponse(res);

      if (!res.ok) {
        const detail = data?.detail ? `: ${data.detail}` : "";
        throw new Error(
          `${data?.error || "Failed to save profile"}${detail} (status ${res.status})`,
        );
      }

      if (user?.reload) {
        await user.reload();
      }

      const target = role === "doctor" ? "/doctor/profile" : "/profile";
      window.location.assign(target);
    } catch (err) {
      setError(err?.message || "Failed to save profile");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main
      className={`${spaceGrotesk.className} relative min-h-screen overflow-hidden bg-gradient-to-br from-emerald-50 via-sky-50 to-amber-50`}
    >
      <div className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-emerald-200/60 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 left-0 h-80 w-80 rounded-full bg-amber-200/60 blur-3xl" />
      <div className="pointer-events-none absolute left-1/2 top-16 h-52 w-52 -translate-x-1/2 rounded-full bg-sky-200/50 blur-3xl" />

      <div className="relative mx-auto flex min-h-screen w-full max-w-5xl items-center px-6 py-12">
        <div className="w-full rounded-3xl border border-white/70 bg-white/80 p-8 shadow-xl backdrop-blur">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">
                {isEditMode ? "Edit profile" : "Complete profile"}
              </p>
              <h1 className="mt-3 text-3xl font-semibold text-slate-900">
                {isEditMode ? "Update your details" : "Tell us about your role"}
              </h1>
              <p className="mt-2 text-sm text-slate-600">
                {isEditMode
                  ? "Update your patient or doctor profile details."
                  : "We will create your patient or doctor profile in the database."}
              </p>
            </div>
            {isSignedIn && <UserButton afterSignOutUrl="/" />}
          </div>

          {!isSignedIn && isLoaded && (
            <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
              Please sign in to continue.
            </div>
          )}

          <form onSubmit={submitProfile} className="mt-8 grid gap-6">
            <div className="grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setRole("patient")}
                disabled={roleLocked}
                className={`rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition ${
                  role === "patient"
                    ? "border-emerald-400 bg-emerald-50 text-emerald-900"
                    : "border-slate-200 bg-white text-slate-700"
                } ${roleLocked ? "opacity-60 cursor-not-allowed" : ""}`}
              >
                Patient
              </button>
              <button
                type="button"
                onClick={() => setRole("doctor")}
                disabled={roleLocked}
                className={`rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition ${
                  role === "doctor"
                    ? "border-sky-400 bg-sky-50 text-sky-900"
                    : "border-slate-200 bg-white text-slate-700"
                } ${roleLocked ? "opacity-60 cursor-not-allowed" : ""}`}
              >
                Doctor
              </button>
            </div>
            {roleLocked && (
              <p className="text-xs text-slate-500">
                Role is locked for profile edits.
              </p>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-sm font-semibold text-slate-700">
                  Email
                </label>
                <input
                  value={email}
                  readOnly
                  disabled
                  className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-100 px-3 py-2 text-sm text-slate-600"
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-slate-700">
                  Full name
                </label>
                <input
                  value={form.name}
                  onChange={(event) => updateField("name", event.target.value)}
                  className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  placeholder={role === "doctor" ? "Dr. Name" : "Patient name"}
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-slate-700">
                  Date of birth
                </label>
                <input
                  type="date"
                  value={form.dob}
                  onChange={(event) => updateField("dob", event.target.value)}
                  className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
              {role === "patient" && (
                <div>
                  <label className="text-sm font-semibold text-slate-700">
                    Address
                  </label>
                  <input
                    value={form.address}
                    onChange={(event) =>
                      updateField("address", event.target.value)
                    }
                    className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                    placeholder="City, street, or full address"
                  />
                </div>
              )}

              {role === "doctor" && (
                <>
                  <div>
                    <label className="text-sm font-semibold text-slate-700">
                      Reg. No.
                    </label>
                    <input
                      value={form.reg_no}
                      onChange={(event) =>
                        updateField("reg_no", event.target.value)
                      }
                      className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                      placeholder="Registration number"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-slate-700">
                      Registration year
                    </label>
                    <input
                      value={form.reg_year}
                      onChange={(event) =>
                        updateField("reg_year", event.target.value)
                      }
                      className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                      placeholder="YYYY"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-slate-700">
                      State Medical Council
                    </label>
                    <select
                      value={councilSelection}
                      onChange={(event) => {
                        const value = event.target.value;
                        setCouncilSelection(value);
                        updateField(
                          "state_medical_council",
                          value === "__other__" ? "" : value,
                        );
                      }}
                      className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
                    >
                      <option value="">Select council</option>
                      {COUNCIL_OPTIONS.map((council) => (
                        <option key={council} value={council}>
                          {council}
                        </option>
                      ))}
                      <option value="__other__">Other (not listed)</option>
                    </select>
                    {councilSelection === "__other__" && (
                      <input
                        value={form.state_medical_council}
                        onChange={(event) =>
                          updateField(
                            "state_medical_council",
                            event.target.value,
                          )
                        }
                        className="mt-3 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                        placeholder="Type state medical council"
                      />
                    )}
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-slate-700">
                      Clinic address
                    </label>
                    <input
                      value={form.clinic_add}
                      onChange={(event) =>
                        updateField("clinic_add", event.target.value)
                      }
                      className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                      placeholder="Clinic address"
                    />
                  </div>
                </>
              )}
            </div>

            {error && (
              <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
                {error}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={submitting || !isSignedIn}
                className="rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? "Saving..." : "Save profile"}
              </button>
              <p className="text-sm text-slate-500">
                You can edit this information later from your profile page.
              </p>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
