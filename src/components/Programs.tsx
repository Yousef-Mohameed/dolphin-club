import { useTranslation } from 'react-i18next'
import { LuWaves as Waves, LuActivity as Activity, LuFlame as Flame, LuTrophy as Trophy, LuClock as Clock } from 'react-icons/lu'
import { Reveal } from '../lib/reveal'
import { useTrial } from './TrialProvider'

const programs = [
  { key: 'beginner', icon: Waves },
  { key: 'intermediate', icon: Activity },
  { key: 'fitness', icon: Flame },
  { key: 'advanced', icon: Trophy },
] as const

export default function Programs() {
  const { t, i18n } = useTranslation()
  const { openTrial } = useTrial()

  return (
    <section id="programs" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-20 md:py-24">
      <Reveal className="flex flex-col items-center gap-3">
        <p className="eyebrow">{t('programs.eyebrow')}</p>
        <h2 className="text-center font-heading text-4xl font-bold text-glow md:text-5xl">
          {t('programs.title')}
        </h2>
      </Reveal>
      <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {programs.map((p, i) => (
          <Reveal key={p.key} delay={i * 110}>
            <div id={p.key} className="glow-card sweep group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-card p-8">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-3 end-5 font-heading text-7xl font-black text-neon/10 transition-colors duration-300 group-hover:text-neon/20"
              >
                0{i + 1}
              </span>
              <div className="icon-blob self-start">
                <p.icon size={30} className="text-neon" />
              </div>
              <h3 className="mt-4 font-heading text-2xl font-bold text-neon">
                {t(`programs.${p.key}.name`)}
              </h3>
              {i18n.exists(`programs.${p.key}.desc`) && (
                <p className="mt-1 text-sm font-semibold text-neon/80">{t(`programs.${p.key}.desc`)}</p>
              )}
              <p className="mt-3 text-muted">
                {p.key !== 'advanced' && (
                  <span className="font-bold text-text">{t('programs.goalLabel')}: </span>
                )}
                {t(`programs.${p.key}.goal`)}
              </p>
              <div className="mt-auto pt-6">
                <div className="flex items-center gap-3 border-t border-line/70 pt-5">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-neon/15 text-neon">
                    <Clock size={20} />
                  </span>
                  <div>
                    <p className="text-xs font-semibold tracking-wide text-muted">{t('programs.freqLabel')}</p>
                    <p className="text-base font-extrabold leading-snug text-text md:text-lg">
                      {t(`programs.${p.key}.freq`)}
                    </p>
                  </div>
                </div>
              </div>
              <button
                onClick={() => openTrial(p.key)}
                className="btn-ghost btn-ripple mt-6 self-start"
              >
                {t('programs.cta')}
              </button>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
