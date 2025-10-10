import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Camera, 
  CameraOff, 
  Mic, 
  MicOff, 
  Download,
  RotateCcw,
  CheckCircle,
  AlertCircle,
  Activity
} from 'lucide-react';
import Navbar from './Navbar';

const TranslatorPage = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [isCameraOn, setIsCameraOn] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [translations, setTranslations] = useState([]);
  const [currentGesture, setCurrentGesture] = useState('');
  const [accuracy, setAccuracy] = useState(0);
  const videoRef = useRef(null);
  const [stream, setStream] = useState(null);

  // Simulated real-time detection
  const gestures = [
    { text: 'Hello', confidence: 98 },
    { text: 'Thank you', confidence: 95 },
    { text: 'Please', confidence: 92 },
    { text: 'Help', confidence: 97 },
    { text: 'Yes', confidence: 99 },
    { text: 'No', confidence: 94 }
  ];

  useEffect(() => {
    if (isRecording) {
      const interval = setInterval(() => {
        const randomGesture = gestures[Math.floor(Math.random() * gestures.length)];
        setCurrentGesture(randomGesture.text);
        setAccuracy(randomGesture.confidence);
        
        // Add to translations
        setTranslations(prev => [
          { 
            text: randomGesture.text, 
            confidence: randomGesture.confidence,
            timestamp: new Date().toLocaleTimeString()
          },
          ...prev.slice(0, 9)
        ]);
      }, 3000);

      return () => clearInterval(interval);
    }
  }, [isRecording]);

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ 
        video: true,
        audio: false 
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
      setIsCameraOn(true);
    } catch (error) {
      console.error('Error accessing camera:', error);
      alert('Unable to access camera. Please check permissions.');
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setIsCameraOn(false);
    setIsRecording(false);
  };

  const toggleRecording = () => {
    if (!isCameraOn) {
      startCamera().then(() => setIsRecording(true));
    } else {
      setIsRecording(!isRecording);
    }
  };

  const clearTranslations = () => {
    setTranslations([]);
    setCurrentGesture('');
    setAccuracy(0);
  };

  const exportTranslations = () => {
    const data = translations.map(t => 
      `${t.timestamp} - ${t.text} (${t.confidence}% confidence)`
    ).join('\n');
    
    const blob = new Blob([data], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ISL-Translation-${new Date().toISOString()}.txt`;
    a.click();
  };

  const getAccuracyColor = (acc) => {
    if (acc >= 95) return 'from-green-500 to-emerald-600';
    if (acc >= 85) return 'from-yellow-500 to-orange-600';
    return 'from-red-500 to-pink-600';
  };

  const getAccuracyStatus = (acc) => {
    if (acc >= 95) return { text: 'Excellent', icon: CheckCircle };
    if (acc >= 85) return { text: 'Good', icon: Activity };
    return { text: 'Fair', icon: AlertCircle };
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <div className="pt-24 pb-12 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Left Side - Translation Details */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-1 space-y-4"
            >
              {/* Current Translation */}
              <div className="bg-white rounded-2xl shadow-lg p-5 border border-gray-200">
                <h3 className="text-lg font-heading font-bold text-dark mb-3 flex items-center">
                  <Activity className="w-5 h-5 mr-2 text-blue-600" />
                  Current Detection
                </h3>

                {currentGesture ? (
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="space-y-3"
                  >
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-5 text-center">
                      <p className="text-2xl font-bold text-dark mb-1">
                        {currentGesture}
                      </p>
                      <p className="text-xs text-gray-600">Detected Gesture</p>
                    </div>

                    {/* Accuracy Meter */}
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-xs font-medium text-gray-700">
                          Confidence Level
                        </span>
                        <span className="text-xs font-bold text-blue-600">
                          {accuracy}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${accuracy}%` }}
                          className={`h-full bg-gradient-to-r ${getAccuracyColor(accuracy)}`}
                        />
                      </div>
                      <div className="mt-1.5 flex items-center space-x-1.5">
                        {React.createElement(getAccuracyStatus(accuracy).icon, { 
                          className: `w-3.5 h-3.5 ${accuracy >= 95 ? 'text-green-600' : accuracy >= 85 ? 'text-yellow-600' : 'text-red-600'}` 
                        })}
                        <span className={`text-xs font-medium ${accuracy >= 95 ? 'text-green-600' : accuracy >= 85 ? 'text-yellow-600' : 'text-red-600'}`}>
                          {getAccuracyStatus(accuracy).text}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <div className="text-center py-6 text-gray-400">
                    <Activity className="w-10 h-10 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">Start recording to see translations</p>
                  </div>
                )}
              </div>

              {/* Translation History */}
              <div className="bg-white rounded-2xl shadow-lg p-5 border border-gray-200">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-heading font-bold text-dark">
                    Translation History
                  </h3>
                  {translations.length > 0 && (
                    <button
                      onClick={clearTranslations}
                      className="text-xs text-gray-600 hover:text-red-600 transition-colors"
                    >
                      Clear
                    </button>
                  )}
                </div>

                <div className="space-y-2 max-h-80 overflow-y-auto">
                  {translations.length > 0 ? (
                    translations.map((translation, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="bg-gray-50 rounded-xl p-3 border border-gray-200"
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-semibold text-dark">
                            {translation.text}
                          </span>
                          <span className="text-xs text-gray-500">
                            {translation.timestamp}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="flex-1 bg-gray-200 rounded-full h-1.5">
                            <div 
                              className={`h-full rounded-full bg-gradient-to-r ${getAccuracyColor(translation.confidence)}`}
                              style={{ width: `${translation.confidence}%` }}
                            />
                          </div>
                          <span className="text-xs text-gray-600 font-medium">
                            {translation.confidence}%
                          </span>
                        </div>
                      </motion.div>
                    ))
                  ) : (
                    <div className="text-center py-8 text-gray-400">
                      <p className="text-sm">No translations yet</p>
                    </div>
                  )}
                </div>

                {translations.length > 0 && (
                  <button
                    onClick={exportTranslations}
                    className="mt-4 w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-xl font-medium hover:shadow-lg transition-shadow flex items-center justify-center space-x-2"
                  >
                    <Download className="w-4 h-4" />
                    <span>Export Translations</span>
                  </button>
                )}
              </div>
            </motion.div>

            {/* Right Side - Camera Feed */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-2"
            >
              <div className="bg-white rounded-3xl shadow-xl p-6 border border-gray-200">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-heading font-bold text-dark flex items-center">
                    <Camera className="w-6 h-6 mr-2 text-blue-600" />
                    Camera Feed
                  </h3>
                  
                  {/* Status Indicator */}
                  <div className="flex items-center space-x-2">
                    {isRecording && (
                      <motion.div
                        animate={{ opacity: [1, 0.3, 1] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className="flex items-center space-x-2 bg-red-100 text-red-600 px-3 py-1.5 rounded-full"
                      >
                        <div className="w-2 h-2 bg-red-600 rounded-full" />
                        <span className="text-sm font-medium">Recording</span>
                      </motion.div>
                    )}
                  </div>
                </div>

                {/* Camera Display */}
                <div className="relative bg-gray-900 rounded-2xl overflow-hidden aspect-video mb-6">
                  {isCameraOn ? (
                    <>
                      <video
                        ref={videoRef}
                        autoPlay
                        playsInline
                        className="w-full h-full object-cover"
                      />
                      
                      {/* Overlay Grid */}
                      {isRecording && (
                        <div className="absolute inset-0 pointer-events-none">
                          <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 opacity-20">
                            {[...Array(9)].map((_, i) => (
                              <div key={i} className="border border-white/30" />
                            ))}
                          </div>
                          
                          {/* Detection Frame */}
                          <motion.div
                            animate={{
                              scale: [1, 1.05, 1],
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              ease: "easeInOut"
                            }}
                            className="absolute inset-10 border-4 border-button rounded-2xl shadow-lg shadow-button/50"
                          />
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center text-gray-400">
                        <CameraOff className="w-16 h-16 mx-auto mb-4 opacity-50" />
                        <p className="text-lg">Camera is off</p>
                        <p className="text-sm mt-2">Click "Start Recording" to begin</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Controls */}
                <div className="grid grid-cols-3 gap-4">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={toggleRecording}
                    className={`py-4 rounded-xl font-semibold flex items-center justify-center space-x-2 transition-all ${
                      isRecording
                        ? 'bg-red-500 hover:bg-red-600 text-white shadow-lg'
                        : 'bg-button hover:bg-button-hover text-white shadow-lg'
                    }`}
                  >
                    {isRecording ? (
                      <>
                        <CameraOff className="w-5 h-5" />
                        <span>Stop</span>
                      </>
                    ) : (
                      <>
                        <Camera className="w-5 h-5" />
                        <span>Start</span>
                      </>
                    )}
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setAudioEnabled(!audioEnabled)}
                    className={`py-4 rounded-xl font-semibold flex items-center justify-center space-x-2 transition-all ${
                      audioEnabled
                        ? 'bg-white text-dark border-2 border-gray-300 hover:border-gray-400'
                        : 'bg-gray-200 text-gray-500'
                    }`}
                  >
                    {audioEnabled ? (
                      <>
                        <Mic className="w-5 h-5" />
                        <span>Audio On</span>
                      </>
                    ) : (
                      <>
                        <MicOff className="w-5 h-5" />
                        <span>Audio Off</span>
                      </>
                    )}
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={stopCamera}
                    disabled={!isCameraOn}
                    className={`py-4 rounded-xl font-semibold flex items-center justify-center space-x-2 transition-all ${
                      isCameraOn
                        ? 'bg-white text-dark border-2 border-gray-300 hover:border-gray-400'
                        : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    <RotateCcw className="w-5 h-5" />
                    <span>Reset</span>
                  </motion.button>
                </div>

                {/* Tips */}
                <div className="mt-6 bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-4">
                  <h4 className="font-bold text-dark mb-2 flex items-center">
                    <CheckCircle className="w-5 h-5 mr-2 text-blue-600" />
                    Tips for Best Results
                  </h4>
                  <ul className="text-sm text-gray-700 space-y-1">
                    <li>• Ensure good lighting for accurate detection</li>
                    <li>• Keep your hands clearly visible in the frame</li>
                    <li>• Make gestures slowly and deliberately</li>
                    <li>• Maintain a neutral background when possible</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TranslatorPage;
