import React, { useState, useEffect } from 'react';
import { 
  Search, MapPin, AlertTriangle, Bell, BellOff, QrCode, 
  Shield, Navigation, Train, Bus, CheckCircle2, DollarSign, Clock, ArrowRight
} from 'lucide-react';
import { ROUTES_MOCK } from '../data/mockData';

export default function CommuterApp({ 
  activeIncidents, 
  onBookTicket, 
  vehicles,
  alertTriggered,
  setAlertTriggered
}) {
  const [fromStop, setFromStop] = useState('TAMBARAM');
  const [toStop, setToStop] = useState('CENTRAL');
  const [selectedRouteId, setSelectedRouteId] = useState('opt-multimodal');
  const [showQRModal, setShowQRModal] = useState(false);
  const [proximityAlertActive, setProximityAlertActive] = useState(false);
  const [isBooked, setIsBooked] = useState(false);

  // Get active routes list based on delay state
  const isBusDelayed = activeIncidents.some(inc => inc.id === 'inc-mt-road' && inc.active);
  const routesKey = (fromStop === 'TAMBARAM' && toStop === 'CENTRAL') 
    ? (isBusDelayed ? 'TAMBARAM-CENTRAL-DELAYED' : 'TAMBARAM-CENTRAL')
    : null;
  
  const currentRoutes = routesKey ? ROUTES_MOCK[routesKey] : [];

  // Automatically switch selected route if current selection is not in list
  useEffect(() => {
    if (currentRoutes.length > 0) {
      const exists = currentRoutes.some(r => r.id === selectedRouteId);
      if (!exists) {
        setSelectedRouteId(currentRoutes[0].id);
      }
    }
  }, [currentRoutes, selectedRouteId]);

  const handleBookTicket = () => {
    setIsBooked(true);
    setShowQRModal(true);
  };

  const confirmETMScan = () => {
    setShowQRModal(false);
    onBookTicket(); // Trigger parent state update (increases occupancy, etc.)
  };

  // Find vehicle of interest (Bus 21G) to see its distance
  const targetBus = vehicles.find(v => v.id === 'v-bus-21g');
  const busPositionIndex = targetBus ? targetBus.pathIndex : 0;

  // Trigger alert when bus reaches index 3 (Guindy stop) and alert is active
  useEffect(() => {
    if (proximityAlertActive && busPositionIndex === 3 && !alertTriggered) {
      setAlertTriggered(true);
    }
  }, [busPositionIndex, proximityAlertActive, alertTriggered, setAlertTriggered]);

  return (
    <div className="phone-frame">
      <div className="phone-notch">
        <div className="phone-notch-dot"></div>
      </div>
      
      <div className="phone-content">
        {/* Header */}
        <header className="d-flex align-items-center justify-content-between mb-4 pb-3" style={{ borderBottom: '1px solid var(--border)' }}>
          <div className="d-flex align-items-center gap-2">
            <div 
              className="d-flex align-items-center justify-content-center font-bold text-white text-sm"
              style={{ 
                width: '32px', 
                height: '32px', 
                borderRadius: '8px', 
                backgroundColor: 'var(--accent-primary)',
                boxShadow: '0 4px 12px rgba(139, 92, 246, 0.3)'
              }}
            >
              S
            </div>
            <div>
              <h2 className="text-sm font-bold tracking-tight text-white leading-none">SmartMove</h2>
              <span className="text-xs text-indigo-400 font-medium" style={{ fontSize: '10px' }}>Chennai Unified Transit</span>
            </div>
          </div>
          <div 
            className="d-flex align-items-center gap-1-5 px-2 py-1"
            style={{ 
              backgroundColor: 'rgba(30, 41, 59, 0.8)', 
              borderRadius: '9999px',
              border: '1px solid rgba(255, 255, 255, 0.05)'
            }}
          >
            <span className="status-indicator-dot status-indicator-dot-active" style={{ width: '6px', height: '6px' }}></span>
            <span className="font-semibold text-slate-300" style={{ fontSize: '10px' }}>Live GPS</span>
          </div>
        </header>

        {/* SMS / Proximity Alarm Overlay */}
        {alertTriggered && (
          <div className="sms-banner">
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
              <Bell className="shrink-0" style={{ width: '16px', height: '16px', animation: 'pulse 1.2s infinite' }} />
            </div>
            <div className="flex-1">
              <div className="d-flex align-items-center justify-content-between">
                <span className="text-xs font-bold text-white">SmartMove Proximity Alert</span>
                <span className="text-muted" style={{ fontSize: '9px' }}>Just Now</span>
              </div>
              <p className="text-slate-300 mt-1 leading-normal" style={{ fontSize: '10px' }}>
                Your bus <strong>MTC 21G</strong> is 100 meters away from Guindy Station. Estimated arrival in 1.5 mins. Get ready to board!
              </p>
              <button 
                onClick={() => setAlertTriggered(false)}
                className="mt-2 text-xs font-bold text-purple-400"
                style={{ 
                  backgroundColor: 'rgba(88, 28, 135, 0.3)',
                  padding: '3px 8px',
                  borderRadius: '4px',
                  border: '1px solid rgba(168, 85, 247, 0.2)',
                  fontSize: '9px',
                  cursor: 'pointer'
                }}
              >
                Dismiss Alarm
              </button>
            </div>
          </div>
        )}

        {/* Route Selector Panel */}
        <section className="glass-card p-3-5 mb-4" style={{ boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.3)' }}>
          <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2-5 d-flex align-items-center gap-1-5">
            <Navigation style={{ width: '14px', height: '14px', color: 'var(--accent-primary)' }} /> Plan Journey
          </h3>
          <div className="d-flex flex-column gap-2">
            <div className="form-group-relative">
              <label className="phone-select-label">From Stop</label>
              <select 
                value={fromStop}
                onChange={(e) => setFromStop(e.target.value)}
                className="phone-select"
                id="select-from-stop"
              >
                <option value="TAMBARAM">Tambaram Hub (South Chennai)</option>
              </select>
            </div>
            
            <div className="form-group-relative">
              <label className="phone-select-label">To Destination</label>
              <select 
                value={toStop}
                onChange={(e) => setToStop(e.target.value)}
                className="phone-select"
                id="select-to-stop"
              >
                <option value="CENTRAL">Chennai Central (MGR Central)</option>
              </select>
            </div>
          </div>
        </section>

        {/* Travel Options list */}
        <section className="d-flex flex-column flex-1 overflow-hidden" style={{ minHeight: '150px' }}>
          <div className="recommended-routes-header">
            <h3 className="text-xs font-bold text-slate-400">Recommended Routes</h3>
            {isBusDelayed && (
              <span className="text-amber-500 font-medium d-flex align-items-center gap-1" style={{ fontSize: '10px' }}>
                <AlertTriangle style={{ width: '12px', height: '12px' }} /> Road Congestion Active
              </span>
            )}
          </div>

          <div className="routes-list-scrollable">
            {currentRoutes.map((route) => {
              const isSelected = selectedRouteId === route.id;
              
              return (
                <div 
                  key={route.id}
                  onClick={() => setSelectedRouteId(route.id)}
                  className="glass-card p-3"
                  style={{ 
                    cursor: 'pointer',
                    borderColor: isSelected ? 'var(--accent-primary)' : 'var(--border)',
                    backgroundColor: isSelected ? 'rgba(139, 92, 246, 0.08)' : 'var(--bg-card)',
                    boxShadow: isSelected ? '0 4px 15px rgba(139, 92, 246, 0.1)' : 'none'
                  }}
                >
                  {/* Header */}
                  <div className="mb-2">
                    <h4 className="text-xs font-bold text-white d-flex align-items-center gap-1-5">
                      {route.name}
                    </h4>
                    <p className="text-slate-400 mt-0-5 leading-normal" style={{ fontSize: '10px' }}>{route.description}</p>
                  </div>

                  {/* Badges */}
                  <div className="d-flex flex-row gap-1 mb-3">
                    {route.badges.map((b, i) => {
                      let badgeClass = 'badge-multimodal';
                      if (b === 'Cheapest' || b === 'Pocket Friendly') badgeClass = 'badge-train';
                      if (b === 'AI Recommended' || b === 'Avoids Delay') badgeClass = 'badge-metro';
                      if (b === 'Heavy Delays') badgeClass = 'badge-danger';
                      return (
                        <span key={i} className={`badge ${badgeClass}`} style={{ fontSize: '8px', padding: '2px 6px' }}>
                          {b}
                        </span>
                      );
                    })}
                  </div>

                  {/* Timeline visual representation */}
                  <div className="timeline-track mb-3">
                    {route.legs.map((leg, index) => (
                      <React.Fragment key={index}>
                        {index > 0 && <ArrowRight className="text-slate-500 shrink-0" style={{ width: '12px', height: '12px' }} />}
                        {leg.mode === 'transfer' ? (
                          <div className="text-slate-500 shrink-0 font-medium" style={{ fontSize: '9px' }}>Walk 4m</div>
                        ) : (
                          <div className="timeline-leg-item">
                            {leg.mode === 'bus' && <Bus style={{ width: '12px', height: '12px', color: 'var(--color-bus)' }} />}
                            {leg.mode === 'metro' && <Train style={{ width: '12px', height: '12px', color: 'var(--color-metro)' }} />}
                            {leg.mode === 'train' && <Train style={{ width: '12px', height: '12px', color: 'var(--color-train)' }} />}
                            <span className="font-bold text-slate-300" style={{ fontSize: '10px' }}>{leg.line || leg.mode}</span>
                            <span className="text-slate-400 font-medium" style={{ fontSize: '9px' }}>({leg.duration}m)</span>
                          </div>
                        )}
                      </React.Fragment>
                    ))}
                  </div>

                  {/* Footer Metrics */}
                  <div className="d-flex align-items-center justify-content-between text-slate-400 pt-2" style={{ borderTop: '1px solid rgba(255,255,255,0.05)', fontSize: '10px' }}>
                    <div className="d-flex gap-3">
                      <span className="d-flex align-items-center gap-1">
                        <Clock style={{ width: '12px', height: '12px', color: 'var(--accent-primary)' }} /> <strong>{route.totalDuration} mins</strong>
                      </span>
                      <span className="d-flex align-items-center gap-1">
                        <DollarSign style={{ width: '12px', height: '12px', color: 'var(--color-success)' }} /> <strong>₹{route.totalCost}</strong>
                      </span>
                    </div>
                    <span 
                      className="font-semibold text-emerald-400 px-1-5 py-0-5"
                      style={{ 
                        fontSize: '9px',
                        backgroundColor: 'rgba(16, 185, 129, 0.1)', 
                        borderRadius: '4px',
                        border: '1px solid rgba(16, 185, 129, 0.15)'
                      }}
                    >
                      ☘️ {route.carbonSaved}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Active Route Details (if selected) */}
        {selectedRouteId && currentRoutes.find(r => r.id === selectedRouteId) && (
          <section className="highlight-panel mt-3 shrink-0">
            <div className="d-flex justify-between align-items-center">
              <span className="font-bold text-slate-400 uppercase tracking-wider" style={{ fontSize: '10px' }}>Route Highlights</span>
              <button 
                onClick={() => setProximityAlertActive(!proximityAlertActive)}
                className="d-flex align-items-center gap-1 py-1 px-2-5"
                style={{ 
                  borderRadius: '9999px',
                  fontSize: '9px',
                  fontWeight: '700',
                  cursor: 'pointer',
                  transition: 'var(--transition)',
                  backgroundColor: proximityAlertActive ? 'rgba(168, 85, 247, 0.15)' : 'rgba(15, 23, 42, 0.6)',
                  color: proximityAlertActive ? 'var(--accent-primary)' : 'var(--text-secondary)',
                  border: proximityAlertActive ? '1px solid rgba(168, 85, 247, 0.3)' : '1px solid var(--border)'
                }}
                id="btn-proximity-alert"
              >
                {proximityAlertActive ? <Bell style={{ width: '11px', height: '11px', fill: 'var(--accent-primary)', animation: 'pulse 1s infinite' }} /> : <BellOff style={{ width: '11px', height: '11px' }} />}
                {proximityAlertActive ? '100m Alert ON' : 'Set Proximity Alert'}
              </button>
            </div>

            {/* Seat & Occupancy details */}
            {currentRoutes.find(r => r.id === selectedRouteId).legs
              .filter(leg => leg.mode !== 'transfer')
              .map((leg, i) => {
                const isFull = leg.seats === 0;
                return (
                  <div key={i} className="highlight-leg-status" style={{ fontSize: '10px' }}>
                    <div className="d-flex align-items-center gap-2">
                      {leg.mode === 'bus' && <Bus style={{ width: '14px', height: '14px', color: 'var(--color-bus)' }} />}
                      {leg.mode === 'metro' && <Train style={{ width: '14px', height: '14px', color: 'var(--color-metro)' }} />}
                      {leg.mode === 'train' && <Train style={{ width: '14px', height: '14px', color: 'var(--color-train)' }} />}
                      <div>
                        <p className="font-bold text-slate-200 leading-none">{leg.line}</p>
                        <p className="text-muted mt-0-5" style={{ fontSize: '8px' }}>Live occupancy status</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`badge ${
                        leg.crowd === 'high' ? 'badge-danger' : 
                        leg.crowd === 'medium' ? 'badge-bus' : 'badge-metro'
                      }`} style={{ fontSize: '8px', padding: '1px 5px' }}>
                        {leg.crowd} crowd
                      </span>
                      <p 
                        className="font-bold mt-1" 
                        style={{ 
                          fontSize: '10px',
                          color: isFull ? 'var(--color-danger)' : 'var(--text-primary)' 
                        }}
                      >
                        {isFull ? 'Fully Booked' : `${leg.seats} seats left`}
                      </p>
                    </div>
                  </div>
                );
              })}

            <button 
              onClick={handleBookTicket}
              className="btn btn-primary w-full py-2-5"
              style={{ borderRadius: '12px' }}
              id="btn-book-ticket"
            >
              <QrCode style={{ width: '16px', height: '16px' }} /> Book Unified Ticket (ETM)
            </button>
          </section>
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
            zIndex: 1050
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
              <span className="font-bold text-slate-300">Ticket Type:</span> Multi-Modal (Train + Metro)<br/>
              <span className="font-bold text-slate-300">Cost:</span> ₹50 (Paid via UPI)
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
