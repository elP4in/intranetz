import React from 'react'
import { motion } from 'framer-motion'
import { Soul } from '@types'
import { Shield, Eye, BookOpen, Zap, Star, TrendingUp } from 'lucide-react'

interface SoulCardProps {
  soul: Soul
  isActive?: boolean
  onClick?: () => void
  className?: string
}

const soulIcons = {
  'system-architect': Shield,
  'ux-guardian': Eye,
  'content-sage': BookOpen,
  'performance-strategist': Zap,
}

const soulColors = {
  'system-architect': 'soul-shadow',
  'ux-guardian': 'soul-light',
  'content-sage': 'soul-nature',
  'performance-strategist': 'soul-fire',
}

const soulGradients = {
  'system-architect': 'from-soul-shadow/10 to-soul-shadow/5',
  'ux-guardian': 'from-soul-light/10 to-soul-light/5',
  'content-sage': 'from-soul-nature/10 to-soul-nature/5',
  'performance-strategist': 'from-soul-fire/10 to-soul-fire/5',
}

export const SoulCard: React.FC<SoulCardProps> = ({
  soul,
  isActive = false,
  onClick,
  className = '',
}) => {
  const Icon = soulIcons[soul.type]
  const colorClass = soulColors[soul.type]
  const gradientClass = soulGradients[soul.type]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`
        relative overflow-hidden rounded-xl border-2 transition-all duration-300 cursor-pointer
        ${isActive 
          ? `border-${colorClass} bg-gradient-to-br ${gradientClass} shadow-lg` 
          : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-md'
        }
        ${className}
      `}
    >
      {/* Soul Element Background */}
      <div className={`absolute inset-0 bg-gradient-to-br ${gradientClass} opacity-5`} />
      
      {/* Active Indicator */}
      {isActive && (
        <div className="absolute top-3 right-3">
          <Star className="w-5 h-5 text-yellow-500 fill-current" />
        </div>
      )}
      
      {/* Soul Level Badge */}
      <div className="absolute top-3 left-3">
        <div className={`px-2 py-1 rounded-full text-xs font-semibold bg-${colorClass} text-white`}>
          Lv. {soul.level}
        </div>
      </div>
      
      {/* Soul Content */}
      <div className="relative p-6">
        {/* Soul Icon */}
        <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4">
          <div className={`p-4 rounded-full bg-${colorClass}/10`}>
            <Icon className={`w-8 h-8 text-${colorClass}`} />
          </div>
        </div>
        
        {/* Soul Name */}
        <h3 className="text-lg font-semibold text-gray-900 text-center mb-2">
          {soul.name}
        </h3>
        
        {/* Soul Description */}
        <p className="text-sm text-gray-600 text-center mb-4 line-clamp-2">
          {soul.description}
        </p>
        
        {/* Soul Stats */}
        <div className="space-y-2">
          {/* Experience Bar */}
          <div className="flex items-center justify-between text-xs text-gray-500">
            <span>Experience</span>
            <span>{soul.experience}/1000</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className={`bg-${colorClass} h-2 rounded-full transition-all duration-300`}
              style={{ width: `${(soul.experience / 1000) * 100}%` }}
            />
          </div>
          
          {/* Soul Status */}
          <div className="flex items-center justify-center space-x-2 text-xs">
            <div className={`w-2 h-2 rounded-full ${soul.isActive ? 'bg-green-500' : 'bg-gray-400'}`} />
            <span className={soul.isActive ? 'text-green-600' : 'text-gray-500'}>
              {soul.isActive ? 'Active' : 'Inactive'}
            </span>
          </div>
        </div>
        
        {/* Soul Abilities Preview */}
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
            <span>Abilities</span>
            <span>{soul.abilities.length}</span>
          </div>
          <div className="flex flex-wrap gap-1">
            {soul.abilities.slice(0, 3).map((ability) => (
              <div
                key={ability.id}
                className={`px-2 py-1 rounded text-xs bg-${colorClass}/10 text-${colorClass}`}
              >
                {ability.name}
              </div>
            ))}
            {soul.abilities.length > 3 && (
              <div className="px-2 py-1 rounded text-xs bg-gray-100 text-gray-500">
                +{soul.abilities.length - 3}
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Hover Effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
    </motion.div>
  )
}

export default SoulCard




