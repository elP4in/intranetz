import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SoulCard } from './SoulCard'
import { Soul, SoulTeamIntegration } from '@types'
import { systemArchitect, uxGuardian, contentSage, performanceStrategist, checkSoulTeamSynergy, calculateSoulTeamPower } from '@souls'
import { Users, Zap, Shield, Eye, BookOpen, TrendingUp, Star } from 'lucide-react'

interface SoulTeamProps {
  souls: Soul[]
  onSoulToggle: (soulId: string) => void
  className?: string
}

export const SoulTeam: React.FC<SoulTeamProps> = ({
  souls,
  onSoulToggle,
  className = '',
}) => {
  const [selectedSoul, setSelectedSoul] = useState<Soul | null>(null)
  const [showSynergies, setShowSynergies] = useState(false)

  const allSouls = [systemArchitect, uxGuardian, contentSage, performanceStrategist]
  const activeSouls = allSouls.filter(soul => souls.some(s => s.id === soul.id))
  const synergies = checkSoulTeamSynergy(activeSouls)
  const teamPower = calculateSoulTeamPower(activeSouls)

  const soulIcons = {
    'system-architect': Shield,
    'ux-guardian': Eye,
    'content-sage': BookOpen,
    'performance-strategist': Zap,
  }

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Soul Team Header */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Soul Team</h2>
        <p className="text-gray-600">Your specialized intranet team</p>
      </div>

      {/* Team Power Level */}
      <div className="bg-gradient-to-r from-primary-50 to-primary-100 rounded-lg p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-primary-500 rounded-lg">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Team Power</h3>
              <p className="text-sm text-gray-600">Combined soul strength</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-primary-600">{teamPower}</div>
            <div className="text-xs text-gray-500">Power Level</div>
          </div>
        </div>
      </div>

      {/* Soul Team Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {allSouls.map((soul) => {
          const isActive = souls.some(s => s.id === soul.id)
          const Icon = soulIcons[soul.type]
          
          return (
            <motion.div
              key={soul.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              <SoulCard
                soul={soul}
                isActive={isActive}
                onClick={() => onSoulToggle(soul.id)}
                className="h-full"
              />
            </motion.div>
          )
        })}
      </div>

      {/* Active Souls Count */}
      <div className="flex items-center justify-center space-x-4 text-sm text-gray-600">
        <div className="flex items-center space-x-2">
          <Users className="w-4 h-4" />
          <span>{activeSouls.length} / 4 Souls Active</span>
        </div>
        {activeSouls.length === 4 && (
          <div className="flex items-center space-x-2 text-green-600">
            <Star className="w-4 h-4" />
            <span>Complete Team!</span>
          </div>
        )}
      </div>

      {/* Synergies */}
      {synergies.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-4"
        >
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-gray-900">Team Synergies</h3>
            <button
              onClick={() => setShowSynergies(!showSynergies)}
              className="text-sm text-primary-600 hover:text-primary-700"
            >
              {showSynergies ? 'Hide' : 'Show'} Details
            </button>
          </div>
          
          <div className="space-y-2">
            {synergies.map((synergy, index) => (
              <div key={index} className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-gray-900">{synergy.name}</div>
                  <div className="text-sm text-gray-600">{synergy.description}</div>
                </div>
                <div className="text-sm font-semibold text-green-600">
                  {synergy.bonus}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Soul Details Modal */}
      <AnimatePresence>
        {selectedSoul && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
            onClick={() => setSelectedSoul(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-lg p-6 max-w-md w-full max-h-[80vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">{selectedSoul.name}</h3>
                <button
                  onClick={() => setSelectedSoul(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ×
                </button>
              </div>
              
              <div className="space-y-4">
                <p className="text-gray-600">{selectedSoul.description}</p>
                
                <div>
                  <h4 className="font-medium mb-2">Abilities</h4>
                  <div className="space-y-2">
                    {selectedSoul.abilities.map((ability) => (
                      <div key={ability.id} className="p-3 bg-gray-50 rounded-lg">
                        <div className="font-medium text-sm">{ability.name}</div>
                        <div className="text-xs text-gray-600">{ability.description}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default SoulTeam




