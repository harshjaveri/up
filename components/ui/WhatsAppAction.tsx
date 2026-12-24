import Action from '@/components/ui/Action'
import { whatsappUrl } from '@/lib/constants'

/** Renders nothing until NEXT_PUBLIC_WHATSAPP_PHONE is a real number. */
export default function WhatsAppAction({ message, look = 'line', children = 'Chat on WhatsApp', className }: {
  message?: string
  look?: 'solid' | 'line' | 'text'
  children?: string
  className?: string
}) {
  const href = whatsappUrl(message)
  return href ? <Action href={href} look={look} className={className}>{children}</Action> : null
}
