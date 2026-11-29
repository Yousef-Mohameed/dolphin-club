import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { FaWhatsapp } from 'react-icons/fa'
import { LuClock, LuUsers, LuGraduationCap, LuChevronDown } from 'react-icons/lu'
import Waves from './Waves'
import RippleLayer from './RippleLayer'
import { openWaForm } from '../lib/waForm'
import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react'
import CuteDolphin from './CuteDolphin'
import { CLUB } from '../config'

const trustIcons = [LuClock, LuUsers, LuGraduationCap] as const

// The hero photo lives in src/assets. Any name starting with "hero-swimmer"
// works (jpg, jpeg, png, webp), so a stray ".jpg.jpeg" can't break the page.
const heroFiles = import.meta.glob('../assets/hero-pro*.{jpg,jpeg,png,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>

const swimmerSrc = Object.values(heroFiles)[0]

function StaggeredWords({ text, base, gradient = false }: { text: string; base: number; gradient?: boolean }) {
  return (
    <>
      {text.split(' ').map((word, i) => (
        <span
          key={i}
          className={`rise ${gradient ? 'text-gradient' : ''}`}
          style={{ animationDelay: `${base + i * 110}ms` }}
        >
          {word}
          {i < text.split(' ').length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </>
  )
}

export default function Hero() {
  const { t } = useTranslation()
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  // 0 at the top of the page, 1 when the hero has scrolled out of view.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.25])
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '12%'])
  const textY = useTransform(scrollYProgress, [0, 1], [0, -90])
  const textOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])
  const wavesY = useTransform(scrollYProgress, [0, 1], [0, 50])
  // The dolphin leaps across in an arc while scrolling.
  const dX = useTransform(scrollYProgress, [0.05, 0.9], ['-15vw', '105vw'])
  const dY = useTransform(scrollYProgress, [0.05, 0.3, 0.5, 0.7, 0.9], [90, -40, -150, -40, 90])
  const dRot = useTransform(scrollYProgress, [0.05, 0.3, 0.5, 0.7, 0.9], [-40, -25, 0, 25, 40])
  const dOpacity = useTransform(scrollYProgress, [0, 0.06, 0.85, 0.95], [0, 1, 1, 0])
  const on = !reduce

  return (
    <section ref={ref} className="relative flex min-h-[100svh] items-center overflow-hidden">
      {/* backdrop: the swimmer photo. Flipped in English so the swimmer sits on the right
          and the text on the left; in Arabic it stays as is (swimmer left, text right). */}
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
        <motion.div className="hero-zoom absolute inset-0" style={on ? { scale: bgScale, y: bgY } : undefined}>
          {swimmerSrc && (
            <img
              src={swimmerSrc}
              alt=""
              className="size-full object-cover object-[30%_50%] ltr:-scale-x-100"
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
          )}
        </motion.div>
        <div className="hero-scrim absolute inset-0" />
      </div>

      <motion.div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-28 pt-28 lg:pt-24" style={on ? { y: textY, opacity: textOpacity } : undefined}>
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2.5 rounded-full border border-neon/40 bg-neon/10 px-4 py-1.5 text-sm font-bold text-neon backdrop-blur-sm">
            <span className="live-dot" />
            {t('hero.badge')}
          </p>
          <h1 className="mt-6 font-heading text-[2.9rem] font-black leading-[1.04] text-glow sm:text-6xl lg:text-7xl">
            <StaggeredWords text={t('hero.title1')} base={150} />
            <br />
            <StaggeredWords text={t('hero.title2')} base={420} gradient />
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">{t('hero.subtitle')}</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <button type="button" onClick={openWaForm} className="btn-neon btn-ripple">
              <FaWhatsapp size={20} />
              {t('hero.ctaWhatsapp')}
            </button>
            <Link to="/programs" className="btn-ghost btn-ripple">
              {t('hero.ctaPrograms')}
            </Link>
          </div>
          <div className="mt-9 flex flex-wrap gap-3">
            {trustIcons.map((Icon, i) => {
              const cls =
                'inline-flex items-center gap-2 rounded-full border border-line/60 bg-card/50 px-4 py-2 text-sm font-semibold text-muted backdrop-blur-md'
              const inner = (
                <>
                  <Icon size={16} className="shrink-0 text-neon" />
                  {t(`hero.trust.${i}`)}
                </>
              )
              // The "22K+ followers" chip opens the club's Facebook page.
              return i === 1 ? (
                <a key={i} href={CLUB.facebook} target="_blank" rel="noreferrer" className={`${cls} transition hover:border-neon hover:text-neon`}>
                  {inner}
                </a>
              ) : (
                <span key={i} className={cls}>
                  {inner}
                </span>
              )
            })}
          </div>
        </div>
      </motion.div>

      {on && (
        <motion.div aria-hidden="true" className="pointer-events-none absolute bottom-40 left-0 z-20" style={{ x: dX, y: dY, rotate: dRot, opacity: dOpacity }}>
          <CuteDolphin size={84} />
        </motion.div>
      )}

      {/* scroll cue */}
      <a
        href="#programs"
        aria-label={t('hero.scroll')}
        className="scroll-cue absolute bottom-36 left-1/2 z-20 hidden -translate-x-1/2 text-neon/80 md:block"
      >
        <LuChevronDown size={30} />
      </a>

      <RippleLayer />
      <motion.div className="absolute inset-x-0 bottom-0" style={on ? { y: wavesY } : undefined}>
        <Waves height={130} />
      </motion.div>
    </section>
  )
}