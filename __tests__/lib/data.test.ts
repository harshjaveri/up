import { describe, it, expect } from 'vitest'
import {
  navLinks,
  services,
  projects,
  reasons,
  processSteps,
  serviceOptions,
  stats,
  brands,
  timeline,
} from '@/lib/data'

const filled = (...values: string[]) => values.forEach((v) => expect(v.trim()).toBeTruthy())

describe('lib/data – navLinks', () => {
  it('every link has href and label', () => {
    expect(navLinks.length).toBeGreaterThan(0)
    navLinks.forEach((l) => filled(l.href, l.label))
  })
})

describe('lib/data – services', () => {
  it('covers the five services', () => expect(services).toHaveLength(5))
  it('slugs are unique and URL-safe', () => {
    expect(new Set(services.map((s) => s.slug)).size).toBe(services.length)
    services.forEach((s) => expect(s.slug).toMatch(/^[a-z0-9-]+$/))
  })
  it('every service has copy, lists and a described image', () => {
    services.forEach((s) => {
      filled(s.title, s.summary, s.desc, s.image.alt)
      expect(s.includes.length).toBeGreaterThan(0)
      expect(s.formats.length).toBeGreaterThan(0)
    })
  })
  it('every service can be chosen in the enquiry form', () => {
    services.forEach((s) => expect(serviceOptions).toContain(s.title))
  })
})

describe('lib/data – projects', () => {
  it('slugs are unique', () => {
    expect(new Set(projects.map((p) => p.slug)).size).toBe(projects.length)
  })
  it('every project belongs to a real service and has a described image', () => {
    const slugs = services.map((s) => s.slug)
    projects.forEach((p) => {
      filled(p.title, p.desc, p.image.alt)
      expect(slugs).toContain(p.service)
    })
  })
  it('every service has at least one project, so no filter is empty', () => {
    services.forEach((s) => expect(projects.some((p) => p.service === s.slug)).toBe(true))
  })
})

describe('lib/data – process and reasons', () => {
  it('every entry has title and desc', () => {
    expect(processSteps.length).toBeGreaterThan(0)
    expect(reasons.length).toBeGreaterThan(0)
    ;[...processSteps, ...reasons].forEach((e) => filled(e.title, e.desc))
  })
})

describe('lib/data – company record', () => {
  it('has complete entries', () => {
    expect(stats).toHaveLength(4)
    expect(brands.length).toBeGreaterThanOrEqual(10)
    stats.forEach((s) => filled(s.value, s.label))
    brands.forEach((b) => filled(b))
    timeline.forEach((e) => filled(e.year, e.title, e.desc))
  })
})
