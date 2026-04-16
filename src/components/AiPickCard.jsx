import { Sparkles, Clock, TrendingDown, Gauge } from 'lucide-react';
import './AiPickCard.css';

export default function AiPickCard({ departureTime, arrivalTime, duration, timeSaved, confidence, trafficLevel }) {
  return (
    <div className="ai-pick-card" id="ai-pick-card">
      <div className="ai-pick-glow" />
      <div className="ai-pick-inner">
        <div className="ai-pick-header">
          <div className="ai-pick-badge">
            <Sparkles size={12} fill="currentColor" />
            <span>AI Pick</span>
          </div>
          <span className="ai-pick-traffic">{trafficLevel} Traffic</span>
        </div>

        <div className="ai-pick-time-row">
          <div className="ai-pick-departure">
            <span className="ai-pick-label">Depart at</span>
            <span className="ai-pick-time-value">{departureTime}</span>
          </div>
          <div className="ai-pick-arrow">→</div>
          <div className="ai-pick-arrival">
            <span className="ai-pick-label">Arrive by</span>
            <span className="ai-pick-time-value">{arrivalTime}</span>
          </div>
        </div>

        <div className="ai-pick-stats">
          <div className="ai-pick-stat">
            <Clock size={13} />
            <span>{duration}</span>
          </div>
          <div className="ai-pick-stat ai-pick-stat--savings">
            <TrendingDown size={13} />
            <span>Save {timeSaved}</span>
          </div>
          <div className="ai-pick-stat">
            <Gauge size={13} />
            <span>{confidence}%</span>
          </div>
        </div>

        <div className="ai-pick-confidence-bar">
          <div className="ai-pick-confidence-fill" style={{ width: `${confidence}%` }} />
        </div>
      </div>
    </div>
  );
}
