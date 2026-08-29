import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import { useScrollToHash } from './hooks/useScrollToHash'

const HomePage = lazy(() => import('./pages/HomePage'))
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage'))
const FormationPage = lazy(() => import('./pages/FormationPage'))

function App() {
  useScrollToHash()

  return (
    <>
      <Header />
      <Suspense fallback={<div className="min-h-screen" />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projets/:slug" element={<ProjectDetailPage />} />
          <Route path="/formation" element={<FormationPage />} />
        </Routes>
      </Suspense>
      <Footer />
    </>
  )
}

export default App