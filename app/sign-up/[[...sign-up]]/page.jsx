import { SignUp } from "@clerk/nextjs";
import { Space_Grotesk } from "next/font/google";

const spaceGrotesk = Space_Grotesk({ subsets: ["latin"] });

export default function Page() {
  return (
    <main
      className={`${spaceGrotesk.className} relative min-h-screen overflow-hidden bg-gradient-to-br from-emerald-50 via-sky-50 to-amber-50`}
    >
      <div className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-emerald-200/60 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 left-0 h-80 w-80 rounded-full bg-amber-200/60 blur-3xl" />
      <div className="pointer-events-none absolute left-1/2 top-16 h-52 w-52 -translate-x-1/2 rounded-full bg-sky-200/50 blur-3xl" />

      <div className="relative mx-auto flex min-h-screen w-full max-w-6xl items-center px-6 py-12">
        <div className="grid w-full gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <section className="flex flex-col justify-center rounded-3xl border border-white/70 bg-white/70 p-10 shadow-xl backdrop-blur">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">
              Create account
            </p>
            <h1 className="mt-4 text-4xl font-semibold leading-tight text-slate-900">
              Build your secure patient or doctor profile in minutes
            </h1>
            <p className="mt-4 text-base text-slate-600">
              Your records stay encrypted and available whenever you need them.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white/70 p-4">
                <p className="text-sm font-semibold text-slate-900">
                  Private by default
                </p>
                <p className="mt-2 text-sm text-slate-600">
                  Only you can decrypt your uploads.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white/70 p-4">
                <p className="text-sm font-semibold text-slate-900">
                  Always portable
                </p>
                <p className="mt-2 text-sm text-slate-600">
                  Download decrypted files any time.
                </p>
              </div>
            </div>
          </section>

          <section className="flex items-center justify-center">
            <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-2xl">
              <h2 className="text-xl font-semibold text-slate-900">
                Create your account
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Sign up with your email to get started.
              </p>
              <div className="mt-6">
                <SignUp afterSignUpUrl="/onboarding" signInUrl="/sign-in" />
                <p className="mt-4 text-xs text-slate-500">
                  After sign up, you will choose Doctor or Patient and complete
                  your profile.
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
