import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowLeft, CheckCircle, Hand } from 'lucide-react';
import Navbar from './Navbar';

const TutorialPage = () => {
  const [currentStep, setCurrentStep] = useState(0);

  const tutorialSteps = [
    {
      title: 'Hello',
      description: 'Start with a friendly greeting. Wave your hand with an open palm.',
      gesture: '👋',
      instructions: [
        'Raise your hand to shoulder height',
        'Keep your palm open and facing forward',
        'Wave gently side to side',
        'Maintain eye contact and smile'
      ]
    },
    {
      title: 'Thank You',
      description: 'Express gratitude by touching your chin and moving your hand forward.',
      gesture: '🙏',
      instructions: [
        'Touch your fingers to your chin',
        'Move your hand forward and downward',
        'Keep fingers together',
        'Show a grateful expression'
      ]
    },
    {
      title: 'Yes',
      description: 'Nod your fist up and down to agree or confirm.',
      gesture: '👍',
      instructions: [
        'Make a fist with your dominant hand',
        'Move your fist up and down',
        'Similar to nodding motion',
        'Maintain a positive expression'
      ]
    },
    {
      title: 'No',
      description: 'Close your index and middle fingers to your thumb repeatedly.',
      gesture: '👎',
      instructions: [
        'Extend index and middle fingers',
        'Touch them to your thumb repeatedly',
        'Like a snapping motion',
        'Shake your head slightly'
      ]
    },
    {
      title: 'Please',
      description: 'Place your hand on your chest and move it in a circular motion.',
      gesture: '🤲',
      instructions: [
        'Place your open palm on your chest',
        'Move it in a small circular motion',
        'Show polite facial expression',
        'Keep movement gentle'
      ]
    },
    {
      title: 'Help',
      description: 'Place one fist on your other palm and lift them together.',
      gesture: '🆘',
      instructions: [
        'Make a fist with one hand',
        'Place it on your open palm',
        'Lift both hands upward',
        'Show concern in expression'
      ]
    },
    {
      title: 'Sorry',
      description: 'Make a fist and rub it in a circular motion over your heart.',
      gesture: '🙇',
      instructions: [
        'Make a fist with your dominant hand',
        'Place it over your heart area',
        'Move in circular motion',
        'Show apologetic expression'
      ]
    },
    {
      title: 'I Love You',
      description: 'Extend your thumb, index finger, and pinky while keeping middle and ring fingers down.',
      gesture: '🤟',
      instructions: [
        'Extend thumb, index, and pinky',
        'Keep middle and ring fingers down',
        'Face palm forward',
        'Show affectionate expression'
      ]
    }
  ];

  const nextStep = () => {
    if (currentStep < tutorialSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const currentGesture = tutorialSteps[currentStep];
  const progress = ((currentStep + 1) / tutorialSteps.length) * 100;

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <div className="pt-24 pb-12 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-dark mb-3">
              Learn Basic ISL Gestures
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Master essential Indian Sign Language gestures step by step
            </p>
          </motion.div>

          {/* Progress Bar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-6"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">
                Gesture {currentStep + 1} of {tutorialSteps.length}
              </span>
              <span className="text-sm font-medium text-blue-600">
                {Math.round(progress)}% Complete
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5 }}
                className="bg-gradient-to-r from-blue-600 to-blue-700 h-full rounded-full"
              />
            </div>
          </motion.div>

          {/* Main Content */}
          <div className="grid lg:grid-cols-2 gap-6 mb-6">
            {/* Left Side - Image */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 50 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200"
              >
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-heading font-bold text-dark">
                    {currentGesture.title}
                  </h2>
                  <span className="text-5xl">{currentGesture.gesture}</span>
                </div>

                {/* Image Placeholder */}
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl overflow-hidden mb-4 flex items-center justify-center min-h-[300px]">
                  <motion.div
                    animate={{
                      scale: [1, 1.1, 1],
                      rotate: [0, 5, -5, 0],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    className="text-9xl"
                  >
                    {currentGesture.gesture}
                  </motion.div>
                </div>

                <p className="text-base text-gray-700 leading-relaxed">
                  {currentGesture.description}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Right Side - Instructions */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep + 'instructions'}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200"
              >
                <h3 className="text-xl font-heading font-bold mb-4 flex items-center text-blue-600">
                  <Hand className="w-6 h-6 mr-2" />
                  Step-by-Step Instructions
                </h3>

                <div className="space-y-3">
                  {currentGesture.instructions.map((instruction, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start space-x-3 bg-blue-50 rounded-xl p-3"
                    >
                      <div className="flex-shrink-0 w-7 h-7 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-sm">
                        {index + 1}
                      </div>
                      <p className="text-base flex-1 text-gray-700">{instruction}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between mb-6">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={prevStep}
              disabled={currentStep === 0}
              className={`flex items-center space-x-2 px-6 py-3 rounded-full font-semibold transition-all ${
                currentStep === 0
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  : 'bg-white text-dark shadow-md hover:shadow-lg border border-gray-200'
              }`}
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Previous</span>
            </motion.button>

            {currentStep === tutorialSteps.length - 1 ? (
              <Link to="/translator">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full font-semibold shadow-md transition-colors"
                >
                  <span>Start Translating</span>
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </Link>
            ) : (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={nextStep}
                className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full font-semibold shadow-md transition-colors"
              >
                <span>Next</span>
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            )}
          </div>

          {/* Quick Navigation */}
          <div className="bg-white rounded-2xl shadow-lg p-5 border border-gray-200">
            <h3 className="text-base font-heading font-bold text-dark mb-3">
              Quick Navigation
            </h3>
            <div className="grid grid-cols-4 md:grid-cols-8 gap-2">
              {tutorialSteps.map((step, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setCurrentStep(index)}
                  className={`aspect-square rounded-xl font-semibold transition-all ${
                    index === currentStep
                      ? 'bg-blue-600 text-white shadow-md'
                      : index < currentStep
                      ? 'bg-blue-100 text-blue-700'
                      : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
                  }`}
                >
                  <div className="text-xl mb-0.5">{step.gesture}</div>
                  <div className="text-xs">{index + 1}</div>
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TutorialPage;
