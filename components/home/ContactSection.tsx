import ContactDetails from '@/components/ContactDetails'
import EnquiryForm from '@/components/EnquiryForm'

export default function ContactSection() {
  return (
    <section id="quote" className="section bg-shade" aria-labelledby="quote-heading">
      <div className="wrap grid-12 gap-y-14">
        <div className="col-span-12 flex flex-col justify-between gap-12 lg:col-span-5">
          <div data-reveal>
            <h2 id="quote-heading" className="t-h2">Tell us the size. We will tell you the cost.</h2>
            <p className="mt-6 max-w-sm">If you do not know the size yet, describe where it will go and how far away people will be.</p>
          </div>
          <div data-reveal><ContactDetails /></div>
        </div>
        <div className="col-span-12 lg:col-span-6 lg:col-start-7" data-reveal><EnquiryForm /></div>
      </div>
    </section>
  )
}
