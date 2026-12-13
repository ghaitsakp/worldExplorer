import React from 'react';

interface LandmarkIllustrationProps {
  visualType: string;
  className?: string;
}

export const LandmarkIllustration: React.FC<LandmarkIllustrationProps> = ({
  visualType,
  className = 'w-full h-36',
}) => {
  const renderArt = () => {
    switch (visualType) {
      case 'borobudur':
      case 'temple':
        return (
          <g>
            <rect width="200" height="120" fill="#E0F2FE" />
            <circle cx="165" cy="28" r="16" fill="#FFD65A" />
            <path d="M0 102 Q100 88 200 102 L200 120 L0 120 Z" fill="#65D69A" />
            {/* Tiered stupa temple */}
            <rect x="40" y="86" width="120" height="16" rx="3" fill="#64748B" />
            <rect x="54" y="70" width="92" height="16" rx="3" fill="#78716C" />
            <rect x="68" y="54" width="64" height="16" rx="3" fill="#94A3B8" />
            {/* Stupas */}
            <path d="M90 54 C90 36 110 36 110 54 Z" fill="#475569" />
            <rect x="98" y="28" width="4" height="12" fill="#475569" />
            <path d="M58 70 C58 59 70 59 70 70 Z" fill="#475569" />
            <path d="M130 70 C130 59 142 59 142 70 Z" fill="#475569" />
          </g>
        );
      case 'monas':
        return (
          <g>
            <rect width="200" height="120" fill="#E0F2FE" />
            <rect x="0" y="98" width="200" height="22" fill="#65D69A" />
            <polygon points="75,98 85,84 115,84 125,98" fill="#E2E8F0" stroke="#94A3B8" />
            <polygon points="94,84 97,30 103,30 106,84" fill="#F8FAFC" stroke="#CBD5E1" />
            <rect x="92" y="26" width="16" height="5" rx="2" fill="#CBD5E1" />
            <path d="M100 10 C106 18 106 24 100 26 C94 24 94 18 100 10 Z" fill="#FFD65A" />
          </g>
        );
      case 'fuji':
        return (
          <g>
            <rect width="200" height="120" fill="#FCE7F3" />
            <circle cx="156" cy="30" r="14" fill="#FF9D50" />
            <polygon points="24,104 86,36 114,36 176,104" fill="#4F46E5" />
            <polygon points="73,50 86,36 114,36 127,50 116,56 106,48 96,55 86,47" fill="#FFFFFF" />
            <rect x="0" y="102" width="200" height="18" fill="#65D69A" />
            {/* Sakura petals */}
            <circle cx="38" cy="40" r="4" fill="#F472B6" />
            <circle cx="52" cy="26" r="3" fill="#F472B6" />
            <circle cx="138" cy="52" r="4" fill="#F472B6" />
          </g>
        );
      case 'pagoda':
      case 'palace':
        return (
          <g>
            <rect width="200" height="120" fill="#FEF3C7" />
            <rect x="0" y="96" width="200" height="24" fill="#38BDF8" opacity="0.5" />
            <rect x="65" y="76" width="70" height="22" fill="#F59E0B" />
            <polygon points="55,76 100,60 145,76" fill="#B45309" />
            <rect x="74" y="48" width="52" height="16" fill="#FBBF24" />
            <polygon points="65,48 100,32 135,48" fill="#92400E" />
            <rect x="98" y="20" width="4" height="12" fill="#D97706" />
          </g>
        );
      case 'pyramid':
      case 'sphinx':
        return (
          <g>
            <rect width="200" height="120" fill="#FEF3C7" />
            <circle cx="160" cy="28" r="15" fill="#FF9D50" />
            <rect x="0" y="92" width="200" height="28" fill="#FCD34D" />
            <polygon points="28,95 76,34 124,95" fill="#F59E0B" />
            <polygon points="76,34 124,95 96,95" fill="#D97706" />
            <polygon points="104,95 142,48 180,95" fill="#FBBF24" />
            <polygon points="142,48 180,95 158,95" fill="#D97706" />
          </g>
        );
      case 'greatwall':
      case 'fort':
        return (
          <g>
            <rect width="200" height="120" fill="#E0F2FE" />
            <path d="M0 78 Q55 54 110 74 T200 66 L200 120 L0 120 Z" fill="#65D69A" />
            <path d="M10 92 Q70 58 185 72" fill="none" stroke="#94A3B8" strokeWidth="14" strokeLinecap="round" />
            <rect x="75" y="44" width="26" height="28" rx="2" fill="#64748B" />
            <rect x="72" y="38" width="32" height="7" fill="#475569" />
            <rect x="135" y="48" width="22" height="24" rx="2" fill="#64748B" />
          </g>
        );
      case 'tajmahal':
        return (
          <g>
            <rect width="200" height="120" fill="#E0E7FF" />
            <rect x="0" y="96" width="200" height="24" fill="#38BDF8" opacity="0.45" />
            {/* Minarets */}
            <rect x="34" y="48" width="8" height="48" fill="#FFFFFF" />
            <rect x="158" y="48" width="8" height="48" fill="#FFFFFF" />
            {/* Main body */}
            <rect x="58" y="56" width="84" height="40" rx="3" fill="#FFFFFF" stroke="#E2E8F0" />
            <path d="M74 56 C74 28 126 28 126 56 Z" fill="#F8FAFC" stroke="#CBD5E1" />
            <rect x="99" y="18" width="2" height="12" fill="#F59E0B" />
            <path d="M88 96 L88 70 Q100 58 112 70 L112 96 Z" fill="#94A3B8" />
          </g>
        );
      case 'bigben':
      case 'tower':
        return (
          <g>
            <rect width="200" height="120" fill="#DBEAFE" />
            <rect x="0" y="98" width="200" height="22" fill="#65D69A" />
            <rect x="84" y="40" width="32" height="60" fill="#D97706" />
            <rect x="80" y="34" width="40" height="22" fill="#F59E0B" />
            <circle cx="100" cy="45" r="8" fill="#FFFFFF" stroke="#78350F" strokeWidth="2" />
            <line x1="100" y1="45" x2="100" y2="40" stroke="#1E293B" strokeWidth="1.5" />
            <line x1="100" y1="45" x2="104" y2="45" stroke="#1E293B" strokeWidth="1.5" />
            <polygon points="82,34 100,10 118,34" fill="#334155" />
          </g>
        );
      case 'stonehenge':
        return (
          <g>
            <rect width="200" height="120" fill="#BAE6FD" />
            <rect x="0" y="92" width="200" height="28" fill="#4ADE80" />
            <rect x="44" y="54" width="16" height="42" rx="2" fill="#64748B" />
            <rect x="76" y="52" width="16" height="44" rx="2" fill="#475569" />
            <rect x="40" y="45" width="56" height="10" rx="2" fill="#94A3B8" />
            <rect x="112" y="56" width="16" height="40" rx="2" fill="#64748B" />
            <rect x="142" y="58" width="16" height="38" rx="2" fill="#475569" />
            <rect x="108" y="48" width="52" height="10" rx="2" fill="#94A3B8" />
          </g>
        );
      case 'eiffel':
        return (
          <g>
            <rect width="200" height="120" fill="#E0F2FE" />
            <rect x="0" y="98" width="200" height="22" fill="#65D69A" />
            <path d="M72 98 Q92 60 96 14 L104 14 Q108 60 128 98 L114 98 Q100 72 86 98 Z" fill="#64748B" />
            <rect x="83" y="66" width="34" height="5" fill="#475569" />
            <rect x="90" y="44" width="20" height="4" fill="#475569" />
            <rect x="99" y="6" width="2" height="10" fill="#475569" />
          </g>
        );
      case 'louvre':
        return (
          <g>
            <rect width="200" height="120" fill="#E0E7FF" />
            <rect x="0" y="95" width="200" height="25" fill="#CBD5E1" />
            <polygon points="54,95 100,34 146,95" fill="#55B9F5" opacity="0.85" stroke="#FFFFFF" strokeWidth="2" />
            <line x1="100" y1="34" x2="100" y2="95" stroke="#FFFFFF" strokeWidth="1.5" />
            <line x1="77" y1="65" x2="123" y2="65" stroke="#FFFFFF" strokeWidth="1.5" />
          </g>
        );
      case 'colosseum':
        return (
          <g>
            <rect width="200" height="120" fill="#FEF3C7" />
            <rect x="0" y="95" width="200" height="25" fill="#65D69A" />
            <path d="M40 95 L40 48 Q100 38 160 56 L160 95 Z" fill="#FDBA74" stroke="#EA580C" strokeWidth="1.5" />
            {[52, 74, 96, 118, 140].map((x) => (
              <rect key={x} x={x} y="62" width="10" height="16" rx="5" fill="#7C2D12" opacity="0.7" />
            ))}
            {[52, 74, 96, 118, 140].map((x) => (
              <rect key={`b-${x}`} x={x} y="82" width="10" height="13" rx="4" fill="#7C2D12" opacity="0.7" />
            ))}
          </g>
        );
      case 'pisa':
        return (
          <g>
            <rect width="200" height="120" fill="#DBEAFE" />
            <rect x="0" y="96" width="200" height="24" fill="#65D69A" />
            <g transform="rotate(8 100 96)">
              <rect x="82" y="24" width="34" height="74" rx="4" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
              {[34, 48, 62, 76].map((y) => (
                <line key={y} x1="82" y1={y} x2="116" y2={y} stroke="#94A3B8" strokeWidth="2" />
              ))}
            </g>
          </g>
        );
      case 'parthenon':
      case 'columns':
        return (
          <g>
            <rect width="200" height="120" fill="#E0F2FE" />
            <rect x="0" y="96" width="200" height="24" fill="#CBD5E1" />
            <rect x="44" y="88" width="112" height="10" fill="#94A3B8" />
            {[54, 72, 90, 108, 126, 140].map((x) => (
              <rect key={x} x={x} y="46" width="8" height="42" fill="#F8FAFC" stroke="#CBD5E1" />
            ))}
            <polygon points="40,46 100,24 160,46" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2" />
          </g>
        );
      case 'liberty':
        return (
          <g>
            <rect width="200" height="120" fill="#BAE6FD" />
            <rect x="0" y="96" width="200" height="24" fill="#38BDF8" />
            <rect x="78" y="76" width="44" height="22" fill="#94A3B8" />
            <path d="M88 76 L92 42 L108 42 L112 76 Z" fill="#34D399" />
            <circle cx="100" cy="36" r="8" fill="#34D399" />
            <polygon points="91,31 100,20 109,31" fill="#10B981" />
            <rect x="112" y="24" width="5" height="24" rx="2" fill="#34D399" />
            <circle cx="114.5" cy="20" r="5" fill="#FFD65A" />
          </g>
        );
      case 'santorini':
        return (
          <g>
            <rect width="200" height="120" fill="#BAE6FD" />
            <rect x="0" y="92" width="200" height="28" fill="#0284C7" />
            <rect x="35" y="64" width="34" height="32" rx="3" fill="#FFFFFF" stroke="#E2E8F0" />
            <rect x="66" y="48" width="46" height="48" rx="3" fill="#FFFFFF" stroke="#E2E8F0" />
            <path d="M70 48 C70 28 108 28 108 48 Z" fill="#2563EB" />
            <rect x="112" y="58" width="44" height="38" rx="3" fill="#FFFFFF" stroke="#E2E8F0" />
            <path d="M118 58 C118 42 150 42 150 58 Z" fill="#38BDF8" />
            <circle cx="166" cy="24" r="12" fill="#FFD65A" />
          </g>
        );
      case 'arch':
        return (
          <g>
            <rect width="200" height="120" fill="#E0F2FE" />
            <rect x="0" y="96" width="200" height="24" fill="#65D69A" />
            <rect x="46" y="34" width="108" height="64" rx="4" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2" />
            <rect x="42" y="26" width="116" height="12" rx="3" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="1.5" />
            <path d="M84 98 L84 62 Q100 46 116 62 L116 98 Z" fill="#38BDF8" stroke="#64748B" strokeWidth="2" />
            <rect x="58" y="68" width="14" height="30" rx="7" fill="#64748B" opacity="0.55" />
            <rect x="128" y="68" width="14" height="30" rx="7" fill="#64748B" opacity="0.55" />
          </g>
        );
      case 'venice':
        return (
          <g>
            <rect width="200" height="120" fill="#E0F2FE" />
            <rect x="20" y="34" width="46" height="58" rx="3" fill="#FDE68A" stroke="#F59E0B" />
            <rect x="68" y="26" width="52" height="66" rx="3" fill="#FCA5A5" stroke="#EF4444" />
            <rect x="122" y="38" width="56" height="54" rx="3" fill="#A7F3D0" stroke="#10B981" />
            <rect x="0" y="90" width="200" height="30" fill="#0EA5E9" />
            <path d="M62 104 Q100 114 138 104 L128 98 L72 98 Z" fill="#1E293B" />
            <circle cx="100" cy="96" r="3.5" fill="#FFD65A" />
          </g>
        );
      case 'canyon':
        return (
          <g>
            <rect width="200" height="120" fill="#FEF3C7" />
            <circle cx="160" cy="26" r="14" fill="#FF9D50" />
            <polygon points="0,104 38,44 74,78 106,36 144,74 176,48 200,72 200,120 0,120" fill="#EA580C" />
            <polygon points="0,112 50,64 96,92 146,58 200,90 200,120 0,120" fill="#F97316" />
            <path d="M0 106 Q75 94 140 108 T200 102 L200 120 L0 120 Z" fill="#38BDF8" />
          </g>
        );
      default:
        return (
          <g>
            <rect width="200" height="120" fill="#E0F2FE" />
            <path d="M0 95 Q55 75 110 92 T200 84 L200 120 L0 120 Z" fill="#FF9D50" />
            <rect x="44" y="54" width="112" height="12" rx="4" fill="#EF4444" />
            <rect x="64" y="34" width="8" height="58" fill="#DC2626" />
            <rect x="128" y="34" width="8" height="58" fill="#DC2626" />
          </g>
        );
    }
  };

  return (
    <svg viewBox="0 0 200 120" className={`rounded-2xl overflow-hidden block ${className}`}>
      {renderArt()}
    </svg>
  );
};
