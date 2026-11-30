import { useTranslation } from 'react-i18next'
import { LuMapPin as MapPin, LuPhone as Phone, LuClock as Clock } from 'react-icons/lu'
import { FaFacebookF, FaTiktok } from 'react-icons/fa'
import { CLUB } from '../config'
import PaymentMethods from '../components/PaymentMethods'
import WhatsAppForm from '../components/WhatsAppForm'
import { Reveal } from '../lib/reveal'
import { useSEO } from '../lib/seo'
import { useTrial } from '../components/TrialProvider'

export default function ContactPage() {
  const { t, i18n } = useTranslation()
  const { openTrial } = useTrial()
  const lang = i18n.language === 'ar' ? 'ar' : 'en'
  const ar = lang === 'ar'
  useSEO({ title: t('seo.contactTitle'), description: t('seo.contactDesc') })

  return (
    <main className="mx-auto max-w-6xl px-6 py-14">
      <Reveal>
        <h1 className="text-center font-heading text-4xl font-bold text-glow">{t('contact.title')}</h1>
      </Reveal>
      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <Reveal>
          <div className="glow-card h-full space-y-5 rounded-3xl border border-line bg-card p-8">
            <a href={CLUB.maps} target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-neon">
              <MapPin className="shrink-0 text-neon" size={20} /> {CLUB.address[lang]}
            </a>
            <a href={`tel:+${CLUB.whatsapp}`} className="flex items-center gap-3 hover:text-neon" dir="ltr">
              <Phone className="shrink-0 text-neon" size={20} /> {CLUB.phoneDisplay}
            </a>
            <p className="flex items-center gap-3"><Clock className="shrink-0 text-neon" size={20} /> {CLUB.hours[lang]}</p>
            <div className="flex flex-wrap gap-4 pt-3">
              <a href={CLUB.maps} target="_blank" rel="noreferrer" className="btn-neon btn-ripple">
                <MapPin size={18} />
                {ar ? 'افتح الموقع على الخريطة' : 'Open on Google Maps'}
              </a>
              <a href={CLUB.facebook} target="_blank" rel="noreferrer" className="btn-ghost btn-ripple">
                <FaFacebookF size={16} />
                {ar ? 'صفحتنا على فيسبوك' : 'Our Facebook page'}
              </a>
              <a href={CLUB.tiktok} target="_blank" rel="noreferrer" className="btn-ghost btn-ripple">
                <FaTiktok size={16} />
                {ar ? 'تيك توك' : 'TikTok'}
              </a>
              <button onClick={() => openTrial()} className="btn-ghost btn-ripple">
                {t('hero.ctaTrial')}
              </button>
            </div>
          </div>
        </Reveal>
        <Reveal>
          <WhatsAppForm />
        </Reveal>
      </div>
      <PaymentMethods />
    </main>
  )
}
