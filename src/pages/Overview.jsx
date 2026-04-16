import { motion } from 'framer-motion';
import { TrendingUp, Zap, Shield, Clock, Users, Globe, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import AnimatedCounter from '../components/AnimatedCounter';
import { overviewStats } from '../data/mockData';
import './Overview.css';

const iconMap = {
  0: TrendingUp,
  1: Globe,
  2: Shield,
  3: Clock,
};

const colorMap = {
  0: { bg: 'rgba(16, 185, 129, 0.08)', border: 'rgba(16, 185, 129, 0.2)', color: 'var(--emerald-400)' },
  1: { bg: 'rgba(6, 182, 212, 0.08)', border: 'rgba(6, 182, 212, 0.2)', color: 'var(--cyan-400)' },
  2: { bg: 'rgba(168, 85, 247, 0.08)', border: 'rgba(168, 85, 247, 0.2)', color: 'var(--purple-400)' },
  3: { bg: 'rgba(245, 158, 11, 0.08)', border: 'rgba(245, 158, 11, 0.2)', color: 'var(--amber-400)' },
};

const bentoFeatures = [
  { icon: Zap, title: 'Real-Time Processing', desc: 'Processes 50M+ data points per second from IoT sensors across the metro.', color: 'emerald' },
  { icon: Users, title: 'Multi-Modal Support', desc: 'Integrates bus, metro, ride-share, and pedestrian traffic into one unified model.', color: 'cyan' },
  { icon: Shield, title: 'Privacy First', desc: 'All data is anonymized. Zero personal tracking. Fully GDPR compliant.', color: 'purple' },
  { icon: Globe, title: 'City-Scale Coverage', desc: 'Deployed across 3 major Indian metros with expansion to 12 cities planned.', color: 'amber' },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

export default function Overview() {
  return (
    <div className="overview-page page-container">
      {/* ── Header ── */}
      <section className="overview-header section-padding">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="overview-header-content"
        >
          <span className="badge badge-emerald">Overview</span>
          <h1 className="overview-title">
            Transforming <span className="gradient-text">Urban Traffic</span>
          </h1>
          <p className="overview-subtitle">
            Real numbers. Real impact. See how UrbanPulse is reshaping mobility.
          </p>
        </motion.div>
      </section>

      {/* ── Bento Stats Grid ── */}
      <section className="bento-section section-padding" id="bento-stats">
        <motion.div
          className="bento-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-30px' }}
          variants={stagger}
        >
          {overviewStats.map((stat, idx) => {
            const IconComp = iconMap[idx];
            const colors = colorMap[idx];
            const isHero = idx === 0;

            return (
              <motion.div
                key={stat.id}
                variants={fadeUp}
                className={`bento-card ${isHero ? 'bento-card--hero' : ''}`}
              >
                <div className="bento-card-inner">
                  <div
                    className="bento-icon"
                    style={{ background: colors.bg, borderColor: colors.border }}
                  >
                    <IconComp size={isHero ? 24 : 18} color={colors.color} />
                  </div>

                  <div className="bento-stat-value" style={{ color: colors.color }}>
                    <AnimatedCounter
                      target={stat.value}
                      suffix={stat.suffix}
                      prefix={stat.prefix || ''}
                      decimals={stat.value % 1 !== 0 ? 1 : 0}
                    />
                  </div>

                  <h3 className="bento-stat-label">{stat.label}</h3>
                  <p className="bento-stat-desc">{stat.description}</p>
                </div>

                <div className="bento-card-shine" />
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* ── Feature Highlights ── */}
      <section className="highlights-section section-padding" id="highlights">
        <motion.div
          className="highlights-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="section-title">Built for <span className="gradient-text">Scale</span></h2>
          <p className="section-subtitle">Enterprise-grade infrastructure powering city-wide intelligence.</p>
        </motion.div>

        <motion.div
          className="highlights-list"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-30px' }}
          variants={stagger}
        >
          {bentoFeatures.map((feat, i) => (
            <motion.div key={i} variants={fadeUp} className="highlight-card card-base">
              <div className={`highlight-icon hl-${feat.color}`}>
                <feat.icon size={18} />
              </div>
              <div className="highlight-text">
                <h4 className="highlight-title">{feat.title}</h4>
                <p className="highlight-desc">{feat.desc}</p>
              </div>
              <ChevronRight size={16} className="highlight-arrow" />
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ── Visual Divider CTA ── */}
      <section className="overview-cta section-padding">
        <motion.div
          className="overview-cta-inner"
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="overview-cta-glow" />
          <h3>Experience the Dashboard</h3>
          <p>See live city-wide traffic monitoring in action.</p>
          <Link to="/dashboard" className="btn-primary">
            Open Dashboard
            <ChevronRight size={16} />
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
