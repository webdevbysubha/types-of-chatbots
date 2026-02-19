import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import DemoRules from './pages/demos/DemoRules'
import DemoMenu from './pages/demos/DemoMenu'
import DemoSense from './pages/demos/DemoSense'
import DemoLearn from './pages/demos/DemoLearn'
import DemoFusion from './pages/demos/DemoFusion'
import DemoAI from './pages/demos/DemoAI'

/** Resets scroll to top on route change. Chatbots section scroll only when user clicks "Chatbots" (state.scrollToChatbots). */
function ScrollToTop() {
  const location = useLocation()
  const scrollToChatbots = location.state?.scrollToChatbots === true

  useEffect(() => {
    if (scrollToChatbots) return
    window.scrollTo(0, 0)
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search)
    }
  }, [location.pathname, location.state, scrollToChatbots])

  return null
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/demo/rules" element={<DemoRules />} />
      <Route path="/demo/menu" element={<DemoMenu />} />
      <Route path="/demo/sense" element={<DemoSense />} />
      <Route path="/demo/learn" element={<DemoLearn />} />
      <Route path="/demo/fusion" element={<DemoFusion />} />
      <Route path="/demo/ai" element={<DemoAI />} />
    </Routes>
    </>
  )
}
