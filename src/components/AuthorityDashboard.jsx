import React, { useState } from 'react';
import { 
  MapContainer, TileLayer, Marker, Popup, Polyline
} from 'react-leaflet';
import L from 'leaflet';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend 
} from 'recharts';
import { 
  Activity, Users, AlertTriangle, ShieldCheck, RefreshCw, BarChart2, Plus, Play, Sparkles, Database 
} from 'lucide-react';
import { STATIONS, DEMAND_FORECAST } from '../data/mockData';

// Fix Leaflet marker icons issues
delete L.Icon.Default.prototype._getIconUrl;

// Setup Custom Pulsing icons for the Live Digital Twin Map
const createVehicleIcon = (type, name, isDelayed = false) => {
  let color = '#3b82f6'; // train
  if (type === 'bus') color = isDelayed ? '#ef4444' : '#f59e0b';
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
    <div style="width: 10px; height: 10px; border-radius: 50%; background-color: #8b5cf6; border: 1.5px solid #ffffff; box-shadow: 0 0 6px #8b5cf6;"></div>
  `,
  className: 'custom-station-icon',
  iconSize: [10, 10],
  iconAnchor: [5, 5]
});

export default function AuthorityDashboard({
  activeIncidents,
  onToggleIncident,
  vehicles,
  ticketSalesCount,
  dispatchLogs,
  onDispatchBus
}) {
  const [activeTab, setActiveTab] = useState('map'); // 'map' or 'analytics'
  const isBusDelayed = activeIncidents.some(inc => inc.id === 'inc-mt-road' && inc.active);

  // Compute stats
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
        <div>
          <h1 className="text-lg font-bold text-white d-flex align-items-center gap-2">
            <Activity className="text-indigo-400" style={{ width: '20px', height: '20px', animation: 'pulse 1.5s infinite' }} />
            Digital Twin Control Center
          </h1>
          <p className="text-muted" style={{ fontSize: '10px', marginTop: '2px' }}>SmartTransit Chennai - Real-time Multimodal Integration Dashboard</p>
        </div>
        
        {/* View Tab Switches */}
        <div className="d-flex gap-2">
          <button 
            onClick={() => setActiveTab('map')}
            className={`btn py-1 px-3 rounded-xl text-xs font-semibold ${
              activeTab === 'map' ? 'btn-primary' : 'btn-secondary'
            }`}
            style={{ borderRadius: '10px' }}
            id="tab-map-view"
          >
            Live Fleet Map
          </button>
          <button 
            onClick={() => setActiveTab('analytics')}
            className={`btn py-1 px-3 rounded-xl text-xs font-semibold ${
              activeTab === 'analytics' ? 'btn-primary' : 'btn-secondary'
            }`}
            style={{ borderRadius: '10px' }}
            id="tab-analytics-view"
          >
            AI Predictive Demand
          </button>
        </div>
      </header>

      {/* Main Grid Content split vertically: Stats/Incidents on Left, Map/Charts on Right */}
      <div className="dashboard-main-grid flex-1">
        
        {/* Left Control Column (3 cols / 350px) */}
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
              <div className="telemetry-card stat-card-span-2 d-flex flex-row align-items-center justify-content-between">
                <div>
                  <span className="text-xs font-bold text-slate-400 d-flex align-items-center gap-1">
                    <ShieldCheck style={{ width: '14px', height: '14px', color: 'var(--color-metro)' }} /> Carbon Mitigation
                  </span>
                  <p className="text-lg font-bold text-white mt-1">{carbonSavedTotal} Metric Tons</p>
                </div>
                <span style={{ fontSize: '20px' }}>🍃</span>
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
                      onClick={() => onToggleIncident(incident.id)}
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
                  <h3 className="text-xs font-bold text-white">MTC Route 21G Support</h3>
                  <p className="text-slate-500 mt-0-5" style={{ fontSize: '8px' }}>Deploy standby vehicle to Guindy Hub</p>
                </div>
                <button 
                  onClick={onDispatchBus}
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

        {/* Right Map/Analytics Column */}
        <div className="dashboard-main-display">
          
          {/* Tab 1: Live Interactive Leaflet Map */}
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
                  attribution='&copy; <a href="https://carto.com/attributions">CARTO</a> &copy; <a href="https://openstreetmap.org">OpenStreetMap</a> contributors'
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
                      icon={createVehicleIcon(v.type, v.name, isBusDelayActive)}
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

                {/* Draw Route Paths */}
                {/* 1. MTC Bus Route 21G Line */}
                <Polyline 
                  positions={[
                    [12.9249, 80.1290],
                    [12.9516, 80.1410],
                    [12.9675, 80.1508],
                    [13.0084, 80.2131],
                    [13.0298, 80.2384],
                    [13.0324, 80.2337],
                    [13.0588, 80.2520],
                    [13.0784, 80.2599],
                    [13.0827, 80.2707]
                  ]}
                  color={isBusDelayed ? '#ef4444' : '#f59e0b'}
                  opacity={0.35}
                  weight={4}
                  dashArray={isBusDelayed ? "5, 10" : "none"}
                />
                {/* 2. Chennai Metro Line */}
                <Polyline 
                  positions={[
                    [13.0084, 80.2131],
                    [13.0298, 80.2384],
                    [13.0588, 80.2520],
                    [13.0827, 80.2707]
                  ]}
                  color="#10b981"
                  opacity={0.5}
                  weight={5}
                />
                {/* 3. Suburban Railway Line */}
                <Polyline 
                  positions={[
                    [12.9249, 80.1290],
                    [12.9516, 80.1410],
                    [12.9675, 80.1508],
                    [13.0084, 80.2131],
                    [13.0324, 80.2312],
                    [13.0784, 80.2599],
                    [13.0827, 80.2707]
                  ]}
                  color="#3b82f6"
                  opacity={0.4}
                  weight={5}
                />
              </MapContainer>
              
              {/* Overlay Map Legend */}
              <div className="map-legend-box">
                <h4 className="font-bold text-white uppercase tracking-wider" style={{ fontSize: '8px' }}>Transit Map Legend</h4>
                <div className="legend-line-row">
                  <span className="legend-line-color" style={{ backgroundColor: 'var(--color-bus)' }}></span>
                  <span>MTC Bus Route 21G {isBusDelayed && <span className="text-rose-500 font-bold">(Delayed)</span>}</span>
                </div>
                <div className="legend-line-row">
                  <span className="legend-line-color" style={{ backgroundColor: 'var(--color-metro)' }}></span>
                  <span>Chennai Metro (Blue Line)</span>
                </div>
                <div className="legend-line-row">
                  <span className="legend-line-color" style={{ backgroundColor: 'var(--color-train)' }}></span>
                  <span>Suburban Rail (South Line)</span>
                </div>
                <div className="legend-line-row" style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '6px', marginTop: '2px' }}>
                  <span className="legend-hub-dot"></span>
                  <span>Integrated Hub Stop</span>
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: AI Predictive Passenger Analytics */}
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
                          <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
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
                      <Area name="Forecasted Aggregate Volume" type="monotone" dataKey="forecast" stroke="#8b5cf6" strokeWidth={2} fillOpacity={1} fill="url(#colorForecast)" />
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
