import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FileText, 
  User, 
  Calendar, 
  Clock, 
  Search,
  Filter,
  ChevronRight,
  X,
  Download,
  MessageSquare,
  Activity,
  TrendingUp
} from 'lucide-react';
import Navbar from './Navbar';

const LogsPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLog, setSelectedLog] = useState(null);

  // Sample log data
  const logsData = [
    {
      id: 1,
      personName: 'Rajesh Kumar',
      category: 'Healthcare',
      date: '2025-01-08',
      time: '10:30 AM',
      duration: '15 mins',
      icon: '🏥',
      sessions: 3,
      logs: [
        { time: '10:30', text: 'Hello Doctor', confidence: 98 },
        { time: '10:32', text: 'I have fever', confidence: 96 },
        { time: '10:35', text: 'Since 3 days', confidence: 97 },
        { time: '10:38', text: 'Body pain', confidence: 95 },
        { time: '10:40', text: 'Headache', confidence: 99 },
        { time: '10:43', text: 'Thank you', confidence: 98 }
      ],
      summary: 'Patient consultation regarding fever and body pain'
    },
    {
      id: 2,
      personName: 'Priya Sharma',
      category: 'Education',
      date: '2025-01-08',
      time: '02:15 PM',
      duration: '25 mins',
      icon: '📚',
      sessions: 5,
      logs: [
        { time: '14:15', text: 'Good afternoon teacher', confidence: 97 },
        { time: '14:17', text: 'Mathematics question', confidence: 96 },
        { time: '14:20', text: 'Algebra problem', confidence: 94 },
        { time: '14:25', text: 'Need help', confidence: 98 },
        { time: '14:30', text: 'Understand now', confidence: 97 },
        { time: '14:35', text: 'Thank you', confidence: 99 }
      ],
      summary: 'Student seeking help with algebra mathematics problem'
    },
    {
      id: 3,
      personName: 'Amit Patel',
      category: 'Healthcare',
      date: '2025-01-07',
      time: '11:00 AM',
      duration: '20 mins',
      icon: '🏥',
      sessions: 2,
      logs: [
        { time: '11:00', text: 'Hello', confidence: 99 },
        { time: '11:02', text: 'Medicine prescription', confidence: 96 },
        { time: '11:05', text: 'Blood test results', confidence: 95 },
        { time: '11:10', text: 'When to take medicine', confidence: 97 },
        { time: '11:15', text: 'Any side effects', confidence: 94 },
        { time: '11:18', text: 'Thank you doctor', confidence: 98 }
      ],
      summary: 'Discussion about medicine prescription and blood test results'
    },
    {
      id: 4,
      personName: 'Sneha Reddy',
      category: 'Education',
      date: '2025-01-07',
      time: '03:30 PM',
      duration: '18 mins',
      icon: '📚',
      sessions: 4,
      logs: [
        { time: '15:30', text: 'Hello teacher', confidence: 98 },
        { time: '15:32', text: 'Science project', confidence: 97 },
        { time: '15:35', text: 'Need guidance', confidence: 96 },
        { time: '15:40', text: 'Experiment steps', confidence: 95 },
        { time: '15:45', text: 'Clear now', confidence: 98 }
      ],
      summary: 'Science project discussion and experiment guidance'
    },
    {
      id: 5,
      personName: 'Vikram Singh',
      category: 'Workplace',
      date: '2025-01-06',
      time: '09:45 AM',
      duration: '30 mins',
      icon: '💼',
      sessions: 6,
      logs: [
        { time: '09:45', text: 'Good morning', confidence: 99 },
        { time: '09:47', text: 'Project update', confidence: 97 },
        { time: '09:50', text: 'Team meeting', confidence: 96 },
        { time: '09:55', text: 'Deadline discussion', confidence: 95 },
        { time: '10:00', text: 'Resource allocation', confidence: 94 },
        { time: '10:10', text: 'Thank you team', confidence: 98 }
      ],
      summary: 'Team meeting discussing project updates and deadlines'
    },
    {
      id: 6,
      personName: 'Anita Desai',
      category: 'Healthcare',
      date: '2025-01-06',
      time: '04:00 PM',
      duration: '22 mins',
      icon: '🏥',
      sessions: 1,
      logs: [
        { time: '16:00', text: 'Hello', confidence: 98 },
        { time: '16:03', text: 'Eye checkup', confidence: 97 },
        { time: '16:07', text: 'Vision problem', confidence: 96 },
        { time: '16:12', text: 'Need glasses', confidence: 95 },
        { time: '16:18', text: 'Prescription received', confidence: 98 }
      ],
      summary: 'Eye checkup and vision problem consultation'
    },
    {
      id: 7,
      personName: 'Karan Mehta',
      category: 'Public Service',
      date: '2025-01-05',
      time: '11:30 AM',
      duration: '12 mins',
      icon: '🏛️',
      sessions: 2,
      logs: [
        { time: '11:30', text: 'Hello', confidence: 99 },
        { time: '11:32', text: 'Document submission', confidence: 97 },
        { time: '11:35', text: 'Application status', confidence: 96 },
        { time: '11:38', text: 'Next steps', confidence: 95 },
        { time: '11:40', text: 'Thank you', confidence: 98 }
      ],
      summary: 'Government service document submission and status check'
    }
  ];

  const categories = [
    { value: 'all', label: 'All Categories', icon: Activity },
    { value: 'Healthcare', label: 'Healthcare', icon: '🏥' },
    { value: 'Education', label: 'Education', icon: '📚' },
    { value: 'Workplace', label: 'Workplace', icon: '💼' },
    { value: 'Public Service', label: 'Public Service', icon: '🏛️' }
  ];

  const filteredLogs = logsData.filter(log => {
    const matchesSearch = log.personName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         log.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || log.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const stats = [
    { label: 'Total Sessions', value: logsData.reduce((acc, log) => acc + log.sessions, 0), icon: MessageSquare },
    { label: 'Unique Users', value: logsData.length, icon: User },
    { label: 'Avg Duration', value: '19 mins', icon: Clock },
    { label: 'Success Rate', value: '97%', icon: TrendingUp }
  ];

  const exportLog = (log) => {
    const content = `
ISL Bridge - Conversation Log
================================
Person: ${log.personName}
Category: ${log.category}
Date: ${log.date}
Time: ${log.time}
Duration: ${log.duration}
Summary: ${log.summary}

Conversation Details:
${log.logs.map(entry => `[${entry.time}] ${entry.text} (${entry.confidence}% confidence)`).join('\n')}
================================
Generated by ISL Bridge - ${new Date().toLocaleString()}
    `.trim();

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ISL-Log-${log.personName.replace(/\s+/g, '-')}-${log.date}.txt`;
    a.click();
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <div className="pt-24 pb-12 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Stats Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200"
                >
                  <Icon className="w-8 h-8 text-blue-600 mb-2" />
                  <div className="text-3xl font-bold text-dark mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </motion.div>
              );
            })}
          </div>

          {/* Search and Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-lg p-6 mb-8 border border-gray-200"
          >
            <div className="flex flex-col md:flex-row gap-4">
              {/* Search */}
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by name or category..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              {/* Category Filter */}
              <div className="flex gap-2 overflow-x-auto pb-2">
                {categories.map((category) => (
                  <button
                    key={category.value}
                    onClick={() => setSelectedCategory(category.value)}
                    className={`px-4 py-2 rounded-xl whitespace-nowrap font-medium transition-all ${
                      selectedCategory === category.value
                        ? 'bg-button text-white shadow-lg'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {typeof category.icon === 'string' ? category.icon : ''} {category.label}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Logs List */}
          <div className="grid lg:grid-cols-2 gap-6">
            {filteredLogs.map((log, index) => (
              <motion.div
                key={log.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -5 }}
                onClick={() => setSelectedLog(log)}
                className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200 cursor-pointer hover:shadow-xl transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center text-white font-bold">
                      {log.personName.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-dark text-lg">
                        {log.personName}
                      </h3>
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <span>{log.icon}</span>
                        <span>{log.category}</span>
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="w-6 h-6 text-gray-400" />
                </div>

                <p className="text-gray-700 mb-4 line-clamp-2">
                  {log.summary}
                </p>

                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div className="flex items-center space-x-2 text-gray-600">
                    <Calendar className="w-4 h-4" />
                    <span>{log.date}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-600">
                    <Clock className="w-4 h-4" />
                    <span>{log.duration}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-600">
                    <MessageSquare className="w-4 h-4" />
                    <span>{log.sessions} sessions</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredLogs.length === 0 && (
            <div className="text-center py-12">
              <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-xl text-gray-500">No logs found</p>
              <p className="text-gray-400 mt-2">Try adjusting your search or filters</p>
            </div>
          )}
        </div>
      </div>

      {/* Log Detail Modal */}
      <AnimatePresence>
        {selectedLog && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedLog(null)}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden"
            >
              {/* Modal Header */}
              <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 text-white">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white font-bold text-xl">
                      {selectedLog.personName.charAt(0)}
                    </div>
                    <div>
                      <h2 className="text-2xl font-heading font-bold">
                        {selectedLog.personName}
                      </h2>
                      <p className="text-white/90">{selectedLog.category}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedLog(null)}
                    className="p-2 hover:bg-white/10 rounded-full transition-colors"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4" />
                    <span>{selectedLog.date}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4" />
                    <span>{selectedLog.time} • {selectedLog.duration}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MessageSquare className="w-4 h-4" />
                    <span>{selectedLog.sessions} sessions</span>
                  </div>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-6 overflow-y-auto max-h-[calc(90vh-250px)]">
                <div className="mb-6">
                  <h3 className="font-heading font-bold text-dark mb-2">Summary</h3>
                  <p className="text-gray-700">{selectedLog.summary}</p>
                </div>

                <div>
                  <h3 className="font-heading font-bold text-dark mb-4">Conversation Log</h3>
                  <div className="space-y-3">
                    {selectedLog.logs.map((entry, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="bg-gray-50 rounded-xl p-4 border border-gray-200"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-gray-600">{entry.time}</span>
                          <div className="flex items-center space-x-2">
                            <div className="w-24 bg-gray-200 rounded-full h-2">
                              <div
                                className="bg-button h-2 rounded-full"
                                style={{ width: `${entry.confidence}%` }}
                              />
                            </div>
                            <span className="text-xs text-gray-600 font-medium">
                              {entry.confidence}%
                            </span>
                          </div>
                        </div>
                        <p className="text-dark font-medium">{entry.text}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="border-t border-gray-200 p-6">
                <button
                  onClick={() => exportLog(selectedLog)}
                  className="w-full bg-button hover:bg-button-hover text-white py-3 rounded-xl font-semibold flex items-center justify-center space-x-2 transition-colors"
                >
                  <Download className="w-5 h-5" />
                  <span>Export Log</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LogsPage;
