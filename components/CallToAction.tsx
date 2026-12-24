import Action from '@/components/ui/Action'
import WhatsAppAction from '@/components/ui/WhatsAppAction'

export default function CallToAction({ title }: { title: string }) {
  return (
    <section className="section bg-olive">
      <div className="wrap grid-12 items-end gap-y-10">
        <h2 className="t-h2 col-span-12 md:col-span-7" data-reveal>{title}</h2>
        <div className="col-span-12 flex flex-wrap gap-3 md:col-span-5 md:justify-end" data-reveal>
          <Action href="/contact">Request a quote</Action>
          <WhatsAppAction />
        </div>
      </div>
    </section>
  )
}
