import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Hand, CheckCircle } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Navbar from './Navbar'

const TutorialPage = () => {
  const [currentSign, setCurrentSign] = useState(0)
  const navigate = useNavigate()

  const signs = [
    {
      name: 'Hello',
      description: 'Raise your hand and wave with an open palm',
      tip: 'Keep your fingers together and make a smooth waving motion'
    },
    {
      name: 'Thank You',
      description: 'Touch your chin with fingertips and move hand forward',
      tip: 'Start from your lips and move outward in a graceful motion'
    },
    {
      name: 'Yes',
      description: 'Make a fist and nod it up and down',
      tip: 'Like nodding your head, but with your fist'
    },
    {
      name: 'No',
      description: 'Extend index and middle finger, tap them with thumb',
      tip: 'Similar to making a talking motion with your hand'
    },
    {
      name: 'Please',
      description: 'Place flat hand on chest and move in circular motion',
      tip: 'Make a gentle rubbing circle on your chest'
    },
    {
      name: 'Help',
      description: 'Place one fist on flat palm and lift together',
      tip: 'One hand helps lift the other hand upward'
    }
  ]

  const handleNext = () => {
    if (currentSign < signs.length - 1) {
      setCurrentSign(currentSign + 1)
    } else {
      navigate('/translator')
    }
  }

  const handlePrev = () => {
    if (currentSign > 0) {
      setCurrentSign(currentSign - 1)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50">
      <Navbar />

      <div className="pt-32 pb-16 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div className="inline-block p-3 bg-gradient-to-br from-[#a168ff] to-purple-600 rounded-2xl mb-4">
              <Hand className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-5xl font-bold text-gray-900 mb-4">Learn Basic ISL Signs</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Master these fundamental signs before starting your translation journey
            </p>
          </motion.div>

          {/* Progress Bar */}
          <div className="mb-12">
            <div className="flex justify-between items-center mb-3">
              <span className="text-sm font-semibold text-gray-700">
                Sign {currentSign + 1} of {signs.length}
              </span>
              <span className="text-sm font-semibold text-[#a168ff]">
                {Math.round(((currentSign + 1) / signs.length) * 100)}% Complete
              </span>
            </div>
            <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-[#a168ff] to-purple-600"
                initial={{ width: 0 }}
                animate={{ width: `${((currentSign + 1) / signs.length) * 100}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>

          {/* Main Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSign}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200"
            >
              <div className="grid md:grid-cols-2 gap-0">
                {/* GIF/Animation Side */}
                <div className="bg-gradient-to-br from-[#a168ff] to-purple-600 p-12 flex items-center justify-center relative">
                  <div className="absolute top-6 left-6 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                    <span className="text-white font-bold text-sm">Watch Carefully</span>
                  </div>
                  
                  {/* Placeholder for GIF - Replace with actual GIF */}
                  <motion.div
                    animate={{
                      scale: [1, 1.05, 1],
                      rotate: [0, 5, -5, 0]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      repeatType: "reverse"
                    }}
                    className="w-80 h-80 bg-white/10 backdrop-blur-lg rounded-3xl flex items-center justify-center border-4 border-white/30 shadow-2xl"
                  >
                    <div className="text-center">
                      <Hand className="w-32 h-32 text-white mx-auto mb-4" />
                      <p className="text-white text-2xl font-bold">{signs[currentSign].name}</p>
                      <p className="text-white/80 text-sm mt-2">Animation Playing...</p>
                    </div>
                  </motion.div>
                </div>

                {/* Details Side */}
                <div className="p-12 flex flex-col justify-center">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <div className="inline-block bg-gradient-to-r from-[#a168ff] to-purple-600 text-white px-4 py-2 rounded-full text-sm font-bold mb-6">
                      Sign #{currentSign + 1}
                    </div>

                    <h2 className="text-4xl font-bold text-gray-900 mb-6">
                      {signs[currentSign].name}
                    </h2>

                    <div className="space-y-6">
                      <div>
                        <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center">
                          <span className="w-8 h-8 bg-[#2ac955] rounded-full flex items-center justify-center text-white text-sm mr-3">1</span>
                          How to Sign
                        </h3>
                        <p className="text-gray-600 text-lg leading-relaxed pl-11">
                          {signs[currentSign].description}
                        </p>
                      </div>

                      <div>
                        <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center">
                          <span className="w-8 h-8 bg-[#a168ff] rounded-full flex items-center justify-center text-white text-sm mr-3">💡</span>
                          Pro Tip
                        </h3>
                        <p className="text-gray-600 text-lg leading-relaxed pl-11">
                          {signs[currentSign].tip}
                        </p>
                      </div>

                      <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-5 rounded-2xl border-2 border-green-200">
                        <div className="flex items-start space-x-3">
                          <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                          <p className="text-green-800 font-medium">
                            Practice this sign multiple times to build muscle memory. Speed and smoothness come with repetition!
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="flex justify-between items-center mt-12">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handlePrev}
              disabled={currentSign === 0}
              className={`flex items-center space-x-2 px-8 py-4 rounded-full font-bold text-lg shadow-lg transition-all duration-300 ${
                currentSign === 0
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-white text-[#a168ff] border-2 border-[#a168ff] hover:bg-[#a168ff] hover:text-white'
              }`}
            >
              <ChevronLeft className="w-5 h-5" />
              <span>Previous</span>
            </motion.button>

            <div className="flex space-x-2">
              {signs.map((_, index) => (
                <div
                  key={index}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentSign
                      ? 'bg-[#a168ff] w-8'
                      : index < currentSign
                      ? 'bg-[#2ac955]'
                      : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleNext}
              className="flex items-center space-x-2 px-8 py-4 rounded-full font-bold text-lg bg-[#2ac955] text-white shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <span>{currentSign === signs.length - 1 ? 'Start Translating' : 'Next Sign'}</span>
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TutorialPage
