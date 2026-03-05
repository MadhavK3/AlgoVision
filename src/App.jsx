import { useState, useCallback, createContext, useContext } from 'react'
import { Routes, Route } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar/Navbar'
import IntroScreen from './components/IntroScreen/IntroScreen'
import Home from './pages/Home/Home'
import SortingVisualizer from './pages/SortingVisualizer/SortingVisualizer'
import GraphVisualizer from './pages/GraphVisualizer/GraphVisualizer'
import PathfindingVisualizer from './pages/PathfindingVisualizer/PathfindingVisualizer'

export const ThemeContext = createContext()

export function useTheme() {
  return useContext(ThemeContext)
}

function App() {
  const [darkMode, setDarkMode] = useState(true)
  const [showIntro, setShowIntro] = useState(true)

  const toggleTheme = () => {
    setDarkMode(prev => !prev)
    document.body.classList.toggle('light-mode')
  }

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false)
  }, [])

  return (
    <ThemeContext.Provider value={{ darkMode, toggleTheme }}>
      <AnimatePresence>
        {showIntro && <IntroScreen onComplete={handleIntroComplete} />}
      </AnimatePresence>
      <div className={`min-h-screen ${darkMode ? 'bg-dark-bg' : 'bg-gray-50'}`}>
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/sorting" element={<SortingVisualizer />} />
            <Route path="/graph" element={<GraphVisualizer />} />
            <Route path="/pathfinding" element={<PathfindingVisualizer />} />
          </Routes>
        </main>
      </div>
    </ThemeContext.Provider>
  )
}

export default App
