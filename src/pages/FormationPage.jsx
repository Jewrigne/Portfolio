import { motion } from 'framer-motion'
import SeoHead from '../components/ui/SeoHead'
import SectionTitle from '../components/ui/SectionTitle'
import Button from '../components/ui/Button'
import { education } from '../data/education'

function EducationItem({ item, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: 'easeOut' }}
      className="bg-glass-bg [backdrop-filter:blur(16px)_saturate(180%)] border border-glass-border rounded-3xl p-6 md:p-8"
    >
      <div className="flex items-center gap-3 mb-3">
        <p className="text-accent text-xs font-bold uppercase tracking-wide">
          {item.period}
        </p>
        {item.current && (
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-accent/15 text-accent">
            En cours
          </span>
        )}
      </div>
      <h2 className="text-text-primary font-bold text-xl md:text-2xl">
        {item.degree}
      </h2>
      <p className="text-text-secondary mt-2">{item.institution}</p>
      {item.description && (
        <p className="text-text-secondary mt-3 leading-relaxed">
          {item.description}
        </p>
      )}
    </motion.div>
  )
}

function FormationPage() {
  return (
    <>
      <SeoHead
        title="Formation"
        description="Parcours académique de Cheikh Ahmadou Bamba — Master 1 en cours, Licence en Développement Web et Mobile, UNCHK."
      />

      <main className="max-w-3xl mx-auto px-4 md:px-6 py-16 md:py-24">
        <SectionTitle
          eyebrow="Formation"
          title="Mon parcours académique"
          description="Master 1 en cours, après une Licence en Développement Web et Mobile."
        />

        <div className="flex flex-col gap-6 mt-10">
          {education.map((item, index) => (
            <EducationItem key={item.id} item={item} index={index} />
          ))}
        </div>

        <div className="mt-10">
          <Button
            href="/cv-cheikh-ahmadou-bamba.pdf"
            variant="primary"
            target="_blank"
            rel="noopener noreferrer"
          >
            Télécharger mon CV (PDF)
          </Button>
        </div>
      </main>
    </>
  )
}

export default FormationPage