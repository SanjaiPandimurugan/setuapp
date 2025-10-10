import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { HandMetal } from 'lucide-react'

const LogoSplash = () => {
  const navigate = useNavigate()

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/home')
    }, 2500)
    return () => clearTimeout(timer)
  }, [navigate])

  return (
    <div className="h-screen w-full bg-white flex items-center justify-center overflow-hidden relative">
      {/* Minimal Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-gray-50" />

      {/* Logo Only - Centered */}
      <div className="relative z-10">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{
            duration: 0.7,
            type: "spring",
            stiffness: 200,
            damping: 20
          }}
          className="relative"
        >
          {/* Outer Glow Ring */}
          <motion.div
            className="absolute -inset-8 rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(42, 201, 85, 0.2) 0%, transparent 70%)',
              filter: 'blur(30px)'
            }}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />

          {/* Logo Container - Large Green Circle */}
          <motion.div
            className="relative w-48 h-48 bg-gradient-to-br from-[#2ac955] to-[#1f9d45] rounded-full flex items-center justify-center shadow-2xl"
            animate={{
              boxShadow: [
                '0 25px 50px -12px rgba(0, 0, 0, 0.15)',
                '0 30px 60px -15px rgba(42, 201, 85, 0.3)',
                '0 25px 50px -12px rgba(0, 0, 0, 0.15)'
              ]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            {/* Inner Circle */}
            <motion.div
              className="absolute inset-6 rounded-full bg-white/10"
              animate={{
                scale: [1, 1.05, 1],
                opacity: [0.2, 0.4, 0.2]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />

            {/* Hand Icon */}
            <motion.div
              animate={{
                y: [0, -8, 0],
                rotate: [0, 5, -5, 0]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <HandMetal className="w-24 h-24 text-white" strokeWidth={2.5} />
            </motion.div>
          </motion.div>

          {/* Orbiting Accent Dots */}
          {[0, 1, 2, 3].map((i) => (
            <motion.div
              key={i}
              className="absolute w-3 h-3 rounded-full"
              style={{
                backgroundColor: i % 2 === 0 ? '#2ac955' : '#000000',
                top: '50%',
                left: '50%',
                marginLeft: '-6px',
                marginTop: '-6px'
              }}
              animate={{
                x: [
                  0,
                  110 * Math.cos(((i * 90 + 360) * Math.PI) / 180)
                ],
                y: [
                  0,
                  110 * Math.sin(((i * 90 + 360) * Math.PI) / 180)
                ]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "linear",
                delay: (i * 3) / 4
              }}
            />
          ))}
        </motion.div>
      </div>
    </div>
  )
}

export default LogoSplash
