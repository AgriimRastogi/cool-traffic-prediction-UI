export const publicNotices = [
  {
    id: 'n1',
    category: 'Construction',
    title: 'Major Road Repair on SEEPZ Road',
    description: 'Complete relaying of the road. One lane will remain open but expect heavy delays.',
    author: 'BMC Roads Dept',
    date: 'Apr 16, 2026',
    status: 'Active',
    activeUntil: 'May 10, 2026',
    severity: 'high'
  },
  {
    id: 'n2',
    category: 'Event',
    title: 'Navi Mumbai Airport Inauguration VIP Movement',
    description: 'VVIP convoys expected around Palm Beach Road and JNPT. Avoid routes passing through CBD Belapur.',
    author: 'Traffic Police',
    date: 'Apr 15, 2026',
    status: 'Planned',
    activeUntil: 'Apr 18, 2026',
    severity: 'medium'
  },
  {
    id: 'n3',
    category: 'Incident',
    title: 'Waterlogging - Hindmata Subway',
    description: 'Subway is closed due to unexpected heavy rain causing severe waterlogging. Pumps are currently being deployed.',
    author: 'Disaster Management',
    date: 'Apr 16, 2026',
    status: 'Active',
    activeUntil: 'Clearance pending',
    severity: 'high'
  },
  {
    id: 'n4',
    category: 'Infrastructure',
    title: 'Metro Line 3 Testing - Night Time Road Blocks',
    description: 'Road blocks from 11 PM to 5 AM between Marol and Siddhivinayak for heavy machinery transport.',
    author: 'MMRC',
    date: 'Apr 14, 2026',
    status: 'Active',
    activeUntil: 'Apr 30, 2026',
    severity: 'low'
  }
];

export const mapRoutesData = {
  bestRoute: {
    id: 'r1',
    name: 'Via Western Express Hwy',
    duration: '32 min',
    distance: '14.2 km',
    color: '#06b6d4', // cyan-500
    isBest: true,
    coordinates: [
      [19.1136, 72.8497],
      [19.1120, 72.8505],
      [19.1100, 72.8510],
      [19.1080, 72.8515],
      [19.1050, 72.8520],
      [19.1020, 72.8525],
      [19.0980, 72.8530],
      [19.0950, 72.8535],
      [19.0900, 72.8540],
      [19.0850, 72.8545],
      [19.0800, 72.8550],
      [19.0750, 72.8560],
      [19.0700, 72.8570],
      [19.0660, 72.8580],
      [19.0630, 72.8610],
      [19.0600, 72.8651]
    ]
  },
  alternativeRoutes: [
    {
      id: 'r2',
      name: 'Via S.V. Road',
      duration: '45 min',
      distance: '13.5 km',
      color: '#64748b', 
      isBest: false,
      coordinates: [
        [19.1136, 72.8497],
        [19.1130, 72.8450],
        [19.1100, 72.8430],
        [19.1050, 72.8400],
        [19.1000, 72.8380],
        [19.0950, 72.8360],
        [19.0900, 72.8355],
        [19.0850, 72.8350],
        [19.0800, 72.8360],
        [19.0750, 72.8370],
        [19.0700, 72.8380],
        [19.0650, 72.8400],
        [19.0620, 72.8450],
        [19.0600, 72.8500],
        [19.0600, 72.8651]
      ]
    },
    {
      id: 'r3',
      name: 'Via Link Road',
      duration: '52 min',
      distance: '16.0 km',
      color: '#64748b', 
      isBest: false,
      coordinates: [
        [19.1136, 72.8497],
        [19.1150, 72.8450],
        [19.1180, 72.8350],
        [19.1150, 72.8300],
        [19.1100, 72.8280],
        [19.1000, 72.8250],
        [19.0900, 72.8250],
        [19.0800, 72.8270],
        [19.0700, 72.8320],
        [19.0650, 72.8400],
        [19.0600, 72.8651]
      ]
    },
    {
      id: 'r4',
      name: 'Via Eastern Express Hwy',
      duration: '65 min',
      distance: '21.0 km',
      color: '#64748b', 
      isBest: false,
      coordinates: [
        [19.1136, 72.8497],
        [19.1200, 72.8600],
        [19.1220, 72.8700],
        [19.1200, 72.8800],
        [19.1150, 72.8900],
        [19.1000, 72.8950],
        [19.0800, 72.8900],
        [19.0700, 72.8850],
        [19.0650, 72.8750],
        [19.0600, 72.8651]
      ]
    }
  ]
};
