import { motion } from 'framer-motion'
import SectionTitle from '../components/ui/SectionTitle'
import Button from '../components/ui/Button'
import { FiMail, FiPhone } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'

const contactMethods = [
  {
    label: 'Email',
    value: 'cheikhouna529@gmail.com',
    href: 'mailto:cheikhouna529@gmail.com',
    icon: FiMail,
  },
  {
    label: 'WhatsApp',
    value: '+221 76 462 76 44',
    href: 'https://wa.me/221764627644',
    icon: FaWhatsapp,
  },
  {
    label: 'Téléphone',
    value: '+221 76 462 76 44',
    href: 'tel:+221764627644',
    icon: FiPhone,
  },
]

function ContactCard({ method, index }) {
  const Icon = method.icon

  return (
    <motion.a
      href={method.href}
      target={method.href.startsWith('http') ? '_blank' : undefined}
      rel={method.href.startsWith('http') ? 'noopener noreferrer' : undefined}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: 'easeOut' }}
      className="block bg-glass-bg [backdrop-filter:blur(16px)_saturate(180%)] border border-glass-border rounded-3xl p-6 hover:border-accent transition-colors"
    >
      <div className="w-10 h-10 rounded-full bg-accent/15 flex items-center justify-center mb-4">
        <Icon size={18} className="text-accent" />
      </div>
      <p className="text-accent text-xs font-bold uppercase tracking-wide mb-2">
        {method.label}
      </p>
      <p className="text-text-primary font-semibold text-lg">{method.value}</p>
    </motion.a>
  )
}

function Contact() {
  return (
    <section id="contact" className="max-w-6xl mx-auto px-4 md:px-6 py-20 md:py-28">
      <SectionTitle
        eyebrow="Contact"
        title="Travaillons ensemble"
        description="Ouvert aux opportunités d'alternance, de poste ou de mission freelance."
      />

      <div className="grid sm:grid-cols-3 gap-5 mt-12">
        {contactMethods.map((method, index) => (
          <ContactCard key={method.label} method={method} index={index} />
        ))}
      </div>

      <div className="mt-10">
        <Button href="mailto:cheikhounaseck529@gmail.com" variant="primary">
          M'envoyer un email
        </Button>
      </div>
    </section>
  )
}

export default Contact