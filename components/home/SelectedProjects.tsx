import Action from '@/components/ui/Action'
import ProjectGallery from '@/components/ProjectGallery'

export default function SelectedProjects() {
  return (
    <section className="section wrap" aria-labelledby="projects">
      <h2 id="projects" className="t-h2 mb-12 md:mb-20" data-reveal>Our Work</h2>
      {/* One photograph from each of the first five categories */}
      <ProjectGallery featured={5} />
      <div className="mt-14 md:mt-20" data-reveal><Action href="/media" look="line">View Our Work</Action></div>
    </section>
  )
}
