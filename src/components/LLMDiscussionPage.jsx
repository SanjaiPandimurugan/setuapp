import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Volume2, Send, X, Brain, User, Sparkles } from 'lucide-react'

const LLMDiscussionPage = () => {
  const navigate = useNavigate()
  const [messages, setMessages] = useState([
    {
      type: 'assistant',
      text: 'Hello! I\'m your AI assistant powered by advanced language models. I can help you with in-depth discussions, detailed explanations, and complex questions. What would you like to explore today?',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)

  const suggestedTopics = [
    'Explain how ISL translation works',
    'Benefits of sign language for society',
    'How can AI improve accessibility?',
    'Future of communication technology',
    'Tips for learning sign language',
    'Importance of inclusive education'
  ]

  const generateResponse = (userInput) => {
    const responses = {
      'isl translation': 'ISL (Indian Sign Language) translation works through a sophisticated process combining computer vision and machine learning. Here\'s how:\n\n1. **Computer Vision**: The system captures hand movements, facial expressions, and body language through a camera.\n\n2. **Feature Extraction**: AI models identify key points on hands and body, tracking their movement patterns.\n\n3. **Pattern Recognition**: Deep learning networks compare captured patterns against a trained database of ISL gestures.\n\n4. **Natural Language Processing**: The recognized signs are converted into text or speech in the desired language.\n\n5. **Context Understanding**: Advanced models consider sentence structure and context for accurate translation.\n\nOur system achieves 99.5% accuracy through continuous learning and refinement.',
      
      'benefits': 'Sign language offers numerous benefits to society:\n\n**For Deaf Community:**\n- Primary mode of communication\n- Preserves cultural identity\n- Enables full expression of thoughts\n\n**For Society:**\n- Promotes inclusivity and diversity\n- Breaks down communication barriers\n- Creates employment opportunities\n- Enhances cognitive development\n\n**In Professional Settings:**\n- Improves workplace accessibility\n- Enables career opportunities\n- Fosters diverse teams\n\nSign language is not just a communication tool—it\'s a rich, complete language that enriches our society.',
      
      'ai accessibility': 'AI is revolutionizing accessibility in remarkable ways:\n\n**1. Real-time Translation**\n- Converts sign language to speech/text instantly\n- Enables seamless communication\n\n**2. Personalization**\n- Adapts to individual signing styles\n- Learns user preferences\n\n**3. 24/7 Availability**\n- No need for human interpreters always\n- Reduces costs and wait times\n\n**4. Education**\n- Interactive learning tools\n- Accessible educational content\n\n**5. Independence**\n- Empowers individuals with disabilities\n- Reduces dependency on others\n\nAI makes accessibility solutions scalable, affordable, and always available.',
      
      'future': 'The future of communication technology is incredibly exciting:\n\n**Near Future (1-3 years):**\n- AR glasses with real-time translation\n- More accurate emotion recognition\n- Multilingual sign language support\n\n**Medium Term (3-10 years):**\n- Holographic interpreters\n- Brain-computer interfaces for direct communication\n- Universal translator devices\n\n**Long Term (10+ years):**\n- Thought-to-speech technology\n- Seamless cross-species communication\n- Integration with neural implants\n\nThe goal is making communication truly barrier-free for everyone.',
      
      'learning': 'Here are effective tips for learning sign language:\n\n**Getting Started:**\n1. Use our Tutorial page for basic signs\n2. Practice daily—even 15 minutes helps\n3. Watch sign language content\n\n**Building Skills:**\n- Join sign language communities\n- Practice with deaf individuals\n- Focus on facial expressions\n- Learn fingerspelling alphabet\n\n**Advanced Learning:**\n- Take certified courses\n- Study grammar and syntax\n- Immerse in deaf culture\n- Use apps and online resources\n\n**Remember:** Sign language is a complete language—treat it with respect and dedication!',
      
      'education': 'Inclusive education is crucial for several reasons:\n\n**Benefits for All Students:**\n- Promotes empathy and understanding\n- Celebrates diversity\n- Prepares for inclusive society\n\n**For Students with Disabilities:**\n- Equal learning opportunities\n- Builds confidence and independence\n- Develops social skills\n\n**Implementation Strategies:**\n- Train teachers in inclusive methods\n- Provide assistive technology\n- Adapt curriculum materials\n- Create supportive environment\n\n**Role of Technology:**\n- AI-powered translation tools\n- Interactive learning platforms\n- Accessible digital content\n- Real-time captioning\n\nInclusive education benefits everyone and creates a more equitable society.'
    }

    // Find matching response
    for (const [key, value] of Object.entries(responses)) {
      if (userInput.toLowerCase().includes(key)) {
        return value
      }
    }

    return 'That\'s an interesting question! While I can discuss many topics related to accessibility, sign language, and technology, I\'m specifically designed to help with ISL Bridge features. Could you ask about:\n\n- How ISL translation works\n- Benefits of sign language\n- AI and accessibility\n- Future of communication\n- Learning sign language\n- Inclusive education\n\nFeel free to explore any of these topics in depth!'
  }

  const handleSend = () => {
    if (!input.trim()) return

    const userMessage = {
      type: 'user',
      text: input,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }

    setMessages([...messages, userMessage])
    setInput('')
    setIsTyping(true)

    // Simulate typing delay
    setTimeout(() => {
      const response = generateResponse(input)
      const assistantMessage = {
        type: 'assistant',
        text: response,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }

      setMessages(prev => [...prev, assistantMessage])
      setIsTyping(false)
    }, 1500)
  }

  const handleSuggestedTopic = (topic) => {
    setInput(topic)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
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
        <div className="max-w-5xl mx-auto h-[calc(100vh-7rem)] flex flex-col">
          
          {/* Chat Container */}
          <div className="flex-1 rounded-3xl shadow-2xl overflow-hidden flex flex-col" style={{ backgroundColor: '#a168ff' }}>
            {/* Chat Header */}
            <div className="px-6 py-5 border-b border-white/20 bg-gradient-to-r from-indigo-600 to-purple-600">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center">
                  <Brain className="w-8 h-8 text-indigo-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-display font-bold text-white flex items-center gap-2">
                    AI Discussion
                    <Sparkles className="w-6 h-6" />
                  </h2>
                  <p className="text-white/80 text-sm">Powered by GPT Technology</p>
                </div>
              </div>
            </div>

            {/* Suggested Topics */}
            {messages.length === 1 && (
              <div className="p-6 border-b border-white/20 bg-white/5">
                <p className="text-white/90 text-sm mb-3 font-semibold">Suggested topics to explore:</p>
                <div className="flex flex-wrap gap-2">
                  {suggestedTopics.map((topic, index) => (
                    <motion.button
                      key={index}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleSuggestedTopic(topic)}
                      className="px-4 py-2 rounded-full bg-white/20 hover:bg-white/30 text-white text-sm border border-white/30 transition-all"
                    >
                      {topic}
                    </motion.button>
                  ))}
                </div>
              </div>
            )}

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <AnimatePresence>
                {messages.map((message, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className={`flex gap-4 ${message.type === 'user' ? 'flex-row-reverse' : ''}`}
                  >
                    {/* Avatar */}
                    <div 
                      className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                        message.type === 'assistant' ? 'bg-white' : ''
                      }`}
                      style={message.type === 'user' ? { backgroundColor: '#2ac955' } : {}}
                    >
                      {message.type === 'assistant' ? (
                        <Brain className="w-7 h-7 text-indigo-600" />
                      ) : (
                        <User className="w-7 h-7 text-white" />
                      )}
                    </div>

                    {/* Message */}
                    <div className={`flex-1 ${message.type === 'user' ? 'flex justify-end' : ''}`}>
                      <div 
                        className={`inline-block p-5 rounded-2xl max-w-3xl ${
                          message.type === 'assistant'
                            ? 'bg-white text-gray-800'
                            : 'text-white'
                        }`}
                        style={message.type === 'user' ? { backgroundColor: '#2ac955' } : {}}
                      >
                        <p className="leading-relaxed whitespace-pre-line">{message.text}</p>
                        <p className={`text-xs mt-3 ${
                          message.type === 'assistant' ? 'text-gray-400' : 'text-white/70'
                        }`}>
                          {message.time}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}

                {/* Typing Indicator */}
                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex gap-4"
                  >
                    <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center">
                      <Brain className="w-7 h-7 text-indigo-600" />
                    </div>
                    <div className="bg-white p-5 rounded-2xl">
                      <div className="flex gap-2">
                        <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                        <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                        <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-white/20 bg-gradient-to-r from-indigo-600 to-purple-600">
              <div className="flex gap-3">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask me anything about accessibility, ISL, or technology..."
                  className="flex-1 px-6 py-4 rounded-full bg-white text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-green"
                />

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSend}
                  disabled={!input.trim()}
                  className="px-6 py-4 rounded-full flex items-center gap-2 text-white font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{ backgroundColor: '#2ac955' }}
                >
                  <Send className="w-5 h-5" />
                  Send
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LLMDiscussionPage
