import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Bot, User, Sparkles, HelpCircle, MessageCircle, Mic, Volume2 } from 'lucide-react';
import Navbar from './Navbar';

const ChatbotPage = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      text: 'Hello! I\'m your ISL Bridge assistant. I can help you with questions about Indian Sign Language, healthcare queries, educational support, and more. How can I assist you today?',
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const predefinedQuestions = [
    {
      category: 'Healthcare',
      icon: '🏥',
      questions: [
        'What are common symptoms of fever?',
        'How do I book a doctor\'s appointment?',
        'What should I do in case of emergency?',
        'Where is the nearest hospital?'
      ]
    },
    {
      category: 'Education',
      icon: '📚',
      questions: [
        'How can I enroll in ISL classes?',
        'What educational resources are available?',
        'How to communicate with teachers?',
        'Where can I find study materials?'
      ]
    },
    {
      category: 'ISL Learning',
      icon: '🤲',
      questions: [
        'How do I sign "good morning"?',
        'What are the basic ISL gestures?',
        'How to practice ISL effectively?',
        'Where can I find ISL tutorials?'
      ]
    },
    {
      category: 'Services',
      icon: '🔧',
      questions: [
        'How to access government services?',
        'What support is available for hearing-impaired?',
        'How to register for benefits?',
        'Where can I get help with documentation?'
      ]
    }
  ];

  const botResponses = {
    'fever': 'Common symptoms of fever include high body temperature, sweating, chills, headache, and body aches. If fever persists for more than 3 days or exceeds 103°F, please consult a doctor immediately.',
    'appointment': 'To book a doctor\'s appointment: 1) Visit your hospital\'s website or app, 2) Call their helpline, 3) Visit the hospital\'s reception desk. Many hospitals now offer video consultation with ISL interpreters.',
    'emergency': 'In case of emergency: 1) Call 112 (National Emergency Number), 2) Use emergency SMS service by texting EMRG to 112, 3) Visit the nearest hospital, 4) Contact your local emergency services.',
    'hospital': 'I can help you find the nearest hospital. Please share your location or pin code, and I\'ll provide you with a list of nearby hospitals with accessibility features.',
    'enroll': 'To enroll in ISL classes: 1) Contact local deaf associations, 2) Check government-run disability centers, 3) Explore online platforms like ISL Bridge for tutorials, 4) Connect with certified ISL instructors.',
    'resources': 'Educational resources available: 1) ISL Bridge Tutorial Section, 2) National Institute for Empowerment of Persons with Multiple Disabilities (NIEPMD), 3) Online video tutorials, 4) Government education portals.',
    'teachers': 'To communicate with teachers: 1) Use ISL Bridge translator during meetings, 2) Request for ISL interpreters at school, 3) Use text-to-speech apps, 4) Email or text messaging for written communication.',
    'materials': 'Study materials are available at: 1) National Digital Library, 2) ISL-annotated educational content, 3) Accessible textbooks from NIEPMD, 4) Your school\'s learning management system.',
    'morning': 'To sign "good morning" in ISL: 1) Touch your fingertips to your chin, 2) Open your hand as you move it forward and slightly up, 3) Show a bright, welcoming smile.',
    'basic': 'Basic ISL gestures include: Hello, Thank You, Please, Yes, No, Help, Sorry, and I Love You. Visit our Tutorial section to learn these with step-by-step instructions.',
    'practice': 'To practice ISL effectively: 1) Practice daily for 15-30 minutes, 2) Use a mirror to check your form, 3) Practice with friends or family, 4) Join ISL communities online, 5) Use our translator to get real-time feedback.',
    'tutorials': 'ISL tutorials are available: 1) ISL Bridge Tutorial Section (on this app), 2) YouTube channels dedicated to ISL, 3) Mobile apps for ISL learning, 4) Local deaf community centers.',
    'government': 'To access government services: 1) Visit your local municipal office with ISL interpreter, 2) Use government portals with accessibility features, 3) Contact disability welfare officers, 4) Use ISL Bridge for communication assistance.',
    'support': 'Support available for hearing-impaired: 1) UDID Card for identification, 2) Financial assistance schemes, 3) Free education and job training, 4) Accessibility accommodations, 5) ISL interpreter services.',
    'benefits': 'To register for benefits: 1) Apply for UDID Card online, 2) Contact District Disability Rehabilitation Centre, 3) Submit disability certificate, 4) Apply for relevant government schemes.',
    'documentation': 'For documentation help: 1) Contact local NGOs working with hearing-impaired, 2) Visit disability welfare offices, 3) Use ISL Bridge for communication, 4) Seek help from social workers at government offices.'
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateBotResponse = (userMessage) => {
    const lowerMessage = userMessage.toLowerCase();
    
    for (const [key, response] of Object.entries(botResponses)) {
      if (lowerMessage.includes(key)) {
        return response;
      }
    }

    return 'Thank you for your question! While I\'m here to help, I recommend visiting our Tutorial section for ISL learning or using the Translator feature for real-time communication. For specific concerns, please consult with relevant professionals or visit our resources page.';
  };

  const handleSendMessage = (text = inputText) => {
    if (!text.trim()) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      text: text.trim(),
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    setTimeout(() => {
      const botResponse = {
        id: Date.now() + 1,
        type: 'bot',
        text: generateBotResponse(text),
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleQuestionClick = (question) => {
    handleSendMessage(question);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <div className="pt-24 pb-12 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-4 gap-4">
            {/* Sidebar - Quick Questions */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-1 space-y-3"
            >
              <div className="bg-white rounded-2xl shadow-lg p-4 border border-gray-200">
                <h3 className="text-base font-heading font-bold text-dark mb-3 flex items-center">
                  <HelpCircle className="w-4 h-4 mr-2 text-blue-600" />
                  Quick Questions
                </h3>

                <div className="space-y-3">
                  {predefinedQuestions.map((category, idx) => (
                    <div key={idx}>
                      <div className="flex items-center space-x-2 mb-1.5">
                        <span className="text-xl">{category.icon}</span>
                        <h4 className="font-semibold text-dark text-xs">
                          {category.category}
                        </h4>
                      </div>
                      <div className="space-y-1">
                        {category.questions.slice(0, 2).map((question, qIdx) => (
                          <button
                            key={qIdx}
                            onClick={() => handleQuestionClick(question)}
                            className="w-full text-left text-xs text-gray-600 hover:text-blue-600 hover:bg-blue-50 px-2 py-1.5 rounded-lg transition-colors"
                          >
                            {question}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Features */}
              <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 rounded-2xl shadow-lg p-4 text-white">
                <h3 className="text-base font-heading font-bold mb-3 flex items-center">
                  <Sparkles className="w-4 h-4 mr-2" />
                  Features
                </h3>
                <ul className="space-y-1.5 text-xs">
                  <li className="flex items-start">
                    <span className="mr-2">✓</span>
                    <span>24/7 AI-powered assistance</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">✓</span>
                    <span>Healthcare guidance</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">✓</span>
                    <span>Educational support</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">✓</span>
                    <span>ISL learning help</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">✓</span>
                    <span>Service navigation</span>
                  </li>
                </ul>
              </div>
            </motion.div>

            {/* Main Chat Area */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-3"
            >
              <div className="bg-white rounded-2xl shadow-lg border border-gray-200 flex flex-col h-[550px]">
                {/* Chat Header */}
                <div className="border-b border-gray-200 p-4 rounded-t-2xl bg-gradient-to-r from-blue-50 to-blue-100">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center">
                      <Bot className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-dark text-sm">ISL Assistant</h3>
                      <div className="flex items-center space-x-1.5">
                        <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                        <span className="text-xs text-gray-600">Online</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Messages Area */}
                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                  <AnimatePresence>
                    {messages.map((message) => (
                      <motion.div
                        key={message.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div className={`flex items-start space-x-3 max-w-[80%] ${message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                          {/* Avatar */}
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                            message.type === 'user'
                              ? 'bg-button'
                              : 'bg-gradient-to-br from-blue-600 to-blue-700'
                          }`}>
                            {message.type === 'user' ? (
                              <User className="w-5 h-5 text-white" />
                            ) : (
                              <Bot className="w-5 h-5 text-white" />
                            )}
                          </div>

                          {/* Message Bubble */}
                          <div className={`rounded-2xl px-4 py-3 ${
                            message.type === 'user'
                              ? 'bg-button text-white'
                              : 'bg-gray-100 text-dark'
                          }`}>
                            <p className="text-sm leading-relaxed">{message.text}</p>
                            <p className={`text-xs mt-1 ${
                              message.type === 'user' ? 'text-white/70' : 'text-gray-500'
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
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-start space-x-3"
                    >
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center">
                        <Bot className="w-5 h-5 text-white" />
                      </div>
                      <div className="bg-gray-100 rounded-2xl px-4 py-3">
                        <div className="flex space-x-2">
                          <motion.div
                            animate={{ y: [0, -5, 0] }}
                            transition={{ duration: 0.6, repeat: Infinity }}
                            className="w-2 h-2 bg-gray-400 rounded-full"
                          />
                          <motion.div
                            animate={{ y: [0, -5, 0] }}
                            transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                            className="w-2 h-2 bg-gray-400 rounded-full"
                          />
                          <motion.div
                            animate={{ y: [0, -5, 0] }}
                            transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
                            className="w-2 h-2 bg-gray-400 rounded-full"
                          />
                        </div>
                      </div>
                    </motion.div>
                  )}

                  <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <div className="border-t border-gray-200 p-4">
                  <div className="flex items-center space-x-3">
                    <button className="p-3 hover:bg-gray-100 rounded-full transition-colors">
                      <Mic className="w-5 h-5 text-gray-600" />
                    </button>
                    
                    <input
                      type="text"
                      value={inputText}
                      onChange={(e) => setInputText(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="Type your message..."
                      className="flex-1 px-4 py-3 bg-gray-100 rounded-full focus:outline-none focus:ring-2 focus:ring-primary"
                    />

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleSendMessage()}
                      disabled={!inputText.trim()}
                      className={`p-3 rounded-full transition-all ${
                        inputText.trim()
                          ? 'bg-button hover:bg-button-hover text-white'
                          : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      <Send className="w-5 h-5" />
                    </motion.button>
                  </div>

                  <p className="text-xs text-gray-500 text-center mt-2">
                    Press Enter to send • Shift + Enter for new line
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatbotPage;
