import { Clock, Navigation, TrendingDown, Star } from 'lucide-react';
import './RouteCard.css';

const trafficColors = {
  light: { color: 'var(--emerald-400)', label: 'Light Traffic' },
  moderate: { color: 'var(--amber-400)', label: 'Moderate Traffic' },
  heavy: { color: 'var(--red-400)', label: 'Heavy Traffic' },
};

export default function RouteCard({ name, via, duration, distance, traffic, savings, recommended }) {
  const trafficInfo = trafficColors[traffic] || trafficColors.moderate;

  return (
    <div className={`route-card ${recommended ? 'route-card--recommended' : ''}`}>
      {recommended && (
        <div className="route-recommended-badge">
          <Star size={10} fill="currentColor" /> AI Pick
        </div>
      )}

      <div className="route-card-header">
        <div className="route-name-row">
          <Navigation size={14} className="route-icon" />
          <h4 className="route-name">{name}</h4>
        </div>
        <span className="route-duration">
          <Clock size={12} /> {duration}
        </span>
      </div>

      <p className="route-via">via {via}</p>

      <div className="route-card-footer">
        <div className="route-meta">
          <span className="route-distance">{distance}</span>
          <span className="route-traffic-dot" style={{ background: trafficInfo.color }} />
          <span className="route-traffic-label" style={{ color: trafficInfo.color }}>
            {trafficInfo.label}
          </span>
        </div>
        {savings && (
          <span className="route-savings">
            <TrendingDown size={11} /> Save {savings}
          </span>
        )}
      </div>
    </div>
  );
}
