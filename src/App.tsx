import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useEffect } from 'react'
import LandingPage from './pages/LandingPage'
import AboutPage from './pages/AboutPage'
import ClassificationPage from './pages/ClassificationPage'
import HistoryPage from './pages/HistoryPage'
import { healthService } from './services/api'

export default function App() {
  useEffect(() => {
    healthService.check().then((res) => {
      console.log("Backend Connected:", res)
    }).catch((err) => {
      console.error("Backend Connection Failed:", err)
    })
  }, [])

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/classification" element={<ClassificationPage />} />
        <Route path="/history" element={<HistoryPage />} />
      </Routes>
    </BrowserRouter>
  )
}
