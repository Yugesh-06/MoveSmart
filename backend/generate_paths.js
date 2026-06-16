// Helper script to generate exact coordinate points for our two routes
function interpolate(p1, p2, steps) {
  const points = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const lat = p1[0] + (p2[0] - p1[0]) * t;
    const lng = p1[1] + (p2[1] - p1[1]) * t;
    points.push([parseFloat(lat.toFixed(6)), parseFloat(lng.toFixed(6))]);
  }
  return points;
}

const waypoints1 = [
  { coord: [12.8427, 80.0768], name: "Kilambakkam Bus Terminus" },
  { coord: [12.8797, 80.0821], stops: ["Vandalur Zoo", "Vandalur Gate", "Iraniyamman Koil"] },
  { coord: [12.9038, 80.0894], stops: ["Perungalattur", "Perungalattur Lake View Stop", "Irumbuliyur"] },
  { coord: [12.9250, 80.1291], stops: ["Tambaram West Bus Stand", "MR Theatre"] },
  { coord: [12.9224, 80.1360], stops: ["Tambaram East Bus Stop", "Poondi Bazaar", "East Tambaram Convent", "Aathi Nagar"] },
  { coord: [12.9157, 80.1472], stops: ["Selaiyur", "Camp Road Junction Selaiyur", "Mahalakshmi Nagar", "Rajakilpakkam"] },
  { coord: [12.9221, 80.1652], stops: ["Kamarajapuram Camp Road", "Sembakkam", "Prince College", "Sivet"] },
  { coord: [12.9179, 80.1915], stops: ["Santhosapuram", "Vijaya Nagaram", "Medavakkam", "Medavakkam junction"] },
  { coord: [12.9035, 80.2165], stops: ["Pallavan Nagar", "Perumbakkam", "Bharathi Vidyalaya", "Global Hospital"] },
  { coord: [12.9012, 80.2269], stops: ["HCL Company", "Sholinganallur"] },
  { coord: [12.8899, 80.2458], stops: ["Pratyangira Temple", "Akkarai"] },
  { coord: [12.9126, 80.2505], stops: ["VGP Golden Beach", "Injambakkam", "Bethal Nagar"] },
  { coord: [12.9497, 80.2605], stops: ["Sai Baba Temple", "Vettuvankeni", "Bhuari Hotel", "Neelankarai"] },
  { coord: [12.9840, 80.2588], stops: ["Ice Factory", "Saint Anthony Church or Palavakkam", "Palavakkam", "Kottivakkam", "Thiruvalluvar Nagar RTO", "Thiruvanmiyur Depot", "Jayanthi Theatre"] }
];

const route1_coords = [];
const route1_stops = ["Kilambakkam Bus Terminus"];

for (let i = 0; i < waypoints1.length - 1; i++) {
  const start = waypoints1[i].coord;
  const end = waypoints1[i+1].coord;
  const stops = waypoints1[i+1].stops;
  
  // Interpolate
  const segment = interpolate(start, end, stops.length);
  // Add intermediate stops name
  route1_stops.push(...stops);
  
  // Add coordinates (avoid duplicating boundary points)
  if (i === 0) {
    route1_coords.push(...segment);
  } else {
    route1_coords.push(...segment.slice(1));
  }
}

console.log("Route 1 Stops count:", route1_stops.length);
console.log("Route 1 Coords count:", route1_coords.length);

// Route 2 Waypoints
const waypoints2 = [
  { coord: [12.9733, 80.1342], name: "Pozhichalur Canara Bank" },
  { coord: [12.9675, 80.1508], stops: ["Munneswaram Kovil", "Dr A B J Abdulkalam Nagar", "Moovar Nagar", "State Bank Colony", "Kotandaramar Kovil", "Tangarathinam Sweet Stall", "Abdul Farook Sahib Street", "Booth 55 Pallavaram Police Station or Adhithnar Athirumanamadapam"] },
  { coord: [12.9782, 80.1643], stops: ["Stephen Church", "Pallavaram Or English Electrical", "Thirusoolam National Airport"] },
  { coord: [12.9876, 80.1764], stops: ["Meenambakkam Metro", "Air Port Cargo"] },
  { coord: [13.0041, 80.2014], stops: ["Alandur Depot", "St Thomas Mount Head Post Office", "Alandur Metro"] },
  { coord: [13.0084, 80.2131], stops: ["Guindy Bus Terminus"] },
  { coord: [13.0210, 80.2232], stops: ["MGR Medical University", "Chellammal College", "Little Mount"] },
  { coord: [13.0298, 80.2384], stops: ["Saidapet Bridge", "Saidapet", "Thadandar Nagar", "Munipillai Chathiram", "SHB", "Nandanam Military Quarters"] },
  { coord: [13.0440, 80.2508], stops: ["Siet Col", "Vanavil", "DMS"] },
  { coord: [13.0588, 80.2520], stops: ["Thousand light Or U S Embassy", "Anand Theatre or Thousand Light"] },
  { coord: [13.0674, 80.2601], stops: ["Spensor Plaza TVS", "Lic", "Shanthi Theatre"] },
  { coord: [13.0827, 80.2707], stops: ["Simson Or Periyar Bridge", "Pallavan Salai", "MGR Central Station", "Nurse Quarters", "Central Dental College", "Parrys Corner"] },
  { coord: [13.0895, 80.2892], stops: ["Pallavan Salai", "MGR Central Station", "Nurse Quarters", "Central Dental College", "Parrys Corner", "Beach Station"] },
  { coord: [13.1118, 80.2942], stops: ["Clive Battery", "Royapuram Bus Stand"] }
];

const route2_coords = [];
const route2_stops = ["Canara Bank"]; // Start stop

for (let i = 0; i < waypoints2.length - 1; i++) {
  const start = waypoints2[i].coord;
  const end = waypoints2[i+1].coord;
  const stops = waypoints2[i+1].stops;
  
  const segment = interpolate(start, end, stops.length);
  route2_stops.push(...stops);
  
  if (i === 0) {
    route2_coords.push(...segment);
  } else {
    route2_coords.push(...segment.slice(1));
  }
}

console.log("Route 2 Stops count:", route2_stops.length);
console.log("Route 2 Coords count:", route2_coords.length);

console.log(JSON.stringify({
  route1: { stops: route1_stops, coords: route1_coords },
  route2: { stops: route2_stops, coords: route2_coords }
}));
