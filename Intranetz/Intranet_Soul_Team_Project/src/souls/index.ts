import { Soul, SoulAbility } from '@types'

// System Architect (I-SYSTEM-001) - Infrastructure & Security
export const systemArchitect: Soul = {
  id: 'I-SYSTEM-001',
  name: 'The System Architect',
  type: 'system-architect',
  element: 'shadow',
  description: 'Master of infrastructure, security, and system architecture. Ensures robust, scalable, and secure systems.',
  isActive: true,
  level: 1,
  experience: 0,
  abilities: [
    {
      id: 'secure-architecture',
      name: 'Secure Architecture',
      description: 'Design bulletproof system architecture with built-in security',
      cooldown: 0,
      manaCost: 0,
    },
    {
      id: 'data-encryption',
      name: 'Data Encryption',
      description: 'Implement end-to-end encryption for all data transmission',
      cooldown: 0,
      manaCost: 0,
    },
    {
      id: 'access-control',
      name: 'Access Control',
      description: 'Create sophisticated user permission systems',
      cooldown: 0,
      manaCost: 0,
    },
    {
      id: 'backup-systems',
      name: 'Backup Systems',
      description: 'Automated backup and disaster recovery',
      cooldown: 0,
      manaCost: 0,
    },
    {
      id: 'performance-monitoring',
      name: 'Performance Monitoring',
      description: 'Real-time system health monitoring',
      cooldown: 0,
      manaCost: 0,
    },
  ],
}

// UX Guardian (I-UX-001) - User Experience & Interface Design
export const uxGuardian: Soul = {
  id: 'I-UX-001',
  name: 'The UX Guardian',
  type: 'ux-guardian',
  element: 'light',
  description: 'Protector of user experience, ensuring intuitive, accessible, and beautiful interfaces.',
  isActive: true,
  level: 1,
  experience: 0,
  abilities: [
    {
      id: 'user-research',
      name: 'User Research',
      description: 'Deep understanding of user needs and behaviors',
      cooldown: 0,
      manaCost: 0,
    },
    {
      id: 'interface-design',
      name: 'Interface Design',
      description: 'Create beautiful, functional user interfaces',
      cooldown: 0,
      manaCost: 0,
    },
    {
      id: 'usability-testing',
      name: 'Usability Testing',
      description: 'Identify and fix usability issues',
      cooldown: 0,
      manaCost: 0,
    },
    {
      id: 'accessibility',
      name: 'Accessibility',
      description: 'Ensure interfaces work for users with disabilities',
      cooldown: 0,
      manaCost: 0,
    },
    {
      id: 'responsive-design',
      name: 'Responsive Design',
      description: 'Create interfaces that work on all devices',
      cooldown: 0,
      manaCost: 0,
    },
  ],
}

// Content Sage (I-CONTENT-001) - Content Management & Integration
export const contentSage: Soul = {
  id: 'I-CONTENT-001',
  name: 'The Content Sage',
  type: 'content-sage',
  element: 'nature',
  description: 'Master of content management, information architecture, and data integration.',
  isActive: true,
  level: 1,
  experience: 0,
  abilities: [
    {
      id: 'content-strategy',
      name: 'Content Strategy',
      description: 'Develop comprehensive content strategies',
      cooldown: 0,
      manaCost: 0,
    },
    {
      id: 'information-architecture',
      name: 'Information Architecture',
      description: 'Design logical content organization',
      cooldown: 0,
      manaCost: 0,
    },
    {
      id: 'content-management',
      name: 'Content Management',
      description: 'Implement and manage CMS systems',
      cooldown: 0,
      manaCost: 0,
    },
    {
      id: 'search-optimization',
      name: 'Search Optimization',
      description: 'Create powerful search and discovery systems',
      cooldown: 0,
      manaCost: 0,
    },
    {
      id: 'content-integration',
      name: 'Content Integration',
      description: 'Connect various content sources and systems',
      cooldown: 0,
      manaCost: 0,
    },
  ],
}

