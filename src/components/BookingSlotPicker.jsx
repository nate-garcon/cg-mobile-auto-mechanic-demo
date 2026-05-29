import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const TIME_SLOTS = ['8:00 AM', '10:00 AM', '12:00 PM', '2:00 PM', '4:00 PM'];

function getNextFiveDays() {
  const days = [];
  const today = new Date();
  for (let i = 0; i < 5; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    days.push(d);
  }
  return days;
}

function formatDayLabel(date, index) {
  if (index === 0) return 'Today';
  if (index === 1) return 'Tomorrow';
  return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}

function formatFullDate(date) {
  return date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
}

export default function BookingSlotPicker() {
  const [selectedDayIndex, setSelectedDayIndex] = useState(0);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [confirmed, setConfirmed] = useState(false);
  const days = getNextFiveDays();

  const handleSlotClick = (slot) => {
    setSelectedSlot(selectedSlot === slot ? null : slot);
  };

  const handleConfirm = () => {
    if (selectedSlot) setConfirmed(true);
  };

  const handleReset = () => {
    setSelectedSlot(null);
    setConfirmed(false);
  };

  return (
    <section className="booking-section" id="book">
      <div className="booking-inner">
        <div className="booking-header">
          <p className="section-label">Schedule Ahead</p>
          <h2 className="section-title">Book a Service Slot</h2>
          <p className="section-subtitle">
            Know you'll need service later? Reserve a day and time up front.
            We confirm every booking by phone within the hour.
          </p>
        </div>

        <motion.div
          className="booking-card"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          {confirmed && selectedSlot ? (
            <div className="booking-confirmed">
              <motion.div
                className="confirm-icon-wrap"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.1 }}
              >
                <span className="confirm-check">✓</span>
              </motion.div>
              <h3>Slot Reserved!</h3>
              <p className="confirm-datetime">
                {formatFullDate(days[selectedDayIndex])}<br />
                <strong>{selectedSlot}</strong>
              </p>
              <p className="confirm-subtext">
                We'll call you at the number on file to confirm your vehicle and location
                before we head out.
              </p>
              <button className="btn-rebook" onClick={handleReset}>
                Book Another Slot
              </button>
            </div>
          ) : (
            <>
              {/* Day selector */}
              <div className="day-selector">
                <p className="day-selector-label">Select a Day</p>
                <div className="day-tabs">
                  {days.map((day, i) => (
                    <motion.button
                      key={i}
                      className={`day-tab ${selectedDayIndex === i ? 'active' : ''}`}
                      onClick={() => { setSelectedDayIndex(i); setSelectedSlot(null); }}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.96 }}
                    >
                      <span className="day-tab-short">{formatDayLabel(day, i)}</span>
                      <span className="day-tab-date">{day.getDate()}</span>
                      <span className="day-tab-month">{day.toLocaleDateString('en-US', { month: 'short' })}</span>
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Time slot grid */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedDayIndex}
                  className="slots-grid"
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="slots-label">
                    Available Times — <span className="slots-date">{formatFullDate(days[selectedDayIndex])}</span>
                  </p>
                  <div className="slots-row">
                    {TIME_SLOTS.map((slot) => (
                      <motion.button
                        key={slot}
                        className={`slot-btn ${selectedSlot === slot ? 'selected' : ''}`}
                        onClick={() => handleSlotClick(slot)}
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.96 }}
                      >
                        <span className="slot-icon">{selectedSlot === slot ? '✓' : '⏰'}</span>
                        <span className="slot-time">{slot}</span>
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Confirm bar */}
              <div className={`booking-confirm-bar ${selectedSlot ? 'has-selection' : ''}`}>
                <div className="confirm-bar-info">
                  {selectedSlot ? (
                    <span className="confirm-bar-text">
                      <strong>{formatDayLabel(days[selectedDayIndex], selectedDayIndex)}</strong>
                      {' at '}
                      <strong>{selectedSlot}</strong>
                    </span>
                  ) : (
                    <span className="confirm-bar-hint">Select a time slot above</span>
                  )}
                </div>
                <motion.button
                  className="btn-confirm-slot"
                  disabled={!selectedSlot}
                  onClick={handleConfirm}
                  whileHover={selectedSlot ? { scale: 1.03 } : {}}
                  whileTap={selectedSlot ? { scale: 0.97 } : {}}
                >
                  Reserve This Slot →
                </motion.button>
              </div>
            </>
          )}
        </motion.div>

        <p className="booking-note">
          📞 Prefer to book by phone? Call us at{' '}
          <a href="tel:+155****0000">(555) 000-0000</a> — we confirm every booking personally.
        </p>
      </div>
    </section>
  );
}
