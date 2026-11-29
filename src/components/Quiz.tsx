import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { LuWaves as WavesIcon, LuRotateCcw as RotateCcw } from 'react-icons/lu'
import { Reveal } from '../lib/reveal'
import { useTrial } from './TrialProvider'

// 3 questions x 3 answers; each answer scores beginner/advanced/fitness.
const QUESTIONS = [
  {
    key: 'goal',
    options: [
      { key: 'learn', score: { beginner: 2, fitness: 1, advanced: 0 } },
      { key: 'compete', score: { beginner: 0, fitness: 0, advanced: 3 } },
      { key: 'fitness', score: { beginner: 0, fitness: 3, advanced: 0 } },
    ],
  },
  {
    key: 'age',
    options: [
      { key: 'child', score: { beginner: 3, fitness: 0, advanced: 1 } },
      { key: 'teen', score: { beginner: 1, fitness: 0, advanced: 2 } },
      { key: 'adult', score: { beginner: 0, fitness: 3, advanced: 0 } },
    ],
  },
  {
    key: 'level',
    options: [
      { key: 'beginner', score: { beginner: 2, fitness: 2, advanced: 0 } },
      { key: 'intermediate', score: { beginner: 1, fitness: 1, advanced: 1 } },
      { key: 'advanced', score: { beginner: 0, fitness: 0, advanced: 3 } },
    ],
  },
] as const

type Program = 'beginner' | 'advanced' | 'fitness'

export default function Quiz() {
  const { t } = useTranslation()
  const { openTrial } = useTrial()
  const [step, setStep] = useState(0)
  const [scores, setScores] = useState<Record<Program, number>>({
    beginner: 0,
    advanced: 0,
    fitness: 0,
  })

  const result: Program | null = useMemo(() => {
    if (step < QUESTIONS.length) return null
    return (Object.entries(scores) as [Program, number][]).sort(
      (a, b) => b[1] - a[1],
    )[0][0]
  }, [step, scores])

  const answer = (score: Record<Program, number>) => {
    setScores((s) => ({
      beginner: s.beginner + score.beginner,
      advanced: s.advanced + score.advanced,
      fitness: s.fitness + score.fitness,
    }))
    setStep((v) => v + 1)
  }

  const reset = () => {
    setStep(0)
    setScores({ beginner: 0, advanced: 0, fitness: 0 })
  }

  return (
    <section className="mx-auto max-w-3xl px-6 py-16">
      <Reveal>
        <div className="glow-card rounded-3xl border border-neon/40 bg-card p-8 text-center shadow-[0_0_40px_rgba(31,224,255,0.15)] md:p-10">
          <WavesIcon size={36} className="mx-auto text-neon" />
          <h2 className="mt-3 font-heading text-3xl font-bold text-glow">
            {t('quiz.title')}
          </h2>
          <p className="mt-2 text-muted">{t('quiz.subtitle')}</p>

          {!result ? (
            <div className="mt-8" aria-live="polite">
              <p className="text-sm font-semibold text-neon">
                {t('quiz.progress', { n: step + 1, total: QUESTIONS.length })}
              </p>
              <h3 className="mt-2 text-xl font-bold">
                {t(`quiz.q.${QUESTIONS[step].key}`)}
              </h3>
              <div className="mt-6 grid gap-3">
                {QUESTIONS[step].options.map((o) => (
                  <button
                    key={o.key}
                    onClick={() => answer(o.score)}
                    className="btn-ghost btn-ripple w-full"
                  >
                    {t(`quiz.a.${o.key}`)}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="pop-in mt-8" aria-live="polite">
              <p className="text-muted">{t('quiz.resultLead')}</p>
              <p className="mt-2 font-heading text-3xl font-extrabold text-neon text-glow">
                {t(`programs.${result}.name`)}
              </p>
              <p className="mx-auto mt-3 max-w-md text-muted">
                {t(`programs.${result}.desc`)}
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-4">
                <button onClick={() => openTrial(result)} className="btn-neon btn-ripple">
                  {t('quiz.bookNow')}
                </button>
                <button onClick={reset} className="btn-ghost btn-ripple">
                  <RotateCcw size={16} />
                  {t('quiz.retake')}
                </button>
              </div>
            </div>
          )}
        </div>
      </Reveal>
    </section>
  )
}
