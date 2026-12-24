import type { Metadata } from 'next'
import CallToAction from '@/components/CallToAction'
import ProjectGallery from '@/components/ProjectGallery'
import PageHeader from '@/components/ui/PageHeader'
import { projects, projectsNote } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Hoardings, platform panels, banners, posters and drawing sets by Upendra Publicity, browsable by service.',
  alternates: { canonical: '/media' },
}

export default function ProjectsPage() {
  return (
    <>
      <PageHeader title="Projects">{projectsNote || undefined}</PageHeader>
      <section className="wrap pb-[clamp(88px,13vw,208px)]" aria-label="Project gallery">
        <ProjectGallery projects={projects} filterable />
      </section>
      <CallToAction title="Planning something similar?" />
    </>
  )
}
