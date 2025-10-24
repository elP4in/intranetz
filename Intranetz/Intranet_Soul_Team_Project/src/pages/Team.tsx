import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Users, 
  Search, 
  Filter, 
  Plus, 
  Mail, 
  Phone, 
  MapPin,
  Calendar,
  Shield,
  Eye,
  BookOpen,
  Zap,
  MoreVertical,
  UserPlus,
  Settings
} from 'lucide-react'

export const Team: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedDepartment, setSelectedDepartment] = useState('all')

  const teamMembers = [
    {
      id: 1,
      name: 'John Doe',
      role: 'System Architect',
      department: 'IT',
      email: 'john@company.com',
      phone: '+1 (555) 123-4567',
      location: 'New York, NY',
      avatar: 'JD',
      status: 'online',
      soul: 'system-architect',
      joinDate: '2023-01-15',
      skills: ['Security', 'Infrastructure', 'DevOps'],
    },
    {
      id: 2,
      name: 'Jane Smith',
      role: 'UX Guardian',
      department: 'Design',
      email: 'jane@company.com',
      phone: '+1 (555) 234-5678',
      location: 'San Francisco, CA',
      avatar: 'JS',
      status: 'online',
      soul: 'ux-guardian',
      joinDate: '2023-02-01',
      skills: ['UI/UX', 'Research', 'Accessibility'],
    },
    {
      id: 3,
      name: 'Mike Johnson',
      role: 'Content Sage',
      department: 'Content',
      email: 'mike@company.com',
      phone: '+1 (555) 345-6789',
      location: 'Austin, TX',
      avatar: 'MJ',
      status: 'away',
      soul: 'content-sage',
      joinDate: '2023-01-20',
      skills: ['Content Strategy', 'SEO', 'Analytics'],
    },
    {
      id: 4,
      name: 'Sarah Wilson',
      role: 'Performance Strategist',
      department: 'Engineering',
      email: 'sarah@company.com',
      phone: '+1 (555) 456-7890',
      location: 'Seattle, WA',
      avatar: 'SW',
      status: 'offline',
      soul: 'performance-strategist',
      joinDate: '2023-03-01',
      skills: ['Performance', 'Optimization', 'Monitoring'],
    },
    {
      id: 5,
      name: 'Alex Brown',
      role: 'Security Specialist',
      department: 'IT',
      email: 'alex@company.com',
      phone: '+1 (555) 567-8901',
      location: 'Boston, MA',
      avatar: 'AB',
      status: 'online',
      soul: 'system-architect',
      joinDate: '2023-02-15',
      skills: ['Security', 'Compliance', 'Risk Management'],
    },
    {
      id: 6,
      name: 'Emma Davis',
      role: 'UX Researcher',
      department: 'Design',
      email: 'emma@company.com',
      phone: '+1 (555) 678-9012',
      location: 'Chicago, IL',
      avatar: 'ED',
      status: 'away',
      soul: 'ux-guardian',
      joinDate: '2023-03-15',
      skills: ['User Research', 'Testing', 'Analytics'],
    },
  ]

  const departments = [
    { id: 'all', name: 'All Departments', count: teamMembers.length },
    { id: 'IT', name: 'IT', count: teamMembers.filter(m => m.department === 'IT').length },
    { id: 'Design', name: 'Design', count: teamMembers.filter(m => m.department === 'Design').length },
    { id: 'Content', name: 'Content', count: teamMembers.filter(m => m.department === 'Content').length },
    { id: 'Engineering', name: 'Engineering', count: teamMembers.filter(m => m.department === 'Engineering').length },
  ]

  const getSoulIcon = (soul: string) => {
    switch (soul) {
      case 'system-architect': return Shield
      case 'ux-guardian': return Eye
      case 'content-sage': return BookOpen
      case 'performance-strategist': return Zap
      default: return Users
    }
  }

  const getSoulColor = (soul: string) => {
    switch (soul) {
      case 'system-architect': return 'text-soul-shadow bg-soul-shadow/10'
      case 'ux-guardian': return 'text-soul-light bg-soul-light/10'
      case 'content-sage': return 'text-soul-nature bg-soul-nature/10'
      case 'performance-strategist': return 'text-soul-fire bg-soul-fire/10'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'bg-green-500'
      case 'away': return 'bg-yellow-500'
      case 'offline': return 'bg-gray-400'
      default: return 'bg-gray-400'
    }
  }

  const filteredMembers = teamMembers.filter(member => {
    const matchesSearch = member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         member.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         member.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         member.email.toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesDepartment = selectedDepartment === 'all' || member.department === selectedDepartment
    
    return matchesSearch && matchesDepartment
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Team</h1>
          <p className="text-gray-600">Manage your team members and their roles</p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="btn-secondary flex items-center space-x-2">
            <UserPlus className="w-4 h-4" />
            <span>Invite Member</span>
          </button>
          <button className="btn-primary flex items-center space-x-2">
            <Plus className="w-4 h-4" />
            <span>Add Member</span>
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { title: 'Total Members', value: teamMembers.length, icon: Users, color: 'text-blue-600', bg: 'bg-blue-100' },
          { title: 'Online', value: teamMembers.filter(m => m.status === 'online').length, icon: Users, color: 'text-green-600', bg: 'bg-green-100' },
          { title: 'Departments', value: departments.length - 1, icon: Users, color: 'text-purple-600', bg: 'bg-purple-100' },
          { title: 'Soul Team', value: 4, icon: Shield, color: 'text-orange-600', bg: 'bg-orange-100' },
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

      {/* Search and Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search team members..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Department Filter */}
          <div className="flex items-center space-x-3">
            <select
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              {departments.map(dept => (
                <option key={dept.id} value={dept.id}>
                  {dept.name} ({dept.count})
                </option>
              ))}
            </select>

            <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Filter className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Team Members Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMembers.map((member, index) => {
          const SoulIcon = getSoulIcon(member.soul)
          const soulColorClass = getSoulColor(member.soul)
          
          return (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200"
            >
              {/* Member Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <div className="w-12 h-12 bg-primary-500 rounded-full flex items-center justify-center text-white font-medium">
                      {member.avatar}
                    </div>
                    <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${getStatusColor(member.status)}`} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{member.name}</h3>
                    <p className="text-sm text-gray-600">{member.role}</p>
                  </div>
                </div>
                <button className="p-1 hover:bg-gray-100 rounded">
                  <MoreVertical className="w-4 h-4 text-gray-400" />
                </button>
              </div>

              {/* Soul Team Badge */}
              <div className="flex items-center space-x-2 mb-4">
                <div className={`p-2 rounded-lg ${soulColorClass}`}>
                  <SoulIcon className="w-4 h-4" />
                </div>
                <span className="text-sm font-medium text-gray-700">{member.department}</span>
              </div>

              {/* Contact Info */}
              <div className="space-y-2 mb-4">
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Mail className="w-4 h-4" />
                  <span className="truncate">{member.email}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Phone className="w-4 h-4" />
                  <span>{member.phone}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <MapPin className="w-4 h-4" />
                  <span>{member.location}</span>
                </div>
              </div>

              {/* Skills */}
              <div className="mb-4">
                <div className="text-sm font-medium text-gray-700 mb-2">Skills</div>
                <div className="flex flex-wrap gap-1">
                  {member.skills.map(skill => (
                    <span key={skill} className="px-2 py-1 bg-gray-100 text-xs rounded">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Join Date */}
              <div className="flex items-center justify-between text-sm text-gray-500">
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4" />
                  <span>Joined {new Date(member.joinDate).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <button className="p-1 hover:bg-gray-100 rounded">
                    <Mail className="w-4 h-4 text-gray-400" />
                  </button>
                  <button className="p-1 hover:bg-gray-100 rounded">
                    <Settings className="w-4 h-4 text-gray-400" />
                  </button>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Empty State */}
      {filteredMembers.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No team members found</h3>
          <p className="text-gray-600 mb-6">Try adjusting your search or filters</p>
          <button className="btn-primary">Add your first team member</button>
        </motion.div>
      )}
    </div>
  )
}

export default Team




