import type { StaticImageData } from 'next/image'

export interface NavLink {
  href: string
  label: string
}

export interface Picture {
  src: StaticImageData
  alt: string
}

// ── Services ──
export interface Service {
  slug: string
  title: string
  /** One line, used in the home page index */
  summary: string
  desc: string
  includes: string[]
  formats: string[]
  image: Picture
}

// ── Projects ──
export interface Project {
  slug: string
  title: string
  /** Service slug, used by the gallery filter */
  service: string
  desc: string
  image: Picture
  /** Leave empty until confirmed: the page then shows "To be added" */
  client: string
  location: string
  year: string
}

export interface ProcessStep {
  title: string
  desc: string
}

export interface Reason {
  title: string
  desc: string
}

// ── Company record (see showCompanyRecord in lib/data.ts) ──
export interface Stat {
  value: string
  label: string
}

export interface TimelineEvent {
  year: string
  title: string
  desc: string
}

// ── Enquiry forms ──
export type EnquiryKind = 'quote' | 'message'

export interface ContactFormData {
  name: string
  company: string
  phone: string
  email: string
  service: string
  message: string
}

export interface ContactFormErrors {
  [key: string]: string
}

// ── API responses ──
export interface ApiResponse<T = undefined> {
  success: boolean
  message: string
  data?: T
  errors?: Record<string, string>
}
