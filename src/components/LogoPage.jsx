import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Volume2, Loader } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const LogoPage = () => {
  const [loading, setLoading] = useState(true)
  const [progress, setProgress] = useState(0)
  const navigate = useNavigate()

  useEffect(() => {
    // Simulate loading progress
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          setLoading(false)
          clearInterval(timer)
          // Auto-navigate to login after loading
          setTimeout(() => navigate('/login'), 1000)
          return 100
        }
        return prev + 2
      })
    }, 50)

    return () => clearInterval(timer)
  }, [navigate])

  return (
    <div className="h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50 flex items-center justify-center relative overflow-hidden">
      {/* Background Animation - Subtle Geometric Shapes */}
      <div className="absolute inset-0">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: `${100 + i * 50}px`,
              height: `${100 + i * 50}px`,
              background: `radial-gradient(circle, ${i % 2 === 0 ? 'rgba(16, 185, 129, 0.05)' : 'rgba(20, 184, 166, 0.05)'}, transparent)`,
              left: `${10 + i * 15}%`,
              top: `${10 + i * 10}%`,
            }}
            animate={{
              y: [0, -30, 0],
              scale: [1, 1.1, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 6 + i * 1.5,
              repeat: Infinity,
              repeatType: "loop",
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="relative z-10 text-center px-4">
        {/* Logo */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-8"
        >
          <motion.div 
            className="w-32 h-32 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl border-4 border-white/50"
            animate={{ 
              rotateY: [0, 360],
              scale: [1, 1.05, 1]
            }}
            transition={{ 
              rotateY: { duration: 4, repeat: Infinity, ease: "linear" },
              scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
            }}
          >
            <Volume2 className="w-16 h-16 text-white" />
          </motion.div>
          
          <motion.h1 
            className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-4"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            ISL Bridge
          </motion.h1>
          
          <motion.p 
            className="text-xl text-slate-700 font-semibold"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            Bridging Communication Through Technology
          </motion.p>
          
          <motion.div 
            className="flex items-center justify-center space-x-2 mt-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
            <p className="text-sm text-slate-600 font-medium">Powered by AI & ML</p>
            <div className="w-2 h-2 rounded-full bg-teal-500"></div>
          </motion.div>
        </motion.div>

        {/* Loading Animation */}
        {loading && (
          <motion.div 
            className="w-full max-w-md mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
          >
            {/* Progress Bar */}
            <div className="bg-slate-200 rounded-full h-2.5 mb-6 overflow-hidden shadow-inner">
              <motion.div 
                className="h-full bg-gradient-to-r from-emerald-500 to-teal-600 rounded-full shadow-lg"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ ease: "easeOut" }}
              />
            </div>
            
            {/* Loading Text */}
            <motion.div 
              className="flex items-center justify-center space-x-3 text-slate-700"
              animate={{ opacity: [1, 0.6, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
              >
                <Loader className="w-5 h-5 text-emerald-600" />
              </motion.div>
              <span className="text-base font-semibold">Initializing... {progress}%</span>
            </motion.div>
          </motion.div>
        )}

        {/* Success Animation */}
        {!loading && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-slate-700"
          >
            <motion.div 
              className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-xl border-4 border-white"
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-3xl text-white font-bold">✓</span>
            </motion.div>
            <p className="text-xl font-bold text-transparent bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text">Welcome to ISL Bridge!</p>
          </motion.div>
        )}

        {/* Floating Elements */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-white rounded-full"
              animate={{
                y: [0, -20, 0],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.3,
              }}
              style={{
                left: `${20 + i * 12}%`,
                top: '80%',
              }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default LogoPage