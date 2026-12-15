/** Thin strip echoing the flag: green, gold, black, gold, blue. */
export function TzStripe({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`h-1 w-full ${className}`}
      style={{
        background:
          "linear-gradient(90deg,#1eb53a 0 38%,#fcd116 38% 44%,#000 44% 56%,#fcd116 56% 62%,#00a3dd 62% 100%)",
      }}
    />
  );
}
