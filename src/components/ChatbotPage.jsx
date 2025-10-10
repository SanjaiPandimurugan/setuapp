import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, Send, Mic, Bot, User } from 'lucide-react'
import Navbar from './Navbar'

const ChatbotPage = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      text: 'Hello! I\'m your ISL Bridge assistant. How can I help you today?',
      time: '10:00 AM'
    }
  ])
  const [inputText, setInputText] = useState('')

  const predefinedQuestions = [
    {
      question: 'How do I start using the translator?',
      answer: 'To start using the translator, go to the Tutorial page to learn basic signs, then navigate to the Translator page. Click "Start Camera" and then "Start Translation" to begin!'
    },
    {
      question: 'What is the accuracy of translations?',
      answer: 'Our ISL translation system achieves up to 99.5% accuracy with proper lighting and clear hand positioning. Make sure to follow the guidelines in the Tutorial section for best results.'
    },
    {
      question: 'Can I save my translation history?',
      answer: 'Yes! All your translations are automatically saved in the Logs page. You can organize them by person and view medical or educational related conversations anytime.'
    },
    {
      question: 'How do I improve translation accuracy?',
      answer: 'For better accuracy: 1) Ensure good lighting, 2) Keep hands visible in frame, 3) Sign at a moderate pace, 4) Practice the tutorial signs first, 5) Keep a clear background.'
    },
    {
      question: 'What languages are supported?',
      answer: 'Currently, we support Indian Sign Language (ISL) with translation to English and Hindi. We\'re continuously working to add support for more languages!'
    },
    {
      question: 'How do I use the LLM Discussion feature?',
      answer: 'The LLM Discussion feature allows you to have advanced conversations with our AI. Navigate to the AI Chat section from the navbar and start chatting about any topic!'
    }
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

    // Find matching predefined answer
    const matchingQuestion = predefinedQuestions.find(q =>
      inputText.toLowerCase().includes(q.question.toLowerCase().split(' ').slice(0, 3).join(' '))
    )

    setTimeout(() => {
      const botResponse = {
        id: messages.length + 2,
        type: 'bot',
        text: matchingQuestion
          ? matchingQuestion.answer
          : 'I understand your question. For more detailed assistance, please try asking about: translator usage, accuracy, saving history, improving results, or supported languages. You can also visit our Tutorial page for step-by-step guides!',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
      setMessages(prev => [...prev, botResponse])
    }, 1000)

    setInputText('')
  }

  const handleQuickQuestion = (question, answer) => {
    const newUserMessage = {
      id: messages.length + 1,
      type: 'user',
      text: question,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }

    setMessages([...messages, newUserMessage])

    setTimeout(() => {
      const botResponse = {
        id: messages.length + 2,
        type: 'bot',
        text: answer,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
      setMessages(prev => [...prev, botResponse])
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50">
      <Navbar />

      <div className="pt-32 pb-16 px-6">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <div className="inline-block p-3 bg-gradient-to-br from-[#a168ff] to-purple-600 rounded-2xl mb-4">
              <MessageCircle className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-5xl font-bold text-gray-900 mb-4">ISL Assistant</h1>
            <p className="text-xl text-gray-600">Get instant help with your questions</p>
          </motion.div>

          <div className="grid lg:grid-cols-4 gap-6">
            {/* Quick Questions Sidebar */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white rounded-3xl shadow-xl p-6 border border-gray-200 sticky top-32"
              >
                <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Questions</h3>
                <div className="space-y-2">
                  {predefinedQuestions.map((item, index) => (
                    <motion.button
                      key={index}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleQuickQuestion(item.question, item.answer)}
                      className="w-full text-left p-3 bg-gradient-to-r from-purple-50 to-pink-50 hover:from-[#a168ff] hover:to-purple-600 hover:text-white rounded-xl text-sm font-medium text-gray-700 transition-all duration-300 border border-purple-100"
                    >
                      {item.question}
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Chat Area */}
            <div className="lg:col-span-3">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white rounded-3xl shadow-2xl border border-gray-200 overflow-hidden h-[600px] flex flex-col"
              >
                {/* Chat Header */}
                <div className="bg-gradient-to-r from-[#a168ff] to-purple-600 px-6 py-5 flex items-center space-x-4">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                    <Bot className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-lg">ISL Assistant</h3>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-[#2ac955] rounded-full"></div>
                      <span className="text-white/90 text-sm">Online</span>
                    </div>
                  </div>
                </div>

                {/* Messages Area */}
                <div className="flex-1 overflow-y-auto p-6 bg-gradient-to-br from-gray-50 to-white">
                  <AnimatePresence>
                    {messages.map((message) => (
                      <motion.div
                        key={message.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className={`flex mb-4 ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div className={`flex items-start space-x-3 max-w-[80%] ${message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                          {/* Avatar */}
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                            message.type === 'user'
                              ? 'bg-gradient-to-br from-[#2ac955] to-green-600'
                              : 'bg-gradient-to-br from-[#a168ff] to-purple-600'
                          }`}>
                            {message.type === 'user' ? (
                              <User className="w-5 h-5 text-white" />
                            ) : (
                              <Bot className="w-5 h-5 text-white" />
                            )}
                          </div>

                          {/* Message Bubble */}
                          <div>
                            <div className={`rounded-2xl px-5 py-3 ${
                              message.type === 'user'
                                ? 'bg-gradient-to-br from-[#2ac955] to-green-600 text-white'
                                : 'bg-white border-2 border-gray-200 text-gray-800'
                            }`}>
                              <p className="text-sm leading-relaxed">{message.text}</p>
                            </div>
                            <p className={`text-xs text-gray-500 mt-1 ${message.type === 'user' ? 'text-right' : 'text-left'}`}>
                              {message.time}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>

                {/* Input Area */}
                <div className="p-6 bg-gray-50 border-t-2 border-gray-200">
                  <div className="flex items-center space-x-3">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-12 h-12 bg-gradient-to-br from-[#a168ff] to-purple-600 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300"
                    >
                      <Mic className="w-5 h-5 text-white" />
                    </motion.button>

                    <input
                      type="text"
                      value={inputText}
                      onChange={(e) => setInputText(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                      placeholder="Type your message..."
                      className="flex-1 px-6 py-4 bg-white rounded-full border-2 border-gray-200 focus:border-[#a168ff] focus:outline-none text-gray-800 font-medium transition-all duration-300"
                    />

                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={handleSendMessage}
                      className="w-12 h-12 bg-[#2ac955] rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300"
                    >
                      <Send className="w-5 h-5 text-white" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ChatbotPage
