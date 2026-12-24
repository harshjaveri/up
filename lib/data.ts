import type { NavLink, ProcessStep, Project, Reason, Service, Stat, TimelineEvent } from '@/types'
import { images } from '@/lib/images'

// ── Navigation ──
export const navLinks: NavLink[] = [
  { href: '/',         label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/media',    label: 'Projects' },
  { href: '/about',    label: 'About' },
  { href: '/contact',  label: 'Contact' },
]

// ── Services ──
export const services: Service[] = [
  {
    slug: 'outdoor-advertising',
    title: 'Outdoor advertising',
    summary: 'Hoardings and panels on roads, at stations and inside public buildings.',
    desc: 'We help you choose the site, prepare the artwork for its size and viewing distance, then print and install it.',
    includes: ['Site selection', 'Artwork sized to the structure', 'Printing and installation', 'Site photographs after installation'],
    formats: ['Hoardings', 'Highways', 'Railway stations', 'Malls', 'Airports', 'Bus shelters and kiosks'],
    image: images.highway,
  },
  {
    slug: 'large-format-printing',
    title: 'Large-format printing',
    summary: 'Flex, vinyl and canvas printed in long widths, for our sites or yours.',
    desc: 'Printing for hoardings, shopfronts, events and interiors. Bring finished artwork, or ask us to check and resize it first.',
    includes: ['File check before printing', 'Colour proof on request', 'Panel joining and finishing', 'Printing only, or printing and fitting'],
    formats: ['Frontlit flex', 'Backlit vinyl', 'Self-adhesive vinyl', 'Canvas'],
    image: images.printer,
  },
  {
    slug: 'posters',
    title: 'Posters',
    summary: 'Single prints and full runs for walls, frames and shop windows.',
    desc: 'Posters for campaigns, events, retail and exhibitions, printed one at a time or as a matching set.',
    includes: ['Resizing from one master artwork', 'Matched colour across a set', 'Trimming to final size'],
    formats: ['Wall posters', 'Framed displays', 'Window posters', 'Event notices'],
    image: images.posters,
  },
  {
    slug: 'banners',
    title: 'Banners',
    summary: 'Hung, stretched or free-standing, finished ready to put up.',
    desc: 'Banners for building fronts, atriums, stages and streets. Tell us how it will hang and we will finish the edges to suit.',
    includes: ['Hems, eyelets and pole pockets', 'Single or double sided', 'Fitting on request'],
    formats: ['Building banners', 'Atrium drops', 'Event backdrops', 'Roll-up stands'],
    image: images.banners,
  },
  {
    slug: 'architectural-cad-printing',
    title: 'Architectural and CAD printing',
    summary: 'Plans, sections and elevations plotted to scale with clean line weights.',
    desc: 'Drawing sets for architects, engineers and contractors. Send a PDF with the sheet size and scale marked and we will plot it to match.',
    includes: ['Printing to the marked scale', 'Black and white or colour', 'Sets collated, folded or rolled'],
    formats: ['Floor plans', 'Sections and elevations', 'Site and structural drawings', 'Presentation sheets'],
    image: images.drawings,
  },
]

// ── Projects ──
// PLACEHOLDERS: these entries show formats, not finished jobs. For each real
// project, replace the image and fill in client, location and year.
export const projects: Project[] = [
  { slug: 'unipole-hoarding',  title: 'Unipole hoarding',      service: 'outdoor-advertising',        desc: 'A single-column structure, sized to be read from a moving car.',                     image: images.unipole,   client: '', location: '', year: '' },
  { slug: 'facade-banners',    title: 'Façade banners',        service: 'banners',                    desc: 'A set of tall banners spaced to the columns of the building.',                       image: images.banners,   client: '', location: '', year: '' },
  { slug: 'drawing-set',       title: 'Drawing set',           service: 'architectural-cad-printing', desc: 'Plans and sections plotted to scale for a design review.',                           image: images.drawings,  client: '', location: '', year: '' },
  { slug: 'platform-panels',   title: 'Platform panels',       service: 'outdoor-advertising',        desc: 'Backlit panels in sequence along a railway platform.',                               image: images.platform,  client: '', location: '', year: '' },
  { slug: 'poster-series',     title: 'Poster series',         service: 'posters',                    desc: 'Five posters printed as one set and hung on a shared line.',                         image: images.posters,   client: '', location: '', year: '' },
  { slug: 'printed-sheet',     title: 'Hoarding sheet',        service: 'large-format-printing',      desc: 'A full-width sheet leaving the printer, before joining and finishing.',              image: images.printer,   client: '', location: '', year: '' },
  { slug: 'atrium-drops',      title: 'Atrium drops',          service: 'banners',                    desc: 'Double-sided banners hung at three depths, seen from every floor.',                  image: images.atrium,    client: '', location: '', year: '' },
  { slug: 'bus-shelter',       title: 'Bus shelter',           service: 'outdoor-advertising',        desc: 'A wide back panel and a portrait side panel at eye level.',                          image: images.shelter,   client: '', location: '', year: '' },
  { slug: 'highway-sequence',  title: 'Highway sequence',      service: 'outdoor-advertising',        desc: 'Several boards on one stretch of road, read one after another.',                     image: images.highway,   client: '', location: '', year: '' },
]
/** Shown beside the gallery. Set to '' once real photographs are in place. */
export const projectsNote = 'Shown as scale models until photographs of our own sites are added.'

// ── Process ──
export const processSteps: ProcessStep[] = [
  { title: 'Brief',        desc: 'You tell us what you need to say, where, and for how long.' },
  { title: 'Site and size', desc: 'We suggest locations or formats and confirm the exact dimensions.' },
  { title: 'Proof',        desc: 'We check the artwork and show you a proof before the full print.' },
  { title: 'Print',        desc: 'The job is printed, joined and finished for the way it will be fixed.' },
  { title: 'Install',      desc: 'We put it up and send you photographs of it in place.' },
]

// ── Why choose us ──
export const reasons: Reason[] = [
  { title: 'One team for site and print',    desc: 'The people who arrange your hoarding also print the sheet that goes on it, so sizes and dates are agreed once.' },
  { title: 'Checked before it is large',     desc: 'Small faults in a file become big ones on a hoarding. We look at resolution, bleed and colour before printing.' },
  { title: 'Drawings and displays together', desc: 'The same counter handles a roll of floor plans and a building-height banner.' },
  { title: 'Local, and easy to reach',       desc: 'We work from Chhatrapati Sambhajinagar. Call, message or come in with your file.' },
]

// ── Enquiry form: service choices ──
export const serviceOptions: string[] = [
  ...services.map((s) => s.title),
  'More than one service',
  'Something else',
]

// ── Company record ──────────────────────────────────────────────────────────
// Figures, clients and dates carried over from the previous version of the
// site. They are NOT displayed until someone at the company has checked them:
// correct the entries below, then set showCompanyRecord to true and they will
// appear on the About page.
export const showCompanyRecord = false

export const stats: Stat[] = [
  { value: '60+',  label: 'Years of excellence' },
  { value: '500+', label: 'Active displays' },
  { value: '200+', label: 'Brand partners' },
  { value: '18',   label: 'Districts covered' },
]

export const brands: string[] = [
  'Bajaj Auto', 'Mahindra', 'HDFC Bank', 'Tata Motors', 'Reliance',
  'Asian Paints', 'Godrej', 'Cipla', 'Titan', 'Wockhardt',
  'Zydus', 'MRF Tyres', 'Bank of Maharashtra', 'MAHAGENCO', 'TVS Motors',
]

export const timeline: TimelineEvent[] = [
  { year: '1965', title: 'Foundation year', desc: 'Upendra Publicity founded in Aurangabad (now Chhatrapati Sambhajinagar). First hoarding erected at the city\'s prime commercial junction.' },
  { year: '1978', title: 'Regional expansion', desc: 'Extended operations across the Marathwada region. First railway station advertising contract with Indian Railways.' },
  { year: '1992', title: 'State-wide reach', desc: 'Operations expanded to Pune, Nashik, and Nagpur. Signed first national brand partnerships including automotive and FMCG giants.' },
  { year: '2003', title: 'Infrastructure upgrade', desc: 'Introduced digital-grade backlit hoardings and large-format vinyl printing. First mall advertising partnerships in Aurangabad.' },
  { year: '2015', title: 'Digital integration', desc: 'Launched campaign monitoring dashboards for clients. Airport advertising contracts across Maharashtra\'s tier-2 airports.' },
  { year: '2025', title: 'Modern Maharashtra', desc: '500+ active display locations across 18 districts. Trusted by 200+ brands nationally with a full-service outdoor advertising suite.' },
]
