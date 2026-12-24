import Action from '@/components/ui/Action'
import PageHeader from '@/components/ui/PageHeader'

export default function NotFound() {
  return (
    <PageHeader title="Nothing is posted here.">
      <p>This page does not exist or has moved.</p>
      <Action href="/" className="mt-10 text-[1.0625rem] tracking-normal">Go to the home page</Action>
    </PageHeader>
  )
}
