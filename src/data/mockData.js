// Mock Data for SmartTransitChennai

export const STATIONS = {
  TAMBARAM: { name: 'Tambaram Hub', lat: 12.9249, lng: 80.1290, type: 'multimodal', crowd: 'high' },
  CHROMEPET: { name: 'Chromepet', lat: 12.9516, lng: 80.1410, type: 'train', crowd: 'medium' },
  PALLAVARAM: { name: 'Pallavaram', lat: 12.9675, lng: 80.1508, type: 'train', crowd: 'medium' },
  GUINDY: { name: 'Guindy Hub', lat: 13.0084, lng: 80.2131, type: 'multimodal', crowd: 'high' },
  MAMBALAM: { name: 'Mambalam', lat: 13.0324, lng: 80.2312, type: 'train', crowd: 'high' },
  EGMORE: { name: 'Egmore Station', lat: 13.0784, lng: 80.2599, type: 'multimodal', crowd: 'medium' },
  CENTRAL: { name: 'Chennai Central', lat: 13.0827, lng: 80.2707, type: 'multimodal', crowd: 'high' },
  T_NAGAR: { name: 'T. Nagar Bus Terminus', lat: 13.0324, lng: 80.2337, type: 'bus', crowd: 'high' },
  ADYAR: { name: 'Adyar Depot', lat: 13.0063, lng: 80.2575, type: 'bus', crowd: 'medium' },
  KOYAMBEDU: { name: 'Koyambedu CMBT', lat: 13.0674, lng: 80.2057, type: 'multimodal', crowd: 'high' },
  THOUSAND_LIGHTS: { name: 'Thousand Lights', lat: 13.0588, lng: 80.2520, type: 'metro', crowd: 'medium' },
  NANDANAM: { name: 'Nandanam', lat: 13.0298, lng: 80.2384, type: 'metro', crowd: 'low' },
  AIRPORT: { name: 'Chennai Airport', lat: 12.9815, lng: 80.1643, type: 'multimodal', crowd: 'medium' }
};

