// BGH — Bettergrow Holding wordmark, drawn in code (same construction as the
// main site): heavy "BGH" with the orange rounded corner hugging the top
// right, spaced-caps subline underneath. Scales with the parent font-size.
export function Logo({
  wordmarkClass = "text-plum",
  sub = "Bettergrow Holding",
  subClass = "text-accent",
}: {
  wordmarkClass?: string;
  sub?: string | null;
  subClass?: string;
}) {
  return (
    <span className="inline-flex flex-col">
      <span
        className={`inline-flex items-start font-black leading-[0.95] tracking-tight ${wordmarkClass}`}
      >
        BGH
        <svg
          viewBox="0 0 100 100"
          className="ml-[0.06em] mt-[-0.06em] h-[0.5em] w-[0.5em] flex-none"
          aria-hidden="true"
        >
          <path
            d="M14 26 L64 26 Q74 26 74 36 L74 86"
            fill="none"
            stroke="#DE5729"
            strokeWidth="26"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      {sub && (
        <span
          className={`mt-[0.18em] text-[0.30em] font-semibold uppercase leading-none tracking-[0.28em] ${subClass}`}
        >
          {sub}
        </span>
      )}
    </span>
  );
}
