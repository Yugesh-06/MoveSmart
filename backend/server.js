import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// --- Chennai Bus Paths ---
const ROUTE_95XCT_PATH = [
  [12.8427,80.0768],[12.855033,80.078567],[12.867367,80.080333],[12.8797,80.0821],[12.887733,80.084533],[12.895767,80.086967],[12.9038,80.0894],[12.9144,80.10925],[12.925,80.1291],[12.92435,80.130825],[12.9237,80.13255],[12.92305,80.134275],[12.9224,80.136],[12.920725,80.1388],[12.91905,80.1416],[12.917375,80.1444],[12.9157,80.1472],[12.9173,80.1517],[12.9189,80.1562],[12.9205,80.1607],[12.9221,80.1652],[12.92105,80.171775],[12.92,80.17835],[12.91895,80.184925],[12.9179,80.1915],[12.9143,80.19775],[12.9107,80.204],[12.9071,80.21025],[12.9035,80.2165],[12.90235,80.2217],[12.9012,80.2269],[12.89555,80.23635],[12.8899,80.2458],[12.897467,80.247367],[12.905033,80.248933],[12.9126,80.2505],[12.921875,80.253],[12.93115,80.2555],[12.940425,80.258],[12.9497,80.2605],[12.9546,80.260257],[12.9595,80.260014],[12.9644,80.259771],[12.9693,80.259529],[12.9742,80.259286],[12.9791,80.259043],[12.984,80.2588]
];

const ROUTE_18G_PATH = [
  [12.9733,80.1342],[12.972575,80.136275],[12.97185,80.13835],[12.971125,80.140425],[12.9704,80.1425],[12.969675,80.144575],[12.96895,80.14665],[12.968225,80.148725],[12.9675,80.1508],[12.971067,80.1553],[12.974633,80.1598],[12.9782,80.1643],[12.9829,80.17035],[12.9876,80.1764],[12.9931,80.184733],[12.9986,80.193067],[13.0041,80.2014],[13.0084,80.2131],[13.0126,80.216467],[13.0168,80.219833],[13.021,80.2232],[13.022467,80.225733],[13.023933,80.228267],[13.0254,80.2308],[13.026867,80.233333],[13.028333,80.235867],[13.0298,80.2384],[13.034533,80.242533],[13.039267,80.246667],[13.044,80.2508],[13.0514,80.2514],[13.0588,80.252],[13.061667,80.2547],[13.064533,80.2574],[13.0674,80.2601],[13.06995,80.261867],[13.0725,80.263633],[13.07505,80.2654],[13.0776,80.267167],[13.08015,80.268933],[13.0827,80.2707],[13.083833,80.273783],[13.084967,80.276867],[13.0861,80.27995],[13.087233,80.283033],[13.088367,80.286117],[13.0895,80.2892],[13.10065,80.2917],[13.1118,80.2942]
];

const ROUTE_21G_PATH = [
  [13.0900, 80.2900], [13.0827, 80.2707], [13.0784, 80.2800], [13.0650, 80.2820], [13.0550, 80.2830], [13.0420, 80.2800], [13.0230, 80.2600], [13.0200, 80.2450], [13.0180, 80.2350], [13.0120, 80.2320], [13.0084, 80.2131], [12.9900, 80.2000], [12.9876, 80.1764], [12.9810, 80.1650], [12.9675, 80.1508], [12.9516, 80.1410], [12.9380, 80.1350], [12.9250, 80.1291]
];

const ROUTE_570_PATH = [
  [13.0674, 80.2050], [13.0620, 80.2110], [13.0500, 80.2120], [13.0350, 80.2110], [13.0084, 80.2131], [12.9860, 80.2350], [12.9650, 80.2450], [12.9550, 80.2460], [12.9420, 80.2480], [12.9280, 80.2470], [12.9012, 80.2269], [12.8450, 80.2250], [12.8250, 80.2200], [12.8150, 80.2180]
];

const ROUTE_102_PATH = [
  [13.0900, 80.2900], [13.0620, 80.2800], [13.0320, 80.2780], [13.0063, 80.2574], [12.9864, 80.2598], [12.9800, 80.2510], [12.9650, 80.2450], [12.9012, 80.2269], [12.8450, 80.2250], [12.7850, 80.2220]
];

const ROUTE_70_PATH = [
  [12.9250, 80.1291], [12.9516, 80.1410], [12.9675, 80.1508], [12.9800, 80.1320], [13.0050, 80.0980], [13.0480, 80.0960], [13.1180, 80.1020]
];

const ROUTE_95_PATH = [
  [12.9250, 80.1291], [12.9516, 80.1410], [12.9675, 80.1508], [13.0084, 80.2131], [13.0200, 80.2230], [13.0350, 80.2450], [13.0600, 80.2600], [13.0827, 80.2707]
];

const ROUTE_47_PATH = [
  [13.1030, 80.2050], [13.0850, 80.2120], [13.0720, 80.2150], [13.0600, 80.2420], [13.0350, 80.2450], [13.0063, 80.2574], [12.9864, 80.2598]
];

const ROUTE_SUBURBAN_PATH = [
  [13.1020, 80.2920], [13.0900, 80.2880], [13.0815, 80.2720], [13.0780, 80.2580], [13.0690, 80.2450], [13.0600, 80.2320], [13.0480, 80.2220], [13.0400, 80.2300], [13.0200, 80.2230], [13.0084, 80.2131], [12.9900, 80.2000], [12.9675, 80.1508], [12.9516, 80.1410], [12.9250, 80.1291]
];

const ROUTE_MRTS_PATH = [
  [13.1020, 80.2920], [13.0620, 80.2800], [13.0580, 80.2780], [13.0400, 80.2790], [13.0230, 80.2600], [13.0210, 80.2520], [13.0180, 80.2350], [13.0060, 80.2450], [12.9920, 80.2520], [12.9864, 80.2598], [12.9650, 80.2450], [12.9780, 80.2230]
];

const ROUTE_METRO_BLUE_PATH = [
  [13.1700, 80.3010], [13.1200, 80.2880], [13.0900, 80.2900], [13.0827, 80.2707], [13.0650, 80.2720], [13.0520, 80.2600], [13.0500, 80.2500], [13.0420, 80.2460], [13.0200, 80.2230], [13.0084, 80.2131], [12.9980, 80.2050], [12.9876, 80.1764], [12.9810, 80.1650]
];

const ROUTE_METRO_GREEN_PATH = [
  [13.0827, 80.2707], [13.0780, 80.2580], [13.0790, 80.2420], [13.0780, 80.2330], [13.0830, 80.2180], [13.0850, 80.2120], [13.0720, 80.2010], [13.0674, 80.2050], [13.0620, 80.2110], [13.0500, 80.2120], [13.0350, 80.2110], [12.9980, 80.2050], [12.9900, 80.2000]
];

