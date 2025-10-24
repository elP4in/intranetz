import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  FolderOpen, 
  Plus, 
  Search, 
  Filter, 
  Calendar,
  User,
  TrendingUp,
  Clock,
  CheckCircle,
  AlertCircle,
  Pause,
  Play,
  MoreVertical
} from 'lucide-react'

export const Projects: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('all')

  const projects = [
    {
      id: 1,
      name: 'Intranet Redesign',
      description: 'Complete redesign of the company intranet with modern UI/UX',
      status: 'active',
      progress: 75,
      manager: 'John Doe',
      team: ['Jane Smith', 'Mike Johnson', 'Sarah Wilson'],
      startDate: '2024-01-15',
      endDate: '2024-03-15',
      priority: 'high',
      tasks: { completed: 15, total: 20 },
    },
    {
      id: 2,
      name: 'Security Audit',
      description: 'Comprehensive security audit of all systems and infrastructure',
      status: 'planning',
      progress: 25,
      manager: 'Alex Brown',
      team: ['Emma Davis', 'Tom Wilson'],
      startDate: '2024-02-01',
      endDate: '2024-02-28',
      priority: 'high',
      tasks: { completed: 5, total: 20 },
    },
    {
      id: 3,
      name: 'Mobile App Development',
      description: 'Development of mobile application for employee access',
      status: 'on-hold',
      progress: 40,
      manager: 'Sarah Wilson',
      team: ['John Doe', 'Jane Smith'],
      startDate: '2024-01-01',
      endDate: '2024-04-01',
      priority: 'medium',
      tasks: { completed: 8, total: 20 },
    },
    {
      id: 4,
      name: 'Data Migration',
      description: 'Migration of legacy data to new systems',
      status: 'completed',
      progress: 100,
      manager: 'Mike Johnson',
      team: ['Alex Brown', 'Emma Davis'],
      startDate: '2023-12-01',
      endDate: '2024-01-15',
      priority: 'low',
      tasks: { completed: 20, total: 20 },
    },
  ]

  const statusOptions = [
    { id: 'all', name: 'All Projects', count: projects.length },
    { id: 'active', name: 'Active', count: projects.filter(p => p.status === 'active').length },
    { id: 'planning', name: 'Planning', count: projects.filter(p => p.status === 'planning').length },
    { id: 'on-hold', name: 'On Hold', count: projects.filter(p => p.status === 'on-hold').length },
    { id: 'completed', name: 'Completed', count: projects.filter(p => p.status === 'completed').length },
  ]

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <Play className="w-4 h-4 text-green-600" />
      case 'planning': return <Clock className="w-4 h-4 text-blue-600" />
      case 'on-hold': return <Pause className="w-4 h-4 text-yellow-600" />
      case 'completed': return <CheckCircle className="w-4 h-4 text-green-600" />
      default: return <AlertCircle className="w-4 h-4 text-gray-600" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800'
      case 'planning': return 'bg-blue-100 text-blue-800'
      case 'on-hold': return 'bg-yellow-100 text-yellow-800'
      case 'completed': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800'
      case 'medium': return 'bg-yellow-100 text-yellow-800'
      case 'low': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         project.manager.toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesStatus = selectedStatus === 'all' || project.status === selectedStatus
    
    return matchesSearch && matchesStatus
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Projects</h1>
          <p className="text-gray-600">Manage and track your projects</p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="btn-primary flex items-center space-x-2">
            <Plus className="w-4 h-4" />
            <span>New Project</span>
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { title: 'Total Projects', value: projects.length, icon: FolderOpen, color: 'text-blue-600', bg: 'bg-blue-100' },
          { title: 'Active', value: projects.filter(p => p.status === 'active').length, icon: Play, color: 'text-green-600', bg: 'bg-green-100' },
          { title: 'Completed', value: projects.filter(p => p.status === 'completed').length, icon: CheckCircle, color: 'text-gray-600', bg: 'bg-gray-100' },
          { title: 'On Hold', value: projects.filter(p => p.status === 'on-hold').length, icon: Pause, color: 'text-yellow-600', bg: 'bg-yellow-100' },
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
                placeholder="Search projects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Status Filter */}
          <div className="flex items-center space-x-3">
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              {statusOptions.map(option => (
                <option key={option.id} value={option.id}>
                  {option.name} ({option.count})
                </option>
              ))}
            </select>

            <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Filter className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredProjects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200"
          >
            {/* Project Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                  <FolderOpen className="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{project.name}</h3>
                  <div className="flex items-center space-x-2 mt-1">
                    {getStatusIcon(project.status)}
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}>
                      {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
                    </span>
                  </div>
                </div>
              </div>
              <button className="p-1 hover:bg-gray-100 rounded">
                <MoreVertical className="w-4 h-4 text-gray-400" />
              </button>
            </div>

            {/* Project Description */}
            <p className="text-sm text-gray-600 mb-4 line-clamp-2">{project.description}</p>

            {/* Progress Bar */}
            <div className="mb-4">
              <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                <span>Progress</span>
                <span>{project.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${project.progress}%` }}
                />
              </div>
            </div>

            {/* Project Details */}
            <div className="space-y-3">
              {/* Manager */}
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <User className="w-4 h-4" />
                <span>Manager: {project.manager}</span>
              </div>

              {/* Team */}
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <div className="flex -space-x-2">
                  {project.team.slice(0, 3).map((member, idx) => (
                    <div key={idx} className="w-6 h-6 bg-primary-500 rounded-full flex items-center justify-center text-white text-xs font-medium">
                      {member.charAt(0)}
                    </div>
                  ))}
                  {project.team.length > 3 && (
                    <div className="w-6 h-6 bg-gray-300 rounded-full flex items-center justify-center text-gray-600 text-xs font-medium">
                      +{project.team.length - 3}
                    </div>
                  )}
                </div>
                <span>{project.team.length} team members</span>
              </div>

              {/* Dates */}
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Calendar className="w-4 h-4" />
                <span>{project.startDate} - {project.endDate}</span>
              </div>

              {/* Tasks */}
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <CheckCircle className="w-4 h-4" />
                <span>{project.tasks.completed}/{project.tasks.total} tasks completed</span>
              </div>

              {/* Priority */}
              <div className="flex items-center justify-between">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(project.priority)}`}>
                  {project.priority.charAt(0).toUpperCase() + project.priority.slice(1)} Priority
                </span>
                <button className="text-sm text-primary-600 hover:text-primary-700">
                  View Details
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Empty State */}
      {filteredProjects.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <FolderOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No projects found</h3>
          <p className="text-gray-600 mb-6">Try adjusting your search or filters</p>
          <button className="btn-primary">Create your first project</button>
        </motion.div>
      )}
    </div>
  )
}

export default Projects




