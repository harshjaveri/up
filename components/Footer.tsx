import Link from 'next/link'
import { footerServices, navLinks, services } from '@/lib/data'
import { ADDRESS, COMPANY_NAME, EMAIL, OFFICE_HOURS, PHONE_HREF, PHONE_NUMBER } from '@/lib/constants'

export default function Footer() {
  return (
    <footer className="on-dark bg-ink text-paper">
      <div className="wrap grid-12 gap-y-14 pb-16 pt-20 md:pb-28 md:pt-28">
        <div className="col-span-12 md:col-span-5">
          <p className="t-h3 mb-10 max-w-[26ch]">Maharashtra&apos;s most trusted outdoor advertising agency. Six decades of building iconic brands across the state.</p>
          <address className="not-italic">
            {ADDRESS}
            <span className="mt-3 block">
              {PHONE_NUMBER ? <a className="link !py-0" href={PHONE_HREF}>{PHONE_NUMBER}</a> : <span className="text-olive">Phone number to be added</span>}
            </span>
            <span className="block"><a className="link !py-0" href={`mailto:${EMAIL}`}>{EMAIL}</a></span>
          </address>
          <p className="t-small mt-6 text-paper/70">{OFFICE_HOURS}</p>
        </div>
        <nav aria-label="Services" className="col-span-7 md:col-span-4 md:col-start-7">
          <ul className="space-y-2">
            {footerServices.map((title, i) => <li key={title}><Link className="link link--quiet !py-0" href={`/services#${services[i].slug}`}>{title}</Link></li>)}
          </ul>
        </nav>
        <nav aria-label="Footer" className="col-span-5 md:col-span-2">
          <ul className="space-y-2">
            {navLinks.map((l) => <li key={l.href}><Link className="link link--quiet !py-0" href={l.href}>{l.label}</Link></li>)}
          </ul>
        </nav>
      </div>
      <div className="wrap overflow-hidden">
        <p aria-hidden="true" className="select-none whitespace-nowrap text-[clamp(2.6rem,12.1vw,13.4rem)] font-medium leading-[.98] tracking-[-.06em] text-olive">{COMPANY_NAME}</p>
        <div className="rule t-small mt-4 flex flex-wrap justify-between gap-x-8 gap-y-2 py-6 pr-16 text-paper/70 md:pr-24">
          <p>© {new Date().getFullYear()} {COMPANY_NAME}. All rights reserved.</p>
          <p>Est. 1965 · Maharashtra</p>
          <Link className="link link--quiet !py-0" href="/privacy">Privacy policy</Link>
        </div>
      </div>
    </footer>
  )
}
