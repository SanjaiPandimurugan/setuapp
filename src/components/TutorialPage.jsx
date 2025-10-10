import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Volume2, ArrowRight, ArrowLeft, Check, X } from 'lucide-react'

const TutorialPage = () => {
  const navigate = useNavigate()
  const [currentSign, setCurrentSign] = useState(0)
  const [completedSigns, setCompletedSigns] = useState(new Set())

  const signs = [
    {
      name: 'Hello',
      gif: '/gifs/hello.gif',
      description: 'Wave your hand with an open palm back and forth',
      tips: 'Keep your fingers together and smile while waving'
    },
    {
      name: 'Thank You',
      gif: '/gifs/thank-you.gif',
      description: 'Touch your chin with fingertips then move hand forward',
      tips: 'Use a gentle motion and maintain eye contact'
    },
    {
      name: 'Yes',
      gif: '/gifs/yes.gif',
      description: 'Make a fist and nod it up and down like nodding your head',
      tips: 'The movement should be clear and definitive'
    },
    {
      name: 'No',
      gif: '/gifs/no.gif',
      description: 'Extend index and middle fingers, then close them against thumb',
      tips: 'Movement mimics mouth saying "no"'
    },
    {
      name: 'Please',
      gif: '/gifs/please.gif',
      description: 'Place hand flat on chest and move in circular motion',
      tips: 'Use clockwise motion and show sincerity in expression'
    },
    {
      name: 'Help',
      gif: '/gifs/help.gif',
      description: 'Place one fist on top of other palm and raise both hands',
      tips: 'Show urgency if needed through facial expression'
    }
  ]

  const progressPercent = ((currentSign + 1) / signs.length) * 100

  const handleNext = () => {
    setCompletedSigns(new Set([...completedSigns, currentSign]))
    if (currentSign < signs.length - 1) {
      setCurrentSign(currentSign + 1)
    } else {
      // Tutorial complete, navigate to translator
      navigate('/translator')
    }
  }

  const handlePrevious = () => {
    if (currentSign > 0) {
      setCurrentSign(currentSign - 1)
    }
  }

  const handleSkip = () => {
    navigate('/translator')
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="fixed w-full z-50" style={{ backgroundColor: '#eeeeee' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#2ac955' }}>
                <Volume2 className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-display font-bold text-black">ISL Bridge</span>
            </div>

            <div className="flex items-center space-x-4">
              <button
                onClick={handleSkip}
                className="text-gray-600 hover:text-black font-medium transition-colors"
              >
                Skip Tutorial
              </button>
              <button
                onClick={() => navigate('/home')}
                className="text-gray-600 hover:text-black font-medium transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="pt-20 pb-8 px-4 min-h-screen flex flex-col">
        <div className="max-w-5xl mx-auto w-full flex-1 flex flex-col">
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-semibold text-gray-600">
                Sign {currentSign + 1} of {signs.length}
              </span>
              <span className="text-sm font-semibold" style={{ color: '#2ac955' }}>
                {Math.round(progressPercent)}% Complete
              </span>
            </div>
            <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ backgroundColor: '#2ac955' }}
                initial={{ width: 0 }}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>

          {/* Sign Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSign}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
              className="flex-1 flex flex-col"
            >
              <div className="rounded-3xl shadow-2xl overflow-hidden flex-1 flex flex-col" style={{ backgroundColor: '#a168ff' }}>
                {/* Sign GIF/Image Placeholder */}
                <div className="flex-1 bg-white/10 backdrop-blur-sm flex items-center justify-center p-12">
                  <div className="w-full max-w-md aspect-square bg-white/20 rounded-2xl flex items-center justify-center border-4 border-white/30">
                    <div className="text-center">
                      <div className="text-9xl mb-4">✋</div>
                      <p className="text-white text-xl font-semibold">
                        {signs[currentSign].name}
                      </p>
                      <p className="text-white/80 text-sm mt-2">
                        (GIF animation would appear here)
                      </p>
                    </div>
                  </div>
                </div>

                {/* Sign Details */}
                <div className="p-8 bg-white">
                  <h2 className="text-4xl font-display font-bold text-black mb-4">
                    {signs[currentSign].name}
                  </h2>
                  
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-700 mb-2">
                        How to sign:
                      </h3>
                      <p className="text-gray-600 text-lg leading-relaxed">
                        {signs[currentSign].description}
                      </p>
                    </div>

                    <div className="p-4 rounded-xl" style={{ backgroundColor: '#f0f9ff' }}>
                      <h3 className="text-sm font-semibold mb-2" style={{ color: '#2ac955' }}>
                        💡 Pro Tip:
                      </h3>
                      <p className="text-gray-700">
                        {signs[currentSign].tips}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="flex justify-between items-center mt-8">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handlePrevious}
              disabled={currentSign === 0}
              className={`px-6 py-3 rounded-full font-semibold flex items-center gap-2 transition-all ${
                currentSign === 0
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  : 'bg-black text-white hover:bg-gray-800'
              }`}
            >
              <ArrowLeft className="w-5 h-5" />
              Previous
            </motion.button>

            <div className="flex gap-2">
              {signs.map((_, index) => (
                <div
                  key={index}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentSign
                      ? 'w-8'
                      : ''
                  }`}
                  style={{
                    backgroundColor: completedSigns.has(index)
                      ? '#2ac955'
                      : index === currentSign
                      ? '#2ac955'
                      : '#e5e5e5'
                  }}
                />
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleNext}
              className="px-6 py-3 rounded-full text-white font-semibold flex items-center gap-2 transition-all"
              style={{ backgroundColor: '#2ac955' }}
            >
              {currentSign === signs.length - 1 ? (
                <>
                  Complete
                  <Check className="w-5 h-5" />
                </>
              ) : (
                <>
                  Next
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TutorialPage
