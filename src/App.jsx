import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import LogoPage from './components/LogoPage'
import LoginPage from './components/LoginPage'
import RegisterPage from './components/RegisterPage'
import InstructionsPage from './components/InstructionsPage'
import VideoTranslator from './components/VideoTranslator'
import './App.css'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-background">
        <main id="main-content">
          <Routes>
            <Route path="/" element={<LogoPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/instructions" element={<InstructionsPage />} />
            <Route path="/translator" element={<VideoTranslator />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App