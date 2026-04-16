// UrbanPulse Mock Data — all simulated data for UI

export const cityMetrics = {
  avgCommute: { value: 24, unit: 'min', change: -12, label: 'Avg Commute' },
  trafficDensity: { value: 67, unit: '%', change: +3, label: 'Traffic Density' },
  activeAlerts: { value: 8, unit: '', change: -2, label: 'Active Alerts' },
  emergencyVehicles: { value: 3, unit: '', change: 0, label: 'Emergency Active' },
};

export const overviewStats = [
  { id: 1, value: 35, suffix: '%', label: 'Faster Commutes', description: 'Average time saved using AI-optimized routes vs traditional navigation' },
  { id: 2, value: 12, suffix: 'K', label: 'Daily Routes Optimized', description: 'Routes analyzed and improved every single day across the metro' },
  { id: 3, value: 98.7, suffix: '%', label: 'Prediction Accuracy', description: 'Our ML models achieve near-perfect traffic flow predictions' },
  { id: 4, value: 2, suffix: 'min', prefix: '<', label: 'Emergency Response', description: 'Average rerouting time for emergency vehicles in critical zones' },
];

export const features = [
  {
    id: 'traffic-prediction',
    icon: 'BrainCircuit',
    title: 'Traffic Prediction',
    description: 'AI models analyze 50+ data signals to forecast congestion 2 hours ahead with 98.7% accuracy.',
    color: 'emerald',
  },
  {
    id: 'smart-routing',
    icon: 'Route',
    title: 'Smart Routing',
    description: 'Dynamic path optimization that adapts in real-time as conditions shift across the city grid.',
    color: 'cyan',
  },
  {
    id: 'live-alerts',
    icon: 'Bell',
    title: 'Live Alerts',
    description: 'Instant notifications for accidents, road closures, and weather events affecting your commute.',
    color: 'amber',
  },
  {
    id: 'emergency-response',
    icon: 'Siren',
    title: 'Emergency Response',
    description: 'Priority corridor clearing and optimal routing for emergency vehicles in under 2 minutes.',
    color: 'red',
  },
  {
    id: 'bottleneck-detection',
    icon: 'ScanSearch',
    title: 'Bottleneck Detection',
    description: 'Identifies recurring congestion points and suggests infrastructure improvements to city planners.',
    color: 'purple',
  },
  {
    id: 'ai-optimization',
    icon: 'Sparkles',
    title: 'AI Optimization',
    description: 'Continuous learning from millions of trips to deliver smarter departure time suggestions.',
    color: 'emerald',
  },
];

export const suggestedRoutes = [
  {
    id: 1,
    name: 'Andheri → BKC',
    via: 'Western Express Highway',
    duration: '32 min',
    distance: '14.2 km',
    traffic: 'moderate',
    savings: '8 min',
    recommended: true,
  },
  {
    id: 2,
    name: 'Andheri → BKC',
    via: 'Jogeshwari–Vikhroli Link',
    duration: '38 min',
    distance: '16.8 km',
    traffic: 'light',
    savings: '2 min',
    recommended: false,
  },
  {
    id: 3,
    name: 'Bandra → Powai',
    via: 'Sion-Panvel Highway',
    duration: '45 min',
    distance: '21.3 km',
    traffic: 'heavy',
    savings: '15 min',
    recommended: false,
  },
  {
    id: 4,
    name: 'Dadar → Thane',
    via: 'Eastern Express Highway',
    duration: '40 min',
    distance: '24.1 km',
    traffic: 'moderate',
    savings: '5 min',
    recommended: false,
  },
];

