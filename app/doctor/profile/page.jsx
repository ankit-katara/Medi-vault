"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Space_Grotesk } from "next/font/google";
import { useUser, UserButton } from "@clerk/nextjs";

const spaceGrotesk = Space_Grotesk({ subsets: ["latin"] });

export default function DoctorProfilePage() {
  const { user, isLoaded, isSignedIn } = useUser();
  const router = useRouter();
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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
        setDoctor(doctorData);
      } catch (err) {
        setError(err?.message || "Failed to load doctor profile");
      } finally {
        setLoading(false);
      }
    };

    fetchDoctor();
  }, [isLoaded, isSignedIn, user, router]);

  const fullName = user?.fullName || "Doctor";
  const email = user?.primaryEmailAddress?.emailAddress || "";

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
                Doctor profile
              </p>
              <h1 className="mt-3 text-3xl font-semibold text-slate-900">
                Welcome, {fullName}
              </h1>
              <p className="mt-2 text-sm text-slate-600">{email}</p>
            </div>
            <div className="flex items-center gap-3">
              <UserButton afterSignOutUrl="/" />
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-slate-200 bg-white/80 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                Role
              </p>
              <p className="mt-2 text-2xl font-semibold text-slate-900">
                Doctor
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white/80 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                Verification
              </p>
              <p className="mt-2 text-2xl font-semibold text-slate-900">
                {doctor?.verification_status || "pending"}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white/80 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                Clinic
              </p>
              <p className="mt-2 text-2xl font-semibold text-slate-900">
                {doctor?.clinic_add || "--"}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white/80 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                Reg. No.
              </p>
              <p className="mt-2 text-2xl font-semibold text-slate-900">
                {doctor?.reg_no || "--"}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white/80 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                Reg. Year
              </p>
              <p className="mt-2 text-2xl font-semibold text-slate-900">
                {doctor?.reg_year || "--"}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white/80 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                State Medical Council
              </p>
              <p className="mt-2 text-2xl font-semibold text-slate-900">
                {doctor?.state_medical_council || "--"}
              </p>
            </div>
          </div>
        </header>

        <section className="mt-10 rounded-3xl border border-white/70 bg-white/80 p-8 shadow-xl backdrop-blur">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">
                Doctor details
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Review the information you saved during onboarding.
              </p>
            </div>
            <Link
              href="/onboarding?edit=1"
              className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-300"
            >
              Edit profile
            </Link>
            <Link
              href="/doctor/patient-records"
              className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
            >
              Find patient records
            </Link>
          </div>

          {!isSignedIn && isLoaded && (
            <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
              Please sign in to view your profile.
            </div>
          )}

          {isSignedIn && loading && (
            <div className="mt-6 rounded-2xl border border-slate-200 bg-white/70 p-4 text-sm text-slate-600">
              Loading doctor profile...
            </div>
          )}

          {isSignedIn && !loading && error && (
            <div className="mt-6 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
              {error}
            </div>
          )}

          {isSignedIn && !loading && !error && doctor && (
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white/90 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                  Name
                </p>
                <p className="mt-2 text-lg font-semibold text-slate-900">
                  {doctor.d_name}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white/90 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                  Date of birth
                </p>
                <p className="mt-2 text-lg font-semibold text-slate-900">
                  {doctor.d_dob}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white/90 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                  Email
                </p>
                <p className="mt-2 text-lg font-semibold text-slate-900">
                  {doctor.d_email}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white/90 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                  Clinic address
                </p>
                <p className="mt-2 text-lg font-semibold text-slate-900">
                  {doctor.clinic_add}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white/90 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                  Reg. No.
                </p>
                <p className="mt-2 text-lg font-semibold text-slate-900">
                  {doctor.reg_no}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white/90 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                  Registration year
                </p>
                <p className="mt-2 text-lg font-semibold text-slate-900">
                  {doctor.reg_year}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white/90 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                  State Medical Council
                </p>
                <p className="mt-2 text-lg font-semibold text-slate-900">
                  {doctor.state_medical_council}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white/90 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                  Verification status
                </p>
                <p className="mt-2 text-lg font-semibold text-slate-900">
                  {doctor.verification_status || "pending"}
                </p>
                {doctor.verification_reason && (
                  <p className="mt-2 text-xs text-slate-500">
                    {doctor.verification_reason}
                  </p>
                )}
              </div>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
