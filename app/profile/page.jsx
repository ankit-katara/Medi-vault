"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Space_Grotesk } from "next/font/google";
import { useUser, UserButton } from "@clerk/nextjs";

const spaceGrotesk = Space_Grotesk({ subsets: ["latin"] });

export default function ProfilePage() {
  const { user, isLoaded, isSignedIn } = useUser();
  const router = useRouter();
  const [records, setRecords] = useState([]);
  const [patientProfile, setPatientProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState("");

  const fetchRecords = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await fetch("/api/patient-records/my");
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.error || "Failed to load records");
      }

      setRecords(Array.isArray(data?.data) ? data.data : []);
    } catch (err) {
      setError(err?.message || "Failed to load records");
    } finally {
      setLoading(false);
    }
  };

  const fetchPatientProfile = async () => {
    try {
      const res = await fetch("/api/patients/me");
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.error || "Failed to load patient profile");
      }

      setPatientProfile(data?.data || null);
    } catch (err) {
      setError(err?.message || "Failed to load patient profile");
    }
  };

  const deleteRecord = async (recordId) => {
    if (!recordId) return;
    const confirmed = window.confirm(
      "Delete this record? This cannot be undone.",
    );
    if (!confirmed) return;

    try {
      setDeletingId(recordId);
      const res = await fetch(`/api/patient-records/${recordId}`, {
        method: "DELETE",
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.error || "Failed to delete record");
      }

      setRecords((prev) => prev.filter((record) => record._id !== recordId));
    } catch (err) {
      setError(err?.message || "Failed to delete record");
    } finally {
      setDeletingId("");
    }
  };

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
    if (role === "doctor") {
      router.replace("/doctor/profile");
      return;
    }
    fetchPatientProfile();
    fetchRecords();
  }, [isLoaded, isSignedIn, user, router]);

  const fullName = user?.fullName || "Patient";
  const email = user?.primaryEmailAddress?.emailAddress || "";

  return (
    <main
      className={`${spaceGrotesk.className} relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-50 via-sky-50 to-amber-50`}
    >
      <div className="pointer-events-none absolute -top-24 left-8 h-72 w-72 rounded-full bg-amber-200/60 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-sky-200/70 blur-3xl" />
      <div className="pointer-events-none absolute right-1/3 top-16 h-56 w-56 rounded-full bg-emerald-200/50 blur-3xl" />

      <div className="relative mx-auto w-full max-w-6xl px-6 py-12">
        <header className="flex flex-col gap-6 rounded-3xl border border-white/70 bg-white/80 p-8 shadow-xl backdrop-blur">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-700">
                Patient profile
              </p>
              <h1 className="mt-3 text-3xl font-semibold text-slate-900">
                Welcome, {fullName}
              </h1>
              <p className="mt-2 text-sm text-slate-600">{email}</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={fetchRecords}
                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-slate-300"
              >
                Refresh records
              </button>
              <Link
                href="/onboarding?edit=1"
                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-slate-300"
              >
                Edit profile
              </Link>
              <UserButton afterSignOutUrl="/" />
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-slate-200 bg-white/80 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                Patient ID
              </p>
              <p className="mt-2 text-2xl font-semibold text-slate-900">
                {patientProfile?.patient_id || "--"}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white/80 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                Records stored
              </p>
              <p className="mt-2 text-2xl font-semibold text-slate-900">
                {records.length}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white/80 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                Encryption
              </p>
              <p className="mt-2 text-2xl font-semibold text-slate-900">
                AES-256 + RSA
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white/80 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                Status
              </p>
              <p className="mt-2 text-2xl font-semibold text-slate-900">
                Private
              </p>
            </div>
          </div>
        </header>

        <section className="mt-10 rounded-3xl border border-white/70 bg-white/80 p-8 shadow-xl backdrop-blur">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">
                Your uploaded records
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Download decrypted files directly from your secure vault.
              </p>
            </div>
            <Link
              href="/upload-prescription"
              className="rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
            >
              Upload new record
            </Link>
          </div>

          {!isSignedIn && (
            <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
              Please sign in to view your records.
            </div>
          )}

          {isSignedIn && loading && (
            <div className="mt-6 rounded-2xl border border-slate-200 bg-white/70 p-4 text-sm text-slate-600">
              Loading records...
            </div>
          )}

          {isSignedIn && !loading && error && (
            <div className="mt-6 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
              {error}
            </div>
          )}

          {isSignedIn && !loading && !error && records.length === 0 && (
            <div className="mt-6 rounded-2xl border border-slate-200 bg-white/70 p-6 text-sm text-slate-600">
              No records yet. Upload your first medical file to see it here.
            </div>
          )}

          {isSignedIn && !loading && !error && records.length > 0 && (
            <div className="mt-6 grid gap-4">
              {records.map((record) => (
                <div
                  key={record._id}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white/90 p-4"
                >
                  <div>
                    <p className="text-sm text-slate-500">
                      {record.date} {record.time}
                    </p>
                    <p className="mt-1 text-lg font-semibold text-slate-900">
                      {record.file_name || "Medical record"}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {record.mime_type || "application/octet-stream"}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <a
                      href={`/api/patient-records/${record._id}/decrypt`}
                      className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-400"
                    >
                      Download
                    </a>
                    <button
                      type="button"
                      onClick={() => deleteRecord(record._id)}
                      disabled={deletingId === record._id}
                      className="rounded-full border border-rose-200 px-4 py-2 text-sm font-semibold text-rose-600 transition hover:border-rose-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {deletingId === record._id ? "Deleting..." : "Delete"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