// --- Helper: Distance between two coordinates (in meters) ---
function getDistanceInMeters(lat1, lon1, lat2, lon2) {
  const R = 6371e3; // Earth radius in meters
  const phi1 = lat1 * Math.PI / 180;
  const phi2 = lat2 * Math.PI / 180;
  const deltaPhi = (lat2 - lat1) * Math.PI / 180;
  const deltaLambda = (lon2 - lon1) * Math.PI / 180;

  const a = Math.sin(deltaPhi / 2) * Math.sin(deltaPhi / 2) +
            Math.cos(phi1) * Math.cos(phi2) *
            Math.sin(deltaLambda / 2) * Math.sin(deltaLambda / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c; // distance in meters
}

// --- Live Transit State Variables ---
const ROUTE_95XCT_STOPS = [
  "Kilambakkam Bus Terminus","Vandalur Zoo","Vandalur Gate","Iraniyamman Koil","Perungalattur","Perungalattur Lake View Stop","Irumbuliyur","Tambaram West Bus Stand","MR Theatre","Tambaram East Bus Stop","Poondi Bazaar","East Tambaram Convent","Aathi Nagar","Selaiyur","Camp Road Junction Selaiyur","Mahalakshmi Nagar","Rajakilpakkam","Kamarajapuram Camp Road","Sembakkam","Prince College","Sivet","Santhosapuram","Vijaya Nagaram","Medavakkam","Medavakkam junction","Pallavan Nagar","Perumbakkam","Bharathi Vidyalaya","Global Hospital","HCL Company","Sholinganallur","Pratyangira Temple","Akkarai","VGP Golden Beach","Injambakkam","Bethal Nagar","Sai Baba Temple","Vettuvankeni","Bhuari Hotel","Neelankarai","Ice Factory","Saint Anthony Church or Palavakkam","Palavakkam","Kottivakkam","Thiruvalluvar Nagar RTO","Thiruvanmiyur Depot","Jayanthi Theatre"
];

const ROUTE_18G_STOPS = [
  "Canara Bank","Munneswaram Kovil","Dr A B J Abdulkalam Nagar","Moovar Nagar","State Bank Colony","Kotandaramar Kovil","Tangarathinam Sweet Stall","Abdul Farook Sahib Street","Booth 55 Pallavaram Police Station or Adhithnar Athirumanamadapam","Stephen Church","Pallavaram Or English Electrical","Thirusoolam National Airport","Meenambakkam Metro","Air Port Cargo","Alandur Depot","St Thomas Mount Head Post Office","Alandur Metro","Guindy Bus Terminus","MGR Medical University","Chellammal College","Little Mount","Saidapet Bridge","Saidapet","Thadandar Nagar","Munipillai Chathiram","SHB","Nandanam Military Quarters","Siet Col","Vanavil","DMS","Thousand light Or U S Embassy","Anand Theatre or Thousand Light","Spensor Plaza TVS","Lic","Shanthi Theatre","Simson Or Periyar Bridge","Pallavan Salai","MGR Central Station","Nurse Quarters","Central Dental College","Parrys Corner","Pallavan Salai","MGR Central Station","Nurse Quarters","Central Dental College","Parrys Corner","Beach Station","Clive Battery","Royapuram Bus Stand"
];

const ROUTE_21G_STOPS = [
  "Broadway", "Parrys Corner", "Secretariat", "Anna Square", "Marina Beach", "Queen Mary's College", "Mandaveli", "Adyar Gate", "Kotturpuram", "Anna University", "Guindy", "St. Thomas Mount", "Meenambakkam", "Chennai Airport (Thirusoolam)", "Pallavaram", "Chromepet", "TB Sanatorium", "Tambaram"
];

const ROUTE_570_STOPS = [
  "CMBT", "Arumbakkam", "Vadapalani", "Ashok Nagar", "Guindy", "Taramani", "Perungudi", "Kandanchavadi", "Thoraipakkam", "Karapakkam", "Sholinganallur", "Navalur", "SIPCOT", "Siruseri"
];

const ROUTE_102_STOPS = [
  "Broadway", "Chepauk", "Santhome", "Adyar", "Thiruvanmiyur", "Tidel Park", "Perungudi", "Sholinganallur", "Navalur", "Kelambakkam"
];

const ROUTE_70_STOPS = [
  "Tambaram", "Chromepet", "Pallavaram", "Pammal", "Kundrathur", "Poonamallee", "Avadi"
];

const ROUTE_95_STOPS = [
  "Tambaram", "Chromepet", "Pallavaram", "Guindy", "Saidapet", "Teynampet", "Anna Salai", "Parrys"
];

const ROUTE_47_STOPS = [
  "Villivakkam", "Anna Nagar", "Aminjikarai", "Nungambakkam", "Teynampet", "Adyar", "Thiruvanmiyur"
];

const ROUTE_SUBURBAN_STOPS = [
  "Chennai Beach", "Fort", "Park", "Egmore", "Chetpet", "Nungambakkam", "Kodambakkam", "Mambalam", "Saidapet", "Guindy", "St. Thomas Mount", "Pallavaram", "Chromepet", "Tambaram"
];

const ROUTE_MRTS_STOPS = [
  "Chennai Beach", "Chepauk", "Triplicane", "Light House", "Mandaveli", "Greenways Road", "Kotturpuram", "Kasturba Nagar", "Indira Nagar", "Thiruvanmiyur", "Perungudi", "Velachery"
];

const ROUTE_METRO_BLUE_STOPS = [
  "Wimco Nagar", "Washermanpet", "High Court", "Central", "Government Estate", "LIC", "Thousand Lights", "AG-DMS", "Saidapet", "Guindy", "Alandur", "Meenambakkam", "Airport"
];

const ROUTE_METRO_GREEN_STOPS = [
  "Central", "Egmore", "Nehru Park", "Kilpauk", "Anna Nagar East", "Anna Nagar Tower", "Koyambedu", "CMBT", "Arumbakkam", "Vadapalani", "Ashok Nagar", "Alandur", "St Thomas Mount"
];

const ALL_UNIQUE_STOPS = Array.from(new Set([
  ...ROUTE_95XCT_STOPS, ...ROUTE_18G_STOPS, ...ROUTE_21G_STOPS, ...ROUTE_570_STOPS, 
  ...ROUTE_102_STOPS, ...ROUTE_70_STOPS, ...ROUTE_95_STOPS, ...ROUTE_47_STOPS,
  ...ROUTE_SUBURBAN_STOPS, ...ROUTE_MRTS_STOPS, ...ROUTE_METRO_BLUE_STOPS, ...ROUTE_METRO_GREEN_STOPS
])).sort();

let currentPathIndex = 4; // start at Perungalattur
let busCoords = ROUTE_95XCT_PATH[currentPathIndex];

// Driver Phone GPS coordinates (starts at the bus location)
let driverGps = { lat: busCoords[0], lng: busCoords[1], offsetMeters: 0 };
// ETM Conductor ticket machine GPS coordinates
let etmGps = { lat: busCoords[0], lng: busCoords[1], offsetMeters: 0 };

let gpsVerified = true;
let verificationDistance = 0;

// Dynamic Ticket Database
let activeTickets = [
  { id: 'TX-1001', vehicleId: 'v-bus-95xct', fromIndex: 0, toIndex: 30, count: 12 }, // Kilambakkam to Sholinganallur
  { id: 'TX-1002', vehicleId: 'v-bus-95xct', fromIndex: 4, toIndex: 20, count: 15 }, // Perungalattur to Sivet
  { id: 'TX-1003', vehicleId: 'v-bus-18g', fromIndex: 0, toIndex: 17, count: 8 },    // Canara Bank to Guindy
  { id: 'TX-1004', vehicleId: 'v-bus-18g', fromIndex: 12, toIndex: 40, count: 14 }  // Meenambakkam Metro to Parrys Corner
];



// Helper: Calculate passenger occupancy at a specific path index for a given bus
function getOccupancyAtStop(vehicleId, index) {
  let count = 0;
  for (const ticket of activeTickets) {
    if (ticket.vehicleId === vehicleId && ticket.fromIndex <= index && ticket.toIndex > index) {
      count += ticket.count;
    }
  }
  return count;
}

// Helper: Get stop-by-stop projections
const getOccupancyProjections = (vehicleId) => {
  const vehicle = vehicles.find(v => v.id === vehicleId);
  if (!vehicle) return [];
  const stops = vehicle.stops || [];
  return stops.map((stop, idx) => {
    const boardings = activeTickets.filter(t => t.vehicleId === vehicleId && t.fromIndex === idx).reduce((acc, t) => acc + t.count, 0);
    const alightings = activeTickets.filter(t => t.vehicleId === vehicleId && t.toIndex === idx).reduce((acc, t) => acc + t.count, 0);
    const expectedOccupancy = getOccupancyAtStop(vehicleId, idx);
    return { stop, index: idx, boardings, alightings, occupancy: expectedOccupancy };
  });
};

let ticketSalesCount = activeTickets.length;
const busCapacity = 45;

// Session details
let driverSession = {
  loggedIn: true,
  employeeId: 'E-7841',
  busNo: '95XCT',
  gpsActive: true,
  hasCustomGps: false
};

let conductorSession = {
  loggedIn: true,
  employeeId: 'C-9021',
  etmId: 'ETM-889'
};

let incidents = [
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

let dispatchLogs = [
  { time: '11:00:15', message: 'System initialized. Multi-Source GPS telemetry active.' },
  { time: '11:02:40', message: 'MTC Bus 95XCT GPS connected. ETM ticket scanner online.' },
  { time: '11:05:12', message: 'Driver Employee ID E-7841 logged in successfully on Route 95XCT.' }
];

const addLog = (message) => {
  const time = new Date().toLocaleTimeString('en-US', { hour12: false });
  dispatchLogs = [{ time, message }, ...dispatchLogs.slice(0, 15)];
};

// --- Vehicles Master telemetry database ---
let vehicles = [
  {
    id: 'v-bus-95xct',
    name: 'MTC Bus 95XCT',
    type: 'bus',
    route: '95XCT (Kilambakkam ➔ Sholinganallur)',
    lat: ROUTE_95XCT_PATH[4][0],
    lng: ROUTE_95XCT_PATH[4][1],
    occupancy: 27,
    capacity: busCapacity,
    speed: '22 km/h',
    source: 'Multi-Source Verified GPS',
    status: 'moving',
    pathIndex: 4,
    path: ROUTE_95XCT_PATH,
    stops: ROUTE_95XCT_STOPS
  },
  {
    id: 'v-bus-18g',
    name: 'MTC Bus 18G',
    type: 'bus',
    route: '18G (Meenambakkam ➔ Broadway)',
    lat: ROUTE_18G_PATH[8][0],
    lng: ROUTE_18G_PATH[8][1],
    occupancy: 22,
    capacity: busCapacity,
    speed: '24 km/h',
    source: 'Scheduled Fleet Loop Telemetry',
    status: 'moving',
    pathIndex: 8,
    path: ROUTE_18G_PATH,
    stops: ROUTE_18G_STOPS
  },
  {
    id: 'v-bus-21g',
    name: 'MTC Bus 21G',
    type: 'bus',
    route: '21G (Broadway ➔ Tambaram)',
    lat: ROUTE_21G_PATH[2][0],
    lng: ROUTE_21G_PATH[2][1],
    occupancy: 15,
    capacity: busCapacity,
    speed: '20 km/h',
    source: 'Scheduled Fleet Loop Telemetry',
    status: 'moving',
    pathIndex: 2,
    path: ROUTE_21G_PATH,
    stops: ROUTE_21G_STOPS
  },
  {
    id: 'v-bus-570',
    name: 'MTC Bus 570',
    type: 'bus',
    route: '570 (CMBT ➔ Siruseri)',
    lat: ROUTE_570_PATH[3][0],
    lng: ROUTE_570_PATH[3][1],
    occupancy: 18,
    capacity: busCapacity,
    speed: '25 km/h',
    source: 'Scheduled Fleet Loop Telemetry',
    status: 'moving',
    pathIndex: 3,
    path: ROUTE_570_PATH,
    stops: ROUTE_570_STOPS
  },
  {
    id: 'v-bus-102',
    name: 'MTC Bus 102',
    type: 'bus',
    route: '102 (Broadway ➔ Kelambakkam)',
    lat: ROUTE_102_PATH[2][0],
    lng: ROUTE_102_PATH[2][1],
    occupancy: 10,
    capacity: busCapacity,
    speed: '21 km/h',
    source: 'Scheduled Fleet Loop Telemetry',
    status: 'moving',
    pathIndex: 2,
    path: ROUTE_102_PATH,
    stops: ROUTE_102_STOPS
  },
  {
    id: 'v-bus-70',
    name: 'MTC Bus 70',
    type: 'bus',
    route: '70 (Tambaram ➔ Avadi)',
    lat: ROUTE_70_PATH[1][0],
    lng: ROUTE_70_PATH[1][1],
    occupancy: 12,
    capacity: busCapacity,
    speed: '23 km/h',
    source: 'Scheduled Fleet Loop Telemetry',
    status: 'moving',
    pathIndex: 1,
    path: ROUTE_70_PATH,
    stops: ROUTE_70_STOPS
  },
  {
    id: 'v-bus-95',
    name: 'MTC Bus 95',
    type: 'bus',
    route: '95 (Tambaram ➔ Parrys Corner)',
    lat: ROUTE_95_PATH[2][0],
    lng: ROUTE_95_PATH[2][1],
    occupancy: 20,
    capacity: busCapacity,
    speed: '22 km/h',
    source: 'Scheduled Fleet Loop Telemetry',
    status: 'moving',
    pathIndex: 2,
    path: ROUTE_95_PATH,
    stops: ROUTE_95_STOPS
  },
  {
    id: 'v-bus-47',
    name: 'MTC Bus 47',
    type: 'bus',
    route: '47 (Villivakkam ➔ Thiruvanmiyur)',
    lat: ROUTE_47_PATH[2][0],
    lng: ROUTE_47_PATH[2][1],
    occupancy: 14,
    capacity: busCapacity,
    speed: '20 km/h',
    source: 'Scheduled Fleet Loop Telemetry',
    status: 'moving',
    pathIndex: 2,
    path: ROUTE_47_PATH,
    stops: ROUTE_47_STOPS
  },
  {
    id: 'v-suburban-beach-tam',
    name: 'Suburban Train S1',
    type: 'train',
    route: 'Suburban Line (Chennai Beach ➔ Tambaram)',
    lat: ROUTE_SUBURBAN_PATH[4][0],
    lng: ROUTE_SUBURBAN_PATH[4][1],
    occupancy: 450,
    capacity: 500,
    speed: '35 km/h',
    source: 'Trackside signaling transponder',
    status: 'moving',
    pathIndex: 4,
    path: ROUTE_SUBURBAN_PATH,
    stops: ROUTE_SUBURBAN_STOPS
  },
  {
    id: 'v-mrts-beach-vel',
    name: 'MRTS Train M1',
    type: 'train',
    route: 'MRTS Line (Chennai Beach ➔ Velachery)',
    lat: ROUTE_MRTS_PATH[3][0],
    lng: ROUTE_MRTS_PATH[3][1],
    occupancy: 180,
    capacity: 400,
    speed: '30 km/h',
    source: 'MRTS signaling transponder',
    status: 'moving',
    pathIndex: 3,
    path: ROUTE_MRTS_PATH,
    stops: ROUTE_MRTS_STOPS
  },
  {
    id: 'v-metro-blue',
    name: 'Chennai Metro M1',
    type: 'metro',
    route: 'Metro Blue Line (Wimco Nagar ➔ Airport)',
    lat: ROUTE_METRO_BLUE_PATH[4][0],
    lng: ROUTE_METRO_BLUE_PATH[4][1],
    occupancy: 110,
    capacity: 250,
    speed: '48 km/h',
    source: 'Metro Signaling GPS',
    status: 'moving',
    pathIndex: 4,
    path: ROUTE_METRO_BLUE_PATH,
    stops: ROUTE_METRO_BLUE_STOPS
  },
  {
    id: 'v-metro-green',
    name: 'Chennai Metro M2',
    type: 'metro',
    route: 'Metro Green Line (Central ➔ St. Thomas Mount)',
    lat: ROUTE_METRO_GREEN_PATH[3][0],
    lng: ROUTE_METRO_GREEN_PATH[3][1],
    occupancy: 90,
    capacity: 250,
    speed: '45 km/h',
    source: 'Metro Signaling GPS',
    status: 'moving',
    pathIndex: 3,
    path: ROUTE_METRO_GREEN_PATH,
    stops: ROUTE_METRO_GREEN_STOPS
  }
];

// --- Live Bus Position update loop ---
setInterval(() => {
  vehicles = vehicles.map((v) => {
    if (v.type === 'bus') {
      const nextIdx = (v.pathIndex + 1) % v.path.length;
      const coords = v.path[nextIdx];
      
      let newLat = coords[0];
      let newLng = coords[1];
      
      const isCurrentDriverBus = driverSession.loggedIn && driverSession.gpsActive && 
        v.id === `v-bus-${driverSession.busNo.toLowerCase()}`;

      if (isCurrentDriverBus) {
        newLat = driverSession.hasCustomGps ? driverGps.lat : coords[0];
        newLng = driverSession.hasCustomGps ? driverGps.lng : coords[1];
        
        const latOffsetD = driverGps.offsetMeters * 0.000009; // approx offset conversion
        const latOffsetE = etmGps.offsetMeters * 0.000009;
   
        if (!driverSession.hasCustomGps) {
          driverGps.lat = newLat + latOffsetD;
          driverGps.lng = newLng;
          etmGps.lat = newLat + latOffsetE;
          etmGps.lng = newLng;
        } else {
          etmGps.lat = driverGps.lat - latOffsetD + latOffsetE;
          etmGps.lng = driverGps.lng;
        }

        // Re-evaluate verification distance rules
        if (!driverSession.gpsActive) {
          gpsVerified = false;
          verificationDistance = 0;
        } else {
          verificationDistance = getDistanceInMeters(driverGps.lat, driverGps.lng, etmGps.lat, etmGps.lng);
          const prevVerified = gpsVerified;
          gpsVerified = verificationDistance <= 100;

          if (gpsVerified !== prevVerified) {
            if (!gpsVerified) {
              addLog(`ALERT: GPS Verification MISMATCH! Driver phone & ETM out of range (${Math.round(verificationDistance)}m).`);
            } else {
              addLog(`GPS Connection restored. Location Verified within safe 100m proximity.`);
            }
          }
        }
      }

      // Log movement milestones
      if (nextIdx === 0) {
        addLog(`${v.name} started new loop from ${v.stops[0]}.`);
      } else if (nextIdx === Math.round(v.path.length / 2)) {
        addLog(`${v.name} passed midpoint stop ${v.stops[nextIdx]}.`);
      }

      const activeOcc = getOccupancyAtStop(v.id, nextIdx);

      return {
        ...v,
        pathIndex: nextIdx,
        lat: newLat,
        lng: newLng,
        source: isCurrentDriverBus
          ? (gpsVerified ? 'Multi-Source Verified GPS (Bus + Driver + ETM)' : 'UNVERIFIED Location: Hardware GPS Only (Driver & ETM out of bounds)')
          : 'Scheduled Fleet Loop Telemetry',
        occupancy: activeOcc
      };
    }
    
    // Other vehicles (Metro & Train) move on their own loops
    const nextIdx = (v.pathIndex + 1) % v.path.length;
    const [lat, lng] = v.path[nextIdx];
    return {
      ...v,
      pathIndex: nextIdx,
      lat,
      lng
    };
  });

}, 4500);

// --- REST Endpoints ---

// Get current state
app.get('/api/transit-state', (req, res) => {
  const activeBusId = driverSession.loggedIn && driverSession.busNo 
    ? `v-bus-${driverSession.busNo.toLowerCase()}` 
    : 'v-bus-95xct';
  const activeBus = vehicles.find(v => v.id === activeBusId);
  const stopsList = activeBus ? activeBus.stops : ROUTE_95XCT_STOPS;
  res.json({
    vehicles,
    incidents,
    ticketSalesCount,
    dispatchLogs,
    driverGps,
    etmGps,
    gpsVerified,
    verificationDistance,
    driverSession,
    conductorSession,
    stopsList,
    occupancyProjections: getOccupancyProjections(activeBusId)
  });
});

// Driver Login
app.post('/api/driver/login', (req, res) => {
  const { employeeId } = req.body;
  driverSession.loggedIn = true;
  driverSession.employeeId = employeeId || 'E-7841';
  driverSession.gpsActive = false; // GPS is off until they setup the bus
  addLog(`Driver ID ${driverSession.employeeId} logged in.`);
  res.json({ success: true, driverSession });
});

// Driver Setup Bus
app.post('/api/driver/setup-bus', (req, res) => {
  const { busNo } = req.body;
  driverSession.busNo = busNo || '95XCT';
  driverSession.gpsActive = true; // Turn ON GPS!
  driverSession.hasCustomGps = false;

  const activeBusId = `v-bus-${driverSession.busNo.toLowerCase()}`;
  const activeBus = vehicles.find(v => v.id === activeBusId);
  if (activeBus) {
    driverGps.lat = activeBus.lat;
    driverGps.lng = activeBus.lng;
    etmGps.lat = activeBus.lat;
    etmGps.lng = activeBus.lng;
  }

  // Re-evaluate verification distance immediately
  verificationDistance = getDistanceInMeters(driverGps.lat, driverGps.lng, etmGps.lat, etmGps.lng);
  gpsVerified = verificationDistance <= 100;

  // Update vehicles source string
  vehicles = vehicles.map(v => {
    if (v.id === activeBusId) {
      return { 
        ...v, 
        source: gpsVerified 
          ? 'Multi-Source Verified GPS (Bus + Driver + ETM)' 
          : 'UNVERIFIED Location: Hardware GPS Only (Driver & ETM out of bounds)'
      };
    }
    return v;
  });

  addLog(`Driver Employee ${driverSession.employeeId} started duty on Bus ${driverSession.busNo}. GPS activated.`);
  res.json({ success: true, driverSession });
});

// Driver Logout
app.post('/api/driver/logout', (req, res) => {
  addLog(`Driver Employee ${driverSession.employeeId} logged out / ended duty.`);
  const activeBusId = `v-bus-${driverSession.busNo.toLowerCase()}`;
  driverSession.loggedIn = false;
  driverSession.busNo = '';
  driverSession.gpsActive = false;
  driverSession.hasCustomGps = false;
  gpsVerified = false;
  verificationDistance = 0;
 
  // Update vehicles source string
  vehicles = vehicles.map(v => {
    if (v.id === activeBusId) {
      return { ...v, source: 'Driver Telemetry Offline (Duty not started)' };
    }
    return v;
  });
 
  res.json({ success: true, driverSession });
});

// Conductor Login
app.post('/api/conductor/login', (req, res) => {
  const { employeeId, etmId } = req.body;
  conductorSession.loggedIn = true;
  conductorSession.employeeId = employeeId || 'C-9021';
  conductorSession.etmId = etmId || 'ETM-889';
  addLog(`Conductor ID ${conductorSession.employeeId} logged into ETM ${conductorSession.etmId}.`);
  res.json({ success: true, conductorSession });
});

// Conductor Logout
app.post('/api/conductor/logout', (req, res) => {
  addLog(`Conductor ID ${conductorSession.employeeId} logged out of ETM.`);
  conductorSession.loggedIn = false;
  res.json({ success: true, conductorSession });
});

// Update Driver GPS (triggered by Driver App Offset Slider or Real Device GPS)
app.post('/api/driver/gps', (req, res) => {
  const { offsetMeters, lat, lng } = req.body;
  
  if (offsetMeters !== undefined) {
    driverGps.offsetMeters = offsetMeters;
  }
 
  const activeBusId = driverSession.loggedIn && driverSession.busNo 
    ? `v-bus-${driverSession.busNo.toLowerCase()}` 
    : 'v-bus-95xct';
  const activeBus = vehicles.find(v => v.id === activeBusId);
  const baseCoords = activeBus ? activeBus.path[activeBus.pathIndex] : ROUTE_95XCT_PATH[4];

  if (lat !== undefined && lng !== undefined) {
    driverSession.hasCustomGps = true;
    driverGps.lat = lat;
    driverGps.lng = lng;
    
    // Set ETM GPS nearby unless manually drifted
    const latOffsetE = (etmGps.offsetMeters || 0) * 0.000009;
    etmGps.lat = lat + latOffsetE;
    etmGps.lng = lng;
 
    // Immediately update bus vehicle coordinates
    vehicles = vehicles.map(v => {
      if (v.id === activeBusId) {
        return {
          ...v,
          lat: lat,
          lng: lng
        };
      }
      return v;
    });
  } else {
    // Offset-based update
    const currentOffset = driverGps.offsetMeters || 0;
    const latOffset = currentOffset * 0.000009;
    driverGps.lat = (driverSession.hasCustomGps ? driverGps.lat : baseCoords[0]) + latOffset;
    driverGps.lng = driverSession.hasCustomGps ? driverGps.lng : baseCoords[1];
  }
 
  // Re-calculate distance
  if (!driverSession.gpsActive) {
    gpsVerified = false;
    verificationDistance = 0;
  } else {
    verificationDistance = getDistanceInMeters(driverGps.lat, driverGps.lng, etmGps.lat, etmGps.lng);
    const prevVerified = gpsVerified;
    gpsVerified = verificationDistance <= 100;
 
    if (gpsVerified !== prevVerified && !gpsVerified) {
      addLog(`ALERT: GPS Verification MISMATCH on Route ${driverSession.busNo || '95XCT'}! Driver phone offset manually.`);
    }
  }
 
  res.json({ success: true, gpsVerified, verificationDistance, driverGps });
});

// Update ETM GPS (triggered by conductor ETM slider)
app.post('/api/etm/gps', (req, res) => {
  const { offsetMeters } = req.body;
  
  etmGps.offsetMeters = offsetMeters;
  const latOffset = offsetMeters * 0.000009;
  
  const activeBusId = driverSession.loggedIn && driverSession.busNo 
    ? `v-bus-${driverSession.busNo.toLowerCase()}` 
    : 'v-bus-95xct';
  const activeBus = vehicles.find(v => v.id === activeBusId);
  const baseCoords = activeBus ? activeBus.path[activeBus.pathIndex] : ROUTE_95XCT_PATH[4];

  etmGps.lat = baseCoords[0] + latOffset;
  etmGps.lng = baseCoords[1];

  if (!driverSession.gpsActive) {
    gpsVerified = false;
    verificationDistance = 0;
  } else {
    verificationDistance = getDistanceInMeters(driverGps.lat, driverGps.lng, etmGps.lat, etmGps.lng);
    gpsVerified = verificationDistance <= 100;
  }

  res.json({ success: true, gpsVerified, verificationDistance });
});

// Conductors printing tickets on the ETM machine
app.post('/api/ticket/book', (req, res) => {
  const { vehicleId, fromIndex, toIndex, count } = req.body;
  
  const activeBusId = vehicleId || (driverSession.loggedIn && driverSession.busNo 
    ? `v-bus-${driverSession.busNo.toLowerCase()}` 
    : 'v-bus-95xct');
  const activeBus = vehicles.find(v => v.id === activeBusId);
  const stopsList = activeBus ? activeBus.stops : ROUTE_95XCT_STOPS;
  
  const fromIdx = fromIndex !== undefined ? parseInt(fromIndex) : (activeBus ? activeBus.pathIndex : 0);
  const toIdx = toIndex !== undefined ? parseInt(toIndex) : Math.min(fromIdx + 3, stopsList.length - 1);
  const qty = count !== undefined ? parseInt(count) : 1;

  ticketSalesCount += qty;
  
  const newTicket = {
    id: `TX-${Date.now().toString().slice(-6)}`,
    vehicleId: activeBusId,
    fromIndex: fromIdx,
    toIndex: toIdx,
    count: qty
  };
  activeTickets.push(newTicket);
  
  // Recalculate occupancy
  const busOccupancy = getOccupancyAtStop(activeBusId, activeBus ? activeBus.pathIndex : fromIdx);
  
  addLog(`ETMConductor: Issued ${qty} ticket(s) from ${stopsList[fromIdx]} to ${stopsList[toIdx]} on ${activeBus?.name || 'MTC Bus'}.`);
  
  // update active bus object immediately
  vehicles = vehicles.map((v) => {
    if (v.id === activeBusId) {
      return { ...v, occupancy: busOccupancy };
    }
    return v;
  });

  res.json({ 
    success: true, 
    ticketSalesCount, 
    busOccupancy, 
    ticket: {
      id: newTicket.id,
      from: stopsList[fromIdx],
      to: stopsList[toIdx],
      fare: qty * (toIdx - fromIdx) * 5,
      time: new Date().toLocaleTimeString('en-US', { hour12: false })
    },
    vehicles,
    occupancyProjections: getOccupancyProjections(activeBusId)
  });
});

// Toggling incidents (Mount road waterlogging, metro maintenance)
app.post('/api/incident/toggle', (req, res) => {
  const { id } = req.body;
  incidents = incidents.map((inc) => {
    if (inc.id === id) {
      const nextState = !inc.active;
      addLog(`Incident Alert [${inc.title}]: ${nextState ? 'ACTIVATED' : 'RESOLVED'}`);
      return { ...inc, active: nextState };
    }
    return inc;
  });
  res.json({ success: true, incidents });
});

// Dispatch standby support vehicles
app.post('/api/bus/dispatch', (req, res) => {
  addLog(`OPERATIONS: Dispatched standby MTC Bus (95XCT-Support) to Perungalattur hub.`);
  
  const supportBus = {
    id: `v-bus-support-${Date.now()}`,
    name: 'MTC 95XCT Support (Active)',
    type: 'bus',
    route: '95XCT Support (Kilambakkam ➔ Sholinganallur)',
    lat: 12.9038,
    lng: 80.0894,
    occupancy: 0,
    capacity: 45,
    speed: '22 km/h',
    source: 'MTC Dispatch Systems (Verified)',
    status: 'moving',
    pathIndex: 6,
    path: ROUTE_95XCT_PATH,
    stops: ROUTE_95XCT_STOPS
  };

  vehicles.push(supportBus);
  res.json({ success: true, vehicles });
});

// --- Conversational AI Travel Assistant Helpers ---
const STOP_ALIASES = {
  'beach': 'Chennai Beach',
  'beach station': 'Chennai Beach',
  'fort': 'Fort',
  'park': 'Park',
  'egmore': 'Egmore',
  'chetpet': 'Chetpet',
  'nungambakkam': 'Nungambakkam',
  'kodambakkam': 'Kodambakkam',
  'mambalam': 'Mambalam',
  'saidapet': 'Saidapet',
  'guindy': 'Guindy',
  'st thomas mount': 'St. Thomas Mount',
  'st. thomas': 'St. Thomas Mount',
  'st thomas': 'St. Thomas Mount',
  'mount': 'St. Thomas Mount',
  'pallavaram': 'Pallavaram',
  'chromepet': 'Chromepet',
  'tb sanatorium': 'TB Sanatorium',
  'sanatorium': 'TB Sanatorium',
  'tambaram': 'Tambaram',
  'tam': 'Tambaram',
  'tmb': 'Tambaram',
  'broadway': 'Broadway',
  'parrys': 'Parrys Corner',
  'parrys corner': 'Parrys Corner',
  'parry': 'Parrys Corner',
  'secretariat': 'Secretariat',
  'anna square': 'Anna Square',
  'marina': 'Marina Beach',
  'marina beach': 'Marina Beach',
  'queen mary': "Queen Mary's College",
  'queen marys': "Queen Mary's College",
  'mandaveli': 'Mandaveli',
  'adyar gate': 'Adyar Gate',
  'kotturpuram': 'Kotturpuram',
  'anna university': 'Anna University',
  'meenambakkam': 'Meenambakkam',
  'airport': 'Airport',
  'chennai airport': 'Airport',
  'cmbt': 'CMBT',
  'koyambedu': 'CMBT',
  'arumbakkam': 'Arumbakkam',
  'vadapalani': 'Vadapalani',
  'ashok nagar': 'Ashok Nagar',
  'taramani': 'Taramani',
  'perungudi': 'Perungudi',
  'kandanchavadi': 'Kandanchavadi',
  'thoraipakkam': 'Thoraipakkam',
  'karapakkam': 'Karapakkam',
  'sholinganallur': 'Sholinganallur',
  'navalur': 'Navalur',
  'sipcot': 'SIPCOT',
  'siruseri': 'Siruseri',
  'chepauk': 'Chepauk',
  'santhome': 'Santhome',
  'adyar': 'Adyar',
  'adayar': 'Adyar',
  'thiruvanmiyur': 'Thiruvanmiyur',
  'tidel': 'Tidel Park',
  'tidel park': 'Tidel Park',
  'kelambakkam': 'Kelambakkam',
  'pammal': 'Pammal',
  'kundrathur': 'Kundrathur',
  'poonamallee': 'Poonamallee',
  'avadi': 'Avadi',
  'teynampet': 'Teynampet',
  'anna salai': 'Anna Salai',
  'mount road': 'Anna Salai',
  'villivakkam': 'Villivakkam',
  'anna nagar': 'Anna Nagar',
  'aminjikarai': 'Aminjikarai',
  'triplicane': 'Triplicane',
  'light house': 'Light House',
  'greenways road': 'Greenways Road',
  'kasturba nagar': 'Kasturba Nagar',
  'indira nagar': 'Indira Nagar',
  'velachery': 'Velachery',
  'wimco nagar': 'Wimco Nagar',
  'blacktown': 'Washermanpet',
  'washermanpet': 'Washermanpet',
  'high court': 'High Court',
  'central': 'Central',
  'mgr central': 'Central',
  'government estate': 'Government Estate',
  'lic': 'LIC',
  'thousand lights': 'Thousand Lights',
  'ag-dms': 'AG-DMS',
  'alandur': 'Alandur',
  'nehru park': 'Nehru Park',
  'kilpauk': 'Kilpauk',
  'anna nagar east': 'Anna Nagar East',
  'anna nagar tower': 'Anna Nagar Tower'
};

const sortedAliasKeys = Object.keys(STOP_ALIASES).sort((a, b) => b.length - a.length);

function parseStopsFromMsg(msg) {
  const clean = (msg || '').toLowerCase().trim();
  let found = [];
  let temp = clean;
  for (const alias of sortedAliasKeys) {
    const regex = new RegExp('\\b' + alias + '\\b', 'g');
    if (regex.test(temp)) {
      found.push(STOP_ALIASES[alias]);
      temp = temp.replace(regex, '');
    }
  }
  let matched = [];
  for (const stop of new Set(found)) {
    const aliasesForStop = Object.keys(STOP_ALIASES).filter(k => STOP_ALIASES[k] === stop);
    let firstIndex = 9999;
    for (const al of aliasesForStop) {
      const idx = clean.indexOf(al);
      if (idx !== -1 && idx < firstIndex) {
        firstIndex = idx;
      }
    }
    matched.push({ name: stop, index: firstIndex });
  }
  matched.sort((a, b) => a.index - b.index);
  return matched.map(x => x.name);
}

// GST and OMR corridor definitions
const GST_CORRIDOR_STOPS = new Set([
  "broadway", "parrys corner", "secretariat", "anna square", "marina beach", "queen mary's college", "mandaveli", "adyar gate", "adyar", "kotturpuram", "anna university", "guindy", "st. thomas mount", "meenambakkam", "airport", "pallavaram", "chromepet", "tb sanatorium", "tambaram", "chennai beach", "fort", "park", "egmore", "chetpet", "nungambakkam", "kodambakkam", "mambalam", "saidapet", "alandur", "chennai airport (thirusoolam)", "parrys"
]);

const OMR_CORRIDOR_STOPS = new Set([
  "broadway", "chepauk", "triplicane", "light house", "mandaveli", "greenways road", "kotturpuram", "kasturba nagar", "indira nagar", "thiruvanmiyur", "adyar", "tidel park", "perungudi", "sholinganallur", "navalur", "kelambakkam", "velachery", "kandanchavadi", "thoraipakkam", "karapakkam", "sipcot", "siruseri"
]);

function areStopsEquivalent(s1, s2) {
  if (!s1 || !s2) return false;
  const a = s1.toLowerCase().trim();
  const b = s2.toLowerCase().trim();
  if (a === b) return true;
  if ((a === 'adyar' && b === 'adyar gate') || (a === 'adyar gate' && b === 'adyar')) return true;
  if ((a === 'airport' && b === 'chennai airport (thirusoolam)') || (a === 'chennai airport (thirusoolam)' && b === 'airport')) return true;
  if ((a === 'chennai beach' && b === 'beach station') || (a === 'beach station' && b === 'chennai beach')) return true;
  if ((a === 'st. thomas mount' && b === 'st thomas mount') || (a === 'st thomas mount' && b === 'st. thomas mount')) return true;
  return false;
}

function isGSTCorridor(src, dest) {
  if (!src || !dest) return false;
  return GST_CORRIDOR_STOPS.has(src.toLowerCase()) && GST_CORRIDOR_STOPS.has(dest.toLowerCase());
}

function isOMRCorridor(src, dest) {
  if (!src || !dest) return false;
  return OMR_CORRIDOR_STOPS.has(src.toLowerCase()) && OMR_CORRIDOR_STOPS.has(dest.toLowerCase());
}

function isPeakHour(hour) {
  // Morning peak: 8 AM - 11 AM, Evening peak: 5 PM - 8:30 PM (represented as hour 17 to 20)
  return (hour >= 8 && hour < 11) || (hour >= 17 && hour < 21);
}

function parseHourFromMessage(msg) {
  const clean = (msg || '').toLowerCase();
  
  // Look for patterns like "9 am", "18:00", "6 pm", "evening", "morning"
  const ampmMatch = clean.match(/(\b\d{1,2})\s*(am|pm)\b/);
  if (ampmMatch) {
    let val = parseInt(ampmMatch[1]);
    const period = ampmMatch[2];
    if (period === 'pm' && val < 12) val += 12;
    if (period === 'am' && val === 12) val = 0;
    return val;
  }
  
  const hour24Match = clean.match(/\b([01]?\d|2[0-3]):[0-5]\d\b/);
  if (hour24Match) {
    return parseInt(hour24Match[1]);
  }
  
  if (clean.includes('morning') || clean.includes('office hour') || clean.includes('rush hour')) {
    return 9; // morning peak representative
  }
  if (clean.includes('evening') || clean.includes('night') || clean.includes('after work')) {
    return 18; // evening peak representative
  }
  if (clean.includes('peak hour') || clean.includes('traffic')) {
    return 18; // force peak hour congestion logic
  }
  
  // Default to server current local hour in IST (we are in +5:30)
  const istOffset = 5.5 * 60 * 60 * 1000;
  const istTime = new Date(Date.now() + istOffset);
  return istTime.getUTCHours();
}

// Conversational AI Travel Assistant Chatbot Endpoint
app.post('/api/chat', (req, res) => {
  const { message, history } = req.body;
  const cleanMsg = (message || '').toLowerCase().trim();

  // Extract stops from current message
  const foundStops = parseStopsFromMsg(cleanMsg);

  // Reconstruct context from history
  let contextSource = null;
  let contextDest = null;
  let contextVehicle = null;

  if (Array.isArray(history) && history.length > 0) {
    for (let i = history.length - 1; i >= 0; i--) {
      const h = history[i];
      if (h.sender === 'user') {
        const histStops = parseStopsFromMsg(h.text);
        if (histStops.length >= 2) {
          if (!contextSource) contextSource = histStops[0];
          if (!contextDest) contextDest = histStops[1];
        } else if (histStops.length === 1) {
          if (!contextSource) contextSource = histStops[0];
        }
      }
      if (h.sender === 'bot' && Array.isArray(h.suggestions) && h.suggestions.length > 0) {
        const firstSug = h.suggestions[0];
        const v = vehicles.find(x => x.id === firstSug.id);
        if (v && !contextVehicle) {
          contextVehicle = v;
        }
      }
    }
  }

  let replyText = '';
  let suggestions = [];

  // 1. GREETINGS
  if (cleanMsg.match(/\b(hi|hello|hey|vanakkam|namaste|greetings|yo)\b/)) {
    replyText = "👋 **Vanakkam! Welcome to Chennai MoveSmart AI.**\n\nI am your conversational travel assistant. I can help you plan routes across MTC Buses, Suburban Rails, and the Chennai Metro, check live road traffic, or compare transit fares.\n\nTry asking me:\n• *\"How do I go from Tambaram to Guindy?\"*\n• *\"Is Bus 21G delayed?\"*\n• *\"What is the fare for Chennai Metro?\"*\n\nHow can I help you today?";
  }
  // 2. JOKES
  else if (cleanMsg.includes('joke') || cleanMsg.includes('funny')) {
    const jokes = [
      "Why did the MTC bus cross the road? Because the driver saw a passenger running... and wanted to speed away before they reached the door! 🚌💨",
      "Why is the Chennai Metro like a library? Because everyone stays quiet, looks at their phones, and tries not to make eye contact! 🚇🤫",
      "Why did the commuter bring a ladder to the Tambaram Suburban station? Because they heard the fares were elevated! 🚆🪜"
    ];
    replyText = "😄 Here is a Chennai transit joke for you:\n\n" + jokes[Math.floor(Math.random() * jokes.length)] + "\n\nNeed help planning a route? Just ask!";
  }
  // 3. BOOKING HELP
  else if (cleanMsg.includes('book') || cleanMsg.includes('ticket') || cleanMsg.includes('buy') || cleanMsg.includes('qr') || (cleanMsg.includes('fare') && cleanMsg.includes('how'))) {
    replyText = "🎫 **Chennai Unified Ticket Booking Guide**:\n\n" +
                "• **MTC Buses**: Dynamic segment-based pricing. It costs **₹5 per stop stage** (minimum ₹10).\n" +
                "• **Suburban Trains**: Flat **₹15** for any distance.\n" +
                "• **Chennai Metro**: Premium air-conditioned transit at flat **₹40**.\n\n" +
                "**How to book in the app**:\n" +
                "1. Select a route/vehicle in the planner.\n" +
                "2. Click the **'Get Status'** button.\n" +
                "3. Scroll down and click **'Book & Scan ETM Unified Ticket'** to generate your virtual boarding QR code!\n" +
                "4. Tap **'Simulate ETM Scan Tap'** to verify your ticket on the conductor's device, which will reserve your seat on the seating layout.";
  }
  // 4. TRAFFIC & INCIDENTS & DELAYS
  else if (cleanMsg.includes('delayed') || cleanMsg.includes('status') || cleanMsg.includes('traffic') || cleanMsg.includes('congest') || cleanMsg.includes('delay') || cleanMsg.includes('late')) {
    let targetVeh = null;
    for (const v of vehicles) {
      const vNameLower = v.name.toLowerCase();
      const vIdLower = v.id.toLowerCase();
      const routeNo = v.id.replace('v-bus-', '').replace('v-metro-', '').replace('v-suburban-', '').toLowerCase();
      if (cleanMsg.includes(vNameLower) || cleanMsg.includes(vIdLower) || cleanMsg.includes(routeNo)) {
        targetVeh = v;
        break;
      }
    }

    if (!targetVeh && contextVehicle) {
      targetVeh = contextVehicle;
    }

    if (targetVeh) {
      let delayText = '';
      if (targetVeh.type === 'bus') {
        if (targetVeh.id === 'v-bus-21g' || targetVeh.id === 'v-bus-95') {
          delayText = "⚠️ **High road congestion detected (+25 mins delay)** along GST Road/Anna Salai due to peak hour traffic.";
        } else if (targetVeh.id === 'v-bus-570' || targetVeh.id === 'v-bus-102') {
          delayText = "⚠️ **Medium road traffic (+12 mins delay)** on OMR (Old Mahabalipuram Road).";
        } else {
          delayText = "🟢 **Smooth road conditions (+4 mins delay)**. Operating on schedule.";
        }
      } else {
        delayText = "🟢 **Rail service running on time**. Rail lines bypass road traffic completely.";
      }

      replyText = `📊 **Real-time Telemetry for ${targetVeh.name}**:\n` +
                  `• **Mode**: ${targetVeh.type.toUpperCase()}\n` +
                  `• **Route/Line**: ${targetVeh.route}\n` +
                  `• **Current Location**: Near stop index ${targetVeh.pathIndex} (${targetVeh.stops[targetVeh.pathIndex]})\n` +
                  `• **Speed**: ${targetVeh.speed}\n` +
                  `• **Crowding Level**: ${targetVeh.occupancy}/${targetVeh.capacity} passengers (${Math.round((targetVeh.occupancy / targetVeh.capacity) * 100)}% load)\n` +
                  `• **Delay Alert**: ${delayText}\n\n` +
                  `Would you like to start live tracking this service? Click the card below!`;

      suggestions.push({
        id: targetVeh.id,
        name: targetVeh.name,
        desc: targetVeh.route,
        type: targetVeh.type,
        fare: targetVeh.type === 'metro' ? 40 : targetVeh.type === 'train' ? 15 : 20,
        traffic: targetVeh.id === 'v-bus-21g' || targetVeh.id === 'v-bus-95' ? 'high' : 'normal'
      });
    } else {
      const activeIncs = incidents.filter(i => i.active);
      if (activeIncs.length > 0) {
        replyText = "⚠️ **Active Traffic Incidents in Chennai**:\n" +
                    activeIncs.map(i => `• **${i.title}** (${i.location}): ${i.effect}`).join('\n') +
                    "\n\n*AI Recommendation*: Road corridors are congested. I highly suggest taking the **Chennai Metro Blue Line** or **Suburban Train S1** to bypass these delays.";
      } else {
        replyText = "🟢 **Chennai Traffic Update**: Road conditions are clear across major arterial routes (GST Road, OMR, Anna Salai). Delay is minimal (+3-5 mins).\n\nIf you want to track a specific service, ask e.g. *\"Is Bus 21G running late?\"*";
      }
    }
  }
  // 5. TICKET COST / FARES FOR SPECIFIC TRIP
  else if ((cleanMsg.includes('fare') || cleanMsg.includes('price') || cleanMsg.includes('cost') || cleanMsg.includes('how much')) && (contextSource && contextDest)) {
    replyText = `🎫 **Fare breakdown from ${contextSource} to ${contextDest}**:\n` +
                `• **Suburban Train**: ₹15.00 flat fare.\n` +
                `• **Chennai Metro**: ₹40.00 flat fare.\n` +
                `• **MTC Bus**: ₹5.00 per stop stage (approx. ₹10-25 depending on stops).\n\n` +
                `You can scan ticket at the ETM console once you track the vehicle.`;
  }
  // 6. GENERAL TICKET PRICE REQUEST
  else if (cleanMsg.includes('fare') || cleanMsg.includes('price') || cleanMsg.includes('cost') || cleanMsg.includes('how much')) {
    replyText = "🎫 **Chennai Unified Ticket Pricing Guide**:\n\n" +
                "• **MTC Buses**: Dynamic segment-based pricing. It costs **₹5 per stop stage** (minimum ₹10).\n" +
                "• **Suburban Trains**: Flat **₹15** for any distance.\n" +
                "• **Chennai Metro**: Premium air-conditioned transit at flat **₹40**.\n\n" +
                "If you specify stops (e.g. *\"Tambaram to Central fares\"*), I can calculate it specifically!";
  }
  // 7. ROUTE PLANNING (AT LEAST 2 STOPS MATCHED)
  else if (foundStops.length >= 2) {
    const src = foundStops[0];
    const dest = foundStops[1];

    const gstMatch = isGSTCorridor(src, dest);
    const omrMatch = isOMRCorridor(src, dest);

    const matchedBuses = [];
    const busVehicles = vehicles.filter(v => v.type === 'bus');
    for (const v of busVehicles) {
      const fromIdx = v.stops.findIndex(s => areStopsEquivalent(s, src));
      const toIdx = v.stops.findIndex(s => areStopsEquivalent(s, dest));
      if (fromIdx !== -1 && toIdx !== -1) {
        const stopsCount = Math.abs(toIdx - fromIdx);
        let traffic = 'low';
        if (v.id === 'v-bus-21g' || v.id === 'v-bus-95') traffic = 'high';
        else if (v.id === 'v-bus-570' || v.id === 'v-bus-102') traffic = 'medium';

        matchedBuses.push({
          id: v.id,
          name: v.name,
          desc: fromIdx < toIdx ? v.route : `${v.name} (Reverse GST Route)`,
          type: 'bus',
          stopsCount,
          fare: Math.max(10, stopsCount * 5),
          traffic
        });
      }
    }

    const matchedRails = [];
    const railVehicles = vehicles.filter(v => v.type === 'train' || v.type === 'metro');
    for (const v of railVehicles) {
      const fromIdx = v.stops.findIndex(s => areStopsEquivalent(s, src));
      const toIdx = v.stops.findIndex(s => areStopsEquivalent(s, dest));
      if (fromIdx !== -1 && toIdx !== -1) {
        const stopsCount = Math.abs(toIdx - fromIdx);
        matchedRails.push({
          id: v.id,
          name: v.name,
          desc: fromIdx < toIdx ? v.route : `${v.name} (Reverse Rail Line)`,
          type: v.type,
          stopsCount,
          fare: v.type === 'metro' ? 40 : 15
        });
      }
    }

    // Add proactive corridor suggestions
    if (gstMatch) {
      if (!matchedRails.some(r => r.id === 'v-suburban-beach-tam')) {
        matchedRails.push({
          id: 'v-suburban-beach-tam',
          name: 'Suburban Train S1',
          desc: 'GST Rail Corridor (Chennai Beach ➔ Tambaram Suburban Line)',
          type: 'train',
          stopsCount: 13,
          fare: 15
        });
      }
      if (!matchedRails.some(r => r.id === 'v-metro-blue')) {
        matchedRails.push({
          id: 'v-metro-blue',
          name: 'Chennai Metro Blue Line',
          desc: 'GST Metro Corridor (Wimco Nagar ➔ Airport Metro Line)',
          type: 'metro',
          stopsCount: 9,
          fare: 40
        });
      }
    }

    if (omrMatch) {
      if (!matchedRails.some(r => r.id === 'v-mrts-beach-vel')) {
        matchedRails.push({
          id: 'v-mrts-beach-vel',
          name: 'MRTS Train M1',
          desc: 'OMR MRTS Rail Corridor (Chennai Beach ➔ Velachery MRTS)',
          type: 'train',
          stopsCount: 11,
          fare: 15
        });
      }
    }

    replyText = `🤖 **MoveSmart AI Routing Plan**:\n` +
                `Connecting **${src}** ➔ **${dest}**\n\n`;

    if (matchedBuses.length === 0 && matchedRails.length === 0) {
      replyText += `❌ I couldn't find a direct transit option connecting these stops. Try selecting major hubs like **Tambaram**, **Guindy**, **Central**, or **Broadway** to plan your transfer.`;
    } else {
      const queryHour = parseHourFromMessage(cleanMsg);
      const peakHourCongestion = isPeakHour(queryHour);

      if (peakHourCongestion) {
        replyText += `⚠️ **PEAK HOUR TRAFFIC WARNING (Requested Time: ${queryHour}:00)**: Heavy road congestion (+30 mins delay) along major road corridors GST Road & OMR IT Expressways due to rush hour office commute.\n\n` +
                     `💡 **AI RECOMMENDATION**: We highly suggest boarding **Suburban Train S1** or **Chennai Metro Blue Line** as they run on dedicated tracks, bypassing road gridlock completely and saving you 25+ minutes!\n\n` +
                     `Click a card below to launch live status tracking immediately:`;
        suggestions = [...matchedRails, ...matchedBuses];
      } else {
        replyText += `🟢 **Smooth Transit**: Road conditions are clear. Estimated road delay is minimal (+4 mins).\n\n` +
                     `Click a card below to select a service:`;
        suggestions = [...matchedRails, ...matchedBuses];
      }
    }
  }
  // 8. SINGLE STOP MATCHED (BUT CHECK CONTEXT)
  else if (foundStops.length === 1) {
    const currentStop = foundStops[0];

    if (contextSource && contextSource !== currentStop) {
      const src = contextSource;
      const dest = currentStop;

      const gstMatch = isGSTCorridor(src, dest);
      const omrMatch = isOMRCorridor(src, dest);

      const matchedBuses = [];
      const busVehicles = vehicles.filter(v => v.type === 'bus');
      for (const v of busVehicles) {
        const fromIdx = v.stops.findIndex(s => areStopsEquivalent(s, src));
        const toIdx = v.stops.findIndex(s => areStopsEquivalent(s, dest));
        if (fromIdx !== -1 && toIdx !== -1) {
          const stopsCount = Math.abs(toIdx - fromIdx);
          let traffic = 'low';
          if (v.id === 'v-bus-21g' || v.id === 'v-bus-95') traffic = 'high';
          else if (v.id === 'v-bus-570' || v.id === 'v-bus-102') traffic = 'medium';

          matchedBuses.push({
            id: v.id,
            name: v.name,
            desc: fromIdx < toIdx ? v.route : `${v.name} (Reverse GST Route)`,
            type: 'bus',
            stopsCount,
            fare: Math.max(10, stopsCount * 5),
            traffic
          });
        }
      }

      const matchedRails = [];
      const railVehicles = vehicles.filter(v => v.type === 'train' || v.type === 'metro');
      for (const v of railVehicles) {
        const fromIdx = v.stops.findIndex(s => areStopsEquivalent(s, src));
        const toIdx = v.stops.findIndex(s => areStopsEquivalent(s, dest));
        if (fromIdx !== -1 && toIdx !== -1) {
          const stopsCount = Math.abs(toIdx - fromIdx);
          matchedRails.push({
            id: v.id,
            name: v.name,
            desc: fromIdx < toIdx ? v.route : `${v.name} (Reverse Rail Line)`,
            type: v.type,
            stopsCount,
            fare: v.type === 'metro' ? 40 : 15
          });
        }
      }

      if (gstMatch) {
        if (!matchedRails.some(r => r.id === 'v-suburban-beach-tam')) {
          matchedRails.push({
            id: 'v-suburban-beach-tam',
            name: 'Suburban Train S1',
            desc: 'GST Rail Corridor (Chennai Beach ➔ Tambaram Suburban Line)',
            type: 'train',
            stopsCount: 13,
            fare: 15
          });
        }
        if (!matchedRails.some(r => r.id === 'v-metro-blue')) {
          matchedRails.push({
            id: 'v-metro-blue',
            name: 'Chennai Metro Blue Line',
            desc: 'GST Metro Corridor (Wimco Nagar ➔ Airport Metro Line)',
            type: 'metro',
            stopsCount: 9,
            fare: 40
          });
        }
      }

      if (omrMatch) {
        if (!matchedRails.some(r => r.id === 'v-mrts-beach-vel')) {
          matchedRails.push({
            id: 'v-mrts-beach-vel',
            name: 'MRTS Train M1',
            desc: 'OMR MRTS Rail Corridor (Chennai Beach ➔ Velachery MRTS)',
            type: 'train',
            stopsCount: 11,
            fare: 15
          });
        }
      }

      replyText = `🤖 **MoveSmart AI Routing Plan (Context-Aware)**:\n` +
                  `Planning journey from **${src}** (from previous context) to **${dest}**...\n\n`;

      if (matchedBuses.length === 0 && matchedRails.length === 0) {
        replyText += `❌ I couldn't find a direct transit option connecting these stops. Try selecting major hubs like **Tambaram**, **Guindy**, **Central**, or **Broadway**.`;
      } else {
        const queryHour = parseHourFromMessage(cleanMsg);
        const peakHourCongestion = isPeakHour(queryHour);

        if (peakHourCongestion) {
          replyText += `⚠️ **PEAK HOUR TRAFFIC WARNING (Requested Time: ${queryHour}:00)**: Heavy GST Road and OMR gridlocks (+30 mins delay for buses).\n\n` +
                       `💡 **AI RECOMMENDATION**: We highly suggest boarding **Suburban Train S1** or **Chennai Metro Blue Line** to bypass road congestion!\n\n` +
                       `Click a card below to launch Live Tracking:`;
        } else {
          replyText += `🟢 Road conditions are clear. Estimated road delay is minimal.\n\n` +
                       `Click a card below to launch Live Tracking:`;
        }
        suggestions = [...matchedRails, ...matchedBuses];
      }
    } else {
      const stoppingVehicles = vehicles.filter(v => v.stops.some(s => areStopsEquivalent(s, currentStop)));
      replyText = `📍 **Interchange Info: ${currentStop}**\n\n` +
                  `This is a major station in our digital twin grid. The following active services stop here:\n` +
                  stoppingVehicles.map(v => `• **${v.name}** (${v.type.toUpperCase()}) - ${v.route}`).join('\n') +
                  `\n\n*Tip*: Tell me your destination to plan a trip, e.g. *\"to Guindy\"* or *\"to Airport\"*.`;
    }
  }
  // 9. CONVERSATIONAL FALLBACK
  else if (cleanMsg.includes('thank') || cleanMsg.includes('thanks') || cleanMsg.includes('nandri')) {
    replyText = "🙏 **Nandri (Thank you)!** You are very welcome. I am always here to assist with your Chennai travels. Have a safe, comfortable, and smart journey! Let me know if you need anything else.";
  }
  else if (cleanMsg.includes('who are you') || cleanMsg.includes('name') || cleanMsg.includes('what are you') || cleanMsg.includes('bot') || cleanMsg.includes('assistant')) {
    replyText = "🤖 I am **MoveSmart Chennai AI**, your personal virtual travel assistant. I am built using advanced transit modeling and live road telemetry to help you navigate Chennai's buses, trains, and metros efficiently!";
  }
  else {
    replyText = "🤖 **Hello! Chennai MoveSmart AI here.**\n\nI didn't quite catch any stop names or specific commands. I can assist you with:\n" +
                "• **Route Planning**: Type e.g., *\"Tambaram to Guindy\"* or *\"Broadway to Kelambakkam\"*.\n" +
                "• **Fares**: Ask *\"How much is the fare?\"* or *\"Metro ticket costs\"*.\n" +
                "• **Real-time Delays**: Ask *\"Is Bus 21G delayed?\"* or *\"Check road traffic status\"*.\n\n" +
                "Just type a question, or select stops from the dropdown inputs in the chat panel!";
  }

  res.json({ success: true, replyText, suggestions });
});

app.listen(PORT, () => {
  console.log(`SmartTransit Backend Server running at http://localhost:${PORT}`);
});
