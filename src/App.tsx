import { AnimatePresence, MotionConfig } from 'framer-motion'
import { cloneElement } from 'react'
import { useLocation, useRoutes } from 'react-router-dom'
import Footer from './components/layout/Footer'
import Navbar from './components/layout/Navbar'
import StitchTransition from './components/layout/StitchTransition'
import TapeMeasure from './components/layout/TapeMeasure'
import Collection from './pages/Collection'
import Home from './pages/Home'
import MadeToMeasure from './pages/MadeToMeasure'
import NotFound from './pages/NotFound'
import StudioPage from './pages/StudioPage'
import Visit from './pages/Visit'

const routes = [
  { path: '/', element: <Home /> },
  { path: '/collection', element: <Collection /> },
  { path: '/made-to-measure', element: <MadeToMeasure /> },
  { path: '/studio', element: <StudioPage /> },
  { path: '/visit', element: <Visit /> },
  { path: '*', element: <NotFound /> },
].map((r) => ({ ...r, element: <StitchTransition>{r.element}</StitchTransition> }))

export default function App() {
  const location = useLocation()
  const element = useRoutes(routes, location)
  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-ink focus:px-4 focus:py-2 focus:text-ivory">Skip to content</a>
      <TapeMeasure />
      <Navbar />
      <main id="main">
        <AnimatePresence mode="wait" initial={false} onExitComplete={() => window.scrollTo(0, 0)}>
          {element && cloneElement(element, { key: location.pathname })}
        </AnimatePresence>
      </main>
      <Footer />
    </MotionConfig>
  )
}
