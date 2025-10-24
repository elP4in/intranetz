import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Calendar as CalendarIcon, 
  Plus, 
  Clock, 
  MapPin, 
  Users, 
  ChevronLeft, 
  ChevronRight,
  MoreVertical,
  Video,
  Phone
} from 'lucide-react'

export const Calendar: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [viewMode, setViewMode] = useState<'month' | 'week' | 'day'>('month')

  const meetings = [
    {
      id: 1,
      title: 'Team Standup',
      time: '10:00 AM - 10:30 AM',
      date: '2025-01-27',
      location: 'Conference Room A',
      attendees: ['John Doe', 'Jane Smith', 'Mike Johnson'],
      type: 'meeting',
      description: 'Daily team standup meeting',
    },
    {
      id: 2,
      title: 'Project Review',
      time: '2:00 PM - 3:00 PM',
      date: '2025-01-27',
      location: 'Meeting Room B',
      attendees: ['Sarah Wilson', 'Alex Brown'],
      type: 'meeting',
      description: 'Review project progress and next steps',
    },
    {
      id: 3,
      title: 'Client Call',
      time: '3:30 PM - 4:30 PM',
      date: '2025-01-27',
      location: 'Video Call',
      attendees: ['John Doe', 'Emma Davis'],
      type: 'call',
      description: 'Weekly client check-in call',
    },
    {
      id: 4,
      title: 'Soul Team Sync',
      time: '9:00 AM - 9:30 AM',
      date: '2025-01-28',
      location: 'Conference Room A',
      attendees: ['John Doe', 'Jane Smith', 'Mike Johnson', 'Sarah Wilson'],
      type: 'meeting',
      description: 'Soul Team synchronization meeting',
    },
  ]

  const getCurrentMonthMeetings = () => {
    const currentMonth = currentDate.getMonth()
    const currentYear = currentDate.getFullYear()
    
    return meetings.filter(meeting => {
      const meetingDate = new Date(meeting.date)
      return meetingDate.getMonth() === currentMonth && meetingDate.getFullYear() === currentYear
    })
  }

  const getTodayMeetings = () => {
    const today = new Date().toISOString().split('T')[0]
    return meetings.filter(meeting => meeting.date === today)
  }

  const getUpcomingMeetings = () => {
    const today = new Date()
    return meetings.filter(meeting => new Date(meeting.date) > today).slice(0, 5)
  }

  const formatTime = (timeString: string) => {
    return timeString.split(' - ')[0]
  }

  const getMeetingIcon = (type: string) => {
    switch (type) {
      case 'meeting': return CalendarIcon
      case 'call': return Video
      default: return CalendarIcon
    }
  }

  const getMeetingColor = (type: string) => {
    switch (type) {
      case 'meeting': return 'bg-blue-100 text-blue-800'
      case 'call': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Calendar</h1>
          <p className="text-gray-600">Manage your meetings and events</p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="btn-primary flex items-center space-x-2">
            <Plus className="w-4 h-4" />
            <span>New Event</span>
          </button>
        </div>
      </div>

      {/* Calendar Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { title: 'Today\'s Meetings', value: getTodayMeetings().length, icon: CalendarIcon, color: 'text-blue-600', bg: 'bg-blue-100' },
          { title: 'This Week', value: meetings.filter(m => {
            const meetingDate = new Date(m.date)
            const today = new Date()
            const weekStart = new Date(today.setDate(today.getDate() - today.getDay()))
            const weekEnd = new Date(weekStart.getTime() + 6 * 24 * 60 * 60 * 1000)
            return meetingDate >= weekStart && meetingDate <= weekEnd
          }).length, icon: Clock, color: 'text-green-600', bg: 'bg-green-100' },
          { title: 'This Month', value: getCurrentMonthMeetings().length, icon: CalendarIcon, color: 'text-purple-600', bg: 'bg-purple-100' },
          { title: 'Upcoming', value: getUpcomingMeetings().length, icon: Clock, color: 'text-orange-600', bg: 'bg-orange-100' },
        ].map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-lg shadow-sm border border-gray-200 p-6"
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
      </div>

      {/* Calendar View Toggle */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h2 className="text-lg font-semibold text-gray-900">
              {currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
            </h2>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1))}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => setCurrentDate(new Date())}
                className="px-3 py-1 text-sm bg-primary-100 text-primary-700 rounded-lg hover:bg-primary-200"
              >
                Today
              </button>
              <button
                onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1))}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            {(['month', 'week', 'day'] as const).map(mode => (
              <button
                key={mode}
                onClick={() => setViewMode(mode)}
                className={`px-3 py-1 text-sm rounded-lg transition-colors duration-200 ${
                  viewMode === mode 
                    ? 'bg-primary-100 text-primary-700' 
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {mode.charAt(0).toUpperCase() + mode.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Calendar Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Meetings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 bg-white rounded-lg shadow-sm border border-gray-200 p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Today's Meetings</h2>
            <span className="text-sm text-gray-500">{getTodayMeetings().length} meetings</span>
          </div>
          
          <div className="space-y-4">
            {getTodayMeetings().length > 0 ? (
              getTodayMeetings().map((meeting, index) => {
                const MeetingIcon = getMeetingIcon(meeting.type)
                return (
                  <motion.div
                    key={meeting.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className="flex items-center space-x-4 p-4 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                  >
                    <div className="flex-shrink-0">
                      <div className={`p-3 rounded-lg ${getMeetingColor(meeting.type)}`}>
                        <MeetingIcon className="w-5 h-5" />
                      </div>
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold text-gray-900">{meeting.title}</h3>
                        <button className="p-1 hover:bg-gray-100 rounded">
                          <MoreVertical className="w-4 h-4 text-gray-400" />
                        </button>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{meeting.description}</p>
                      
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <div className="flex items-center space-x-1">
                          <Clock className="w-4 h-4" />
                          <span>{formatTime(meeting.time)}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          {meeting.location === 'Video Call' ? (
                            <Video className="w-4 h-4" />
                          ) : (
                            <MapPin className="w-4 h-4" />
                          )}
                          <span>{meeting.location}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Users className="w-4 h-4" />
                          <span>{meeting.attendees.length} people</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )
              })
            ) : (
              <div className="text-center py-8">
                <CalendarIcon className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No meetings today</h3>
                <p className="text-gray-600">You have a free day! Enjoy your time.</p>
              </div>
            )}
          </div>
        </motion.div>

        {/* Upcoming Meetings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-lg shadow-sm border border-gray-200 p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Upcoming</h2>
            <button className="text-sm text-primary-600 hover:text-primary-700">View all</button>
          </div>
          
          <div className="space-y-3">
            {getUpcomingMeetings().map((meeting, index) => {
              const MeetingIcon = getMeetingIcon(meeting.type)
              return (
                <motion.div
                  key={meeting.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                >
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg ${getMeetingColor(meeting.type)}`}>
                      <MeetingIcon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-gray-900 truncate">{meeting.title}</div>
                      <div className="text-sm text-gray-500">{meeting.time}</div>
                      <div className="text-xs text-gray-400">{meeting.date}</div>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white rounded-lg shadow-sm border border-gray-200 p-6"
      >
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { title: 'Schedule Meeting', description: 'Create a new meeting', icon: CalendarIcon, color: 'text-blue-600', bg: 'bg-blue-100' },
            { title: 'Video Call', description: 'Start a video conference', icon: Video, color: 'text-green-600', bg: 'bg-green-100' },
            { title: 'Phone Call', description: 'Schedule a phone call', icon: Phone, color: 'text-purple-600', bg: 'bg-purple-100' },
          ].map((action, index) => (
            <motion.button
              key={action.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`p-4 rounded-lg ${action.bg} hover:shadow-md transition-all duration-200 text-left`}
            >
              <div className="flex items-center space-x-3 mb-2">
                <action.icon className={`w-5 h-5 ${action.color}`} />
                <span className={`font-medium ${action.color}`}>{action.title}</span>
              </div>
              <p className="text-sm text-gray-600">{action.description}</p>
            </motion.button>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

export default Calendar




