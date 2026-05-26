export const conversations = [
  {
    id: 'c1',
    title: 'Manhattan Townhouse Search',
    preview: 'I found 3 matching properties in Manhattan...',
    updatedAt: '2026-05-25T10:30:00',
    messages: [
      { id: 'm1', role: 'user', content: 'I need a 3-bedroom home in Manhattan under $2M', timestamp: '2026-05-25T10:28:00' },
      {
        id: 'm2',
        role: 'assistant',
        content: 'I found 3 matching properties in Manhattan within your budget:\n\n1. **Modern Townhouse** — Upper East Side — $1.85M\n   4 beds · 3 baths · Move-in ready\n\n2. **Brownstone Apartment** — Upper West Side — $1.72M\n   3 beds · 2 baths · Near Central Park\n\n3. **Renovated Condo** — Midtown East — $1.95M\n   3 beds · 2 baths · Brand new kitchen\n\nWould you like to schedule viewings for any of these?',
        timestamp: '2026-05-25T10:30:00',
      },
    ],
  },
  {
    id: 'c2',
    title: 'Miami Brickell Apartments',
    preview: 'Here are the best apartment options in Brickell...',
    updatedAt: '2026-05-24T15:00:00',
    messages: [
      { id: 'm3', role: 'user', content: 'Show me available apartments in Miami Brickell under $1.2M', timestamp: '2026-05-24T14:58:00' },
      {
        id: 'm4',
        role: 'assistant',
        content: 'Here are the best apartment options in Brickell within $1.2M:\n\n• **Luxury Apartment, Brickell** — $1.2M (3 bed, 2 bath)\n• **Bayfront Residences** — $1.05M (2 bed, 2 bath)\n\nBoth include parking and 24/7 security. Shall I share detailed brochures?',
        timestamp: '2026-05-24T15:00:00',
      },
    ],
  },
  {
    id: 'c3',
    title: 'Beverly Hills Villa Inquiry',
    preview: 'The Beverly Hills villa is a premium property...',
    updatedAt: '2026-05-23T11:00:00',
    messages: [
      { id: 'm5', role: 'user', content: 'Tell me about the Beverly Hills villa listing', timestamp: '2026-05-23T10:58:00' },
      {
        id: 'm6',
        role: 'assistant',
        content: 'The Beverly Hills villa is a premium property listed at $8.5M. It features 5 bedrooms, 6 bathrooms, a private pool, and smart home features. Currently status is **Pending** with 2 interested buyers. Would you like me to notify the assigned agent?',
        timestamp: '2026-05-23T11:00:00',
      },
    ],
  },
  {
    id: 'c4',
    title: 'Lead Activity Summary',
    preview: 'Today you have 4 active conversations...',
    updatedAt: '2026-05-22T09:00:00',
    messages: [
      { id: 'm7', role: 'user', content: 'Summarize today\'s lead activity', timestamp: '2026-05-22T08:58:00' },
      {
        id: 'm8',
        role: 'assistant',
        content: 'Today you have **4 active conversations**, **2 hot leads**, and **1 viewing scheduled**.\n\n• Michael Torres — Hot lead, Manhattan townhouse inquiry\n• David Nakamura — Viewing completed, follow-up needed\n• 3 new WhatsApp inquiries received\n\nResponse time avg: **1.2 minutes** (AI-assisted)',
        timestamp: '2026-05-22T09:00:00',
      },
    ],
  },
]

export const defaultAiResponse =
  'I\'m your Estate AI assistant. I can help you find properties, manage leads, schedule viewings, and provide market insights. What would you like to know?'