export const ROUTES_MOCK = {
  // Routes from Tambaram to Chennai Central
  'TAMBARAM-CENTRAL': [
    {
      id: 'opt-multimodal',
      name: 'Smart Multimodal Route',
      description: 'Suburban Train to Guindy, switch to Metro to Central. Recommended for peak hours.',
      modes: ['train', 'metro'],
      legs: [
        {
          mode: 'train',
          line: 'South Suburban Line',
          from: 'Tambaram Hub',
          to: 'Guindy Hub',
          duration: 18,
          cost: 10,
          crowd: 'medium',
          seats: 45,
          color: '#3b82f6',
          path: [
            [12.9249, 80.1290],
            [12.9516, 80.1410],
            [12.9675, 80.1508],
            [13.0084, 80.2131]
          ]
        },
        {
          mode: 'transfer',
          duration: 4,
          from: 'Guindy Train Platform',
          to: 'Guindy Metro Station'
        },
        {
          mode: 'metro',
          line: 'Blue Line (Metro)',
          from: 'Guindy Hub',
          to: 'Chennai Central',
          duration: 15,
          cost: 40,
          crowd: 'low',
          seats: 82,
          color: '#10b981',
          path: [
            [13.0084, 80.2131],
            [13.0298, 80.2384],
            [13.0588, 80.2520],
            [13.0827, 80.2707]
          ]
        }
      ],
      totalDuration: 37,
      totalCost: 50,
      carbonSaved: '1.4 kg CO2',
      badges: ['Fastest', 'Eco-Friendly']
    },
    {
      id: 'opt-bus',
      name: 'Direct MTC Bus (21G)',
      description: 'Direct bus service via Mount Road. Subject to road traffic delays.',
      modes: ['bus'],
      legs: [
        {
          mode: 'bus',
          line: 'MTC Route 21G',
          from: 'Tambaram Hub',
          to: 'Chennai Central',
          duration: 55,
          cost: 22,
          crowd: 'high',
          seats: 3,
          color: '#f59e0b',
          path: [
            [12.9249, 80.1290],
            [12.9516, 80.1410],
            [12.9675, 80.1508],
            [13.0084, 80.2131],
            [13.0298, 80.2384],
            [13.0324, 80.2337],
            [13.0588, 80.2520],
            [13.0784, 80.2599],
            [13.0827, 80.2707]
          ]
        }
      ],
      totalDuration: 55,
      totalCost: 22,
      carbonSaved: '0.9 kg CO2',
      badges: ['Cheapest', 'Direct']
    },
    {
      id: 'opt-suburban',
      name: 'Suburban Rail Direct',
      description: 'Direct suburban train to Central (Beach side). Low cost but high crowding.',
      modes: ['train'],
      legs: [
        {
          mode: 'train',
          line: 'South Suburban Line',
          from: 'Tambaram Hub',
          to: 'Chennai Central',
          duration: 45,
          cost: 15,
          crowd: 'high',
          seats: 0,
          color: '#3b82f6',
          path: [
            [12.9249, 80.1290],
            [12.9516, 80.1410],
            [12.9675, 80.1508],
            [13.0084, 80.2131],
            [13.0324, 80.2312],
            [13.0784, 80.2599],
            [13.0827, 80.2707]
          ]
        }
      ],
      totalDuration: 45,
      totalCost: 15,
      carbonSaved: '1.2 kg CO2',
      badges: ['Pocket Friendly']
    }
  ],

  // Alternative Routes if Bus is delayed
  'TAMBARAM-CENTRAL-DELAYED': [
    {
      id: 'opt-multimodal-del',
      name: 'Smart Multimodal Route (AI Rerouted)',
      description: 'AI detected heavy congestion on Mount Road. Switching to Train + Metro bypasses traffic.',
      modes: ['train', 'metro'],
      legs: [
        {
          mode: 'train',
          line: 'South Suburban Line',
          from: 'Tambaram Hub',
          to: 'Guindy Hub',
          duration: 18,
          cost: 10,
          crowd: 'medium',
          seats: 45,
          color: '#3b82f6',
          path: [
            [12.9249, 80.1290],
            [12.9516, 80.1410],
            [12.9675, 80.1508],
            [13.0084, 80.2131]
          ]
        },
        {
          mode: 'transfer',
          duration: 4,
          from: 'Guindy Train Platform',
          to: 'Guindy Metro Station'
        },
        {
          mode: 'metro',
          line: 'Blue Line (Metro)',
          from: 'Guindy Hub',
          to: 'Chennai Central',
          duration: 15,
          cost: 40,
          crowd: 'low',
          seats: 82,
          color: '#10b981',
          path: [
            [13.0084, 80.2131],
            [13.0298, 80.2384],
            [13.0588, 80.2520],
            [13.0827, 80.2707]
          ]
        }
      ],
      totalDuration: 37,
      totalCost: 50,
      carbonSaved: '1.4 kg CO2',
      badges: ['AI Recommended', 'Avoids Delay']
    },
    {
      id: 'opt-bus-del',
      name: 'Direct MTC Bus (21G) [DELAYED]',
      description: 'Mount Road waterlogging delay: +35 mins. Total duration now 90 mins.',
      modes: ['bus'],
      legs: [
        {
          mode: 'bus',
          line: 'MTC Route 21G',
          from: 'Tambaram Hub',
          to: 'Chennai Central',
          duration: 90,
          cost: 22,
          crowd: 'high',
          seats: 1,
          color: '#ef4444', // Red for delay
          path: [
            [12.9249, 80.1290],
            [12.9516, 80.1410],
            [12.9675, 80.1508],
            [13.0084, 80.2131],
            [13.0298, 80.2384],
            [13.0324, 80.2337],
            [13.0588, 80.2520],
            [13.0784, 80.2599],
            [13.0827, 80.2707]
          ]
        }
      ],
      totalDuration: 90,
      totalCost: 22,
      carbonSaved: '0.9 kg CO2',
      badges: ['Heavy Delays', 'Cheapest']
    }
  ]
};

