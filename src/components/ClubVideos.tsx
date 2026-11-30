import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { LuPlay as Play, LuX as X } from 'react-icons/lu'
import { Reveal } from '../lib/reveal'
import NavArrows, { useViewerNav } from './NavArrows'

type Clip = { file: string; title: { en: string; ar: string } }

// Clips are small (480p) and only download when tapped; the cards show a light poster image.
const clips: Clip[] = [
  { file: 'lineup', title: { en: 'The whole Dolphin family', ar: 'عيلة دولفين كلها' } },
  { file: 'pool-action', title: { en: 'In the water', ar: 'جوه المية' } },
  { file: 'lifeguard-1', title: { en: 'Lifeguard training', ar: 'تدريب الإنقاذ' } },
  { file: 'lifeguard-2', title: { en: 'First aid and rescue', ar: 'إسعافات وإنقاذ' } },
  { file: 'coach-talk-1', title: { en: 'A word from the coach', ar: 'كلمة من الكابتن' } },
  { file: 'coach-talk-2', title: { en: 'Coach at the pool', ar: 'الكابتن على الحمام' } },
  { file: 'coach-talk-3', title: { en: 'Coach: in-water training', ar: 'الكابتن: تدريب في المياه' } },
]

export default function ClubVideos() {
  const { i18n } = useTranslation()
  const ar = i18n.language === 'ar'
  const lang = ar ? 'ar' : 'en'
  const base = `${import.meta.env.BASE_URL}media/clips/`
  const [open, setOpen] = useState<number | null>(null)
  const nav = useViewerNav(clips.length, open ?? 0, ar, setOpen as (i: number) => void, () => setOpen(null), open !== null)
  const cur = open !== null ? clips[open] : null
  const [first, ...rest] = clips

  const Card = ({ c, big = false }: { c: Clip; big?: boolean }) => (
    <button
      onClick={() => setOpen(clips.indexOf(c))}
      aria-label={c.title[lang]}
      className={`glow-card group relative block w-full overflow-hidden rounded-3xl border border-line bg-card text-start ${big ? 'aspect-video md:aspect-[21/9]' : 'aspect-video'}`}
    >
      <img src={`${base}${c.file}.jpg`} alt="" loading="lazy" decoding="async" className="size-full object-cover transition duration-500 group-hover:scale-105" />
      <span className="absolute inset-0 bg-gradient-to-t from-navy-1/85 via-navy-1/10 to-transparent" />
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="flex size-14 items-center justify-center rounded-full bg-neon/90 text-navy-1 shadow-[0_0_30px_rgba(31,224,255,0.6)] transition group-hover:scale-110 md:size-16">
          <Play size={26} className="translate-x-0.5" />
        </span>
      </span>
      <span className="absolute inset-x-0 bottom-0 p-4 font-heading text-lg font-bold text-white md:text-xl">{c.title[lang]}</span>
    </button>
  )

  return (
    <section className="mx-auto max-w-7xl px-6 pt-10">
      <Reveal>
        <h2 className="text-center font-heading text-4xl font-bold text-glow">{ar ? 'فيديوهات النادي' : 'Club videos'}</h2>
        <p className="mt-3 text-center text-muted">{ar ? 'اضغط على أي فيديو لتشغيله. الفيديوهات خفيفة على الباقة.' : 'Tap a video to play it. Light on your data.'}</p>
      </Reveal>
      <div className="mt-10 space-y-5">
        <Reveal><Card c={first} big /></Reveal>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((c, i) => (
            <Reveal key={c.file} delay={(i % 3) * 80}><Card c={c} /></Reveal>
          ))}
        </div>
      </div>
      {cur && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-navy-1/90 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" onClick={() => setOpen(null)} {...nav.touchProps}>
          <div className="relative w-full max-w-3xl" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setOpen(null)} aria-label="close" className="absolute -top-10 end-0 text-white hover:text-neon"><X size={26} /></button>
            <video
              key={cur.file}
              src={`${base}${cur.file}.mp4`}
              poster={`${base}${cur.file}.jpg`}
              controls
              autoPlay
              playsInline
              preload="auto"
              className="mx-auto max-h-[78vh] w-full rounded-2xl border border-neon/40 bg-black shadow-[0_0_50px_rgba(31,224,255,0.25)]"
            />
            <p className="mt-3 text-center font-semibold text-white">{cur.title[lang]}</p>
          </div>
          <NavArrows onLeft={nav.left} onRight={nav.right} ar={ar} />
        </div>
      )}
    </section>
  )
}
