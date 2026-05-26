export const NAV_ITEMS = [
  { label: 'Dashboard', path: '/dashboard', icon: 'LayoutDashboard' },
  { label: 'AI Chat', path: '/dashboard/chat', icon: 'MessageSquare' },
  { label: 'Properties', path: '/dashboard/properties', icon: 'Building2' },
  { label: 'Leads', path: '/dashboard/leads', icon: 'Users' },
  { label: 'Analytics', path: '/dashboard/analytics', icon: 'BarChart3' },
  { label: 'Team', path: '/dashboard/team', icon: 'UserCog' },
  { label: 'Settings', path: '/dashboard/settings', icon: 'Settings' },
]

export const LEAD_STATUSES = ['Hot', 'Warm', 'Cold', 'Closed']

export const PROPERTY_TYPES = ['House', 'Apartment', 'Villa', 'Plot', 'Commercial']

export const PROPERTY_STATUSES = ['Available', 'Pending', 'Sold', 'Rented']

export const AGENT_ROLES = ['Admin', 'Agent', 'Manager']

export const SUGGESTED_PROMPTS = [
  'I need a 3-bedroom home in Manhattan under $2M',
  'Show me available apartments in downtown Miami',
  'What properties do we have under $750,000?',
  'Schedule a viewing for the Beverly Hills villa',
  'Summarize today\'s lead activity',
]

export const STATUS_COLORS = {
  Hot: 'bg-red-500/15 text-red-600 dark:text-red-400 border-red-500/30',
  Warm: 'bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30',
  Cold: 'bg-blue-500/15 text-blue-600 dark:text-blue-400 border-blue-500/30',
  Closed: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30',
  Available: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30',
  Pending: 'bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30',
  Sold: 'bg-slate-500/15 text-slate-600 dark:text-slate-400 border-slate-500/30',
  Rented: 'bg-violet-500/15 text-violet-600 dark:text-violet-400 border-violet-500/30',
}
