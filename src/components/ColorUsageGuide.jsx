import React from 'react'
import { motion } from 'framer-motion'

const ColorUsageGuide = () => {
  const colorUsage = [
    {
      name: "Primary Blue",
      hex: "#3498db",
      psychology: "Trust & Accessibility",
      useCases: [
        "Navigation elements and core functionality",
        "Main feature headers and trust indicators", 
        "Technology and reliability messaging",
        "Data display and information sections",
        "Mission statements and company values"
      ],
      examples: [
        "Navbar logo and main navigation",
        "ISL Translator camera feed header",
        "Translation history section",
        "Mission statement background",
        "Statistics and data displays"
      ]
    },
    {
      name: "Secondary Orange", 
      hex: "#f1c40f",
      psychology: "Creativity & Inclusivity",
      useCases: [
        "Call-to-action buttons and engagement",
        "Innovation and creativity messaging",
        "Community and inclusivity features",
        "Settings and configuration options",
        "Secondary actions and exploration"
      ],
      examples: [
        "Get Started button in navigation",
        "ISL creative headline text",
        "Innovation statistics display",
        "Settings button in translator",
        "Learn More button on hero"
      ]
    },
    {
      name: "Accent Green",
      hex: "#2ecc71", 
      psychology: "Success & Energy",
      useCases: [
        "Positive actions and confirmations",
        "Success states and achievements",
        "Performance and speed indicators",
        "Audio/output controls",
        "Results and feedback sections"
      ],
      examples: [
        "24/7 availability statistic",
        "Translation results header",
        "Audio enabled controls",
        "Success confirmations",
        "Try ISL Translator CTA button"
      ]
    }
  ]

  return (
    <div className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl font-bold text-dark mb-6">Color Psychology & Usage</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Each color in our design system serves a specific psychological purpose and use case
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {colorUsage.map((color, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              {/* Color Header */}
              <div 
                className="h-24 flex items-center justify-center"
                style={{ backgroundColor: color.hex }}
              >
                <div className="text-center text-white">
                  <h3 className="text-2xl font-bold">{color.name}</h3>
                  <p className="text-lg opacity-90">{color.hex}</p>
                </div>
              </div>

              <div className="p-6">
                {/* Psychology */}
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-dark mb-2">Psychology</h4>
                  <p className="text-gray-600 font-medium">{color.psychology}</p>
                </div>

                {/* Use Cases */}
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-dark mb-3">Use Cases</h4>
                  <ul className="space-y-2">
                    {color.useCases.map((useCase, idx) => (
                      <li key={idx} className="text-sm text-gray-600 flex items-start">
                        <span className="text-primary mr-2">•</span>
                        {useCase}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Examples */}
                <div>
                  <h4 className="text-lg font-semibold text-dark mb-3">Implementation Examples</h4>
                  <ul className="space-y-2">
                    {color.examples.map((example, idx) => (
                      <li key={idx} className="text-sm text-gray-600 flex items-start">
                        <span className="text-accent mr-2">✓</span>
                        {example}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Color Combinations */}
        <motion.div 
          className="mt-16 bg-gray-50 rounded-2xl p-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <h3 className="text-2xl font-bold text-dark mb-6 text-center">Color Interaction Principles</h3>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full mx-auto mb-4"></div>
              <h4 className="font-semibold text-dark mb-2">Primary Dominance</h4>
              <p className="text-sm text-gray-600">Blue leads in navigation, core features, and trust-building elements</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-secondary rounded-full mx-auto mb-4"></div>
              <h4 className="font-semibold text-dark mb-2">Secondary Support</h4>
              <p className="text-sm text-gray-600">Orange highlights creativity, CTAs, and innovative features</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-accent rounded-full mx-auto mb-4"></div>
              <h4 className="font-semibold text-dark mb-2">Accent Actions</h4>
              <p className="text-sm text-gray-600">Green confirms success, positive actions, and performance</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default ColorUsageGuide