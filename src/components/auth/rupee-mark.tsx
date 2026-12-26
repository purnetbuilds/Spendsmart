/** A giant ₹ that draws itself. Its two bars run off both sides, like the lines in a passbook. */
export function RupeeMark({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 372 460" className={className} fill="none" stroke="currentColor" strokeWidth={56} overflow="visible">
      <clipPath id="rupee-foot">
        <rect x={-1000} y={-100} width={2400} height={560} />
      </clipPath>
      <g clipPath="url(#rupee-foot)">
        <path className="draw" pathLength={1} d="M-700 28H1100" />
        <path className="draw draw-2" pathLength={1} d="M-700 138H1100" />
        <path className="draw draw-3" pathLength={1} d="M86 28H186A110 110 0 0 1 186 248H86L336 510" />
      </g>
    </svg>
  );
}
