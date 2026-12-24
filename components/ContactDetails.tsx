import { ADDRESS, EMAIL, OFFICE_HOURS, PHONE_HREF, PHONE_NUMBER } from '@/lib/constants'

export default function ContactDetails() {
  const rows: [string, React.ReactNode][] = [
    ['Phone', PHONE_NUMBER ? <a className="link !py-0" href={PHONE_HREF}>{PHONE_NUMBER}</a> : <span className="text-moss">To be added</span>],
    ['Email', <a key="e" className="link !py-0 break-all" href={`mailto:${EMAIL}`}>{EMAIL}</a>],
    ['Address', ADDRESS],
    ['Office Hours', <>{OFFICE_HOURS}<br />Sunday: Closed</>],
  ]
  return (
    <dl>
      {rows.map(([term, value]) => (
        <div key={term} className="rule grid grid-cols-[7rem_1fr] gap-4 py-4 last:border-b last:border-[var(--line)]">
          <dt className="text-mute">{term}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  )
}
