import SectionTitle from '../components/ui/SectionTitle'
import ProjectCard from '../components/ProjectCard'
import { projects } from '../data/projects'

function ProjectsPreview() {
  const featuredProjects = projects.filter((p) => p.featured)
  const otherProjects = projects.filter((p) => !p.featured)

  return (
    <section id="projets" className="max-w-6xl mx-auto px-4 md:px-6 py-20 md:py-28">
      <SectionTitle
        eyebrow="Projets"
        title="Ce que j'ai construit"
        description="Deux applications full-stack livrées en solo, et deux projets réalisés en équipe."
      />

      {/* Projets phares : full-stack solo, mis en avant */}
      <div className="grid md:grid-cols-2 gap-6 mt-12">
        {featuredProjects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} featured index={index} />
        ))}
      </div>

      {/* Autres projets : equipe, plus discrets */}
      <div className="grid sm:grid-cols-2 gap-5 mt-6">
        {otherProjects.map((project, index) => (
          <ProjectCard
            key={project.slug}
            project={project}
            index={featuredProjects.length + index}
          />
        ))}
      </div>
    </section>
  )
}

export default ProjectsPreview