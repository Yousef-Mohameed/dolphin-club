// Shared helpers for the real club schedule (public/data/schedule.json).
export type Group = 'kids' | 'kidsSchools' | 'women' | 'men'
export type Session = { day: number; start: string; end: string; group: Group }

// Colors: kids yellow, women pink, men blue (same as the club's table).
export const GROUP_COLOR: Record<Group, string> = {
  kids: 'text-amber-300',
  kidsSchools: 'text-amber-300',
  women: 'text-pink-300',
  men: 'text-sky-300',
}

// The club's real schedule, built into the code (no file to download, so it always shows).
// day: 0=Sunday ... 6=Saturday. Edit here to change the schedule.
export const SESSIONS: Session[] = [
  { day: 6, start: '10:00', end: '12:00', group: 'kidsSchools' },
  { day: 6, start: '15:00', end: '16:00', group: 'kids' },
  { day: 6, start: '16:00', end: '17:00', group: 'kids' },
  { day: 6, start: '17:00', end: '18:00', group: 'women' },
  { day: 6, start: '18:00', end: '19:00', group: 'women' },
  { day: 0, start: '10:00', end: '12:00', group: 'kidsSchools' },
  { day: 1, start: '10:00', end: '11:00', group: 'women' },
  { day: 1, start: '11:00', end: '12:00', group: 'kids' },
  { day: 1, start: '19:00', end: '20:00', group: 'men' },
  { day: 2, start: '10:00', end: '12:00', group: 'kidsSchools' },
  { day: 2, start: '15:00', end: '16:00', group: 'kids' },
  { day: 2, start: '16:00', end: '17:00', group: 'kids' },
  { day: 2, start: '17:00', end: '18:00', group: 'women' },
  { day: 2, start: '18:00', end: '19:00', group: 'women' },
  { day: 2, start: '22:30', end: '23:30', group: 'men' },
  { day: 3, start: '10:00', end: '12:00', group: 'kidsSchools' },
  { day: 4, start: '10:00', end: '11:00', group: 'women' },
  { day: 4, start: '11:00', end: '12:00', group: 'kids' },
  { day: 4, start: '19:00', end: '20:00', group: 'men' },
  { day: 4, start: '21:30', end: '22:30', group: 'men' },
  { day: 5, start: '10:00', end: '12:00', group: 'kidsSchools' },
  { day: 5, start: '12:00', end: '14:00', group: 'women' },
  { day: 5, start: '18:00', end: '19:00', group: 'men' },
]

const h12 = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number)
  const hh = h % 12 === 0 ? 12 : h % 12
  return m ? `${hh}:${String(m).padStart(2, '0')}` : `${hh}`
}

// "10-12", "5-6", "9:30-10:30"
export const rangeLabel = (s: Session) => `${h12(s.start)}-${h12(s.end)}`

export type Period = 'morning' | 'afternoon' | 'evening'
export const periodOf = (s: Session): Period => {
  const h = Number(s.start.split(':')[0])
  return h < 15 ? 'morning' : h < 17 ? 'afternoon' : 'evening'
}

// Pill styling per group (border + glow), matching the club's design.
export const GROUP_PILL: Record<Group, string> = {
  kids: 'border-amber-300/80 shadow-[0_0_14px_rgba(252,211,77,0.3)]',
  kidsSchools: 'border-amber-300/80 shadow-[0_0_14px_rgba(252,211,77,0.3)]',
  women: 'border-pink-400/80 shadow-[0_0_14px_rgba(244,114,182,0.35)]',
  men: 'border-sky-400/80 shadow-[0_0_14px_rgba(56,189,248,0.35)]',
}
export const GROUP_GLOW: Record<'kids' | 'women' | 'men', string> = {
  kids: 'text-amber-300 [text-shadow:0_0_28px_rgba(252,211,77,0.45)]',
  women: 'text-pink-400 [text-shadow:0_0_28px_rgba(244,114,182,0.5)]',
  men: 'text-sky-400 [text-shadow:0_0_28px_rgba(56,189,248,0.5)]',
}

// Time-of-day word shown next to a time range (based on the start hour).
export type Part = 'morning' | 'noon' | 'afternoon' | 'evening'
export const partOf = (s: Session): Part => {
  const h = Number(s.start.split(':')[0])
  return h < 12 ? 'morning' : h < 15 ? 'noon' : h < 17 ? 'afternoon' : 'evening'
}

// "5–6" with an en dash (always left-to-right so digits keep their order)
export const rangeDash = (s: Session) => rangeLabel(s).replace('-', '\u2013')
