// Soul Team Types
export interface Soul {
  id: string
  name: string
  type: SoulType
  element: SoulElement
  description: string
  abilities: SoulAbility[]
  isActive: boolean
  level: number
  experience: number
}

export type SoulType = 'system-architect' | 'ux-guardian' | 'content-sage' | 'performance-strategist'
export type SoulElement = 'shadow' | 'light' | 'nature' | 'fire'

export interface SoulAbility {
  id: string
  name: string
  description: string
  cooldown: number
  manaCost: number
  damage?: number
  healing?: number
  duration?: number
}

// User Types
export interface User {
  id: string
  username: string
  email: string
  firstName: string
  lastName: string
  avatar?: string
  role: UserRole
  souls: Soul[]
  isActive: boolean
  lastLogin?: Date
  createdAt: Date
  updatedAt: Date
}

export type UserRole = 'admin' | 'manager' | 'employee'

// Content Types
export interface Document {
  id: string
  title: string
  content: string
  type: DocumentType
  author: User
  isPublished: boolean
  tags: string[]
  createdAt: Date
  updatedAt: Date
  version: number
}

export type DocumentType = 'document' | 'spreadsheet' | 'presentation' | 'image' | 'video' | 'audio'

export interface Project {
  id: string
  name: string
  description: string
  status: ProjectStatus
  manager: User
  team: User[]
  startDate: Date
  endDate?: Date
  progress: number
  createdAt: Date
  updatedAt: Date
}

export type ProjectStatus = 'planning' | 'active' | 'on-hold' | 'completed' | 'cancelled'

// Meeting Types
export interface Meeting {
  id: string
  title: string
  description: string
  startTime: Date
  endTime: Date
  location: string
  organizer: User
  attendees: User[]
  status: MeetingStatus
  createdAt: Date
  updatedAt: Date
}

export type MeetingStatus = 'scheduled' | 'in-progress' | 'completed' | 'cancelled'

// Analytics Types
export interface Analytics {
  totalUsers: number
  activeUsers: number
  totalDocuments: number
  totalProjects: number
  systemPerformance: SystemPerformance
  userActivity: UserActivity[]
}

export interface SystemPerformance {
  uptime: number
  responseTime: number
  cpuUsage: number
  memoryUsage: number
  diskUsage: number
}

export interface UserActivity {
  userId: string
  action: string
  timestamp: Date
  details?: Record<string, any>
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean
  data: T
  message?: string
  errors?: string[]
}

export interface PaginatedResponse<T> {
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

// Form Types
export interface LoginForm {
  email: string
  password: string
  rememberMe: boolean
}

export interface RegisterForm {
  username: string
  email: string
  password: string
  confirmPassword: string
  firstName: string
  lastName: string
}

export interface DocumentForm {
  title: string
  content: string
  type: DocumentType
  tags: string[]
  isPublished: boolean
}

export interface ProjectForm {
  name: string
  description: string
  startDate: string
  endDate?: string
  teamIds: string[]
}

// Search Types
export interface SearchFilters {
  type?: string
  author?: string
  dateFrom?: string
  dateTo?: string
  tags?: string[]
}

export interface SearchResult {
  id: string
  title: string
  type: string
  author: string
  createdAt: Date
  relevance: number
}

// Notification Types
export interface Notification {
  id: string
  title: string
  message: string
  type: NotificationType
  isRead: boolean
  createdAt: Date
  userId: string
}

export type NotificationType = 'info' | 'success' | 'warning' | 'error'

// Theme Types
export interface Theme {
  name: string
  colors: {
    primary: string
    secondary: string
    background: string
    surface: string
    text: string
  }
}

// Soul Team Integration Types
export interface SoulTeamIntegration {
  systemArchitect: {
    security: boolean
    infrastructure: boolean
    monitoring: boolean
  }
  uxGuardian: {
    accessibility: boolean
    responsive: boolean
    userExperience: boolean
  }
  contentSage: {
    search: boolean
    organization: boolean
    collaboration: boolean
  }
  performanceStrategist: {
    optimization: boolean
    caching: boolean
    analytics: boolean
  }
}




