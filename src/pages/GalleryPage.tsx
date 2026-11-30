import { useTranslation } from 'react-i18next'
import ReelsGallery, { type Reel } from '../components/ReelsGallery'
import ClubVideos from '../components/ClubVideos'
import ClubPhotos from '../components/ClubPhotos'
import { useSEO } from '../lib/seo'

const trainingReels: Reel[] = [
  { src: 'media/reel1.mp4', title: { en: 'Freestyle drill', ar: 'تمرين السباحة الحرة' } },
  { src: 'media/reel2.mp4', title: { en: 'Starts practice', ar: 'تمرين البدايات' } },
  { src: 'media/reel3.mp4', title: { en: 'Kids water games', ar: 'ألعاب مائية للأطفال' } },
  { src: 'media/reel4.mp4', title: { en: 'Evening fitness lane', ar: 'حارة اللياقة المسائية' } },
]

export default function GalleryPage() {
  const { t } = useTranslation()
  useSEO({ title: t('seo.galleryTitle'), description: t('seo.galleryDesc') })
  return (
    <main className="pt-6">
      <ClubVideos />
      <ClubPhotos />
      <ReelsGallery reels={trainingReels} titleKey="gallery.title" subtitleKey="gallery.subtitle" />
    </main>
  )
}