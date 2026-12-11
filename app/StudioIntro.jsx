// The studio mark is drawn on the photographic plate, leaving the page usable from first paint.
export default function StudioIntro() {
  return <span className="plate-seal" aria-hidden="true">
    <svg viewBox="0 0 60 60" fill="none" focusable="false">
      <circle cx="30" cy="30" r="26" pathLength="100" />
      <path d="M30 8 49 19v22L30 52 11 41V19Z M30 8l19 33H11Z" pathLength="100" />
    </svg>
  </span>
}
