import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { FaWhatsapp as MessageCircle } from 'react-icons/fa'
import { LuCheck as Check } from 'react-icons/lu'
import { TOPICS, openWhatsApp, type TopicKey } from '../lib/waTopics'

// Roomy WhatsApp form for the Contact page (same topics as the floating button).
export default function WhatsAppForm({ onClose }: { onClose?: () => void }) {
  const { i18n } = useTranslation()
  const ar = i18n.language === 'ar'
  const [topic, setTopic] = useState<TopicKey>('join')
  const [name, setName] = useState('')
  const [question, setQuestion] = useState('')

  return (
    <div className="rounded-3xl border border-[#25D366]/40 bg-bg/60 p-6 md:p-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="font-heading text-2xl font-bold">
            {ar ? 'عايز تسأل عن إيه؟' : 'What would you like to ask about?'}
          </h2>
          <p className="mt-1 text-sm text-muted">
            {ar ? 'اختار الموضوع وهنفتحلك واتساب برسالة جاهزة.' : "Pick a topic and we'll open WhatsApp with a ready message."}
          </p>
        </div>
        {onClose && (
          <button onClick={onClose} aria-label="close" className="text-2xl leading-none text-muted hover:text-text">
            ×
          </button>
        )}
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3">
        {TOPICS.map((x) => {
          const on = topic === x.key
          return (
            <button
              key={x.key}
              onClick={() => setTopic(x.key)}
              aria-pressed={on}
              className={`flex items-center justify-between gap-2 rounded-2xl border px-4 py-3 text-start text-sm font-semibold transition md:text-base ${
                on
                  ? 'border-[#25D366] bg-[#25D366]/15 text-[#25D366]'
                  : 'border-line bg-card/60 text-muted hover:border-[#25D366]/50 hover:text-text'
              }`}
            >
              <span>{ar ? x.ar : x.en}</span>
              {on && <Check size={16} className="shrink-0" />}
            </button>
          )
        })}
      </div>

      {topic === 'other' && (
          <textarea
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            rows={3}
            autoFocus
            placeholder={ar ? 'اكتب سؤالك هنا' : 'Type your question here'}
            className="mt-5 w-full resize-none rounded-2xl border border-line bg-bg px-4 py-3 text-base outline-none focus:border-[#25D366]"
          />
        )}

      <label className="mt-6 block text-sm font-semibold text-muted">
        {ar ? 'اسمك (اختياري)' : 'Your name (optional)'}
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-2 w-full rounded-2xl border border-line bg-card px-4 py-3 text-base text-text outline-none focus:border-[#25D366]"
        />
      </label>

      <button
        onClick={() => openWhatsApp(topic, name, ar, question)}
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#25D366] py-3.5 text-lg font-bold text-white transition hover:brightness-110"
      >
        <MessageCircle size={22} />
        {ar ? 'كمّل على واتساب' : 'Continue on WhatsApp'}
      </button>
    </div>
  )
}
