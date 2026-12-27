import Link from "next/link";
import { getDownload } from "@/lib/downloads";

export const metadata = {
  title: "Start Your Trial | Shotmap Studio",
  description: "Download Shotmap Studio for Mac and start the 7-day trial inside the app."
};

export default function TrialPage() {
  const appDownload = getDownload("mac-app");

  return (
    <main className="relative z-10 min-h-screen overflow-hidden px-5 py-8 text-white sm:px-8 lg:py-10">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-blue-500/10 blur-3xl" />
      <div className="relative mx-auto flex min-h-[calc(100vh-5rem)] max-w-5xl flex-col">
        <nav className="flex items-center justify-between gap-4 text-sm">
          <Link prefetch={true} href="/" className="inline-flex min-h-[44px] items-center font-semibold text-blue-200 transition hover:text-white">
            Back to Shotmap Studio
          </Link>
          <Link prefetch={true} href="/download" className="inline-flex min-h-[44px] items-center text-slate-400 transition hover:text-white">
            Download page
          </Link>
        </nav>

        <section className="flex flex-1 items-center justify-center py-16">
          <div className="w-full max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.34em] text-blue-300">
              Free 7-day trial
            </p>
            <h1 className="mx-auto mt-5 max-w-3xl text-5xl font-semibold leading-none text-white sm:text-6xl">
              Start your trial inside the app.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Your seven-day trial starts automatically the first time you open Shotmap Studio on an eligible Mac. No email or trial code is required.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3">
              {appDownload?.available ? (
                <>
                  <a
                    href={appDownload.publicPath ?? `/download/${appDownload.slug}`}
                    download={appDownload.filename}
                    className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-electric px-9 py-3.5 text-sm font-semibold text-white shadow-glow transition hover:bg-blue-400 active:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0d]"
                  >
                    Download for Mac
                  </a>
                  <p className="text-sm text-slate-400">{appDownload.version} · {appDownload.sizeLabel ?? "Mac installer"}</p>
                </>
              ) : (
                <p className="text-sm text-slate-400">Installer coming soon.</p>
              )}
            </div>

            <div className="mx-auto mt-10 grid max-w-2xl gap-3 text-left">
              {[
                "Open the downloaded disk image.",
                "Drag Shotmap Studio into Applications.",
                "Open Shotmap Studio from Applications to start your trial."
              ].map((step, index) => (
                <div
                  key={step}
                  className="grid grid-cols-[2.25rem_1fr] items-start gap-4 rounded-2xl border border-blue-300/20 bg-white/[0.06] p-4 shadow-cinematic"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-400/15 text-sm font-semibold text-blue-200">
                    {index + 1}
                  </span>
                  <p className="pt-1 text-base leading-7 text-slate-200">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
