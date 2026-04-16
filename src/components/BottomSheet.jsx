import { useState } from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';
import './BottomSheet.css';

export default function BottomSheet({ tabs, activeTab, onTabChange, children }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className={`bottom-sheet glass-heavy ${expanded ? 'expanded' : 'collapsed'}`}>
      <div className="sheet-handle-area" onClick={() => setExpanded(!expanded)}>
        <div className="sheet-handle" />
        <div className="sheet-expand-hint">
          {expanded ? <ChevronDown size={16} /> : <ChevronUp size={16} />}
        </div>
      </div>

      {tabs && (
        <div className="sheet-tabs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`sheet-tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => onTabChange(tab.id)}
            >
              {tab.icon && <tab.icon size={14} />}
              <span>{tab.label}</span>
              {tab.count != null && (
                <span className="sheet-tab-count">{tab.count}</span>
              )}
            </button>
          ))}
        </div>
      )}

      <div className="sheet-content">
        {children}
      </div>
    </div>
  );
}
