import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { LuX as X } from 'react-icons/lu'
import { Reveal } from '../lib/reveal'
import NavArrows, { useViewerNav } from './NavArrows'

export type Photo = { file: string; alt: { en: string; ar: string } }

// Tap-to-enlarge photo viewer with previous/next.
function Viewer({ photos, index, onIndex, onClose }: { photos: Photo[]; index: number; onIndex: (i: number) => void; onClose: () => void }) {
  const { i18n } = useTranslation()
  const ar = i18n.language === 'ar'
  const lang = ar ? 'ar' : 'en'
  const photo = photos[index]
  const nav = useViewerNav(photos.length, index, ar, onIndex, onClose)
  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-navy-1/90 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
      {...nav.touchProps}
    >
      <button onClick={onClose} aria-label="close" className="absolute end-5 top-5 z-10 text-white hover:text-neon">
        <X size={28} />
      </button>
      <figure className="max-h-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
        <img
          key={photo.file}
          src={`${import.meta.env.BASE_URL}media/photos/${photo.file}`}
          alt={photo.alt[lang]}
          className="max-h-[78vh] w-auto max-w-full rounded-2xl border border-neon/40 shadow-[0_0_50px_rgba(31,224,255,0.25)]"
        />
        <figcaption className="mt-3 text-center font-semibold text-white">
          {photo.alt[lang]} <span className="text-white/50">({index + 1}/{photos.length})</span>
        </figcaption>
      </figure>
      <NavArrows onLeft={nav.left} onRight={nav.right} ar={ar} />
    </div>
  )
}

// Masonry-style grid (CSS columns), images load lazily to save data.
export function PhotoGrid({ photos, cols = 'md:columns-3' }: { photos: Photo[]; cols?: string }) {
  const { i18n } = useTranslation()
  const lang = i18n.language === 'ar' ? 'ar' : 'en'
  const [open, setOpen] = useState<number | null>(null)
  return (
    <>
      <div className={`columns-2 gap-4 ${cols}`}>
        {photos.map((p, i) => (
          <Reveal key={p.file} delay={(i % 3) * 80} className="mb-4 break-inside-avoid">
            <button
              onClick={() => setOpen(i)}
              className="glow-card group relative block w-full overflow-hidden rounded-3xl border border-line bg-card"
              aria-label={p.alt[lang]}
            >
              <img
                src={`${import.meta.env.BASE_URL}media/photos/${p.file}`}
                alt={p.alt[lang]}
                loading="lazy"
                decoding="async"
                className="block w-full transition duration-500 group-hover:scale-105"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-1/90 to-transparent p-3 pt-8 text-start text-sm font-semibold text-white opacity-0 transition group-hover:opacity-100 max-md:opacity-100">
                {p.alt[lang]}
              </span>
            </button>
          </Reveal>
        ))}
      </div>
      {open !== null && <Viewer photos={photos} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </>
  )
}
