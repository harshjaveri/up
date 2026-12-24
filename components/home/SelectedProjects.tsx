import Action from '@/components/ui/Action'
import ProjectGallery from '@/components/ProjectGallery'
import { projects, projectsNote } from '@/lib/data'

export default function SelectedProjects() {
  return (
    <section className="section wrap" aria-labelledby="projects">
      <div className="grid-12 mb-12 items-end gap-y-6 md:mb-20">
        <h2 id="projects" className="t-h2 col-span-12 md:col-span-7" data-reveal>Selected projects</h2>
        {projectsNote && <p className="col-span-12 max-w-sm text-mute md:col-span-4 md:col-start-9" data-reveal>{projectsNote}</p>}
      </div>
      <ProjectGallery projects={projects.slice(0, 5)} />
      <div className="mt-14 md:mt-20" data-reveal><Action href="/media" look="line">All projects</Action></div>
    </section>
  )
}
