import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh items-center justify-center px-4">
      <div className="w-full max-w-md border border-line bg-surface px-4 py-6">
        <p className="text-[18px] tracking-[0.22em] text-ink">
          CODETERM<span className="caret text-term">_</span>
        </p>
        <p className="mt-4 text-[12px] text-ink-faint">
          <span className="text-term-deep">$ </span>cd .
        </p>
        <p className="mt-2 text-[13px] text-ink-dim">
          404 — no such file or directory.
        </p>
        <Link href="/" className="mt-4 inline-block text-[12px] text-term hover:underline">
          cd ~
        </Link>
      </div>
    </main>
  );
}
