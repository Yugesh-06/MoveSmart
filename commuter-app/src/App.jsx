import React, { useState, useEffect } from 'react';
import { 
  Search, MapPin, AlertTriangle, Bell, BellOff, QrCode, 
  Shield, Navigation, Train, Bus, CheckCircle2, DollarSign, Clock, ArrowRight, Smartphone, ShieldCheck, Bot
} from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';

// Fix Leaflet icons issues
delete L.Icon.Default.prototype._getIconUrl;

// Setup Custom markers for commuter live tracking radar
const stopDotIcon = L.divIcon({
  className: 'custom-stop-dot-marker',
  html: `<div class="map-stop-dot"></div>`,
  iconSize: [10, 10],
  iconAnchor: [5, 5]
});

const startStopIcon = L.divIcon({
  className: 'custom-start-stop-marker',
  html: `<div class="map-stop-dot"></div><div class="map-start-tag">Start</div>`,
  iconSize: [10, 10],
  iconAnchor: [5, 5]
});

const endStopIcon = L.divIcon({
  className: 'custom-end-stop-marker',
  html: `<div class="map-stop-dot"></div><div class="map-end-tag">End</div>`,
  iconSize: [10, 10],
  iconAnchor: [5, 5]
});

const busPointerIcon = L.divIcon({
  className: 'custom-bus-pointer-marker',
  html: `<div class="map-bus-pointer">🚌</div>`,
  iconSize: [24, 24],
  iconAnchor: [12, 12]
});

const metroPointerIcon = L.divIcon({
  className: 'custom-metro-pointer-marker',
  html: `<div class="map-bus-pointer" style="background: #0ea5e9; box-shadow: 0 0 10px rgba(14, 165, 233, 0.5);">🚇</div>`,
  iconSize: [24, 24],
  iconAnchor: [12, 12]
});

const trainPointerIcon = L.divIcon({
  className: 'custom-train-pointer-marker',
  html: `<div class="map-bus-pointer" style="background: #10b981; box-shadow: 0 0 10px rgba(16, 185, 129, 0.5);">🚆</div>`,
  iconSize: [24, 24],
  iconAnchor: [12, 12]
});

// Helper component to dynamically change map view center when target coordinates update
const ChangeMapCenter = ({ center }) => {
  const map = useMap();
  useEffect(() => {
    if (center && center[0] && center[1]) {
      map.setView(center, map.getZoom());
    }
  }, [center, map]);
  return null;
};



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

// --- Local Hardcoded Routing Data ---
const ROUTES_MOCK = {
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
          color: '#3b82f6'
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
          color: '#10b981'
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
          color: '#f59e0b'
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
          color: '#3b82f6'
        }
      ],
      totalDuration: 45,
      totalCost: 15,
      carbonSaved: '1.2 kg CO2',
      badges: ['Pocket Friendly']
    }
  ],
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
          color: '#3b82f6'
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
          color: '#10b981'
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
          color: '#ef4444'
        }
      ],
      totalDuration: 90,
      totalCost: 22,
      carbonSaved: '0.9 kg CO2',
      badges: ['Heavy Delays', 'Cheapest']
    }
  ]
};

