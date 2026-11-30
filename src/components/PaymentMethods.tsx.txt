import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { LuSmartphone as Phone, LuLandmark as Bank, LuCopy as Copy, LuCheck as Check } from 'react-icons/lu'
import { FaWhatsapp } from 'react-icons/fa'
import { PAYMENTS } from '../config'
import { waLink } from '../lib/wa'
import { Reveal } from '../lib/reveal'

// Three transfer methods only. No cash at the club. No prices on the site.
export default function PaymentMethods() {
  const { i18n } = useTranslation()
  const ar = i18n.language === 'ar'
  const [copied, setCopied] = useState('')

  const methods = [
    {
      key: 'vodafone',
      icon: Phone,
      color: '#e60000',
      title: ar ? 'فودافون كاش' : 'Vodafone Cash',
      value: PAYMENTS.vodafoneCash,
      label: ar ? 'رقم المحفظة' : 'Wallet number',
      ask: ar ? 'عايز رقم فودافون كاش للتحويل.' : 'I need the Vodafone Cash number to transfer.',
    },
    {
      key: 'etisalat',
      icon: Phone,
      color: '#e8412d',
      title: ar ? 'اتصالات كاش (e&)' : 'Etisalat Cash (e&)',
      value: PAYMENTS.etisalatCash,
      label: ar ? 'رقم المحفظة' : 'Wallet number',
      ask: ar ? 'عايز رقم اتصالات كاش للتحويل.' : 'I need the Etisalat Cash number to transfer.',
    },
    {
      key: 'instapay',
      icon: Bank,
      color: '#7b3fe4',
      title: ar ? 'إنستا باي' : 'InstaPay',
      value: PAYMENTS.instapay,
      label: ar ? 'عنوان إنستا باي' : 'InstaPay address',
      ask: ar ? 'عايز بيانات إنستا باي للتحويل.' : 'I need the InstaPay details to transfer.',
    },
  ]

  const copy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(key)
      window.setTimeout(() => setCopied(''), 1800)
    } catch {
      /* ignore */
    }
  }

  return (
    <section className="mt-16">
      <Reveal>
        <h2 className="text-center font-heading text-3xl font-bold text-glow">{ar ? 'طرق الدفع' : 'Payment methods'}</h2>
        <p className="mx-auto mt-2 max-w-xl text-center text-muted">
          {ar
            ? 'الدفع بالتحويل بس: فودافون كاش، اتصالات كاش أو إنستا باي. بعد التحويل ابعتلنا صورة الإيصال على واتساب لتأكيد الاشتراك.'
            : 'Payment is by transfer only: Vodafone Cash, Etisalat Cash or InstaPay. After you transfer, send us the receipt on WhatsApp to confirm your membership.'}
        </p>
      </Reveal>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {methods.map((m, i) => (
          <Reveal key={m.key} delay={i * 80}>
            <div className="glow-card flex h-full flex-col rounded-3xl border border-line bg-card p-6">
              <div className="flex items-center gap-3">
                <span className="flex size-12 items-center justify-center rounded-2xl text-white" style={{ background: m.color }}>
                  <m.icon size={24} />
                </span>
                <h3 className="font-heading text-xl font-bold">{m.title}</h3>
              </div>
              {m.value ? (
                <div className="mt-5 rounded-2xl border border-dashed border-line bg-bg/60 p-3 text-center">
                  <p className="text-xs text-muted">{m.label}</p>
                  <p className="mt-1 font-heading text-lg font-bold tracking-wide" dir="ltr">{m.value}</p>
                  <button onClick={() => copy(m.key, m.value)} className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-neon hover:underline">
                    {copied === m.key ? <Check size={16} /> : <Copy size={16} />}
                    {copied === m.key ? (ar ? 'تم النسخ' : 'Copied') : ar ? 'انسخ' : 'Copy'}
                  </button>
                </div>
              ) : (
                <p className="mt-5 text-muted">
                  {ar ? 'اطلب بيانات التحويل مننا على واتساب.' : 'Ask us on WhatsApp for the transfer details.'}
                </p>
              )}
              <a
                href={waLink(ar ? `أهلاً دولفين! ${m.ask}` : `Hello Dolphin! ${m.ask}`)}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost btn-ripple mt-auto !flex w-full items-center justify-center gap-2 pt-0"
                style={{ marginTop: '1.25rem' }}
              >
                <FaWhatsapp size={18} />
                {m.value ? (ar ? 'ابعت الإيصال على واتساب' : 'Send the receipt on WhatsApp') : ar ? 'اطلب البيانات' : 'Ask for the details'}
              </a>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
