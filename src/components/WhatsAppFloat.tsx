import { useEffect, useState } from 'react'
import { FaWhatsapp as MessageCircle } from 'react-icons/fa'
import { useTranslation } from 'react-i18next'
import { WA_FORM_EVENT } from '../lib/waForm'
import { TOPICS, openWhatsApp, type TopicKey } from '../lib/waTopics'

export default function WhatsAppFloat() {
  const { t, i18n } = useTranslation()
  const ar = i18n.language === 'ar'
  const [open, setOpen] = useState(false)
  const [topic, setTopic] = useState<TopicKey>('join')
  const [name, setName] = useState('')
  const [question, setQuestion] = useState('')

  useEffect(() => {
    const show = () => setOpen(true)
    window.addEventListener(WA_FORM_EVENT, show)
    return () => window.removeEventListener(WA_FORM_EVENT, show)
  }, [])

  const send = () => {
    openWhatsApp(topic, name, ar, question)
    setOpen(false)
    setQuestion('')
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
          {topic === 'other' && (
            <textarea
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              rows={3}
              autoFocus
              placeholder={ar ? 'اكتب سؤالك هنا' : 'Type your question here'}
              className="mt-3 w-full resize-none rounded-xl border border-line bg-bg px-3 py-2 text-sm outline-none focus:border-[#25D366]"
            />
          )}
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