export default function App() {
  // Wizard steps: 0 = Intro, 1 = Search & Results, 2 = Live Tracking & Status
  const [step, setStep] = useState(0);
  const [vehicles, setVehicles] = useState([]);
  const [activeIncidents, setActiveIncidents] = useState([]);
  const [fromStop, setFromStop] = useState('Kilambakkam Bus Terminus');
  const [toStop, setToStop] = useState('Sholinganallur');
  const [selectedMode, setSelectedMode] = useState('bus'); // 'bus', 'metro', 'train', 'multimodal'
  const [selectedVehicleId, setSelectedVehicleId] = useState('v-bus-95xct');
  const [selectedTime, setSelectedTime] = useState('09:00 AM (Active)');
  const [proximityAlertActive, setProximityAlertActive] = useState(false);
  const [alertTriggered, setAlertTriggered] = useState(false);
  const [gpsVerified, setGpsVerified] = useState(true);
  const [verificationDistance, setVerificationDistance] = useState(0);
  const [showQRModal, setShowQRModal] = useState(false);
  const [driverSession, setDriverSession] = useState({ loggedIn: false, busNo: '', gpsActive: false });
  const [occupancyProjections, setOccupancyProjections] = useState([]);

  // Search Flow states
  const [hasSearched, setHasSearched] = useState(false);
  const [selectedBusResult, setSelectedBusResult] = useState('');

  // AI Assistant States
  const chatScrollRef = React.useRef(null);
  const [showAIChat, setShowAIChat] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { sender: 'bot', text: '👋 **Vanakkam! Welcome to Chennai MoveSmart AI.**\n\nI am your conversational travel assistant. I can help you plan routes across MTC Buses, Suburban Rails, and the Chennai Metro, check live road traffic, or compare transit fares.\n\nSelect stops below or type where you want to go, and I will recommend the best, traffic-free transit route!' }
  ]);
  const [aiSourceStop, setAiSourceStop] = useState('Tambaram');
  const [aiDestStop, setAiDestStop] = useState('Guindy');
  const [typedMessage, setTypedMessage] = useState('');
  const [preferredMode, setPreferredMode] = useState('all'); // 'all', 'bus', 'train', 'metro'

  const handleAISuggest = async (src, dest) => {
    if (!src || !dest || src === dest) {
      setChatMessages(prev => [...prev, { sender: 'bot', text: '⚠️ Please select a valid, distinct source and destination stop!' }]);
      return;
    }

    const userQuery = `Plan journey from "${src}" to "${dest}"`;
    setChatMessages(prev => [...prev, { sender: 'user', text: userQuery }]);

    try {
      setChatMessages(prev => [...prev, { sender: 'bot', text: '🤖 MoveSmart AI is thinking...', thinking: true }]);

      const res = await fetch('http://localhost:5000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userQuery })
      });
      const data = await res.json();

      if (data.success) {
        setChatMessages(prev => {
          const filtered = prev.filter(m => !m.thinking);
          return [...filtered, { sender: 'bot', text: data.replyText, suggestions: data.suggestions }];
        });
      }
    } catch (err) {
      console.error('Error fetching chatbot response:', err);
      setChatMessages(prev => {
        const filtered = prev.filter(m => !m.thinking);
        return [...filtered, { sender: 'bot', text: '⚠️ AI assistant is temporarily offline. Please check your connection!' }];
      });
    }
  };

  const handleSendTextMessage = async () => {
    if (!typedMessage.trim()) return;
    const text = typedMessage;
    setTypedMessage('');

    setChatMessages(prev => [...prev, { sender: 'user', text }]);

    try {
      setChatMessages(prev => [...prev, { sender: 'bot', text: '🤖 AI is analyzing...', thinking: true }]);

      const res = await fetch('http://localhost:5000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text })
      });
      const data = await res.json();

      if (data.success) {
        setChatMessages(prev => {
          const filtered = prev.filter(m => !m.thinking);
          return [...filtered, { sender: 'bot', text: data.replyText, suggestions: data.suggestions }];
        });

        if (data.suggestions && data.suggestions.length > 0) {
          let foundStops = [];
          const sortedStops = [...ALL_UNIQUE_STOPS].sort((a,b) => b.length - a.length);
          const cleanText = text.toLowerCase();
          for (const stop of sortedStops) {
            if (cleanText.includes(stop.toLowerCase())) {
              foundStops.push(stop);
            }
          }
          if (foundStops.length >= 2) {
            const idx0 = cleanText.indexOf(foundStops[0].toLowerCase());
            const idx1 = cleanText.indexOf(foundStops[1].toLowerCase());
            setAiSourceStop(idx0 < idx1 ? foundStops[0] : foundStops[1]);
            setAiDestStop(idx0 < idx1 ? foundStops[1] : foundStops[0]);
          }
        }
      }
    } catch (err) {
      console.error('Error calling chat API:', err);
      setChatMessages(prev => {
        const filtered = prev.filter(m => !m.thinking);
        return [...filtered, { sender: 'bot', text: '⚠️ AI assistant is temporarily offline. Please check your connection!' }];
      });
    }
  };

  // Auto-scroll chat history to bottom
  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [chatMessages, showAIChat]);

  // Click-to-Track handler inside chat suggestion cards
  const handleSelectFromChat = (sug) => {
    const vehicle = vehicles.find(v => v.id === sug.id);
    if (!vehicle) return;
    
    const hasSource = vehicle.stops.includes(aiSourceStop);
    const hasDest = vehicle.stops.includes(aiDestStop);
    
    if (hasSource && hasDest && vehicle.stops.indexOf(aiSourceStop) < vehicle.stops.indexOf(aiDestStop)) {
      setFromStop(aiSourceStop);
      setToStop(aiDestStop);
    } else {
      setFromStop(vehicle.stops[0]);
      setToStop(vehicle.stops[vehicle.stops.length - 1]);
    }
    
    setHasSearched(true);
    setSelectedBusResult(sug.id);
    setSelectedVehicleId(sug.id);
    setSelectedMode(sug.type);
    setSelectedTime('09:00 AM (Active)');
    setStep(2); // Instantly transition to Live Status Tracking step!
    setShowAIChat(false); // Close mobile drawer if open
  };

  // Chatbot UI interface renderer
  const renderChatbotInterface = () => {
    return (
      <div className="ai-chat-interface-wrapper">
        <div 
          className="chat-history-container"
          ref={chatScrollRef}
        >
          {chatMessages.map((msg, idx) => (
            <div 
              key={idx} 
              className={`chat-message-bubble-wrapper ${msg.sender === 'user' ? 'msg-user' : 'msg-bot'}`}
            >
              {msg.sender === 'bot' && (
                <div className="bot-avatar">🤖</div>
              )}
              <div className="chat-message-bubble">
                {msg.thinking ? (
                  <div className="typing-indicator-dots">
                    <span className="dot animate-pulse"></span>
                    <span className="dot animate-pulse delay-75"></span>
                    <span className="dot animate-pulse delay-150"></span>
                  </div>
                ) : (
                  <div className="msg-text-content">
                    {msg.text.split('\n').map((para, i) => {
                      if (para.trim().startsWith('•') || para.trim().startsWith('-')) {
                        return (
                          <div key={i} className="pl-3 -indent-3 text-[10px] leading-normal text-slate-300 mt-1">
                            {para}
                          </div>
                        );
                      }
                      return (
                        <p key={i} className="text-[10px] leading-relaxed text-slate-200 m-0 mb-1.5 last:mb-0">
                          {para}
                        </p>
                      );
                    })}
                  </div>
                )}

                {/* Suggestions Cards */}
                {msg.suggestions && msg.suggestions.length > 0 && (
                  <div className="chat-suggestions-list mt-2.5 space-y-2">
                    {msg.suggestions.map((sug) => (
                      <div 
                        key={sug.id}
                        onClick={() => handleSelectFromChat(sug)}
                        className={`chat-suggestion-card border rounded-xl p-2 cursor-pointer transition-all hover:bg-white/5 ${
                          sug.type === 'metro' 
                            ? 'border-sky-500/20 bg-sky-950/5' 
                            : sug.type === 'train' 
                              ? 'border-emerald-500/20 bg-emerald-950/5' 
                              : 'border-amber-500/20 bg-amber-950/5'
                        }`}
                      >
                        <div className="d-flex justify-content-between align-items-center">
                          <div>
                            <span className={`badge badge-${sug.type} text-[6.5px] px-1.5 py-0.5 font-bold`}>
                              {sug.name}
                            </span>
                            <h5 className="text-[9.5px] font-bold text-white mt-1 mb-0">{sug.desc || 'Transit Route'}</h5>
                            <span className="text-[7.5px] text-slate-400 block mt-0.5">
                              {sug.stopsCount ? `${sug.stopsCount} stops stage` : 'Live telemetry tracking'}
                            </span>
                          </div>
                          <div className="text-right">
                            <span className="text-[9px] font-bold text-cyan-300">₹{sug.fare}</span>
                            <span className="text-[7px] text-indigo-400 font-bold block mt-1 hover:underline">
                              Track Live ➔
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Quick prompt chips */}
        <div className="chat-quick-prompts shrink-0">
          <button onClick={() => { setTypedMessage('How do I plan a trip from Tambaram to Central?'); }}>Plan Tambaram ➔ Central</button>
          <button onClick={() => { setTypedMessage('Is Bus 21G delayed?'); }}>Status of Bus 21G</button>
          <button onClick={() => { setTypedMessage('How to book ETM tickets?'); }}>How to book ticket?</button>
          <button onClick={() => { setTypedMessage('Check Chennai road traffic status'); }}>Traffic Update</button>
        </div>

        {/* Input box row */}
        <div className="chat-input-row shrink-0">
          {/* Quick stop selection selectors inside chat */}
          <div className="chat-stop-selectors-overlay d-flex gap-1 align-items-center mb-1.5">
            <select 
              value={aiSourceStop} 
              onChange={(e) => setAiSourceStop(e.target.value)}
              className="chat-select-input flex-1"
            >
              <option value="">From...</option>
              {ALL_UNIQUE_STOPS.map(stop => (
                <option key={stop} value={stop}>{stop}</option>
              ))}
            </select>
            <span className="text-[8px] text-slate-500">➔</span>
            <select 
              value={aiDestStop} 
              onChange={(e) => setAiDestStop(e.target.value)}
              className="chat-select-input flex-1"
            >
              <option value="">To...</option>
              {ALL_UNIQUE_STOPS.map(stop => (
                <option key={stop} value={stop}>{stop}</option>
              ))}
            </select>
            <button 
              onClick={() => handleAISuggest(aiSourceStop, aiDestStop)}
              className="chat-select-go-btn"
            >
              Find 🔍
            </button>
          </div>

          <div className="d-flex w-full gap-2">
            <input 
              type="text" 
              value={typedMessage} 
              onChange={(e) => setTypedMessage(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') handleSendTextMessage(); }}
              placeholder="Type message to MoveSmart AI..."
              className="chat-text-input flex-1"
            />
            <button 
              onClick={handleSendTextMessage}
              className="chat-send-btn"
            >
              Send
            </button>
          </div>
        </div>
      </div>
    );
  };

  // Handle Book Ticket modal popup
  const handleBookTicket = () => setShowQRModal(true);

  // Get segment details based on search inputs (fromStop, toStop) and selected vehicle
  const getSelectedSegmentDetails = () => {
    let stopsList = [];
    let routeName = 'Chennai Transit';
    let defaultFare = 20;

    const bus = vehicles.find(v => v.id === selectedVehicleId);
    if (bus) {
      stopsList = bus.stops || [];
      routeName = bus.name;
      defaultFare = bus.type === 'metro' ? 40 : bus.type === 'train' ? 15 : 20;
    } else {
      // Fallback local lookup if vehicles list is not yet loaded
      if (selectedVehicleId === 'v-bus-95xct') { stopsList = ROUTE_95XCT_STOPS; routeName = 'MTC Bus 95XCT'; }
      else if (selectedVehicleId === 'v-bus-18g') { stopsList = ROUTE_18G_STOPS; routeName = 'MTC Bus 18G'; }
      else if (selectedVehicleId === 'v-bus-21g') { stopsList = ROUTE_21G_STOPS; routeName = 'MTC Bus 21G'; }
      else if (selectedVehicleId === 'v-bus-570') { stopsList = ROUTE_570_STOPS; routeName = 'MTC Bus 570'; }
      else if (selectedVehicleId === 'v-bus-102') { stopsList = ROUTE_102_STOPS; routeName = 'MTC Bus 102'; }
      else if (selectedVehicleId === 'v-bus-70') { stopsList = ROUTE_70_STOPS; routeName = 'MTC Bus 70'; }
      else if (selectedVehicleId === 'v-bus-95') { stopsList = ROUTE_95_STOPS; routeName = 'MTC Bus 95'; }
      else if (selectedVehicleId === 'v-bus-47') { stopsList = ROUTE_47_STOPS; routeName = 'MTC Bus 47'; }
      else if (selectedVehicleId === 'v-suburban-beach-tam') { stopsList = ROUTE_SUBURBAN_STOPS; routeName = 'Suburban Train S1'; defaultFare = 15; }
      else if (selectedVehicleId === 'v-mrts-beach-vel') { stopsList = ROUTE_MRTS_STOPS; routeName = 'MRTS Train M1'; defaultFare = 15; }
      else if (selectedVehicleId === 'v-metro-blue') { stopsList = ROUTE_METRO_BLUE_STOPS; routeName = 'Metro Blue Line'; defaultFare = 40; }
      else if (selectedVehicleId === 'v-metro-green') { stopsList = ROUTE_METRO_GREEN_STOPS; routeName = 'Metro Green Line'; defaultFare = 40; }
    }

    const fromIdx = stopsList.indexOf(fromStop);
    const toIdx = stopsList.indexOf(toStop);
    
    if (fromIdx !== -1 && toIdx !== -1 && fromIdx < toIdx) {
      const stopsCount = toIdx - fromIdx;
      // Metro/Trains have fixed fares or standard fares, buses ₹5/stop stage (min 10)
      const isBus = selectedVehicleId && selectedVehicleId.startsWith('v-bus-');
      const fare = isBus ? Math.max(10, stopsCount * 5) : defaultFare;
      return {
        valid: true,
        routeName,
        fromIndex: fromIdx,
        toIndex: toIdx,
        fare,
        stopsCount
      };
    }
    
    return {
      valid: false,
      routeName,
      fromIndex: 0,
      toIndex: stopsList.length > 0 ? stopsList.length - 1 : 10,
      fare: defaultFare,
      stopsCount: stopsList.length > 0 ? stopsList.length - 1 : 10
    };
  };

  // Automatic transition from welcome screen (Step 0) to search screen (Step 1)
  useEffect(() => {
    if (step === 0) {
      const timer = setTimeout(() => {
        setStep(1);
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [step]);

  // Poll central backend server for live GPS coordinates and incidents
  const fetchState = async () => {

    try {
      const response = await fetch('http://localhost:5000/api/transit-state');
      const data = await response.json();
      setVehicles(data.vehicles || []);
      setActiveIncidents(data.incidents || []);
      setGpsVerified(data.gpsVerified !== undefined ? data.gpsVerified : true);
      setVerificationDistance(data.verificationDistance || 0);
      setDriverSession(data.driverSession || { loggedIn: false, busNo: '', gpsActive: false });
      setOccupancyProjections(data.occupancyProjections || []);
    } catch (err) {
      console.error('Error fetching transit state from backend:', err);
    }
  };

  useEffect(() => {
    fetchState();
    const interval = setInterval(fetchState, 1500); // poll every 1.5 seconds
    return () => clearInterval(interval);
  }, []);

  // Compute delays status
  const isBusDelayed = activeIncidents.some(inc => inc.id === 'inc-mt-road' && inc.active);
  const routesKey = (fromStop === 'TAMBARAM' && toStop === 'CENTRAL') 
    ? (isBusDelayed ? 'TAMBARAM-CENTRAL-DELAYED' : 'TAMBARAM-CENTRAL')
    : null;
  const currentRoutes = routesKey ? ROUTES_MOCK[routesKey] : [];

  // Map modes to vehicle IDs
  useEffect(() => {
    if (selectedMode === 'bus') {
      setSelectedVehicleId(selectedBusResult && selectedBusResult.startsWith('v-bus-') ? selectedBusResult : 'v-bus-95xct');
    } else if (selectedMode === 'metro' || selectedMode === 'multimodal') {
      setSelectedVehicleId(selectedBusResult && selectedBusResult.includes('metro') ? selectedBusResult : 'v-metro-blue');
    } else if (selectedMode === 'train') {
      setSelectedVehicleId(selectedBusResult && (selectedBusResult.includes('train') || selectedBusResult.includes('suburban') || selectedBusResult.includes('mrts')) ? selectedBusResult : 'v-suburban-beach-tam');
    }
  }, [selectedMode, selectedBusResult]);

  // Book ETM ticket QR scan triggers REST API request
  const confirmETMScan = async () => {
    setShowQRModal(false);
    try {
      const busId = selectedVehicleId || 'v-bus-95xct';
      const details = getSelectedSegmentDetails();
      
      // Determine indices
      let fromIndex = details.fromIndex;
      let toIndex = details.toIndex;
      
      if (fromIndex === undefined || toIndex === undefined) {
        const bus = vehicles.find(v => v.id === busId);
        fromIndex = bus ? bus.pathIndex : 0;
        const totalStops = bus && bus.stops ? bus.stops.length : 10;
        toIndex = totalStops - 1;
      }
      
      const response = await fetch('http://localhost:5000/api/ticket/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          vehicleId: busId,
          fromIndex: fromIndex,
          toIndex: toIndex,
          count: 1
        })
      });
      const data = await response.json();
      if (data.success) {
        console.log('Ticket registered, bus occupancy increased.');
        fetchState(); // pull updated occupancy immediately
      }
    } catch (err) {
      console.error('Error registering ticket scan:', err);
    }
  };

  // Proximity Alert Trigger check
  const targetBus = vehicles.find(v => v.id === 'v-bus-95xct');
  const busPositionIndex = targetBus ? targetBus.pathIndex : 0;
  const activeTrackedVehicle = vehicles.find(v => v.id === selectedVehicleId) || targetBus;
  
  useEffect(() => {
    if (proximityAlertActive && busPositionIndex === 3 && !alertTriggered) {
      setAlertTriggered(true);
    }
  }, [busPositionIndex, proximityAlertActive, alertTriggered]);

  // Generate visual seating layout for the bus/train compartment
  const getSeatingMap = () => {
    if (!activeTrackedVehicle) return [];
    
    const capacity = activeTrackedVehicle.capacity || 45;
    const occupancy = activeTrackedVehicle.occupancy || 0;
    const occupancyRatio = occupancy / capacity;

    
    // We render a mock grid of 20 seats (4 columns x 5 rows)
    const seatsCount = 20;
    const occupiedCount = Math.min(seatsCount, Math.round(occupancyRatio * seatsCount));
    
    const seats = [];
    for (let i = 1; i <= seatsCount; i++) {
      seats.push({
        id: i,
        occupied: i <= occupiedCount
      });
    }
    return seats;
  };

  // --- HELPER RENDER FUNCTIONS FOR DUAL-MODE LAYOUT ---
  const renderMapSection = (isDesktop = false) => {
    const trackVehicle = step === 2 && activeTrackedVehicle;
    const centerLatLng = trackVehicle && trackVehicle.lat && trackVehicle.lng 
      ? [trackVehicle.lat, trackVehicle.lng] 
      : [13.04, 80.21]; // Chennai Center
    const zoomLevel = trackVehicle ? 12.5 : 11.5;

    return (
      <div className="commuter-map-container" style={{ height: '100%', width: '100%', border: 'none', borderRadius: isDesktop ? 0 : '16px' }}>
        {(activeTrackedVehicle || isDesktop) ? (
          <MapContainer 
            center={centerLatLng} 
            zoom={zoomLevel} 
            zoomControl={false}
            scrollWheelZoom={true}
            dragging={true}
            style={{ height: '100%', width: '100%', background: '#090d16' }}
          >
            <ChangeMapCenter center={centerLatLng} />
            <TileLayer
              url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
              attribution='&copy; CARTO'
            />
            {trackVehicle && trackVehicle.path && (
              <Polyline 
                positions={trackVehicle.path} 
                color={trackVehicle.type === 'metro' ? '#0ea5e9' : trackVehicle.type === 'train' ? '#10b981' : '#a855f7'} 
                weight={4} 
                opacity={0.8} 
              />
            )}
            {trackVehicle && trackVehicle.path && trackVehicle.path.map((pt, idx, arr) => {
              let stopIcon = stopDotIcon;
              if (idx === 0) stopIcon = startStopIcon;
              else if (idx === arr.length - 1) stopIcon = endStopIcon;
              return (
                <Marker 
                  key={`stop-${idx}`} 
                  position={[pt[0], pt[1]]} 
                  icon={stopIcon}
                />
              );
            })}
            {trackVehicle && (
              <Marker 
                position={[trackVehicle.lat, trackVehicle.lng]} 
                icon={trackVehicle.type === 'metro' ? metroPointerIcon : trackVehicle.type === 'train' ? trainPointerIcon : busPointerIcon}
              >
                <Popup>
                  <div className="p-1 text-slate-800" style={{ fontSize: '10px' }}>
                    <strong>{trackVehicle.name}</strong><br/>
                    Telemetry: {trackVehicle.source}
                  </div>
                </Popup>
              </Marker>
            )}
            {(!trackVehicle || isDesktop) && vehicles.map((v) => {
              if (trackVehicle && v.id === trackVehicle.id) return null;
              if (!v.lat || !v.lng) return null;
              let icon = busPointerIcon;
              if (v.type === 'metro') icon = metroPointerIcon;
              else if (v.type === 'train') icon = trainPointerIcon;
              return (
                <Marker 
                  key={v.id} 
                  position={[v.lat, v.lng]} 
                  icon={icon}
                >
                  <Popup>
                    <div className="p-1 text-slate-800" style={{ fontSize: '10px' }}>
                      <strong>{v.name}</strong><br/>
                      Route: {v.route}<br/>
                      Speed: {v.speed} | Load: {v.occupancy}/{v.capacity}
                    </div>
                  </Popup>
                </Marker>
              );
            })}
          </MapContainer>
        ) : (
          <div className="d-flex align-items-center justify-content-center h-full text-slate-400 font-bold text-xs" style={{ minHeight: '180px' }}>
            Connecting to Map Feed...
          </div>
        )}
      </div>
    );
  };

  const renderSearchResultsPanel = () => {
    if (!hasSearched) {
      return (
        <div className="glass-card p-3 space-y-2-5 text-left" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
          <div className="d-flex align-items-center gap-2 pb-2" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
            <span style={{ fontSize: '14px' }}>📋</span>
            <h3 className="text-[10px] font-bold text-slate-200 uppercase tracking-wider m-0">Passenger Guidelines</h3>
          </div>
          <div className="space-y-3" style={{ marginTop: '10px' }}>
            <div className="d-flex gap-2">
              <span style={{ fontSize: '12px', color: 'var(--color-bus)' }}>📡</span>
              <div>
                <strong className="text-slate-300" style={{ fontSize: '9px', display: 'block' }}>Multi-Source GPS Verification</strong>
                <span className="text-slate-400" style={{ fontSize: '8px', lineHeight: 1.3, display: 'block', marginTop: '2px' }}>
                  We cross-verify driver mobile and conductor ETM coordinates within 100 meters to guarantee verified tracking.
                </span>
              </div>
            </div>
            <div className="d-flex gap-2">
              <span style={{ fontSize: '12px', color: 'var(--accent-primary)' }}>🎫</span>
              <div>
                <strong className="text-slate-300" style={{ fontSize: '9px', display: 'block' }}>ETM Mobile QR Tickets</strong>
                <span className="text-slate-400" style={{ fontSize: '8px', lineHeight: 1.3, display: 'block', marginTop: '2px' }}>
                  Select a route, view seating layouts, and print tickets. Tapping "Simulate ETM Scan" updates seating maps instantly.
                </span>
              </div>
            </div>
            <div className="d-flex gap-2">
              <span style={{ fontSize: '12px', color: 'var(--color-metro)' }}>⚡</span>
              <div>
                <strong className="text-slate-300" style={{ fontSize: '9px', display: 'block' }}>AI Route & Risk Advisories</strong>
                <span className="text-slate-400" style={{ fontSize: '8px', lineHeight: 1.3, display: 'block', marginTop: '2px' }}>
                  AI automatically monitors road traffic and displays risk metrics to warn if train transfers might be missed.
                </span>
              </div>
            </div>
            <div className="d-flex gap-2">
              <span style={{ fontSize: '12px', color: '#f59e0b' }}>📞</span>
              <div>
                <strong className="text-slate-300" style={{ fontSize: '9px', display: 'block' }}>Emergency Transit Helpline</strong>
                <span className="text-slate-400" style={{ fontSize: '8px', lineHeight: 1.3, display: 'block', marginTop: '2px' }}>
                  For emergency assistance or complaints, call MTC Chennai Control Centre directly at 1913.
                </span>
              </div>
            </div>
          </div>
        </div>
      );
    }

    const allRoutes = [
      { id: 'v-bus-95xct', name: 'MTC BUS 95XCT', type: 'bus', stops: ROUTE_95XCT_STOPS, routeDesc: "Kilambakkam ➔ Sholinganallur ➔ Jayanthi Theatre", defaultFare: 25, timings: ['09:00 AM (Active)', '09:15 AM', '09:30 AM', '09:45 AM'] },
      { id: 'v-bus-18g', name: 'MTC BUS 18G', type: 'bus', stops: ROUTE_18G_STOPS, routeDesc: "Meenambakkam ➔ Broadway ➔ Royapuram", defaultFare: 30, timings: ['09:10 AM', '09:40 AM', '10:10 AM'] },
      { id: 'v-bus-21g', name: 'MTC BUS 21G', type: 'bus', stops: ROUTE_21G_STOPS, routeDesc: "Broadway ➔ Anna Square ➔ Guindy ➔ Tambaram", defaultFare: 20, timings: ['09:00 AM', '09:20 AM', '09:40 AM'] },
      { id: 'v-bus-570', name: 'MTC BUS 570', type: 'bus', stops: ROUTE_570_STOPS, routeDesc: "CMBT ➔ Guindy ➔ Sholinganallur ➔ Siruseri", defaultFare: 25, timings: ['09:05 AM', '09:35 AM', '10:05 AM'] },
      { id: 'v-bus-102', name: 'MTC BUS 102', type: 'bus', stops: ROUTE_102_STOPS, routeDesc: "Broadway ➔ Adyar ➔ Sholinganallur ➔ Kelambakkam", defaultFare: 22, timings: ['09:15 AM', '09:45 AM', '10:15 AM'] },
      { id: 'v-bus-70', name: 'MTC BUS 70', type: 'bus', stops: ROUTE_70_STOPS, routeDesc: "Tambaram ➔ Pallavaram ➔ Poonamallee ➔ Avadi", defaultFare: 15, timings: ['09:00 AM', '09:30 AM', '10:00 AM'] },
      { id: 'v-bus-95', name: 'MTC BUS 95', type: 'bus', stops: ROUTE_95_STOPS, routeDesc: "Tambaram ➔ Guindy ➔ Saidapet ➔ Parrys Corner", defaultFare: 20, timings: ['09:10 AM', '09:30 AM', '09:50 AM'] },
      { id: 'v-bus-47', name: 'MTC BUS 47', type: 'bus', stops: ROUTE_47_STOPS, routeDesc: "Villivakkam ➔ Anna Nagar ➔ Adyar ➔ Thiruvanmiyur", defaultFare: 18, timings: ['09:25 AM', '09:55 AM', '10:25 AM'] },
      { id: 'v-suburban-beach-tam', name: 'Suburban Train S1', type: 'train', stops: ROUTE_SUBURBAN_STOPS, routeDesc: "Chennai Beach ➔ Tambaram Suburban Line", defaultFare: 15, timings: ['09:05 AM (Active)', '09:25 AM', '09:45 AM'] },
      { id: 'v-mrts-beach-vel', name: 'MRTS Train M1', type: 'train', stops: ROUTE_MRTS_STOPS, routeDesc: "Chennai Beach ➔ Velachery MRTS", defaultFare: 15, timings: ['09:15 AM', '09:35 AM', '09:55 AM'] },
      { id: 'v-metro-blue', name: 'Chennai Metro Blue Line', type: 'metro', stops: ROUTE_METRO_BLUE_STOPS, routeDesc: "Wimco Nagar ➔ Airport Metro Line", defaultFare: 40, timings: ['09:00 AM (Active)', '09:10 AM', '09:20 AM'] },
      { id: 'v-metro-green', name: 'Chennai Metro Green Line', type: 'metro', stops: ROUTE_METRO_GREEN_STOPS, routeDesc: "Central ➔ St. Thomas Mount Metro Line", defaultFare: 40, timings: ['09:05 AM', '09:15 AM', '09:25 AM'] }
    ];

    const matchedRoutes = allRoutes.map(r => {
      const fromIdx = r.stops.findIndex(s => areStopsEquivalent(s, fromStop));
      const toIdx = r.stops.findIndex(s => areStopsEquivalent(s, toStop));
      const matches = fromIdx !== -1 && toIdx !== -1 && (r.type === 'train' || r.type === 'metro' ? true : fromIdx < toIdx);
      const stopsCount = matches ? Math.abs(toIdx - fromIdx) : 0;
      let fare = r.defaultFare;
      if (matches) {
        if (r.type === 'metro') fare = 40;
        else if (r.type === 'train') fare = 15;
        else fare = Math.max(10, stopsCount * 5);
      }
      return { ...r, matches, fromIdx, toIdx, stopsCount, fare };
    });

    const filteredRoutes = matchedRoutes.filter(r => preferredMode === 'all' || r.type === preferredMode);
    const activeMatches = filteredRoutes.filter(r => r.matches);
    const displayRoutes = activeMatches.length > 0 ? activeMatches : filteredRoutes;
    const noDirectMatches = activeMatches.length === 0;

    return (
      <div className="d-flex flex-column gap-2-5 text-left">
        <div className="d-flex justify-content-between align-items-center mb-1">
          <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Available Services ({fromStop} ➔ {toStop})</span>
          <button 
            onClick={() => {
              setHasSearched(false);
              setSelectedBusResult('');
            }} 
            className="text-[9px] text-cyan-400 font-bold hover:underline"
          >
            Clear Results
          </button>
        </div>

        {noDirectMatches && (
          <div className="p-2-5 bg-amber-950/20 border border-amber-500/20 rounded-xl text-slate-300 text-left leading-normal mb-3" style={{ fontSize: '9px' }}>
            ⚠️ No direct route connects "{fromStop}" to "{toStop}" in this direction. Showing all available transit options in the city.
          </div>
        )}

        {displayRoutes.map((r) => (
          <div 
            key={r.id}
            onClick={() => {
              setSelectedBusResult(r.id);
              setSelectedVehicleId(r.id);
              setSelectedMode(r.type);
            }}
            className={`p-3 rounded-xl border cursor-pointer transition-all duration-200 mb-3 ${
              selectedBusResult === r.id 
                ? 'bg-cyan-950/20 border-cyan-500/50 shadow-lg shadow-cyan-500/5' 
                : 'bg-slate-900/50 border-white/5 hover:border-white/10'
            }`}
          >
            <div className="d-flex justify-content-between align-items-start">
              <div>
                <span className={`badge badge-${r.type} font-bold text-[8px]`} style={{ padding: '2px 6px' }}>{r.name}</span>
                <h4 className="text-xs font-bold text-white mt-1.5">
                  {r.matches ? `${fromStop} ➔ ${toStop}` : r.stops[0] + " ➔ " + r.stops[r.stops.length - 1]}
                </h4>
                <p className="text-[9px] text-slate-400 mt-0.5">
                  {r.matches ? `Board at stop #${r.fromIdx + 1} | Ride ${r.stopsCount} stops` : `Full Service: ${r.routeDesc}`}
                </p>
              </div>
              <div className="text-right">
                <span className="text-[8px] font-bold text-emerald-400 d-flex align-items-center gap-1">
                  <span className="status-indicator-dot status-indicator-dot-active" style={{ width: '4px', height: '4px' }}></span>
                  Live GPS Active
                </span>
                <span className="text-xs font-bold text-white mt-1 block">₹{r.fare}.00</span>
              </div>
            </div>

            <div className="mt-3">
              <span className="text-[8px] font-bold text-slate-400 block mb-1.5 uppercase tracking-wider">Timings</span>
              <div className="d-flex gap-1.5" style={{ flexWrap: 'wrap' }}>
                {r.timings.map((time) => (
                  <div 
                    key={time}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedBusResult(r.id);
                      setSelectedVehicleId(r.id);
                      setSelectedMode(r.type);
                      setSelectedTime(time);
                    }}
                    className={`px-2 py-1 rounded text-[8px] font-bold ${
                      selectedBusResult === r.id && selectedTime === time
                        ? 'bg-cyan-500 text-white' 
                        : 'bg-slate-800 text-slate-300 border border-white/5'
                    }`}
                  >
                    {time.replace(' (Active)', '')}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}

        {selectedBusResult && (
          <button 
            onClick={() => setStep(2)}
            className="btn btn-primary w-full py-2-5 mt-2 d-flex align-items-center justify-content-center gap-1.5"
            style={{ borderRadius: '12px', fontSize: '0.85rem', fontWeight: 'bold', animation: 'pulse 1.2s infinite' }}
          >
            Get Status ➔
          </button>
        )}
      </div>
    );
  };

  const renderLiveTrackingDetails = () => {
    const details = getSelectedSegmentDetails();
    return (
      <div className="text-left">
        {/* GPS Verification Banner */}
        {selectedMode === 'bus' && (
          <section className="mb-3">
            {!driverSession.gpsActive ? (
              <div className="d-flex align-items-center gap-2 px-3 py-2 bg-slate-900/60 border border-amber-500/20 rounded-xl">
                <div className="status-indicator-dot" style={{ width: '8px', height: '8px', backgroundColor: 'var(--color-bus)', boxShadow: '0 0 8px var(--color-bus)', animation: 'pulse 1.5s infinite' }}></div>
                <div>
                  <h4 className="text-xs font-bold text-amber-500 m-0">GPS Telemetry: Offline</h4>
                  <p className="text-slate-400 m-0 mt-0.5" style={{ fontSize: '8px', lineHeight: 1.2 }}>
                    Driver duty has not started. Real-time hybrid GPS verification pending driver login.
                  </p>
                </div>
              </div>
            ) : gpsVerified ? (
              <div className="d-flex align-items-center gap-2 px-3 py-2 bg-emerald-950/20 border border-emerald-500/20 rounded-xl">
                <div className="status-indicator-dot status-indicator-dot-active" style={{ width: '8px', height: '8px' }}></div>
                <div>
                  <h4 className="text-xs font-bold text-emerald-400 m-0">GPS Status: verified (High Confidence)</h4>
                  <p className="text-slate-400 m-0 mt-0.5" style={{ fontSize: '8px', lineHeight: 1.2 }}>
                    Driver phone and ETM GPS matched. Distance: {Math.round(verificationDistance)}m.
                  </p>
                </div>
              </div>
            ) : (
              <div className="d-flex align-items-center gap-2 px-3 py-2 bg-rose-950/20 border border-rose-500/30 rounded-xl">
                <div className="status-indicator-dot" style={{ width: '8px', height: '8px', backgroundColor: 'var(--color-danger)', boxShadow: '0 0 8px var(--color-danger)', animation: 'pulse 1.5s infinite' }}></div>
                <div>
                  <h4 className="text-xs font-bold text-rose-400 m-0">GPS Verification mismatch</h4>
                  <p className="text-slate-300 m-0 mt-0.5" style={{ fontSize: '8px', lineHeight: 1.2 }}>
                    Driver & ETM GPS out of range ({Math.round(verificationDistance)}m). Hardware GPS backup active.
                  </p>
                </div>
              </div>
            )}
          </section>
        )}

        {/* Smart Interchange Guarantee & AI Predictions */}
        <section className="mb-3 d-flex flex-column gap-2">
          {/* Connection Risk */}
          {isBusDelayed && selectedMode === 'bus' ? (
            <div className="d-flex align-items-center gap-2 px-3 py-2 bg-amber-950/25 border border-amber-500/20 rounded-xl">
              <AlertTriangle className="text-amber-500 shrink-0" style={{ width: '16px', height: '16px' }} />
              <div>
                <h4 className="text-xs font-bold text-amber-500 m-0">Connection Risk: HIGH</h4>
                <p className="text-slate-300 m-0 mt-0.5" style={{ fontSize: '8px', lineHeight: 1.2 }}>
                  Guindy Metro connection (09:12 AM) will be missed. Take Suburban Train S1 (09:08 AM) instead.
                </p>
              </div>
            </div>
          ) : (
            <div className="d-flex align-items-center gap-2 px-3 py-2 bg-slate-900/60 border border-white/5 rounded-xl">
              <ShieldCheck className="text-emerald-400 shrink-0" style={{ width: '16px', height: '16px' }} />
              <div>
                <h4 className="text-xs font-bold text-slate-300 m-0">Smart Connection: SECURE</h4>
                <p className="text-slate-400 m-0 mt-0.5" style={{ fontSize: '8px', lineHeight: 1.2 }}>
                  Seamless 3-minute transit transfer active at Guindy Interchange Hub.
                </p>
              </div>
            </div>
          )}

          {/* Delay warning */}
          {isBusDelayed && selectedMode === 'bus' ? (
            <div className="d-flex align-items-center gap-2 px-3 py-2 bg-rose-950/20 border border-rose-500/20 rounded-xl">
              <AlertTriangle className="text-rose-400 shrink-0" style={{ width: '16px', height: '16px', animation: 'pulse 1.5s infinite' }} />
              <div>
                <h4 className="text-xs font-bold text-rose-400 m-0">Road Blockage delay active: +35 mins</h4>
                <p className="text-slate-400 m-0 mt-0.5" style={{ fontSize: '8px', lineHeight: 1.2 }}>AI recommends switching to Chennai Metro line to bypass Mount Road delay.</p>
              </div>
            </div>
          ) : (
            <div className="d-flex align-items-center gap-2 px-3 py-2 bg-emerald-950/25 border border-emerald-500/10 rounded-xl">
              <ShieldCheck className="text-emerald-400 shrink-0" style={{ width: '16px', height: '16px' }} />
              <div>
                <h4 className="text-xs font-bold text-emerald-400 m-0">AI prediction: Normal Operations</h4>
                <p className="text-slate-400 m-0 mt-0.5" style={{ fontSize: '8px' }}>Route is clear. Expected arrival at destination on time.</p>
              </div>
            </div>
          )}
        </section>

        {/* Visual Seat Map Grid */}
        <div className="seating-section mb-3">
          <div className="d-flex justify-content-between align-items-center mb-2">
            <div>
              <span className="font-bold text-slate-300" style={{ fontSize: '10px', textTransform: 'uppercase' }}>Live Seating Availability</span>
              <p className="text-muted m-0" style={{ fontSize: '8px' }}>Pulsing red seats are currently booked</p>
            </div>
            <span className="badge badge-metro" style={{ fontSize: '8px', padding: '1px 5px' }}>
              {activeTrackedVehicle 
                ? `${activeTrackedVehicle.capacity - activeTrackedVehicle.occupancy} Vacant` 
                : 'Loading...'}
            </span>
          </div>

          <div className="bus-compartment-body">
            <div className="bus-compartment-driver-row">
              <span className="text-slate-500 font-bold" style={{ fontSize: '8px' }}>🎛️ DRIVER</span>
              <div 
                className="d-flex align-items-center justify-content-center text-slate-400"
                style={{ 
                  width: '16px', 
                  height: '16px', 
                  borderRadius: '50%',
                  border: '1.5px solid #475569',
                  fontSize: '9px',
                  fontWeight: '800'
                }}
              >
                ⚙️
              </div>
            </div>
            
            <div className="seat-map-grid">
              {getSeatingMap().map((seat, index) => {
                const isAisleCell = (index + 1) % 4 === 3;
                return (
                  <React.Fragment key={seat.id}>
                    {isAisleCell && <div className="seat-grid-cell-aisle"></div>}
                    <div className={`seat-item-box ${seat.occupied ? 'seat-item-box-occupied' : 'seat-item-box-vacant'}`}>
                      {seat.id}
                    </div>
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        </div>

        {/* Stop-by-Stop Occupancy Projections */}
        {selectedMode === 'bus' && occupancyProjections.length > 0 && (
          <div className="glass-card p-3 mb-3" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
            <div className="mb-2">
              <span className="font-bold text-slate-300" style={{ fontSize: '10px', textTransform: 'uppercase' }}>🚍 Stop-by-Stop Occupancy Projections</span>
              <p className="text-muted m-0" style={{ fontSize: '8px' }}>Passenger load calculated dynamically from ETM ticket sales</p>
            </div>
            
            <div className="d-flex flex-column gap-2" style={{ maxHeight: '180px', overflowY: 'auto', paddingRight: '4px' }}>
              {occupancyProjections.map((proj) => {
                const isCurrent = vehicles.find(v => v.id === selectedVehicleId)?.pathIndex === proj.index;
                const crowdingColor = proj.occupancy >= 40 ? 'var(--color-danger)' : proj.occupancy >= 25 ? 'var(--color-bus)' : 'var(--color-success)';
                
                return (
                  <div 
                    key={proj.index} 
                    className="d-flex align-items-center justify-content-between p-2"
                    style={{ 
                      backgroundColor: isCurrent ? 'rgba(139, 92, 246, 0.08)' : 'rgba(255, 255, 255, 0.01)',
                      border: isCurrent ? '1px solid rgba(139, 92, 246, 0.2)' : '1px solid rgba(255,255,255,0.03)',
                      borderRadius: '8px'
                    }}
                  >
                    <div className="d-flex align-items-center gap-2">
                      <span style={{ fontSize: '8px', color: isCurrent ? 'var(--accent-primary)' : '#94a3b8' }}>
                        {isCurrent ? '⚡' : `${proj.index + 1}`}
                      </span>
                      <span className="font-bold text-slate-300" style={{ fontSize: '9px' }}>{proj.stop}</span>
                    </div>
                    
                    <div className="text-right">
                      <span className="font-bold text-[9px]" style={{ color: crowdingColor }}>
                        {proj.occupancy} passengers
                      </span>
                      <span className="text-muted block text-[7px]" style={{ marginTop: '1px' }}>
                        +{proj.boardings} board | -{proj.alightings} alight
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ETM / QR Ticket Scan Trigger */}
        <div className="shrink-0 space-y-2 mt-2">
          <button 
            onClick={handleBookTicket}
            className="btn btn-primary w-full py-2-5 d-flex align-items-center justify-content-center gap-1.5"
            style={{ borderRadius: '12px', fontSize: '0.8rem', fontWeight: 'bold' }}
            id="btn-book-ticket"
          >
            <QrCode style={{ width: '16px', height: '16px' }} /> Book & Scan ETM Unified Ticket
          </button>
          
          <button 
            onClick={resetWizard}
            className="btn btn-secondary w-full py-2"
            style={{ borderRadius: '12px' }}
          >
            Plan New Journey
          </button>
        </div>
      </div>
    );
  };

  // Reset wizard
  const resetWizard = () => {
    setStep(1);
    setHasSearched(false);
    setSelectedBusResult('');
    setProximityAlertActive(false);
    setAlertTriggered(false);
  };

  return (
    <div className="app-root-container mobile-mode">
      
      {/* Mobile Phone Frame */}
      <div className="phone-frame">
        <div className="phone-notch">
          <div className="phone-notch-dot"></div>
        </div>
        
        {/* Header Bar */}
        {step > 0 && (
          <div className="phone-view-top-header shrink-0 d-flex justify-content-between align-items-center px-3 border-b border-white/5">
            <span className="text-xs font-bold text-white tracking-wide">MoveSmart Chennai</span>
            <div className="d-flex align-items-center gap-1.5">
              <div className="status-indicator-dot status-indicator-dot-active" style={{ width: '5px', height: '5px' }}></div>
              <span className="text-[7.5px] font-bold text-emerald-400">Live GPS</span>
            </div>
          </div>
        )}
        
        <div className={`phone-content d-flex flex-column ${step === 0 ? 'welcome-step' : ''}`}>

          {/* Step progress bar wrapper (Not visible on Welcome Splash step 0) */}
          {step > 0 && (
            <div className="step-progress-wrapper shrink-0" style={{ gap: '6px', margin: '8px 12px 0 12px' }}>
              <div className={`step-circle ${step === 1 ? 'step-circle-active' : 'step-circle-completed'}`}>
                {step > 1 ? '✓' : '1'}
              </div>
              <span className="text-muted" style={{ fontSize: '9px', fontWeight: 'bold' }}>Plan Route</span>
              <div className={`step-connector-line ${step > 1 ? 'step-connector-line-active' : ''}`} style={{ flex: '0 0 40px' }}></div>
              <div className={`step-circle ${step === 2 ? 'step-circle-active' : ''}`}>
                2
              </div>
              <span className="text-muted" style={{ fontSize: '9px', fontWeight: 'bold' }}>Live Tracking</span>
            </div>
          )}

          {/* SMS Proximity alarm banner overlays */}
          {alertTriggered && (
            <div className="sms-banner shrink-0" style={{ zIndex: 100, margin: '8px 12px' }}>
              <div 
                className="d-flex align-items-center justify-content-center"
                style={{ 
                  padding: '8px',
                  backgroundColor: 'rgba(168, 85, 247, 0.15)',
                  borderRadius: '8px',
                  color: 'var(--accent-primary)',
                  border: '1px solid rgba(168, 85, 247, 0.2)'
                }}
              >
                <Bell className="shrink-0" style={{ width: '14px', height: '14px', animation: 'pulse 1.2s infinite' }} />
              </div>
              <div className="flex-1">
                <div className="d-flex align-items-center justify-content-between">
                  <span className="text-[10px] font-bold text-white">MoveSmart Proximity Alert</span>
                  <span className="text-muted text-[8px]">Just Now</span>
                </div>
                <p className="text-slate-300 mt-1 leading-normal" style={{ fontSize: '9px' }}>
                  Your bus <strong>{activeTrackedVehicle?.name || 'MTC Bus'}</strong> is 100 meters away from {activeTrackedVehicle?.stops ? activeTrackedVehicle.stops[3] : 'next stop'}. Estimated arrival in 1.5 mins. Get ready!
                </p>
                <button 
                  onClick={() => setAlertTriggered(false)}
                  className="mt-1.5 text-[8px] font-bold text-cyan-400"
                  style={{ 
                    backgroundColor: 'rgba(88, 28, 135, 0.3)',
                    padding: '2px 6px',
                    borderRadius: '4px',
                    border: '1px solid rgba(168, 85, 247, 0.2)',
                    cursor: 'pointer'
                  }}
                >
                  Dismiss Alarm
                </button>
              </div>
            </div>
          )}

          {/* --- WIZARD SCREENS --- */}
          
          {/* Step 0: Welcome Splash Screen */}
          {step === 0 && (
            <div className="welcome-container flex-1" style={{ gap: '12px' }}>
              <div className="welcome-brand-logo" style={{ marginBottom: '10px' }}>M</div>
              <h2 className="welcome-title">MoveSmart Chennai</h2>
              <p className="welcome-desc" style={{ fontSize: '10px', marginBottom: '15px' }}>One City. One App. Smarter Public Mobility.</p>
              
              {/* Moving Bus, Train, Metro Animation */}
              <div className="moving-transit-scene">
                <div className="transit-track"></div>
                <div className="animated-vehicle bus">🚌</div>
                <div className="animated-vehicle train">🚆</div>
                <div className="animated-vehicle metro">🚇</div>
              </div>
            </div>
          )}

          {/* Step 1: Search & Results Panel */}
          {step === 1 && (
            <div className="d-flex flex-column flex-1 overflow-hidden p-3" style={{ width: '100%' }}>
              
              {/* Search inputs */}
              <div className="mb-3 shrink-0">
                <h2 className="text-xs font-bold text-slate-700 mb-2 uppercase tracking-wide">Route Search</h2>
                <div className="glass-card search-glass-card p-3 d-flex flex-column gap-2">
                  <div className="d-flex gap-2">
                    <div className="form-group-relative flex-1">
                      <label className="phone-select-label">From Source</label>
                      <select 
                        value={fromStop}
                        onChange={(e) => setFromStop(e.target.value)}
                        className="phone-select text-xs"
                        style={{ padding: '16px 10px 4px 10px', height: '40px' }}
                      >
                        {ALL_UNIQUE_STOPS.map(stop => (
                          <option key={stop} value={stop}>{stop}</option>
                        ))}
                      </select>
                    </div>
                    <div className="form-group-relative flex-1">
                      <label className="phone-select-label">To Destination</label>
                      <select 
                        value={toStop}
                        onChange={(e) => setToStop(e.target.value)}
                        className="phone-select text-xs"
                        style={{ padding: '16px 10px 4px 10px', height: '40px' }}
                      >
                        {ALL_UNIQUE_STOPS.map(stop => (
                          <option key={stop} value={stop}>{stop}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  
                  <div className="form-group-relative">
                    <label className="phone-select-label">Preferred Mode</label>
                    <select 
                      value={preferredMode}
                      onChange={(e) => setPreferredMode(e.target.value)}
                      className="phone-select text-xs"
                      style={{ padding: '16px 10px 4px 10px', height: '40px' }}
                    >
                      <option value="all">All Modes 🚌🚆🚇</option>
                      <option value="bus">MTC Bus Only 🚌</option>
                      <option value="train">Suburban Train Only 🚆</option>
                      <option value="metro">Chennai Metro Only 🚇</option>
                    </select>
                  </div>
                  
                  <button 
                    onClick={() => {
                      setHasSearched(true);
                      setSelectedBusResult('');
                    }}
                    className="btn btn-primary w-full py-2 font-bold text-xs"
                    style={{ borderRadius: '8px' }}
                  >
                    Search Transit Options 🔍
                  </button>
                </div>
              </div>

              {/* Search Results list */}
              <div className="flex-1 overflow-y-auto pr-0.5">
                {renderSearchResultsPanel()}
              </div>
            </div>
          )}

          {/* Step 2: Live Tracking Console */}
          {step === 2 && (
            <div className="d-flex flex-column flex-1 overflow-hidden" style={{ height: '100%' }}>
              
              {/* Header Info */}
              <div className="d-flex justify-content-between align-items-center px-3 py-2 border-b border-white/5 shrink-0">
                <div>
                  <h3 className="text-xs font-bold text-white d-flex align-items-center gap-1 m-0">
                    {selectedMode === 'bus' && <Bus style={{ width: '12px', height: '12px', color: 'var(--color-bus)' }} />}
                    {selectedMode === 'metro' && <Train style={{ width: '12px', height: '12px', color: 'var(--color-metro)' }} />}
                    {selectedMode === 'train' && <Train style={{ width: '12px', height: '12px', color: 'var(--color-train)' }} />}
                    Live Tracking
                  </h3>
                  <p className="text-muted m-0" style={{ fontSize: '8px' }}>
                    {activeTrackedVehicle?.name || 'Connecting...'} | {selectedTime}
                  </p>
                </div>
                
                <button 
                  onClick={() => setProximityAlertActive(!proximityAlertActive)}
                  className="d-flex align-items-center gap-1 py-1 px-2.5"
                  style={{ 
                    borderRadius: '9999px',
                    fontSize: '8px',
                    fontWeight: '700',
                    backgroundColor: proximityAlertActive ? 'rgba(168, 85, 247, 0.15)' : 'rgba(15, 23, 42, 0.6)',
                    color: proximityAlertActive ? 'var(--accent-primary)' : 'var(--text-secondary)',
                    border: proximityAlertActive ? '1px solid rgba(168, 85, 247, 0.3)' : '1px solid var(--border)'
                  }}
                >
                  {proximityAlertActive ? <Bell style={{ width: '9px', height: '9px', fill: 'var(--accent-primary)' }} /> : <BellOff style={{ width: '9px', height: '9px' }} />}
                  {proximityAlertActive ? 'Alert ON' : '100m Alert'}
                </button>
              </div>

              {/* Map display at top */}
              <div className="commuter-map-container shrink-0" style={{ height: '190px' }}>
                {renderMapSection(false)}
              </div>

              {/* Scrollable details panel below map */}
              <div className="flex-1 overflow-y-auto p-3 space-y-3">
                {/* Timeline progress line */}
                <div className="glass-card p-2">
                  <span className="text-muted block text-[8px] font-bold uppercase tracking-wider mb-1">Route Progress Timeline</span>
                  {activeTrackedVehicle && (
                    <div className="live-route-horizontal-line" style={{ marginTop: '14px', marginBottom: '8px' }}>
                      <div 
                        className="live-route-horizontal-line-progress"
                        style={{ width: `${(activeTrackedVehicle.pathIndex / (activeTrackedVehicle.path.length - 1)) * 100}%` }}
                      ></div>
                      {activeTrackedVehicle.path.map((pt, idx, arr) => {
                        const isPassed = idx <= activeTrackedVehicle.pathIndex;
                        const stopName = activeTrackedVehicle.stops 
                          ? (idx === 0 
                              ? activeTrackedVehicle.stops[0] 
                              : idx === Math.round(arr.length / 2) 
                                ? activeTrackedVehicle.stops[Math.round(arr.length / 2)] 
                                : idx === arr.length - 1 
                                  ? activeTrackedVehicle.stops[arr.length - 1] 
                                  : '')
                          : (idx === 0 ? 'Start' : idx === Math.round(arr.length / 2) ? 'Mid' : idx === arr.length - 1 ? 'End' : '');
                        
                        return (
                          <div 
                            key={idx}
                            className={`live-route-stop-circle ${isPassed ? 'live-route-stop-circle-passed' : ''}`}
                            style={{ left: `${(idx / (arr.length - 1)) * 100}%` }}
                          >
                            {stopName && (
                              <span className={`live-route-stop-label ${isPassed ? 'live-route-stop-label-active' : ''}`} style={{ fontSize: '6.5px' }}>
                                {stopName}
                              </span>
                            )}
                          </div>
                        );
                      })}
                      <div 
                        className="live-route-marker-bus"
                        style={{ left: `${(activeTrackedVehicle.pathIndex / (activeTrackedVehicle.path.length - 1)) * 100}%` }}
                      >
                        {selectedMode === 'bus' ? <Bus style={{ width: '8px', height: '8px' }} /> : <Train style={{ width: '8px', height: '8px' }} />}
                      </div>
                    </div>
                  )}
                </div>

                {renderLiveTrackingDetails()}
              </div>
            </div>
          )}

          {/* Floating AI Chat Copilot Button */}
          {!showAIChat && (
            <button 
              onClick={() => setShowAIChat(true)}
              className="ai-chat-floating-btn shadow-lg"
            >
              <Bot style={{ width: '20px', height: '20px', color: '#ffffff' }} />
              <span className="btn-glow-ring"></span>
            </button>
          )}
        </div>

        {/* Slide-Up Mobile AI Chat drawer */}
        {showAIChat && (
          <div className="ai-chat-drawer-overlay">
            <div className="ai-chat-drawer glass-card">
              
              {/* Drawer Header */}
              <div className="drawer-header d-flex justify-content-between align-items-center">
                <div className="d-flex align-items-center gap-2">
                  <span className="text-sm">🤖</span>
                  <div>
                    <h4 className="text-xs font-bold text-white m-0">MoveSmart AI assistant</h4>
                    <span className="text-[7.5px] text-indigo-400 font-bold block">Active conversational agent</span>
                  </div>
                </div>
                <button 
                  onClick={() => setShowAIChat(false)}
                  className="close-drawer-btn text-xs font-bold text-slate-400 hover:text-white"
                >
                  ✕ Close
                </button>
              </div>

              {/* Drawer Body - renders chatbot interface */}
              <div className="drawer-body d-flex flex-column flex-1 overflow-hidden">
                {renderChatbotInterface()}
              </div>

            </div>
          </div>
        )}
      </div>

      {/* QR Ticket Scan Modal (ETM Simulator) */}
      {showQRModal && (
        <div 
          className="d-flex flex-column justify-content-center p-6 text-center"
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.85)',
            backdropFilter: 'blur(4px)',
            zIndex: 3000
          }}
        >
          <div 
            className="glass-card p-5"
            style={{
              maxWidth: '300px',
              margin: '0 auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
              borderColor: 'rgba(255, 255, 255, 0.12)'
            }}
          >
            <div className="d-flex justify-content-center text-emerald-400">
              <Shield style={{ width: '48px', height: '48px' }} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">Smart ETM Ticket</h3>
              <p className="text-muted mt-1" style={{ fontSize: '10px' }}>Scan this at the Android Ticket Machine (ETM) when boarding.</p>
            </div>
            
            <div 
              className="p-3"
              style={{
                backgroundColor: '#ffffff',
                borderRadius: '16px',
                display: 'inline-block',
                margin: '0 auto',
                border: '4px solid rgba(139, 92, 246, 0.2)'
              }}
            >
              <div 
                className="d-flex align-items-center justify-content-center p-1"
                style={{
                  width: '130px',
                  height: '130px',
                  backgroundColor: '#020617',
                  borderRadius: '8px'
                }}
              >
                <div 
                  className="w-full h-full p-2"
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(4, 1fr)',
                    gap: '6px'
                  }}
                >
                  <div style={{ backgroundColor: '#ffffff', borderRadius: '2px' }}></div>
                  <div style={{ backgroundColor: '#020617', borderRadius: '2px' }}></div>
                  <div style={{ backgroundColor: '#ffffff', borderRadius: '2px' }}></div>
                  <div style={{ backgroundColor: '#ffffff', borderRadius: '2px' }}></div>
                  <div style={{ backgroundColor: '#020617', borderRadius: '2px' }}></div>
                  <div style={{ backgroundColor: '#ffffff', borderRadius: '2px' }}></div>
                  <div style={{ backgroundColor: '#020617', borderRadius: '2px' }}></div>
                  <div style={{ backgroundColor: '#ffffff', borderRadius: '2px' }}></div>
                  <div style={{ backgroundColor: '#ffffff', borderRadius: '2px' }}></div>
                  <div style={{ backgroundColor: '#020617', borderRadius: '2px' }}></div>
                  <div style={{ backgroundColor: '#ffffff', borderRadius: '2px' }}></div>
                  <div style={{ backgroundColor: '#020617', borderRadius: '2px' }}></div>
                  <div style={{ backgroundColor: '#ffffff', borderRadius: '2px' }}></div>
                  <div style={{ backgroundColor: '#ffffff', borderRadius: '2px' }}></div>
                  <div style={{ backgroundColor: '#020617', borderRadius: '2px' }}></div>
                  <div style={{ backgroundColor: '#ffffff', borderRadius: '2px' }}></div>
                </div>
              </div>
            </div>

            <div className="text-slate-400 p-2-5" style={{ fontSize: '10px', backgroundColor: 'rgba(2, 6, 17, 0.4)', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.05)', textAlign: 'left' }}>
              {(() => {
                const details = getSelectedSegmentDetails();
                if (details.valid) {
                  return (
                    <>
                      <span className="font-bold text-slate-300">Route:</span> {details.routeName}<br/>
                      <span className="font-bold text-slate-300">From:</span> {fromStop}<br/>
                      <span className="font-bold text-slate-300">To:</span> {toStop}<br/>
                      <span className="font-bold text-slate-300">Stops:</span> {details.stopsCount} stops<br/>
                      <span className="font-bold text-slate-300">Cost:</span> ₹{details.fare}.00 (Paid via UPI)
                    </>
                  );
                } else {
                  return (
                    <>
                      <span className="font-bold text-slate-300">Ticket Type:</span> {details.routeName}<br/>
                      <span className="font-bold text-slate-300">Cost:</span> {details.fare} (Paid via UPI)
                    </>
                  );
                }
              })()}
            </div>

            <div className="d-flex flex-column gap-2">
              <button 
                onClick={confirmETMScan}
                className="btn btn-primary py-2"
                style={{ borderRadius: '10px', width: '100%', fontSize: '0.8rem' }}
                id="btn-confirm-etm-scan"
              >
                <CheckCircle2 style={{ width: '15px', height: '15px' }} /> Simulate ETM Scan Tap
              </button>
              <button 
                onClick={() => setShowQRModal(false)}
                className="btn btn-secondary py-2"
                style={{ borderRadius: '10px', width: '100%', fontSize: '0.8rem' }}
                id="btn-close-qr-modal"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
