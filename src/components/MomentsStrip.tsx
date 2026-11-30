import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { LuChevronLeft as Left, LuChevronRight as Right } from 'react-icons/lu'
import { Link } from 'react-router'
import { Reveal } from '../lib/reveal'

const items = [
  { file: 'pool-drill.jpg', alt: { en: 'Training on the pool edge', ar: 'تدريب على حافة الحمام' } },
  { file: 'promo-butterfly.jpg', alt: { en: 'Like a butterfly in the water', ar: 'زي الفراشة في المياه' } },
  { file: 'promo-kids.jpg', alt: { en: 'Kids and coaches', ar: 'الأطفال والكباتن' } },
  { file: 'promo-fitness.jpg', alt: { en: 'Fitness', ar: 'لياقة بدنية' } },
  { file: 'pool-fans.jpg', alt: { en: 'Cheering at the poolside', ar: 'تشجيع على الحمام' } },
  { file: 'team.jpg', alt: { en: 'The coaching team', ar: 'فريق الكباتن' } },
  { file: 'promo-pool.jpg', alt: { en: 'Confidence jump', ar: 'قفزة الثقة' } },
]

// Horizontal swipe strip of club posters (footer with old phone number is cropped off).
export default function MomentsStrip() {
  const { i18n } = useTranslation()
  const ar = i18n.language === 'ar'
  const lang = ar ? 'ar' : 'en'
  const [active, setActive] = useState(0)
  const [edge, setEdge] = useState({ left: false, right: true })
  const ref = useRef<HTMLDivElement | null>(null)

  // Physical left/right scroll, so it behaves the same in Arabic (RTL) and English.
  const go = (dir: -1 | 1) => {
    const el = ref.current
    if (!el) return
    const card = el.querySelector('div')?.getBoundingClientRect().width ?? 300
    el.scrollBy({ left: dir * (card + 20), behavior: 'smooth' })
  }
  const update = (el: HTMLDivElement) => {
    const max = el.scrollWidth - el.clientWidth || 1
    const pos = Math.abs(el.scrollLeft)
    setActive(Math.round((pos / max) * (items.length - 1)))
    // Geometry based, so it is correct in both RTL and LTR.
    const box = el.getBoundingClientRect()
    const cards = Array.from(el.children) as HTMLElement[]
    const minLeft = Math.min(...cards.map((c) => c.getBoundingClientRect().left))
    const maxRight = Math.max(...cards.map((c) => c.getBoundingClientRect().right))
    setEdge({ left: minLeft < box.left - 8, right: maxRight > box.right + 8 })
  }
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const run = () => update(el)
    const ro = new ResizeObserver(run)
    ro.observe(el)
    const t = window.setTimeout(run, 500)
    const t2 = window.setTimeout(run, 1800)
    return () => {
      ro.disconnect()
      window.clearTimeout(t)
      window.clearTimeout(t2)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  const arrow =
    'absolute top-1/2 z-10 hidden size-11 -translate-y-1/2 items-center justify-center rounded-full border border-neon/50 bg-navy-1/80 text-neon shadow-[0_0_20px_rgba(31,224,255,0.3)] backdrop-blur transition hover:bg-neon hover:text-navy-1 disabled:pointer-events-none disabled:opacity-30 sm:flex'
  return (
    <section className="py-14">
      <Reveal>
        <div className="mx-auto flex max-w-7xl items-end justify-between px-6">
          <h2 className="font-heading text-3xl font-bold text-glow md:text-4xl">{ar ? 'لحظات من دولفين' : 'Moments at Dolphin'}</h2>
          <Link to="/gallery" className="text-sm font-semibold text-neon hover:underline">{ar ? 'شوف المعرض' : 'See the gallery'}</Link>
        </div>
      </Reveal>
      <div className="relative mx-auto mt-8 max-w-[1500px]">
        <button onClick={() => go(-1)} disabled={!edge.left} aria-label={ar ? 'السابق' : 'Previous'} className={`${arrow} left-3`}>
          <Left size={22} />
        </button>
        <button onClick={() => go(1)} disabled={!edge.right} aria-label={ar ? 'التالي' : 'Next'} className={`${arrow} right-3`}>
          <Right size={22} />
        </button>
      <div
        tabIndex={0}
        role="region"
        aria-label={ar ? 'لحظات من دولفين' : 'Moments at Dolphin'}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4 outline-none [scrollbar-width:none]"
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1) }
          if (e.key === 'ArrowRight') { e.preventDefault(); go(1) }
        }}
        onScroll={(e) => update(e.currentTarget)}
        ref={ref}
      >
        {items.map((it) => (
          <div key={it.file} className="glow-card w-[72vw] max-w-[360px] shrink-0 snap-center overflow-hidden rounded-3xl border border-line bg-card md:w-[400px]">
            <img
              src={`${import.meta.env.BASE_URL}media/photos/${it.file}`}
              alt={it.alt[lang]}
              loading="lazy"
              decoding="async"
              className="block h-[360px] w-full object-cover md:h-[440px]"
            />
          </div>
        ))}
      </div>
      </div>
      <div className="mt-2 flex justify-center gap-2" aria-hidden="true">
        {items.map((_, i) => (
          <span key={i} className={`h-1.5 rounded-full transition-all ${i === active ? 'w-6 bg-neon' : 'w-1.5 bg-line'}`} />
        ))}
      </div>
    </section>
  )
}
