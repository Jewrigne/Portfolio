import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Badge from './ui/Badge'

function ProjectCard({ project, featured = false, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: 'easeOut' }}
      className={`bg-glass-bg [backdrop-filter:blur(16px)_saturate(180%)] border border-glass-border rounded-3xl flex flex-col ${
        featured ? 'p-8' : 'p-6'
      }`}
    >
      <p className="text-accent text-xs font-bold uppercase tracking-wide mb-3">
        {project.type}
      </p>

      <h3
        className={`text-text-primary font-bold ${
          featured ? 'text-2xl md:text-3xl' : 'text-xl'
        }`}
      >
        {project.name}
      </h3>

      <p className="text-text-secondary text-sm md:text-base mt-3 leading-relaxed">
        {project.summary}
      </p>

      <div className="flex flex-wrap gap-2 mt-5">
        {project.stack.map((tech) => (
          <Badge key={tech}>{tech}</Badge>
        ))}
      </div>

      <div className="flex flex-wrap gap-3 mt-6 pt-6 border-t border-glass-border">
        <Link
          to={`/projets/${project.slug}`}
          className="text-sm font-bold px-5 py-2.5 rounded-full bg-accent text-bg hover:bg-accent-hover transition-colors"
        >
          Voir la fiche complète
        </Link>
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium px-5 py-2.5 rounded-full border border-text-secondary text-text-primary hover:border-accent hover:text-accent transition-colors"
          >
            Voir le site
          </a>
        )}
      </div>
    </motion.div>
  )
}

export default ProjectCard