import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { RxPencil2 } from 'react-icons/rx'
import {
  SiReact,
  SiLaravel,
  SiTailwindcss,
  SiJavascript,
  SiPhp,
  SiMysql,
  SiGit,
  SiGithub,
  SiWordpress,
  SiHtml5,
  SiCss,
  SiFigma,
  SiBootstrap,
  SiVite,
} from 'react-icons/si'

// Chaque icone avec sa taille et son rythme d'animation (fixes)
const iconDefs = [
  { Icon: SiReact, size: 56, duration: 6, delay: 0 },
  { Icon: SiLaravel, size: 46, duration: 7, delay: 0.5 },
  { Icon: SiTailwindcss, size: 50, duration: 8, delay: 1 },
  { Icon: SiJavascript, size: 48, duration: 6.5, delay: 1.5 },
  { Icon: SiPhp, size: 42, duration: 7.5, delay: 0.2 },
  { Icon: SiMysql, size: 40, duration: 9, delay: 0.8 },
  { Icon: SiGit, size: 40, duration: 6.8, delay: 1.2 },
  { Icon: SiGithub, size: 46, duration: 7.2, delay: 0.4 },
  { Icon: SiWordpress, size: 40, duration: 7.8, delay: 0.9 },
  { Icon: SiHtml5, size: 38, duration: 6.2, delay: 1.4 },
  { Icon: SiCss, size: 36, duration: 8.4, delay: 0.6 },
  { Icon: SiFigma, size: 38, duration: 7.1, delay: 1.1 },
  { Icon: RxPencil2, size: 36, duration: 9.2, delay: 0.3 },
  { Icon: SiBootstrap, size: 38, duration: 6.6, delay: 1.6 },
  { Icon: SiVite, size: 40, duration: 7.6, delay: 0.7 },
]

// Zones confinees a la colonne de droite (autour de la photo),
// la ou il y a reellement de l'espace vide - jamais sur le texte.
const zones = [
  { top: [2, 10], left: [58, 66] },
  { top: [10, 18], left: [74, 82] },
  { top: [4, 12], left: [86, 94] },
  { top: [20, 28], left: [60, 68] },
  { top: [24, 32], left: [80, 88] },
  { top: [34, 42], left: [58, 66] },
  { top: [38, 46], left: [74, 82] },
  { top: [48, 56], left: [62, 70] },
  { top: [52, 60], left: [84, 92] },
  { top: [60, 68], left: [58, 66] },
  { top: [66, 74], left: [76, 84] },
  { top: [70, 78], left: [60, 68] },
  { top: [80, 88], left: [74, 82] },
  { top: [86, 94], left: [58, 66] },
  { top: [90, 97], left: [82, 90] },
]

function shuffle(array) {
  const copy = [...array]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

function randomInRange([min, max]) {
  return Math.random() * (max - min) + min
}

function FloatingSkillIcons() {
  // useMemo avec [] : calcule les positions une seule fois, au premier
  // rendu du composant (donc a chaque chargement/rafraichissement de page,
  // puisque le composant est remonte a ce moment-la).
  const placedIcons = useMemo(() => {
    const shuffledZones = shuffle(zones)
    return iconDefs.map((icon, i) => {
      const zone = shuffledZones[i % shuffledZones.length]
      return {
        ...icon,
        top: `${randomInRange(zone.top)}%`,
        left: `${randomInRange(zone.left)}%`,
      }
    })
  }, [])

  return (
    <div className="hidden md:block absolute inset-0 pointer-events-none">
      {placedIcons.map(({ Icon, top, left, size, duration, delay }, i) => (
        <motion.div
          key={i}
          className="absolute text-text-primary/25"
          style={{ top, left }}
          animate={{
            y: [0, -18, 0],
            rotate: [0, 6, 0],
          }}
          transition={{
            duration,
            delay,
            repeat: Infinity,
            repeatType: 'reverse',
            ease: 'easeInOut',
          }}
        >
          <Icon size={size} />
        </motion.div>
      ))}
    </div>
  )
}

export default FloatingSkillIcons