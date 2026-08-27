import { useParams, Link, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import SeoHead from '../components/ui/SeoHead'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import { projects } from '../data/projects'

function ProjectDetailPage() {
  const { slug } = useParams()
  const project = projects.find((p) => p.slug === slug)

  if (!project) {
    return <Navigate to="/" replace />
  }

  return (
    <>
      <SeoHead
        title={project.name}
        description={project.summary}
      />

      <main className="max-w-4xl mx-auto px-4 md:px-6 py-16 md:py-24">
        <Link
          to="/#projets"
          className="text-text-secondary hover:text-accent transition-colors text-sm font-medium"
        >
          ← Retour aux projets
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="mt-6"
        >
          <p className="text-accent text-xs font-bold uppercase tracking-wide mb-3">
            {project.type}
          </p>
          <h1 className="text-3xl md:text-5xl font-extrabold text-text-primary">
            {project.name}
          </h1>
          <p className="text-text-secondary text-lg mt-4 max-w-2xl leading-relaxed">
            {project.summary}
          </p>

          <div className="flex flex-wrap gap-2 mt-6">
            {project.stack.map((tech) => (
              <Badge key={tech}>{tech}</Badge>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 mt-6">
            {project.liveUrl && (
              <Button href={project.liveUrl} variant="primary">
                Voir le site en ligne
              </Button>
            )}
            {project.githubUrl && (
              <Button href={project.githubUrl} variant="secondary">
                Voir le code
              </Button>
            )}
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mt-16">
          <section className="bg-glass-bg [backdrop-filter:blur(16px)_saturate(180%)] border border-glass-border rounded-3xl p-6">
            <h2 className="text-text-primary font-bold text-lg mb-3">
              Le problème résolu
            </h2>
            <p className="text-text-secondary leading-relaxed">
              {project.problem}
            </p>
          </section>

          <section className="bg-glass-bg [backdrop-filter:blur(16px)_saturate(180%)] border border-glass-border rounded-3xl p-6">
            <h2 className="text-text-primary font-bold text-lg mb-3">
              Mon rôle
            </h2>
            <p className="text-text-secondary leading-relaxed">
              {project.role}
            </p>
          </section>
        </div>

        {project.features.length > 0 && (
          <section className="mt-6 bg-glass-bg [backdrop-filter:blur(16px)_saturate(180%)] border border-glass-border rounded-3xl p-6">
            <h2 className="text-text-primary font-bold text-lg mb-4">
              Fonctionnalités principales
            </h2>
            <ul className="space-y-2">
              {project.features.map((feature) => (
                <li
                  key={feature}
                  className="text-text-secondary leading-relaxed flex gap-3"
                >
                  <span className="text-accent">✓</span>
                  {feature}
                </li>
              ))}
            </ul>
          </section>
        )}

        {project.challenge && (
          <section className="mt-6 bg-glass-bg [backdrop-filter:blur(16px)_saturate(180%)] border border-glass-border rounded-3xl p-6">
            <h2 className="text-text-primary font-bold text-lg mb-3">
              Défi technique
            </h2>
            <p className="text-text-secondary leading-relaxed">
              {project.challenge}
            </p>
          </section>
        )}
      </main>
    </>
  )
}

export default ProjectDetailPage