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
    <div className="h-screen flex flex-col bg-gradient-to-br from-slate-50 via-white to-emerald-50 overflow-hidden">
      {/* Navbar */}
      <div className="bg-white shadow-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center shadow-md">
                <Volume2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">ISL Bridge</h1>
                <p className="text-xs text-slate-600">Quick Setup Guide</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <button
                onClick={goToTranslator}
                className="text-sm text-slate-600 hover:text-emerald-600 transition-colors duration-200 font-medium"
              >
                Skip Tutorial
              </button>
              
              <button
                onClick={() => navigate('/')}
                className="flex items-center space-x-2 text-sm text-slate-600 hover:text-red-500 transition-colors duration-200 font-medium"
              >
                <span>Exit</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex items-center p-4 overflow-hidden">
        <div className="max-w-5xl mx-auto w-full">
          {/* Header */}
          <motion.div 
            className="text-center mb-4"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-lg font-bold text-slate-800 mb-1">
              Get Ready to Translate
            </h2>
            <p className="text-xs text-slate-600">
              Follow these simple steps for the best translation experience
            </p>
          </motion.div>

          {/* Progress Indicator */}
          <motion.div 
            className="flex justify-center mb-4"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg border border-emerald-100">
              {instructions.map((_, index) => (
                <div key={index} className="flex items-center">
                  <div 
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold transition-all duration-300 shadow-md ${
                      index <= currentStep 
                        ? 'bg-gradient-to-br from-emerald-500 to-teal-600 text-white' 
                        : 'bg-slate-200 text-slate-400'
                    }`}
                  >
                    {index < currentStep ? (
                      <CheckCircle className="w-4 h-4" />
                    ) : (
                      index + 1
                    )}
                  </div>
                  {index < instructions.length - 1 && (
                    <div 
                      className={`w-6 h-1 mx-1 rounded-full transition-all duration-300 ${
                        index < currentStep ? 'bg-gradient-to-r from-emerald-500 to-teal-600' : 'bg-slate-200'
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
              className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl border border-slate-100 p-5 mb-3"
            >
              <div className="text-center mb-3">
                <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center mx-auto mb-2 shadow-lg">
                  {React.createElement(instructions[currentStep].icon, { className: "w-8 h-8 text-white" })}
                </div>
                
                <div className="text-3xl mb-2">{instructions[currentStep].illustration}</div>
                
                <h3 className="text-lg font-bold bg-gradient-to-r from-slate-800 to-slate-700 bg-clip-text text-transparent mb-1">
                  {instructions[currentStep].title}
                </h3>
                
                <p className="text-xs text-slate-600 mb-3 font-medium">
                  {instructions[currentStep].description}
                </p>
              </div>

              {/* Details - Centered */}
              <div className="max-w-xl mx-auto">
                <div className="flex items-center justify-center mb-2">
                  <div className="h-px bg-gradient-to-r from-transparent via-emerald-500 to-transparent w-16 mr-2"></div>
                  <h4 className="text-sm font-bold text-slate-800">Steps to Follow</h4>
                  <div className="h-px bg-gradient-to-r from-transparent via-emerald-500 to-transparent w-16 ml-2"></div>
                </div>
                <ul className="space-y-1.5">
                  {instructions[currentStep].details.map((detail, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start space-x-2 bg-gradient-to-r from-emerald-50/50 to-transparent p-1.5 rounded-lg hover:from-emerald-50 transition-all duration-200"
                    >
                      <div className="w-4 h-4 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0 shadow-md">
                        <span className="text-white text-[10px] font-bold">{index + 1}</span>
                      </div>
                      <span className="text-xs text-slate-700 font-medium">{detail}</span>
                    </motion.li>
                  ))}
                </ul>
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
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 shadow-md ${
                currentStep === 0
                  ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
              }`}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={nextStep}
              className="flex items-center space-x-2 px-6 py-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-lg text-sm font-semibold hover:from-emerald-600 hover:to-teal-700 transition-all duration-200 shadow-lg"
            >
              <span>
                {currentStep === instructions.length - 1 ? 'Start Translating' : 'Next'}
              </span>
              {currentStep === instructions.length - 1 ? (
                <Play className="w-4 h-4" />
              ) : (
                <ArrowRight className="w-4 h-4" />
              )}
            </motion.button>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default InstructionsPage