// Initial state for simulated vehicles
export const INITIAL_VEHICLES = [
  {
    id: 'v-bus-21g',
    name: 'MTC Bus 21G',
    type: 'bus',
    route: '21G (Tambaram ➔ Central)',
    lat: 12.9675,
    lng: 80.1508,
    occupancy: 42,
    capacity: 45,
    speed: '22 km/h',
    source: 'Driver Mobile App GPS',
    status: 'moving',
    pathIndex: 2,
    path: [
      [12.9249, 80.1290],
      [12.9516, 80.1410],
      [12.9675, 80.1508],
      [13.0084, 80.2131],
      [13.0298, 80.2384],
      [13.0324, 80.2337],
      [13.0588, 80.2520],
      [13.0784, 80.2599],
      [13.0827, 80.2707]
    ]
  },
  {
    id: 'v-metro-blue',
    name: 'Chennai Metro Train T3',
    type: 'metro',
    route: 'Blue Line (Guindy ➔ Central)',
    lat: 13.0298,
    lng: 80.2384,
    occupancy: 110,
    capacity: 250,
    speed: '48 km/h',
    source: 'Metro Core Signaling System',
    status: 'moving',
    pathIndex: 1,
    path: [
      [13.0084, 80.2131],
      [13.0298, 80.2384],
      [13.0588, 80.2520],
      [13.0827, 80.2707]
    ]
  },
  {
    id: 'v-suburban-s12',
    name: 'Suburban Train S12',
    type: 'train',
    route: 'South Line (Tambaram ➔ Beach)',
    lat: 13.0324,
    lng: 80.2312,
    occupancy: 450,
    capacity: 500,
    speed: '35 km/h',
    source: 'ETM Smart machine & Track GPS',
    status: 'moving',
    pathIndex: 4,
    path: [
      [12.9249, 80.1290],
      [12.9516, 80.1410],
      [12.9675, 80.1508],
      [13.0084, 80.2131],
      [13.0324, 80.2312],
      [13.0784, 80.2599],
      [13.0827, 80.2707]
    ]
  }
];

// Recharts demand forecasting data
export const DEMAND_FORECAST = [
  { time: '06:00', busDemand: 120, trainDemand: 280, metroDemand: 90, forecast: 490 },
  { time: '07:00', busDemand: 240, trainDemand: 520, metroDemand: 180, forecast: 940 },
  { time: '08:00', busDemand: 380, trainDemand: 890, metroDemand: 340, forecast: 1610 },
  { time: '09:00', busDemand: 450, trainDemand: 980, metroDemand: 410, forecast: 1840 },
  { time: '10:00', busDemand: 310, trainDemand: 710, metroDemand: 290, forecast: 1310 },
  { time: '11:00', busDemand: 190, trainDemand: 440, metroDemand: 160, forecast: 790 },
  { time: '12:00', busDemand: 150, trainDemand: 390, metroDemand: 140, forecast: 680 },
  { time: '13:00', busDemand: 180, trainDemand: 410, metroDemand: 150, forecast: 740 },
  { time: '14:00', busDemand: 160, trainDemand: 370, metroDemand: 130, forecast: 660 },
  { time: '15:00', busDemand: 210, trainDemand: 450, metroDemand: 180, forecast: 840 },
  { time: '16:00', busDemand: 290, trainDemand: 630, metroDemand: 250, forecast: 1170 },
  { time: '17:00', busDemand: 410, trainDemand: 880, metroDemand: 390, forecast: 1680 },
  { time: '18:00', busDemand: 480, trainDemand: 950, metroDemand: 440, forecast: 1870 },
  { time: '19:00', busDemand: 390, trainDemand: 780, metroDemand: 320, forecast: 1490 },
  { time: '20:00', busDemand: 220, trainDemand: 480, metroDemand: 190, forecast: 890 },
  { time: '21:00', busDemand: 130, trainDemand: 290, metroDemand: 110, forecast: 530 }
];

export const MOCK_INCIDENTS = [
  {
    id: 'inc-mt-road',
    title: 'Waterlogging near Little Mount',
    location: 'Mount Road (Anna Salai)',
    type: 'delay',
    severity: 'High',
    effect: 'MTC buses routing through Mount Road delayed by 30-40 mins.',
    active: false
  },
  {
    id: 'inc-metro-sig',
    title: 'Metro Signaling Maintenance',
    location: 'Alandur Junction',
    type: 'maintenance',
    severity: 'Low',
    effect: 'Metro green line services running 2-3 mins late.',
    active: false
  }
];