// Performance Strategist (I-PERFORMANCE-001) - Performance & Innovation
export const performanceStrategist: Soul = {
  id: 'I-PERFORMANCE-001',
  name: 'The Performance Strategist',
  type: 'performance-strategist',
  element: 'fire',
  description: 'Master of performance optimization, scalability, and innovation.',
  isActive: true,
  level: 1,
  experience: 0,
  abilities: [
    {
      id: 'performance-optimization',
      name: 'Performance Optimization',
      description: 'Optimize system speed and efficiency',
      cooldown: 0,
      manaCost: 0,
    },
    {
      id: 'scalability-planning',
      name: 'Scalability Planning',
      description: 'Design systems that scale with growth',
      cooldown: 0,
      manaCost: 0,
    },
    {
      id: 'caching-strategies',
      name: 'Caching Strategies',
      description: 'Implement intelligent caching systems',
      cooldown: 0,
      manaCost: 0,
    },
    {
      id: 'load-balancing',
      name: 'Load Balancing',
      description: 'Distribute load across multiple servers',
      cooldown: 0,
      manaCost: 0,
    },
    {
      id: 'monitoring-systems',
      name: 'Monitoring Systems',
      description: 'Implement comprehensive performance monitoring',
      cooldown: 0,
      manaCost: 0,
    },
  ],
}

// Soul Team Collection
export const soulTeam = [
  systemArchitect,
  uxGuardian,
  contentSage,
  performanceStrategist,
]

// Soul Team Synergies
export const soulTeamSynergies = {
  'system-architect-ux-guardian': {
    name: 'Secure UX',
    description: 'Sichere, benutzerfreundliche Oberflächen',
    bonus: '+25% Security, +25% User Satisfaction',
  },
  'content-sage-performance-strategist': {
    name: 'Dynamic Content',
    description: 'Schnelle, gut organisierte Content-Bereitstellung',
    bonus: '+25% Content Performance, +25% Search Speed',
  },
  'system-architect-content-sage': {
    name: 'Integrated Systems',
    description: 'Sichere, integrierte Content-Verwaltung',
    bonus: '+25% System Integration, +25% Content Security',
  },
  'ux-guardian-performance-strategist': {
    name: 'Responsive Performance',
    description: 'Schnelle, responsive Benutzererfahrungen',
    bonus: '+25% User Experience, +25% Performance',
  },
  'all-souls': {
    name: 'Ultimate Intranet Mastery',
    description: 'Perfekte Balance zwischen Sicherheit, Benutzerfreundlichkeit, Content und Performance',
    bonus: '+50% All Stats, +100% Team Synergy',
  },
}

// Soul Team Abilities
export const getSoulTeamAbilities = (souls: Soul[]) => {
  const abilities = souls.flatMap(soul => soul.abilities)
  return abilities
}

// Soul Team Synergy Check
export const checkSoulTeamSynergy = (souls: Soul[]) => {
  const soulTypes = souls.map(soul => soul.type)
  const uniqueTypes = [...new Set(soulTypes)]
  
  if (uniqueTypes.length === 4) {
    return soulTeamSynergies['all-souls']
  }
  
  // Check for specific synergies
  const synergies = []
  if (soulTypes.includes('system-architect') && soulTypes.includes('ux-guardian')) {
    synergies.push(soulTeamSynergies['system-architect-ux-guardian'])
  }
  if (soulTypes.includes('content-sage') && soulTypes.includes('performance-strategist')) {
    synergies.push(soulTeamSynergies['content-sage-performance-strategist'])
  }
  if (soulTypes.includes('system-architect') && soulTypes.includes('content-sage')) {
    synergies.push(soulTeamSynergies['system-architect-content-sage'])
  }
  if (soulTypes.includes('ux-guardian') && soulTypes.includes('performance-strategist')) {
    synergies.push(soulTeamSynergies['ux-guardian-performance-strategist'])
  }
  
  return synergies
}

// Soul Team Power Level
export const calculateSoulTeamPower = (souls: Soul[]) => {
  const basePower = souls.reduce((total, soul) => total + soul.level * 10, 0)
  const synergyBonus = checkSoulTeamSynergy(souls).length * 25
  return basePower + synergyBonus
}




