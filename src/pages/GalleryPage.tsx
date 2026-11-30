import { useTranslation } from 'react-i18next'
import ClubVideos from '../components/ClubVideos'
import ClubPhotos from '../components/ClubPhotos'
import { useSEO } from '../lib/seo'

export default function GalleryPage() {
  const { t } = useTranslation()
  useSEO({ title: t('seo.galleryTitle'), description: t('seo.galleryDesc') })
  return (
    <main className="pt-6">
      <ClubVideos />
      <ClubPhotos />
    </main>
  )
}