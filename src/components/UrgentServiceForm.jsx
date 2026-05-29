import { useState } from 'react';
import { motion } from 'framer-motion';

const URGENCY_OPTIONS = [
  { value: 'stranded', label: "Stranded — Can't move", icon: '🚨' },
  { value: 'hour', label: 'Breakdown within the hour', icon: '⏱️' },
  { value: 'today', label: 'Need help today', icon: '📅' },
  { value: 'tomorrow', label: 'Tomorrow or later', icon: '🗓️' },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function UrgentServiceForm() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    vehicle: '',
    location: '',
    problem: '',
    urgency: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleUrgentSelect = (value) => {
    setForm((prev) => ({ ...prev, urgency: value }));
    if (errors.urgency) setErrors((prev) => ({ ...prev, urgency: '' }));
  };

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = 'Name is required';
    if (!form.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!form.vehicle.trim()) newErrors.vehicle = 'Vehicle info is required';
    if (!form.location.trim()) newErrors.location = 'Your location is required';
    if (!form.urgency) newErrors.urgency = 'Please select an urgency level';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setSubmitted(true);
  };

  return (
    <section className="urgent-form-section" id="urgent-service">
      <div className="urgent-form-inner">
        <motion.div
          className="urgent-badge"
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="urgent-pulse-dot" />
          Emergency &amp; Urgent Service — 7 Days a Week
        </motion.div>

        <motion.h2
          className="section-title"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={1}
        >
          Can't Drive It In?<br />
          <span className="urgent-accent">We Drive to You.</span>
        </motion.h2>

        <motion.p
          className="section-subtitle"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={2}
        >
          Fill this out and we'll dispatch immediately. Describe the problem honestly —
          the more detail, the faster we can bring the right tools.
        </motion.p>

        <motion.div
          className="urgent-card"
          variants={{
            hidden: { opacity: 0, y: 32 },
            visible: (i = 0) => ({
              opacity: 1,
              y: 0,
              transition: { duration: 0.55, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
            }),
          }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          custom={3}
        >
          {submitted ? (
            <div className="form-success">
              <div className="success-icon">✅</div>
              <h3>Request Received — We're On Our Way!</h3>
              <p>
                We've got your info. A mechanic will call you within{' '}
                <strong>10 minutes</strong> to confirm your location and ETA.
              </p>
              <div className="success-details">
                <span>📞 {form.phone}</span>
                <span>📍 {form.location}</span>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className="form-grid">
                <div className={`form-group ${errors.name ? 'has-error' : ''}`}>
                  <label htmlFor="uf-name">Your Name</label>
                  <input
                    id="uf-name"
                    type="text"
                    name="name"
                    placeholder="John Doe"
                    value={form.name}
                    onChange={handleChange}
                    autoComplete="name"
                  />
                  {errors.name && <span className="field-error">{errors.name}</span>}
                </div>

                <div className={`form-group ${errors.phone ? 'has-error' : ''}`}>
                  <label htmlFor="uf-phone">Phone Number</label>
                  <input
                    id="uf-phone"
                    type="tel"
                    name="phone"
                    placeholder="(555) 000-0000"
                    value={form.phone}
                    onChange={handleChange}
                    autoComplete="tel"
                  />
                  {errors.phone && <span className="field-error">{errors.phone}</span>}
                </div>

                <div className={`form-group ${errors.vehicle ? 'has-error' : ''}`}>
                  <label htmlFor="uf-vehicle">Vehicle Info</label>
                  <input
                    id="uf-vehicle"
                    type="text"
                    name="vehicle"
                    placeholder="2019 Ford F-150, 3.5L V6"
                    value={form.vehicle}
                    onChange={handleChange}
                  />
                  {errors.vehicle && <span className="field-error">{errors.vehicle}</span>}
                </div>

                <div className={`form-group ${errors.location ? 'has-error' : ''}`}>
                  <label htmlFor="uf-location">Your Location / Address</label>
                  <input
                    id="uf-location"
                    type="text"
                    name="location"
                    placeholder="Hotel name, mile marker, GPS coords…"
                    value={form.location}
                    onChange={handleChange}
                  />
                  {errors.location && <span className="field-error">{errors.location}</span>}
                </div>

                <div className="form-group form-group-full">
                  <label htmlFor="uf-problem">What's the Problem?</label>
                  <textarea
                    id="uf-problem"
                    name="problem"
                    rows={3}
                    placeholder="Front passenger tire blew out on Highway 191, can't move, hear grinding from the axle…"
                    value={form.problem}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className={`urgency-group ${errors.urgency ? 'has-error' : ''}`}>
                <label className="urgency-label">
                  How Urgent? <span className="urgency-required">*</span>
                </label>
                <div className="urgency-options">
                  {URGENCY_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      className={`urgency-btn ${form.urgency === opt.value ? 'selected' : ''}`}
                      onClick={() => handleUrgentSelect(opt.value)}
                    >
                      <span className="urgency-btn-icon">{opt.icon}</span>
                      <span className="urgency-btn-label">{opt.label}</span>
                    </button>
                  ))}
                </div>
                {errors.urgency && <span className="field-error">{errors.urgency}</span>}
              </div>

              <motion.button
                type="submit"
                className="btn-urgent-submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                🚨 Dispatch Emergency Mechanic Now
              </motion.button>

              <p className="form-disclaimer">
                We respond within 10 minutes during business hours. Immediate phone call recommended for stranded situations.
              </p>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
