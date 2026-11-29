import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'

function CuteDolphin({ size, className }: { size: number; className?: string }) {
  return (
    <span aria-hidden="true" className={className} style={{ fontSize: size, lineHeight: 1 }}>
      🐬
    </span>
  )
}

const COUNT = 6
// Where each marquee item goes (same order as marquee.0 ... marquee.5 in the i18n files).
const TARGETS = [
  '/programs#beginner', // تعليم سباحة
  '/programs#advanced', // فريق البطولات
  '/programs#fitness', // لياقة للكبار
  '/schedule?group=women', // مواعيد للسيدات
  '/schedule?group=kids', // رضّع وأطفال
  '/about', // أساتذة جامعة بنها
]

export default function Marquee() {
  const { t } = useTranslation()
  const items = Array.from({ length: COUNT }, (_, i) => t(`marquee.${i}`))
  const doubled = [...items, ...items]

  return (
    <div className="marquee relative border-y border-line/50 bg-card/40 py-4 backdrop-blur-sm">
      <div className="marquee-track" dir="ltr">
        {doubled.map((item, i) => (
          <span key={i} className="inline-flex shrink-0 items-center gap-12" aria-hidden={i >= COUNT}>
            <Link
              to={TARGETS[i % COUNT]}
              tabIndex={i >= COUNT ? -1 : 0}
              className="font-heading text-lg font-bold uppercase tracking-[0.18em] text-text/85 transition-colors hover:text-neon md:text-xl"
            >
              {item}
            </Link>
            <CuteDolphin size={34} className="shrink-0" />
          </span>
        ))}
      </div>
    </div>
  )
}
