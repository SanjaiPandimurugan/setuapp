import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Volume2, Search, X, ChevronRight, Calendar, Clock, User as UserIcon, Stethoscope, GraduationCap } from 'lucide-react'

const LogsPage = () => {
  const navigate = useNavigate()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedPerson, setSelectedPerson] = useState(null)

  const people = [
    {
      id: 1,
      name: 'Dr. Rajesh Kumar',
      category: 'Medical',
      lastSession: '2024-01-15',
      totalSessions: 8
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      category: 'Medical',
      lastSession: '2024-01-14',
      totalSessions: 12
    },
    {
      id: 3,
      name: 'Priya Sharma',
      category: 'Education',
      lastSession: '2024-01-13',
      totalSessions: 15
    },
    {
      id: 4,
      name: 'Prof. Amit Patel',
      category: 'Education',
      lastSession: '2024-01-12',
      totalSessions: 6
    },
    {
      id: 5,
      name: 'Dr. Lisa Chen',
      category: 'Medical',
      lastSession: '2024-01-10',
      totalSessions: 9
    }
  ]

  const logs = {
    1: [
      {
        date: '2024-01-15',
        time: '10:30 AM',
        topic: 'General Health Checkup',
        translation: 'Good morning doctor. I have been experiencing mild headaches for the past three days. They usually occur in the afternoon.',
        accuracy: 96,
        category: 'Medical'
      },
      {
        date: '2024-01-15',
        time: '10:35 AM',
        topic: 'Medical History',
        translation: 'No, I do not have any allergies. I take vitamin D supplements daily as prescribed.',
        accuracy: 94,
        category: 'Medical'
      },
      {
        date: '2024-01-10',
        time: '02:15 PM',
        topic: 'Follow-up Consultation',
        translation: 'Thank you doctor. The medication you prescribed last time has been very helpful.',
        accuracy: 98,
        category: 'Medical'
      }
    ],
    2: [
      {
        date: '2024-01-14',
        time: '09:00 AM',
        topic: 'Routine Checkup',
        translation: 'I would like to discuss my blood test results from last week.',
        accuracy: 95,
        category: 'Medical'
      }
    ],
    3: [
      {
        date: '2024-01-13',
        time: '11:00 AM',
        topic: 'Class Discussion',
        translation: 'Can you please explain the concept of photosynthesis again? I want to make sure I understand it correctly.',
        accuracy: 97,
        category: 'Education'
      },
      {
        date: '2024-01-13',
        time: '11:15 AM',
        topic: 'Assignment Query',
        translation: 'When is the deadline for submitting the science project? I am almost finished with it.',
        accuracy: 93,
        category: 'Education'
      }
    ],
    4: [
      {
        date: '2024-01-12',
        time: '03:30 PM',
        topic: 'Lecture Questions',
        translation: 'Professor, could you clarify the difference between classical and operant conditioning?',
        accuracy: 96,
        category: 'Education'
      }
    ],
    5: [
      {
        date: '2024-01-10',
        time: '04:00 PM',
        topic: 'Consultation',
        translation: 'I have been following the exercise routine you suggested. My back pain has improved significantly.',
        accuracy: 95,
        category: 'Medical'
      }
    ]
  }

  const filteredPeople = people.filter(person =>
    person.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    person.category.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getCategoryIcon = (category) => {
    return category === 'Medical' ? Stethoscope : GraduationCap
  }

  const getCategoryColor = (category) => {
    return category === 'Medical' ? '#3b82f6' : '#f97316'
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

            <button
              onClick={() => navigate('/home')}
              className="text-gray-600 hover:text-black font-medium transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="pt-20 px-4 pb-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-6">
            
            {/* People List */}
            <div className="lg:col-span-1">
              <div className="rounded-3xl shadow-xl p-6" style={{ backgroundColor: '#a168ff' }}>
                <h2 className="text-2xl font-display font-bold text-white mb-4">Conversation History</h2>
                
                {/* Search */}
                <div className="relative mb-4">
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search people..."
                    className="w-full px-4 py-3 pl-10 rounded-xl bg-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/40"
                  />
                  <Search className="absolute left-3 top-3.5 w-5 h-5 text-white/60" />
                </div>

                {/* People List */}
                <div className="space-y-3 max-h-[calc(100vh-16rem)] overflow-y-auto">
                  {filteredPeople.map((person) => {
                    const CategoryIcon = getCategoryIcon(person.category)
                    return (
                      <motion.button
                        key={person.id}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setSelectedPerson(person)}
                        className={`w-full text-left p-4 rounded-xl transition-all ${
                          selectedPerson?.id === person.id
                            ? 'bg-white text-gray-800'
                            : 'bg-white/20 text-white hover:bg-white/30'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <CategoryIcon className="w-5 h-5" />
                            <span className="font-semibold">{person.name}</span>
                          </div>
                          <ChevronRight className="w-5 h-5" />
                        </div>
                        <div className="flex items-center justify-between text-sm opacity-70">
                          <span>{person.category}</span>
                          <span>{person.totalSessions} sessions</span>
                        </div>
                      </motion.button>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Logs Detail */}
            <div className="lg:col-span-2">
              <div className="rounded-3xl shadow-xl p-6" style={{ backgroundColor: '#f8f8f8' }}>
                {selectedPerson ? (
                  <>
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <h2 className="text-3xl font-display font-bold text-black mb-2">
                          {selectedPerson.name}
                        </h2>
                        <div className="flex items-center gap-4 text-gray-600">
                          <div 
                            className="px-3 py-1 rounded-full text-sm font-semibold text-white"
                            style={{ backgroundColor: getCategoryColor(selectedPerson.category) }}
                          >
                            {selectedPerson.category}
                          </div>
                          <span className="text-sm">{selectedPerson.totalSessions} total sessions</span>
                        </div>
                      </div>
                    </div>

                    {/* Logs */}
                    <div className="space-y-4 max-h-[calc(100vh-16rem)] overflow-y-auto">
                      <AnimatePresence>
                        {logs[selectedPerson.id]?.map((log, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="p-6 rounded-2xl bg-white shadow-lg border border-gray-200"
                          >
                            <div className="flex items-start justify-between mb-3">
                              <div>
                                <h3 className="text-lg font-bold text-black mb-1">{log.topic}</h3>
                                <div className="flex items-center gap-4 text-sm text-gray-500">
                                  <div className="flex items-center gap-1">
                                    <Calendar className="w-4 h-4" />
                                    {log.date}
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <Clock className="w-4 h-4" />
                                    {log.time}
                                  </div>
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="text-2xl font-bold" style={{ color: '#2ac955' }}>
                                  {log.accuracy}%
                                </div>
                                <div className="text-xs text-gray-500">Accuracy</div>
                              </div>
                            </div>

                            <div className="p-4 rounded-xl bg-gray-50 mb-3">
                              <p className="text-gray-800 leading-relaxed">{log.translation}</p>
                            </div>

                            <div 
                              className="inline-block px-3 py-1 rounded-full text-xs font-semibold text-white"
                              style={{ backgroundColor: getCategoryColor(log.category) }}
                            >
                              {log.category}
                            </div>
                          </motion.div>
                        ))}
                      </AnimatePresence>
                    </div>
                  </>
                ) : (
                  <div className="flex items-center justify-center h-full min-h-[400px]">
                    <div className="text-center">
                      <UserIcon className="w-24 h-24 text-gray-300 mx-auto mb-4" />
                      <p className="text-xl text-gray-500">Select a person to view their conversation logs</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LogsPage
