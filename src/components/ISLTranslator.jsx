import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Camera, 
  Mic, 
  MicOff, 
  Play, 
  Pause, 
  Square, 
  Upload, 
  Volume2, 
  FileText, 
  Settings,
  RotateCcw,
  Download,
  Share
} from 'lucide-react'

const ISLTranslator = () => {
  const [isRecording, setIsRecording] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [translatedText, setTranslatedText] = useState('')
  const [audioEnabled, setAudioEnabled] = useState(true)
  const [cameraEnabled, setCameraEnabled] = useState(false)
  const [mode, setMode] = useState('live') // 'live' or 'upload'
  const videoRef = useRef(null)
  const canvasRef = useRef(null)

  // Simulated translation results
  const sampleTranslations = [
    "Hello, how are you today?",
    "Thank you for your help.",
    "I need medical assistance.",
    "Where is the nearest hospital?",
    "Can you please repeat that?"
  ]

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { width: 640, height: 480 },
        audio: false 
      })
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        setCameraEnabled(true)
      }
    } catch (error) {
      console.error('Error accessing camera:', error)
      alert('Camera access denied. Please allow camera permissions.')
    }
  }

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = videoRef.current.srcObject.getTracks()
      tracks.forEach(track => track.stop())
      videoRef.current.srcObject = null
      setCameraEnabled(false)
    }
  }

  const simulateTranslation = () => {
    setIsProcessing(true)
    setTimeout(() => {
      const randomTranslation = sampleTranslations[Math.floor(Math.random() * sampleTranslations.length)]
      setTranslatedText(randomTranslation)
      setIsProcessing(false)
      
      // Speak the translation if audio is enabled
      if (audioEnabled && 'speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(randomTranslation)
        utterance.lang = 'en-IN'
        speechSynthesis.speak(utterance)
      }
    }, 2000)
  }

  const toggleRecording = () => {
    if (!isRecording) {
      setIsRecording(true)
      simulateTranslation()
    } else {
      setIsRecording(false)
      setIsProcessing(false)
    }
  }

  useEffect(() => {
    return () => {
      stopCamera()
    }
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-white to-background pt-20 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-dark mb-6">
            ISL to Speech Translator
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real-time Indian Sign Language translation powered by advanced AI. 
            Point your camera and start signing to see instant translations.
          </p>
        </motion.div>

        {/* Mode Selection */}
        <motion.div 
          className="flex justify-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="bg-white rounded-full p-1 shadow-lg border border-gray-200">
            <button
              onClick={() => setMode('live')}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-200 ${
                mode === 'live' 
                  ? 'bg-primary text-white shadow-md' 
                  : 'text-gray-600 hover:text-primary'
              }`}
            >
              <Camera className="w-4 h-4 inline mr-2" />
              Live Camera
            </button>
            <button
              onClick={() => setMode('upload')}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-200 ${
                mode === 'upload' 
                  ? 'bg-primary text-white shadow-md' 
                  : 'text-gray-600 hover:text-primary'
              }`}
            >
              <Upload className="w-4 h-4 inline mr-2" />
              Upload Video
            </button>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Video/Camera Section */}
          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            {/* Camera Feed */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              {/* PRIMARY BLUE for main functionality header */}
              <div className="bg-primary p-4">
                <h3 className="text-white font-semibold text-lg flex items-center">
                  <Camera className="w-5 h-5 mr-2" />
                  {mode === 'live' ? 'Live Camera Feed' : 'Video Upload'}
                </h3>
              </div>
              
              <div className="p-6">
                {mode === 'live' ? (
                  <div className="relative">
                    <video
                      ref={videoRef}
                      autoPlay
                      muted
                      className="w-full h-80 bg-gray-900 rounded-lg object-cover"
                    />
                    {!cameraEnabled && (
                      <div className="absolute inset-0 bg-gray-900 rounded-lg flex items-center justify-center">
                        <div className="text-center text-white">
                          <Camera className="w-16 h-16 mx-auto mb-4 opacity-50" />
                          <p className="text-lg mb-4">Camera not started</p>
                          <button
                            onClick={startCamera}
                            className="bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-full transition-all duration-200"
                          >
                            Start Camera
                          </button>
                        </div>
                      </div>
                    )}
                    
                    {isProcessing && (
                      <div className="absolute inset-0 bg-black/50 rounded-lg flex items-center justify-center">
                        <motion.div 
                          className="bg-white rounded-lg p-6 text-center"
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                        >
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                            className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-3"
                          />
                          <p className="text-gray-600">Processing signs...</p>
                        </motion.div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="border-2 border-dashed border-gray-300 rounded-lg h-80 flex items-center justify-center hover:border-primary transition-colors duration-200">
                    <div className="text-center">
                      <Upload className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                      <p className="text-lg text-gray-600 mb-2">Upload a video file</p>
                      <p className="text-sm text-gray-500 mb-4">Support for MP4, MOV, AVI formats</p>
                      <button className="bg-primary text-white px-6 py-3 rounded-full hover:bg-primary/90 transition-all duration-200">
                        Choose File
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Controls */}
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h3 className="font-semibold text-lg mb-4 text-dark">Controls</h3>
              
              <div className="flex flex-wrap gap-4">
                {mode === 'live' && (
                  <>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={toggleRecording}
                      className={`flex items-center space-x-2 px-6 py-3 rounded-full font-medium transition-all duration-200 ${
                        isRecording 
                          ? 'bg-red-500 text-white hover:bg-red-600' 
                          : 'bg-accent text-white hover:bg-accent/90'
                      }`}
                      disabled={!cameraEnabled}
                    >
                      {isRecording ? (
                        <>
                          <Square className="w-4 h-4" />
                          <span>Stop Translation</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-4 h-4" />
                          <span>Start Translation</span>
                        </>
                      )}
                    </motion.button>

                    <button
                      onClick={() => setCameraEnabled(!cameraEnabled)}
                      className={`flex items-center space-x-2 px-4 py-3 rounded-full font-medium transition-all duration-200 ${
                        cameraEnabled 
                          ? 'bg-gray-200 text-gray-700 hover:bg-gray-300' 
                          : 'bg-primary text-white hover:bg-primary-dark'
                      }`}
                    >
                      <Camera className="w-4 h-4" />
                      <span>{cameraEnabled ? 'Stop Camera' : 'Start Camera'}</span>
                    </button>
                  </>
                )}

                {/* ACCENT GREEN for positive actions (audio) */}
                <button
                  onClick={() => setAudioEnabled(!audioEnabled)}
                  className={`flex items-center space-x-2 px-4 py-3 rounded-full font-medium transition-all duration-200 ${
                    audioEnabled 
                      ? 'bg-accent text-white hover:bg-accent-dark' 
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {audioEnabled ? <Volume2 className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
                  <span>{audioEnabled ? 'Audio On' : 'Audio Off'}</span>
                </button>

                {/* SECONDARY ORANGE for settings/configuration */}
                <button className="flex items-center space-x-2 px-4 py-3 rounded-full font-medium bg-secondary text-white hover:bg-secondary-dark transition-all duration-200">
                  <Settings className="w-4 h-4" />
                  <span>Settings</span>
                </button>
              </div>
            </div>
          </motion.div>

          {/* Translation Results */}
          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {/* Current Translation */}
            <div className="bg-white rounded-2xl shadow-xl">
              {/* ACCENT GREEN for results/output */}
              <div className="bg-accent p-4">
                <h3 className="text-white font-semibold text-lg flex items-center">
                  <FileText className="w-5 h-5 mr-2" />
                  Translation Result
                </h3>
              </div>
              
              <div className="p-6">
                <AnimatePresence>
                  {translatedText ? (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="space-y-4"
                    >
                      <div className="bg-gradient-to-r from-background to-white p-6 rounded-xl border border-gray-100">
                        <p className="text-lg text-dark leading-relaxed">{translatedText}</p>
                      </div>
                      
                      <div className="flex gap-3">
                        <button className="flex items-center space-x-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-all duration-200">
                          <Volume2 className="w-4 h-4" />
                          <span>Speak</span>
                        </button>
                        
                        <button className="flex items-center space-x-2 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-all duration-200">
                          <Download className="w-4 h-4" />
                          <span>Download</span>
                        </button>
                        
                        <button className="flex items-center space-x-2 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-all duration-200">
                          <Share className="w-4 h-4" />
                          <span>Share</span>
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div 
                      className="text-center py-12"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >
                      <FileText className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                      <p className="text-gray-500 text-lg">
                        Start signing to see translation results here
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Translation History */}
            <div className="bg-white rounded-2xl shadow-xl">
              {/* PRIMARY BLUE for data/history */}
              <div className="bg-primary p-4">
                <h3 className="text-white font-semibold text-lg">Recent Translations</h3>
              </div>
              
              <div className="p-6">
                <div className="space-y-3">
                  {sampleTranslations.slice(0, 3).map((translation, index) => (
                    <motion.div
                      key={index}
                      className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200 cursor-pointer"
                      whileHover={{ scale: 1.02 }}
                    >
                      <p className="text-gray-700">{translation}</p>
                      <p className="text-xs text-gray-500 mt-1">2 minutes ago</p>
                    </motion.div>
                  ))}
                </div>
                
                <button className="w-full mt-4 py-3 text-primary hover:text-accent transition-colors duration-200 font-medium">
                  View All History
                </button>
              </div>
            </div>

            {/* Tips */}
            <div className="bg-gradient-to-r from-accent/10 to-secondary/10 rounded-2xl p-6 border border-accent/20">
              <h4 className="font-semibold text-dark mb-3">💡 Tips for Better Recognition</h4>
              <ul className="space-y-2 text-gray-600">
                <li>• Ensure good lighting and clear view of hands</li>
                <li>• Sign at a moderate pace for better accuracy</li>
                <li>• Keep hands within the camera frame</li>
                <li>• Use standard ISL gestures for best results</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default ISLTranslator