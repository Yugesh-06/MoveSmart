import React, { useState, useEffect } from 'react';
import CommuterApp from './components/CommuterApp';
import AuthorityDashboard from './components/AuthorityDashboard';
import { INITIAL_VEHICLES, MOCK_INCIDENTS } from './data/mockData';

export default function App() {
  const [activeIncidents, setActiveIncidents] = useState(MOCK_INCIDENTS);
  const [vehicles, setVehicles] = useState(INITIAL_VEHICLES);
  const [ticketSalesCount, setTicketSalesCount] = useState(0);
  const [alertTriggered, setAlertTriggered] = useState(false);
  const [dispatchLogs, setDispatchLogs] = useState([
    { time: '11:00:15', message: 'System initialized. Live GPS feeds active.' },
    { time: '11:02:40', message: 'MTC Bus 21G GPS connected via Driver App API.' },
    { time: '11:05:12', message: 'Chennai Metro Core Signaling synced (Train T3).' }
  ]);

  // Add system feed logs utility
  const addLog = (message) => {
    const time = new Date().toLocaleTimeString('en-US', { hour12: false });
    setDispatchLogs((prev) => [{ time, message }, ...prev.slice(0, 15)]);
  };

  // Simulate vehicle live movement telemetry
  useEffect(() => {
    const interval = setInterval(() => {
      setVehicles((prevVehicles) => 
        prevVehicles.map((v) => {
          const nextIndex = (v.pathIndex + 1) % v.path.length;
          const [nextLat, nextLng] = v.path[nextIndex];
          
          // Speed variations
          const speeds = v.type === 'bus' 
            ? ['18 km/h', '22 km/h', '15 km/h', '25 km/h']
            : v.type === 'metro' 
            ? ['45 km/h', '48 km/h', '52 km/h', '42 km/h']
            : ['30 km/h', '35 km/h', '40 km/h', '28 km/h'];
          const randomSpeed = speeds[Math.floor(Math.random() * speeds.length)];

          // Trigger logs for stops
          if (nextIndex === 0) {
            addLog(`${v.name} completed journey route. Resetting schedule.`);
          } else if (v.type === 'bus' && nextIndex === 3) {
            addLog(`MTC Bus 21G approaching Guindy stop Hub.`);
          } else if (v.type === 'metro' && nextIndex === 2) {
            addLog(`Chennai Metro Train T3 stopped at Thousand Lights station.`);
          }

          return {
            ...v,
            pathIndex: nextIndex,
            lat: nextLat,
            lng: nextLng,
            speed: randomSpeed
          };
        })
      );
    }, 4500); // Shift position every 4.5 seconds

    return () => clearInterval(interval);
  }, []);

  // Handle toggling traffic/delay incidents
  const handleToggleIncident = (id) => {
    setActiveIncidents((prev) => 
      prev.map((inc) => {
        if (inc.id === id) {
          const nextState = !inc.active;
          addLog(`Incident Alert [${inc.title}]: ${nextState ? 'ACTIVATED' : 'RESOLVED'}`);
          return { ...inc, active: nextState };
        }
        return inc;
      })
    );
  };

  // Handle commuter scanning ticket at ETM
  const handleBookTicket = () => {
    setTicketSalesCount((prev) => prev + 1);
    
    // Increase occupancy of bus 21G by 1 passenger
    setVehicles((prevVehicles) => 
      prevVehicles.map((v) => {
        if (v.id === 'v-bus-21g') {
          const newOccupancy = Math.min(v.occupancy + 1, v.capacity);
          addLog(`Ticket Scanner ETM: Passenger boarding registered on ${v.name}. Occupancy: ${newOccupancy}/${v.capacity}`);
          return { ...v, occupancy: newOccupancy };
        }
        return v;
      })
    );
  };

  // Handle authority dispatching standby support bus
  const handleDispatchBus = () => {
    addLog(`OPERATIONS: Dispatched standby MTC Bus (21G-Support) from Guindy depot.`);
    
    // Create support vehicle on map
    const supportBus = {
      id: `v-bus-support-${Date.now()}`,
      name: 'MTC 21G Support (Active)',
      type: 'bus',
      route: '21G Support (Guindy ➔ Central)',
      lat: 13.0084,
      lng: 80.2131,
      occupancy: 0,
      capacity: 45,
      speed: '0 km/h',
      source: 'MTC Operations Dispatch API',
      status: 'moving',
      pathIndex: 3,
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
    };

    setVehicles((prev) => [...prev, supportBus]);
  };

  return (
    <div className="app-container">
      {/* Left Column: Commuter Mobile App Simulator */}
      <div className="commuter-sidebar-container">
        <CommuterApp 
          activeIncidents={activeIncidents} 
          vehicles={vehicles}
          onBookTicket={handleBookTicket}
          alertTriggered={alertTriggered}
          setAlertTriggered={setAlertTriggered}
        />
      </div>

      {/* Right Column: Authority Twin Control Center Dashboard */}
      <div className="dashboard-container">
        <AuthorityDashboard 
          activeIncidents={activeIncidents}
          vehicles={vehicles}
          ticketSalesCount={ticketSalesCount}
          dispatchLogs={dispatchLogs}
          onToggleIncident={handleToggleIncident}
          onDispatchBus={handleDispatchBus}
        />
      </div>
    </div>
  );
}
