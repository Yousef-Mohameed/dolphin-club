import { useTranslation } from 'react-i18next'
import { LuCheck as Check } from 'react-icons/lu'
import { Reveal } from '../lib/reveal'

export default function Tips() {
  const { t } = useTranslation()
  const items = t('programs.tips.items', { returnObjects: true }) as { h: string; t: string }[]

  return (
    <section className="mx-auto max-w-5xl px-6 pb-16">
      <Reveal>
        <div className="glow-card rounded-3xl border border-line bg-card p-8 md:p-10">
          <h2 className="font-heading text-2xl font-bold text-neon text-glow md:text-3xl">
            {t('programs.tips.title')}
          </h2>
          <ul className="mt-6 grid gap-5 md:grid-cols-2">
            {items.map((it) => (
              <li key={it.h} className="flex gap-3">
                <span className="mt-1 flex size-6 shrink-0 items-center justify-center rounded-full bg-neon/15 text-neon">
                  <Check size={14} />
                </span>
                <p className="text-muted">
                  <span className="font-bold text-text">{it.h}: </span>
                  {it.t}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  )
}
