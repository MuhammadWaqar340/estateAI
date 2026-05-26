export const publicConversations = [
  {
    id: 'pc1',
    title: 'DHA Lahore house search',
    preview: 'I found 5 matching luxury properties...',
    updatedAt: '2026-05-25T10:30:00',
    messages: [
      { id: 'pm1', role: 'user', content: 'I need a 10 marla house in DHA Lahore', timestamp: '2026-05-25T10:28:00' },
      {
        id: 'pm2',
        role: 'assistant',
        content: 'I found 2 matching luxury properties in DHA Lahore within your criteria. Browse the recommendations below.',
        propertyIds: ['p10', 'p9'],
        timestamp: '2026-05-25T10:30:00',
      },
    ],
  },
  {
    id: 'pc2',
    title: 'Apartment under budget',
    preview: 'Here are apartments under 1.2 crore...',
    updatedAt: '2026-05-24T15:00:00',
    messages: [
      { id: 'pm3', role: 'user', content: 'Apartment under 1.2 crore in Gulberg', timestamp: '2026-05-24T14:58:00' },
      {
        id: 'pm4',
        role: 'assistant',
        content: 'Here is a great match in Gulberg III within your budget.',
        propertyIds: ['p11'],
        timestamp: '2026-05-24T15:00:00',
      },
    ],
  },
  {
    id: 'pc3',
    title: 'Miami waterfront',
    preview: 'Best waterfront apartments in Brickell...',
    updatedAt: '2026-05-23T11:00:00',
    messages: [
      { id: 'pm5', role: 'user', content: 'Show me waterfront apartments in Miami', timestamp: '2026-05-23T10:58:00' },
      {
        id: 'pm6',
        role: 'assistant',
        content: 'I found a premium waterfront option in Brickell with resort amenities.',
        propertyIds: ['p2'],
        timestamp: '2026-05-23T11:00:00',
      },
    ],
  },
]

export const publicSuggestedPrompts = [
  '5 marla house in DHA Lahore under 2 crore',
  '10 marla house in DHA Lahore',
  'Apartment under 1.2 crore in Gulberg',
  'Luxury villa in Beverly Hills',
  'Waterfront apartment in Miami',
]

export const publicTestimonials = [
  {
    quote: 'Estate AI found our dream home in DHA in minutes. The AI understood exactly what we wanted.',
    author: 'Fatima Khan',
    location: 'Lahore, Pakistan',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop',
  },
  {
    quote: 'Better than scrolling through hundreds of listings. The recommendations were spot on.',
    author: 'Michael Torres',
    location: 'New York, USA',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop',
  },
  {
    quote: 'We scheduled three viewings in one conversation. Game changer for property hunting.',
    author: 'Emily Foster',
    location: 'Miami, USA',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop',
  },
]
