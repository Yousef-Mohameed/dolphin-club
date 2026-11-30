import { useTranslation } from 'react-i18next'
import { PhotoGrid, type Photo } from './PhotoGrid'
import { Reveal } from '../lib/reveal'

const photos: Photo[] = [
  { file: 'pool-lineup.jpg', alt: { en: 'The whole Dolphin family at the Olympic pool', ar: 'عيلة دولفين كلها على الحمام الأولمبي' } },
  { file: 'pool-drill.jpg', alt: { en: 'Group drill on the pool edge', ar: 'تمرين جماعي على حافة الحمام' } },
  { file: 'pool-underwater.jpg', alt: { en: 'Crystal-clear water', ar: 'مية رايقة وصافية' } },
  { file: 'pool-coaches.jpg', alt: { en: 'Coaches watching over the session', ar: 'الكباتن متابعين الحصة' } },
  { file: 'pool-fans.jpg', alt: { en: 'Swimmers cheering at the poolside', ar: 'اللاعبين بيشجعوا على الحمام' } },
]

export default function ClubPhotos() {
  const { i18n } = useTranslation()
  const ar = i18n.language === 'ar'
  return (
    <section className="mx-auto max-w-7xl px-6 pt-20">
      <Reveal>
        <h2 className="text-center font-heading text-4xl font-bold text-glow">{ar ? 'من حياتنا في النادي' : 'Life at the club'}</h2>
        <p className="mt-3 text-center text-muted">{ar ? 'لقطات حقيقية من الحمام والتدريبات. اضغط على أي صورة لتكبيرها.' : 'Real moments from the pool and training. Tap a photo to enlarge it.'}</p>
      </Reveal>
      <div className="mt-10">
        <PhotoGrid photos={photos} />
      </div>
    </section>
  )
}
