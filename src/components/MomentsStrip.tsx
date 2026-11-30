import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { Reveal } from '../lib/reveal'

const items = [
  { file: 'promo-butterfly.jpg', alt: { en: 'Like a butterfly in the water', ar: 'زي الفراشة في المياه' } },
  { file: 'promo-infants.jpg', alt: { en: 'Infant swimming', ar: 'سباحة رضع' } },
  { file: 'promo-kids.jpg', alt: { en: 'Kids and coaches', ar: 'الأطفال والكباتن' } },
  { file: 'promo-fitness.jpg', alt: { en: 'Fitness', ar: 'لياقة بدنية' } },
  { file: 'promo-pool.jpg', alt: { en: 'Confidence jump', ar: 'قفزة الثقة' } },
]

// Horizontal swipe strip of club posters (footer with old phone number is cropped off).
export default function MomentsStrip() {
  const { i18n } = useTranslation()
  const ar = i18n.language === 'ar'
  const lang = ar ? 'ar' : 'en'
  const [active, setActive] = useState(0)
  return (
    <section className="py-14">
      <Reveal>
        <div className="mx-auto flex max-w-7xl items-end justify-between px-6">
          <h2 className="font-heading text-3xl font-bold text-glow md:text-4xl">{ar ? 'لحظات من دولفين' : 'Moments at Dolphin'}</h2>
          <Link to="/gallery" className="text-sm font-semibold text-neon hover:underline">{ar ? 'شوف المعرض' : 'See the gallery'}</Link>
        </div>
      </Reveal>
      <div
        className="mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4 [scrollbar-width:none]"
        onScroll={(e) => {
          const el = e.currentTarget
          setActive(Math.round((el.scrollLeft / (el.scrollWidth - el.clientWidth || 1)) * (items.length - 1)))
        }}
      >
        {items.map((it) => (
          <div key={it.file} className="glow-card w-[72vw] max-w-[340px] shrink-0 snap-center overflow-hidden rounded-3xl border border-line bg-card md:w-[300px]">
            <img
              src={`${import.meta.env.BASE_URL}media/photos/${it.file}`}
              alt={it.alt[lang]}
              loading="lazy"
              decoding="async"
              className="block h-[340px] w-full object-cover md:h-[360px]"
            />
          </div>
        ))}
      </div>
      <div className="mt-2 flex justify-center gap-2" aria-hidden="true">
        {items.map((_, i) => (
          <span key={i} className={`h-1.5 rounded-full transition-all ${i === active ? 'w-6 bg-neon' : 'w-1.5 bg-line'}`} />
        ))}
      </div>
    </section>
  )
}

