import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router'
import { useTranslation } from 'react-i18next'
import ScheduleWidget from '../components/ScheduleWidget'
import { Reveal } from '../lib/reveal'
import { useSEO } from '../lib/seo'
import {
  GROUP_COLOR,
  GROUP_GLOW,
  GROUP_PILL,
  SESSIONS,
  partOf,
  rangeDash,
  type Group,
  type Session,
} from '../lib/schedule'

const DAYS = [6, 0, 1, 2, 3, 4, 5] // Saturday first
type Key = 'kids' | 'women' | 'men'
// One page per audience (tabs). Kids includes the swim-school slots.
const SECTIONS: { key: Key; groups: Group[] }[] = [
  { key: 'men', groups: ['men'] },
  { key: 'women', groups: ['women'] },
  { key: 'kids', groups: ['kids', 'kidsSchools'] },
]

export default function SchedulePage() {
  const { t, i18n } = useTranslation()
  const ar = i18n.language === 'ar'
  const sessions: Session[] = SESSIONS
  const [params] = useSearchParams()
  const wanted = params.get('group')
  const fromUrl: Key | null = wanted === 'men' || wanted === 'women' || wanted === 'kids' ? wanted : null
  const [active, setActive] = useState<Key>(fromUrl ?? 'men')
  // /schedule?group=women opens the women tab (also when the link changes while on the page)
  useEffect(() => {
    if (fromUrl) setActive(fromUrl).0
  }, [fromUrl])
  useSEO({ title: t('seo.scheduleTitle'), description: t('seo.scheduleDesc') })


  const dayFmt = new Intl.DateTimeFormat(ar ? 'ar-EG' : 'en-GB', { weekday: 'long' })
  const dayName = (d: number) => dayFmt.format(new Date(2026, 0, 4 + d)) // Jan 4 2026 is Sunday

  const sec = SECTIONS.find((s) => s.key === active)!
  const mine = sessions.filter((s) => sec.groups.includes(s.group))
  const days = new Set(mine.map((s) => s.day)).size

  // counts with correct Arabic number words
  const count = (n: number, one: string, two: string, few: string, many: string) =>
    n === 1 ? one : n === 2 ? two : n <= 10 ? `${n} ${few}` : `${n} ${many}`
  const summary = ar
    ? `${count(mine.length, 'حصة واحدة', 'حصتان', 'حصص', 'حصة')} في الأسبوع · ${count(days, 'يوم واحد', 'يومان', 'أيام', 'يوم')}`
    : `${mine.length} session${mine.length === 1 ? '' : 's'} a week · ${days} day${days === 1 ? '' : 's'}`

  return (
    <main className="pt-6">
      <ScheduleWidget />
      <section className="mx-auto max-w-2xl px-6 pb-20">
        <p className="text-center text-sm font-semibold text-neon">{t('schedulePage.title')}</p>

        <div role="tablist" className="mt-6 flex flex-nowrap justify-center gap-2 sm:gap-3">
          {SECTIONS.map((s) => (
            <button
              key={s.key}
              role="tab"
              aria-selected={active === s.key}
              onClick={() => setActive(s.key)}
              className={`rounded-full border-2 px-4 py-2.5 text-base font-bold sm:px-8 sm:py-3 sm:text-lg md:px-10 md:text-xl transition ${
                active === s.key
                  ? `${GROUP_PILL[s.key]} bg-card ${GROUP_COLOR[s.key]}`
                  : 'border-line text-muted hover:text-text'
              }`}
            >
              {t(`schedulePage.sections.${s.key}`)}
            </button>
          ))}
        </div>

        <Reveal key={active}>
          <h1 className={`mt-6 font-heading text-6xl font-black md:text-7xl ${GROUP_GLOW[active]}`}>
            {t(`schedulePage.sections.${active}`)}
          </h1>
          <p className="mt-3 text-muted">{summary}</p>

          <div className="mt-8 flex flex-col gap-3">
            {DAYS.map((day) => {
              const items = mine
                .filter((s) => s.day === day)
                .sort((a, b) => a.start.localeCompare(b.start))
              return items.length === 0 ? (
                <div
                  key={day}
                  className="flex items-center gap-4 rounded-2xl border border-dashed border-line/70 px-5 py-4"
                >
                  <span className="w-24 shrink-0 font-bold text-muted">{dayName(day)}</span>
                  <span className="text-sm text-muted">{t('schedulePage.none')}</span>
                </div>
              ) : (
                <div
                  key={day}
                  className="flex flex-wrap items-center gap-x-4 gap-y-3 rounded-2xl border border-line bg-card/70 px-5 py-4"
                >
                  <span className="w-24 shrink-0 font-bold">{dayName(day)}</span>
                  <div className="flex flex-wrap gap-2">
                    {items.map((s, i) => (
                      <span
                        key={i}
                        className={`inline-flex items-center gap-2 rounded-xl border bg-bg px-3 py-1.5 ${GROUP_PILL[s.group]}`}
                      >
                        <span dir="ltr" className="font-bold tabular-nums">
                          {rangeDash(s)}
                        </span>
                        <span className={`text-xs ${GROUP_COLOR[s.group]}`}>
                          {t(`schedulePage.parts.${partOf(s)}`)}
                        </span>
                        {s.group === 'kidsSchools' && (
                          <span className={`text-xs font-semibold ${GROUP_COLOR[s.group]}`}>
                            · {t('schedulePage.schoolTag')}
                          </span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </Reveal>
        <p className="mt-8 text-center text-sm text-muted">{t('schedulePage.note')}</p>
      </section>
    </main>
  )
}
