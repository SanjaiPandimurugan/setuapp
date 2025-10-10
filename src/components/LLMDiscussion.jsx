import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Brain, Send, Sparkles, Bot, User, Lightbulb } from 'lucide-react'
import Navbar from './Navbar'

const LLMDiscussion = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'ai',
      text: 'Hello! I\'m an advanced AI assistant powered by large language models. I can help you with complex discussions, answer detailed questions, and provide in-depth insights. How can I assist you today?',
      time: '10:00 AM'
    }
  ])
  const [inputText, setInputText] = useState('')
  const [isTyping, setIsTyping] = useState(false)

  const suggestedTopics = [
    'Explain how ISL translation works',
    'Best practices for sign language communication',
    'History of Indian Sign Language',
    'How AI improves accessibility',
    'Tips for learning sign language'
  ]

  const handleSendMessage = () => {
    if (inputText.trim() === '') return

    const newUserMessage = {
      id: messages.length + 1,
      type: 'user',
      text: inputText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }

    setMessages([...messages, newUserMessage])
    setInputText('')
    setIsTyping(true)

    // Simulate AI response with more contextual answers
    setTimeout(() => {
      let aiResponse = ''
      const lowerInput = inputText.toLowerCase()

      if (lowerInput.includes('isl') || lowerInput.includes('sign language')) {
        aiResponse = 'Indian Sign Language (ISL) is a complete, natural language with its own grammar and syntax. Our platform uses advanced computer vision and machine learning to recognize hand gestures, facial expressions, and body movements in real-time. The AI model has been trained on thousands of ISL signs to achieve high accuracy in translation.'
      } else if (lowerInput.includes('how') && lowerInput.includes('work')) {
        aiResponse = 'Our ISL translation system works through a multi-step process: 1) Camera captures video feed, 2) Computer vision identifies hand positions and movements, 3) Deep learning models recognize sign patterns, 4) Natural language processing converts signs to text, 5) Text-to-speech generates audio output. All of this happens in real-time with minimal latency!'
      } else if (lowerInput.includes('accuracy') || lowerInput.includes('reliable')) {
        aiResponse = 'Our system achieves up to 99.5% accuracy under optimal conditions. Factors affecting accuracy include lighting, camera quality, hand positioning, and signing speed. We continuously improve our models through machine learning and user feedback. The system also provides confidence scores for each translation.'
      } else if (lowerInput.includes('learn') || lowerInput.includes('practice')) {
        aiResponse = 'To effectively learn ISL: 1) Start with basic signs in our Tutorial section, 2) Practice regularly with proper hand positioning, 3) Learn facial expressions and body language, 4) Join ISL communities, 5) Use our translator for real-time feedback. Consistency is key - even 15 minutes daily can make a big difference!'
      } else {
        aiResponse = `That's an interesting question! Based on what you're asking, I'd recommend exploring our platform's features to get hands-on experience. Our Tutorial section provides foundational knowledge, and the Translator gives you real-time practice. Feel free to ask me anything specific about ISL, accessibility technology, or how our platform works!`
      }

      const botResponse = {
        id: messages.length + 2,
        type: 'ai',
        text: aiResponse,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }

      setMessages(prev => [...prev, botResponse])
      setIsTyping(false)
    }, 2000)
  }

  const handleSuggestion = (topic) => {
    setInputText(topic)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      <Navbar />

      <div className="pt-32 pb-16 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <div className="inline-block p-3 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 rounded-2xl mb-4 shadow-2xl">
              <Brain className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-5xl font-bold text-gray-900 mb-4">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600">
                AI-Powered Discussions
              </span>
            </h1>
            <p className="text-xl text-gray-600">Advanced language model for deep, contextual conversations</p>
          </motion.div>

          {/* Main Chat Container */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-3xl shadow-2xl border border-gray-200 overflow-hidden"
          >
            {/* Chat Header */}
            <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 px-6 py-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                      <Brain className="w-7 h-7 text-white" />
                    </div>
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute -top-1 -right-1 w-4 h-4 bg-[#2ac955] rounded-full border-2 border-white"
                    />
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-xl">Advanced AI Assistant</h3>
                    <div className="flex items-center space-x-2">
                      <Sparkles className="w-4 h-4 text-yellow-300" />
                      <span className="text-white/90 text-sm font-medium">Powered by GPT Technology</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Messages Area */}
            <div className="h-[500px] overflow-y-auto p-6 bg-gradient-to-br from-gray-50 to-white">
              <AnimatePresence>
                {messages.map((message) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className={`flex mb-6 ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`flex items-start space-x-3 max-w-[85%] ${message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                      {/* Avatar */}
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 shadow-lg ${
                        message.type === 'user'
                          ? 'bg-gradient-to-br from-[#2ac955] to-green-600'
                          : 'bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600'
                      }`}>
                        {message.type === 'user' ? (
                          <User className="w-6 h-6 text-white" />
                        ) : (
                          <Brain className="w-6 h-6 text-white" />
                        )}
                      </div>

                      {/* Message Bubble */}
                      <div className="flex-1">
                        <div className={`rounded-2xl px-6 py-4 shadow-lg ${
                          message.type === 'user'
                            ? 'bg-gradient-to-br from-[#2ac955] to-green-600 text-white'
                            : 'bg-white border-2 border-purple-200 text-gray-800'
                        }`}>
                          <p className="text-sm leading-relaxed font-medium">{message.text}</p>
                        </div>
                        <p className={`text-xs text-gray-500 mt-2 ${message.type === 'user' ? 'text-right' : 'text-left'}`}>
                          {message.time}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}

                {/* Typing Indicator */}
                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-start space-x-3 mb-6"
                  >
                    <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 shadow-lg bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600">
                      <Brain className="w-6 h-6 text-white" />
                    </div>
                    <div className="bg-white border-2 border-purple-200 rounded-2xl px-6 py-4 shadow-lg">
                      <div className="flex space-x-2">
                        {[0, 1, 2].map((i) => (
                          <motion.div
                            key={i}
                            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                            transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                            className="w-2 h-2 bg-purple-500 rounded-full"
                          />
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Suggested Topics */}
            <div className="px-6 py-4 bg-gradient-to-r from-purple-50 to-pink-50 border-t-2 border-gray-200">
              <div className="flex items-center space-x-2 mb-3">
                <Lightbulb className="w-5 h-5 text-[#a168ff]" />
                <span className="text-sm font-bold text-gray-700">Suggested Topics:</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {suggestedTopics.map((topic, index) => (
                  <motion.button
                    key={index}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleSuggestion(topic)}
                    className="px-4 py-2 bg-white border-2 border-[#a168ff] text-[#a168ff] rounded-full text-sm font-medium hover:bg-[#a168ff] hover:text-white transition-all duration-300 shadow-md"
                  >
                    {topic}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Input Area */}
            <div className="p-6 bg-white border-t-2 border-gray-200">
              <div className="flex items-center space-x-3">
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Ask me anything about ISL, accessibility, or technology..."
                  className="flex-1 px-6 py-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-full border-2 border-purple-200 focus:border-[#a168ff] focus:outline-none text-gray-800 font-medium transition-all duration-300"
                  disabled={isTyping}
                />

                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleSendMessage}
                  disabled={isTyping}
                  className="w-14 h-14 bg-gradient-to-br from-[#2ac955] to-green-600 rounded-full flex items-center justify-center shadow-xl hover:shadow-2xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="w-6 h-6 text-white" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default LLMDiscussion
