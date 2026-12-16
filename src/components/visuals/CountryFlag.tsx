import React from 'react';

interface CountryFlagProps {
  countryId: string;
  className?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
}

const SIZE_CLASSES = {
  xs: 'w-7 h-5',
  sm: 'w-11 h-8',
  md: 'w-16 h-11',
  lg: 'w-28 h-20',
};

const Star5: React.FC<{ cx: number; cy: number; r: number; fill: string }> = ({
  cx,
  cy,
  r,
  fill,
}) => {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.42;
    const angle = (Math.PI / 5) * i - Math.PI / 2;
    pts.push(`${(cx + rad * Math.cos(angle)).toFixed(2)},${(cy + rad * Math.sin(angle)).toFixed(2)}`);
  }
  return <polygon points={pts.join(' ')} fill={fill} />;
};

export const CountryFlag: React.FC<CountryFlagProps> = ({
  countryId,
  className = '',
  size = 'md',
}) => {
  const renderFlagContent = () => {
    switch (countryId) {
      case 'indonesia':
        return (
          <>
            <rect width="90" height="30" y="0" fill="#E11D48" />
            <rect width="90" height="30" y="30" fill="#FFFFFF" />
          </>
        );
      case 'japan':
        return (
          <>
            <rect width="90" height="60" fill="#FFFFFF" />
            <circle cx="45" cy="30" r="16" fill="#DC2626" />
          </>
        );
      case 'egypt':
        return (
          <>
            <rect width="90" height="20" y="0" fill="#DC2626" />
            <rect width="90" height="20" y="20" fill="#FFFFFF" />
            <rect width="90" height="20" y="40" fill="#1E293B" />
            <polygon points="45,22 49,28 47,36 45,38 43,36 41,28" fill="#D97706" />
            <path d="M39 27 L45 25 L51 27 L49 32 L45 30 L41 32 Z" fill="#F59E0B" />
          </>
        );
      case 'china':
        return (
          <>
            <rect width="90" height="60" fill="#DC2626" />
            <Star5 cx={18} cy={18} r={8.5} fill="#FFD65A" />
            <circle cx="33" cy="10" r="2.2" fill="#FFD65A" />
            <circle cx="37" cy="16" r="2.2" fill="#FFD65A" />
            <circle cx="37" cy="23" r="2.2" fill="#FFD65A" />
            <circle cx="33" cy="29" r="2.2" fill="#FFD65A" />
          </>
        );
      case 'india':
        return (
          <>
            <rect width="90" height="20" y="0" fill="#FF9933" />
            <rect width="90" height="20" y="20" fill="#FFFFFF" />
            <rect width="90" height="20" y="40" fill="#138808" />
            <circle cx="45" cy="30" r="7.5" fill="none" stroke="#1D4ED8" strokeWidth="1.8" />
            <circle cx="45" cy="30" r="2" fill="#1D4ED8" />
          </>
        );
      case 'uk':
        return (
          <>
            <rect width="90" height="60" fill="#1E3A8A" />
            <path d="M0,0 L90,60 M90,0 L0,60" stroke="#FFFFFF" strokeWidth="11" />
            <path d="M0,0 L90,60 M90,0 L0,60" stroke="#DC2626" strokeWidth="5.5" />
            <rect x="37" y="0" width="16" height="60" fill="#FFFFFF" />
            <rect x="0" y="22" width="90" height="16" fill="#FFFFFF" />
            <rect x="40" y="0" width="10" height="60" fill="#DC2626" />
            <rect x="0" y="25" width="90" height="10" fill="#DC2626" />
          </>
        );
      case 'france':
        return (
          <>
            <rect width="30" height="60" x="0" fill="#1D4ED8" />
            <rect width="30" height="60" x="30" fill="#FFFFFF" />
            <rect width="30" height="60" x="60" fill="#DC2626" />
          </>
        );
      case 'italy':
        return (
          <>
            <rect width="30" height="60" x="0" fill="#16A34A" />
            <rect width="30" height="60" x="30" fill="#FFFFFF" />
            <rect width="30" height="60" x="60" fill="#DC2626" />
          </>
        );
      case 'greece':
        return (
          <>
            <rect width="90" height="60" fill="#2563EB" />
            {[1, 3, 5, 7].map((i) => (
              <rect key={i} x="0" y={i * 6.66} width="90" height="6.66" fill="#FFFFFF" />
            ))}
            <rect width="36" height="33.3" fill="#2563EB" />
            <rect x="14.5" y="0" width="7" height="33.3" fill="#FFFFFF" />
            <rect x="0" y="13.3" width="36" height="7" fill="#FFFFFF" />
          </>
        );
      case 'usa':
        return (
          <>
            <rect width="90" height="60" fill="#DC2626" />
            {[1, 3, 5, 7, 9, 11].map((i) => (
              <rect key={i} x="0" y={i * 4.61} width="90" height="4.61" fill="#FFFFFF" />
            ))}
            <rect width="40" height="32.3" fill="#1E3A8A" />
            {[6, 14, 22, 30].map((cx) =>
              [6, 13, 20, 27].map((cy) => (
                <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="1.4" fill="#FFFFFF" />
              ))
            )}
          </>
        );

      // ================= ASIA BARU =================
      case 'south_korea':
        return (
          <>
            <rect width="90" height="60" fill="#FFFFFF" />
            <circle cx="45" cy="30" r="13" fill="#CD2E3A" />
            <path d="M32,30 A13,13 0 0,0 58,30 A6.5,6.5 0 0,0 45,30 A6.5,6.5 0 0,1 32,30 Z" fill="#0047A0" />
            <g stroke="#111827" strokeWidth="2.2">
              <line x1="16" y1="13" x2="26" y2="21" />
              <line x1="19" y1="10" x2="29" y2="18" />
              <line x1="64" y1="21" x2="74" y2="13" />
              <line x1="61" y1="18" x2="71" y2="10" />
              <line x1="16" y1="47" x2="26" y2="39" />
              <line x1="19" y1="50" x2="29" y2="42" />
              <line x1="64" y1="39" x2="74" y2="47" />
              <line x1="61" y1="42" x2="71" y2="50" />
            </g>
          </>
        );
      case 'thailand':
        return (
          <>
            <rect width="90" height="10" y="0" fill="#A51931" />
            <rect width="90" height="10" y="10" fill="#FFFFFF" />
            <rect width="90" height="20" y="20" fill="#2D2A4A" />
            <rect width="90" height="10" y="40" fill="#FFFFFF" />
            <rect width="90" height="10" y="50" fill="#A51931" />
          </>
        );
      case 'vietnam':
        return (
          <>
            <rect width="90" height="60" fill="#DA251D" />
            <Star5 cx={45} cy={30} r={14} fill="#FFFF00" />
          </>
        );
      case 'malaysia':
        return (
          <>
            <rect width="90" height="60" fill="#CC0001" />
            {[1, 3, 5, 7, 9, 11, 13].map((i) => (
              <rect key={i} x="0" y={i * 4.28} width="90" height="4.28" fill="#FFFFFF" />
            ))}
            <rect width="45" height="34.2" fill="#010066" />
            <circle cx="20" cy="17" r="9" fill="#FFCC00" />
            <circle cx="23" cy="17" r="7.5" fill="#010066" />
            <Star5 cx={31} cy={17} r={6} fill="#FFCC00" />
          </>
        );
      case 'singapore':
        return (
          <>
            <rect width="90" height="30" y="0" fill="#EF3340" />
            <rect width="90" height="30" y="30" fill="#FFFFFF" />
            <circle cx="20" cy="15" r="8.5" fill="#FFFFFF" />
            <circle cx="23" cy="15" r="7" fill="#EF3340" />
            <Star5 cx={28} cy={10} r={2} fill="#FFFFFF" />
            <Star5 cx={33} cy={14} r={2} fill="#FFFFFF" />
            <Star5 cx={31} cy={20} r={2} fill="#FFFFFF" />
            <Star5 cx={25} cy={20} r={2} fill="#FFFFFF" />
            <Star5 cx={23} cy={14} r={2} fill="#FFFFFF" />
          </>
        );
      case 'philippines':
        return (
          <>
            <rect width="90" height="30" y="0" fill="#0038A8" />
            <rect width="90" height="30" y="30" fill="#CE1126" />
            <polygon points="0,0 44,30 0,60" fill="#FFFFFF" />
            <circle cx="16" cy="30" r="6" fill="#FCD116" />
            <Star5 cx={5} cy={9} r={2.3} fill="#FCD116" />
            <Star5 cx={5} cy={51} r={2.3} fill="#FCD116" />
            <Star5 cx={34} cy={30} r={2.3} fill="#FCD116" />
          </>
        );
      case 'saudi_arabia':
        return (
          <>
            <rect width="90" height="60" fill="#006C35" />
            <path d="M22,23 Q34,19 45,23 T68,23" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
            <path d="M26,29 L64,29" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
            <rect x="24" y="37" width="42" height="3" rx="1.5" fill="#FFFFFF" />
            <rect x="58" y="34" width="3" height="8" rx="1" fill="#FFFFFF" />
          </>
        );
      case 'turkey':
        return (
          <>
            <rect width="90" height="60" fill="#E30A17" />
            <circle cx="36" cy="30" r="14" fill="#FFFFFF" />
            <circle cx="40" cy="30" r="11" fill="#E30A17" />
            <Star5 cx={54} cy={30} r={6.5} fill="#FFFFFF" />
          </>
        );
      case 'uae':
        return (
          <>
            <rect width="90" height="20" y="0" fill="#00732F" />
            <rect width="90" height="20" y="20" fill="#FFFFFF" />
            <rect width="90" height="20" y="40" fill="#000000" />
            <rect width="23" height="60" x="0" fill="#FF0000" />
          </>
        );
      case 'pakistan':
        return (
          <>
            <rect width="90" height="60" fill="#01411C" />
            <rect width="24" height="60" x="0" fill="#FFFFFF" />
            <circle cx="57" cy="30" r="14" fill="#FFFFFF" />
            <circle cx="61" cy="27" r="11.5" fill="#01411C" />
            <Star5 cx={65} cy={23} r={4.5} fill="#FFFFFF" />
          </>
        );
      case 'nepal':
        return (
          <>
            <rect width="90" height="60" fill="#F1F5F9" />
            <polygon points="16,4 68,30 34,30 74,56 16,56" fill="#003893" />
            <polygon points="20,9 58,27 28,27 64,52 20,52" fill="#DC143C" />
            <circle cx="31" cy="22" r="4" fill="#FFFFFF" />
            <circle cx="33" cy="42" r="5.5" fill="#FFFFFF" />
          </>
        );

      // ================= EROPA BARU =================
      case 'spain':
        return (
          <>
            <rect width="90" height="15" y="0" fill="#AA151B" />
            <rect width="90" height="30" y="15" fill="#F1BF00" />
            <rect width="90" height="15" y="45" fill="#AA151B" />
            <rect x="24" y="23" width="12" height="14" rx="3" fill="#AA151B" stroke="#D97706" strokeWidth="1.5" />
            <rect x="25" y="19" width="10" height="4" rx="1.5" fill="#D97706" />
          </>
        );
      case 'russia':
        return (
          <>
            <rect width="90" height="20" y="0" fill="#FFFFFF" />
            <rect width="90" height="20" y="20" fill="#0039A6" />
            <rect width="90" height="20" y="40" fill="#D52B1E" />
          </>
        );
      case 'germany':
        return (
          <>
            <rect width="90" height="20" y="0" fill="#111827" />
            <rect width="90" height="20" y="20" fill="#DD0000" />
            <rect width="90" height="20" y="40" fill="#FFCE00" />
          </>
        );
      case 'netherlands':
        return (
          <>
            <rect width="90" height="20" y="0" fill="#AE1C28" />
            <rect width="90" height="20" y="20" fill="#FFFFFF" />
            <rect width="90" height="20" y="40" fill="#21468B" />
          </>
        );
      case 'portugal':
        return (
          <>
            <rect width="36" height="60" x="0" fill="#006600" />
            <rect width="54" height="60" x="36" fill="#FF0000" />
            <circle cx="36" cy="30" r="10" fill="#FFFF00" />
            <rect x="32" y="25" width="8" height="10" rx="2" fill="#FFFFFF" stroke="#003399" strokeWidth="1.5" />
          </>
        );
      case 'switzerland':
        return (
          <>
            <rect width="90" height="60" fill="#D52B1E" />
            <rect x="39" y="14" width="12" height="32" fill="#FFFFFF" />
            <rect x="29" y="24" width="32" height="12" fill="#FFFFFF" />
          </>
        );
      case 'sweden':
        return (
          <>
            <rect width="90" height="60" fill="#006AA7" />
            <rect x="26" y="0" width="12" height="60" fill="#FECC00" />
            <rect x="0" y="24" width="90" height="12" fill="#FECC00" />
          </>
        );
      case 'norway':
        return (
          <>
            <rect width="90" height="60" fill="#BA0C2F" />
            <rect x="24" y="0" width="14" height="60" fill="#FFFFFF" />
            <rect x="0" y="23" width="90" height="14" fill="#FFFFFF" />
            <rect x="27" y="0" width="8" height="60" fill="#00205B" />
            <rect x="0" y="26" width="90" height="8" fill="#00205B" />
          </>
        );
      case 'poland':
        return (
          <>
            <rect width="90" height="30" y="0" fill="#FFFFFF" />
            <rect width="90" height="30" y="30" fill="#DC143C" />
          </>
        );
      case 'ireland':
        return (
          <>
            <rect width="30" height="60" x="0" fill="#169B62" />
            <rect width="30" height="60" x="30" fill="#FFFFFF" />
            <rect width="30" height="60" x="60" fill="#FF883E" />
          </>
        );

      // ================= AFRIKA BARU =================
      case 'morocco':
        return (
          <>
            <rect width="90" height="60" fill="#C1272D" />
            <polygon
              points="45,17 48.5,27 59,27 50.5,33 53.5,43 45,37 36.5,43 39.5,33 31,27 41.5,27"
              fill="none"
              stroke="#006233"
              strokeWidth="2.6"
            />
          </>
        );
      case 'kenya':
        return (
          <>
            <rect width="90" height="18" y="0" fill="#111827" />
            <rect width="90" height="3" y="18" fill="#FFFFFF" />
            <rect width="90" height="18" y="21" fill="#BB0000" />
            <rect width="90" height="3" y="39" fill="#FFFFFF" />
            <rect width="90" height="18" y="42" fill="#006600" />
            <line x1="33" y1="12" x2="57" y2="48" stroke="#FFFFFF" strokeWidth="2.2" />
            <line x1="57" y1="12" x2="33" y2="48" stroke="#FFFFFF" strokeWidth="2.2" />
            <ellipse cx="45" cy="30" rx="8" ry="14" fill="#BB0000" stroke="#FFFFFF" strokeWidth="1.5" />
            <ellipse cx="45" cy="30" rx="3" ry="6" fill="#111827" />
          </>
        );
      case 'south_africa':
        return (
          <>
            <rect width="90" height="22" y="0" fill="#E03C31" />
            <rect width="90" height="16" y="22" fill="#FFFFFF" />
            <rect width="90" height="22" y="38" fill="#001489" />
            <polygon points="0,0 44,30 0,60" fill="#FFFFFF" />
            <polygon points="0,4 38,30 0,56" fill="#007749" />
            <rect x="35" y="24" width="55" height="12" fill="#007749" />
            <polygon points="0,10 28,30 0,50" fill="#FFB81C" />
            <polygon points="0,15 21,30 0,45" fill="#111827" />
          </>
        );
      case 'nigeria':
        return (
          <>
            <rect width="30" height="60" x="0" fill="#008751" />
            <rect width="30" height="60" x="30" fill="#FFFFFF" />
            <rect width="30" height="60" x="60" fill="#008751" />
          </>
        );
      case 'ethiopia':
        return (
          <>
            <rect width="90" height="20" y="0" fill="#078930" />
            <rect width="90" height="20" y="20" fill="#FCDD09" />
            <rect width="90" height="20" y="40" fill="#DA121A" />
            <circle cx="45" cy="30" r="11" fill="#0F47AF" />
            <Star5 cx={45} cy={30} r={7} fill="#FCDD09" />
          </>
        );
      case 'tanzania':
        return (
          <>
            <polygon points="0,0 90,0 0,60" fill="#1EB53A" />
            <polygon points="90,0 90,60 0,60" fill="#00A3DD" />
            <line x1="-5" y1="63" x2="95" y2="-3" stroke="#FCD116" strokeWidth="18" />
            <line x1="-5" y1="63" x2="95" y2="-3" stroke="#111827" strokeWidth="11" />
          </>
        );
      case 'ghana':
        return (
          <>
            <rect width="90" height="20" y="0" fill="#CE1126" />
            <rect width="90" height="20" y="20" fill="#FCD116" />
            <rect width="90" height="20" y="40" fill="#006B3F" />
            <Star5 cx={45} cy={30} r={8.5} fill="#111827" />
          </>
        );

      // ================= AMERIKA UTARA & SELATAN + OSEANIA =================
      case 'canada':
        return (
          <>
            <rect width="23" height="60" x="0" fill="#D80621" />
            <rect width="44" height="60" x="23" fill="#FFFFFF" />
            <rect width="23" height="60" x="67" fill="#D80621" />
            <path
              d="M45,12 L48,21 L55,19 L52,27 L58,28 L52,34 L54,39 L47,38 L47,48 L43,48 L43,38 L36,39 L38,34 L32,28 L38,27 L35,19 L42,21 Z"
              fill="#D80621"
            />
          </>
        );
      case 'mexico':
        return (
          <>
            <rect width="30" height="60" x="0" fill="#006847" />
            <rect width="30" height="60" x="30" fill="#FFFFFF" />
            <rect width="30" height="60" x="60" fill="#CE1126" />
            <circle cx="45" cy="30" r="7" fill="#92400E" />
            <path d="M40,34 Q45,39 50,34" fill="none" stroke="#006847" strokeWidth="2.5" />
          </>
        );
      case 'cuba':
        return (
          <>
            <rect width="90" height="12" y="0" fill="#002A8F" />
            <rect width="90" height="12" y="12" fill="#FFFFFF" />
            <rect width="90" height="12" y="24" fill="#002A8F" />
            <rect width="90" height="12" y="36" fill="#FFFFFF" />
            <rect width="90" height="12" y="48" fill="#002A8F" />
            <polygon points="0,0 45,30 0,60" fill="#CF142B" />
            <Star5 cx={15} cy={30} r={7.5} fill="#FFFFFF" />
          </>
        );
      case 'costa_rica':
        return (
          <>
            <rect width="90" height="10" y="0" fill="#002B7F" />
            <rect width="90" height="10" y="10" fill="#FFFFFF" />
            <rect width="90" height="20" y="20" fill="#CE1126" />
            <rect width="90" height="10" y="40" fill="#FFFFFF" />
            <rect width="90" height="10" y="50" fill="#002B7F" />
          </>
        );
      case 'brazil':
        return (
          <>
            <rect width="90" height="60" fill="#009C3B" />
            <polygon points="45,8 80,30 45,52 10,30" fill="#FFDF00" />
            <circle cx="45" cy="30" r="12" fill="#002776" />
            <path d="M33.5,27 Q45,23 56.5,31" fill="none" stroke="#FFFFFF" strokeWidth="2.2" />
          </>
        );
      case 'argentina':
        return (
          <>
            <rect width="90" height="20" y="0" fill="#74ACDF" />
            <rect width="90" height="20" y="20" fill="#FFFFFF" />
            <rect width="90" height="20" y="40" fill="#74ACDF" />
            <circle cx="45" cy="30" r="7" fill="#F6B40E" stroke="#B45309" strokeWidth="1" />
          </>
        );
      case 'peru':
        return (
          <>
            <rect width="30" height="60" x="0" fill="#D91023" />
            <rect width="30" height="60" x="30" fill="#FFFFFF" />
            <rect width="30" height="60" x="60" fill="#D91023" />
          </>
        );
      case 'chile':
        return (
          <>
            <rect width="90" height="30" y="0" fill="#FFFFFF" />
            <rect width="90" height="30" y="30" fill="#D52B1E" />
            <rect width="32" height="30" x="0" fill="#0039A6" />
            <Star5 cx={16} cy={15} r={7.5} fill="#FFFFFF" />
          </>
        );
      case 'colombia':
        return (
          <>
            <rect width="90" height="30" y="0" fill="#FCD116" />
            <rect width="90" height="15" y="30" fill="#003893" />
            <rect width="90" height="15" y="45" fill="#CE1126" />
          </>
        );
      case 'australia':
        return (
          <>
            <rect width="90" height="60" fill="#00008B" />
            <rect width="42" height="28" fill="#012169" />
            <path d="M0,0 L42,28 M42,0 L0,28" stroke="#FFFFFF" strokeWidth="5" />
            <path d="M0,0 L42,28 M42,0 L0,28" stroke="#DC2626" strokeWidth="2.5" />
            <rect x="17" y="0" width="8" height="28" fill="#FFFFFF" />
            <rect x="0" y="10" width="42" height="8" fill="#FFFFFF" />
            <rect x="18.5" y="0" width="5" height="28" fill="#DC2626" />
            <rect x="0" y="11.5" width="42" height="5" fill="#DC2626" />
            <Star5 cx={21} cy={44} r={6} fill="#FFFFFF" />
            <Star5 cx={68} cy={16} r={3.5} fill="#FFFFFF" />
            <Star5 cx={78} cy={27} r={3} fill="#FFFFFF" />
            <Star5 cx={60} cy={30} r={3} fill="#FFFFFF" />
            <Star5 cx={68} cy={46} r={3.5} fill="#FFFFFF" />
          </>
        );
      case 'new_zealand':
        return (
          <>
            <rect width="90" height="60" fill="#00247D" />
            <rect width="42" height="28" fill="#012169" />
            <path d="M0,0 L42,28 M42,0 L0,28" stroke="#FFFFFF" strokeWidth="5" />
            <path d="M0,0 L42,28 M42,0 L0,28" stroke="#DC2626" strokeWidth="2.5" />
            <rect x="17" y="0" width="8" height="28" fill="#FFFFFF" />
            <rect x="0" y="10" width="42" height="8" fill="#FFFFFF" />
            <rect x="18.5" y="0" width="5" height="28" fill="#DC2626" />
            <rect x="0" y="11.5" width="42" height="5" fill="#DC2626" />
            <Star5 cx={68} cy={14} r={4} fill="#DC2626" />
            <Star5 cx={58} cy={27} r={3.5} fill="#DC2626" />
            <Star5 cx={78} cy={25} r={3.5} fill="#DC2626" />
            <Star5 cx={68} cy={45} r={4.5} fill="#DC2626" />
          </>
        );
      case 'fiji':
        return (
          <>
            <rect width="90" height="60" fill="#68BFE5" />
            <rect width="42" height="28" fill="#012169" />
            <path d="M0,0 L42,28 M42,0 L0,28" stroke="#FFFFFF" strokeWidth="5" />
            <path d="M0,0 L42,28 M42,0 L0,28" stroke="#DC2626" strokeWidth="2.5" />
            <rect x="17" y="0" width="8" height="28" fill="#FFFFFF" />
            <rect x="0" y="10" width="42" height="8" fill="#FFFFFF" />
            <rect x="18.5" y="0" width="5" height="28" fill="#DC2626" />
            <rect x="0" y="11.5" width="42" height="5" fill="#DC2626" />
            <rect x="59" y="21" width="16" height="20" rx="3" fill="#FFFFFF" stroke="#B91C1C" strokeWidth="2" />
            <rect x="65.5" y="22" width="3" height="18" fill="#DC2626" />
            <rect x="60" y="29" width="14" height="3" fill="#DC2626" />
          </>
        );

      // ================= NEGARA KEPULAUAN & PERMATA TERSEMBUNYI =================
      case 'marshall_islands':
        return (
          <>
            <rect width="90" height="60" fill="#003893" />
            <polygon points="0,60 90,8 90,22" fill="#DD7500" />
            <polygon points="0,60 90,22 90,34" fill="#FFFFFF" />
            <circle cx="22" cy="18" r="7.5" fill="#FFFFFF" />
            <polygon
              points="22,6 23.6,15 34,18 23.6,21 22,30 20.4,21 10,18 20.4,15"
              fill="#FFFFFF"
            />
            <polygon
              points="13.5,9.5 20.5,16 30.5,9.5 24,18 30.5,26.5 20.5,20 13.5,26.5 19,18"
              fill="#FFFFFF"
            />
          </>
        );
      case 'nauru':
        return (
          <>
            <rect width="90" height="60" fill="#002B7F" />
            <rect x="0" y="27" width="90" height="6" fill="#FFC61E" />
            <circle cx="22" cy="44" r="5" fill="#FFFFFF" />
            <polygon
              points="22,35 23.8,41.5 31,44 23.8,46.5 22,53 20.2,46.5 13,44 20.2,41.5"
              fill="#FFFFFF"
            />
            <polygon
              points="15.6,37.6 22,42 28.4,37.6 24.5,44 28.4,50.4 22,46 15.6,50.4 19.5,44"
              fill="#FFFFFF"
            />
          </>
        );
      case 'palau':
        return (
          <>
            <rect width="90" height="60" fill="#0099FF" />
            <circle cx="38" cy="30" r="16" fill="#FFDE00" />
          </>
        );
      case 'tuvalu':
        return (
          <>
            <rect width="90" height="60" fill="#5B9BD5" />
            <rect width="42" height="28" fill="#012169" />
            <path d="M0,0 L42,28 M42,0 L0,28" stroke="#FFFFFF" strokeWidth="5" />
            <path d="M0,0 L42,28 M42,0 L0,28" stroke="#DC2626" strokeWidth="2.5" />
            <rect x="17" y="0" width="8" height="28" fill="#FFFFFF" />
            <rect x="0" y="10" width="42" height="8" fill="#FFFFFF" />
            <rect x="18.5" y="0" width="5" height="28" fill="#DC2626" />
            <rect x="0" y="11.5" width="42" height="5" fill="#DC2626" />
            {[
              [48, 49],
              [57, 45],
              [57, 36],
              [65, 49],
              [67, 38],
              [70, 26],
              [78, 40],
              [78, 22],
              [84, 14],
            ].map(([sx, sy], i) => (
              <Star5 key={i} cx={sx} cy={sy} r={3.2} fill="#FFD65A" />
            ))}
          </>
        );
      case 'kiribati':
        return (
          <>
            <rect width="90" height="34" y="0" fill="#CE1126" />
            <circle cx="45" cy="33" r="11" fill="#FCD116" />
            <path
              d="M32,14 Q39,10 45,14 Q51,10 58,14 Q51,15 45,17 Q39,15 32,14 Z"
              fill="#FCD116"
            />
            <rect width="90" height="26" y="34" fill="#FFFFFF" />
            {[36, 44, 52].map((wy) => (
              <path
                key={wy}
                d={`M0,${wy} Q11,${wy - 3} 22,${wy} T45,${wy} T67,${wy} T90,${wy}`}
                fill="none"
                stroke="#003F87"
                strokeWidth="3.5"
              />
            ))}
          </>
        );
      case 'vanuatu':
        return (
          <>
            <rect width="90" height="30" y="0" fill="#D21034" />
            <rect width="90" height="30" y="30" fill="#009543" />
            <polygon points="0,0 42,30 0,60" fill="#111827" />
            <path d="M0,0 L42,30 L0,60" fill="none" stroke="#111827" strokeWidth="10" />
            <line x1="40" y1="30" x2="90" y2="30" stroke="#111827" strokeWidth="10" />
            <path d="M0,0 L42,30 L0,60" fill="none" stroke="#FDCE12" strokeWidth="4.5" />
            <line x1="40" y1="30" x2="90" y2="30" stroke="#FDCE12" strokeWidth="4.5" />
            <circle cx="15" cy="30" r="7" fill="none" stroke="#FDCE12" strokeWidth="2.5" />
            <path d="M12,33 L18,27 M18,33 L12,27" stroke="#FDCE12" strokeWidth="1.8" />
          </>
        );
      case 'maldives':
        return (
          <>
            <rect width="90" height="60" fill="#D21034" />
            <rect x="14" y="12" width="62" height="36" fill="#007E3A" />
            <circle cx="47" cy="30" r="10.5" fill="#FFFFFF" />
            <circle cx="51" cy="30" r="9" fill="#007E3A" />
          </>
        );
      case 'bhutan':
        return (
          <>
            <polygon points="0,0 90,0 0,60" fill="#FFD520" />
            <polygon points="90,0 90,60 0,60" fill="#FF4E12" />
            <path
              d="M27,42 Q34,27 45,30 Q54,32 62,19"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="7.5"
              strokeLinecap="round"
            />
            <circle cx="62" cy="18" r="4.5" fill="#FFFFFF" />
            <circle cx="29" cy="40" r="3" fill="#FFFFFF" />
            <circle cx="42" cy="35" r="2.2" fill="#F1F5F9" />
            <circle cx="51" cy="28" r="2.2" fill="#F1F5F9" />
          </>
        );
      case 'seychelles':
        return (
          <>
            <rect width="90" height="60" fill="#007A3D" />
            <polygon points="0,60 0,0 32,0" fill="#003D88" />
            <polygon points="0,60 32,0 64,0" fill="#FCD856" />
            <polygon points="0,60 64,0 90,0 90,22" fill="#D62828" />
            <polygon points="0,60 90,22 90,42" fill="#FFFFFF" />
          </>
        );
      case 'madagascar':
        return (
          <>
            <rect width="30" height="60" x="0" fill="#FFFFFF" />
            <rect width="60" height="30" x="30" y="0" fill="#FC3D32" />
            <rect width="60" height="30" x="30" y="30" fill="#007E3A" />
          </>
        );
      case 'iceland':
        return (
          <>
            <rect width="90" height="60" fill="#02529C" />
            <rect x="24" y="0" width="14" height="60" fill="#FFFFFF" />
            <rect x="0" y="23" width="90" height="14" fill="#FFFFFF" />
            <rect x="27" y="0" width="8" height="60" fill="#DC1E35" />
            <rect x="0" y="26" width="90" height="8" fill="#DC1E35" />
          </>
        );
      case 'bahamas':
        return (
          <>
            <rect width="90" height="20" y="0" fill="#00778B" />
            <rect width="90" height="20" y="20" fill="#FFC72C" />
            <rect width="90" height="20" y="40" fill="#00778B" />
            <polygon points="0,0 42,30 0,60" fill="#111827" />
          </>
        );

      default:
        return (
          <>
            <rect width="90" height="30" y="0" fill="#55B9F5" />
            <rect width="90" height="30" y="30" fill="#FFFFFF" />
          </>
        );
    }
  };

  return (
    <div
      className={`relative overflow-hidden rounded-lg border border-slate-200 shadow-sm shrink-0 bg-white ${SIZE_CLASSES[size]} ${className}`}
    >
      <svg viewBox="0 0 90 60" className="w-full h-full block" preserveAspectRatio="none">
        {renderFlagContent()}
        <linearGradient id={`sheen-${countryId}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.22" />
          <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="100%" stopColor="#0F172A" stopOpacity="0.08" />
        </linearGradient>
        <rect width="90" height="60" fill={`url(#sheen-${countryId})`} />
      </svg>
    </div>
  );
};