export const liveAlerts = [
  {
    id: 1,
    severity: 'critical',
    title: 'Multi-Vehicle Collision',
    location: 'Western Express Hwy, Goregaon',
    time: '3 min ago',
    description: '3 lanes blocked. Emergency services on scene.',
    eta: '~45 min to clear',
  },
  {
    id: 2,
    severity: 'warning',
    title: 'Road Construction',
    location: 'LBS Marg, Kurla West',
    time: '22 min ago',
    description: 'Lane closure until 11 PM. Expect 15 min delays.',
    eta: '~6 hrs remaining',
  },
  {
    id: 3,
    severity: 'warning',
    title: 'Heavy Waterlogging',
    location: 'SV Road, Andheri West',
    time: '1 hr ago',
    description: 'Monsoon flooding. Speed reduced to 20 km/h.',
    eta: '~2 hrs to drain',
  },
  {
    id: 4,
    severity: 'info',
    title: 'Signal Maintenance',
    location: 'Haji Ali Junction',
    time: '2 hrs ago',
    description: 'Traffic signal under maintenance. Traffic police deployed.',
    eta: '~30 min remaining',
  },
  {
    id: 5,
    severity: 'info',
    title: 'Event Traffic Advisory',
    location: 'Wankhede Stadium Area',
    time: '4 hrs ago',
    description: 'IPL match at 7:30 PM. Expect congestion from 5 PM.',
    eta: 'Peaks at 6 PM',
  },
];

export const emergencyRoutes = [
  {
    id: 1,
    vehicle: 'Ambulance AMB-2847',
    from: 'KEM Hospital',
    to: 'Goregaon Crash Site',
    status: 'en-route',
    eta: '7 min',
    corridorCleared: true,
  },
  {
    id: 2,
    vehicle: 'Fire Truck FT-112',
    from: 'Andheri Fire Station',
    to: 'Goregaon Crash Site',
    status: 'dispatched',
    eta: '12 min',
    corridorCleared: false,
  },
  {
    id: 3,
    vehicle: 'Police Patrol PP-0451',
    from: 'Goregaon Police Stn',
    to: 'Crash Site',
    status: 'on-scene',
    eta: 'Arrived',
    corridorCleared: true,
  },
];

export const routePlannerData = {
  origin: 'Andheri Station, Mumbai',
  destination: 'Bandra Kurla Complex, Mumbai',
  aiPick: {
    departureTime: '7:42 AM',
    arrivalTime: '8:14 AM',
    duration: '32 min',
    timeSaved: '23 min',
    confidence: 94,
    trafficLevel: 'Low',
  },
  alternativeTimes: [
    { time: '7:00 AM', duration: 28, traffic: 'Very Low' },
    { time: '7:42 AM', duration: 32, traffic: 'Low', recommended: true },
    { time: '8:00 AM', duration: 41, traffic: 'Moderate' },
    { time: '8:30 AM', duration: 55, traffic: 'Heavy' },
    { time: '9:00 AM', duration: 52, traffic: 'Heavy' },
  ],
  bottlenecks: [
    { id: 1, location: 'Jogeshwari Junction', lat: 19.1364, lng: 72.8496, delay: '+8 min', severity: 'high' },
    { id: 2, location: 'Kalanagar Junction', lat: 19.0544, lng: 72.8406, delay: '+5 min', severity: 'medium' },
    { id: 3, location: 'BKC Connector', lat: 19.0660, lng: 72.8651, delay: '+3 min', severity: 'low' },
  ],
  steps: [
    { instruction: 'Head south on SV Road', distance: '1.2 km', duration: '4 min' },
    { instruction: 'Merge onto Western Express Hwy', distance: '5.8 km', duration: '12 min' },
    { instruction: 'Take exit toward BKC', distance: '2.4 km', duration: '6 min' },
    { instruction: 'Continue on BKC Connector Rd', distance: '3.1 km', duration: '7 min' },
    { instruction: 'Arrive at BKC', distance: '1.7 km', duration: '3 min' },
  ],
  destination_info: {
    name: 'Bandra Kurla Complex',
    type: 'Business District',
    weather: { temp: '31°C', condition: 'Partly Cloudy', humidity: '72%', icon: 'CloudSun' },
    facts: [
      'Mumbai\'s premier business hub',
      'Houses major financial institutions',
      'Well-connected via Metro Line 2A',
    ],
  },
};

export const mapCenter = { lat: 19.1136, lng: 72.8697 }; // Mumbai
