import { X, CloudSun, MapPin, Info, Droplets, Thermometer } from 'lucide-react';
import './DestinationDrawer.css';

export default function DestinationDrawer({ isOpen, onClose, destination }) {
  if (!destination) return null;

  const { name, type, weather, facts } = destination;

  return (
    <>
      <div className={`drawer-overlay ${isOpen ? 'open' : ''}`} onClick={onClose} />
      <div className={`destination-drawer ${isOpen ? 'open' : ''}`}>
        <div className="drawer-header">
          <div className="drawer-title-group">
            <h3 className="drawer-title">{name}</h3>
            <span className="badge badge-cyan">{type}</span>
          </div>
          <button className="drawer-close" onClick={onClose} aria-label="Close drawer">
            <X size={18} />
          </button>
        </div>

        {weather && (
          <div className="drawer-section">
            <h4 className="drawer-section-title">
              <CloudSun size={14} /> Current Weather
            </h4>
            <div className="weather-card">
              <div className="weather-main">
                <Thermometer size={20} color="var(--amber-400)" />
                <span className="weather-temp">{weather.temp}</span>
                <span className="weather-condition">{weather.condition}</span>
              </div>
              <div className="weather-detail">
                <Droplets size={13} color="var(--cyan-400)" />
                <span>Humidity: {weather.humidity}</span>
              </div>
            </div>
          </div>
        )}

        {facts && (
          <div className="drawer-section">
            <h4 className="drawer-section-title">
              <Info size={14} /> Quick Facts
            </h4>
            <ul className="drawer-facts">
              {facts.map((fact, i) => (
                <li key={i} className="drawer-fact-item">
                  <MapPin size={11} color="var(--emerald-400)" />
                  <span>{fact}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </>
  );
}
