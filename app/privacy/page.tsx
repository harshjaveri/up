import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy policy',
  description: 'Privacy Policy for Upendra Publicity — how we collect, use, and protect your data.',
  robots: { index: false },
}

export default function PrivacyPage() {
  return (
    <article className="wrap grid-12 pb-28 pt-[calc(var(--header)+clamp(56px,8vw,120px))]">
      <h1 className="t-page col-span-12">Privacy policy</h1>
      <p className="col-span-12 mt-8 text-mute md:col-span-3">Last updated: December 2026</p>
      <div className="col-span-12 mt-8 space-y-12 md:col-span-7 md:col-start-5">
        <Section title="1. Information We Collect">
          When you submit a quote request or message on our website, we collect the details you enter: your
          name, phone number, enquired service and project details, plus your email address and company
          name if you give them. We also record the IP address the form was sent from. We do not collect any payment
          information or sensitive personal data.
        </Section>

        <Section title="2. How We Use Your Information">
          Information submitted via our forms is used solely to:
          <ul className="mt-3 ml-5 space-y-1.5 list-disc">
            <li>Respond to your advertising inquiry</li>
            <li>Send you a customised proposal</li>
            <li>Follow up on your campaign requirements</li>
          </ul>
          We do not sell, trade, or rent your information to any third party.
        </Section>

        <Section title="3. Data Retention">
          Contact submissions are retained for a maximum of 12 months from the date of submission and
          are then permanently deleted unless an ongoing business relationship exists.
        </Section>

        <Section title="4. Data Security">
          All form submissions are transmitted over HTTPS. We implement server-side validation and
          rate limiting to protect against abuse. We do not store credit card or payment data.
        </Section>

        <Section title="5. Third-Party Services">
          Our contact page embeds Google Maps, and our WhatsApp links open WhatsApp. These services have
          their own privacy policies. We do not use advertising trackers or share your data with social media
          platforms.
        </Section>

        <Section title="6. Your Rights (DPDP Act 2023 / IT Act)">
          Under applicable Indian data protection law, you have the right to:
          <ul className="mt-3 ml-5 space-y-1.5 list-disc">
            <li>Access your personal data we hold</li>
            <li>Request correction of inaccurate data</li>
            <li>Request deletion of your data</li>
          </ul>
          To exercise these rights, email us at the address below.
        </Section>

        <Section title="7. Contact">
          For any privacy-related queries, contact:
          <p className="mt-2">
            <strong className="font-medium">Upendra Publicity</strong><br />
            Email: <a href="mailto:info@upendrapublicity.com" className="link !py-0">info@upendrapublicity.com</a><br />
            Chhatrapati Sambhajinagar, Maharashtra, India
          </p>
        </Section>
      </div>
    </article>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rule pt-5">
      <h2 className="t-h3 mb-4">{title}</h2>
      {children}
    </section>
  )
}
