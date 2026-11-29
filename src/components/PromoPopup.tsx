import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { FaWhatsapp } from 'react-icons/fa'
import { LuSparkles, LuX as X } from 'react-icons/lu'
import { PROMO } from '../config'
import { waLink } from '../lib/wa'

const SEEN_KEY = 'promo-popup-seen'

function wasSeen(): boolean {
  try {
    return sessionStorage.getItem(SEEN_KEY) === '1'
  } catch {
    return false
  }
}

function markSeen() {
  try {
    sessionStorage.setItem(SEEN_KEY, '1')
  } catch {
    // storage unavailable; ignore
  }
}

export default function PromoPopup() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language === 'ar' ? 'ar' : 'en'
  const [open, setOpen] = useState(false)
  const closeRef = useRef<HTMLButtonElement>(null)

  // show once per browser session, shortly after the page opens
  useEffect(() => {
    if (wasSeen()) return
    const id = setTimeout(() => {
      markSeen()
      setOpen(true)
    }, 700)
    return () => clearTimeout(id)
  }, [])

  // Esc to close, lock page scroll, focus the close button
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [open])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[95] flex items-center justify-center bg-navy-1/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={PROMO.title[lang]}
      onClick={() => setOpen(false)}
    >
      <div
        className="pop-in relative w-full max-w-md overflow-hidden rounded-3xl border border-neon/50 bg-card p-8 text-center shadow-[0_0_60px_rgba(31,224,255,0.25)]"
        onClick={(e) => e.stopPropagation()}
      >
        <span aria-hidden="true" className="orb -top-16 start-1/2 size-48 -translate-x-1/2 bg-neon/30" />

        <button
          ref={closeRef}
          onClick={() => setOpen(false)}
          aria-label={t('nav.close')}
          className="absolute end-4 top-4 text-muted hover:text-text"
        >
          <X size={22} />
        </button>

        <div className="relative">
          <p className="inline-flex items-center gap-2 rounded-full border border-neon/40 bg-neon/10 px-3 py-1 text-sm font-bold text-neon">
            <LuSparkles size={15} />
            {PROMO.badge[lang]}
          </p>

          <p
            dir="ltr"
            className="text-gradient mt-4 font-heading text-8xl font-black leading-none"
          >
            {PROMO.discount}%
          </p>

          <h2 className="mt-3 font-heading text-2xl font-bold text-glow">{PROMO.title[lang]}</h2>
          <p className="mx-auto mt-2 max-w-xs text-muted">{PROMO.text[lang]}</p>

          <a
            href={waLink(PROMO.waMsg[lang])}
            target="_blank"
            rel="noreferrer"
            onClick={() => setOpen(false)}
            className="btn-neon btn-ripple mt-6 w-full"
          >
            <FaWhatsapp size={20} />
            {PROMO.cta[lang]}
          </a>
          <button
            onClick={() => setOpen(false)}
            className="mt-3 text-sm font-semibold text-muted hover:text-text"
          >
            {PROMO.later[lang]}
          </button>
        </div>
      </div>
    </div>
  )
}