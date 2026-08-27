import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import SectionTitle from '../components/ui/SectionTitle'
import { projects } from '../data/projects'

const milestones = [
  {
    period: '2024 – 2025',
    title: 'Licence en Développement Web et Mobile',
    description:
      "Formation initiale à l'UNCHK — bases du développement web, du front au back.",
    current: false,
  },
  {
    period: 'Après la licence',
    title: 'Deux applications full-stack livrées en solo',
    description:
      'Empire Bâtiment Plus (client réel) et Touba Pescheria (mon entreprise) — React, Laravel, MySQL, du frontend au déploiement.',
    projectsLinks: true,
    current: false,
  },
  {
    period: '2026 – 2027',
    title:
      "Master 1 — Conception et développement d'applications Web, Full-Stack et Gaming",
    description:
      "Approfondissement à l'UNCHK, en parallèle de mes projets personnels et missions.",
    current: true,
  },
  {
    period: "Aujourd'hui",
    title:
      "À la recherche d'une alternance, d'un poste ou de missions freelance",
    description:
      'Prêt à intégrer une équipe pour continuer à monter en compétence sur des projets concrets.',
    current: false,
  },
]

const featuredProjects = projects.filter((p) => p.featured)

function TimelineItem({ milestone, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: 'easeOut' }}
      className="relative pl-10 pb-12 last:pb-0"
    >
      {/* Ligne verticale de la timeline, cachee sur le dernier element */}
      <div className="absolute left-[7px] top-2 bottom-0 w-px bg-surface-hover last:hidden" />

      {/* Point : plein et vert si c'est l'etape actuelle, vide sinon */}
      <div
        className={`absolute left-0 top-1.5 w-4 h-4 rounded-full border-2 ${
          milestone.current
            ? 'bg-accent border-accent'
            : 'bg-bg border-surface-hover'
        }`}
      />

      <p className="text-accent text-xs font-bold uppercase tracking-wide mb-2">
        {milestone.period}
      </p>
      <h3 className="text-text-primary font-bold text-lg md:text-xl">
        {milestone.title}
      </h3>
      <p className="text-text-secondary text-sm md:text-base mt-2 max-w-xl leading-relaxed">
        {milestone.description}
      </p>

      {milestone.projectsLinks && (
        <div className="flex flex-wrap gap-3 mt-4">
          {featuredProjects.map((project) => (
            <Link
              key={project.slug}
              to={`/projets/${project.slug}`}
              className="text-sm font-medium px-4 py-2 rounded-full bg-glass-bg [backdrop-filter:blur(16px)] border border-glass-border text-text-primary hover:text-accent hover:border-accent transition-colors"
            >
              {project.name} →
            </Link>
          ))}
        </div>
      )}
    </motion.div>
  )
}

function About() {
  return (
    <section id="apropos" className="max-w-6xl mx-auto px-4 md:px-6 py-20 md:py-28">
      <SectionTitle
        eyebrow="À propos"
        title="Mon parcours"
        description="De la Licence à mes premiers projets réels, jusqu'au Master 1 aujourd'hui."
      />

      <div className="mt-12 max-w-2xl">
        {milestones.map((milestone, index) => (
          <TimelineItem key={milestone.title} milestone={milestone} index={index} />
        ))}
      </div>
    </section>
  )
}

export default About