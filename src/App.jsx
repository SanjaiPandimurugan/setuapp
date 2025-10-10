import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import LogoSplash from './components/LogoSplash'
import HomePage from './components/HomePage'
import TutorialPage from './components/TutorialPage'
import TranslatorPage from './components/TranslatorPage'
import ChatbotPage from './components/ChatbotPage'
import LogsPage from './components/LogsPage'
import LLMDiscussion from './components/LLMDiscussion'
import './App.css'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-background">
        <main id="main-content">
          <Routes>
            <Route path="/" element={<LogoSplash />} />
            <Route path="/home" element={<HomePage />} />
            <Route path="/tutorial" element={<TutorialPage />} />
            <Route path="/translator" element={<TranslatorPage />} />
            <Route path="/chatbot" element={<ChatbotPage />} />
            <Route path="/logs" element={<LogsPage />} />
            <Route path="/llm-discussion" element={<LLMDiscussion />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App
