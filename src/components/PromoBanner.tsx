import { useTranslation } from 'react-i18next'
import { FaWhatsapp } from 'react-icons/fa'
import { LuSparkles } from 'react-icons/lu'
import { CountUp } from '../lib/countup'
import { PROMO } from '../config'
import { Reveal } from '../lib/reveal'
import { waLink } from '../lib/wa'

export default function PromoBanner() {
  const { i18n } = useTranslation()
  const lang = i18n.language === 'ar' ? 'ar' : 'en'

  return (
    <section className="mx-auto max-w-7xl px-6 py-10">
      <Reveal>
        <div className="sweep relative overflow-hidden rounded-3xl border border-neon/50 bg-gradient-to-br from-neon/15 via-card to-card p-8 shadow-[0_0_40px_rgba(31,224,255,0.15)] md:p-10">
          <span aria-hidden="true" className="orb -top-16 end-10 size-56 bg-neon/30" />

          <div className="relative flex flex-col items-center gap-8 text-center md:flex-row md:justify-between md:text-start">
            <div className="flex flex-col items-center gap-5 md:flex-row">
              <span
                dir="ltr"
                className="text-gradient font-heading text-7xl font-black leading-none md:text-8xl"
              >
                <CountUp to={PROMO.discount} />%
              </span>
              <div>
                <p className="inline-flex items-center gap-2 rounded-full border border-neon/40 bg-neon/10 px-3 py-1 text-sm font-bold text-neon">
                  <LuSparkles size={15} />
                  {PROMO.badge[lang]}
                </p>
                <h2 className="mt-2 font-heading text-2xl font-bold text-glow md:text-3xl">
                  {PROMO.title[lang]}
                </h2>
                <p className="mt-2 max-w-md text-muted">{PROMO.text[lang]}</p>
              </div>
            </div>

            <a
              href={waLink(PROMO.waMsg[lang])}
              target="_blank"
              rel="noreferrer"
              className="btn-neon btn-ripple shrink-0"
            >
              <FaWhatsapp size={20} />
              {PROMO.cta[lang]}
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  )
}