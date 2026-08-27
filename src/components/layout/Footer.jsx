import { FaGithub, FaLinkedin } from 'react-icons/fa'

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-surface mt-24">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-text-secondary text-sm">
          © {year} Cheikh Ahmadou Bamba — Ouvert aux opportunités d'alternance,
          de poste ou de mission freelance.
        </p>

        <div className="flex gap-5">
  
   <a href="https://github.com/Jewrigne"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Profil GitHub"
    className="text-text-secondary hover:text-accent transition-colors"
  >
    <FaGithub size={20} />
  </a>
  
   <a href="https://www.linkedin.com/in/bamba-seck-89a003247"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Profil LinkedIn"
    className="text-text-secondary hover:text-accent transition-colors"
  >
    <FaLinkedin size={20} />
  </a>
</div>
      </div>
    </footer>
  )
}

export default Footer