import { Routes, Route } from 'react-router-dom'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import HomePage from './pages/HomePage'
import ProjectDetailPage from './pages/ProjectDetailPage'
import FormationPage from './pages/FormationPage'
import { useScrollToHash } from './hooks/useScrollToHash'

function App() {
  useScrollToHash()

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/projets/:slug" element={<ProjectDetailPage />} />
        <Route path="/formation" element={<FormationPage />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App