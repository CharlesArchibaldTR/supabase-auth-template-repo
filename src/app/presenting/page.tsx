import Link from "next/link";

export default function PresentingPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 text-slate-900">
      <Link
        href="/"
        className="text-sm font-medium text-sky-700 hover:text-sky-900"
      >
        ← Back to home
      </Link>
      <h1 className="mt-8 text-3xl font-semibold tracking-tight">Presenter materials</h1>
      <p className="mt-4 text-slate-600">
        Markdown files live in the repository (not bundled as routes). Open them in your editor or
        preview:
      </p>
      <ul className="mt-6 list-disc space-y-2 pl-5 text-slate-800">
        <li>
          <code className="rounded bg-slate-100 px-1.5 py-0.5 text-sm">docs/campfire-deck.md</code>{" "}
          — ~45 min slide outline
        </li>
        <li>
          <code className="rounded bg-slate-100 px-1.5 py-0.5 text-sm">docs/PRESENTATION.md</code> —
          short live-demo checklist
        </li>
      </ul>
    </div>
  );
}
