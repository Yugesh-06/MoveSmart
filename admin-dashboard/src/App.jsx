import React, { useState, useEffect } from 'react';
import { 
  MapContainer, TileLayer, Marker, Popup, Polyline
} from 'react-leaflet';
import L from 'leaflet';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend 
} from 'recharts';
import { 
  Activity, Users, AlertTriangle, ShieldCheck, RefreshCw, BarChart2, Plus, Play, Sparkles, Database, 
  Smartphone, Printer, Key, Shield, Compass, Lock, Wifi, WifiOff, FileText, Bus
} from 'lucide-react';

// Fix Leaflet icons issues
delete L.Icon.Default.prototype._getIconUrl;

// Setup Custom Pulsing icons for the Live Digital Twin Map
const createVehicleIcon = (type, name, isDelayed = false, isUnverified = false) => {
  let color = '#3b82f6'; // train
  if (type === 'bus') {
    if (isUnverified) color = '#ef4444'; // Red if unverified
    else if (isDelayed) color = '#f59e0b'; // Amber if delayed
    else color = '#f59e0b';
  }
  if (type === 'metro') color = '#10b981';
  
  return L.divIcon({
    html: `
      <div class="radar-glow" style="position: relative; width: 32px; height: 32px; display: flex; align-items: center; justify-content: center;">
        <div style="position: absolute; width: 100%; height: 100%; border-radius: 50%; background-color: ${color}; opacity: 0.15; transform: scale(1.35);"></div>
        <div style="width: 12px; height: 12px; border-radius: 50%; background-color: ${color}; border: 2px solid #ffffff; box-shadow: 0 0 8px ${color}; z-index: 10;"></div>
      </div>
    `,
    className: 'custom-vehicle-icon',
    iconSize: [32, 32],
    iconAnchor: [16, 16]
  });
};

const stationIcon = L.divIcon({
  html: `
    <div style="width: 10px; height: 10px; border-radius: 50%; background-color: #06b6d4; border: 1.5px solid #ffffff; box-shadow: 0 0 6px #06b6d4;"></div>
  `,
  className: 'custom-station-icon',
  iconSize: [10, 10],
  iconAnchor: [5, 5]
});

// Driver GPS marker (for map visualization)
const driverMapIcon = L.divIcon({
  html: `
    <div style="width: 12px; height: 12px; border-radius: 50%; background-color: #a855f7; border: 2px solid #ffffff; box-shadow: 0 0 8px #a855f7;"></div>
  `,
  className: 'custom-driver-map-icon',
  iconSize: [12, 12],
  iconAnchor: [6, 6]
});

// ETM GPS marker (for map visualization)
const etmMapIcon = L.divIcon({
  html: `
    <div style="width: 12px; height: 12px; border-radius: 50%; background-color: #fbbf24; border: 2px solid #ffffff; box-shadow: 0 0 8px #fbbf24;"></div>
  `,
  className: 'custom-etm-map-icon',
  iconSize: [12, 12],
  iconAnchor: [6, 6]
});

// --- Station Details ---
const STATIONS = {
  KILAMBAKKAM: { name: 'Kilambakkam Terminus', lat: 12.8427, lng: 80.0768, type: 'multimodal', crowd: 'high' },
  TAMBARAM: { name: 'Tambaram Hub', lat: 12.9250, lng: 80.1291, type: 'multimodal', crowd: 'high' },
  MEDAVAKKAM: { name: 'Medavakkam Junction', lat: 12.9179, lng: 80.1915, type: 'bus', crowd: 'medium' },
  SHOLINGANALLUR: { name: 'Sholinganallur', lat: 12.9012, lng: 80.2269, type: 'bus', crowd: 'high' },
  THIRUVANMIYUR: { name: 'Thiruvanmiyur Depot', lat: 12.9864, lng: 80.2598, type: 'bus', crowd: 'medium' },
  MEENAMBAKKAM: { name: 'Meenambakkam Metro', lat: 12.9876, lng: 80.1764, type: 'metro', crowd: 'medium' },
  GUINDY: { name: 'Guindy Hub', lat: 13.0084, lng: 80.2131, type: 'multimodal', crowd: 'high' },
  NANDANAM: { name: 'Nandanam', lat: 13.0298, lng: 80.2384, type: 'metro', crowd: 'medium' },
  CENTRAL: { name: 'Chennai Central', lat: 13.0827, lng: 80.2707, type: 'multimodal', crowd: 'high' },
  ROYAPURAM: { name: 'Royapuram Bus Stand', lat: 13.1118, lng: 80.2942, type: 'bus', crowd: 'medium' }
};

