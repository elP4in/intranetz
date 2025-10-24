import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { SoulTeam } from '@components/SoulTeam'
import { Soul } from '@types'
import { systemArchitect, uxGuardian, contentSage, performanceStrategist } from '@souls'
import { 
  FileText, 
  Users, 
  Calendar, 
  TrendingUp, 
  Shield, 
  Eye, 
  BookOpen, 
  Zap,
  Plus,
  Search,
  Bell,
  Clock,
  Star
} from 'lucide-react'

export const Dashboard: React.FC = () => {
  const [activeSouls, setActiveSouls] = useState<Soul[]>([
    systemArchitect,
    uxGuardian,
    contentSage,
    performanceStrategist,
  ])

  const handleSoulToggle = (soulId: string) => {
    setActiveSouls(prev => {
      const soul = [systemArchitect, uxGuardian, contentSage, performanceStrategist]
        .find(s => s.id === soulId)
      if (!soul) return prev
      
      const isActive = prev.some(s => s.id === soulId)
      if (isActive) {
        return prev.filter(s => s.id !== soulId)
      } else {
        return [...prev, soul]
      }
    })
  }

  const quickActions = [
    { name: 'Create Document', icon: FileText, color: 'text-blue-600', bg: 'bg-blue-100' },
    { name: 'Schedule Meeting', icon: Calendar, color: 'text-green-600', bg: 'bg-green-100' },
    { name: 'Add Team Member', icon: Users, color: 'text-purple-600', bg: 'bg-purple-100' },
    { name: 'View Analytics', icon: TrendingUp, color: 'text-orange-600', bg: 'bg-orange-100' },
  ]

  const recentDocuments = [
    { id: 1, name: 'Project Proposal Q1 2025', type: 'Document', author: 'John Doe', updated: '2 hours ago' },
    { id: 2, name: 'Team Meeting Notes', type: 'Document', author: 'Jane Smith', updated: '4 hours ago' },
    { id: 3, name: 'Budget Analysis', type: 'Spreadsheet', author: 'Mike Johnson', updated: '1 day ago' },
    { id: 4, name: 'Product Roadmap', type: 'Presentation', author: 'Sarah Wilson', updated: '2 days ago' },
  ]

  const upcomingMeetings = [
    { id: 1, title: 'Team Standup', time: '10:00 AM', location: 'Conference Room A', attendees: 8 },
    { id: 2, title: 'Project Review', time: '2:00 PM', location: 'Meeting Room B', attendees: 5 },
    { id: 3, title: 'Client Call', time: '3:30 PM', location: 'Video Call', attendees: 3 },
  ]

  const teamMembers = [
    { id: 1, name: 'John Doe', role: 'System Architect', avatar: 'JD', status: 'online' },
    { id: 2, name: 'Jane Smith', role: 'UX Guardian', avatar: 'JS', status: 'online' },
    { id: 3, name: 'Mike Johnson', role: 'Content Sage', avatar: 'MJ', status: 'away' },
    { id: 4, name: 'Sarah Wilson', role: 'Performance Strategist', avatar: 'SW', status: 'offline' },
  ]

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-xl p-6 text-white"
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold mb-2">Welcome back, John!</h1>
            <p className="text-primary-100">Here's what's happening in your workspace today</p>
          </div>
          <div className="hidden md:block">
            <div className="text-right">
              <div className="text-3xl font-bold">98%</div>
              <div className="text-sm text-primary-100">System Health</div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Soul Team Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <SoulTeam
          souls={activeSouls}
          onSoulToggle={handleSoulToggle}
        />
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
      >
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {quickActions.map((action, index) => (
            <motion.button
              key={action.name}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`p-4 rounded-lg ${action.bg} hover:shadow-md transition-all duration-200`}
            >
              <action.icon className={`w-6 h-6 ${action.color} mb-2`} />
              <div className={`text-sm font-medium ${action.color}`}>{action.name}</div>
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Documents */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Recent Documents</h2>
            <button className="text-sm text-primary-600 hover:text-primary-700">View all</button>
          </div>
          <div className="space-y-3">
            {recentDocuments.map((doc) => (
              <motion.div
                key={doc.id}
                whileHover={{ scale: 1.02 }}
                className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200"
              >
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <FileText className="w-5 h-5 text-blue-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-gray-900 truncate">{doc.name}</div>
                  <div className="text-sm text-gray-500">{doc.author} • {doc.updated}</div>
                </div>
                <div className="text-xs text-gray-400">{doc.type}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Upcoming Meetings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Upcoming Meetings</h2>
            <button className="text-sm text-primary-600 hover:text-primary-700">View calendar</button>
          </div>
          <div className="space-y-3">
            {upcomingMeetings.map((meeting) => (
              <motion.div
                key={meeting.id}
                whileHover={{ scale: 1.02 }}
                className="p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-green-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-gray-900 truncate">{meeting.title}</div>
                    <div className="text-sm text-gray-500">{meeting.time} • {meeting.location}</div>
                  </div>
                  <div className="text-xs text-gray-400">{meeting.attendees} people</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Team Members */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Team Members</h2>
          <button className="text-sm text-primary-600 hover:text-primary-700">View all</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {teamMembers.map((member) => (
            <motion.div
              key={member.id}
              whileHover={{ scale: 1.02 }}
              className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200"
            >
              <div className="relative">
                <div className="w-10 h-10 bg-primary-500 rounded-full flex items-center justify-center text-white font-medium">
                  {member.avatar}
                </div>
                <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${
                  member.status === 'online' ? 'bg-green-500' :
                  member.status === 'away' ? 'bg-yellow-500' : 'bg-gray-400'
                }`} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-medium text-gray-900 truncate">{member.name}</div>
                <div className="text-sm text-gray-500 truncate">{member.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* System Status */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="grid grid-cols-1 md:grid-cols-4 gap-4"
      >
        {[
          { title: 'System Uptime', value: '99.9%', icon: Shield, color: 'text-green-600', bg: 'bg-green-100' },
          { title: 'Response Time', value: '< 200ms', icon: Clock, color: 'text-blue-600', bg: 'bg-blue-100' },
          { title: 'Active Users', value: '247', icon: Users, color: 'text-purple-600', bg: 'bg-purple-100' },
          { title: 'Performance', value: '98%', icon: Star, color: 'text-orange-600', bg: 'bg-orange-100' },
        ].map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 + index * 0.1 }}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.title}</div>
              </div>
              <div className={`p-3 rounded-lg ${stat.bg}`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}

export default Dashboard




