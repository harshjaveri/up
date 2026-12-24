import Action from '@/components/ui/Action'
import WhatsAppAction from '@/components/ui/WhatsAppAction'

export default function CallToAction({ title, text, action }: { title: string; text?: string; action: string }) {
  return (
    <section className="section bg-olive">
      <div className="wrap grid-12 items-end gap-y-10">
        <div className="col-span-12 md:col-span-7" data-reveal>
          <h2 className="t-h2">{title}</h2>
          {text && <p className="mt-7 max-w-[48ch] text-[1.1875rem]">{text}</p>}
        </div>
        <div className="col-span-12 flex flex-wrap gap-3 md:col-span-5 md:justify-end" data-reveal>
          <Action href="/contact">{action}</Action>
          <WhatsAppAction />
        </div>
      </div>
    </section>
  )
}
