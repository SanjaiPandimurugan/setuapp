import React from 'react'
import { motion } from 'framer-motion'
import { Volume2, MessageSquare, Globe, Zap, Shield, Users, ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const Features = () => {
  const navigate = useNavigate()

  const features = [
    {
      icon: Volume2,
      title: "Real-time ISL Translation",
      description: "Convert Indian Sign Language gestures to speech or text instantly using advanced AI technology.",
      color: "from-primary to-primary-light", // PRIMARY BLUE - Core functionality/trust
      delay: 0.1
    },
    {
      icon: MessageSquare,
      title: "Smart Healthcare Chatbot",
      description: "Get instant help with healthcare queries and basic service information in multiple languages.",
      color: "from-accent to-accent-light", // ACCENT GREEN - Positive action/help
      delay: 0.2
    },
    {
      icon: Globe,
      title: "Multilingual Support",
      description: "Support for multiple Indian languages ensuring broader accessibility across different regions.",
      color: "from-secondary to-secondary-light", // SECONDARY ORANGE - Innovation/inclusivity
      delay: 0.3
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Process sign language gestures in real-time with minimal latency for seamless communication.",
      color: "from-accent to-accent-dark", // ACCENT GREEN - Performance/speed
      delay: 0.4
    },
    {
      icon: Shield,
      title: "Privacy Focused",
      description: "Your data is secure with end-to-end encryption and no storage of personal conversations.",
      color: "from-primary to-primary-dark", // PRIMARY BLUE - Trust/security
      delay: 0.5
    },
    {
      icon: Users,
      title: "Community Driven",
      description: "Built with input from the deaf and hard-of-hearing community to ensure authentic solutions.",
      color: "from-secondary to-secondary-dark", // SECONDARY ORANGE - Community/collaboration
      delay: 0.6
    }
  ]

  const useCases = [
    {
      title: "Educational Institutions",
      description: "Enable inclusive learning environments in schools and universities across India.",
      icon: "🎓"
    },
    {
      title: "Healthcare Services",
      description: "Improve patient-doctor communication in hospitals and clinics.",
      icon: "🏥"
    },
    {
      title: "Government Offices",
      description: "Make public services accessible to hearing-impaired citizens.",
      icon: "🏛️"
    },
    {
      title: "Workplace Integration",
      description: "Foster inclusive work environments and professional growth.",
      icon: "💼"
    }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-dark mb-6">
            Revolutionary Features for 
            {/* SECONDARY ORANGE for innovation messaging */}
            <span className="block text-secondary">
              Inclusive Communication
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our platform combines cutting-edge AI technology with deep understanding of 
            Indian Sign Language to create seamless communication experiences.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="relative group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: feature.delay }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
            >
              <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 h-full hover:shadow-2xl transition-all duration-300">
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-xl font-bold text-dark mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                
                <div className="mt-6 flex items-center text-primary font-medium group-hover:text-accent transition-colors duration-300 cursor-pointer">
                  Learn more
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Use Cases Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-3xl font-bold text-center text-dark mb-12">
            Transforming Communication Across Sectors
          </h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {useCases.map((useCase, index) => (
              <motion.div
                key={index}
                className="text-center p-6 rounded-xl bg-gradient-to-br from-background to-white border border-gray-100 hover:shadow-lg transition-all duration-300"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="text-4xl mb-4">{useCase.icon}</div>
                <h4 className="text-lg font-semibold text-dark mb-2">{useCase.title}</h4>
                <p className="text-gray-600 text-sm">{useCase.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div 
          className="text-center bg-primary rounded-2xl p-12 text-white"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl font-bold mb-4">Ready to Experience the Future?</h3>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of users already breaking communication barriers
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {/* ACCENT GREEN for positive action */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/translator')}
              className="bg-accent text-white px-8 py-3 rounded-full font-semibold hover:bg-accent-dark transition-all duration-200"
            >
              Try ISL Translator
            </motion.button>
            
            {/* SECONDARY ORANGE for secondary action */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/chatbot')}
              className="bg-secondary text-white px-8 py-3 rounded-full font-semibold hover:bg-secondary-dark transition-all duration-200"
            >
              Try Healthcare Chatbot
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Features