"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Space_Grotesk } from "next/font/google";
import { useUser, UserButton } from "@clerk/nextjs";

const spaceGrotesk = Space_Grotesk({ subsets: ["latin"] });

export default function DoctorVerifyPage() {
  const { user, isLoaded, isSignedIn } = useUser();
  const router = useRouter();
  const [doctor, setDoctor] = useState(null);
  const [confirmed, setConfirmed] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState("pending");

  useEffect(() => {
    if (!isLoaded) return;
    if (!isSignedIn) {
      setLoading(false);
      return;
    }

    const role = user?.publicMetadata?.role;
    if (!role) {
      router.replace("/onboarding");
      return;
    }
    if (role !== "doctor") {
      router.replace("/profile");
      return;
    }

    const fetchDoctor = async () => {
      try {
        setLoading(true);
        const res = await fetch("/api/doctors/me");
        const data = await res.json();

        if (!res.ok) {
          throw new Error(data?.error || "Failed to load doctor profile");
        }

        const doctorData = data?.data || null;
        const currentStatus = doctorData?.verification_status || "pending";
        if (currentStatus === "verified") {
          router.replace("/doctor/profile");
          return;
        }

        setDoctor(doctorData);
        setStatus(currentStatus);
      } catch (err) {
        setError(err?.message || "Failed to load doctor profile");
      } finally {
        setLoading(false);
      }
    };

    fetchDoctor();
  }, [isLoaded, isSignedIn, user, router]);

  const submitVerification = async () => {
    if (!confirmed) return;

    try {
      setSaving(true);
      setError("");
      const res = await fetch("/api/doctors/me/verify", { method: "POST" });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.error || "Verification failed");
      }

      setStatus(data?.status || "pending");
    } catch (err) {
      setError(err?.message || "Verification failed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <main
      className={`${spaceGrotesk.className} relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-50 via-sky-50 to-emerald-50`}
    >
      <div className="pointer-events-none absolute -top-24 left-8 h-72 w-72 rounded-full bg-emerald-200/60 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-sky-200/70 blur-3xl" />
      <div className="pointer-events-none absolute right-1/3 top-16 h-56 w-56 rounded-full bg-amber-200/50 blur-3xl" />

      <div className="relative mx-auto w-full max-w-5xl px-6 py-12">
        <header className="flex flex-col gap-6 rounded-3xl border border-white/70 bg-white/80 p-8 shadow-xl backdrop-blur">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">
                Doctor verification
              </p>
              <h1 className="mt-3 text-3xl font-semibold text-slate-900">
                Verify your registration before continuing
              </h1>
              <p className="mt-2 text-sm text-slate-600">
                Use the official NMC Indian Medical Register and confirm your
                details.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <UserButton afterSignOutUrl="/" />
            </div>
          </div>
        </header>

        <section className="mt-10 rounded-3xl border border-white/70 bg-white/80 p-8 shadow-xl backdrop-blur">
          {loading && (
            <div className="rounded-2xl border border-slate-200 bg-white/70 p-4 text-sm text-slate-600">
              Loading doctor details...
            </div>
          )}

          {!loading && error && (
            <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
              {error}
            </div>
          )}

          {!loading && !error && doctor && (
            <div className="grid gap-6">
              <div className="rounded-2xl border border-slate-200 bg-white/90 p-6">
                <h2 className="text-xl font-semibold text-slate-900">
                  Step 1: Open NMC IMR
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  Open the NMC Indian Medical Register in a new tab, go to
                  Advanced Search, and confirm your details match the registry.
                </p>
                <a
                  href="https://www.nmc.org.in/information-desk/indian-medical-register/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
                >
                  Open NMC Registry
                </a>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white/90 p-6">
                <h2 className="text-xl font-semibold text-slate-900">
                  Step 2: Verify these details
                </h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                      Name
                    </p>
                    <p className="mt-1 text-sm font-semibold text-slate-900">
                      {doctor.d_name}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                      Email
                    </p>
                    <p className="mt-1 text-sm font-semibold text-slate-900">
                      {doctor.d_email}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                      Reg. No.
                    </p>
                    <p className="mt-1 text-sm font-semibold text-slate-900">
                      {doctor.reg_no}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                      Reg. Year
                    </p>
                    <p className="mt-1 text-sm font-semibold text-slate-900">
                      {doctor.reg_year}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                      State Medical Council
                    </p>
                    <p className="mt-1 text-sm font-semibold text-slate-900">
                      {doctor.state_medical_council}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                      Clinic address
                    </p>
                    <p className="mt-1 text-sm font-semibold text-slate-900">
                      {doctor.clinic_add}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white/90 p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-xl font-semibold text-slate-900">
                    Step 3: Confirm
                  </h2>
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    status === "verified"
                      ? "bg-emerald-100 text-emerald-700"
                      : "bg-amber-100 text-amber-700"
                  }`}>
                    {status === "verified" ? "Verified" : "Pending"}
                  </span>
                </div>
                <label className="mt-3 flex items-start gap-3 text-sm text-slate-700">
                  <input
                    type="checkbox"
                    checked={confirmed}
                    onChange={(event) => setConfirmed(event.target.checked)}
                    className="mt-1 h-4 w-4 rounded border-slate-300"
                  />
                  I confirm that my registration details match the NMC Indian
                  Medical Register.
                </label>
                <div className="mt-4 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={submitVerification}
                    disabled={!confirmed || saving}
                    className="rounded-full bg-emerald-600 px-6 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-500 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {saving ? "Saving..." : "Submit for verification"}
                  </button>
                  <Link
                    href="/onboarding"
                    className="text-sm font-semibold text-slate-600 underline"
                  >
                    Edit profile details
                  </Link>
                </div>
                <p className="mt-3 text-xs text-slate-500">
                  After submission, your status stays Pending until an admin verifies your registration.
                </p>
              </div>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
