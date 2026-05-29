import { motion } from 'framer-motion';

const SERVICE_RADIUS_MI = 30;

export default function ServiceAreaMap() {
  return (
    <section className="service-area-section" id="service-area">
      <div className="service-area-inner">
        <div className="service-area-header">
          <p className="section-label">Where We Cover</p>
          <h2 className="section-title">We Come to You — Within 30 Miles of Moab</h2>
          <p className="section-subtitle">
            Whether you're at a trailhead, a hotel parking lot, or broken down on Highway 191,
            our van rolls out fast. Service radius covers all major Moab access points.
          </p>
        </div>

        <motion.div
          className="map-container"
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* SVG Map Visualization */}
          <svg viewBox="0 0 600 420" className="map-svg" aria-label="Service area map showing Moab UT and 30-mile radius coverage zone">
            <defs>
              <radialGradient id="radiusGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#b8860b" stopOpacity="0.22" />
                <stop offset="70%" stopColor="#b8860b" stopOpacity="0.10" />
                <stop offset="100%" stopColor="#b8860b" stopOpacity="0.04" />
              </radialGradient>
              <filter id="glow">
                <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
              <pattern id="gridPattern" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#2e2e2a" strokeWidth="0.5"/>
              </pattern>
            </defs>

            {/* Background grid */}
            <rect width="600" height="420" fill="#1a1a18" />
            <rect width="600" height="420" fill="url(#gridPattern)" />

            {/* Desert terrain suggestion — faint topographic lines */}
            <ellipse cx="300" cy="210" rx="260" ry="180" fill="none" stroke="#2a2a26" strokeWidth="1" />
            <ellipse cx="300" cy="210" rx="200" ry="140" fill="none" stroke="#2a2a26" strokeWidth="0.8" />
            <ellipse cx="300" cy="210" rx="140" ry="100" fill="none" stroke="#2a2a26" strokeWidth="0.6" />

            {/* Highway 191 line (approximate) */}
            <path
              d="M 80 180 L 520 180"
              stroke="#333330"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M 80 180 L 520 180"
              stroke="#4a4a44"
              strokeWidth="2"
              strokeDasharray="12 6"
              strokeLinecap="round"
            />

            {/* Highway 128 (Colorado River road) */}
            <path
              d="M 300 210 Q 330 280 420 320"
              stroke="#333330"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
            />

            {/* Service coverage circle */}
            <circle
              cx="300"
              cy="210"
              r="210"
              fill="url(#radiusGrad)"
              stroke="#b8860b"
              strokeWidth="1.5"
              strokeDasharray="8 5"
              opacity="0.85"
            />

            {/* Inner ring */}
            <circle
              cx="300"
              cy="210"
              r="140"
              fill="none"
              stroke="#b8860b"
              strokeWidth="0.6"
              strokeDasharray="4 4"
              opacity="0.4"
            />

            {/* Moab city marker */}
            <g transform="translate(300, 210)" filter="url(#glow)">
              <circle r="10" fill="#b8860b" opacity="0.25" />
              <circle r="6" fill="#d4a017" />
              <circle r="3" fill="#fff" opacity="0.9" />
            </g>

            {/* Moab label */}
            <text x="300" y="196" textAnchor="middle" fill="#e8e4d8" fontSize="11" fontWeight="700" fontFamily="Space Grotesk, sans-serif" letterSpacing="0.08em">
              MOAB, UT
            </text>
            <text x="300" y="232" textAnchor="middle" fill="#8a8478" fontSize="9" fontFamily="Space Grotesk, sans-serif">
              📍 Your Location
            </text>

            {/* Key destination markers */}
            {[
              { x: 130, y: 170, label: 'Arches\nNP', color: '#5a8a6a' },
              { x: 480, y: 185, label: 'Canyonlands\n核桃', color: '#5a6a8a' },
              { x: 340, y: 310, label: 'Colorado\nRiver', color: '#4a7a9a' },
              { x: 220, y: 150, label: 'Sand Flats', color: '#8a7a4a' },
              { x: 440, y: 250, label: 'Hurricane\nRidge', color: '#7a5a4a' },
            ].map((pt, i) => (
              <g key={i} transform={`translate(${pt.x}, ${pt.y})`}>
                <circle r="5" fill={pt.color} opacity="0.8" />
                <circle r="2.5" fill="#fff" opacity="0.6" />
                <text
                  x={pt.x < 300 ? -12 : 12}
                  y={pt.y < 210 ? -10 : 14}
                  textAnchor={pt.x < 300 ? 'end' : 'start'}
                  fill="#8a8478"
                  fontSize="8.5"
                  fontFamily="Space Grotesk, sans-serif"
                >
                  {pt.label.split('\n').map((l, j) => (
                    <tspan key={j} x={pt.x < 300 ? -12 : 12} dy={j === 0 ? 0 : 10}>
                      {l}
                    </tspan>
                  ))}
                </text>
              </g>
            ))}

            {/* Compass rose */}
            <g transform="translate(540, 55)">
              <circle r="18" fill="#1a1a18" stroke="#2e2e2a" strokeWidth="1" />
              <text y="-6" textAnchor="middle" fill="#e8e4d8" fontSize="9" fontWeight="700">N</text>
              <path d="M 0 -12 L 3 -2 L 0 -5 L -3 -2 Z" fill="#b8860b" />
              <path d="M 0 12 L 3 2 L 0 5 L -3 2 Z" fill="#4a4a44" />
              <path d="M -12 0 L -2 -3 L -5 0 L -2 3 Z" fill="#4a4a44" />
              <path d="M 12 0 L 2 -3 L 5 0 L 2 3 Z" fill="#4a4a44" />
            </g>

            {/* Mile marker label */}
            <text x="95" y="200" fill="#8a8478" fontSize="9" fontFamily="Space Grotesk, sans-serif">
              0 mi
            </text>
            <text x="95" y="185" fill="#b8860b" fontSize="8" fontFamily="Space Grotesk, sans-serif" opacity="0.7">
              HWY 191
            </text>
          </svg>

          {/* Map legend */}
          <div className="map-legend">
            <div className="legend-item">
              <span className="legend-dot moab-dot" />
              <span>Moab — Base of Operations</span>
            </div>
            <div className="legend-item">
              <span className="legend-dot radius-dot" />
              <span>{SERVICE_RADIUS_MI}-Mile Service Radius</span>
            </div>
            <div className="legend-item">
              <span className="legend-dot dest-dot" />
              <span>Trailheads &amp; Destinations</span>
            </div>
            <div className="legend-item">
              <span className="legend-line" />
              <span>Highway 191</span>
            </div>
          </div>
        </motion.div>

        {/* Location cards */}
        <div className="area-locations">
          {[
            { icon: '🏔️', name: 'Arches National Park', dist: '~5 miles north' },
            { icon: '🌄', name: 'Canyonlands — Island in the Sky', dist: '~30 miles north' },
            { icon: '🏕️', name: 'Sand Flats Recreation Area', dist: '~3 miles east' },
            { icon: '🚗', name: 'Highway 191 Corridor', dist: 'Direct route coverage' },
          ].map((loc, i) => (
            <motion.div
              key={loc.name}
              className="area-location-card"
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
              }}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-40px' }}
            >
              <span className="area-loc-icon">{loc.icon}</span>
              <div>
                <div className="area-loc-name">{loc.name}</div>
                <div className="area-loc-dist">{loc.dist}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
