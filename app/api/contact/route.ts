import { NextRequest, NextResponse } from 'next/server'
import type { ContactFormData, ApiResponse, EnquiryKind } from '@/types'
import { validateEnquiry, sanitizeContactForm } from '@/lib/validation'
import { sendContactEmail } from '@/lib/email'
import { prisma } from '@/lib/db'

// ── In-memory rate limiter ──
const rateLimitMap = new Map<string, number[]>()
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000 // 1 hour
const RATE_LIMIT_MAX = 5

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const timestamps = rateLimitMap.get(ip) || []
  const recent = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW_MS)
  rateLimitMap.set(ip, recent)
  if (recent.length >= RATE_LIMIT_MAX) return true
  recent.push(now)
  rateLimitMap.set(ip, recent)
  return false
}

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      request.headers.get('x-real-ip') ||
      'unknown'

    if (isRateLimited(ip)) {
      const response: ApiResponse = {
        success: false,
        message: 'Too many requests. Please try again later.',
      }
      return NextResponse.json(response, { status: 429 })
    }

    let body: Record<string, unknown>
    try {
      body = await request.json()
    } catch {
      const response: ApiResponse = {
        success: false,
        message: 'Invalid request body.',
      }
      return NextResponse.json(response, { status: 400 })
    }

    const formData: ContactFormData = {
      name:    String(body.name    || ''),
      company: String(body.company || ''),
      phone:   String(body.phone   || ''),
      email:   String(body.email   || ''),
      service: String(body.service || ''),
      message: String(body.message || ''),
    }

    const kind: EnquiryKind = body.kind === 'quote' ? 'quote' : 'message'
    const sanitized = sanitizeContactForm(formData)
    const { valid, errors } = validateEnquiry(kind, sanitized)

    if (!valid) {
      const response: ApiResponse = {
        success: false,
        message: 'Validation failed. Please check your input.',
        errors,
      }
      return NextResponse.json(response, { status: 422 })
    }

    // ── Persist to database ──────────────────────────────────────────────
    let delivered = false
    try {
      await prisma.contactSubmission.create({
        data: { ...sanitized, ip },
      })
      delivered = true
    } catch (dbError) {
      // Non-fatal — log and continue so email still fires
      console.error('[Contact API] DB write failed:', dbError)
    }

    // ── Send email notifications ─────────────────────────────────────────
    try {
      await sendContactEmail(sanitized, kind)
      delivered = true
    } catch (emailError) {
      // Non-fatal if the submission was saved above
      console.error('[Contact API] Email send failed:', emailError)
    }

    // Neither stored nor emailed: say so, rather than lose the enquiry silently
    if (!delivered) {
      const response: ApiResponse = {
        success: false,
        message: 'We could not send your enquiry. Please call, email or message us instead.',
      }
      return NextResponse.json(response, { status: 503 })
    }

    const response: ApiResponse = {
      success: true,
      message: 'Message received. We will get back to you within 24 hours.',
    }
    return NextResponse.json(response, { status: 200 })

  } catch (error) {
    console.error('[Contact API Error]', error)
    const response: ApiResponse = {
      success: false,
      message: 'An unexpected error occurred. Please try again.',
    }
    return NextResponse.json(response, { status: 500 })
  }
}
