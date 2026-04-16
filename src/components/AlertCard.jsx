import { AlertTriangle, AlertCircle, Info, Clock, MapPin } from 'lucide-react';
import './AlertCard.css';

const severityConfig = {
  critical: {
    icon: AlertTriangle,
    badge: 'badge-red',
    label: 'CRITICAL',
    dot: 'critical',
    accent: 'var(--red-400)',
  },
  warning: {
    icon: AlertCircle,
    badge: 'badge-amber',
    label: 'WARNING',
    dot: 'warning',
    accent: 'var(--amber-400)',
  },
  info: {
    icon: Info,
    badge: 'badge-cyan',
    label: 'INFO',
    dot: 'live',
    accent: 'var(--cyan-400)',
  },
};

export default function AlertCard({ severity, title, location, time, description, eta }) {
  const config = severityConfig[severity] || severityConfig.info;
  const IconComponent = config.icon;

  return (
    <div className="alert-card" style={{ '--alert-accent': config.accent }}>
      <div className="alert-header">
        <div className="alert-header-left">
          <span className={`status-dot ${config.dot}`} />
          <span className={`badge ${config.badge}`}>{config.label}</span>
        </div>
        <span className="alert-time">
          <Clock size={11} /> {time}
        </span>
      </div>

      <div className="alert-body">
        <div className="alert-icon-col">
          <IconComponent size={18} color={config.accent} />
        </div>
        <div className="alert-content">
          <h4 className="alert-title">{title}</h4>
          <p className="alert-location">
            <MapPin size={11} /> {location}
          </p>
          <p className="alert-description">{description}</p>
        </div>
      </div>

      {eta && (
        <div className="alert-footer">
          <Clock size={11} />
          <span>ETA: {eta}</span>
        </div>
      )}
    </div>
  );
}
