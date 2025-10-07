import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Volume2, 
  Camera, 
  Hand, 
  Monitor, 
  ArrowRight, 
  ArrowLeft,
  Play,
  CheckCircle,
  Lightbulb,
  Zap
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const InstructionsPage = () => {
  const [currentStep, setCurrentStep] = useState(0)
  const navigate = useNavigate()

  const instructions = [
    {
      id: 1,
      icon: Camera,
      title: "Camera Setup",
      description: "Position yourself in front of your camera with good lighting",
      details: [
        "Ensure your camera is at eye level",
        "Make sure you have adequate lighting from the front",
        "Position yourself 2-3 feet away from the camera",
        "Keep the background simple and uncluttered"
      ],
      illustration: "📹",
      tip: "Good lighting is key for accurate sign recognition!"
    },
    {
      id: 2,
      icon: Hand,
      title: "Hand Positioning",
      description: "Keep your hands visible and within the camera frame",
      details: [
        "Both hands should be clearly visible",
        "Sign within the camera's field of view",
        "Avoid wearing dark clothes against dark backgrounds",
        "Keep jewelry and accessories minimal"
      ],
      illustration: "🤲",
      tip: "Contrast helps our AI better detect your hand movements."
    },
    {
      id: 3,
      icon: Monitor,
      title: "Sign Language Guidelines",
      description: "Follow standard ISL (Indian Sign Language) gestures",
      details: [
        "Use clear, deliberate movements",
        "Sign at a moderate, consistent pace",
        "Pause briefly between different signs",
        "Maintain natural facial expressions"
      ],
      illustration: "🤟",
      tip: "Take your time - accuracy improves with deliberate signing."
    },
    {
      id: 4,
      icon: Volume2,
      title: "Audio Output",
      description: "Listen to the translated speech or read the text",
      details: [
        "Enable audio for speech output",
        "Adjust volume to comfortable level",
        "Text translation appears in real-time",
        "Save or share your translations"
      ],
      illustration: "🔊",
      tip: "You can switch between audio and text modes anytime."
    }
  ]

  const nextStep = () => {
    if (currentStep < instructions.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      navigate('/translator')
    }
  }

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const goToTranslator = () => {
    navigate('/translator')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-accent to-accent-dark p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div 
          className="text-center text-white mb-12 pt-8"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center justify-center mb-6">
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mr-4">
              <Volume2 className="w-10 h-10 text-accent" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">ISL Bridge</h1>
              <p className="text-white/80">Quick Setup Guide</p>
            </div>
          </div>
          
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Get Ready to Translate
          </h2>
          <p className="text-xl text-white/90">
            Follow these simple steps for the best translation experience
          </p>
        </motion.div>

        {/* Progress Indicator */}
        <motion.div 
          className="flex justify-center mb-12"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="flex items-center space-x-4">
            {instructions.map((_, index) => (
              <div key={index} className="flex items-center">
                <div 
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all duration-300 ${
                    index <= currentStep 
                      ? 'bg-white text-accent' 
                      : 'bg-white/20 text-white/60'
                  }`}
                >
                  {index < currentStep ? (
                    <CheckCircle className="w-6 h-6" />
                  ) : (
                    index + 1
                  )}
                </div>
                {index < instructions.length - 1 && (
                  <div 
                    className={`w-12 h-1 mx-2 transition-all duration-300 ${
                      index < currentStep ? 'bg-white' : 'bg-white/20'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Instruction Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 mb-8"
          >
            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-accent rounded-2xl flex items-center justify-center mx-auto mb-6">
                {React.createElement(instructions[currentStep].icon, { className: "w-12 h-12 text-white" })}
              </div>
              
              <div className="text-6xl mb-4">{instructions[currentStep].illustration}</div>
              
              <h3 className="text-2xl md:text-3xl font-bold text-dark mb-4">
                {instructions[currentStep].title}
              </h3>
              
              <p className="text-lg text-gray-600 mb-8">
                {instructions[currentStep].description}
              </p>
            </div>

            {/* Details */}
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div>
                <h4 className="text-lg font-semibold text-dark mb-4">Steps to Follow:</h4>
                <ul className="space-y-3">
                  {instructions[currentStep].details.map((detail, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start space-x-3"
                    >
                      <div className="w-6 h-6 bg-accent rounded-full flex items-center justify-center mt-0.5">
                        <span className="text-white text-sm font-semibold">{index + 1}</span>
                      </div>
                      <span className="text-gray-700">{detail}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
              
              <div className="bg-gradient-to-br from-accent/10 to-accent/5 rounded-2xl p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <Lightbulb className="w-6 h-6 text-accent" />
                  <h4 className="text-lg font-semibold text-dark">Pro Tip</h4>
                </div>
                <p className="text-gray-700 leading-relaxed">
                  {instructions[currentStep].tip}
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <motion.div 
          className="flex justify-between items-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <button
            onClick={prevStep}
            disabled={currentStep === 0}
            className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-semibold transition-all duration-200 ${
              currentStep === 0
                ? 'bg-white/20 text-white/50 cursor-not-allowed'
                : 'bg-white text-accent hover:bg-white/90'
            }`}
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Previous</span>
          </button>

          <div className="flex space-x-4">
            <button
              onClick={goToTranslator}
              className="px-6 py-3 border-2 border-white text-white rounded-xl font-semibold hover:bg-white hover:text-accent transition-all duration-200"
            >
              Skip Tutorial
            </button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={nextStep}
              className="flex items-center space-x-2 px-6 py-3 bg-white text-accent rounded-xl font-semibold hover:bg-white/90 transition-all duration-200"
            >
              <span>
                {currentStep === instructions.length - 1 ? 'Start Translating' : 'Next'}
              </span>
              {currentStep === instructions.length - 1 ? (
                <Play className="w-5 h-5" />
              ) : (
                <ArrowRight className="w-5 h-5" />
              )}
            </motion.button>
          </div>
        </motion.div>

        {/* Quick Start Button */}
        {currentStep === instructions.length - 1 && (
          <motion.div 
            className="text-center mt-8"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={goToTranslator}
              className="bg-white text-accent px-8 py-4 rounded-full text-lg font-bold hover:bg-white/90 transition-all duration-200 flex items-center space-x-3 mx-auto shadow-lg"
            >
              <Zap className="w-6 h-6" />
              <span>Quick Start - Begin Translation</span>
            </motion.button>
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default InstructionsPage