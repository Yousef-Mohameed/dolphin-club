// One place to edit the discount offer (used by the banner and the popup).
export const PROMO = {
  discount: 35,
  badge: { en: 'Special offer', ar: 'عرض خاص' },
  title: { en: 'Discount on memberships', ar: 'خصم على الاشتراكات' },
  text: {
    en: 'Book your free trial session and ask about the offer on WhatsApp.',
    ar: 'احجز حصتك التجريبية المجانية واسأل عن العرض على واتساب.',
  },
  cta: { en: 'Claim the offer on WhatsApp', ar: 'احجز الخصم على واتساب' },
  later: { en: 'Maybe later', ar: 'لاحقاً' },
  waMsg: {
    en: "Hello Dolphin! I'd like details about the 35% membership discount.",
    ar: 'أهلاً دولفين! عايز أعرف تفاصيل خصم 35% على الاشتراك.',
  },
} as const