// --- Hourly Forecast Log ---
const DEMAND_FORECAST = [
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

export default function App() {
  const [activeTab, setActiveTab] = useState('map'); // 'map', 'driver', 'conductor', 'analytics'
  const [vehicles, setVehicles] = useState([]);
  const [activeIncidents, setActiveIncidents] = useState([]);
  const [ticketSalesCount, setTicketSalesCount] = useState(0);
  const [dispatchLogs, setDispatchLogs] = useState([]);

  // Live Sync GPS details from backend
  const [driverGps, setDriverGps] = useState({ lat: 0, lng: 0, offsetMeters: 0 });
  const [etmGps, setEtmGps] = useState({ lat: 0, lng: 0, offsetMeters: 0 });
  const [gpsVerified, setGpsVerified] = useState(true);
  const [verificationDistance, setVerificationDistance] = useState(0);

  // Sessions and projections
  const [driverSession, setDriverSession] = useState({ loggedIn: false, busNo: '', gpsActive: false });
  const [conductorSession, setConductorSession] = useState({ loggedIn: false, employeeId: '', etmId: '' });
  const [stopsList, setStopsList] = useState([]);
  const [occupancyProjections, setOccupancyProjections] = useState([]);

  // Driver Console state
  const [driverId, setDriverId] = useState('E-7841');
  const [driverPassword, setDriverPassword] = useState('••••••••');
  const [driverGpsSlider, setDriverGpsSlider] = useState(0);
  const [driverBusSelection, setDriverBusSelection] = useState('95XCT');

  // Conductor ETM states
  const [etmGpsSlider, setEtmGpsSlider] = useState(0);
  const [lastPrintedTicket, setLastPrintedTicket] = useState(null);
  
  // ETM input state
  const [etmFromIndex, setEtmFromIndex] = useState(0);
  const [etmToIndex, setEtmToIndex] = useState(3);
  const [etmQty, setEtmQty] = useState(1);
  const [showETMStatus, setShowETMStatus] = useState(false);
  const [useDeviceLocation, setUseDeviceLocation] = useState(false);
  const [conductorPin, setConductorPin] = useState('');
  const [conductorPinError, setConductorPinError] = useState('');

  // Watch real device geolocation coordinates and send them to the backend
  useEffect(() => {
    let watchId;
    if (driverSession.loggedIn && driverSession.gpsActive && useDeviceLocation) {
      if (navigator.geolocation) {
        watchId = navigator.geolocation.watchPosition(
          async (position) => {
            const { latitude, longitude } = position.coords;
            try {
              await fetch('http://localhost:5000/api/driver/gps', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ lat: latitude, lng: longitude })
              });
              fetchState(); // pull verified status immediately
            } catch (err) {
              console.error('Error posting device GPS sensor coordinates:', err);
            }
          },
          (err) => {
            console.error('Geolocation sensor error:', err);
            setUseDeviceLocation(false);
            alert('Could not access device GPS sensor. Please check location permissions.');
          },
          { enableHighAccuracy: true, timeout: 10000 }
        );
      } else {
        alert('Geolocation is not supported by this browser.');
        setUseDeviceLocation(false);
      }
    }
    return () => {
      if (watchId) navigator.geolocation.clearWatch(watchId);
    };
  }, [driverSession.loggedIn, driverSession.gpsActive, useDeviceLocation]);

  // Poll central API backend for live synchronization
  const fetchState = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/transit-state');
      const data = await response.json();
      setVehicles(data.vehicles || []);
      setActiveIncidents(data.incidents || []);
      setTicketSalesCount(data.ticketSalesCount || 0);
      setDispatchLogs(data.dispatchLogs || []);
      setDriverGps(data.driverGps || { lat: 0, lng: 0, offsetMeters: 0 });
      setEtmGps(data.etmGps || { lat: 0, lng: 0, offsetMeters: 0 });
      setGpsVerified(data.gpsVerified !== undefined ? data.gpsVerified : true);
      setVerificationDistance(data.verificationDistance || 0);
      setDriverSession(data.driverSession || { loggedIn: false, busNo: '', gpsActive: false });
      setConductorSession(data.conductorSession || { loggedIn: false, employeeId: '', etmId: '' });
      setStopsList(data.stopsList || []);
      setOccupancyProjections(data.occupancyProjections || []);
    } catch (err) {
      console.error('Error fetching transit data on admin dashboard:', err);
    }
  };

  useEffect(() => {
    fetchState();
    const interval = setInterval(fetchState, 1500); // poll every 1.5 seconds
    return () => clearInterval(interval);
  }, []);

  // Safely adjust selected stage indices when stopsList changes
  useEffect(() => {
    if (stopsList && stopsList.length > 0) {
      if (etmFromIndex >= stopsList.length) {
        setEtmFromIndex(0);
      }
      if (etmToIndex >= stopsList.length || etmToIndex <= etmFromIndex) {
        setEtmToIndex(Math.min(3, stopsList.length - 1));
      }
    }
  }, [stopsList]);

  // Generate visual seating layout for the bus/train compartment
  const getSeatingMap = () => {
    const activeBusId = driverSession.busNo ? `v-bus-${driverSession.busNo.toLowerCase()}` : 'v-bus-95xct';
    const activeVehicle = vehicles.find(v => v.id === activeBusId);
    if (!activeVehicle) return [];
    
    const capacity = activeVehicle.capacity || 45;
    const occupancy = activeVehicle.occupancy || 0;
    const occupancyRatio = occupancy / capacity;
    
    // We render a mock grid of 20 seats (4 columns x 5 rows)
    const seatsCount = 20;
    const occupiedCount = Math.min(seatsCount, Math.round(occupancyRatio * seatsCount));
    
    const seats = [];
    for (let i = 1; i <= seatsCount; i++) {
      seats.push({
        id: `S-${i}`,
        occupied: i <= occupiedCount
      });
    }
    return seats;
  };

  // Update Driver GPS offset on the backend
  const handleDriverGpsSliderChange = async (e) => {
    const val = parseInt(e.target.value);
    setDriverGpsSlider(val);
    try {
      await fetch('http://localhost:5000/api/driver/gps', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ offsetMeters: val })
      });
      fetchState(); // pull immediately
    } catch (err) {
      console.error('Error updating driver GPS offset:', err);
    }
  };

  // Update ETM GPS offset on the backend
  const handleEtmGpsSliderChange = async (e) => {
    const val = parseInt(e.target.value);
    setEtmGpsSlider(val);
    try {
      await fetch('http://localhost:5000/api/etm/gps', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ offsetMeters: val })
      });
      fetchState(); // pull immediately
    } catch (err) {
      console.error('Error updating ETM GPS offset:', err);
    }
  };

  // Driver Login REST call
  const handleDriverLogin = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/driver/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ employeeId: driverId })
      });
      const data = await response.json();
      if (data.success) {
        setDriverSession(data.driverSession);
        fetchState();
      }
    } catch (err) {
      console.error('Error driver login:', err);
    }
  };

  // Driver Setup Bus REST call
  const handleDriverSetupBus = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/driver/setup-bus', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ busNo: driverBusSelection })
      });
      const data = await response.json();
      if (data.success) {
        setDriverSession(data.driverSession);
        fetchState();
      }
    } catch (err) {
      console.error('Error driver setup bus:', err);
    }
  };

  // Driver Logout REST call
  const handleDriverLogout = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/driver/logout', {
        method: 'POST'
      });
      const data = await response.json();
      if (data.success) {
        setDriverSession(data.driverSession);
        setDriverGpsSlider(0);
        fetchState();
      }
    } catch (err) {
      console.error('Error driver logout:', err);
    }
  };

  // Conductor PIN login
  const handleConductorLogin = async () => {
    if (conductorPin === '1234' || conductorPin === '9021') {
      setConductorPinError('');
      try {
        const response = await fetch('http://localhost:5000/api/conductor/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ employeeId: 'C-' + conductorPin, etmId: 'ETM-889' })
        });
        const data = await response.json();
        if (data.success) {
          setConductorSession(data.conductorSession);
          setConductorPin('');
          fetchState();
        }
      } catch (err) {
        console.error('Error conductor login:', err);
      }
    } else {
      setConductorPinError('Invalid ETM Login PIN! Hint: Use 1234');
    }
  };

  // Conductor Logout
  const handleConductorLogout = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/conductor/logout', {
        method: 'POST'
      });
      const data = await response.json();
      if (data.success) {
        setConductorSession(data.conductorSession);
        fetchState();
      }
    } catch (err) {
      console.error('Error conductor logout:', err);
    }
  };

  // Print ticket conductor simulator with customized stages
  const handleConductorIssueTicket = async () => {
    try {
      const activeBusId = driverSession.busNo ? `v-bus-${driverSession.busNo.toLowerCase()}` : 'v-bus-95xct';
      const response = await fetch('http://localhost:5000/api/ticket/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          vehicleId: activeBusId,
          fromIndex: etmFromIndex,
          toIndex: etmToIndex,
          count: etmQty
        })
      });
      const data = await response.json();
      if (data.success) {
        setLastPrintedTicket(data.ticket);
        fetchState();
      }
    } catch (err) {
      console.error('Error printing ticket:', err);
    }
  };

  // Dispatch Support Bus
  const handleDispatchBus = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/bus/dispatch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      const data = await response.json();
      if (data.success) {
        setVehicles(data.vehicles);
        fetchState(); // refresh logs
      }
    } catch (err) {
      console.error('Error dispatching vehicle:', err);
    }
  };

  // Toggle Incidents
  const handleToggleIncident = async (id) => {
    try {
      const response = await fetch('http://localhost:5000/api/incident/toggle', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id })
      });
      const data = await response.json();
      if (data.success) {
        setActiveIncidents(data.incidents);
        fetchState(); // refresh logs
      }
    } catch (err) {
      console.error('Error toggling incident:', err);
    }
  };

  const isBusDelayed = activeIncidents.some(inc => inc.id === 'inc-mt-road' && inc.active);
  const totalCommuters = 12480 + ticketSalesCount;
  const carbonSavedTotal = (totalCommuters * 1.25).toFixed(1);

  return (
    <div className="dashboard-container h-full w-full">
      
      {/* Top Banner Dashboard Header */}
      <header 
        className="d-flex align-items-center justify-content-between px-5 py-3 shrink-0" 
        style={{ 
          backgroundColor: 'rgba(15, 23, 42, 0.85)', 
          borderBottom: '1px solid var(--border)' 
        }}
      >
        <div className="d-flex align-items-center gap-3">
          <div 
            className="d-flex align-items-center justify-content-center font-bold text-white text-lg"
            style={{ 
              width: '38px', 
              height: '38px', 
              borderRadius: '10px', 
              backgroundColor: 'var(--accent-primary)',
              boxShadow: '0 0 15px rgba(139, 92, 246, 0.4)'
            }}
          >
            M
          </div>
          <div>
            <h1 className="text-lg font-bold text-white d-flex align-items-center gap-2">
              <Activity className="text-indigo-400" style={{ width: '20px', height: '20px', animation: 'pulse 1.5s infinite' }} />
              MoveSmart: Digital Twin Operations Panel
            </h1>
            <p className="text-muted" style={{ fontSize: '10px', marginTop: '2px' }}> Chennai Unified Public Transport Management Dashboard</p>
          </div>
        </div>
        
        {/* View Tab Switches */}
        <div className="d-flex gap-2">
          <button 
            onClick={() => setActiveTab('map')}
            className={`btn py-1-5 px-3 rounded-xl text-xs font-semibold ${
              activeTab === 'map' ? 'btn-primary' : 'btn-secondary'
            }`}
            style={{ borderRadius: '10px' }}
          >
            Live Fleet Map
          </button>
          <button 
            onClick={() => setActiveTab('driver')}
            className={`btn py-1-5 px-3 rounded-xl text-xs font-semibold ${
              activeTab === 'driver' ? 'btn-primary' : 'btn-secondary'
            }`}
            style={{ borderRadius: '10px' }}
          >
            Driver App
          </button>
          <button 
            onClick={() => setActiveTab('conductor')}
            className={`btn py-1-5 px-3 rounded-xl text-xs font-semibold ${
              activeTab === 'conductor' ? 'btn-primary' : 'btn-secondary'
            }`}
            style={{ borderRadius: '10px' }}
          >
            ETM Conductor
          </button>
          <button 
            onClick={() => setActiveTab('analytics')}
            className={`btn py-1-5 px-3 rounded-xl text-xs font-semibold ${
              activeTab === 'analytics' ? 'btn-primary' : 'btn-secondary'
            }`}
            style={{ borderRadius: '10px' }}
          >
            AI Projections
          </button>
        </div>
      </header>

      {/* Main Grid Content split vertically: Stats/Incidents on Left, Map/Charts on Right */}
      <div className="dashboard-main-grid flex-1">
        
        {/* Left Control Column (350px) */}
        <div className="dashboard-sidebar-controls">
          
          {/* Operations Overview (Key Telemetry Stats) */}
          <section className="d-flex flex-column gap-2">
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider d-flex align-items-center gap-1-5">
              <Database className="text-indigo-400" style={{ width: '14px', height: '14px' }} /> Operations Telemetry
            </h2>
            <div className="stats-grid">
              <div className="telemetry-card">
                <span className="text-xs font-bold text-slate-400 d-flex align-items-center gap-1">
                  <Users style={{ width: '14px', height: '14px', color: 'var(--accent-primary)' }} /> Commuters Today
                </span>
                <p className="text-lg font-bold text-white mt-1">{totalCommuters.toLocaleString()}</p>
                <span 
                  className="font-semibold text-emerald-400 mt-1" 
                  style={{ 
                    fontSize: '8px', 
                    alignSelf: 'flex-start',
                    backgroundColor: 'rgba(16, 185, 129, 0.08)',
                    padding: '2px 6px',
                    borderRadius: '4px',
                    border: '1px solid rgba(16, 185, 129, 0.15)'
                  }}
                >
                  + {ticketSalesCount} ETM Scans
                </span>
              </div>
              <div className="telemetry-card">
                <span className="text-xs font-bold text-slate-400 d-flex align-items-center gap-1">
                  <AlertTriangle style={{ width: '14px', height: '14px', color: 'var(--color-bus)' }} /> Active Delays
                </span>
                <p className="text-lg font-bold text-white mt-1">
                  {activeIncidents.filter(inc => inc.active).length}
                </p>
                <span className="text-slate-400 mt-1" style={{ fontSize: '8px' }}>MTC Bus / Metro Status</span>
              </div>
              
              {/* GPS verification telemetry display */}
              <div className="telemetry-card stat-card-span-2 d-flex flex-column justify-content-between">
                <div className="d-flex justify-content-between align-items-center w-full">
                  <span className="text-xs font-bold text-slate-400 d-flex align-items-center gap-1">
                    <Compass style={{ width: '14px', height: '14px', color: 'var(--color-bus)' }} /> GPS Verification Status
                  </span>
                  <span className={`badge ${gpsVerified ? 'badge-metro' : 'badge-danger'}`} style={{ fontSize: '7px', padding: '1px 5px' }}>
                    {gpsVerified ? 'VERIFIED' : 'MISMATCH ALERT'}
                  </span>
                </div>
                <div className="d-flex justify-content-between align-items-end mt-2">
                  <div>
                    <p className="text-xs text-slate-300 font-medium">Proximity: <strong>{Math.round(verificationDistance)} meters</strong></p>
                    <p className="text-muted mt-0-5" style={{ fontSize: '7px' }}>Bus {driverSession.busNo || '95XCT'}: Driver GPS to ETM GPS delta</p>
                  </div>
                  <span style={{ fontSize: '12px', fontWeight: '800', color: gpsVerified ? '#10b981' : '#ef4444' }}>
                    {gpsVerified ? '100m OK' : 'Out of bounds'}
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Incident Control Panel (Triggers real-time rerouting) */}
          <section className="d-flex flex-column gap-2">
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider d-flex align-items-center gap-1-5">
              <AlertTriangle className="text-amber-500" style={{ width: '14px', height: '14px' }} /> Incident Command Panel
            </h2>
            <div className="d-flex flex-column gap-3">
              {activeIncidents.map((incident) => (
                <div 
                  key={incident.id} 
                  className={`incident-item-card ${incident.active ? 'incident-item-card-active' : ''}`}
                >
                  <div className="d-flex justify-content-between align-items-start">
                    <div>
                      <h3 className="text-xs font-bold text-slate-100">{incident.title}</h3>
                      <p className="text-slate-500 mt-0-5" style={{ fontSize: '8px' }}>{incident.location}</p>
                    </div>
                    <button 
                      onClick={() => handleToggleIncident(incident.id)}
                      className="btn btn-secondary btn-small"
                      id={`btn-toggle-incident-${incident.id}`}
                    >
                      {incident.active ? 'Disable' : 'Simulate'}
                    </button>
                  </div>
                  <p className="text-slate-400 mt-2 leading-relaxed" style={{ fontSize: '9px' }}>{incident.effect}</p>
                  {incident.active && (
                    <div 
                      className="mt-2 d-flex align-items-center gap-1 font-bold text-rose-400" 
                      style={{ 
                        fontSize: '8px', 
                        backgroundColor: 'rgba(239, 68, 68, 0.08)', 
                        padding: '6px', 
                        borderRadius: '4px',
                        border: '1px solid rgba(239, 68, 68, 0.15)',
                        animation: 'pulse 1.5s infinite'
                      }}
                    >
                      <Sparkles style={{ width: '10px', height: '10px' }} /> AI auto-routing traffic away from Mount Road.
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Quick Dispatch Panel */}
          <section className="d-flex flex-column gap-2">
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider d-flex align-items-center gap-1-5">
              <Plus className="text-indigo-400" style={{ width: '14px', height: '14px' }} /> Dispatch Control
            </h2>
            <div className="glass-card p-3">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h3 className="text-xs font-bold text-white">MTC Route 95XCT Support</h3>
                  <p className="text-slate-500 mt-0-5" style={{ fontSize: '8px' }}>Deploy standby vehicle to Perungalattur Hub</p>
                </div>
                <button 
                  onClick={handleDispatchBus}
                  className="btn btn-primary btn-small d-flex align-items-center gap-1"
                  style={{ borderRadius: '6px' }}
                  id="btn-dispatch-bus"
                >
                  <Play style={{ width: '10px', height: '10px' }} /> Dispatch
                </button>
              </div>

              {/* Log stream console */}
              <div className="pt-3 mt-3" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                <span className="text-slate-500 uppercase tracking-wider font-bold mb-1" style={{ fontSize: '8px', display: 'block' }}>System Feed Logs</span>
                <div className="dispatch-log-console">
                  {dispatchLogs.map((log, index) => (
                    <div key={index} className="d-flex gap-2">
                      <span className="text-indigo-400 shrink-0">[{log.time}]</span>
                      <span className="text-slate-300">{log.message}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

        </div>

        {/* Right Map/Analytics/Simulator Column */}
        <div className="dashboard-main-display">
          
          {/* TAB 1: Live Interactive Leaflet Map */}
          {activeTab === 'map' && (
            <div className="map-view-container">
              <MapContainer 
                center={[13.0180, 80.2080]} 
                zoom={11.5} 
                scrollWheelZoom={true}
                className="h-full w-full"
              >
                {/* Dark CartoDB Map Tile Layer */}
                <TileLayer
                  url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                  attribution='&copy; <a href="https://carto.com/attributions">CARTO</a>'
                />

                {/* Stations Markers */}
                {Object.entries(STATIONS).map(([key, stop]) => (
                  <Marker 
                    key={key} 
                    position={[stop.lat, stop.lng]} 
                    icon={stationIcon}
                  >
                    <Popup>
                      <div className="p-1 space-y-1">
                        <h4 className="text-xs font-bold text-indigo-400">{stop.name}</h4>
                        <p className="text-[9px] text-slate-300">Type: <span className="capitalize">{stop.type}</span></p>
                        <p className="text-[9px] text-slate-300">
                          Live Crowding: 
                          <span className={`ml-1 font-bold ${
                            stop.crowd === 'high' ? 'text-rose-400' : 'text-emerald-400'
                          }`}>{stop.crowd.toUpperCase()}</span>
                        </p>
                      </div>
                    </Popup>
                  </Marker>
                ))}

                {/* Active Vehicles Telemetry Markers */}
                {vehicles.map((v) => {
                  const isBusDelayActive = v.id === 'v-bus-21g' && isBusDelayed;
                  return (
                    <Marker 
                      key={v.id} 
                      position={[v.lat, v.lng]} 
                      icon={createVehicleIcon(v.type, v.name, isBusDelayActive, v.id === 'v-bus-21g' && !gpsVerified)}
                    >
                      <Popup>
                        <div className="p-1" style={{ minWidth: '150px' }}>
                          <div className="d-flex justify-between align-items-center">
                            <h4 className="text-xs font-bold text-white">{v.name}</h4>
                            <span className={`badge ${
                              v.type === 'bus' ? 'badge-bus' : 
                              v.type === 'metro' ? 'badge-metro' : 'badge-train'
                            }`} style={{ fontSize: '7px', padding: '1px 4px' }}>
                              {v.type}
                            </span>
                          </div>
                          <p className="text-slate-400 mt-1" style={{ fontSize: '9px', lineHeight: 1.2 }}>{v.route}</p>
                          <div className="pt-2 mt-2" style={{ borderTop: '1px solid rgba(255,255,255,0.08)', fontSize: '9px', color: '#cbd5e1' }}>
                            <div>Speed: <span className="font-bold text-white">{v.speed}</span></div>
                            <div className="mt-0-5">Occupancy: <span className="font-bold text-white">{v.occupancy} / {v.capacity}</span></div>
                            <div className="d-flex align-items-center gap-1 mt-1 text-indigo-400" style={{ fontSize: '8px' }}>
                              <span className="status-indicator-dot status-indicator-dot-active" style={{ width: '4px', height: '4px' }}></span>
                              <strong>{v.source}</strong>
                            </div>
                          </div>
                        </div>
                      </Popup>
                    </Marker>
                  );
                })}

                {/* Driver Live Marker (when drift is simulated) */}
                {!gpsVerified && (
                  <Marker position={[driverGps.lat, driverGps.lng]} icon={driverMapIcon}>
                    <Popup>
                      <div className="p-1" style={{ fontSize: '10px' }}>
                        <strong className="text-cyan-400">Driver Phone GPS</strong><br/>
                        Offset: {Math.round(driverGps.offsetMeters)}m from Bus.
                      </div>
                    </Popup>
                  </Marker>
                )}

                {/* ETM Live Marker (when drift is simulated) */}
                {!gpsVerified && (
                  <Marker position={[etmGps.lat, etmGps.lng]} icon={etmMapIcon}>
                    <Popup>
                      <div className="p-1" style={{ fontSize: '10px' }}>
                        <strong className="text-amber-500">ETM GPS Location</strong><br/>
                        Offset: {Math.round(etmGps.offsetMeters)}m from Bus.
                      </div>
                    </Popup>
                  </Marker>
                )}

                {/* Draw Route Paths dynamically */}
                {vehicles.map((v) => {
                  if (v.path) {
                    let color = '#3b82f6'; // train
                    if (v.type === 'bus') {
                      if (v.id === 'v-bus-95xct') color = '#f59e0b'; // amber
                      else if (v.id === 'v-bus-18g') color = '#a855f7'; // purple
                      else color = '#38bdf8'; // sky blue for other buses
                    } else if (v.type === 'metro') {
                      color = '#10b981'; // emerald green
                    }
                    return (
                      <Polyline 
                        key={`line-${v.id}`}
                        positions={v.path} 
                        color={color} 
                        opacity={0.4} 
                        weight={4} 
                      />
                    );
                  }
                  return null;
                })}
              </MapContainer>
              
              {/* Overlay Map Legend */}
              <div className="map-legend-box">
                <h4 className="font-bold text-white uppercase tracking-wider" style={{ fontSize: '8px' }}>Transit Map Legend</h4>
                <div className="legend-line-row">
                  <span className="legend-line-color" style={{ backgroundColor: '#f59e0b' }}></span>
                  <span>MTC Bus Route 95XCT</span>
                </div>
                <div className="legend-line-row">
                  <span className="legend-line-color" style={{ backgroundColor: '#a855f7' }}></span>
                  <span>MTC Bus Route 18G</span>
                </div>
                <div className="legend-line-row">
                  <span className="legend-line-color" style={{ backgroundColor: 'var(--color-metro)' }}></span>
                  <span>Chennai Metro (Blue Line)</span>
                </div>
                <div className="legend-line-row" style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '6px', marginTop: '2px' }}>
                  <span className="legend-hub-dot"></span>
                  <span>Integrated Hub Stop</span>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Driver Mobile App Simulator */}
          {activeTab === 'driver' && (
            <div className="d-flex align-items-center justify-content-center p-5" style={{ minHeight: '500px', backgroundColor: '#090d16' }}>
              <div className="phone-frame">
                <div className="phone-notch"><div className="phone-notch-dot"></div></div>
                <div className="phone-content">
                  
                  {/* Phone Header */}
                  <div className="d-flex align-items-center justify-content-between mb-4 pb-2" style={{ borderBottom: '1px solid var(--border)' }}>
                    <div className="d-flex align-items-center gap-2">
                      <div className="d-flex align-items-center justify-content-center bg-cyan-600 text-white font-bold text-xs" style={{ width: '24px', height: '24px', borderRadius: '6px' }}>D</div>
                      <span className="font-bold text-xs text-white">MoveSmart Driver Console</span>
                    </div>
                    <span className="badge badge-bus" style={{ fontSize: '7px' }}>V2.5</span>
                  </div>

                  {!driverSession.loggedIn ? (
                    <div className="d-flex flex-column flex-1 justify-content-center gap-3" style={{ padding: '20px 0' }}>
                      <div className="text-center mb-4">
                        <div className="d-flex align-items-center justify-content-center mx-auto mb-2" style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: 'rgba(139, 92, 246, 0.1)', color: 'var(--accent-primary)' }}>
                          <Lock style={{ width: '20px', height: '20px' }} />
                        </div>
                        <h3 className="text-sm font-bold text-white">Driver Portal Secure Login</h3>
                        <p className="text-muted" style={{ fontSize: '9px' }}>Enter assigned employee credentials to access shift duty</p>
                      </div>

                      <div className="form-group-relative">
                        <label className="phone-select-label">Driver Employee ID</label>
                        <input 
                          type="text" 
                          value={driverId} 
                          onChange={(e) => setDriverId(e.target.value)} 
                          className="phone-select" 
                          style={{ padding: '18px 12px 6px 12px' }}
                        />
                      </div>

                      <div className="form-group-relative">
                        <label className="phone-select-label">Password</label>
                        <input 
                          type="password" 
                          value={driverPassword} 
                          onChange={(e) => setDriverPassword(e.target.value)} 
                          className="phone-select" 
                          style={{ padding: '18px 12px 6px 12px' }}
                        />
                      </div>

                      <button 
                        onClick={handleDriverLogin}
                        className="btn btn-primary py-2 mt-2"
                        style={{ borderRadius: '10px' }}
                      >
                        Sign In ➔
                      </button>
                    </div>
                  ) : !driverSession.gpsActive ? (
                    <div className="d-flex flex-column flex-1 justify-content-center gap-3" style={{ padding: '10px 0' }}>
                      <div className="text-center mb-4">
                        <div className="d-flex align-items-center justify-content-center mx-auto mb-2" style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: 'rgba(245, 158, 11, 0.1)', color: 'var(--color-bus)' }}>
                          <Bus style={{ width: '20px', height: '20px' }} />
                        </div>
                        <h3 className="text-sm font-bold text-white">Vehicle Setup & Duty Assignment</h3>
                        <p className="text-muted" style={{ fontSize: '9px' }}>Assign driver to MTC vehicle to activate GPS tracking</p>
                      </div>

                      <div className="form-group-relative">
                        <label className="phone-select-label">Assigned Driver ID</label>
                        <div className="phone-select" style={{ padding: '16px 12px 6px 12px', color: '#fff', fontSize: '11px', fontWeight: 'bold' }}>
                          {driverSession.employeeId} (Logged In)
                        </div>
                      </div>

                      <div className="form-group-relative">
                        <label className="phone-select-label">Select MTC Bus Number</label>
                        <select 
                          value={driverBusSelection}
                          onChange={(e) => setDriverBusSelection(e.target.value)}
                          className="phone-select"
                        >
                          <option value="95XCT">Route 95XCT (Kilambakkam ➔ Sholinganallur)</option>
                          <option value="18G">Route 18G (Meenambakkam ➔ Broadway)</option>
                          <option value="21G">Route 21G (Broadway ➔ Tambaram)</option>
                          <option value="570">Route 570 (CMBT ➔ Siruseri)</option>
                          <option value="102">Route 102 (Broadway ➔ Kelambakkam)</option>
                          <option value="70">Route 70 (Tambaram ➔ Avadi)</option>
                          <option value="95">Route 95 (Tambaram ➔ Parrys Corner)</option>
                          <option value="47">Route 47 (Villivakkam ➔ Thiruvanmiyur)</option>
                        </select>
                      </div>

                      <div className="form-group-relative">
                        <label className="phone-select-label">Assigned Shift Code</label>
                        <select className="phone-select">
                          <option>M-SHIFT (06:00 AM - 14:00 PM)</option>
                          <option>E-SHIFT (14:00 PM - 22:00 PM)</option>
                        </select>
                      </div>

                      <button 
                        onClick={handleDriverSetupBus}
                        className="btn btn-primary py-2.5 mt-2 d-flex align-items-center justify-content-center gap-1.5"
                        style={{ borderRadius: '10px' }}
                      >
                        <Wifi style={{ width: '14px', height: '14px' }} /> Start Route Duty & Enable GPS
                      </button>
                    </div>
                  ) : (
                    <div className="d-flex flex-column flex-1 gap-3">
                      
                      {/* Driver Details Card */}
                      <div className="glass-card p-3 d-flex flex-column gap-1.5">
                        <span className="text-muted" style={{ fontSize: '8px', uppercase: true }}>Driver Status</span>
                        <div className="d-flex justify-content-between align-items-center">
                          <span className="text-sm font-bold text-white">ACTIVE ROUTE DUTY</span>
                          <span className="d-flex align-items-center gap-1 font-semibold text-emerald-400" style={{ fontSize: '10px' }}>
                            <Wifi style={{ width: '12px', height: '12px' }} /> GPS Broadcast On
                          </span>
                        </div>
                        <div className="mt-2" style={{ fontSize: '10px', color: '#94a3b8' }}>
                          Employee ID: <strong>{driverSession.employeeId}</strong><br/>
                          Assigned Bus: <strong>MTC Route {driverSession.busNo}</strong><br/>
                          Vehicle Plate: <strong>TN-01-AN-2773</strong>
                        </div>
                      </div>

                      {/* REAL DEVICE GPS TOGGLE */}
                      <div className="glass-card p-3 d-flex flex-column gap-2">
                        <span className="text-slate-200 font-bold d-flex align-items-center gap-1.5" style={{ fontSize: '10px' }}>
                          <Smartphone style={{ width: '13px', height: '13px', color: 'var(--color-metro)' }} /> Real Device GPS Sensor
                        </span>
                        <p className="text-muted" style={{ fontSize: '8px', lineHeight: 1.2 }}>
                          Stream actual hardware GPS location from this device sensor to the passenger live tracking map.
                        </p>
                        <button
                          onClick={() => setUseDeviceLocation(prev => !prev)}
                          className={`btn w-full py-1.5 text-xs font-bold ${useDeviceLocation ? 'btn-primary' : 'btn-secondary'}`}
                          style={{ borderRadius: '8px', fontSize: '9px' }}
                        >
                          {useDeviceLocation ? '📡 Sensor Sharing: ACTIVE' : '📡 Share Device GPS Sensor'}
                        </button>
                      </div>

                      {/* GPS DRIFT CONTROLLER SLIDER */}

                      <div className="glass-card p-3 d-flex flex-column gap-2.5">
                        <span className="text-slate-200 font-bold d-flex align-items-center gap-1.5" style={{ fontSize: '10px' }}>
                          <Compass style={{ width: '13px', height: '13px', color: 'var(--color-bus)' }} /> Sim GPS Drift (Meters)
                        </span>
                        <p className="text-muted" style={{ fontSize: '8px', lineHeight: 1.2 }}>
                          Manually slide to add GPS offset to the Driver's phone. If offset exceeds 100m, location verification fails on commuter app!
                        </p>
                        <div className="d-flex justify-content-between align-items-center">
                          <span className="font-mono text-xs text-indigo-400 font-bold">{driverGpsSlider}m</span>
                          <span className={`badge ${gpsVerified ? 'badge-metro' : 'badge-danger'}`} style={{ fontSize: '7px' }}>
                            {gpsVerified ? 'Proximity <100m OK' : 'Out of bounds!'}
                          </span>
                        </div>
                        <input 
                          type="range" 
                          min="-250" 
                          max="250" 
                          value={driverGpsSlider} 
                          onChange={handleDriverGpsSliderChange}
                          style={{ width: '100%', cursor: 'pointer', accentColor: 'var(--accent-primary)' }}
                        />
                      </div>

                      <div className="flex-1"></div>

                      <button 
                        onClick={handleDriverLogout}
                        className="btn btn-secondary py-2"
                        style={{ borderRadius: '10px', width: '100%' }}
                      >
                        End Route Duty & Logout
                      </button>

                    </div>
                  )}

                </div>
              </div>
            </div>
          )}

          {/* TAB 3: Conductor ETM Ticket machine simulator */}
          {activeTab === 'conductor' && (
            <div className="d-flex align-items-center justify-content-center p-5" style={{ minHeight: '500px', backgroundColor: '#090d16' }}>
              <div className="etm-terminal-frame">
                {/* Thermal Printer Roll Casing at the top */}
                <div className="etm-printer-roll-housing">
                  <div className="etm-printer-logo">MoveSmart ETM</div>
                </div>
                {/* Paper slot where tickets print out */}
                <div className="etm-paper-slit"></div>
                {/* Inner Screen Display with Bezel */}
                <div className="etm-screen-bezel">
                  <div className="etm-screen-content">
                  
                  {/* Conductor ETM header */}
                  <div className="d-flex align-items-center justify-content-between mb-4 pb-2" style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                    <div className="d-flex align-items-center gap-2">
                      <div className="d-flex align-items-center justify-content-center bg-amber-500 text-slate-900 font-bold text-xs" style={{ width: '24px', height: '24px', borderRadius: '6px' }}>E</div>
                      <span className="font-bold text-xs text-white">MoveSmart ETM Terminal</span>
                    </div>
                    <span className="badge badge-train" style={{ fontSize: '7px', color: '#fbbf24', borderColor: 'rgba(245,158,11,0.3)' }}>Android ETM V5</span>
                  </div>

                  {conductorSession.loggedIn && (
                    <div className="d-flex align-items-center gap-2 mb-3 px-2.5 py-1.5" style={{ backgroundColor: 'rgba(16, 185, 129, 0.08)', border: '1px solid rgba(16, 185, 129, 0.2)', borderRadius: '8px', fontSize: '9px', color: '#10b981', fontWeight: '500' }}>
                      <span className="status-indicator-dot status-indicator-dot-active" style={{ width: '6px', height: '6px', backgroundColor: '#10b981' }}></span>
                      <span>📡 GPS Activated</span>
                    </div>
                  )}

                  {!conductorSession.loggedIn ? (
                    <div className="d-flex flex-column flex-1 justify-content-center gap-3">
                      <div className="text-center mb-2">
                        <div className="d-flex align-items-center justify-content-center mx-auto mb-2" style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: 'rgba(245, 158, 11, 0.1)', color: 'var(--color-bus)' }}>
                          <Key style={{ width: '20px', height: '20px' }} />
                        </div>
                        <h3 className="text-sm font-bold text-white">ETM Machine Sign In</h3>
                        <p className="text-muted" style={{ fontSize: '9px' }}>Enter Conductor Login PIN (1234)</p>
                      </div>

                      {/* PIN display field */}
                      <div className="etm-pin-display font-mono">
                        {conductorPin.padEnd(4, '•')}
                      </div>

                      {conductorPinError && (
                        <div className="text-rose-500 text-center font-bold" style={{ fontSize: '9px' }}>
                          {conductorPinError}
                        </div>
                      )}

                      {/* Numeric Keypad Grid */}
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                          <div 
                            key={n} 
                            onClick={() => {
                              if (conductorPin.length < 4) {
                                setConductorPin(prev => prev + n);
                              }
                            }}
                            className="etm-pin-btn"
                          >
                            {n}
                          </div>
                        ))}
                        <div 
                          onClick={() => setConductorPin('')}
                          className="etm-pin-btn"
                          style={{ color: '#ef4444' }}
                        >
                          C
                        </div>
                        <div 
                          onClick={() => {
                            if (conductorPin.length < 4) {
                              setConductorPin(prev => prev + '0');
                            }
                          }}
                          className="etm-pin-btn"
                        >
                          0
                        </div>
                        <div 
                          onClick={handleConductorLogin}
                          className="etm-pin-btn"
                          style={{ color: '#10b981', fontSize: '0.85rem' }}
                        >
                          OK
                        </div>
                      </div>
                    </div>
                  ) : showETMStatus ? (
                    // ETM Status display
                    <div className="d-flex flex-column flex-1 gap-3 overflow-hidden">
                      <div className="d-flex justify-content-between align-items-center">
                        <span className="font-bold text-slate-300" style={{ fontSize: '10px' }}>🚍 LIVE BUS STATUS</span>
                        <button 
                          onClick={() => setShowETMStatus(false)}
                          className="btn btn-secondary btn-small py-1"
                        >
                          Back
                        </button>
                      </div>

                      <div className="flex-1 overflow-y-auto space-y-3 pr-0.5">
                        {/* Seating Grid */}
                        <div className="glass-card p-3">
                          <span className="text-slate-400 font-bold mb-2 block" style={{ fontSize: '8px', textTransform: 'uppercase' }}>
                            ETM Live Seating Grid ({vehicles.find(v => v.id === (driverSession.busNo ? `v-bus-${driverSession.busNo.toLowerCase()}` : 'v-bus-95xct'))?.occupancy || 0}/45 Boarded)
                          </span>
                          <div style={{ 
                            display: 'grid', 
                            gridTemplateColumns: 'repeat(4, 1fr)', 
                            gap: '4px',
                            backgroundColor: 'rgba(0,0,0,0.2)',
                            padding: '8px',
                            borderRadius: '8px'
                          }}>
                            {getSeatingMap().map((seat, index) => {
                              const isAisle = (index + 1) % 4 === 3;
                              return (
                                <React.Fragment key={seat.id}>
                                  {isAisle && <div style={{ width: '4px' }}></div>}
                                  <div style={{
                                    height: '14px',
                                    borderRadius: '4px',
                                    fontSize: '7px',
                                    fontWeight: '800',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: '#fff',
                                    backgroundColor: seat.occupied ? 'var(--color-danger)' : 'var(--color-success)',
                                    boxShadow: seat.occupied ? '0 0 4px var(--color-danger)' : 'none'
                                  }}>
                                    {seat.id.replace('S-', '')}
                                  </div>
                                </React.Fragment>
                              );
                            })}
                          </div>
                        </div>

                        {/* Stop Projections */}
                        <div className="glass-card p-3">
                          <span className="text-slate-400 font-bold mb-2 block" style={{ fontSize: '8px', textTransform: 'uppercase' }}>
                            Stop-by-Stop Successive Load
                          </span>
                          <div className="d-flex flex-column gap-1.5">
                            {occupancyProjections.map((proj) => {
                              const activeBusId = driverSession.busNo ? `v-bus-${driverSession.busNo.toLowerCase()}` : 'v-bus-95xct';
                              const isCurrent = vehicles.find(v => v.id === activeBusId)?.pathIndex === proj.index;
                              return (
                                <div 
                                  key={proj.index} 
                                  className="d-flex align-items-center justify-content-between p-1.5"
                                  style={{ 
                                    backgroundColor: isCurrent ? 'rgba(245, 158, 11, 0.08)' : 'rgba(255, 255, 255, 0.01)',
                                    borderRadius: '6px',
                                    border: isCurrent ? '1px solid rgba(245, 158, 11, 0.2)' : '1px solid var(--border)',
                                    fontSize: '8px'
                                  }}
                                >
                                  <span style={{ color: isCurrent ? 'var(--color-bus)' : '#e2e8f0', fontWeight: isCurrent ? 'bold' : 'normal' }}>
                                    {proj.stop} {isCurrent && '(Now)'}
                                  </span>
                                  <div className="d-flex align-items-center gap-2">
                                    <span className="text-slate-500">+{proj.boardings} / -{proj.alightings}</span>
                                    <strong style={{ color: proj.occupancy >= 40 ? 'var(--color-danger)' : proj.occupancy >= 25 ? 'var(--color-bus)' : 'var(--color-success)' }}>
                                      {proj.occupancy} Pass
                                    </strong>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    // Regular ETM Billing Mode
                    <div className="d-flex flex-column flex-1 gap-3">
                      
                      {/* Show status of bus button */}
                      <button 
                        onClick={() => setShowETMStatus(true)}
                        className="btn btn-secondary w-full py-2 d-flex align-items-center justify-content-center gap-1.5"
                        style={{ borderRadius: '10px', fontSize: '0.8rem', border: '1px solid var(--color-bus)' }}
                      >
                        <Activity style={{ width: '14px', height: '14px', color: 'var(--color-bus)' }} /> Show Status of Bus
                      </button>

                      {/* ETM Form stage to stage selector */}
                      <div className="glass-card p-3 d-flex flex-column gap-2">
                        <span className="text-slate-300 font-bold" style={{ fontSize: '10px' }}>Issue Passenger Ticket</span>
                        
                        <div className="d-flex flex-column gap-1.5">
                          <label className="text-slate-400" style={{ fontSize: '8px', fontWeight: 'bold', uppercase: true }}>From Stage</label>
                          <select 
                            value={etmFromIndex} 
                            onChange={(e) => {
                              const val = parseInt(e.target.value);
                              setEtmFromIndex(val);
                              if (etmToIndex <= val) {
                                setEtmToIndex(Math.min(val + 1, stopsList.length - 1));
                              }
                            }}
                            className="etm-select"
                          >
                            {stopsList.map((stop, idx) => (
                              <option key={idx} value={idx}>{stop}</option>
                            ))}
                          </select>
                        </div>

                        <div className="d-flex flex-column gap-1.5">
                          <label className="text-slate-400" style={{ fontSize: '8px', fontWeight: 'bold', uppercase: true }}>To Stage</label>
                          <select 
                            value={etmToIndex} 
                            onChange={(e) => setEtmToIndex(parseInt(e.target.value))}
                            className="etm-select"
                          >
                            {stopsList.slice(etmFromIndex + 1).map((stop, idx) => (
                              <option key={idx} value={etmFromIndex + 1 + idx}>{stop}</option>
                            ))}
                          </select>
                        </div>

                        <div className="d-flex flex-row justify-content-between gap-3 mt-1">
                          <div className="flex-1 d-flex flex-column gap-1.5">
                            <label className="text-slate-400" style={{ fontSize: '8px', fontWeight: 'bold', uppercase: true }}>Tickets Qty</label>
                            <select 
                              value={etmQty} 
                              onChange={(e) => setEtmQty(parseInt(e.target.value))}
                              className="etm-select"
                            >
                              {[1, 2, 3, 4, 5].map(q => (
                                <option key={q} value={q}>{q}</option>
                              ))}
                            </select>
                          </div>
                          
                          <div className="flex-1 d-flex flex-column justify-content-end text-right">
                            <span className="text-slate-400" style={{ fontSize: '8px', fontWeight: 'bold' }}>Total Fare</span>
                            <span className="text-sm font-bold text-emerald-400 mt-1">
                              ₹{etmQty * (etmToIndex - etmFromIndex) * 5}.00
                            </span>
                            <span className="text-slate-500" style={{ fontSize: '7px' }}>₹5/stop stage</span>
                          </div>
                        </div>

                        <button 
                          onClick={handleConductorIssueTicket}
                          className="btn btn-primary py-2 mt-2 font-bold d-flex align-items-center justify-content-center gap-1.5"
                          style={{ borderRadius: '8px', fontSize: '0.8rem' }}
                        >
                          <Printer style={{ width: '14px', height: '14px' }} /> Print ETM Ticket Scan
                        </button>
                      </div>

                      {/* ETM GPS offset slider */}
                      <div className="glass-card p-2.5 d-flex flex-column gap-1.5">
                        <span className="text-slate-400 font-bold" style={{ fontSize: '8px', uppercase: true }}>ETM Device Proximity GPS</span>
                        <input 
                          type="range" 
                          min="-250" 
                          max="250" 
                          value={etmGpsSlider} 
                          onChange={handleEtmGpsSliderChange}
                          style={{ width: '100%', cursor: 'pointer', accentColor: 'var(--color-bus)' }}
                        />
                        <div className="d-flex justify-content-between text-[8px] text-slate-500">
                          <span>ETM GPS: {etmGpsSlider}m</span>
                          <span>Bus verification: {Math.round(verificationDistance)}m</span>
                        </div>
                      </div>

                      {/* Receipt paper view */}
                      {lastPrintedTicket && (
                        <div className="bg-slate-100 text-slate-900 p-2.5 rounded-xl font-mono" style={{ fontSize: '8px', border: '1.5px dashed #64748b', lineHeight: 1.3 }}>
                          <div className="text-center font-bold" style={{ borderBottom: '1px dashed #64748b', paddingBottom: '3px' }}>MTC CHENNAI STATE ROAD TRANSIT</div>
                          <div className="mt-2">
                            TICKET ID: {lastPrintedTicket.id}<br/>
                            FROM: {lastPrintedTicket.from.toUpperCase()}<br/>
                            TO: {lastPrintedTicket.to.toUpperCase()}<br/>
                            FARE PAID: ₹{lastPrintedTicket.fare}.00 (UPI)<br/>
                            STAMP: {lastPrintedTicket.time}
                          </div>
                        </div>
                      )}

                      <div className="flex-1"></div>
                      
                      <button 
                        onClick={handleConductorLogout}
                        className="btn btn-secondary py-1-5 text-xs w-full"
                        style={{ borderRadius: '10px' }}
                      >
                        Sign Out ETM Conductor
                      </button>

                    </div>
                  )}

                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: AI Projections & Charts */}
          {activeTab === 'analytics' && (
            <div className="analytics-container">
              <section className="chart-card-wrapper d-flex flex-column gap-3">
                <div className="d-flex justify-between align-items-center">
                  <div>
                    <h2 className="text-sm font-bold text-white d-flex align-items-center gap-2">
                      <BarChart2 className="text-indigo-400" style={{ width: '16px', height: '16px' }} />
                      AI Live Passenger Demand Forecast (Chennai Hubs)
                    </h2>
                    <p className="text-muted mt-0-5" style={{ fontSize: '10px' }}>Comparing active commuter volumes and forecasted demand spikes (1 hour ahead)</p>
                  </div>
                  <span 
                    className="font-bold text-indigo-400 px-2 py-0-5"
                    style={{ 
                      fontSize: '9px', 
                      backgroundColor: 'rgba(129, 140, 248, 0.08)',
                      borderRadius: '4px',
                      border: '1px solid rgba(129, 140, 248, 0.15)'
                    }}
                  >
                    🔮 Predictions updated 2 mins ago
                  </span>
                </div>
                
                {/* Recharts Chart */}
                <div style={{ height: '280px', width: '100%', marginTop: '10px' }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                      data={DEMAND_FORECAST}
                      margin={{ top: 10, right: 10, left: -25, bottom: 0 }}
                    >
                      <defs>
                        <linearGradient id="colorForecast" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                        </linearGradient>
                        <linearGradient id="colorBus" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.2}/>
                          <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                      <XAxis dataKey="time" stroke="#64748b" style={{ fontSize: 9 }} />
                      <YAxis stroke="#64748b" style={{ fontSize: 9 }} />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: '#0f172a', 
                          borderColor: 'rgba(255,255,255,0.1)',
                          color: '#f8fafc',
                          borderRadius: 8,
                          fontSize: 10
                        }} 
                      />
                      <Legend style={{ fontSize: 10 }} />
                      <Area name="Forecasted Aggregate Volume" type="monotone" dataKey="forecast" stroke="#06b6d4" strokeWidth={2} fillOpacity={1} fill="url(#colorForecast)" />
                      <Area name="MTC Bus Commuters" type="monotone" dataKey="busDemand" stroke="#f59e0b" strokeWidth={1.5} fillOpacity={1} fill="url(#colorBus)" />
                      <Area name="Chennai Metro Commuters" type="monotone" dataKey="metroDemand" stroke="#10b981" strokeWidth={1} fill="none" />
                      <Area name="Suburban Train Commuters" type="monotone" dataKey="trainDemand" stroke="#3b82f6" strokeWidth={1} fill="none" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </section>

              {/* Insights and predictive notifications */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
                <div className="glass-card p-4 d-flex flex-column gap-2">
                  <h3 className="text-xs font-bold text-indigo-400 uppercase tracking-wider">AI Operations Suggestion</h3>
                  <p className="text-slate-300 leading-normal" style={{ fontSize: '10px' }}>
                    Model <strong>Pred-Transit-32</strong> forecasts a <strong>45% increase</strong> in passenger demand at Guindy Interchange between <strong>17:00 and 19:00</strong>.
                  </p>
                  <p className="text-slate-400 leading-normal" style={{ fontSize: '9px' }}>
                    Recommendation: Dispatch 2 standby buses on Route 21G at 16:45 to prevent boarding delay backlogs.
                  </p>
                </div>

                <div className="glass-card p-4 d-flex flex-column gap-2">
                  <h3 className="text-xs font-bold text-amber-500 uppercase tracking-wider">Dynamic Congestion Index</h3>
                  <p className="text-slate-300 leading-normal" style={{ fontSize: '10px' }}>
                    Current road travel speed on Anna Salai is <strong>14 km/h</strong> (typical is 24 km/h). 
                  </p>
                  <p className="text-slate-400 leading-normal" style={{ fontSize: '9px' }}>
                    AI Auto-Rerouter has updated all multimodal transit suggestions to reroute passengers to Guindy Train Station bypass.
                  </p>
                </div>
              </div>

            </div>
          )}

        </div>

      </div>

    </div>
  );
}
