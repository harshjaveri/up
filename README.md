# Upendra Publicity website

Marketing site for Upendra Publicity: outdoor advertising, large-format printing, posters, banners, and architectural/CAD printing. Next.js App Router, TypeScript, Tailwind CSS.

## Before going live

| What | Where |
| --- | --- |
| WhatsApp number (buttons stay hidden until it is real) | `NEXT_PUBLIC_WHATSAPP_PHONE` |
| Phone number ("To be added" until it is real) | `NEXT_PUBLIC_PHONE_NUMBER` |
| SMTP login and/or a production database. With neither, the form tells visitors it could not send | `SMTP_*`, `ADMIN_EMAIL`, `DATABASE_URL` |
| Real photographs in place of the rendered scale models | `assets/images/`, alt text in `lib/images.ts` |
| Client, location and year for each project | `projects` in `lib/data.ts` |
| Company figures, client names and history. Hidden until checked | `showCompanyRecord` in `lib/data.ts` |
| Service lists and company copy: read through for accuracy | `lib/data.ts` |

## Design system

- **Colour:** paper `#F5F4EF`, ink `#171717`, olive `#89947A`. Small olive text uses `moss` `#58614C`, which passes AA contrast on paper.
- **Type:** Schibsted Grotesk, self-hosted by `next/font`. Sizes are the `.t-*` classes in `app/globals.css`.
- **Layout:** `.wrap` for the gutter, `.grid-12` for the 12-column grid, `.rule` for thin dividers.

### Animation

Pages are server components. `components/Motion.tsx` animates them through data attributes:

| Attribute | Effect |
| --- | --- |
| `data-lines` | Headline revealed line by line (use `<Lines text="…" />`) |
| `data-reveal` | Fade and rise on scroll |
| `data-clip` | Image wipe on scroll, or on load with `data-clip="load"` |
| `data-drift` | Slow parallax inside a `.frame` |
| `data-draw` | Rule drawn with the scroll |

With reduced motion requested, or without JavaScript, everything is shown at once.

## Structure

```
app/                 routes, API, template.tsx (page transition)
assets/images/       pictures, imported through lib/images.ts
components/ui/       Action, Arrow, Lines, PageHeader, Photo, WhatsAppAction
components/home/     home page sections
components/          Navbar, Footer, EnquiryForm, ProjectGallery, Process, WhyUs, Motion …
lib/data.ts          all editable site content
lib/constants.ts     contact details from environment variables
lib/validation.ts    form rules shared by browser and server
prisma/              ContactSubmission model
```

## Setup & Installation

### Prerequisites

- Node.js v18+ and npm/yarn
- Git (to clone the repository)
- (Optional) Vercel CLI for deployment

### Local Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/harshjaveri/up.git
   cd up
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Build for production:**
   ```bash
   npm run build
   npm run start
   ```

### Environment Variables

Configure these in `.env.local` for development and in your Vercel dashboard for production. See [.env.example](.env.example) for details.

```env
# Site
NEXT_PUBLIC_SITE_URL=https://upendrapublicity.com
NEXT_PUBLIC_WHATSAPP_PHONE=91XXXXXXXXXX
NEXT_PUBLIC_PHONE_NUMBER=+91-XXXX-XXXXXX
NEXT_PUBLIC_EMAIL=info@upendrapublicity.com

# SMTP (for contact form emails)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=youraddress@gmail.com
SMTP_PASS=your-16-char-app-password
ADMIN_EMAIL=youraddress@gmail.com

# Database
DATABASE_URL="file:./dev.db"
```

## Pages

Home `/`, Services `/services`, Projects `/media`, About `/about`, Contact `/contact`, Privacy `/privacy`.

## Enquiry form

- **Quote request:** name, phone, service, project details. Email optional.
- **General message:** name, phone, email. Company and message optional.
- Posts to `/api/contact`: validated and rate limited, saved with Prisma, emailed with Nodemailer. If neither storage nor email works the API returns 503 and the visitor is told.
- `/contact?service=Banners` preselects a service.

Before local use, create the database once: `npx prisma db push`.

## Checks

```bash
npx tsc --noEmit
npm test
npm run build
```

## Contributing

This is a private project. For inquiries about features or bugs, please open an issue in the repository.

## License

Private project — Upendra Publicity. All rights reserved.

---

**Last Updated:** December 2026  
**Maintainer:** [@harshjaveri](https://github.com/harshjaveri)  
**Domain:** upendrapublicity.com
