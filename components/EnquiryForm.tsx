'use client'
import { useEffect, useId, useRef, useState } from 'react'
import { serviceOptions } from '@/lib/data'
import { validateEnquiry, sanitizeContactForm } from '@/lib/validation'
import { whatsappUrl } from '@/lib/constants'
import type { ApiResponse, ContactFormData, ContactFormErrors, EnquiryKind } from '@/types'
import Arrow from '@/components/ui/Arrow'

const empty: ContactFormData = { name: '', company: '', phone: '', email: '', service: '', message: '' }

const asMessage = (kind: EnquiryKind, f: ContactFormData) =>
  [
    kind === 'quote' ? 'Hello, I would like a quote.' : 'Hello, I have an enquiry.',
    f.name && `Name: ${f.name}`,
    f.company && `Company: ${f.company}`,
    f.phone && `Phone: ${f.phone}`,
    f.email && `Email: ${f.email}`,
    f.service && `Service: ${f.service}`,
    f.message && `Details: ${f.message}`,
  ].filter(Boolean).join('\n')

interface Props {
  /** Show the quote / message switch (contact page) or the quote form alone */
  switchable?: boolean
  defaultService?: string
}

export default function EnquiryForm({ switchable = false, defaultService = '' }: Props) {
  const id = useId()
  const formRef = useRef<HTMLFormElement>(null)
  const doneRef = useRef<HTMLHeadingElement>(null)
  const initial = { ...empty, service: serviceOptions.includes(defaultService) ? defaultService : '' }

  const [kind, setKind] = useState<EnquiryKind>('quote')
  const [form, setForm] = useState<ContactFormData>(initial)
  const [errors, setErrors] = useState<ContactFormErrors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')
  const [failure, setFailure] = useState('')
  const [honeypot, setHoneypot] = useState('')

  useEffect(() => { if (status === 'sent') doneRef.current?.focus() }, [status])

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: '' }))
    setFailure('')
  }

  const showErrors = (found: ContactFormErrors) => {
    setErrors(found)
    const first = ['name', 'phone', 'email', 'service', 'message'].find((key) => found[key])
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (honeypot) { setStatus('sent'); return }
    if (status === 'sending') return

    const { valid, errors: found } = validateEnquiry(kind, form)
    if (!valid) { showErrors(found); return }

    setStatus('sending')
    setFailure('')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...sanitizeContactForm(form), kind }),
      })
      const data: ApiResponse = await res.json()
      if (data.success) { setStatus('sent'); return }
      if (data.errors) showErrors(data.errors)
      else setFailure(data.message)
    } catch {
      setFailure('We could not reach the server. Check your connection and try again.')
    }
    setStatus('idle')
  }

  if (status === 'sent') {
    return (
      <div className="rule pt-8">
        <h3 ref={doneRef} tabIndex={-1} className="t-h2 outline-none">Message Received!</h3>
        <p className="mt-6 max-w-md">Thank you for reaching out. Our team will get back to you with a tailored proposal within 24 hours.</p>
        <button
          type="button"
          className="btn mt-10"
          onClick={() => { setForm(empty); setErrors({}); setStatus('idle') }}
        >
          <span>Send Another Message</span><Arrow />
        </button>
      </div>
    )
  }

  const quote = kind === 'quote'
  const bind = (name: keyof ContactFormData) => ({
    id: `${id}${name}`,
    name,
    value: form[name],
    onChange,
    className: 'input',
    'aria-invalid': !!errors[name],
    'aria-describedby': errors[name] ? `${id}${name}-error` : undefined,
  })
  const field = (name: keyof ContactFormData, label: string, control: React.ReactNode, optional = false) => (
    <div>
      <label htmlFor={`${id}${name}`} className="t-small block">{label}{optional && <span className="text-mute"> (optional)</span>}</label>
      {control}
      {errors[name] && <p id={`${id}${name}-error`} className="t-small mt-2 text-[#8e2a1b]">{errors[name]}</p>}
    </div>
  )
  const whatsapp = whatsappUrl(asMessage(kind, form))

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate aria-label={quote ? 'Quote request' : 'General message'}>
      {switchable && (
        <fieldset className="mb-12 flex border border-ink">
          <legend className="sr-only">Type of enquiry</legend>
          {([['quote', 'Request a Free Proposal'], ['message', 'Send a Message']] as const).map(([value, label]) => (
            <label key={value} className="flex-1 cursor-pointer">
              <input type="radio" name="kind" value={value} checked={kind === value} onChange={() => { setKind(value); setErrors({}); setFailure('') }} className="peer sr-only" />
              <span className="block px-4 py-4 text-center font-medium transition-colors duration-300 peer-checked:bg-ink peer-checked:text-paper peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4">{label}</span>
            </label>
          ))}
        </fieldset>
      )}

      <div className="absolute h-0 w-0 overflow-hidden" aria-hidden="true">
        <label>Website<input type="text" name="website" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} tabIndex={-1} autoComplete="off" /></label>
      </div>

      <div className="grid gap-x-8 gap-y-9 sm:grid-cols-2">
        {field('name', 'Full name', <input {...bind('name')} placeholder="Your full name" type="text" autoComplete="name" maxLength={100} required />)}
        {field('phone', 'Phone number', <input {...bind('phone')} placeholder="+91 XXXXX XXXXX" type="tel" autoComplete="tel" maxLength={15} required />)}
        {field('email', 'Email address', <input {...bind('email')} placeholder="you@company.com" type="email" autoComplete="email" maxLength={200} required={!quote} />, quote)}
        {quote
          ? field('service', 'Service type', (
              <select {...bind('service')} required>
                <option value="">Select a service...</option>
                {serviceOptions.map((s) => <option key={s}>{s}</option>)}
              </select>
            ))
          : field('company', 'Company', <input {...bind('company')} placeholder="Your company name" type="text" autoComplete="organization" maxLength={100} />, true)}
        <div className="sm:col-span-2">
          {field('message', 'Message / Brief', (
            <textarea {...bind('message')} rows={4} maxLength={2000} required={quote} style={{ resize: 'vertical' }} placeholder="Tell us about your campaign — geography, duration, target audience, budget range..." />
          ), !quote)}
        </div>
      </div>

      <div aria-live="polite">
        {failure && (
          <p className="mt-8 border-l-2 border-[#8e2a1b] pl-4 text-[#8e2a1b]">{failure}</p>
        )}
      </div>

      <div className="mt-11 flex flex-wrap items-center gap-x-8 gap-y-5">
        <button type="submit" className="btn w-full sm:w-auto sm:min-w-[230px]" disabled={status === 'sending'}>
          <span>{status === 'sending' ? 'Sending...' : quote ? 'Get a Free Quote' : 'Send Message'}</span><Arrow />
        </button>
        {whatsapp && (
          <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="link"><span>Send on WhatsApp instead</span><Arrow /></a>
        )}
      </div>
    </form>
  )
}
