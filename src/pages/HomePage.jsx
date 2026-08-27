import SeoHead from '../components/ui/SeoHead'
import Hero from '../sections/Hero'
import About from '../sections/About'
import Skills from '../sections/Skills'
import ProjectsPreview from '../sections/ProjectsPreview'
import Contact from '../sections/Contact'

function HomePage() {
  return (
    <>
      <SeoHead
        title="Accueil"
        description="Cheikh Ahmadou Bamba — Développeur Web Full-Stack, spécialisé en React et Laravel. Portfolio de projets réels et entrepreneuriaux."
      />
      <main>
        <Hero />
        <About />
        <Skills />
        <ProjectsPreview />
        <Contact />
      </main>
    </>
  )
}

export default HomePage