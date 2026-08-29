/** Separates the credential form from the OAuth providers. */
export function AuthDivider() {
  return (
    <div className="flex items-center gap-2 py-1" aria-hidden="true">
      <span className="h-px flex-1 bg-line" />
      <span className="text-[10px] tracking-[0.18em] text-ink-faint uppercase">or</span>
      <span className="h-px flex-1 bg-line" />
    </div>
  );
}
