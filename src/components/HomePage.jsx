import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowRight, 
  Sparkles, 
  Users, 
  Zap, 
  Shield, 
  Globe, 
  Heart,
  Mic,
  Video,
  MessageCircle,
  TrendingUp,
  CheckCircle,
  Hand,
  Star,
  Award,
  Trophy
} from 'lucide-react';
import Navbar from './Navbar';

const HomePage = () => {
  const features = [
    {
      icon: Video,
      title: 'Real-Time Translation',
      description: 'Instantly translate ISL gestures into speech or text with AI-powered accuracy',
      color: 'from-purple-500 to-indigo-600'
    },
    {
      icon: Mic,
      title: 'Speech Output',
      description: 'Convert sign language to natural-sounding speech for seamless communication',
      color: 'from-green-500 to-emerald-600'
    },
    {
      icon: MessageCircle,
      title: 'Text Translation',
      description: 'Get accurate text output for documentation and written communication',
      color: 'from-blue-500 to-cyan-600'
    },
    {
      icon: Globe,
      title: 'Multi-Context Support',
      description: 'Perfect for schools, workplaces, hospitals, and public services',
      color: 'from-orange-500 to-red-600'
    }
  ];

  const stats = [
    { number: '7M+', label: 'Hearing Impaired in India', icon: Users },
    { number: '99%', label: 'Translation Accuracy', icon: CheckCircle },
    { number: '24/7', label: 'Available Support', icon: Shield },
    { number: '10+', label: 'Regional Variants', icon: Globe }
  ];

  const benefits = [
    {
      title: 'For Schools',
      description: 'Enable inclusive education with real-time ISL translation in classrooms',
      icon: '🎓',
      gradient: 'from-pink-500 to-rose-600'
    },
    {
      title: 'For Workplaces',
      description: 'Break communication barriers and foster diverse, inclusive teams',
      icon: '💼',
      gradient: 'from-violet-500 to-purple-600'
    },
    {
      title: 'For Healthcare',
      description: 'Ensure clear patient-doctor communication without interpreters',
      icon: '🏥',
      gradient: 'from-green-500 to-teal-600'
    },
    {
      title: 'For Public Services',
      description: 'Make government services accessible to all citizens',
      icon: '🏛️',
      gradient: 'from-blue-500 to-indigo-600'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center px-4 md:px-8 overflow-hidden bg-white pt-24">
        <div className="max-w-6xl mx-auto relative z-10 w-full">
          {/* Main Content - Centered */}
          <div className="text-center mb-16">
            {/* Main Heading with Interactive Typography */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-12 relative inline-block"
            >
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-heading font-black text-dark leading-tight relative">
                <span className="relative inline-block">
                  Communicate
                  {/* Decorative elements */}
                  <motion.div
                    animate={{ 
                      scale: [1, 1.2, 1],
                      rotate: [0, 5, 0]
                    }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -top-8 -left-8 w-16 h-16 bg-primary/20 rounded-lg"
                  />
                  <motion.div
                    animate={{ x: [-5, 5, -5] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-1/2 -right-12 w-12 h-12 border-4 border-button rounded-full"
                  />
                </span>
                <br />
                <span className="relative inline-block mt-2">
                  by{' '}
                  <span className="bg-gradient-to-r from-primary via-button to-primary-dark bg-clip-text text-transparent">
                    signing
                  </span>
                  {/* Animated dots */}
                  <motion.span
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="inline-block text-button"
                  >
                    .
                  </motion.span>
                  {/* Floating badges */}
                  <motion.div
                    animate={{ y: [-10, 0, -10] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -right-16 top-0 bg-primary text-white px-3 py-1 rounded-lg text-sm font-bold shadow-lg"
                  >
                    99%
                  </motion.div>
                  <motion.div
                    animate={{ rotate: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                    className="absolute -bottom-4 left-0 bg-white border-2 border-gray-200 text-primary px-2 py-1 rounded text-xs font-semibold shadow-md"
                  >
                    while learning
                  </motion.div>
                </span>
              </h1>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-xl md:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto font-medium leading-relaxed"
            >
              Empowering <span className="text-primary font-bold">7 million+</span> hearing-impaired individuals with real-time ISL translation.
              <br />
              <span className="text-dark font-semibold">Making India truly inclusive.</span>
            </motion.p>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              <Link to="/tutorial">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-button hover:bg-button-hover text-white font-bold text-lg px-12 py-5 rounded-full shadow-2xl shadow-button/40 transition-all"
                >
                  Get started
                </motion.button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="py-24 bg-[#0a1628] border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Join over 7 million users nationwide
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-12 items-center">
            {/* 5-star reviews */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-center"
            >
              <div className="flex justify-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-10 h-10 fill-button text-button" />
                ))}
              </div>
              <p className="text-gray-300 text-xl font-medium">
                Over 100,000 5-star app reviews
              </p>
            </motion.div>

            {/* Media mentions */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-center space-y-6"
            >
              <div className="text-gray-400 text-2xl font-serif italic">
                The Times of India
              </div>
              <div className="text-gray-400 text-2xl font-serif italic">
                The Hindu
              </div>
            </motion.div>

            {/* Awards */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex justify-center gap-8"
            >
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-3 rounded-full border-2 border-gray-600 flex items-center justify-center">
                  <Award className="w-10 h-10 text-gray-400" />
                </div>
                <p className="text-gray-300 text-sm font-medium">Editor's Choice</p>
              </div>
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-3 rounded-full border-2 border-gray-600 flex items-center justify-center">
                  <Trophy className="w-10 h-10 text-gray-400" />
                </div>
                <p className="text-gray-300 text-sm font-medium">Best App</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Interactive Learning Section */}
      <section className="min-h-screen flex items-center py-32 px-4 md:px-8 bg-gradient-to-br from-purple-50 to-white">
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left - Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-5xl md:text-6xl font-bold text-dark mb-6">
                  Gestures that <span className="text-primary">connect</span>
                </h2>
                <p className="text-xl text-gray-600 leading-relaxed mb-8">
                  Interactive lessons make even complex signs easy to grasp. 
                  Instant feedback accelerates your understanding.
                </p>
              </div>

              {/* CTA */}
              <Link to="/tutorial">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-primary hover:bg-primary-dark text-white font-bold text-lg px-10 py-4 rounded-full shadow-lg transition-all flex items-center space-x-2"
                >
                  <span>Start learning</span>
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </Link>
            </motion.div>

            {/* Right - Images Grid */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              {/* Main large image */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="relative rounded-2xl overflow-hidden shadow-2xl mb-4"
              >
                <img 
                  src="https://study.com/cimages/course-image/ftce-speech-language-impaired-k-12-042-study-guide-practice_925147_large.jpeg"
                  alt="ISL Sign Language Learning"
                  className="w-full h-[400px] object-cover"
                />
                
                {/* Animated overlay badge */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
                  className="absolute top-6 right-6 bg-button text-white px-6 py-3 rounded-full shadow-xl"
                >
                  <div className="flex items-center space-x-2">
                    <Hand className="w-5 h-5" />
                    <span className="font-bold">Learn ISL</span>
                  </div>
                </motion.div>
              </motion.div>

              {/* Two smaller images side by side */}
              <div className="grid grid-cols-2 gap-4">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  whileHover={{ scale: 1.05 }}
                  className="relative rounded-xl overflow-hidden shadow-lg"
                >
                  <img 
                    src="https://study.com/cimages/course-image/ftce-speech-language-impaired-k-12-042-study-guide-practice_925147_large.jpeg"
                    alt="Practice ISL"
                    className="w-full h-[180px] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
                    <span className="text-white font-bold text-sm">Practice Mode</span>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  whileHover={{ scale: 1.05 }}
                  className="relative rounded-xl overflow-hidden shadow-lg"
                >
                  <img 
                    src="https://study.com/cimages/course-image/ftce-speech-language-impaired-k-12-042-study-guide-practice_925147_large.jpeg"
                    alt="Master ISL"
                    className="w-full h-[180px] object-cover brightness-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent flex items-end p-4">
                    <span className="text-white font-bold text-sm">Interactive Quiz</span>
                  </div>
                </motion.div>
              </div>

              {/* Floating stats badge */}
              <motion.div
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -left-6 top-1/2 bg-white rounded-2xl shadow-2xl p-4 border-2 border-button"
              >
                <div className="text-center">
                  <div className="text-3xl font-bold text-button">50+</div>
                  <div className="text-xs text-gray-600 font-medium">Gestures</div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="min-h-screen flex items-center py-32 px-4 md:px-8 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left - Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-5xl md:text-6xl font-bold text-dark mb-6 leading-tight">
                Learn at your level
              </h2>
              <p className="text-xl text-gray-600 leading-relaxed">
                Designed for all ages and skill levels. Start from basics or jump to advanced ISL gestures.
              </p>
            </motion.div>

            {/* Right - Feature Cards */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="grid grid-cols-2 gap-4"
            >
              {/* Card 1 - Featured */}
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                className="col-span-2 lg:col-span-1 bg-white rounded-3xl p-8 shadow-lg border-2 border-primary relative overflow-hidden"
              >
                <div className="absolute top-4 left-4 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full">
                  FOR YOU
                </div>
                <div className="flex justify-center mb-4 mt-8">
                  <Video className="w-20 h-20 text-primary" />
                </div>
                <h3 className="text-center font-bold text-dark text-lg">
                  Real-time Translation
                </h3>
              </motion.div>

              {/* Card 2 */}
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white rounded-3xl p-8 shadow-lg border border-gray-200"
              >
                <div className="flex justify-center mb-4">
                  <Mic className="w-16 h-16 text-button" />
                </div>
                <h3 className="text-center font-bold text-dark text-lg">
                  Speech Output
                </h3>
              </motion.div>

              {/* Card 3 */}
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white rounded-3xl p-8 shadow-lg border border-gray-200"
              >
                <div className="flex justify-center mb-4">
                  <MessageCircle className="w-16 h-16 text-purple-500" />
                </div>
                <h3 className="text-center font-bold text-dark text-lg">
                  Interactive Chat
                </h3>
              </motion.div>

              {/* Card 4 */}
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white rounded-3xl p-8 shadow-lg border border-gray-200"
              >
                <div className="flex justify-center mb-4">
                  <Globe className="w-16 h-16 text-blue-500" />
                </div>
                <h3 className="text-center font-bold text-dark text-lg">
                  Multi-Context
                </h3>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="min-h-screen flex items-center py-32 px-4 md:px-8 bg-gradient-to-br from-pink-50 to-white">
        <div className="max-w-7xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl font-bold text-dark mb-6">
              Built for everyone
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Transforming communication across all sectors
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="group cursor-pointer"
              >
                <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-200 h-full flex flex-col items-center text-center">
                  <div className="text-5xl mb-4">{benefit.icon}</div>
                  <h3 className="text-lg font-bold text-dark mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="min-h-screen flex items-center py-32 px-4 md:px-8 bg-gradient-to-br from-indigo-50 to-white">
        <div className="max-w-7xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl font-bold text-dark mb-6">
              Making real impact
            </h2>
            <p className="text-xl text-gray-600">
              Numbers that speak louder than words
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="cursor-pointer"
                >
                  <div className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-200 text-center">
                    <Icon className="w-12 h-12 text-primary mx-auto mb-4" />
                    <div className="text-4xl font-bold text-dark mb-2">{stat.number}</div>
                    <div className="text-gray-600 text-sm font-medium">{stat.label}</div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="min-h-screen flex items-center py-32 px-0 bg-[#0a1628]">
        <div className="max-w-7xl mx-auto px-4 md:px-8 w-full">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="mb-8">
                <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto">
                  <Hand className="w-10 h-10 text-white" />
                </div>
              </div>
              <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
                Ready to get started?
              </h2>
              <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto leading-relaxed">
                Join thousands experiencing seamless ISL communication. Start your journey today.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/tutorial">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full sm:w-auto bg-button hover:bg-button-hover text-white font-bold text-lg px-12 py-5 rounded-full shadow-lg transition-all inline-flex items-center justify-center space-x-2"
                  >
                    <span>Get started</span>
                    <ArrowRight className="w-5 h-5" />
                  </motion.button>
                </Link>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full sm:w-auto bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-bold text-lg px-12 py-5 rounded-full shadow-lg border-2 border-white/30 transition-all inline-flex items-center justify-center space-x-2"
                >
                  <span>Download App</span>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-16 px-4 md:px-8 border-t border-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            {/* Brand */}
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-dark rounded-full flex items-center justify-center">
                  <span className="text-white font-heading font-bold text-sm">ISL</span>
                </div>
                <span className="font-heading font-bold text-xl">ISL Bridge</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Breaking barriers, building connections. Making India more inclusive, one gesture at a time.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-bold text-white mb-4">Quick Links</h3>
              <div className="space-y-2">
                <Link to="/tutorial" className="block text-gray-400 hover:text-white transition-colors text-sm">
                  Tutorial
                </Link>
                <Link to="/translator" className="block text-gray-400 hover:text-white transition-colors text-sm">
                  Translator
                </Link>
                <Link to="/chatbot" className="block text-gray-400 hover:text-white transition-colors text-sm">
                  Chatbot
                </Link>
                <Link to="/logs" className="block text-gray-400 hover:text-white transition-colors text-sm">
                  Logs
                </Link>
              </div>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-bold text-white mb-4">Get in Touch</h3>
              <p className="text-gray-400 text-sm mb-4">
                Have questions? We're here to help!
              </p>
              <Link to="/chatbot">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  className="bg-primary hover:bg-primary-dark text-white text-sm font-semibold px-6 py-2 rounded-full transition-colors"
                >
                  Contact Us
                </motion.button>
              </Link>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-gray-900 text-center">
            <p className="text-gray-500 text-sm">
              © 2025 ISL Bridge. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
