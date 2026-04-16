import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Megaphone, Plus, Calendar, ShieldAlert } from 'lucide-react';
import { publicNotices } from '../data/additionalMockData';
import './Notices.css';

export default function Notices() {
  const [activeFilter, setActiveFilter] = useState('All');
  const filters = ['All', 'Active', 'Planned', 'Construction', 'Event'];

  const getFilteredNotices = () => {
    return publicNotices.filter((notice) => {
      if (activeFilter === 'All') return true;
      if (activeFilter === 'Active') return notice.status === 'Active';
      if (activeFilter === 'Planned') return notice.status === 'Planned';
      return notice.category === activeFilter;
    });
  };

  const getIconForCategory = (category) => {
    switch (category) {
      case 'Construction': return <span style={{fontSize: '14px'}}>🚧</span>;
      case 'Event': return <span style={{fontSize: '14px'}}>🎉</span>;
      case 'Incident': return <ShieldAlert size={14} />;
      default: return <Megaphone size={14} />;
    }
  };

  return (
    <div className="notices-page" id="notices-page">
      <motion.div 
        className="notices-header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="notices-title">City Notices</h1>
        <p className="notices-subtitle">Official updates and traffic advisories from local authorities.</p>
      </motion.div>

      <div className="notices-filters">
        {filters.map(filter => (
          <div 
            key={filter} 
            className={`filter-chip ${activeFilter === filter ? 'active' : ''}`}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </div>
        ))}
      </div>

      <div className="notices-feed">
        <AnimatePresence mode="popLayout">
          {getFilteredNotices().map((notice, i) => (
            <motion.div
              key={notice.id}
              className={`notice-card severity-${notice.severity}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ delay: i * 0.05 }}
            >
              <div className="notice-header-row">
                <div className="notice-category">
                  {getIconForCategory(notice.category)}
                  {notice.category}
                </div>
                <div className={`notice-status ${notice.status}`}>
                  {notice.status}
                </div>
              </div>

              <div className="notice-body">
                <h3>{notice.title}</h3>
                <p>{notice.description}</p>
              </div>

              <div className="notice-footer">
                <div className="notice-meta">
                  <ShieldAlert size={12} /> {notice.author}
                </div>
                <div className="notice-meta">
                  <Calendar size={12} /> Ends: {notice.activeUntil}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Floating Action Button for Authorities */}
      <motion.button 
        className="fab-button"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', delay: 0.3 }}
      >
        <Plus size={24} />
      </motion.button>
    </div>
  );
}
