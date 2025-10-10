import React from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { 
  Volume2, MessageSquare, BookOpen, FileText, Brain, 
  Zap, Users, Shield, Globe, Award, ArrowRight, Play,
  Sparkles, TrendingUp, Heart
} from 'lucide-react'

const HomePage = () => {
  const navigate = useNavigate()

  const features = [
    {
      icon: Volume2,
      title: 'Real-Time ISL Translation',
      description: 'Experience instantaneous translation of Indian Sign Language gestures into speech and text. Our advanced AI model recognizes complex hand movements, facial expressions, and body language with 99% accuracy.',
      color: 'from-brand-purple to-purple-600',
      link: '/translator'
    },
    {
      icon: BookOpen,
      title: 'Interactive ISL Tutorial',
      description: 'Learn Indian Sign Language at your own pace with our comprehensive tutorial system. Master basic to advanced signs with animated demonstrations, practice sessions, and instant feedback.',
      color: 'from-brand-green to-emerald-600',
      link: '/tutorial'
    },
    {
      icon: MessageSquare,
      title: 'Smart AI Chatbot',
      description: 'Get instant assistance with our intelligent chatbot powered by advanced NLP. Ask questions about ISL, accessibility features, or get help navigating the platform - available 24/7.',
      color: 'from-blue-500 to-cyan-600',
      link: '/chatbot'
    },
    {
      icon: FileText,
      title: 'Conversation Logs',
      description: 'Track and review all your translated conversations organized by context - medical consultations, educational discussions, or personal interactions. Perfect for documentation and reference.',
      color: 'from-orange-500 to-red-600',
      link: '/logs'
    },
    {
      icon: Brain,
      title: 'LLM Discussion',
      description: 'Engage in deep, contextual conversations with our Large Language Model integration. Get detailed explanations, ask follow-up questions, and explore complex topics with AI assistance.',
      color: 'from-indigo-500 to-purple-600',
      link: '/llm-discussion'
    },
  ]

  const stats = [
    { label: '99.5% Accuracy', value: '99.5%', icon: Award },
    { label: 'Active Users', value: '50K+', icon: Users },
    { label: 'Translations', value: '1M+', icon: TrendingUp },
    { label: 'Languages', value: '15+', icon: Globe }
  ]

  const benefits = [
    {
      title: 'Lightning Fast',
      description: 'Real-time processing with minimal latency',
      icon: Zap
    },
    {
      title: 'Privacy First',
      description: 'End-to-end encryption with no data storage',
      icon: Shield
    },
    {
      title: 'Community Driven',
      description: 'Built with input from the deaf community',
      icon: Heart
    },
    {
      title: 'Always Learning',
      description: 'AI that improves with every interaction',
      icon: Sparkles
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="fixed w-full z-50 transition-all duration-300" style={{ backgroundColor: '#eeeeee' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <motion.div 
              className="flex items-center space-x-3 cursor-pointer"
              whileHover={{ scale: 1.05 }}
              onClick={() => navigate('/')}
            >
              <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#2ac955' }}>
                <Volume2 className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-display font-bold text-black">ISL Bridge</span>
            </motion.div>

            {/* Nav Links */}
            <div className="hidden md:flex items-center space-x-8">
              <button 
                onClick={() => navigate('/tutorial')}
                className="text-gray-700 hover:text-black transition-colors font-medium"
              >
                Tutorial
              </button>
              <button 
                onClick={() => navigate('/translator')}
                className="text-gray-700 hover:text-black transition-colors font-medium"
              >
                Translator
              </button>
              <button 
                onClick={() => navigate('/chatbot')}
                className="text-gray-700 hover:text-black transition-colors font-medium"
              >
                Chatbot
              </button>
              <button 
                onClick={() => navigate('/logs')}
                className="text-gray-700 hover:text-black transition-colors font-medium"
              >
                Logs
              </button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/translator')}
                className="px-6 py-2 rounded-full text-white font-semibold shadow-lg transition-all duration-200"
                style={{ backgroundColor: '#2ac955' }}
              >
                Get Started
              </motion.button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-7xl font-display font-bold text-black mb-6 leading-tight">
              Breaking Communication
              <span className="block bg-gradient-to-r from-brand-green to-emerald-600 bg-clip-text text-transparent">
                Barriers with AI
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto mb-12 leading-relaxed">
              Empowering 18 million+ hearing-impaired individuals across India with real-time Indian Sign Language translation powered by cutting-edge artificial intelligence.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/translator')}
                className="px-8 py-4 rounded-full text-white font-semibold text-lg shadow-xl flex items-center gap-2 transition-all duration-200"
                style={{ backgroundColor: '#2ac955' }}
              >
                <Play className="w-5 h-5" />
                Try ISL Translator
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/tutorial')}
                className="px-8 py-4 rounded-full text-black font-semibold text-lg border-2 border-black hover:bg-black hover:text-white flex items-center gap-2 transition-all duration-200"
              >
                Learn ISL
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + index * 0.1, duration: 0.6 }}
                  className="p-6 rounded-2xl border border-gray-200 hover:shadow-lg transition-shadow"
                  style={{ backgroundColor: '#fafafa' }}
                >
                  <stat.icon className="w-8 h-8 mx-auto mb-3" style={{ color: '#2ac955' }} />
                  <div className="text-3xl font-bold text-black mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: '#f8f8f8' }}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-black mb-6">
              Powerful Features for Everyone
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive tools designed to make communication accessible, seamless, and effective for all users.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className="group cursor-pointer"
                onClick={() => navigate(feature.link)}
              >
                <div 
                  className="h-full p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300"
                  style={{ backgroundColor: '#a168ff' }}
                >
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-2xl font-display font-bold text-white mb-4">{feature.title}</h3>
                  <p className="text-white/90 leading-relaxed mb-6">{feature.description}</p>
                  
                  <div className="flex items-center text-white font-semibold group-hover:gap-3 gap-2 transition-all">
                    Explore
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-black mb-6">
              Why Choose ISL Bridge?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Built with the latest technology and a deep commitment to accessibility.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className="text-center p-6 rounded-2xl border-2 border-gray-200 hover:border-brand-green hover:shadow-lg transition-all duration-300"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center" style={{ backgroundColor: '#2ac955' }}>
                  <benefit.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-black mb-2">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: '#2ac955' }}>
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
              Ready to Break Barriers?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Join thousands of users experiencing seamless communication today.
            </p>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/translator')}
              className="px-10 py-4 rounded-full bg-black text-white font-semibold text-lg shadow-xl hover:bg-gray-900 transition-all duration-200"
            >
              Start Translating Now
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-gray-200">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#2ac955' }}>
              <Volume2 className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-display font-bold text-black">ISL Bridge</span>
          </div>
          <p className="text-gray-600 mb-4">Breaking Communication Barriers with AI</p>
          <p className="text-sm text-gray-500">© 2024 ISL Bridge. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default HomePage
