import { motion } from 'framer-motion'
import SectionTitle from '../components/ui/SectionTitle'
import Badge from '../components/ui/Badge'
import { skillCategories } from '../data/skills'

function CategoryCard({ category, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}
      className="bg-glass-bg [backdrop-filter:blur(16px)_saturate(180%)] border border-glass-border rounded-3xl p-6"
    >
      <h3 className="text-text-primary font-bold text-lg mb-4">
        {category.label}
      </h3>
      <div className="flex flex-wrap gap-2">
        {category.skills.map((skill) => (
          <Badge key={skill}>{skill}</Badge>
        ))}
      </div>
    </motion.div>
  )
}

function Skills() {
  return (
    <section id="competences" className="max-w-6xl mx-auto px-4 md:px-6 py-20 md:py-28">
      <SectionTitle
        eyebrow="Compétences"
        title="Ma stack technique"
        description="React et Laravel en priorité — le reste de mes outils au quotidien."
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-12">
        {skillCategories.map((category, index) => (
          <CategoryCard key={category.id} category={category} index={index} />
        ))}
      </div>
    </section>
  )
}

export default Skills