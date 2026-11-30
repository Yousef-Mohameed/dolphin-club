import { waLink } from './wa'

export const TOPICS = [
  { key: 'join', ar: 'الانضمام لأحد البرامج', en: 'Joining a program', msgAr: 'عايز أنضم لأحد البرامج', msgEn: "I'd like to join a program" },
  { key: 'sub', ar: 'الاشتراكات', en: 'Memberships', msgAr: 'عايز أسأل عن الاشتراكات', msgEn: 'I have a question about memberships' },
  { key: 'schedule', ar: 'المواعيد', en: 'Schedule', msgAr: 'عايز أعرف المواعيد', msgEn: "I'd like to know the schedule" },
  { key: 'men', ar: 'حصص الرجال', en: "Men's sessions", msgAr: 'عايز أسأل عن حصص الرجال', msgEn: "I'm asking about the men's sessions" },
  { key: 'women', ar: 'حصص السيدات', en: "Women's sessions", msgAr: 'عايزة أسأل عن حصص السيدات', msgEn: "I'm asking about the women's sessions" },
  { key: 'kids', ar: 'حصص الأطفال', en: "Kids' sessions", msgAr: 'عايز أسأل عن حصص الأطفال', msgEn: "I'm asking about the kids' sessions" },
  { key: 'other', ar: 'سؤال آخر', en: 'Something else', msgAr: 'عندي سؤال', msgEn: 'I have a question' },
] as const

export type TopicKey = (typeof TOPICS)[number]['key']

// Opens WhatsApp (club number) with a prepared message in the site language.
export function openWhatsApp(topic: TopicKey, name: string, ar: boolean, question = '') {
  const tp = TOPICS.find((x) => x.key === topic)!
  const n = name.trim()
  const q = topic === 'other' ? question.trim() : ''
  const text = ar
    ? `أهلاً دولفين! ${n ? `أنا ${n}. ` : ''}${q ? `${tp.msgAr}: ${q}` : `${tp.msgAr}.`}`
    : `Hello Dolphin! ${n ? `I'm ${n}. ` : ''}${q ? `${tp.msgEn}: ${q}` : `${tp.msgEn}.`}`
  window.open(waLink(text), '_blank', 'noopener')
}
