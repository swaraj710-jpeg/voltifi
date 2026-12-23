import React, { useState } from 'react';

/**
 * Left Market Opportunity Card Graphic:
 * Glowing navy-to-blue rising bar graphs.
 */
export const RupeeTrendGraphic: React.FC<{ inView: boolean }> = ({ inView }) => {
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);
  const [animatedBar, setAnimatedBar] = useState<number | null>(null);

  const bars = [
    { x: 24, width: 34, height: 34, label: 'FY24', val: '₹2,200cr' },
    { x: 78, width: 34, height: 50, label: 'FY25', val: '₹3,800cr' },
    { x: 132, width: 34, height: 68, label: 'FY26', val: '₹5,600cr' },
    { x: 186, width: 34, height: 84, label: 'FY27', val: '₹7,400cr' },
    { x: 240, width: 34, height: 100, label: 'FY28', val: '₹8,900cr' },
    { x: 294, width: 34, height: 116, label: 'FY30', val: '₹10,000+cr' },
  ];

  const baseLineY = 124;

  return (
    <div className="relative w-full h-36 sm:h-40 flex items-end justify-center pt-2 select-none">
      {hoveredBar !== null && (
        <div className="absolute -top-2 right-2 z-20 px-2.5 py-1 rounded-md bg-white/95 border border-[#213263]/15 text-xs font-mono-tech text-[#213263] shadow-sm pointer-events-none">
          {bars[hoveredBar].label}:{' '}
          <span className="text-[#213263] font-semibold">{bars[hoveredBar].val}</span>
        </div>
      )}
      <svg
        viewBox="0 -22 360 157"
        className="w-full h-full overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="barCyanGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#152042" />
            <stop offset="50%" stopColor="#213263" />
            <stop offset="100%" stopColor="#2E4480" stopOpacity="0.6" />
          </linearGradient>
          <linearGradient id="barActiveGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2E4480" />
            <stop offset="40%" stopColor="#213263" />
            <stop offset="100%" stopColor="#152042" stopOpacity="0.8" />
          </linearGradient>
          <filter id="barNeonGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feFlood floodColor="#213263" floodOpacity="0.18" />
            <feComposite in2="blur" operator="in" />
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Subtle horizontal reference grid lines */}
        <line x1="12" y1="36" x2="346" y2="36" stroke="#94A3B8" strokeOpacity="0.1" strokeDasharray="3 3" />
        <line x1="12" y1="78" x2="346" y2="78" stroke="#94A3B8" strokeOpacity="0.1" strokeDasharray="3 3" />
        <line x1="12" y1={baseLineY} x2="346" y2={baseLineY} stroke="#213263" strokeOpacity="0.18" strokeWidth="1.5" />

        {/* Glowing Bar Graphs */}
        {bars.map((bar, idx) => {
          const y = baseLineY - bar.height;
          const isHovered = hoveredBar === idx;
          return (
            <g
              key={bar.label}
              className={`market-reveal ${inView ? 'market-reveal-visible' : 'market-reveal-hidden'}`}
              style={{
                transformBox: 'fill-box',
                transformOrigin: 'center bottom',
                transitionDelay: `${idx * 200}ms`,
              }}
            >
              <g
                className="reduce-motion-static cursor-pointer transition-transform duration-[400ms] [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-[1.22] group-focus-within:scale-y-[1.22] hover:drop-shadow-[0_6px_12px_rgba(33,50,99,0.28)] motion-reduce:scale-100 motion-reduce:transform-none motion-reduce:transition-none"
                style={{
                  transformBox: 'fill-box',
                  transformOrigin: 'center bottom',
                  transitionDelay: `${idx * 45}ms`,
                  scale: animatedBar === idx ? '1 1.28' : undefined,
                }}
                onMouseEnter={() => {
                  setHoveredBar(idx);
                  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                    setAnimatedBar(idx);
                  }
                }}
                onMouseLeave={() => {
                  setHoveredBar(null);
                  setAnimatedBar(null);
                }}
                filter="url(#barNeonGlow)"
              >
                <rect
                  x={bar.x}
                  y={y}
                  width={bar.width}
                  height={bar.height}
                  rx="6"
                  fill={isHovered ? 'url(#barActiveGrad)' : 'url(#barCyanGrad)'}
                  stroke={isHovered ? '#FFFFFF' : '#2E4480'}
                  strokeOpacity={isHovered ? '0.9' : '0.65'}
                  strokeWidth="1.2"
                />
                {/* Glowing top cap highlight on each bar */}
                <line
                  x1={bar.x + 5}
                  y1={y + 2}
                  x2={bar.x + bar.width - 5}
                  y2={y + 2}
                  stroke="#DCE3F0"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeOpacity="0.8"
                />
              </g>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

/**
 * Right Market Opportunity Card Graphic:
 * Glowing Radial Arc Gauge + Exponential S-Curve Trajectory Chart for 19.2% YoY Growth.
 */
export const YoYGrowthChart: React.FC<{ inView: boolean }> = ({ inView }) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const milestones = [
    { x: 155, y: 112, year: '2024', val: '14.2% YoY' },
    { x: 215, y: 95, year: '2025', val: '18.6% YoY' },
    { x: 280, y: 64, year: '2026', val: '24.8% YoY' },
    { x: 352, y: 20, year: '2030E', val: '30.0% Target' },
  ];

  return (
    <div className="relative w-full h-36 sm:h-40 flex items-end justify-center pt-2 select-none">
      {hoveredIdx !== null && (
        <div
          className="absolute -top-2 right-2 z-20 px-2.5 py-1 rounded-md bg-white/95 border border-[#213263]/15 text-xs font-mono-tech text-[#213263] shadow-sm pointer-events-none"
        >
          {milestones[hoveredIdx].year}:{' '}
          <span className="text-[#213263] font-semibold">{milestones[hoveredIdx].val}</span>
        </div>
      )}
      <svg
        viewBox="0 0 380 135"
        className="w-full h-full overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="gaugeArcGrad" x1="15" y1="110" x2="125" y2="25" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#152042" />
            <stop offset="60%" stopColor="#213263" />
            <stop offset="100%" stopColor="#2E4480" />
          </linearGradient>
          <linearGradient id="splineAreaGrad" x1="250" y1="18" x2="250" y2="126" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#213263" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#213263" stopOpacity="0" />
          </linearGradient>
          <filter id="dotGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Left Side: Semi-Circular Radial Growth Gauge */}
        <g transform="translate(6, 6)">
          {/* Background track arc */}
          <path
            d="M 18 96 A 48 48 0 1 1 114 96"
            stroke="#DCE3F0"
            strokeWidth="10"
            strokeLinecap="round"
          />
          {/* Active glowing 19.2% YoY progress arc */}
          <path
            d="M 18 96 A 48 48 0 1 1 106 58"
            stroke="url(#gaugeArcGrad)"
            strokeWidth="10"
            strokeLinecap="round"
            filter="url(#dotGlow)"
            pathLength={1}
            className="market-gauge-arc transition-[filter] duration-[400ms] group-hover:drop-shadow-[0_0_8px_rgba(33,50,99,0.28)] group-focus-within:drop-shadow-[0_0_8px_rgba(33,50,99,0.28)] motion-reduce:transition-none"
            style={{ strokeDasharray: 1, strokeDashoffset: inView ? 0 : 1 }}
          />
          {/* Inner dashed ring */}
          <circle
            cx="66"
            cy="74"
            r="32"
            stroke="#213263"
            strokeOpacity="0.3"
            strokeWidth="1.5"
            strokeDasharray="3 3"
          />
          <text
            x="66"
            y="73"
            textAnchor="middle"
            fill="#152042"
            fontSize="14"
            fontWeight="800"
            fontFamily="Outfit, sans-serif"
          >
            +24.8%
          </text>
          <text
            x="66"
            y="87"
            textAnchor="middle"
            fill="#213263"
            fontSize="9"
            fontWeight="600"
            fontFamily="JetBrains Mono, monospace"
          >
            CAGR PACE
          </text>
        </g>

        {/* Right Side: Smooth Exponential S-Curve + Stepped Impulse Bars */}
        <line x1="145" y1="124" x2="365" y2="124" stroke="#213263" strokeOpacity="0.18" strokeWidth="1.5" />

        {/* Shaded area under smooth exponential curve */}
        <g
          className={`market-reveal market-area-reveal ${inView ? 'market-reveal-visible' : 'market-reveal-hidden'}`}
          style={{
            transformBox: 'fill-box',
            transformOrigin: 'center bottom',
          }}
        >
          <g
            className="reduce-motion-static transition-transform duration-[400ms] [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-[1.12] group-focus-within:scale-y-[1.12] motion-reduce:scale-100 motion-reduce:transform-none motion-reduce:transition-none"
            style={{ transformBox: 'fill-box', transformOrigin: 'center bottom' }}
          >
            <path
              d="M 155 112 C 190 108, 235 88, 280 64 C 315 45, 335 32, 352 20 L 352 124 L 155 124 Z"
              fill="url(#splineAreaGrad)"
            />

            {/* Vertical stem lines from baseline to curve points */}
            {milestones.map((pt, i) => (
              <line
                key={`stem-${i}`}
                x1={pt.x}
                y1={pt.y}
                x2={pt.x}
                y2={124}
                stroke="#2E4480"
                strokeOpacity="0.3"
                strokeWidth="1.5"
                strokeDasharray="3 3"
              />
            ))}

            {/* Smooth Exponential Growth Curve */}
            <path
              d="M 155 112 C 190 108, 235 88, 280 64 C 315 45, 335 32, 352 20"
              stroke="url(#gaugeArcGrad)"
              strokeWidth="4"
              strokeLinecap="round"
              filter="url(#dotGlow)"
              pathLength={1}
              className="market-line-draw"
              style={{ strokeDasharray: 1, strokeDashoffset: inView ? 0 : 1 }}
            />

            {/* Upward arrow tip at 2030E peak */}
            <path
              d="M 341 21 L 353 19 L 350 31"
              stroke="#2E4480"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Interactive Milestone Nodes */}
            {milestones.map((pt, i) => (
              <g
                key={`ms-${i}`}
                filter="url(#dotGlow)"
                className={`market-point-reveal ${inView ? 'market-reveal-visible' : 'market-reveal-hidden'} cursor-pointer`}
                style={{
                  transformBox: 'fill-box',
                  transformOrigin: 'center',
                  transitionDelay: `${[200, 850, 1550, 2200][i]}ms`,
                }}
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
              >
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={hoveredIdx === i ? '7' : '5'}
                  fill={i === 2 ? '#2E4480' : '#213263'}
                  stroke="#152042"
                  strokeWidth="1.2"
                />
                <circle cx={pt.x} cy={pt.y} r="2.2" fill="#FFFFFF" />
              </g>
            ))}
          </g>
        </g>
        {milestones.map((pt, i) => (
          <text
            key={`label-${i}`}
            x={pt.x}
            y={pt.y - 10}
            textAnchor="middle"
            fill="#475569"
            fontSize="9"
            fontFamily="JetBrains Mono, monospace"
            pointerEvents="none"
            className={`market-point-reveal ${inView ? 'market-reveal-visible' : 'market-reveal-hidden'}`}
            style={{
              transformBox: 'fill-box',
              transformOrigin: 'center',
              transitionDelay: `${[200, 850, 1550, 2200][i]}ms`,
            }}
          >
            {pt.year}
          </text>
        ))}
      </svg>
    </div>
  );
};

/**
 * Custom Circular Step Badge Icons for "HOW IT WORKS"
 */
export const ProcessStepIcon: React.FC<{
  iconKey: 'assessment' | 'plan' | 'install' | 'onboard' | 'maintenance' | 'support';
  active?: boolean;
}> = ({ iconKey, active }) => {
  const badgeThemes: Record<string, { outer: string; inner: string; iconColor: string }> = {
    assessment: {
      outer: 'bg-white border border-[#213263]/15 shadow-sm group-hover:border-[#213263]/40',
      inner: 'border-[#213263]/20 bg-[#EEF1F7]',
      iconColor: 'text-[#213263]',
    },
    plan: {
      outer: 'bg-white border border-[#213263]/15 shadow-sm group-hover:border-[#213263]/40',
      inner: 'border-[#213263]/20 bg-[#EEF1F7]',
      iconColor: 'text-[#213263]',
    },
    install: {
      outer: 'bg-white border border-[#213263]/15 shadow-sm group-hover:border-[#213263]/40',
      inner: 'border-[#213263]/20 bg-[#EEF1F7]',
      iconColor: 'text-[#213263]',
    },
    onboard: {
      outer: 'bg-white border border-[#213263]/15 shadow-sm group-hover:border-[#213263]/40',
      inner: 'border-[#213263]/20 bg-[#EEF1F7]',
      iconColor: 'text-[#213263]',
    },
    maintenance: {
      outer: 'bg-white border border-[#213263]/15 shadow-sm group-hover:border-[#213263]/40',
      inner: 'border-[#213263]/20 bg-[#EEF1F7]',
      iconColor: 'text-[#213263]',
    },
    support: {
      outer: 'bg-white border border-[#213263]/15 shadow-sm group-hover:border-[#213263]/40',
      inner: 'border-[#213263]/20 bg-[#EEF1F7]',
      iconColor: 'text-[#213263]',
    },
  };

  const theme = badgeThemes[iconKey] || badgeThemes.assessment;

  return (
    <div
      className={`relative w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 ${
        active ? `${theme.outer} scale-110` : `${theme.outer} group-hover:scale-105`
      }`}
    >
      {/* Inner subtle ring */}
      <div className={`w-12 h-12 rounded-full border flex items-center justify-center ${theme.inner}`}>
        {iconKey === 'assessment' && (
          <svg className={`w-6 h-6 ${theme.iconColor}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <rect x="4" y="4" width="16" height="5" rx="1" />
            <path d="M10 9v11h4V9" />
            <path d="M7 6.5h2M13 6.5h2" />
          </svg>
        )}
        {iconKey === 'plan' && (
          <svg className={`w-6 h-6 ${theme.iconColor}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <rect x="5" y="3" width="14" height="18" rx="2" />
            <path d="M9 7h6M9 11h6M9 15h4" />
            <circle cx="16.5" cy="16.5" r="2.5" fill="#213263" />
            <path d="M15.5 16.5l.8.8 1.7-1.7" />
          </svg>
        )}
        {iconKey === 'install' && (
          <svg className={`w-6 h-6 ${theme.iconColor}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 4L6 19h12L12 4z" />
            <path d="M8.5 13h7" />
            <path d="M7.2 16.5h9.6" />
            <path d="M4 19h16" />
          </svg>
        )}
        {iconKey === 'onboard' && (
          <svg className={`w-6 h-6 ${theme.iconColor}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <rect x="6" y="3" width="12" height="18" rx="2.5" />
            <path d="M10 17.5h4" />
            <path d="M12.5 7.5L10 11.5h3l-.5 3.5 3-4h-3l.5-3.5z" />
          </svg>
        )}
        {iconKey === 'maintenance' && (
          <svg className={`w-6 h-6 ${theme.iconColor}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
            <path d="M5 5l4 4" />
            <circle cx="4.5" cy="4.5" r="1.5" />
          </svg>
        )}
        {iconKey === 'support' && (
          <svg className={`w-6 h-6 ${theme.iconColor}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 13v-1a8 8 0 0 1 16 0v1" />
            <rect x="3" y="12" width="3.5" height="6" rx="1.5" />
            <rect x="17.5" y="12" width="3.5" height="6" rx="1.5" />
            <path d="M19 18v1a2 2 0 0 1-2 2h-4" />
            <circle cx="12" cy="21" r="1" />
          </svg>
        )}
      </div>
    </div>
  );
};

/**
 * 4 Sleek Cohesive Cyan/Teal/Dark-Slate Deployment Location Illustrations
 * tailored to the VOLTIFI navy-and-blue color scheme:
 * 1. Office / Commercial ('Offices')
 * 2. Hotel / Parking Spaces ('Parking Spaces')
 * 3. Residential / Housing Societies ('Residential')
 * 4. Highways ('Housing Societies')
 */
export const DeploymentIllustration: React.FC<{
  type: 'Offices' | 'Parking Spaces' | 'Residential' | 'Housing Societies';
}> = ({ type }) => {
  if (type === 'Offices') {
    // Office / Commercial: Sleek twin glass corporate towers in brand blue
    return (
      <svg
        viewBox="0 0 120 105"
        className="w-24 h-24 mx-auto text-[#213263] group-hover:text-[#2E4480] transition-colors duration-300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="offTowerMain" x1="60" y1="14" x2="60" y2="92" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#213263" />
            <stop offset="100%" stopColor="#152042" />
          </linearGradient>
          <linearGradient id="offTowerSide" x1="30" y1="34" x2="30" y2="92" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#152042" />
            <stop offset="100%" stopColor="#152042" />
          </linearGradient>
        </defs>

        {/* Ambient base glow */}
        <ellipse cx="60" cy="92" rx="46" ry="5" fill="currentColor" fillOpacity="0.18" />

        {/* Left commercial annex */}
        <rect x="16" y="38" width="24" height="54" rx="2.5" fill="url(#offTowerSide)" stroke="currentColor" strokeWidth="1.8" strokeOpacity="0.75" />
        {/* Right commercial annex */}
        <rect x="80" y="44" width="24" height="48" rx="2.5" fill="url(#offTowerSide)" stroke="currentColor" strokeWidth="1.8" strokeOpacity="0.75" />

        {/* Main central glass office tower */}
        <rect x="36" y="16" width="48" height="76" rx="3" fill="url(#offTowerMain)" stroke="currentColor" strokeWidth="2.2" />
        {/* Rooftop crown & glowing LED trim */}
        <rect x="45" y="10" width="30" height="6" rx="1.5" fill="#152042" stroke="currentColor" strokeWidth="1.6" />
        <line x1="40" y1="20" x2="80" y2="20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />

        {/* Central tower architectural window grid */}
        {[26, 38, 50, 62].map((y) =>
          [43, 56, 69].map((x, idx) => (
            <rect
              key={`off-w-${x}-${y}`}
              x={x}
              y={y}
              width="8"
              height="7"
              rx="1.2"
              fill="currentColor"
              fillOpacity={idx === 1 ? 0.9 : 0.6}
            />
          ))
        )}

        {/* Left wing vertical glass strips */}
        {[46, 58, 70].map((y) => (
          <rect key={`off-l-${y}`} x="22" y={y} width="11" height="6" rx="1" fill="currentColor" fillOpacity="0.5" />
        ))}

        {/* Right wing vertical glass strips */}
        {[52, 64, 76].map((y) => (
          <rect key={`off-r-${y}`} x="86" y={y} width="11" height="6" rx="1" fill="currentColor" fillOpacity="0.5" />
        ))}

        {/* Corporate lobby entrance with canopy */}
        <rect x="50" y="76" width="20" height="16" rx="1.5" fill="#152042" stroke="currentColor" strokeWidth="1.6" />
        <line x1="47" y1="76" x2="73" y2="76" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="60" y1="76" x2="60" y2="92" stroke="currentColor" strokeWidth="1.4" />

        {/* Ground line */}
        <line x1="10" y1="92" x2="110" y2="92" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeOpacity="0.85" />
      </svg>
    );
  }

  if (type === 'Parking Spaces') {
    // Hotel / Parking Spaces: Brand-blue hospitality canopy, 'P' badge, EV charger & electric sedan
    return (
      <svg
        viewBox="0 0 120 105"
        className="w-24 h-24 mx-auto text-[#213263] group-hover:text-[#2E4480] transition-colors duration-300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="evCarBody" x1="34" y1="50" x2="100" y2="84" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#213263" />
            <stop offset="100%" stopColor="#152042" />
          </linearGradient>
        </defs>

        <ellipse cx="60" cy="92" rx="46" ry="5" fill="currentColor" fillOpacity="0.18" />

        {/* Hotel / Parking Canopy Pillar & Sleek Overhang */}
        <path
          d="M20 92 V24 C20 18 24 14 30 14 H88"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <line x1="28" y1="14" x2="88" y2="14" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />

        {/* Glowing 'P' Hospitality Parking Badge */}
        <rect x="28" y="21" width="22" height="22" rx="4" fill="#152042" stroke="currentColor" strokeWidth="2" />
        <text
          x="39"
          y="37"
          textAnchor="middle"
          fill="currentColor"
          fontSize="14"
          fontWeight="800"
          fontFamily="Orbitron, Outfit, sans-serif"
        >
          P
        </text>

        {/* EV Charger Pedestal beside the car */}
        <rect x="16" y="54" width="10" height="38" rx="2" fill="#152042" stroke="currentColor" strokeWidth="1.6" />
        <rect x="18.5" y="59" width="5" height="7" rx="1" fill="currentColor" />
        <path d="M26 70 C31 70 32 66 36 66" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />

        {/* Sleek Emerald-Green Electric Sedan */}
        <g transform="translate(8, 2)">
          {/* Cabin */}
          <path
            d="M36 62 L46 47 H77 L88 62 Z"
            fill="#152042"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          {/* Tinted windows */}
          <path d="M48 50 H61 V60 H40 L48 50 Z" fill="currentColor" fillOpacity="0.38" />
          <path d="M64 50 H75 L83 60 H64 V50 Z" fill="currentColor" fillOpacity="0.38" />

          {/* Car Body */}
          <rect x="28" y="61" width="68" height="18" rx="5.5" fill="url(#evCarBody)" stroke="currentColor" strokeWidth="2" />
          {/* Glowing LED Headlight & Taillight */}
          <rect x="90" y="65" width="5" height="4" rx="1.5" fill="currentColor" />
          <rect x="29" y="65" width="4" height="4" rx="1.5" fill="currentColor" />

          {/* Wheels */}
          <circle cx="44" cy="80" r="8" fill="#152042" stroke="currentColor" strokeWidth="2" />
          <circle cx="44" cy="80" r="3" fill="currentColor" />
          <circle cx="79" cy="80" r="8" fill="#152042" stroke="currentColor" strokeWidth="2" />
          <circle cx="79" cy="80" r="3" fill="currentColor" />
        </g>

        {/* Ground line */}
        <line x1="10" y1="92" x2="110" y2="92" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeOpacity="0.85" />
      </svg>
    );
  }

  if (type === 'Residential') {
    // Residential / Housing Societies: Brand-blue society tower + modern home villa with wallbox charger
    return (
      <svg
        viewBox="0 0 120 105"
        className="w-24 h-24 mx-auto text-[#213263] group-hover:text-[#2E4480] transition-colors duration-300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <ellipse cx="60" cy="92" rx="46" ry="5" fill="currentColor" fillOpacity="0.18" />

        {/* Background Housing Society Tower (Left) */}
        <rect x="18" y="20" width="34" height="72" rx="2.5" fill="#152042" stroke="currentColor" strokeWidth="1.8" />
        <line x1="22" y1="25" x2="48" y2="25" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        {[31, 43, 55, 67].map((y) =>
          [24, 37].map((x) => (
            <rect
              key={`res-t-${x}-${y}`}
              x={x}
              y={y}
              width="8"
              height="6.5"
              rx="1"
              fill="currentColor"
              fillOpacity="0.6"
            />
          ))
        )}

        {/* Foreground Modern Residential Villa (Right) */}
        <path
          d="M48 54 L76 30 L104 54 V92 H48 V54 Z"
          fill="#213263"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Pitched Modern Roof */}
        <path
          d="M43 56 L76 27 L109 56"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Attic Skylight */}
        <circle cx="76" cy="44" r="4.5" fill="#152042" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="76" cy="44" r="2" fill="currentColor" />

        {/* Villa Door & Glowing Window */}
        <rect x="57" y="68" width="13" height="24" rx="1.5" fill="#152042" stroke="currentColor" strokeWidth="1.6" />
        <rect x="77" y="62" width="18" height="14" rx="2" fill="currentColor" fillOpacity="0.3" stroke="currentColor" strokeWidth="1.6" />
        <line x1="86" y1="62" x2="86" y2="76" stroke="currentColor" strokeWidth="1.2" />

        {/* Wall-mounted Home EV Charger Unit */}
        <rect x="97" y="68" width="4.5" height="8" rx="1" fill="#152042" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="99.25" cy="71" r="1" fill="currentColor" />

        {/* Ground line */}
        <line x1="10" y1="92" x2="110" y2="92" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeOpacity="0.85" />
      </svg>
    );
  }

  // Highways ('Housing Societies' id): Brand-blue perspective expressway corridor with overhead gantry & fast-charge hub
  return (
    <svg
      viewBox="0 0 120 105"
      className="w-24 h-24 mx-auto text-[#213263] group-hover:text-[#2E4480] transition-colors duration-300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="highwayRoad" x1="60" y1="36" x2="60" y2="92" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#152042" />
          <stop offset="100%" stopColor="#213263" />
        </linearGradient>
      </defs>

      <ellipse cx="60" cy="92" rx="48" ry="5" fill="currentColor" fillOpacity="0.18" />

      {/* Perspective Highway Roadway */}
      <path
        d="M47 36 H73 L104 92 H16 L47 36 Z"
        fill="url(#highwayRoad)"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />

      {/* Glowing Side Express Lane Edges */}
      <line x1="47" y1="36" x2="16" y2="92" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <line x1="73" y1="36" x2="104" y2="92" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />

      {/* Dashed Center Highway Divider */}
      <line
        x1="60"
        y1="38"
        x2="60"
        y2="90"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeDasharray="6 5"
        strokeLinecap="round"
      />

      {/* Overhead Highway Gantry & EV Fast-Charge Signboard */}
      <path d="M26 54 V22 H94 V54" stroke="currentColor" strokeOpacity="0.65" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="35" y="15" width="50" height="15" rx="3" fill="#152042" stroke="currentColor" strokeWidth="1.8" />
      {/* Lightning bolt & EV HUB text inside gantry sign */}
      <path d="M51 18.5 L47.5 23 H51 L49.5 27 L54 22 H50.5 L51 18.5 Z" fill="currentColor" />
      <text
        x="67"
        y="25.5"
        textAnchor="middle"
        fill="currentColor"
        fontSize="8.5"
        fontWeight="700"
        fontFamily="Orbitron, Outfit, sans-serif"
      >
        EV HUB
      </text>

      {/* Roadside DC Fast Charger Pedestal on Right Shoulder */}
      <rect x="92" y="52" width="11" height="24" rx="2" fill="#152042" stroke="currentColor" strokeWidth="1.6" />
      <line x1="94" y1="55" x2="101" y2="55" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <rect x="95" y="59" width="5" height="6" rx="1" fill="currentColor" fillOpacity="0.8" />

      {/* Ground line */}
      <line x1="10" y1="92" x2="110" y2="92" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeOpacity="0.85" />
    </svg>
  );
};
