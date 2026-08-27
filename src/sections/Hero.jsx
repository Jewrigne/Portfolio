import { motion } from 'framer-motion'
import Button from '../components/ui/Button'
import profilePhoto from '../assets/images/profile2.webp'
import FloatingSkillIcons from '../components/ui/FloatingSkillIcons'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: 'easeOut' },
  }),
}

const floatCard = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: (i = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { delay: 0.6 + i * 0.12, duration: 0.4, ease: 'easeOut' },
  }),
}

function StatCard({ value, label, className, custom }) {
  return (
    <motion.div
      variants={floatCard}
      initial="hidden"
      animate="visible"
      custom={custom}
      className={`hidden md:flex flex-col items-center justify-center absolute bg-glass-bg [backdrop-filter:blur(24px)_saturate(180%)] border border-glass-border rounded-3xl px-4 py-3 shadow-xl shadow-black/30 text-center w-36 ${className}`}
>
      <span className="text-accent font-extrabold text-2xl">{value}</span>
      <span className="text-text-secondary text-xs font-bold mt-1">{label}</span>
    </motion.div>
  )
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Halo lumineux plus marque, dans la palette actuelle */}
      <div className="absolute inset-0 -z-10">
  <div className="absolute top-[-20%] right-[-15%] w-[900px] h-[900px] bg-accent/30 rounded-full blur-[140px]" />
  <div className="absolute bottom-[-30%] left-[-15%] w-[700px] h-[700px] bg-accent/20 rounded-full blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <FloatingSkillIcons />
      </div>

      <div className="max-w-6xl mx-auto px-4 md:px-6 pt-16 pb-24 md:pt-24 md:pb-32 grid md:grid-cols-[1fr_auto] gap-8 items-center">
        <div>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0}
            className="text-accent text-sm font-bold uppercase tracking-wide mb-4"
          >
            Développeur Web Full-Stack — React & Laravel
          </motion.p>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={1}
            className="text-4xl italic md:text-6xl font-extrabold text-text-primary max-w-3xl leading-tight"
          >
            Cheikh Ahmadou <br/> Bamba
          </motion.h1>

        <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={2}
            className="text-text-secondary text-sm md:text-base mt-6 max-w-xl leading-relaxed"
            >
            Développeur Full-Stack junior en React et Laravel, j'ai livré deux
            applications complètes en solo — dont une pour un client réel et une
            pour ma propre entreprise. En Master 1, je recherche une alternance,
            un poste ou une mission freelance.
        </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={3}
            className="flex flex-wrap gap-4 mt-8"
          >
            <Button href="/#projets" variant="primary">
              Voir mes projets
            </Button>
            <Button href="/#contact" variant="secondary">
              Me contacter
            </Button>
          </motion.div>
        </div>

        {/* Photo sans bordure dure, avec halo derriere */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="relative justify-self-center w-72 h-72 md:w-[26rem] md:h-[26rem]"
        >
          <div className="absolute inset-0 bg-accent/25 rounded-full blur-[80px] scale-90" />

          <div className="relative w-full h-full rounded-full overflow-hidden shadow-2xl shadow-black/40">
            <img
              src={profilePhoto}
              alt="Photo de Cheikh Ahmadou Bamba"
              className="w-full h-full object-cover"
              width="750"
              height="750"
              fetchpriority="high"
            />
          </div>

          <StatCard value="+ 10" label="Projets réalisés" className="-top-8 -left-20" custom={0} />
          <StatCard value="2" label="Apps full-stack livrées" className="-bottom-8 -right-20" custom={1} />
          <StatCard value="1" label="Entreprise co-fondée" className="top-1/3 -right-24" custom={2} />
          <StatCard value="M1" label="Master en cours" className="bottom-1/4 -left-24" custom={3} />
        </motion.div>
      </div>
    </section>
  )
}

export default Hero