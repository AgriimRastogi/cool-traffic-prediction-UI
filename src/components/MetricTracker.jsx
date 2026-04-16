import { TrendingDown, TrendingUp, Minus } from 'lucide-react';
import './MetricTracker.css';

export default function MetricTracker({ value, unit, change, label, icon: IconComponent }) {
  const trend = change > 0 ? 'up' : change < 0 ? 'down' : 'neutral';
  const TrendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Minus;
  const trendColor =
    trend === 'down' ? 'var(--emerald-400)' :
    trend === 'up' ? 'var(--red-400)' :
    'var(--text-tertiary)';

  return (
    <div className="metric-tracker">
      <div className="metric-icon-box">
        {IconComponent && <IconComponent size={16} strokeWidth={1.8} />}
      </div>
      <div className="metric-info">
        <span className="metric-label">{label}</span>
        <div className="metric-value-row">
          <span className="metric-value">{value}<span className="metric-unit">{unit}</span></span>
          {change !== 0 && (
            <span className="metric-change" style={{ color: trendColor }}>
              <TrendIcon size={10} />
              {Math.abs(change)}%
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
