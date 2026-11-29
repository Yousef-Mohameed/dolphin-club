// Soft, friendly dolphin used in the marquee strip (same look on every device, unlike emoji).
export default function CuteDolphin({ size = 30, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="cd-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5fd3ff" />
          <stop offset="1" stopColor="#1b8fe0" />
        </linearGradient>
      </defs>
      <path
        d="M8 20 C6 14 9 10 13 9 C12 12 13 14 15 16 C22 10 34 10 42 16 C46 19 49 23 54 24 C58 25 60 28 58 31 C56 33 52 32 49 31 C46 40 36 48 24 47 C16 46 10 41 9 35 C8 31 9 28 8 20 Z"
        fill="url(#cd-g)"
      />
      <path d="M18 40 C28 43 42 38 49 31 C46 40 36 48 24 47 C21 46.5 19 45 18 40 Z" fill="#d9f3ff" />
      <path d="M30 14 C32 8 36 5 41 4 C40 9 39 12 37 16 Z" fill="#1b8fe0" />
      <path d="M25 38 C27 44 31 48 36 50 C35 45 33 42 31 39 Z" fill="#1b8fe0" />
      <circle cx="46" cy="25" r="2.2" fill="#082033" />
      <circle cx="46.7" cy="24.3" r=".7" fill="#fff" />
      <path d="M54 30 C51 33 48 33 46 31.5" stroke="#082033" strokeWidth="1.3" fill="none" strokeLinecap="round" />
      <circle cx="42" cy="29" r="2.2" fill="#ff9ec2" opacity=".6" />
    </svg>
  )
}
