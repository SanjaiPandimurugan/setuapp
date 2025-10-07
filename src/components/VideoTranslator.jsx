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
    <div className="min-h-screen bg-gradient-to-br from-background via-white to-background">
      {/* Header */}
      <div className="bg-white shadow-lg border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                <Volume2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-dark">ISL Video Translator</h1>
                <p className="text-sm text-gray-600">Real-time Sign Language Recognition</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate('/instructions')}
                className="flex items-center space-x-2 text-gray-600 hover:text-accent transition-colors duration-200"
              >
                <Home className="w-5 h-5" />
                <span>Instructions</span>
              </button>
              
              <button
                onClick={logout}
                className="flex items-center space-x-2 text-gray-600 hover:text-red-500 transition-colors duration-200"
              >
                <LogOut className="w-5 h-5" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Video Feed Section */}
          <div className="lg:col-span-2 space-y-6">
            {/* Camera Feed */}
            <motion.div 
              className="bg-white rounded-3xl shadow-xl overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="bg-accent p-4">
                <h3 className="text-white font-semibold text-lg flex items-center">
                  <Camera className="w-5 h-5 mr-2" />
                  Live Camera Feed
                  {cameraEnabled && (
                    <span className="ml-3 px-2 py-1 bg-accent-dark rounded-full text-xs">
                      LIVE
                    </span>
                  )}
                </h3>
              </div>
              
              <div className="p-6">
                <div className="relative bg-gray-900 rounded-2xl overflow-hidden aspect-video">
                  <video
                    ref={videoRef}
                    autoPlay
                    muted
                    className="w-full h-full object-cover"
                  />
                  
                  {!cameraEnabled && (
                    <div className="absolute inset-0 flex items-center justify-center bg-gray-900">
                      <div className="text-center text-white">
                        <Camera className="w-16 h-16 mx-auto mb-4 opacity-50" />
                        <p className="text-lg mb-4">Camera not started</p>
                        <button
                          onClick={startCamera}
                          disabled={isConnecting}
                          className="bg-accent hover:bg-accent-dark text-white px-6 py-3 rounded-full transition-all duration-200 flex items-center space-x-2 mx-auto"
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
                        </button>
                      </div>
                    </div>
                  )}
                  
                  {/* ML Processing Overlay */}
                  {(isProcessing || isRecording) && cameraEnabled && (
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                      <motion.div 
                        className="bg-white rounded-2xl p-6 text-center max-w-sm mx-4"
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                      >
                        {isProcessing ? (
                          <>
                            <motion.div
                              animate={{ rotate: 360 }}
                              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                              className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full mx-auto mb-4"
                            />
                            <p className="text-lg font-semibold text-dark mb-2">Processing Signs...</p>
                            <p className="text-sm text-gray-600">AI is analyzing your gestures</p>
                          </>
                        ) : (
                          <>
                            <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                              <div className="w-4 h-4 bg-white rounded-full animate-pulse"></div>
                            </div>
                            <p className="text-lg font-semibold text-dark mb-2">Recording...</p>
                            <p className="text-sm text-gray-600">Make your sign language gestures</p>
                          </>
                        )}
                      </motion.div>
                    </div>
                  )}

                  {/* Detection Status */}
                  {detectedSign && (
                    <div className="absolute top-4 left-4 bg-accent text-white px-3 py-1 rounded-full text-sm font-medium">
                      {detectedSign}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>

            {/* Controls */}
            <motion.div 
              className="bg-white rounded-3xl shadow-xl p-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h3 className="font-semibold text-lg mb-6 text-dark">Translation Controls</h3>
              
              <div className="flex flex-wrap gap-4">
                {/* Record Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={toggleRecording}
                  className={`flex items-center space-x-2 px-6 py-3 rounded-full font-medium transition-all duration-200 ${
                    isRecording 
                      ? 'bg-red-500 text-white hover:bg-red-600' 
                      : 'bg-accent text-white hover:bg-accent-dark'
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
                <button
                  onClick={cameraEnabled ? stopCamera : startCamera}
                  className={`flex items-center space-x-2 px-4 py-3 rounded-full font-medium transition-all duration-200 ${
                    cameraEnabled 
                      ? 'bg-gray-200 text-gray-700 hover:bg-gray-300' 
                      : 'bg-primary text-white hover:bg-primary-dark'
                  }`}
                >
                  <Camera className="w-4 h-4" />
                  <span>{cameraEnabled ? 'Stop Camera' : 'Start Camera'}</span>
                </button>

                {/* Audio Toggle */}
                <button
                  onClick={() => setAudioEnabled(!audioEnabled)}
                  className={`flex items-center space-x-2 px-4 py-3 rounded-full font-medium transition-all duration-200 ${
                    audioEnabled 
                      ? 'bg-accent text-white hover:bg-accent-dark' 
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {audioEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                  <span>{audioEnabled ? 'Audio On' : 'Audio Off'}</span>
                </button>

                {/* Reset */}
                <button 
                  onClick={resetTranslation}
                  className="flex items-center space-x-2 px-4 py-3 rounded-full font-medium bg-gray-200 text-gray-700 hover:bg-gray-300 transition-all duration-200"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Reset</span>
                </button>
              </div>
            </motion.div>
          </div>

          {/* Results Section */}
          <div className="space-y-6">
            {/* Current Translation */}
            <motion.div 
              className="bg-white rounded-3xl shadow-xl"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <div className="bg-accent p-4 rounded-t-3xl">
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
                        <p className="text-lg text-dark leading-relaxed mb-3">{translatedText}</p>
                        
                        {/* Confidence Score */}
                        <div className="flex items-center space-x-2 mb-4">
                          <CheckCircle className="w-5 h-5 text-accent" />
                          <span className="text-sm text-gray-600">
                            Confidence: <span className="font-semibold text-accent">{confidence}%</span>
                          </span>
                        </div>
                        
                        {/* Action Buttons */}
                        <div className="flex gap-2">
                          <button 
                            onClick={speakTranslation}
                            className="flex items-center space-x-2 px-4 py-2 bg-accent text-white rounded-lg hover:bg-accent-dark transition-all duration-200"
                          >
                            <Volume2 className="w-4 h-4" />
                            <span>Speak</span>
                          </button>
                          
                          <button className="flex items-center space-x-2 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-all duration-200">
                            <Download className="w-4 h-4" />
                            <span>Save</span>
                          </button>
                          
                          <button className="flex items-center space-x-2 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-all duration-200">
                            <Share className="w-4 h-4" />
                            <span>Share</span>
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <div className="text-center py-12">
                      <FileText className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                      <p className="text-gray-500 text-lg">
                        Start signing to see translation results
                      </p>
                    </div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Translation History */}
            <motion.div 
              className="bg-white rounded-3xl shadow-xl"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <div className="bg-primary p-4 rounded-t-3xl">
                <h3 className="text-white font-semibold text-lg">Recent Translations</h3>
              </div>
              
              <div className="p-6">
                {translationHistory.length > 0 ? (
                  <div className="space-y-3">
                    {translationHistory.map((translation) => (
                      <motion.div
                        key={translation.id}
                        className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200 cursor-pointer"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                      >
                        <p className="text-gray-700 mb-2">{translation.text}</p>
                        <div className="flex justify-between text-xs text-gray-500">
                          <span>{translation.timestamp}</span>
                          <span>{translation.confidence}% confidence</span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <p className="text-gray-500">No translations yet</p>
                  </div>
                )}
              </div>
            </motion.div>

            {/* Tips */}
            <motion.div 
              className="bg-gradient-to-r from-accent/10 to-accent/5 rounded-3xl p-6 border border-accent/20"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <div className="flex items-center space-x-2 mb-4">
                <AlertCircle className="w-5 h-5 text-accent" />
                <h4 className="font-semibold text-dark">Tips for Better Recognition</h4>
              </div>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Ensure good lighting and clear view of hands</li>
                <li>• Sign at a moderate pace for better accuracy</li>
                <li>• Keep hands within the camera frame</li>
                <li>• Use standard ISL gestures for best results</li>
                <li>• Pause between different signs</li>
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default VideoTranslator