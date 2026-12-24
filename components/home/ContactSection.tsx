import ContactDetails from '@/components/ContactDetails'
import EnquiryForm from '@/components/EnquiryForm'

export default function ContactSection() {
  return (
    <section id="quote" className="section bg-shade" aria-labelledby="quote-heading">
      <div className="wrap grid-12 gap-y-14">
        <div className="col-span-12 flex flex-col justify-between gap-12 lg:col-span-5">
          <div data-reveal>
            <h2 id="quote-heading" className="t-h2">Let&apos;s Put Your Brand On the Map</h2>
            <p className="mt-6 max-w-sm">Customised proposal with verified locations, footfall data, and transparent pricing — in 24 hours.</p>
          </div>
          <div data-reveal><ContactDetails /></div>
        </div>
        <div className="col-span-12 lg:col-span-6 lg:col-start-7" data-reveal><EnquiryForm /></div>
      </div>
    </section>
  )
}
