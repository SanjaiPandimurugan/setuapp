import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  MessageSquare, 
  Send, 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX,
  Bot,
  User,
  Heart,
  Stethoscope,
  Phone,
  MapPin,
  Clock,
  Languages,
  Loader
} from 'lucide-react'

const Chatbot = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm your healthcare assistant. I can help you with medical queries, find nearby hospitals, book appointments, and provide health information. How can I assist you today?",
      sender: 'bot',
      timestamp: new Date()
    }
  ])
  const [inputMessage, setInputMessage] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [selectedLanguage, setSelectedLanguage] = useState('en')
  const [voiceEnabled, setVoiceEnabled] = useState(true)
  const [isListening, setIsListening] = useState(false)
  const messagesEndRef = useRef(null)

  const languages = [
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'hi', name: 'हिंदी', flag: '🇮🇳' },
    { code: 'ta', name: 'தமிழ்', flag: '🇮🇳' },
    { code: 'te', name: 'తెలుగు', flag: '🇮🇳' },
    { code: 'bn', name: 'বাংলা', flag: '🇮🇳' },
    { code: 'mr', name: 'मराठी', flag: '🇮🇳' }
  ]

  const quickActions = [
    { icon: Stethoscope, text: "Find nearby hospitals", action: "hospitals" },
    { icon: Phone, text: "Emergency contacts", action: "emergency" },
    { icon: Heart, text: "Health checkup", action: "checkup" },
    { icon: MapPin, text: "Pharmacy locations", action: "pharmacy" }
  ]

  const sampleResponses = {
    hospitals: "Here are the nearest hospitals in your area:\n\n🏥 Apollo Hospital - 2.3 km away\n📍 Ring Road, New Delhi\n📞 +91-11-26925858\n\n🏥 Max Super Speciality Hospital - 3.1 km away\n📍 Saket, New Delhi\n📞 +91-11-26515050",
    
    emergency: "Emergency Contacts:\n\n🚑 Ambulance: 108\n👮 Police: 100\n🚒 Fire Brigade: 101\n💊 Poison Control: 1066\n🏥 Medical Emergency: 102\n\nFor immediate medical assistance, call 108 (free ambulance service across India).",
    
    checkup: "For a general health checkup, I recommend:\n\n✅ Blood Pressure monitoring\n✅ Blood sugar test\n✅ Complete Blood Count (CBC)\n✅ Lipid profile\n✅ Kidney function tests\n\nWould you like me to help you book an appointment with a nearby clinic?",
    
    pharmacy: "24/7 Pharmacies near you:\n\n💊 Apollo Pharmacy - 1.2 km\n📍 Connaught Place\n🕐 Open 24 hours\n\n💊 Guardian Pharmacy - 1.8 km\n📍 Khan Market\n🕐 Open 24 hours"
  }

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(scrollToBottom, [messages])

  const simulateBotResponse = (userMessage) => {
    setIsTyping(true)
    
    setTimeout(() => {
      let response = "I understand your concern. For specific medical advice, please consult with a healthcare professional. However, I can provide general information and help you find nearby medical services. What specific information are you looking for?"

      // Simple keyword matching for demo
      const lowerMessage = userMessage.toLowerCase()
      if (lowerMessage.includes('hospital') || lowerMessage.includes('doctor')) {
        response = sampleResponses.hospitals
      } else if (lowerMessage.includes('emergency') || lowerMessage.includes('urgent')) {
        response = sampleResponses.emergency
      } else if (lowerMessage.includes('checkup') || lowerMessage.includes('test')) {
        response = sampleResponses.checkup
      } else if (lowerMessage.includes('medicine') || lowerMessage.includes('pharmacy')) {
        response = sampleResponses.pharmacy
      } else if (lowerMessage.includes('fever')) {
        response = "For fever management:\n\n🌡️ Monitor temperature regularly\n💧 Stay hydrated with water and fluids\n😴 Get adequate rest\n💊 Paracetamol can help (as per dosage)\n\nIf fever persists for more than 3 days or exceeds 103°F, please consult a doctor immediately."
      } else if (lowerMessage.includes('covid') || lowerMessage.includes('corona')) {
        response = "For COVID-19 related concerns:\n\n😷 Wear masks in public places\n🤲 Maintain hand hygiene\n📏 Follow social distancing\n💉 Get vaccinated if eligible\n\nFor testing centers near you, would you like me to help find locations?"
      }

      const botMessage = {
        id: messages.length + 1,
        text: response,
        sender: 'bot',
        timestamp: new Date()
      }

      setMessages(prev => [...prev, botMessage])
      setIsTyping(false)

      // Text-to-speech for bot response
      if (voiceEnabled && 'speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(response.replace(/[🏥📍📞🚑👮🚒💊✅💧😴🌡️😷🤲📏💉]/g, ''))
        utterance.lang = selectedLanguage === 'hi' ? 'hi-IN' : 'en-IN'
        speechSynthesis.speak(utterance)
      }
    }, 1500)
  }

  const handleSendMessage = () => {
    if (inputMessage.trim()) {
      const userMessage = {
        id: messages.length + 1,
        text: inputMessage,
        sender: 'user',
        timestamp: new Date()
      }

      setMessages(prev => [...prev, userMessage])
      simulateBotResponse(inputMessage)
      setInputMessage('')
    }
  }

  const handleQuickAction = (action) => {
    const actionMessage = quickActions.find(qa => qa.action === action)?.text
    if (actionMessage) {
      const userMessage = {
        id: messages.length + 1,
        text: actionMessage,
        sender: 'user',
        timestamp: new Date()
      }

      setMessages(prev => [...prev, userMessage])
      
      setTimeout(() => {
        const botMessage = {
          id: messages.length + 2,
          text: sampleResponses[action],
          sender: 'bot',
          timestamp: new Date()
        }
        setMessages(prev => [...prev, botMessage])
      }, 1000)
    }
  }

  const startVoiceRecognition = () => {
    if ('webkitSpeechRecognition' in window) {
      const recognition = new webkitSpeechRecognition()
      recognition.continuous = false
      recognition.interimResults = false
      recognition.lang = selectedLanguage === 'hi' ? 'hi-IN' : 'en-IN'

      setIsListening(true)
      recognition.start()

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript
        setInputMessage(transcript)
        setIsListening(false)
      }

      recognition.onerror = () => {
        setIsListening(false)
      }

      recognition.onend = () => {
        setIsListening(false)
      }
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-white to-background pt-20 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div 
          className="text-center mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-dark mb-6">
            Healthcare Assistant
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get instant help with healthcare queries, find medical services, and access health information in your preferred language.
          </p>
        </motion.div>

        {/* Language & Settings Bar */}
        <motion.div 
          className="bg-white rounded-2xl shadow-lg p-4 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="flex flex-wrap justify-between items-center gap-4">
            <div className="flex items-center space-x-4">
              <Languages className="w-5 h-5 text-primary" />
              <select 
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.target.value)}
                className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                {languages.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.flag} {lang.name}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setVoiceEnabled(!voiceEnabled)}
                className={`p-2 rounded-lg transition-all duration-200 ${
                  voiceEnabled 
                    ? 'bg-accent text-white hover:bg-accent/90' 
                    : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                }`}
              >
                {voiceEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              </button>
              
              <span className="text-sm text-gray-600">
                {voiceEnabled ? 'Voice enabled' : 'Voice disabled'}
              </span>
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Quick Actions Sidebar */}
          <motion.div 
            className="lg:col-span-1"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="font-semibold text-lg mb-4 text-dark">Quick Actions</h3>
              <div className="space-y-3">
                {quickActions.map((action, index) => (
                  <motion.button
                    key={index}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleQuickAction(action.action)}
                    className="w-full flex items-center space-x-3 p-3 bg-gradient-to-r from-background to-white border border-gray-100 rounded-lg hover:shadow-md transition-all duration-200"
                  >
                    <action.icon className="w-5 h-5 text-primary" />
                    <span className="text-sm font-medium text-gray-700">{action.text}</span>
                  </motion.button>
                ))}
              </div>

              {/* Emergency Notice */}
              <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <Phone className="w-4 h-4 text-red-500" />
                  <span className="text-sm font-semibold text-red-700">Emergency</span>
                </div>
                <p className="text-xs text-red-600">
                  For medical emergencies, call 108 immediately
                </p>
              </div>
            </div>
          </motion.div>

          {/* Chat Interface */}
          <motion.div 
            className="lg:col-span-3"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="bg-white rounded-2xl shadow-lg h-[600px] flex flex-col">
              {/* Chat Header */}
              <div className="bg-gradient-to-r from-primary to-accent p-4 rounded-t-2xl">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                    <Bot className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">Healthcare Assistant</h3>
                    <p className="text-white/80 text-sm">Always here to help • Online</p>
                  </div>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                <AnimatePresence>
                  {messages.map((message) => (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`max-w-xs lg:max-w-md xl:max-w-lg flex items-start space-x-2 ${
                        message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                      }`}>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          message.sender === 'user' 
                            ? 'bg-primary text-white' 
                            : 'bg-accent text-white'
                        }`}>
                          {message.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                        </div>
                        
                        <div className={`px-4 py-3 rounded-2xl ${
                          message.sender === 'user'
                            ? 'bg-primary text-white rounded-tr-md'
                            : 'bg-gray-100 text-gray-800 rounded-tl-md'
                        }`}>
                          <p className="whitespace-pre-line text-sm leading-relaxed">{message.text}</p>
                          <p className={`text-xs mt-1 ${
                            message.sender === 'user' ? 'text-white/70' : 'text-gray-500'
                          }`}>
                            {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>

                {/* Typing Indicator */}
                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex justify-start"
                  >
                    <div className="flex items-start space-x-2">
                      <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                        <Bot className="w-4 h-4 text-white" />
                      </div>
                      <div className="bg-gray-100 px-4 py-3 rounded-2xl rounded-tl-md">
                        <div className="flex space-x-1">
                          <motion.div
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 1, repeat: Infinity, delay: 0 }}
                            className="w-2 h-2 bg-gray-400 rounded-full"
                          />
                          <motion.div
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
                            className="w-2 h-2 bg-gray-400 rounded-full"
                          />
                          <motion.div
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 1, repeat: Infinity, delay: 0.4 }}
                            className="w-2 h-2 bg-gray-400 rounded-full"
                          />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
                
                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <div className="p-4 border-t border-gray-100">
                <div className="flex space-x-2">
                  <div className="flex-1 relative">
                    <input
                      type="text"
                      value={inputMessage}
                      onChange={(e) => setInputMessage(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                      placeholder="Type your healthcare question..."
                      className="w-full px-4 py-3 pr-12 border border-gray-200 rounded-full focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                    
                    <button
                      onClick={startVoiceRecognition}
                      disabled={isListening}
                      className={`absolute right-3 top-1/2 transform -translate-y-1/2 p-1 rounded-full transition-all duration-200 ${
                        isListening 
                          ? 'bg-red-500 text-white' 
                          : 'text-gray-400 hover:text-primary'
                      }`}
                    >
                      {isListening ? <Loader className="w-4 h-4 animate-spin" /> : <Mic className="w-4 h-4" />}
                    </button>
                  </div>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleSendMessage}
                    className="bg-primary text-white p-3 rounded-full hover:bg-primary/90 transition-all duration-200"
                  >
                    <Send className="w-5 h-5" />
                  </motion.button>
                </div>
                
                <p className="text-xs text-gray-500 mt-2 text-center">
                  This chatbot provides general information only. For medical emergencies, contact emergency services.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Chatbot