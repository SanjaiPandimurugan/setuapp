import { useState } from 'react'
import { motion } from 'framer-motion'
import { FileText, Search, User, Calendar, Tag, ChevronRight, Hospital, School, MapPin } from 'lucide-react'
import Navbar from './Navbar'

const LogsPage = () => {
  const [selectedPerson, setSelectedPerson] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')

  // Sample data - Replace with real data from backend
  const people = [
    {
      id: 1,
      name: 'Dr. Sarah Johnson',
      category: 'Medical',
      lastSession: '2025-10-08',
      totalSessions: 24,
      avatar: 'SJ'
    },
    {
      id: 2,
      name: 'Teacher Michael Brown',
      category: 'Education',
      lastSession: '2025-10-09',
      totalSessions: 18,
      avatar: 'MB'
    },
    {
      id: 3,
      name: 'Nurse Emily Davis',
      category: 'Medical',
      lastSession: '2025-10-10',
      totalSessions: 31,
      avatar: 'ED'
    },
    {
      id: 4,
      name: 'Principal Robert Wilson',
      category: 'Education',
      lastSession: '2025-10-07',
      totalSessions: 12,
      avatar: 'RW'
    }
  ]

  const logs = {
    1: [
      {
        id: 1,
        date: '2025-10-08',
        time: '10:30 AM',
        category: 'Medical',
        topic: 'Patient Consultation',
        translation: 'Patient reports mild headache for 3 days. No fever or other symptoms.',
        accuracy: 96
      },
      {
        id: 2,
        date: '2025-10-08',
        time: '2:15 PM',
        category: 'Medical',
        topic: 'Treatment Discussion',
        translation: 'Recommended rest and prescribed pain medication. Follow-up in one week.',
        accuracy: 94
      }
    ],
    2: [
      {
        id: 3,
        date: '2025-10-09',
        time: '9:00 AM',
        category: 'Education',
        topic: 'Classroom Discussion',
        translation: 'Student understanding of mathematics concepts improving. Needs extra practice.',
        accuracy: 97
      }
    ],
    3: [
      {
        id: 4,
        date: '2025-10-10',
        time: '11:00 AM',
        category: 'Medical',
        topic: 'Medication Instructions',
        translation: 'Take two tablets daily after meals. Continue for 7 days.',
        accuracy: 98
      }
    ],
    4: [
      {
        id: 5,
        date: '2025-10-07',
        time: '3:30 PM',
        category: 'Education',
        topic: 'Parent Meeting',
        translation: 'Discussed student progress and upcoming school events. Parent satisfied.',
        accuracy: 95
      }
    ]
  }

  const filteredPeople = people.filter(person =>
    person.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    person.category.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const getCategoryIcon = (category) => {
    return category === 'Medical' ? <Hospital className="w-5 h-5" /> : <School className="w-5 h-5" />
  }

  const getCategoryColor = (category) => {
    return category === 'Medical'
      ? 'from-blue-500 to-cyan-500'
      : 'from-orange-500 to-red-500'
  }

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
            <div className="inline-block p-3 bg-gradient-to-br from-[#a168ff] to-purple-600 rounded-2xl mb-4">
              <FileText className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-5xl font-bold text-gray-900 mb-4">Translation Logs</h1>
            <p className="text-xl text-gray-600">
              Access and review your complete conversation history
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* People List */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white rounded-3xl shadow-xl border border-gray-200 overflow-hidden"
              >
                {/* Search Bar */}
                <div className="p-6 bg-gradient-to-r from-[#a168ff] to-purple-600">
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/70" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search people..."
                      className="w-full pl-12 pr-4 py-3 bg-white/20 backdrop-blur-sm border-2 border-white/30 rounded-full text-white placeholder-white/70 focus:outline-none focus:border-white transition-all duration-300"
                    />
                  </div>
                </div>

                {/* People List */}
                <div className="p-4 max-h-[600px] overflow-y-auto">
                  {filteredPeople.map((person) => (
                    <motion.div
                      key={person.id}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSelectedPerson(person)}
                      className={`p-4 mb-3 rounded-2xl cursor-pointer transition-all duration-300 ${
                        selectedPerson?.id === person.id
                          ? 'bg-gradient-to-r from-[#a168ff] to-purple-600 text-white shadow-lg'
                          : 'bg-gray-50 hover:bg-gray-100'
                      }`}
                    >
                      <div className="flex items-center space-x-4">
                        <div className={`w-14 h-14 rounded-full flex items-center justify-center font-bold text-lg shadow-lg ${
                          selectedPerson?.id === person.id
                            ? 'bg-white/20 backdrop-blur-sm text-white'
                            : 'bg-gradient-to-br from-[#a168ff] to-purple-600 text-white'
                        }`}>
                          {person.avatar}
                        </div>
                        <div className="flex-1">
                          <h3 className={`font-bold text-base mb-1 ${
                            selectedPerson?.id === person.id ? 'text-white' : 'text-gray-900'
                          }`}>
                            {person.name}
                          </h3>
                          <div className="flex items-center space-x-2 text-sm">
                            <span className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full ${
                              selectedPerson?.id === person.id
                                ? 'bg-white/20 text-white'
                                : person.category === 'Medical'
                                ? 'bg-blue-100 text-blue-700'
                                : 'bg-orange-100 text-orange-700'
                            }`}>
                              {getCategoryIcon(person.category)}
                              <span className="font-medium">{person.category}</span>
                            </span>
                          </div>
                          <p className={`text-xs mt-2 ${
                            selectedPerson?.id === person.id ? 'text-white/80' : 'text-gray-500'
                          }`}>
                            {person.totalSessions} sessions • Last: {person.lastSession}
                          </p>
                        </div>
                        <ChevronRight className={`w-5 h-5 ${
                          selectedPerson?.id === person.id ? 'text-white' : 'text-gray-400'
                        }`} />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Logs Display */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white rounded-3xl shadow-xl border border-gray-200 overflow-hidden"
              >
                {selectedPerson ? (
                  <>
                    {/* Person Header */}
                    <div className={`p-6 bg-gradient-to-r ${getCategoryColor(selectedPerson.category)}`}>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center font-bold text-2xl text-white shadow-lg">
                            {selectedPerson.avatar}
                          </div>
                          <div>
                            <h2 className="text-2xl font-bold text-white mb-1">{selectedPerson.name}</h2>
                            <div className="flex items-center space-x-3 text-white/90">
                              {getCategoryIcon(selectedPerson.category)}
                              <span className="font-medium">{selectedPerson.category}</span>
                              <span>•</span>
                              <span>{selectedPerson.totalSessions} Sessions</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Logs List */}
                    <div className="p-6 max-h-[600px] overflow-y-auto">
                      <div className="space-y-4">
                        {logs[selectedPerson.id]?.map((log) => (
                          <motion.div
                            key={log.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            whileHover={{ scale: 1.01 }}
                            className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-2xl border-2 border-gray-200 hover:border-[#a168ff] transition-all duration-300 shadow-md hover:shadow-lg"
                          >
                            {/* Log Header */}
                            <div className="flex items-center justify-between mb-4">
                              <div className="flex items-center space-x-3">
                                <div className={`p-2 rounded-lg bg-gradient-to-br ${getCategoryColor(log.category)}`}>
                                  {getCategoryIcon(log.category)}
                                  <span className="sr-only">{log.category}</span>
                                </div>
                                <div>
                                  <h3 className="font-bold text-gray-900 text-lg">{log.topic}</h3>
                                  <div className="flex items-center space-x-2 text-sm text-gray-500">
                                    <Calendar className="w-4 h-4" />
                                    <span>{log.date}</span>
                                    <span>•</span>
                                    <span>{log.time}</span>
                                  </div>
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="text-[#2ac955] font-bold text-lg">{log.accuracy}%</div>
                                <div className="text-xs text-gray-500">Accuracy</div>
                              </div>
                            </div>

                            {/* Translation Text */}
                            <div className="bg-white p-4 rounded-xl border border-gray-200">
                              <p className="text-gray-700 leading-relaxed">{log.translation}</p>
                            </div>

                            {/* Category Badge */}
                            <div className="mt-3 flex items-center space-x-2">
                              <Tag className="w-4 h-4 text-gray-400" />
                              <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                                log.category === 'Medical'
                                  ? 'bg-blue-100 text-blue-700'
                                  : 'bg-orange-100 text-orange-700'
                              }`}>
                                {log.category}
                              </span>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="flex items-center justify-center h-[700px]">
                    <div className="text-center">
                      <User className="w-20 h-20 text-gray-300 mx-auto mb-4" />
                      <h3 className="text-2xl font-bold text-gray-600 mb-2">Select a Person</h3>
                      <p className="text-gray-500">Choose someone from the list to view their translation logs</p>
                    </div>
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LogsPage
