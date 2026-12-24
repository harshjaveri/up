import type { StaticImageData } from 'next/image'

// ── Navigation ──
export interface NavLink {
  href: string
  label: string
}

// ── Home Page ──
export interface Picture {
  src: StaticImageData | string
  alt: string
}

export interface Service {
  slug: string
  title: string
  desc: string
}

export interface ServiceDetailed extends Service {
  /** Matching entry in serviceOptions, for prefilled quotes */
  option: string
  image: Picture
  tag?: string
  features: string[]
  locations: string
}

export interface Stat {
  value: string
  label: string
}

// ── About Page ──
export interface TimelineEvent {
  year: string
  title: string
  desc: string
}

export interface Value {
  title: string
  desc: string
}

// ── Services Page ──
export interface ProcessStep {
  step: string
  title: string
  desc: string
}

// ── Media Page ──
export interface MediaPhoto {
  src: string
  location: string
}

export interface MediaCategory {
  id: string
  title: string
  count: number
  photos: MediaPhoto[]
}

// ── Contact Form ──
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

// ── API Responses ──
export interface ApiResponse<T = undefined> {
  success: boolean
  message: string
  data?: T
  errors?: Record<string, string>
}
