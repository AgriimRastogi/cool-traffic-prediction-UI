import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Navigation, MapPin, AlertTriangle, Clock, ChevronUp,
  ChevronDown, Info, Search, TriangleAlert
} from 'lucide-react';
import { MapContainer, TileLayer, Polyline, CircleMarker, Tooltip } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import AiPickCard from '../components/AiPickCard';
import DestinationDrawer from '../components/DestinationDrawer';
import MetricTracker from '../components/MetricTracker';
import { routePlannerData, mapCenter, cityMetrics } from '../data/mockData';
import { mapRoutesData } from '../data/additionalMockData';
import './RoutePlanner.css';

export default function RoutePlanner() {
  const [sheetExpanded, setSheetExpanded] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const { origin, destination, aiPick, alternativeTimes, bottlenecks, steps, destination_info } = routePlannerData;

  // Leaflet map bounds padding
  const paddingOptions = { paddingTopLeft: [0, 100], paddingBottomRight: [0, 300] };

  return (
    <div className="route-planner-page" id="route-planner-page">
      
      {/* ── Top Bar: Search & Metrics ── */}
      <div className="rp-top-bar">
        <div className="search-bar-wrapper glass-heavy">
          <Search size={18} color="var(--text-secondary)" />
          <input 
            type="text" 
            placeholder="Where to?" 
            className="where-to-input" 
            defaultValue="Bandra Kurla Complex"
          />
        </div>
        
        {/* Merged Dashboard Metrics */}
        <div className="rp-metrics-row">
          <MetricTracker icon={Clock} data={cityMetrics.avgCommute} />
          <MetricTracker icon={AlertTriangle} data={cityMetrics.activeAlerts} severity="warning" />
        </div>
      </div>

      {/* ── Real Leaflet Map ── */}
      <div className="rp-map-area">
        <MapContainer 
          center={[mapCenter.lat, mapCenter.lng]} 
          zoom={12} 
          zoomControl={false}
          className="leaflet-map-container"
        >
          {/* CartoDB Dark Matter */}
          <TileLayer
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            attribution='&copy; <a href="https://carto.com/">CARTO</a>'
          />

          {/* Alternative Routes */}
          {mapRoutesData.alternativeRoutes.map(route => (
            <Polyline 
              key={route.id}
              positions={route.coordinates} 
              pathOptions={{ color: route.color, weight: 4, dashArray: '4, 8', opacity: 0.6 }} 
            >
              <Tooltip sticky className="custom-leaflet-tooltip">
                <strong>{route.name}</strong><br/>
                {route.duration}
              </Tooltip>
            </Polyline>
          ))}

          {/* AI Best Route (Glowing Cyan) */}
          <Polyline 
            positions={mapRoutesData.bestRoute.coordinates} 
            pathOptions={{ color: mapRoutesData.bestRoute.color, weight: 6, opacity: 1, className: 'glowing-polyline' }} 
          >
            <Tooltip sticky className="custom-leaflet-tooltip primary-tooltip">
              <strong>Best Route: {mapRoutesData.bestRoute.duration}</strong><br/>
              Saves time & traffic
            </Tooltip>
          </Polyline>

          {/* Origin Marker */}
          <CircleMarker 
            center={mapRoutesData.bestRoute.coordinates[0]} 
            pathOptions={{ color: 'var(--cyan-400)', fillColor: '#06b6d4', fillOpacity: 0.3, weight: 2 }}
            radius={8}
          />
          
          {/* Destination Marker */}
          <CircleMarker 
            center={mapRoutesData.bestRoute.coordinates[mapRoutesData.bestRoute.coordinates.length - 1]} 
            pathOptions={{ color: 'var(--red-400)', fillColor: '#ef4444', fillOpacity: 0.3, weight: 2 }}
            radius={8}
          />

          {/* Bottleneck Markers */}
          {bottlenecks.map(bn => (
            <CircleMarker 
              key={bn.id}
              center={[bn.lat, bn.lng]}
              pathOptions={{ 
                color: bn.severity === 'high' ? 'var(--red-500)' : 'var(--amber-500)', 
                fillColor: bn.severity === 'high' ? '#ef4444' : '#f59e0b',
                fillOpacity: 1,
                weight: 0,
                className: 'bottleneck-pulse'
              }}
              radius={6}
            >
              <Tooltip className="custom-leaflet-tooltip error-tooltip">
                <strong>{bn.location}</strong><br/>
                {bn.delay} delay
              </Tooltip>
            </CircleMarker>
          ))}

        </MapContainer>
      </div>

      {/* ── AI Pick Floating Card ── */}
      <motion.div
        className="rp-ai-pick-wrapper"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
      >
        <AiPickCard {...aiPick} />
      </motion.div>

      {/* ── Destination Info Button ── */}
      <motion.button
        className="rp-dest-info-btn glass"
        onClick={() => setDrawerOpen(true)}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.7, duration: 0.4 }}
        id="destination-info-btn"
      >
        <Info size={16} color="var(--cyan-400)" />
      </motion.button>

      {/* ── Bottom Sheet: Route Details ── */}
      <div className={`rp-bottom-sheet glass-heavy ${sheetExpanded ? 'expanded' : 'collapsed'}`}>
        <div className="sheet-handle-area" onClick={() => setSheetExpanded(!sheetExpanded)}>
          <div className="sheet-handle" />
          <div className="rp-sheet-title-row">
            <h3 className="rp-sheet-title">Route Details</h3>
            {sheetExpanded ? <ChevronDown size={16} /> : <ChevronUp size={16} />}
          </div>
        </div>

        <div className="rp-sheet-content">
          {/* ── Time Comparison ── */}
          <div className="rp-time-comparison">
            <h4 className="rp-subsection-title">Departure Windows</h4>
            <div className="time-bars">
              {alternativeTimes.map((t, i) => {
                const maxDuration = 55;
                const width = (t.duration / maxDuration) * 100;
                const trafficColors = {
                  'Very Low': 'var(--cyan-400)',
                  'Low': 'var(--cyan-500)',
                  'Moderate': 'var(--amber-400)',
                  'Heavy': 'var(--red-400)',
                };

                return (
                  <div key={i} className={`time-bar-row ${t.recommended ? 'recommended' : ''}`}>
                    <span className="time-bar-time">{t.time}</span>
                    <div className="time-bar-track">
                      <motion.div
                        className="time-bar-fill"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${width}%` }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1, duration: 0.6, ease: 'easeOut' }}
                        style={{ background: trafficColors[t.traffic] }}
                      />
                    </div>
                    <span className="time-bar-duration">{t.duration} min</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ── Directions ── */}
          <div className="rp-directions">
            <h4 className="rp-subsection-title">Step-by-Step</h4>
            <div className="directions-list">
              {steps.map((step, i) => (
                <div key={i} className="direction-step">
                  <div className="direction-connector">
                    <div className="direction-dot" />
                    {i < steps.length - 1 && <div className="direction-line" />}
                  </div>
                  <div className="direction-content">
                    <p className="direction-instruction">{step.instruction}</p>
                    <span className="direction-meta">{step.distance} · {step.duration}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Bottleneck Warnings ── */}
          <div className="rp-bottleneck-list">
            <h4 className="rp-subsection-title">
              <AlertTriangle size={14} color="var(--amber-400)" />
              Bottleneck Forecast
            </h4>
            {bottlenecks.map((bn) => (
              <div key={bn.id} className={`bottleneck-item severity-${bn.severity}`}>
                <TriangleAlert size={14} />
                <div className="bottleneck-info">
                  <span className="bottleneck-location">{bn.location}</span>
                  <span className="bottleneck-delay-text">{bn.delay} expected delay</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Destination Drawer ── */}
      <DestinationDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        destination={destination_info}
      />
    </div>
  );
}
