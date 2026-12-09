export function PaperPlane({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 40" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M2 18 46 2 28 38l-6-14z" />
      <path d="M22 24 46 2" stroke="var(--background)" strokeWidth="1.5" fill="none" />
    </svg>
  );
}

export function Wave({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 24"
      preserveAspectRatio="none"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
      className={className}
    >
      <path d="M0 12c50-14 100-14 150 0s100 14 150 0 100-14 150 0 100 14 150 0 100-14 150 0 100 14 150 0 100-14 150 0 100 14 150 0" />
    </svg>
  );
}
