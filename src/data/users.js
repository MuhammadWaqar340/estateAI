export const currentUser = {
  id: 'u1',
  name: 'James Mitchell',
  email: 'james@estateai.com',
  role: 'Admin',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
  company: 'Premier Estates Global',
}

export const users = [
  currentUser,
  {
    id: 'u2',
    name: 'Sarah Chen',
    email: 'sarah@estateai.com',
    role: 'Agent',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    company: 'Premier Estates Global',
  },
  {
    id: 'u3',
    name: 'Marcus Williams',
    email: 'marcus@estateai.com',
    role: 'Agent',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    company: 'Premier Estates Global',
  },
  {
    id: 'u4',
    name: 'Elena Rodriguez',
    email: 'elena@estateai.com',
    role: 'Manager',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    company: 'Premier Estates Global',
  },
]

export const notifications = [
  { id: 'n1', title: 'New hot lead assigned', message: 'Michael Torres is interested in Upper East Side townhouse', time: '2026-05-25T10:30:00', read: false },
  { id: 'n2', title: 'AI conversation completed', message: '3 property matches sent to customer', time: '2026-05-25T09:15:00', read: false },
  { id: 'n3', title: 'Property viewing scheduled', message: 'Beverly Hills villa — tomorrow 3 PM', time: '2026-05-24T16:00:00', read: true },
  { id: 'n4', title: 'Weekly report ready', message: 'Analytics summary for last 7 days', time: '2026-05-24T08:00:00', read: true },
]
