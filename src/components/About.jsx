import React from 'react'
import { motion } from 'framer-motion'
import { Users, Target, Award, Heart, Globe, Zap } from 'lucide-react'

const About = () => {
  const stats = [
    { number: "18M+", label: "Hearing Impaired Indians", icon: Users },
    { number: "99%", label: "Accuracy Rate", icon: Target },
    { number: "24/7", label: "Available Support", icon: Zap },
    { number: "15+", label: "Indian Languages", icon: Globe }
  ]

  const values = [
    {
      icon: Heart,
      title: "Empathy First",
      description: "Every feature is designed with deep understanding of the challenges faced by the hearing-impaired community.",
      color: "from-accent to-accent-light" // ACCENT GREEN for positive values
    },
    {
      icon: Award,
      title: "Excellence in Technology",
      description: "Cutting-edge AI and machine learning ensure the highest accuracy in sign language recognition.",
      color: "from-primary to-primary-light" // PRIMARY BLUE for technology/trust
    },
    {
      icon: Users,
      title: "Community Driven",
      description: "Built in collaboration with the deaf and hard-of-hearing community to ensure authentic solutions.",
      color: "from-secondary to-secondary-light" // SECONDARY ORANGE for community/inclusivity
    },
    {
      icon: Globe,
      title: "Inclusive by Design",
      description: "Supporting multiple Indian languages and regional sign language variants for true inclusivity.",
      color: "from-secondary to-secondary-dark" // SECONDARY ORANGE for inclusivity
    }
  ]

  const team = [
    {
      name: "Dr. Priya Sharma",
      role: "AI Research Lead",
      image: "👩‍💻",
      description: "PhD in Computer Vision, specialized in gesture recognition"
    },
    {
      name: "Rajesh Kumar",
      role: "ISL Expert",
      image: "🧑‍🏫",
      description: "Certified ISL interpreter with 15+ years experience"
    },
    {
      name: "Anita Verma",
      role: "UX Designer",
      image: "👩‍🎨",
      description: "Accessibility-focused design with deaf community input"
    },
    {
      name: "Dev Patel",
      role: "Backend Engineer",
      image: "👨‍💻",
      description: "Scalable systems for real-time processing"
    }
  ]

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-background to-white">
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
            About ISL Bridge
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            We're on a mission to break down communication barriers and create a more inclusive India 
            where everyone can communicate freely and confidently, regardless of their hearing ability.
          </p>
        </motion.div>

        {/* Mission Statement */}
        <motion.div 
          className="bg-primary rounded-3xl p-12 mb-20 text-white text-center"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl font-bold mb-6">Our Mission</h3>
          <p className="text-xl leading-relaxed max-w-4xl mx-auto">
            "To empower millions of hearing-impaired individuals across India by providing cutting-edge 
            technology that translates Indian Sign Language in real-time, fostering inclusive communication 
            in schools, workplaces, healthcare facilities, and public services."
          </p>
        </motion.div>

        {/* Statistics */}
        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="text-center bg-white rounded-2xl p-8 shadow-lg border border-gray-100"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <stat.icon className="w-8 h-8 text-white" />
              </div>
              <div className="text-3xl font-bold text-dark mb-2">{stat.number}</div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Values */}
        <motion.div 
          className="mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl font-bold text-center text-dark mb-12">Our Core Values</h3>
          <div className="grid md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100"
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${value.color} rounded-xl flex items-center justify-center mb-6`}>
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-xl font-bold text-dark mb-4">{value.title}</h4>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Team */}
        <motion.div 
          className="mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl font-bold text-center text-dark mb-12">Meet Our Team</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                className="text-center bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
              >
                <div className="text-6xl mb-4">{member.image}</div>
                <h4 className="text-lg font-bold text-dark mb-1">{member.name}</h4>
                <p className="text-primary font-medium mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm leading-relaxed">{member.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Technology Stack */}
        <motion.div 
          className="bg-gradient-to-r from-background to-white rounded-3xl p-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl font-bold text-center text-dark mb-8">Technology Behind ISL Bridge</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl mb-4">🤖</div>
              <h4 className="text-lg font-semibold text-dark mb-2">AI & Machine Learning</h4>
              <p className="text-gray-600">Advanced neural networks trained on thousands of ISL gestures</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">📱</div>
              <h4 className="text-lg font-semibold text-dark mb-2">Computer Vision</h4>
              <p className="text-gray-600">Real-time hand tracking and gesture recognition technology</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">☁️</div>
              <h4 className="text-lg font-semibold text-dark mb-2">Cloud Infrastructure</h4>
              <p className="text-gray-600">Scalable and secure cloud-based processing for instant results</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About