import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { 
  Volume2, Video, VideoOff, Play, Square, RotateCw, 
  BookOpen, X, Mic, MicOff 
} from 'lucide-react'

const TranslatorPage = () => {
  const navigate = useNavigate()
  const [isRecording, setIsRecording] = useState(false)
  const [isCameraOn, setIsCameraOn] = useState(false)
  const [isAudioOn, setIsAudioOn] = useState(true)
  const [translation, setTranslation] = useState('')
  const [accuracy, setAccuracy] = useState(0)

  const handleToggleCamera = () => {
    setIsCameraOn(!isCameraOn)
    if (!isCameraOn) {
      // Simulate starting camera
      setTranslation('Camera activated. Ready to translate.')
      setAccuracy(0)
    } else {
      setIsRecording(false)
      setTranslation('')
      setAccuracy(0)
    }
  }

  const handleToggleRecording = () => {
    if (!isCameraOn) {
      setTranslation('Please turn on the camera first.')
      return
    }
    
    setIsRecording(!isRecording)
    if (!isRecording) {
      // Simulate translation
      setTimeout(() => {
        setTranslation('Hello! How are you today?')
        setAccuracy(95)
      }, 1500)
    }
  }

  const handleReset = () => {
    setTranslation('')
    setAccuracy(0)
  }

  const getAccuracyColor = () => {
    if (accuracy >= 90) return '#2ac955' // Excellent - Green
    if (accuracy >= 70) return '#f59e0b' // Good - Yellow
    return '#ef4444' // Fair - Red
  }

  const getAccuracyLabel = () => {
    if (accuracy >= 90) return 'Excellent'
    if (accuracy >= 70) return 'Good'
    return 'Fair'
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
                onClick={() => navigate('/tutorial')}
                className="hidden md:flex items-center gap-2 text-gray-600 hover:text-black font-medium transition-colors"
              >
                <BookOpen className="w-5 h-5" />
                Guide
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
      <div className="pt-20 px-4 pb-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-6 h-[calc(100vh-7rem)]">
            
            {/* Left Side - Translation Details */}
            <div className="flex flex-col space-y-6">
              {/* Translation Output Card */}
              <div className="flex-1 rounded-3xl shadow-xl overflow-hidden flex flex-col" style={{ backgroundColor: '#a168ff' }}>
                <div className="px-6 py-4 border-b border-white/20">
                  <h2 className="text-2xl font-display font-bold text-white">Translation</h2>
                </div>
                
                <div className="flex-1 p-6 flex flex-col">
                  {translation ? (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex-1 flex flex-col"
                    >
                      <div className="flex-1 p-6 rounded-2xl bg-white/10 backdrop-blur-sm mb-4">
                        <p className="text-3xl font-display font-semibold text-white leading-relaxed">
                          {translation}
                        </p>
                      </div>

                      {/* Accuracy Bar */}
                      {accuracy > 0 && (
                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-white font-semibold">Accuracy</span>
                            <span className="text-white font-bold text-xl">{accuracy}%</span>
                          </div>
                          <div className="h-3 bg-white/20 rounded-full overflow-hidden">
                            <motion.div
                              className="h-full rounded-full"
                              style={{ backgroundColor: getAccuracyColor() }}
                              initial={{ width: 0 }}
                              animate={{ width: `${accuracy}%` }}
                              transition={{ duration: 0.8, ease: 'easeOut' }}
                            />
                          </div>
                          <p className="text-sm text-white/80">
                            Status: <span className="font-semibold">{getAccuracyLabel()}</span>
                          </p>
                        </div>
                      )}
                    </motion.div>
                  ) : (
                    <div className="flex-1 flex items-center justify-center text-center">
                      <div>
                        <Volume2 className="w-20 h-20 text-white/30 mx-auto mb-4" />
                        <p className="text-white/60 text-lg">
                          {isCameraOn 
                            ? 'Start recording to see translations' 
                            : 'Turn on camera to begin'}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
                {translation && (
                  <div className="px-6 py-4 border-t border-white/20 flex gap-3">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        if (window.speechSynthesis) {
                          const utterance = new SpeechSynthesisUtterance(translation)
                          window.speechSynthesis.speak(utterance)
                        }
                      }}
                      className="flex-1 py-3 rounded-xl text-white font-semibold"
                      style={{ backgroundColor: '#2ac955' }}
                    >
                      <div className="flex items-center justify-center gap-2">
                        {isAudioOn ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
                        Speak
                      </div>
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleReset}
                      className="flex-1 py-3 rounded-xl border-2 border-white text-white font-semibold hover:bg-white/10 transition-all"
                    >
                      <div className="flex items-center justify-center gap-2">
                        <RotateCw className="w-5 h-5" />
                        Reset
                      </div>
                    </motion.button>
                  </div>
                )}
              </div>
            </div>

            {/* Right Side - Camera Feed */}
            <div className="flex flex-col space-y-6">
              {/* Camera Card */}
              <div className="flex-1 rounded-3xl shadow-xl overflow-hidden flex flex-col" style={{ backgroundColor: '#a168ff' }}>
                <div className="px-6 py-4 border-b border-white/20 flex justify-between items-center">
                  <h2 className="text-2xl font-display font-bold text-white">Camera</h2>
                  {isCameraOn && (
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse" />
                      <span className="text-white font-semibold">LIVE</span>
                    </div>
                  )}
                </div>
                
                <div className="flex-1 p-6 flex items-center justify-center">
                  {isCameraOn ? (
                    <div className="w-full h-full bg-black/30 rounded-2xl flex items-center justify-center border-4 border-white/20">
                      <div className="text-center">
                        <Video className="w-32 h-32 text-white/40 mx-auto mb-4" />
                        <p className="text-white/60 text-lg">Camera Feed Active</p>
                        <p className="text-white/40 text-sm mt-2">Position your hands in frame</p>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center">
                      <VideoOff className="w-32 h-32 text-white/30 mx-auto mb-4" />
                      <p className="text-white/60 text-xl mb-2">Camera Off</p>
                      <p className="text-white/40">Click the camera button to start</p>
                    </div>
                  )}
                </div>

                {/* Camera Controls */}
                <div className="px-6 py-6 border-t border-white/20">
                  <div className="grid grid-cols-3 gap-3">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleToggleCamera}
                      className={`py-4 rounded-xl font-semibold transition-all ${
                        isCameraOn
                          ? 'bg-red-500 text-white'
                          : 'text-white border-2 border-white hover:bg-white/10'
                      }`}
                    >
                      <div className="flex flex-col items-center gap-1">
                        {isCameraOn ? <VideoOff className="w-6 h-6" /> : <Video className="w-6 h-6" />}
                        <span className="text-xs">{isCameraOn ? 'Stop' : 'Start'}</span>
                      </div>
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleToggleRecording}
                      disabled={!isCameraOn}
                      className={`py-4 rounded-xl font-semibold transition-all ${
                        !isCameraOn
                          ? 'bg-gray-400 text-gray-200 cursor-not-allowed'
                          : isRecording
                          ? 'bg-red-500 text-white'
                          : 'text-white'
                      }`}
                      style={!isCameraOn ? {} : isRecording ? {} : { backgroundColor: '#2ac955' }}
                    >
                      <div className="flex flex-col items-center gap-1">
                        {isRecording ? <Square className="w-6 h-6" /> : <Play className="w-6 h-6" />}
                        <span className="text-xs">{isRecording ? 'Stop' : 'Record'}</span>
                      </div>
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setIsAudioOn(!isAudioOn)}
                      className="py-4 rounded-xl border-2 border-white text-white font-semibold hover:bg-white/10 transition-all"
                    >
                      <div className="flex flex-col items-center gap-1">
                        {isAudioOn ? <Mic className="w-6 h-6" /> : <MicOff className="w-6 h-6" />}
                        <span className="text-xs">Audio</span>
                      </div>
                    </motion.button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TranslatorPage
