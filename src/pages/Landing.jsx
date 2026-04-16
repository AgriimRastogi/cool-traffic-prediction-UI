import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Play, Zap } from 'lucide-react';
import FeatureCard from '../components/FeatureCard';
import { features } from '../data/mockData';
import './Landing.css';

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] } },
};

export default function Landing() {
  return (
    <div className="landing-page page-container">
      {/* ─ Hero ─ */}
      <section className="hero bg-grid" id="hero-section">
        <div className="hero-radial" />

        <motion.div
          className="hero-content"
          initial="hidden"
          animate="visible"
          variants={stagger}
        >
          <motion.div variants={fadeUp} className="hero-badge">
            <Zap size={12} fill="currentColor" />
            <span>AI-Powered Traffic Intelligence</span>
          </motion.div>

          <motion.h1 variants={fadeUp} className="hero-title">
            The Future of <br />
            <span className="gradient-text">Urban Mobility</span>
          </motion.h1>

          <motion.p variants={fadeUp} className="hero-subtitle">
            Predict congestion. Optimize routes. Save lives.
            UrbanPulse makes your city smarter, one commute at a time.
          </motion.p>

          <motion.div variants={fadeUp} className="hero-actions">
            <Link to="/dashboard" className="btn-primary" id="cta-dashboard">
              <Play size={15} fill="currentColor" />
              Launch Dashboard
            </Link>
            <Link to="/route-planner" className="btn-secondary" id="cta-route">
              Plan Your Route
              <ArrowRight size={15} />
            </Link>
          </motion.div>

          <motion.div variants={fadeUp} className="hero-stats-row">
            <div className="hero-stat">
              <span className="hero-stat-value">35%</span>
              <span className="hero-stat-label">Faster Commutes</span>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat">
              <span className="hero-stat-value">12K</span>
              <span className="hero-stat-label">Daily Routes</span>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat">
              <span className="hero-stat-value">98.7%</span>
              <span className="hero-stat-label">Accuracy</span>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-image-wrapper"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="hero-image-glow" />
          <img
            src="/hero-city.png"
            alt="UrbanPulse Smart City Visualization"
            className="hero-image"
          />
        </motion.div>
      </section>

      {/* ─ Features ─ */}
      <section className="features-section section-padding" id="features-section">
        <motion.div
          className="features-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-badge badge badge-emerald">Features</span>
          <h2 className="section-title">
            Intelligence at <span className="gradient-text">Every Layer</span>
          </h2>
          <p className="section-subtitle">
            Six powerful modules working together to transform urban traffic management.
          </p>
        </motion.div>

        <motion.div
          className="features-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={stagger}
        >
          {features.map((feature, index) => (
            <motion.div key={feature.id} variants={fadeUp}>
              <FeatureCard
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                color={feature.color}
                index={index}
              />
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ─ CTA Footer ─ */}
      <section className="cta-section section-padding" id="cta-section">
        <motion.div
          className="cta-card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="cta-glow" />
          <h3 className="cta-title">Ready to optimize your commute?</h3>
          <p className="cta-description">
            Join thousands of commuters saving time every day with AI-powered route intelligence.
          </p>
          <Link to="/route-planner" className="btn-primary" id="cta-try-now">
            Try Route Planner
            <ArrowRight size={15} />
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
