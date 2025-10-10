import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Camera, Play, Square, Volume2, VolumeX, RotateCcw, CheckCircle } from 'lucide-react'
import Navbar from './Navbar'

const TranslatorPage = () => {
  const [cameraEnabled, setCameraEnabled] = useState(false)
  const [isRecording, setIsRecording] = useState(false)
  const [audioEnabled, setAudioEnabled] = useState(true)
  const [translatedText, setTranslatedText] = useState('')
  const [accuracy, setAccuracy] = useState(0)
  const videoRef = useRef(null)

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true })
      if (videoRef.current) {
        videoRef.current.srcObject = stream
      }
      setCameraEnabled(true)
    } catch (err) {
      console.error('Camera error:', err)
    }
  }

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      videoRef.current.srcObject.getTracks().forEach(track => track.stop())
    }
    setCameraEnabled(false)
  }

  const toggleRecording = () => {
    if (isRecording) {
      setIsRecording(false)
      // Simulate translation
      setTimeout(() => {
        setTranslatedText('Hello, how are you today?')
        setAccuracy(95)
      }, 500)
    } else {
      setIsRecording(true)
      setTranslatedText('')
      setAccuracy(0)
    }
  }

  const resetTranslation = () => {
    setTranslatedText('')
    setAccuracy(0)
    setIsRecording(false)
  }

  useEffect(() => {
    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        videoRef.current.srcObject.getTracks().forEach(track => track.stop())
      }
    }
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50">
      <Navbar />

      <div className="pt-32 pb-16 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-5xl font-bold text-gray-900 mb-4">ISL Translator</h1>
            <p className="text-xl text-gray-600">Real-time sign language translation</p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Left Side - Camera */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200"
              >
                {/* Camera Header */}
                <div className="bg-gradient-to-r from-[#a168ff] to-purple-600 px-6 py-4 flex justify-between items-center">
                  <div className="flex items-center space-x-3">
                    <Camera className="w-6 h-6 text-white" />
                    <h3 className="text-white font-bold text-lg">Live Camera Feed</h3>
                    {isRecording && (
                      <motion.span
                        animate={{ opacity: [1, 0.5, 1] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className="px-3 py-1 bg-red-500 rounded-full text-xs text-white font-bold flex items-center space-x-1"
                      >
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                        <span>RECORDING</span>
                      </motion.span>
                    )}
                  </div>
                </div>

                {/* Video Feed */}
                <div className="relative bg-gray-900 aspect-video">
                  <video
                    ref={videoRef}
                    autoPlay
                    muted
                    className="w-full h-full object-cover"
                  />
                  {!cameraEnabled && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <Camera className="w-20 h-20 text-gray-600 mx-auto mb-4" />
                        <p className="text-gray-400 text-lg font-medium">Camera is off</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Controls */}
                <div className="p-6 bg-gray-50">
                  <div className="flex flex-wrap justify-center gap-4">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={cameraEnabled ? stopCamera : startCamera}
                      className={`px-6 py-3 rounded-full font-bold flex items-center space-x-2 transition-all duration-300 ${
                        cameraEnabled
                          ? 'bg-red-500 text-white hover:bg-red-600'
                          : 'bg-[#2ac955] text-white hover:bg-green-600'
                      }`}
                    >
                      <Camera className="w-5 h-5" />
                      <span>{cameraEnabled ? 'Stop Camera' : 'Start Camera'}</span>
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={toggleRecording}
                      disabled={!cameraEnabled}
                      className={`px-6 py-3 rounded-full font-bold flex items-center space-x-2 transition-all duration-300 ${
                        !cameraEnabled
                          ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                          : isRecording
                          ? 'bg-red-500 text-white hover:bg-red-600'
                          : 'bg-[#a168ff] text-white hover:bg-purple-700'
                      }`}
                    >
                      {isRecording ? <Square className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                      <span>{isRecording ? 'Stop Translation' : 'Start Translation'}</span>
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setAudioEnabled(!audioEnabled)}
                      className={`px-6 py-3 rounded-full font-bold flex items-center space-x-2 transition-all duration-300 ${
                        audioEnabled
                          ? 'bg-[#2ac955] text-white'
                          : 'bg-gray-300 text-gray-700'
                      }`}
                    >
                      {audioEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
                      <span>{audioEnabled ? 'Audio On' : 'Audio Off'}</span>
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={resetTranslation}
                      className="px-6 py-3 rounded-full font-bold flex items-center space-x-2 bg-white border-2 border-gray-300 text-gray-700 hover:bg-gray-100 transition-all duration-300"
                    >
                      <RotateCcw className="w-5 h-5" />
                      <span>Reset</span>
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Right Side - Translation Results */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white rounded-3xl shadow-2xl border border-gray-200 h-full flex flex-col"
              >
                {/* Results Header */}
                <div className="bg-gradient-to-r from-[#a168ff] to-purple-600 px-6 py-4">
                  <h3 className="text-white font-bold text-lg">Translation Result</h3>
                </div>

                {/* Results Content */}
                <div className="flex-1 p-6 flex flex-col">
                  {translatedText ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="space-y-6"
                    >
                      {/* Translated Text */}
                      <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-2xl border-2 border-[#a168ff]/30">
                        <p className="text-gray-800 text-xl font-medium leading-relaxed">
                          {translatedText}
                        </p>
                      </div>

                      {/* Accuracy Section */}
                      <div className="bg-white border-2 border-gray-200 rounded-2xl p-6">
                        <div className="flex items-center justify-between mb-4">
                          <span className="text-gray-700 font-bold text-lg">Accuracy</span>
                          <div className="flex items-center space-x-2">
                            <CheckCircle className="w-5 h-5 text-[#2ac955]" />
                            <span className="text-[#2ac955] font-bold text-xl">{accuracy}%</span>
                          </div>
                        </div>

                        {/* Accuracy Bar */}
                        <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${accuracy}%` }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className={`h-full rounded-full ${
                              accuracy >= 90
                                ? 'bg-gradient-to-r from-[#2ac955] to-green-600'
                                : accuracy >= 70
                                ? 'bg-gradient-to-r from-yellow-400 to-orange-500'
                                : 'bg-gradient-to-r from-red-400 to-red-600'
                            }`}
                          />
                        </div>

                        {/* Accuracy Label */}
                        <div className="mt-3 text-center">
                          <span className={`text-sm font-bold ${
                            accuracy >= 90
                              ? 'text-[#2ac955]'
                              : accuracy >= 70
                              ? 'text-orange-500'
                              : 'text-red-500'
                          }`}>
                            {accuracy >= 90 ? 'Excellent' : accuracy >= 70 ? 'Good' : 'Fair'}
                          </span>
                        </div>
                      </div>

                      {/* Action Button */}
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="w-full bg-[#2ac955] text-white py-4 rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl transition-all duration-300"
                      >
                        Save to Logs
                      </motion.button>
                    </motion.div>
                  ) : (
                    <div className="flex-1 flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                          <CheckCircle className="w-10 h-10 text-gray-400" />
                        </div>
                        <h4 className="text-gray-700 font-bold text-lg mb-2">No Translation Yet</h4>
                        <p className="text-gray-500 text-sm">
                          Start signing to see results
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TranslatorPage
