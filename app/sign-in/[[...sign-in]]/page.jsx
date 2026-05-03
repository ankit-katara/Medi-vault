import { SignIn } from "@clerk/nextjs";
import { Space_Grotesk } from "next/font/google";

const spaceGrotesk = Space_Grotesk({ subsets: ["latin"] });

export default function Page() {
  return (
    <main
      className={`${spaceGrotesk.className} relative min-h-screen overflow-hidden bg-gradient-to-br from-sky-50 via-amber-50 to-emerald-50`}
    >
      <div className="pointer-events-none absolute -top-24 -left-20 h-72 w-72 rounded-full bg-amber-200/60 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-sky-200/70 blur-3xl" />
      <div className="pointer-events-none absolute left-1/2 top-24 h-56 w-56 -translate-x-1/2 rounded-full bg-emerald-200/50 blur-3xl" />

      <div className="relative mx-auto flex min-h-screen w-full max-w-6xl items-center px-6 py-12">
        <div className="grid w-full gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <section className="flex flex-col justify-center rounded-3xl border border-white/70 bg-white/70 p-10 shadow-xl backdrop-blur">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-700">
              Medilink Access
            </p>
            <h1 className="mt-4 text-4xl font-semibold leading-tight text-slate-900">
              Patient and doctor login for your encrypted medical vault
            </h1>
            <p className="mt-4 text-base text-slate-600">
              Upload, protect, and retrieve your medical records with AES + RSA
              encryption backed by your secure patient profile.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white/70 p-4">
                <p className="text-sm font-semibold text-slate-900">
                  Secure by design
                </p>
                <p className="mt-2 text-sm text-slate-600">
                  AES for files, RSA for keys, all stored safely.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white/70 p-4">
                <p className="text-sm font-semibold text-slate-900">
                  Always in control
                </p>
                <p className="mt-2 text-sm text-slate-600">
                  Access your records only when you are signed in.
                </p>
              </div>
            </div>
          </section>

          <section className="flex items-center justify-center">
            <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-2xl">
              <h2 className="text-xl font-semibold text-slate-900">
                Sign in to continue
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Use your email and password to access your vault.
              </p>
              <div className="mt-6">
                <SignIn afterSignInUrl="/profile" signUpUrl="/sign-up" />
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
