import { Suspense, lazy } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { useEffect } from 'react'
import GalaxyCanvas from './components/GalaxyCanvas'
import LoadingScreen from './components/LoadingScreen'
import Navbar from './components/Navbar'
import ScrollProgress from './components/ScrollProgress'
import Footer from './components/Footer'
import { useLoadingStore } from './hooks/useLoadingStore'

const Home = lazy(() => import('./pages/Home'))
const SeasonPage = lazy(() => import('./pages/SeasonPage'))
const AllAliens = lazy(() => import('./pages/AllAliens'))

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <ScrollProgress />
      <AnimatePresence mode="wait">
        <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/season/:seasonId" element={<SeasonPage />} />
            <Route path="/aliens" element={<AllAliens />} />
          </Routes>
        </Suspense>
      </AnimatePresence>
      <Footer />
    </>
  )
}

export default function App() {
  const isLoading = useLoadingStore((s) => s.isLoading)

  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      {/* Z:0 — Galaxy canvas, FIXED, never remounts */}
      <GalaxyCanvas />

      {/* Z:100 — Loading screen, exits after 3.5s */}
      <AnimatePresence>
        {isLoading && <LoadingScreen key="loader" />}
      </AnimatePresence>

      {/* Z:1 — Main app */}
      <Router>
        <AppRoutes />
      </Router>
    </div>
  )
}
