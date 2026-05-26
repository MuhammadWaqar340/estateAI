import { users } from './users'

export const teamMembers = users.map((user, index) => ({
  ...user,
  leadsAssigned: [12, 18, 15, 8][index] || 10,
  dealsClosed: [5, 8, 6, 3][index] || 4,
  conversionRate: [28, 32, 25, 22][index] || 24,
  performance: [92, 88, 85, 78][index] || 80,
  permissions: user.role === 'Admin'
    ? ['all']
    : user.role === 'Manager'
      ? ['leads', 'properties', 'analytics', 'team']
      : ['leads', 'properties', 'chat'],
  status: 'active',
  joinedAt: ['2025-01-15', '2025-03-20', '2025-06-10', '2024-11-01'][index],
}))

export const permissionsList = [
  { id: 'all', label: 'Full Access', description: 'Complete platform access' },
  { id: 'leads', label: 'Leads Management', description: 'View and manage leads' },
  { id: 'properties', label: 'Properties', description: 'Manage property listings' },
  { id: 'analytics', label: 'Analytics', description: 'View reports and analytics' },
  { id: 'chat', label: 'AI Chat', description: 'Use AI assistant' },
  { id: 'team', label: 'Team Management', description: 'Manage team members' },
  { id: 'settings', label: 'Settings', description: 'Modify platform settings' },
]
