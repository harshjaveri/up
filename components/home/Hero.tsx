import Action from '@/components/ui/Action'
import Lines from '@/components/ui/Lines'
import Image from 'next/image'
import WhatsAppAction from '@/components/ui/WhatsAppAction'
import { images } from '@/lib/images'
import { CITY, COMPANY_NAME } from '@/lib/constants'

export default function Hero() {
  return (
    <section className="flex flex-col pt-[var(--header)] lg:min-h-[100svh]">
      <div className="wrap grid-12 grow content-start lg:grid-rows-[1fr_auto]">
        <h1 className="t-display col-span-12 pb-7 pt-10 lg:row-start-2 lg:pb-8 lg:pt-[clamp(20px,3.4vw,52px)]">
          <Lines text="Print at the scale of buildings." />
        </h1>
        <div className="frame order-3 col-span-12 -mx-[var(--gutter)] mt-10 aspect-[4/3.6] md:aspect-[16/10] lg:order-none lg:col-span-9 lg:col-start-4 lg:row-start-1 lg:ml-0 lg:mt-0 lg:aspect-auto lg:min-h-[320px]" data-clip="load">
          <div className="drift" data-drift>
            <Image src={images.unipole.src} alt={images.unipole.alt} fill priority quality={85} sizes="(min-width: 1024px) 76vw, 100vw" className="object-[42%_40%] lg:object-[50%_38%]" />
          </div>
        </div>
        <div className="col-span-12 flex max-w-[34rem] flex-col items-start gap-7 lg:col-span-3 lg:row-start-1 lg:justify-end lg:pb-1 lg:pr-4">
          <p data-reveal>
            {COMPANY_NAME} plans outdoor advertising and prints what goes on it, from hoardings and banners to posters and architectural drawings, in {CITY}.
          </p>
          <div className="flex w-full flex-col items-start gap-4" data-reveal>
            <Action href="/contact" className="w-full max-w-[260px]">Request a quote</Action>
            <WhatsAppAction look="text">WhatsApp us</WhatsAppAction>
          </div>
        </div>
      </div>
    </section>
  )
}
