// ── Contact & company constants ──
// Set NEXT_PUBLIC_* variables in .env.local (dev) or your deployment dashboard (prod).

const digits = (s: string) => s.replace(/\D/g, '')
/** False for blanks and for the XXXX placeholders in .env.example */
const isRealNumber = (s: string) => !/x/i.test(s) && digits(s).length >= 10

export const COMPANY_NAME   = 'Upendra Publicity'
export const FOUNDED        = '1965'
export const SITE_URL       = process.env.NEXT_PUBLIC_SITE_URL || 'https://upendrapublicity.com'
export const EMAIL          = process.env.NEXT_PUBLIC_EMAIL || 'info@upendrapublicity.com'
export const CITY           = 'Chhatrapati Sambhajinagar'
export const ADDRESS        = 'Chhatrapati Sambhajinagar, Maharashtra\u00a0431001'
export const OFFICE_HOURS   = 'Monday to Saturday, 9:30 am to 6:30 pm'

const rawPhone = process.env.NEXT_PUBLIC_PHONE_NUMBER || ''
/** Empty until a real number is configured; components then show a placeholder. */
export const PHONE_NUMBER = isRealNumber(rawPhone) ? rawPhone : ''
export const PHONE_HREF   = PHONE_NUMBER ? `tel:${PHONE_NUMBER.replace(/[^\d+]/g, '')}` : ''

const rawWhatsApp = process.env.NEXT_PUBLIC_WHATSAPP_PHONE || ''
export const WHATSAPP_PHONE = isRealNumber(rawWhatsApp) ? digits(rawWhatsApp) : ''

/** wa.me link with a pre-filled message, or '' when no number is configured. */
export const whatsappUrl = (message = `Hello, I would like to enquire about a job with ${COMPANY_NAME}.`) =>
  WHATSAPP_PHONE ? `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}` : ''

export const MAPS_EMBED_URL =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d120000!2d75.3236!3d19.8762!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bdba305720a5c07%3A0xe5b604701cf22c6!2sChhatrapati%20Sambhajinagar%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin'
