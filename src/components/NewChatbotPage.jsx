import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Volume2, Send, X, Bot, User, Mic } from 'lucide-react'

const ChatbotPage = () => {
  const navigate = useNavigate()
  const [messages, setMessages] = useState([
    {
      type: 'bot',
      text: 'Hello! I\'m your ISL Bridge assistant. How can I help you today?',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ])
  const [input, setInput] = useState('')

  const predefinedResponses = {
    'how to use translator': 'To use the translator: 1) Click on the Translator page, 2) Turn on your camera, 3) Start recording, 4) Make ISL signs in front of the camera, 5) See real-time translation appear!',
    'accuracy': 'Our ISL translator has 99.5% accuracy rate, powered by advanced AI and machine learning models trained on thousands of ISL gestures.',
    'save history': 'All your translations are automatically saved in the Logs page. You can access them anytime to review past conversations.',
    'improve results': 'For better results: Ensure good lighting, position hands clearly in frame, sign at normal speed, and maintain consistent signing style.',
    'languages': 'We support 15+ Indian languages including Hindi, English, Tamil, Telugu, Marathi, Bengali, and more.',
    'llm discussion': 'The LLM Discussion feature allows you to have in-depth conversations with our AI assistant about any topic. It remembers context and provides detailed explanations.',
    'tutorial': 'Visit our Tutorial page to learn basic ISL signs. It includes step-by-step guides with visual demonstrations for common signs like Hello, Thank You, Yes, No, and more.',
  }

  const quickQuestions = [
    'How to use translator?',
    'What is the accuracy?',
    'How to save history?',
    'Tips to improve results?',
    'Supported languages?',
    'What is LLM discussion?'
  ]

  const handleSend = () => {
    if (!input.trim()) return

    const userMessage = {
      type: 'user',
      text: input,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }

    setMessages([...messages, userMessage])

    // Find matching response
    setTimeout(() => {
      let botResponse = 'I understand your question. Let me help you with that. For specific queries, you can also check our Tutorial page or contact support.'
      
      const lowerInput = input.toLowerCase()
      for (const [key, value] of Object.entries(predefinedResponses)) {
        if (lowerInput.includes(key)) {
          botResponse = value
          break
        }
      }

      const botMessage = {
        type: 'bot',
        text: botResponse,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }

      setMessages(prev => [...prev, botMessage])
    }, 500)

    setInput('')
  }

  const handleQuickQuestion = (question) => {
    setInput(question)
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="fixed w-full z-50" style={{ backgroundColor: '#eeeeee' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#2ac955' }}>
                <Volume2 className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-display font-bold text-black">ISL Bridge</span>
            </div>

            <button
              onClick={() => navigate('/home')}
              className="text-gray-600 hover:text-black font-medium transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="pt-20 px-4 pb-4">
        <div className="max-w-7xl mx-auto h-[calc(100vh-7rem)]">
          <div className="grid lg:grid-cols-4 gap-6 h-full">
            
            {/* Quick Questions Sidebar */}
            <div className="lg:col-span-1 rounded-3xl p-6 shadow-xl" style={{ backgroundColor: '#a168ff' }}>
              <h3 className="text-xl font-display font-bold text-white mb-4">Quick Questions</h3>
              <div className="space-y-3">
                {quickQuestions.map((question, index) => (
                  <motion.button
                    key={index}
                    whileHover={{ scale: 1.02, x: 4 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleQuickQuestion(question)}
                    className="w-full text-left p-3 rounded-xl bg-white/20 hover:bg-white/30 text-white text-sm transition-all border border-white/30"
                  >
                    {question}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Chat Area */}
            <div className="lg:col-span-3 rounded-3xl shadow-xl flex flex-col overflow-hidden" style={{ backgroundColor: '#a168ff' }}>
              {/* Chat Header */}
              <div className="px-6 py-4 border-b border-white/20">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: '#2ac955' }}>
                    <Bot className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-display font-bold text-white">ISL Assistant</h2>
                    <p className="text-white/70 text-sm">Always here to help</p>
                  </div>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                <AnimatePresence>
                  {messages.map((message, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className={`flex gap-3 ${message.type === 'user' ? 'flex-row-reverse' : ''}`}
                    >
                      {/* Avatar */}
                      <div 
                        className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                          message.type === 'bot' ? 'bg-white' : ''
                        }`}
                        style={message.type === 'user' ? { backgroundColor: '#2ac955' } : {}}
                      >
                        {message.type === 'bot' ? (
                          <Bot className="w-6 h-6" style={{ color: '#a168ff' }} />
                        ) : (
                          <User className="w-6 h-6 text-white" />
                        )}
                      </div>

                      {/* Message */}
                      <div className={`flex-1 ${message.type === 'user' ? 'flex justify-end' : ''}`}>
                        <div 
                          className={`inline-block p-4 rounded-2xl max-w-lg ${
                            message.type === 'bot'
                              ? 'bg-white text-gray-800'
                              : 'text-white'
                          }`}
                          style={message.type === 'user' ? { backgroundColor: '#2ac955' } : {}}
                        >
                          <p className="leading-relaxed">{message.text}</p>
                          <p className={`text-xs mt-2 ${
                            message.type === 'bot' ? 'text-gray-400' : 'text-white/70'
                          }`}>
                            {message.time}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* Input Area */}
              <div className="p-4 border-t border-white/20 bg-white/10">
                <div className="flex gap-3">
                  <div className="flex-1 relative">
                    <input
                      type="text"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                      placeholder="Type your question here..."
                      className="w-full px-6 py-4 rounded-full bg-white text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-green"
                    />
                  </div>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-14 h-14 rounded-full bg-white flex items-center justify-center"
                    style={{ color: '#a168ff' }}
                  >
                    <Mic className="w-6 h-6" />
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleSend}
                    className="w-14 h-14 rounded-full flex items-center justify-center text-white"
                    style={{ backgroundColor: '#2ac955' }}
                  >
                    <Send className="w-6 h-6" />
                  </motion.button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ChatbotPage
