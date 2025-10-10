import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import LogoPage from './components/LogoPage'
import HomePage from './components/HomePage'
import TutorialPage from './components/TutorialPage'
import NewTranslatorPage from './components/NewTranslatorPage'
import NewChatbotPage from './components/NewChatbotPage'
import LogsPage from './components/LogsPage'
import LLMDiscussionPage from './components/LLMDiscussionPage'
import './App.css'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-background">
        <main id="main-content">
          <Routes>
            <Route path="/" element={<LogoPage />} />
            <Route path="/home" element={<HomePage />} />
            <Route path="/tutorial" element={<TutorialPage />} />
            <Route path="/translator" element={<NewTranslatorPage />} />
            <Route path="/chatbot" element={<NewChatbotPage />} />
            <Route path="/logs" element={<LogsPage />} />
            <Route path="/llm-discussion" element={<LLMDiscussionPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App