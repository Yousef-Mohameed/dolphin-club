// Light CSS-only water bubbles rising through the hero (no images, no JS animation loop).
const BUBBLES = Array.from({ length: 16 }, (_, i) => ({
  left: (i * 37 + 8) % 96,
  size: 6 + ((i * 7) % 5) * 5,
  dur: 9 + ((i * 5) % 7) * 1.6,
  delay: -((i * 3.1) % 12),
  sway: ((i % 2 ? 1 : -1) * (12 + (i % 4) * 6)),
}))

export default function Bubbles() {
  return (
    <div aria-hidden="true" className="bubbles pointer-events-none absolute inset-0 z-[5] overflow-hidden">
      {BUBBLES.map((b, i) => (
        <span
          key={i}
          className="bubble"
          style={{
            left: `${b.left}%`,
            width: b.size,
            height: b.size,
            animationDuration: `${b.dur}s`,
            animationDelay: `${b.delay}s`,
            ['--sway' as string]: `${b.sway}px`,
          }}
        />
      ))}
    </div>
  )
}
