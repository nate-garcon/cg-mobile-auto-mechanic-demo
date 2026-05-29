import { motion } from 'framer-motion';
import './index.css';
import ServiceAreaMap from './components/ServiceAreaMap';
import UrgentServiceForm from './components/UrgentServiceForm';
import BookingSlotPicker from './components/BookingSlotPicker';

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
};

const SERVICES = [
  {
    icon: '🔧',
    name: 'Mobile Mechanic Services',
    desc: 'Full mechanical repairs brought to your exact location — no tow truck needed, no waiting at a shop.',
  },
  {
    icon: '🚨',
    name: 'Roadside Assistance',
    desc: 'Stranded on a Moab trail or a desert highway? We dispatch fast and get you back on the road.',
  },
  {
    icon: '🔍',
    name: 'Engine Diagnostics',
    desc: 'Professional scan tools on-site to pinpoint check-engine codes, sensor faults, and drivability issues.',
  },
  {
    icon: '🛞',
    name: 'Tire Service',
    desc: 'Flat repairs, tire changes, and bead seating — handled on the spot whether you\'re on pavement or dirt.',
  },
  {
    icon: '🛑',
    name: 'Brake Repair',
    desc: 'Pad and rotor replacement, brake fluid flushes, and caliper service completed at your location.',
  },
  {
    icon: '✅',
    name: 'Pre-Trip Inspection',
    desc: 'Heading into canyon country? We check fluids, tires, belts, and brakes before you hit the trail.',
  },
];

const STATS = [
  { number: '500+', label: 'Vehicles Repaired' },
  { number: '< 60 min', label: 'Average Response Time' },
  { number: '7 Days', label: 'A Week, Available' },
];

export default function App() {
  const year = new Date().getFullYear();

  return (
    <>
      {/* ── Nav ── */}
      <nav className="nav">
        <a href="#" className="nav-logo">
          <span>CG</span> Mobile Auto Mechanic
        </a>
        <ul className="nav-links">
          <li><a href="#services">Services</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* ── Hero ── */}
      <section className="hero">
        <div className="hero-badge">
          <span className="hero-badge-dot" />
          Moab, UT — We Come to You
        </div>

        <h1 className="hero-headline">
          Stuck on the Trail?<br />
          <em>We'll Fix It Right There.</em>
        </h1>

        <p className="hero-tagline">
          Most mechanics make you tow it in and wait. CG Mobile Auto Mechanic
          drives to you — on the trail, in the lot, wherever you are — and gets
          you moving again.
        </p>

        <a href="tel:+15550000000" className="btn-primary">
          📞 Call Now — We Come To You
        </a>

        <div className="hero-scroll-hint">
          <span>Scroll</span>
          <span className="scroll-arrow">↓</span>
        </div>
      </section>

      {/* ── Services ── */}
      <section className="services" id="services">
        <div className="services-header">
          <p className="section-label">What We Do</p>
          <h2 className="section-title">On-Site Auto Repair,<br />No Shop Required</h2>
          <p className="section-subtitle">
            We carry professional-grade tools and parts to handle most repairs
            on the spot. If you can describe the problem, we can probably fix it
            before sunset.
          </p>
        </div>

        <div className="services-grid">
          {SERVICES.map((svc, i) => (
            <motion.div
              className="service-card"
              key={svc.name}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              custom={i % 3}
            >
              <span className="service-icon">{svc.icon}</span>
              <h3 className="service-name">{svc.name}</h3>
              <p className="service-desc">{svc.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="stats" id="about">
        <div className="stats-inner">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={i}
            >
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Service Area Map ── */}
      <ServiceAreaMap />

      {/* ── Urgent Service Form ── */}
      <UrgentServiceForm />

      {/* ── Booking Slot Picker ── */}
      <BookingSlotPicker />

      {/* ── CTA ── */}
      <section className="cta-section" id="contact">
        <div className="cta-inner">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <p className="section-label">Ready to Roll?</p>
            <h2 className="section-title">Broken Down?<br />We've Got You.</h2>
            <p className="cta-subtext">
              Don't sit on the side of the road waiting for a tow that takes
              hours. One call and a certified mobile mechanic heads your way —
              fully equipped, no dispatch fee.
            </p>

            <a href="tel:+15550000000" className="btn-primary">
              📞 Call Now — We Come To You
            </a>

            <div className="contact-info">
              <a href="tel:+15550000000" className="contact-line">
                <span>📞</span> (555) 000-0000
              </a>
              <a href="mailto:hello@cgmobileautomechanic.com" className="contact-line">
                <span>✉️</span> hello@cgmobileautomechanic.com
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="footer">
        © {year} CG Mobile Auto Mechanic · Demo by{' '}
        <a href="mailto:nate_garcon@icloud.com">nate_garcon</a>
      </footer>
    </>
  );
}
