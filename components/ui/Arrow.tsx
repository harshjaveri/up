const Shaft = () => (
  <svg viewBox="0 0 18 16" fill="none" stroke="currentColor" strokeWidth="1.4" preserveAspectRatio="xMidYMid meet">
    <path d="M1 8h15M10 2l6 6-6 6" />
  </svg>
)

export default function Arrow() {
  return (
    <span className="arrow" aria-hidden="true">
      <Shaft />
      <Shaft />
    </span>
  )
}
