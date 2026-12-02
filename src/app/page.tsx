export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center bg-neutral-950 px-6 py-24 text-neutral-100">
      <div className="w-full max-w-2xl space-y-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-neutral-800 bg-neutral-900/70 px-3.5 py-1 text-xs font-medium text-neutral-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          Nour Eldin 2027 — Portfolio Foundation
        </div>

        <div className="space-y-4">
          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Nour Eldin Abbas
          </h1>
          <p className="text-lg text-neutral-400">
            Senior Product Designer — AI Products, Fintech, Design Systems &amp;
            Bilingual RTL/LTR Experiences.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 pt-2 text-sm">
          <a
            href="/cv/Nour-Eldin-Abbas-CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-white px-4 py-2.5 font-medium text-neutral-950 transition hover:bg-neutral-200"
          >
            Download CV
          </a>
          <a
            href="https://www.linkedin.com/in/nour-eldin-a-526685145/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-neutral-800 px-4 py-2.5 font-medium text-neutral-200 transition hover:border-neutral-600 hover:bg-neutral-900"
          >
            LinkedIn
          </a>
          <a
            href="https://noureldin.framer.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-neutral-800 px-4 py-2.5 font-medium text-neutral-200 transition hover:border-neutral-600 hover:bg-neutral-900"
          >
            Previous Portfolio
          </a>
          <a
            href="mailto:noureldin.ab98@gmail.com"
            className="rounded-lg border border-neutral-800 px-4 py-2.5 font-medium text-neutral-200 transition hover:border-neutral-600 hover:bg-neutral-900"
          >
            Email
          </a>
        </div>
      </div>
    </main>
  );
}
