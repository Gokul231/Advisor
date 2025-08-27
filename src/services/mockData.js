export const categories = [
  {
    id: 'motivation',
    name: 'Motivation',
    icon: 'lightbulb-o',
    color: '#FFD700'
  },
  {
    id: 'technology',
    name: 'Technology',
    icon: 'laptop',
    color: '#4169E1'
  },
  {
    id: 'health',
    name: 'Health',
    icon: 'heartbeat',
    color: '#FF6B6B'
  },
  {
    id: 'finance',
    name: 'Finance',
    icon: 'money',
    color: '#32CD32'
  },
  {
    id: 'temples',
    name: 'Temples',
    icon: 'building',
    color: '#FF4500'
  },
  {
    id: 'tourist',
    name: 'Tourist Places',
    icon: 'map-marker',
    color: '#8A2BE2'
  }
];

export const suggestions = {
  motivation: [
    {
      id: 1,
      title: 'Embrace the Journey',
      description: 'Success is not final, failure is not fatal: it is the courage to continue that counts.',
      details: 'Take small steps every day towards your goals. Remember that every expert was once a beginner.'
    },
    // Add more suggestions...
  ],
  technology: [
    {
      id: 1,
      title: 'Learn Something New',
      description: 'Stay updated with the latest tech trends.',
      details: 'Spend 30 minutes today learning about a new technology or programming concept.'
    },
    // Add more suggestions...
  ],
  // Add more categories...
};

export const intervals = [
  { id: 'daily', name: 'Daily', days: 1 },
  { id: 'weekly', name: 'Weekly', days: 7 },
  { id: 'monthly', name: 'Monthly', days: 30 }
];
