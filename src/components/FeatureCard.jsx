import * as Icons from 'lucide-react';
import './FeatureCard.css';

const colorMap = {
  emerald: { bg: 'rgba(16, 185, 129, 0.08)', border: 'rgba(16, 185, 129, 0.2)', text: '#34d399' },
  cyan: { bg: 'rgba(6, 182, 212, 0.08)', border: 'rgba(6, 182, 212, 0.2)', text: '#22d3ee' },
  amber: { bg: 'rgba(245, 158, 11, 0.08)', border: 'rgba(245, 158, 11, 0.2)', text: '#fbbf24' },
  red: { bg: 'rgba(239, 68, 68, 0.08)', border: 'rgba(239, 68, 68, 0.2)', text: '#f87171' },
  purple: { bg: 'rgba(168, 85, 247, 0.08)', border: 'rgba(168, 85, 247, 0.2)', text: '#c084fc' },
};

export default function FeatureCard({ icon, title, description, color = 'emerald', index = 0 }) {
  const IconComponent = Icons[icon] || Icons.Zap;
  const colors = colorMap[color] || colorMap.emerald;

  return (
    <div
      className="feature-card card-base animate-fade-in-up"
      style={{ animationDelay: `${index * 0.1}s`, opacity: 0 }}
      id={`feature-${title.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div
        className="feature-icon-wrapper"
        style={{
          background: colors.bg,
          borderColor: colors.border,
        }}
      >
        <IconComponent size={22} color={colors.text} strokeWidth={1.8} />
      </div>
      <h3 className="feature-title">{title}</h3>
      <p className="feature-description">{description}</p>
      <div className="feature-shine" />
    </div>
  );
}
