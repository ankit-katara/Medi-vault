"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Space_Grotesk } from "next/font/google";
import { useUser, UserButton } from "@clerk/nextjs";

const spaceGrotesk = Space_Grotesk({ subsets: ["latin"] });

export default function DoctorPatientRecordsPage() {
  const { user, isLoaded, isSignedIn } = useUser();
  const [patientId, setPatientId] = useState("");
  const [patient, setPatient] = useState(null);
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const role = user?.publicMetadata?.role;

  useEffect(() => {
    if (!isLoaded) return;
    if (isSignedIn && role !== "doctor") {
      setError("Only doctors can access this page.");
    }
  }, [isLoaded, isSignedIn, role]);

  const searchRecords = async (event) => {
    event.preventDefault();
    setError("");
    setPatient(null);
    setRecords([]);

    if (!patientId.trim()) {
      setError("Enter the patient ID.");
      return;
    }

    try {
      setLoading(true);
      const res = await fetch("/api/doctors/patient-records", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ patient_id: patientId.trim() }),
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.error || "Failed to fetch patient records");
      }

      setPatient(data?.data?.patient || null);
      setRecords(Array.isArray(data?.data?.records) ? data.data.records : []);
    } catch (err) {
      setError(err?.message || "Failed to fetch patient records");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main
      className={`${spaceGrotesk.className} relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-50 via-sky-50 to-emerald-50`}
    >
      <div className="pointer-events-none absolute -top-24 left-8 h-72 w-72 rounded-full bg-emerald-200/60 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-sky-200/70 blur-3xl" />

      <div className="relative mx-auto w-full max-w-5xl px-6 py-12">
        <header className="flex flex-col gap-6 rounded-3xl border border-white/70 bg-white/80 p-8 shadow-xl backdrop-blur">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">
                Patient lookup
              </p>
              <h1 className="mt-3 text-3xl font-semibold text-slate-900">
                Access patient records by ID
              </h1>
              <p className="mt-2 text-sm text-slate-600">
                Enter the patient ID shared on their dashboard to view records.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Link
                href="/doctor/profile"
                className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-300"
              >
                Back to profile
              </Link>
              <UserButton afterSignOutUrl="/" />
            </div>
          </div>

          <form onSubmit={searchRecords} className="mt-6 flex flex-wrap gap-3">
            <input
              value={patientId}
              onChange={(event) => setPatientId(event.target.value)}
              placeholder="Enter patient ID (e.g., PT-1A2B3C4D)"
              className="flex-1 rounded-full border border-slate-200 px-4 py-2 text-sm"
            />
            <button
              type="submit"
              disabled={loading}
              className="rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 disabled:opacity-60"
            >
              {loading ? "Searching..." : "Search"}
            </button>
          </form>

          {error && (
            <div className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
              {error}
            </div>
          )}
        </header>

        {patient && (
          <section className="mt-8 rounded-3xl border border-white/70 bg-white/80 p-8 shadow-xl backdrop-blur">
            <h2 className="text-2xl font-semibold text-slate-900">
              Patient info
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white/90 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                  Name
                </p>
                <p className="mt-2 text-lg font-semibold text-slate-900">
                  {patient.p_name}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white/90 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                  Patient ID
                </p>
                <p className="mt-2 text-lg font-semibold text-slate-900">
                  {patient.patient_id}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white/90 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                  Email
                </p>
                <p className="mt-2 text-lg font-semibold text-slate-900">
                  {patient.p_email}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white/90 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                  Address
                </p>
                <p className="mt-2 text-lg font-semibold text-slate-900">
                  {patient.p_address}
                </p>
              </div>
            </div>
          </section>
        )}

        {patient && (
          <section className="mt-8 rounded-3xl border border-white/70 bg-white/80 p-8 shadow-xl backdrop-blur">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-semibold text-slate-900">
                  Patient records
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  View decrypted files when authorized.
                </p>
              </div>
              <span className="text-sm text-slate-500">
                {records.length} record(s)
              </span>
            </div>

            {records.length === 0 && (
              <div className="mt-6 rounded-2xl border border-slate-200 bg-white/70 p-4 text-sm text-slate-600">
                No records found for this patient.
              </div>
            )}

            {records.length > 0 && (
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
                    <a
                      href={`/api/patient-records/${record._id}/decrypt?inline=1`}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-400"
                    >
                      View
                    </a>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}
      </div>
    </main>
  );
}
