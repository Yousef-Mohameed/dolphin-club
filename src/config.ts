// Club-wide settings - real values from the club's Facebook page (facebook.com/dolphinBenha), Nov 26 2026.
export const CLUB = {
  name: 'Dolphin',
  // WhatsApp number in international format, digits only (no + or spaces).
  whatsapp: '201018389859',
  phoneDisplay: '+20 10 1838 9859',
  address: { en: 'Off El-Mawqaf St., next to Atrib Youth Center, Benha', ar: 'متفرع من شارع الموقف، بجوار مركز شباب أتريب، بنها' },
  facebook: 'https://www.facebook.com/dolphinBenha?locale=ar_AR',
  tiktok: 'https://www.tiktok.com/@dolphin.banha00',
  maps: 'https://maps.app.goo.gl/etoA7GVmn3Y71woo6',
  hours: { en: 'Always open', ar: 'مفتوح دائماً' },
} as const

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

// Payment accounts for transfers. Leave a value as '' until the club gives the real number:
// an empty value never shows on the site (the card says to ask on WhatsApp instead).
// Paste the real number between the quotes, e.g. vodafoneCash: '01012345678'.
export const PAYMENTS = {
  vodafoneCash: '',
  etisalatCash: '',
  instapay: '', // InstaPay address or phone number
} as const
