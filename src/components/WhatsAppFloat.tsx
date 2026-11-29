import { useState } from 'react'
import { FaWhatsapp as MessageCircle } from 'react-icons/fa'
import { useTranslation } from 'react-i18next'
import { waLink } from '../lib/wa'

const TOPICS = [
  { key: 'join', ar: 'الانضمام لأحد البرامج', en: 'Joining a program', msgAr: 'عايز أنضم لأحد البرامج', msgEn: "I'd like to join a program" },
  { key: 'sub', ar: 'الاشتراكات', en: 'Memberships', msgAr: 'عايز أسأل عن الاشتراكات', msgEn: 'I have a question about memberships' },
  { key: 'schedule', ar: 'المواعيد', en: 'Schedule', msgAr: 'عايز أعرف المواعيد', msgEn: "I'd like to know the schedule" },
  { key: 'men', ar: 'حصص الرجال', en: "Men's sessions", msgAr: 'عايز أسأل عن حصص الرجال', msgEn: "I'm asking about the men's sessions" },
  { key: 'women', ar: 'حصص السيدات', en: "Women's sessions", msgAr: 'عايزة أسأل عن حصص السيدات', msgEn: "I'm asking about the women's sessions" },
  { key: 'kids', ar: 'حصص الأطفال', en: "Kids' sessions", msgAr: 'عايز أسأل عن حصص الأطفال', msgEn: "I'm asking about the kids' sessions" },
  { key: 'other', ar: 'سؤال آخر', en: 'Something else', msgAr: 'عندي سؤال', msgEn: 'I have a question' },
] as const

export default function WhatsAppFloat() {
  const { t, i18n } = useTranslation()
  const ar = i18n.language === 'ar'
  const [open, setOpen] = useState(false)
  const [topic, setTopic] = useState<(typeof TOPICS)[number]['key']>('join')
  const [name, setName] = useState('')

  const send = () => {
    const tp = TOPICS.find((x) => x.key === topic)!
    const n = name.trim()
    const text = ar
      ? `أهلاً دولفين! ${n ? `أنا ${n}. ` : ''}${tp.msgAr}.`
      : `Hello Dolphin! ${n ? `I'm ${n}. ` : ''}${tp.msgEn}.`
    window.open(waLink(text), '_blank', 'noopener')
    setOpen(false)
  }

  return (
    <>
      {open && (
        <div
          role="dialog"
          aria-label={t('wa.aria')}
          className="fixed bottom-24 end-5 z-[80] w-[min(92vw,320px)] rounded-2xl border border-line bg-card p-5 shadow-2xl"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-heading text-lg font-bold">{ar ? 'عايز تسأل عن إيه؟' : 'What would you like to ask about?'}</h3>
            <button onClick={() => setOpen(false)} aria-label="close" className="text-xl text-muted hover:text-text">×</button>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {TOPICS.map((x) => (
              <button
                key={x.key}
                onClick={() => setTopic(x.key)}
                className={`rounded-full border px-3 py-1.5 text-sm font-semibold transition ${
                  topic === x.key ? 'border-[#25D366] bg-[#25D366]/15 text-[#25D366]' : 'border-line text-muted hover:text-text'
                }`}
              >
                {ar ? x.ar : x.en}
              </button>
            ))}
          </div>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={ar ? 'اسمك (اختياري)' : 'Your name (optional)'}
            className="mt-3 w-full rounded-xl border border-line bg-bg px-3 py-2 text-sm outline-none focus:border-[#25D366]"
          />
          <button
            onClick={send}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] py-2.5 font-bold text-white"
          >
            <MessageCircle size={20} />
            {ar ? 'كمّل على واتساب' : 'Continue on WhatsApp'}
          </button>
        </div>
      )}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label={t('wa.aria')}
        className="pulse-ring fixed bottom-5 end-5 z-[80] flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-110"
      >
        <MessageCircle size={28} />
      </button>
    </>
  )
}
