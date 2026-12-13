import React from 'react';

interface AnimatedGlobeProps {
  size?: number;
  reduceMotion?: boolean;
  showPlane?: boolean;
  className?: string;
}

export const AnimatedGlobe: React.FC<AnimatedGlobeProps> = ({
  size = 240,
  reduceMotion = false,
  showPlane = true,
  className = '',
}) => {
  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      style={{ width: size, height: size }}
    >
      {/* Ambient soft sky aura */}
      <div
        className="absolute inset-2 rounded-full opacity-45 blur-xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, #55B9F5 0%, #9A83F5 70%, transparent 100%)' }}
      />

      <svg viewBox="0 0 260 260" className="w-full h-full relative z-10 overflow-visible">
        <defs>
          <radialGradient id="oceanGrad" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#8AD6FF" />
            <stop offset="55%" stopColor="#55B9F5" />
            <stop offset="100%" stopColor="#2589D8" />
          </radialGradient>
          <clipPath id="globeClip">
            <circle cx="130" cy="130" r="95" />
          </clipPath>
          <radialGradient id="globeShadow" cx="30%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.35" />
            <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="100%" stopColor="#0F172A" stopOpacity="0.28" />
          </radialGradient>
        </defs>

        {/* Orbit ring */}
        <ellipse
          cx="130"
          cy="130"
          rx="122"
          ry="44"
          transform="rotate(-18 130 130)"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeDasharray="7 7"
          opacity="0.7"
        />

        {/* Globe sphere */}
        <circle cx="130" cy="130" r="95" fill="url(#oceanGrad)" stroke="#FFFFFF" strokeWidth="4" />

        {/* Scrolling colorful continents inside clip */}
        <g clipPath="url(#globeClip)">
          <g className={reduceMotion ? '' : 'animate-globe-spin'}>
            {/* Continents copy 1 */}
            <g>
              {/* Americas */}
              <path d="M40 65 Q65 55 75 78 Q82 95 62 108 Q50 118 46 100 Z" fill="#65D69A" />
              <path d="M62 120 Q82 126 78 154 Q70 178 58 170 Q54 146 62 120 Z" fill="#4ADE80" />
              {/* Europe & Africa */}
              <path d="M115 62 Q140 58 148 76 Q135 90 116 84 Z" fill="#FFD65A" />
              <path d="M112 96 Q146 92 154 118 Q144 156 124 164 Q108 142 112 96 Z" fill="#FF9D50" />
              {/* Asia & Australia */}
              <path d="M155 56 Q204 52 216 86 Q198 112 164 104 Q148 86 155 56 Z" fill="#65D69A" />
              <path d="M188 132 Q212 128 214 148 Q200 162 184 152 Z" fill="#FFD65A" />
              {/* Archipelago */}
              <circle cx="182" cy="116" r="5" fill="#FF9D50" />
              <circle cx="194" cy="119" r="4" fill="#FF9D50" />
            </g>
            {/* Continents copy 2 for seamless loop */}
            <g transform="translate(200, 0)">
              <path d="M40 65 Q65 55 75 78 Q82 95 62 108 Q50 118 46 100 Z" fill="#65D69A" />
              <path d="M62 120 Q82 126 78 154 Q70 178 58 170 Q54 146 62 120 Z" fill="#4ADE80" />
              <path d="M115 62 Q140 58 148 76 Q135 90 116 84 Z" fill="#FFD65A" />
              <path d="M112 96 Q146 92 154 118 Q144 156 124 164 Q108 142 112 96 Z" fill="#FF9D50" />
              <path d="M155 56 Q204 52 216 86 Q198 112 164 104 Q148 86 155 56 Z" fill="#65D69A" />
              <path d="M188 132 Q212 128 214 148 Q200 162 184 152 Z" fill="#FFD65A" />
            </g>
          </g>

          {/* Polar ice caps */}
          <ellipse cx="130" cy="40" rx="52" ry="12" fill="#FFFFFF" opacity="0.88" />
          <ellipse cx="130" cy="220" rx="48" ry="12" fill="#FFFFFF" opacity="0.85" />

          {/* 3D shading overlay */}
          <circle cx="130" cy="130" r="95" fill="url(#globeShadow)" />
        </g>

        {/* Drifting cute clouds */}
        <g className={reduceMotion ? '' : 'animate-cloud-drift'}>
          <g transform="translate(26, 86)">
            <circle cx="12" cy="12" r="10" fill="#FFFFFF" />
            <circle cx="24" cy="9" r="12" fill="#FFFFFF" />
            <circle cx="36" cy="13" r="9" fill="#FFFFFF" />
            <rect x="10" y="13" width="28" height="10" rx="5" fill="#FFFFFF" />
          </g>
          <g transform="translate(182, 166)">
            <circle cx="10" cy="10" r="8" fill="#FFFFFF" />
            <circle cx="20" cy="8" r="10" fill="#FFFFFF" />
            <circle cx="30" cy="11" r="7" fill="#FFFFFF" />
            <rect x="8" y="10" width="24" height="8" rx="4" fill="#FFFFFF" />
          </g>
        </g>

        {/* Flying cartoon airplane */}
        {showPlane && (
          <g className={reduceMotion ? '' : 'animate-plane-orbit'}>
            <g transform="translate(188, 52) rotate(-14)">
              <path
                d="M-16,0 L8,-6 L22,0 L8,6 Z"
                fill="#FF9D50"
                stroke="#FFFFFF"
                strokeWidth="2"
              />
              <path d="M-2,-4 L-10,-15 L-2,-15 L6,-4 Z" fill="#FFD65A" stroke="#FFFFFF" strokeWidth="1.5" />
              <path d="M-2,4 L-10,15 L-2,15 L6,4 Z" fill="#FFD65A" stroke="#FFFFFF" strokeWidth="1.5" />
              <circle cx="12" cy="0" r="2.5" fill="#FFFFFF" />
            </g>
          </g>
        )}
      </svg>
    </div>
  );
};
