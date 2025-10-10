import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Camera, 
  Square, 
  Play, 
  Volume2, 
  VolumeX, 
  Settings, 
  RotateCcw,
  Download,
  Share,
  Mic,
  FileText,
  AlertCircle,
  CheckCircle,
  Loader,
  Home,
  LogOut
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const VideoTranslator = () => {
  const [isRecording, setIsRecording] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [translatedText, setTranslatedText] = useState('')
  const [audioEnabled, setAudioEnabled] = useState(true)
  const [cameraEnabled, setCameraEnabled] = useState(false)
  const [confidence, setConfidence] = useState(0)
  const [detectedSign, setDetectedSign] = useState('')
  const [isConnecting, setIsConnecting] = useState(false)
  const videoRef = useRef(null)
  const navigate = useNavigate()

  // Sample ISL translations for demo
  const sampleTranslations = [
    { text: "Hello, how are you today?", confidence: 98 },
    { text: "Thank you for your help.", confidence: 96 },
    { text: "I need medical assistance.", confidence: 94 },
    { text: "Where is the nearest hospital?", confidence: 97 },
    { text: "Can you please repeat that?", confidence: 95 },
    { text: "Good morning, nice to meet you.", confidence: 99 },
    { text: "I am learning sign language.", confidence: 93 },
    { text: "Please help me understand.", confidence: 91 }
  ]

  const [translationHistory, setTranslationHistory] = useState([])

  const startCamera = async () => {
    setIsConnecting(true)
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          width: { ideal: 1280 },
          height: { ideal: 720 },
          frameRate: { ideal: 30 }
        },
        audio: false 
      })
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        setCameraEnabled(true)
      }
    } catch (error) {
      console.error('Error accessing camera:', error)
      alert('Camera access denied. Please allow camera permissions and try again.')
    } finally {
      setIsConnecting(false)
    }
  }

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = videoRef.current.srcObject.getTracks()
      tracks.forEach(track => track.stop())
      videoRef.current.srcObject = null
      setCameraEnabled(false)
      setIsRecording(false)
    }
  }

  const simulateMLTranslation = () => {
    setIsProcessing(true)
    setDetectedSign('Processing...')
    
    // Simulate ML processing time
    setTimeout(() => {
      const randomTranslation = sampleTranslations[Math.floor(Math.random() * sampleTranslations.length)]
      setTranslatedText(randomTranslation.text)
      setConfidence(randomTranslation.confidence)
      setDetectedSign('Sign detected')
      setIsProcessing(false)
      
      // Add to history
      setTranslationHistory(prev => [
        {
          id: Date.now(),
          text: randomTranslation.text,
          confidence: randomTranslation.confidence,
          timestamp: new Date().toLocaleTimeString()
        },
        ...prev.slice(0, 4) // Keep only last 5 items
      ])
      
      // Speak the translation if audio is enabled
      if (audioEnabled && 'speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(randomTranslation.text)
        utterance.lang = 'en-IN'
        utterance.rate = 0.9
        speechSynthesis.speak(utterance)
      }
    }, 2500)
  }

  const toggleRecording = () => {
    if (!cameraEnabled) {
      alert('Please start the camera first')
      return
    }

    if (!isRecording) {
      setIsRecording(true)
      simulateMLTranslation()
    } else {
      setIsRecording(false)
      setIsProcessing(false)
      setDetectedSign('')
    }
  }

  const speakTranslation = () => {
    if (translatedText && 'speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(translatedText)
      utterance.lang = 'en-IN'
      utterance.rate = 0.9
      speechSynthesis.speak(utterance)
    }
  }

  const resetTranslation = () => {
    setTranslatedText('')
    setConfidence(0)
    setDetectedSign('')
    setIsRecording(false)
    setIsProcessing(false)
  }

  const logout = () => {
    navigate('/')
  }

  useEffect(() => {
    return () => {
      stopCamera()
    }
  }, [])

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-slate-50 via-white to-emerald-50 overflow-hidden">
      {/* Professional Navbar */}
      <div className="bg-white shadow-lg border-b border-slate-200 backdrop-blur-sm bg-white/95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center shadow-lg">
                <Volume2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">ISL Video Translator</h1>
                <p className="text-xs text-slate-600 font-medium">Real-time Sign Language Recognition</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <button
                onClick={() => navigate('/instructions')}
                className="flex items-center space-x-2 px-3 py-2 text-sm text-slate-600 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all duration-200 font-medium"
              >
                <Home className="w-4 h-4" />
                <span className="hidden sm:inline">Guide</span>
              </button>
              
              <button
                onClick={() => navigate('/')}
                className="flex items-center space-x-2 px-3 py-2 text-sm text-slate-600 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all duration-200 font-medium"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Exit</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-hidden p-6">
        <div className="h-full max-w-7xl mx-auto grid lg:grid-cols-3 gap-6">
          
          {/* Left Column - Video Feed (2 columns width) */}
          <div className="lg:col-span-2 flex flex-col gap-4 h-full">
            {/* Camera Feed Card */}
            <motion.div 
              className="flex-1 bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl overflow-hidden border border-slate-200 flex flex-col"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              {/* Camera Header */}
              <div className="bg-gradient-to-r from-emerald-500 to-teal-600 px-5 py-3.5 flex justify-between items-center">
                <div className="flex items-center space-x-3">
                  <Camera className="w-5 h-5 text-white" />
                  <h3 className="text-white font-bold text-base">Live Camera Feed</h3>
                  {cameraEnabled && (
                    <motion.span 
                      className="px-2.5 py-1 bg-red-500 rounded-full text-xs text-white font-bold flex items-center space-x-1.5"
                      animate={{ opacity: [1, 0.5, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                      <span>LIVE</span>
                    </motion.span>
                  )}
                </div>
                
                <div className="flex items-center space-x-2">
                  {confidence > 0 && (
                    <div className="flex items-center space-x-1.5 bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-lg">
                      <CheckCircle className="w-4 h-4 text-white" />
                      <span className="text-xs text-white font-bold">{confidence}%</span>
                    </div>
                  )}
                </div>
              </div>
              
              {/* Video Container */}
              <div className="relative flex-1 bg-slate-900">
                <video
                  ref={videoRef}
                  autoPlay
                  muted
                  className="absolute inset-0 w-full h-full object-cover"
                />
                
                {!cameraEnabled && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-slate-800 to-slate-900">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.5 }}
                      className="text-center"
                    >
                      <div className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-2xl">
                        <Camera className="w-10 h-10 text-white" />
                      </div>
                      <h3 className="text-white text-xl font-bold mb-2">Camera Not Active</h3>
                      <p className="text-slate-400 mb-6 max-w-sm">Click the button below to start your camera and begin translating</p>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={startCamera}
                        disabled={isConnecting}
                        className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white px-8 py-3 rounded-xl transition-all duration-200 flex items-center space-x-2 mx-auto shadow-lg font-semibold disabled:opacity-50"
                      >
                        {isConnecting ? (
                          <>
                            <Loader className="w-5 h-5 animate-spin" />
                            <span>Connecting...</span>
                          </>
                        ) : (
                          <>
                            <Camera className="w-5 h-5" />
                            <span>Start Camera</span>
                          </>
                        )}
                      </motion.button>
                    </motion.div>
                  </div>
                )}
                
                {/* ML Processing Overlay */}
                <AnimatePresence>
                  {(isProcessing || isRecording) && cameraEnabled && (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center"
                    >
                      <motion.div 
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.8, opacity: 0 }}
                        className="bg-white rounded-2xl p-6 text-center max-w-sm mx-4 shadow-2xl"
                      >
                        {isProcessing ? (
                          <>
                            <motion.div
                              className="w-16 h-16 mx-auto mb-4"
                              animate={{ rotate: 360 }}
                              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                            >
                              <div className="w-full h-full border-4 border-emerald-500 border-t-transparent rounded-full"></div>
                            </motion.div>
                            <h4 className="text-lg font-bold text-slate-800 mb-2">Analyzing Signs...</h4>
                            <p className="text-sm text-slate-600">AI is processing your gestures</p>
                          </>
                        ) : (
                          <>
                            <motion.div 
                              className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-4"
                              animate={{ scale: [1, 1.1, 1] }}
                              transition={{ duration: 1.5, repeat: Infinity }}
                            >
                              <div className="w-6 h-6 bg-white rounded-full"></div>
                            </motion.div>
                            <h4 className="text-lg font-bold text-slate-800 mb-2">Recording...</h4>
                            <p className="text-sm text-slate-600">Perform your sign language gestures</p>
                          </>
                        )}
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Detection Status Badge */}
                {detectedSign && cameraEnabled && (
                  <motion.div 
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="absolute top-4 left-4 bg-emerald-500 text-white px-3 py-2 rounded-lg text-sm font-semibold shadow-lg flex items-center space-x-2"
                  >
                    <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                    <span>{detectedSign}</span>
                  </motion.div>
                )}
              </div>
            </motion.div>

            {/* Control Panel */}
            <motion.div 
              className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl px-6 py-4 border border-slate-200"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="flex flex-wrap items-center justify-center gap-3">
                {/* Primary Record Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={toggleRecording}
                  className={`flex items-center justify-center space-x-2 px-8 py-3.5 rounded-xl font-bold text-sm transition-all duration-200 shadow-lg ${
                    isRecording 
                      ? 'bg-red-500 text-white hover:bg-red-600' 
                      : 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white hover:from-emerald-600 hover:to-teal-700'
                  }`}
                  disabled={!cameraEnabled || isProcessing}
                >
                  {isRecording ? (
                    <>
                      <Square className="w-5 h-5" />
                      <span>Stop Recording</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-5 h-5" />
                      <span>Start Translation</span>
                    </>
                  )}
                </motion.button>

                {/* Camera Toggle */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={cameraEnabled ? stopCamera : startCamera}
                  className={`flex items-center justify-center space-x-2 px-5 py-3.5 rounded-xl font-bold text-sm transition-all duration-200 shadow-md ${
                    cameraEnabled 
                      ? 'bg-slate-200 text-slate-700 hover:bg-slate-300' 
                      : 'bg-white border-2 border-emerald-500 text-emerald-600 hover:bg-emerald-50'
                  }`}
                >
                  <Camera className="w-5 h-5" />
                  <span className="hidden sm:inline">{cameraEnabled ? 'Stop Camera' : 'Start Camera'}</span>
                </motion.button>

                {/* Audio Toggle */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setAudioEnabled(!audioEnabled)}
                  className={`flex items-center justify-center space-x-2 px-5 py-3.5 rounded-xl font-bold text-sm transition-all duration-200 shadow-md ${
                    audioEnabled 
                      ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white' 
                      : 'bg-slate-200 text-slate-700'
                  }`}
                >
                  {audioEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
                  <span className="hidden sm:inline">{audioEnabled ? 'Audio On' : 'Audio Off'}</span>
                </motion.button>

                {/* Reset */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={resetTranslation}
                  className="flex items-center justify-center space-x-2 px-5 py-3.5 rounded-xl font-bold text-sm bg-white border-2 border-slate-200 text-slate-700 hover:bg-slate-50 transition-all duration-200 shadow-md"
                >
                  <RotateCcw className="w-5 h-5" />
                  <span className="hidden sm:inline">Reset</span>
                </motion.button>
              </div>
            </motion.div>
          </div>

          {/* Right Column - Results & History */}
          <div className="flex flex-col gap-4 h-full">
            {/* Translation Result Card */}
            <motion.div 
              className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl border border-slate-200 flex-1 flex flex-col overflow-hidden"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              {/* Result Header */}
              <div className="bg-gradient-to-r from-emerald-500 to-teal-600 px-5 py-3.5">
                <h3 className="text-white font-bold text-base flex items-center">
                  <FileText className="w-5 h-5 mr-2" />
                  Translation Result
                </h3>
              </div>
              
              {/* Result Content */}
              <div className="flex-1 overflow-y-auto p-5">
                <AnimatePresence mode="wait">
                  {translatedText ? (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="space-y-4 h-full flex flex-col"
                    >
                      {/* Translation Text */}
                      <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-5 rounded-xl border-2 border-emerald-100 shadow-sm">
                        <p className="text-base text-slate-800 leading-relaxed font-semibold mb-4">{translatedText}</p>
                        
                        {/* Confidence Score */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <CheckCircle className="w-5 h-5 text-emerald-600" />
                            <span className="text-sm text-slate-600 font-semibold">
                              Confidence: <span className="font-bold text-emerald-600">{confidence}%</span>
                            </span>
                          </div>
                          
                          {/* Confidence Progress Bar */}
                          <div className="w-28 h-2.5 bg-slate-200 rounded-full overflow-hidden shadow-inner">
                            <motion.div 
                              className="h-full bg-gradient-to-r from-emerald-500 to-teal-600 rounded-full"
                              initial={{ width: 0 }}
                              animate={{ width: `${confidence}%` }}
                              transition={{ duration: 0.8 }}
                            />
                          </div>
                        </div>
                      </div>
                      
                      {/* Action Buttons */}
                      <div className="grid grid-cols-3 gap-3">
                        <motion.button 
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={speakTranslation}
                          className="flex flex-col items-center justify-center space-y-2 p-4 bg-gradient-to-br from-emerald-500 to-teal-600 text-white rounded-xl hover:from-emerald-600 hover:to-teal-700 transition-all duration-200 shadow-lg"
                        >
                          <Volume2 className="w-6 h-6" />
                          <span className="text-xs font-bold">Speak</span>
                        </motion.button>
                        
                        <motion.button 
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="flex flex-col items-center justify-center space-y-2 p-4 bg-white border-2 border-slate-200 text-slate-700 rounded-xl hover:bg-slate-50 transition-all duration-200 shadow-md"
                        >
                          <Download className="w-6 h-6" />
                          <span className="text-xs font-bold">Save</span>
                        </motion.button>
                        
                        <motion.button 
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="flex flex-col items-center justify-center space-y-2 p-4 bg-white border-2 border-slate-200 text-slate-700 rounded-xl hover:bg-slate-50 transition-all duration-200 shadow-md"
                        >
                          <Share className="w-6 h-6" />
                          <span className="text-xs font-bold">Share</span>
                        </motion.button>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex flex-col items-center justify-center h-full"
                    >
                      <div className="w-20 h-20 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl flex items-center justify-center mb-4 shadow-inner">
                        <FileText className="w-10 h-10 text-slate-400" />
                      </div>
                      <h4 className="text-slate-700 font-bold text-base mb-2">No Translation Yet</h4>
                      <p className="text-slate-500 text-sm text-center max-w-xs leading-relaxed">
                        Start signing to see translation results appear here
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Translation History Card */}
            <motion.div 
              className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl border border-slate-200 h-80 flex flex-col overflow-hidden"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              {/* History Header */}
              <div className="bg-gradient-to-r from-slate-700 to-slate-800 px-5 py-3.5 flex justify-between items-center">
                <h3 className="text-white font-bold text-base">Recent Translations</h3>
                <span className="px-2.5 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs text-white font-bold">
                  {translationHistory.length}
                </span>
              </div>
              
              {/* History Content */}
              <div className="flex-1 overflow-y-auto p-4">
                {translationHistory.length > 0 ? (
                  <div className="space-y-3">
                    {translationHistory.map((translation, index) => (
                      <motion.div
                        key={translation.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="p-3.5 bg-gradient-to-r from-slate-50 to-white rounded-xl hover:from-slate-100 hover:to-slate-50 transition-all duration-200 cursor-pointer border border-slate-100 shadow-sm"
                      >
                        <p className="text-sm text-slate-700 font-semibold mb-2 line-clamp-2">{translation.text}</p>
                        <div className="flex justify-between items-center">
                          <span className="text-xs text-slate-500 font-medium">{translation.timestamp}</span>
                          <div className="flex items-center space-x-1.5">
                            <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                            <span className="text-xs text-emerald-600 font-bold">{translation.confidence}%</span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center h-full">
                    <div className="w-14 h-14 bg-slate-100 rounded-xl flex items-center justify-center mb-3 shadow-inner">
                      <FileText className="w-7 h-7 text-slate-400" />
                    </div>
                    <p className="text-slate-500 text-sm font-medium">No history yet</p>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default VideoTranslator