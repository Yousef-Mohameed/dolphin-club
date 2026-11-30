import { useTranslation } from 'react-i18next'
import { PhotoGrid, type Photo } from './PhotoGrid'
import { Reveal } from '../lib/reveal'

const training: Photo[] = [
  { file: 'fit-1.jpg', alt: { en: 'Warm-up and stretching with Capt. Ahmed', ar: 'إحماء وإطالة مع كابتن أحمد' } },
  { file: 'fit-2.jpg', alt: { en: 'Flexibility work', ar: 'تمارين مرونة' } },
  { file: 'fit-3.jpg', alt: { en: 'Core and leg strength', ar: 'تقوية البطن والرجلين' } },
  { file: 'fit-4.jpg', alt: { en: 'Dry-land fitness session', ar: 'حصة لياقة على الأرض' } },
  { file: 'fit-5.jpg', alt: { en: 'Arm and shoulder stretch', ar: 'إطالة الذراعين والكتفين' } },
  { file: 'safety-2.jpg', alt: { en: 'Lifeguard and rescue training', ar: 'تدريب الإنقاذ والإسعافات' } },
  { file: 'safety.jpg', alt: { en: 'Safety on the pool deck', ar: 'الأمان على حافة الحمام' } },
]

export default function TeamPhotos() {
  const { i18n } = useTranslation()
  const ar = i18n.language === 'ar'
  const base = import.meta.env.BASE_URL
  return (
    <section className="mx-auto max-w-7xl px-6 pt-10">
      <Reveal>
        <figure className="glow-card relative overflow-hidden rounded-3xl border border-line bg-card">
          <img
            src={`${base}media/photos/team.jpg`}
            alt={ar ? 'فريق الكباتن في دولفين' : 'The Dolphin coaching team'}
            className="block max-h-[620px] w-full object-cover object-[50%_35%]"
            decoding="async"
          />
          <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-1/95 via-navy-1/60 to-transparent p-6 pt-20">
            <h2 className="font-heading text-2xl font-bold text-white text-glow md:text-4xl">{ar ? 'فريق الكباتن' : 'Meet the coaching team'}</h2>
            <p className="mt-1 text-white/80">{ar ? 'خبرة، التزام، وحب للمياه.' : 'Experience, commitment and a love for the water.'}</p>
          </figcaption>
        </figure>
      </Reveal>
      <Reveal>
        <h3 className="mt-14 text-center font-heading text-3xl font-bold text-glow">{ar ? 'لياقة وتدريب' : 'Fitness and training'}</h3>
        <p className="mt-2 text-center text-muted">{ar ? 'تمارين اللياقة اللي بتجهز السباحين قبل المياه.' : 'The fitness work that prepares swimmers before the water.'}</p>
      </Reveal>
      <div className="mt-8">
        <PhotoGrid photos={training} />
      </div>
    </section>
  )
}
