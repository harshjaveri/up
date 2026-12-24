import { brands } from '@/lib/data'

export default function Brands() {
  return (
    <section className="wrap pb-[clamp(88px,13vw,208px)]" aria-labelledby="brands">
      <h2 id="brands" className="t-h2 mb-10 md:mb-16" data-reveal>Brands We&apos;ve Powered</h2>
      <ul className="grid grid-cols-2 gap-x-7 md:grid-cols-3">
        {brands.map((b) => (
          <li key={b} className="rule py-4 text-[clamp(1.15rem,2.2vw,2.3rem)] font-medium leading-[1.1] tracking-[-.03em] md:py-6" data-reveal>{b}</li>
        ))}
      </ul>
    </section>
  )
}
