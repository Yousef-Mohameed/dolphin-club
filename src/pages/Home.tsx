import { useTranslation } from 'react-i18next'
import Hero from '../components/Hero'
import Marquee from '../components/Marquee'
import PromoBanner from '../components/PromoBanner'
import PromoPopup from '../components/PromoPopup'
import Programs from '../components/Programs'
// import RealVoices from '../components/RealVoices' // hidden until name approval
import Quiz from '../components/Quiz'
import ScheduleWidget from '../components/ScheduleWidget'
import Champions from '../components/Champions'
import MomentsStrip from '../components/MomentsStrip'
import { useSEO } from '../lib/seo'

export default function Home() {
  const { t } = useTranslation()
  useSEO({
    title: t('seo.homeTitle'),
    description: t('seo.homeDesc'),
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'SportsClub',
      name: 'Dolphin Swimming Club',
      sport: 'Swimming',
    },
  })

  return (
    <main>
      <PromoPopup />
      <Hero />
      <Marquee />
      <PromoBanner />
      <Programs />
      {/* RealVoices hidden until the club confirms using commenters' names */}
      <MomentsStrip />
      <Quiz />
      <ScheduleWidget />
      <Champions />
    </main>
  )
}