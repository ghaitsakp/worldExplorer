import React from 'react';
import { motion } from 'motion/react';
import { AvatarId, ExplorerMood } from '../../types/game';
import { EXPLORER_AVATARS } from '../../data/achievements';

interface ExplorerCharacterProps {
  avatarId: AvatarId;
  mood?: ExplorerMood;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  reduceMotion?: boolean;
  speechBubble?: string;
  className?: string;
}

const SIZE_MAP = {
  sm: 64,
  md: 96,
  lg: 140,
  xl: 185,
};

export const ExplorerCharacter: React.FC<ExplorerCharacterProps> = ({
  avatarId,
  mood = 'idle',
  size = 'md',
  reduceMotion = false,
  speechBubble,
  className = '',
}) => {
  const avatar = EXPLORER_AVATARS.find((a) => a.id === avatarId) || EXPLORER_AVATARS[0];
  const px = SIZE_MAP[size];

  const getBodyAnimation = () => {
    if (reduceMotion) return {};
    switch (mood) {
      case 'walking':
        return {
          y: [0, -6, 0, -6, 0],
          rotate: [-2, 2, -2],
          transition: { duration: 0.9, repeat: Infinity, ease: 'easeInOut' as const },
        };
      case 'celebrating':
        return {
          y: [0, -14, 0],
          scale: [1, 1.05, 1],
          transition: { duration: 0.75, repeat: Infinity, ease: 'easeOut' as const },
        };
      case 'excited':
        return {
          y: [0, -8, 0],
          rotate: [0, -3, 3, 0],
          transition: { duration: 1.1, repeat: Infinity, ease: 'easeInOut' as const },
        };
      case 'thinking':
        return {
          rotate: [-2, 2, -2],
          transition: { duration: 2.6, repeat: Infinity, ease: 'easeInOut' as const },
        };
      case 'pointing':
        return {
          y: [0, -3, 0],
          transition: { duration: 1.8, repeat: Infinity, ease: 'easeInOut' as const },
        };
      case 'idle':
      default:
        return {
          y: [0, -4, 0],
          transition: { duration: 2.8, repeat: Infinity, ease: 'easeInOut' as const },
        };
    }
  };

  return (
    <div className={`relative inline-flex flex-col items-center select-none ${className}`}>
      {speechBubble && (
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 6, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.2 }}
          className="mb-2 max-w-[240px] rounded-2xl bg-white px-3.5 py-2 text-center text-xs font-bold text-slate-700 shadow-md border border-sky-100 relative"
        >
          <span>{speechBubble}</span>
          <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white border-r border-b border-sky-100 rotate-45" />
        </motion.div>
      )}

      <motion.div animate={getBodyAnimation()} style={{ width: px, height: px }}>
        <svg viewBox="0 0 160 160" className="w-full h-full drop-shadow-md" aria-label={`Karakter ${avatar.name}`}>
          <defs>
            <linearGradient id={`shirt-${avatar.id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={avatar.primaryColor} />
              <stop offset="100%" stopColor="#1E293B" stopOpacity="0.2" />
            </linearGradient>
            <radialGradient id={`face-${avatar.id}`} cx="40%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#FFF5EB" stopOpacity="0.35" />
              <stop offset="100%" stopColor={avatar.skinTone} stopOpacity="1" />
            </radialGradient>
          </defs>

          {/* Ground shadow */}
          <ellipse cx="80" cy="149" rx="34" ry="7" fill="#0F172A" opacity="0.12" />

          {/* Explorer Backpack behind body */}
          <rect x="40" y="76" width="80" height="46" rx="14" fill="#D97706" stroke="#92400E" strokeWidth="2.5" />
          <rect x="44" y="80" width="72" height="14" rx="7" fill="#F59E0B" />
          <circle cx="48" cy="87" r="3" fill="#FEF3C7" />
          <circle cx="112" cy="87" r="3" fill="#FEF3C7" />

          {/* Legs */}
          <g>
            <motion.g
              animate={
                !reduceMotion && mood === 'walking'
                  ? { rotate: [-12, 12, -12] }
                  : { rotate: 0 }
              }
              style={{ originX: '67px', originY: '122px' }}
              transition={{ duration: 0.45, repeat: Infinity }}
            >
              <rect x="60" y="120" width="14" height="20" rx="6" fill="#334155" />
              <ellipse cx="66" cy="142" rx="10" ry="5.5" fill="#78350F" />
            </motion.g>
            <motion.g
              animate={
                !reduceMotion && mood === 'walking'
                  ? { rotate: [12, -12, 12] }
                  : { rotate: 0 }
              }
              style={{ originX: '93px', originY: '122px' }}
              transition={{ duration: 0.45, repeat: Infinity }}
            >
              <rect x="86" y="120" width="14" height="20" rx="6" fill="#334155" />
              <ellipse cx="94" cy="142" rx="10" ry="5.5" fill="#78350F" />
            </motion.g>
          </g>

          {/* Torso / Adventure Jacket */}
          <rect x="52" y="78" width="56" height="46" rx="18" fill={avatar.primaryColor} />
          <rect x="52" y="78" width="56" height="46" rx="18" fill={`url(#shirt-${avatar.id})`} opacity="0.25" />
          {/* Scarf / Collar */}
          <path d="M64 80 Q80 92 96 80 L92 92 Q80 98 68 92 Z" fill={avatar.accentColor} />
          {/* Backpack straps */}
          <rect x="58" y="80" width="7" height="42" rx="3.5" fill="#B45309" />
          <rect x="95" y="80" width="7" height="42" rx="3.5" fill="#B45309" />
          {/* Compass badge on chest */}
          <circle cx="80" cy="105" r="7" fill="#FFD65A" stroke="#FFFFFF" strokeWidth="2" />
          <polygon points="80,100 82.5,105 80,110 77.5,105" fill="#EF4444" />

          {/* Left Arm */}
          <motion.g
            animate={
              !reduceMotion && mood === 'celebrating'
                ? { rotate: [35, 65, 35] }
                : !reduceMotion && mood === 'excited'
                ? { rotate: [20, 45, 20] }
                : mood === 'thinking'
                ? { rotate: -35 }
                : { rotate: 0 }
            }
            style={{ originX: '54px', originY: '88px' }}
            transition={{ duration: 0.7, repeat: Infinity }}
          >
            <rect x="38" y="84" width="16" height="28" rx="8" fill={avatar.primaryColor} />
            <circle cx="46" cy="112" r="7" fill={avatar.skinTone} />
          </motion.g>

          {/* Right Arm (pointing / waving / celebrating) */}
          <motion.g
            animate={
              !reduceMotion && mood === 'celebrating'
                ? { rotate: [-45, -75, -45] }
                : !reduceMotion && mood === 'pointing'
                ? { rotate: [-60, -70, -60] }
                : !reduceMotion && mood === 'excited'
                ? { rotate: [-25, -50, -25] }
                : { rotate: 0 }
            }
            style={{ originX: '106px', originY: '88px' }}
            transition={{ duration: 0.8, repeat: Infinity }}
          >
            <rect x="106" y="84" width="16" height="28" rx="8" fill={avatar.primaryColor} />
            <circle cx="114" cy="112" r="7" fill={avatar.skinTone} />
          </motion.g>

          {/* Ears */}
          <circle cx="45" cy="54" r="7" fill={avatar.skinTone} />
          <circle cx="115" cy="54" r="7" fill={avatar.skinTone} />

          {/* Head */}
          <circle cx="80" cy="52" r="33" fill={avatar.skinTone} />
          <circle cx="80" cy="52" r="33" fill={`url(#face-${avatar.id})`} />

          {/* Hair */}
          {avatar.hairStyle === 'ponytail' && (
            <circle cx="114" cy="48" r="11" fill={avatar.hairColor} />
          )}
          {avatar.hairStyle === 'bob' && (
            <path d="M46 52 Q46 24 80 24 Q114 24 114 52 L114 64 Q106 60 105 46 Q80 35 55 46 Q54 60 46 64 Z" fill={avatar.hairColor} />
          )}
          <path d="M48 44 Q55 20 80 20 Q105 20 112 44 Q98 34 80 36 Q62 34 48 44 Z" fill={avatar.hairColor} />

          {/* Cheeks */}
          <ellipse cx="58" cy="60" rx="5.5" ry="3.2" fill="#FB7185" opacity="0.35" />
          <ellipse cx="102" cy="60" rx="5.5" ry="3.2" fill="#FB7185" opacity="0.35" />

          {/* Eyes */}
          {mood === 'celebrating' || mood === 'excited' ? (
            <>
              <path d="M61 52 Q67 45 73 52" fill="none" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
              <path d="M87 52 Q93 45 99 52" fill="none" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
            </>
          ) : (
            <>
              <circle cx="67" cy="51" r="5" fill="#1E293B" />
              <circle cx="93" cy="51" r="5" fill="#1E293B" />
              <circle cx="68.8" cy="49.2" r="1.8" fill="#FFFFFF" />
              <circle cx="94.8" cy="49.2" r="1.8" fill="#FFFFFF" />
            </>
          )}

          {/* Eyebrows */}
          {mood === 'thinking' ? (
            <>
              <path d="M61 42 Q67 39 73 42" fill="none" stroke={avatar.hairColor} strokeWidth="2.5" strokeLinecap="round" />
              <path d="M87 39 Q93 36 99 40" fill="none" stroke={avatar.hairColor} strokeWidth="2.5" strokeLinecap="round" />
            </>
          ) : (
            <>
              <path d="M61 42 Q67 39 73 42" fill="none" stroke={avatar.hairColor} strokeWidth="2.5" strokeLinecap="round" />
              <path d="M87 42 Q93 39 99 42" fill="none" stroke={avatar.hairColor} strokeWidth="2.5" strokeLinecap="round" />
            </>
          )}

          {/* Mouth */}
          {mood === 'thinking' ? (
            <path d="M74 66 Q80 64 86 67" fill="none" stroke="#9A3412" strokeWidth="3" strokeLinecap="round" />
          ) : mood === 'celebrating' || mood === 'excited' ? (
            <path d="M68 62 Q80 76 92 62 Z" fill="#E11D48" stroke="#9A3412" strokeWidth="2" />
          ) : (
            <path d="M70 63 Q80 72 90 63" fill="none" stroke="#9A3412" strokeWidth="3" strokeLinecap="round" />
          )}

          {/* Explorer Safari Hat */}
          <ellipse cx="80" cy="27" rx="42" ry="9" fill={avatar.hatColor} stroke="#B45309" strokeWidth="2" />
          <path d="M53 26 C53 10 107 10 107 26 Z" fill={avatar.hatColor} stroke="#B45309" strokeWidth="2" />
          <path d="M55 24 Q80 28 105 24" fill="none" stroke={avatar.accentColor} strokeWidth="4.5" />
          {/* Globe pin on hat */}
          <circle cx="80" cy="18" r="4.5" fill="#55B9F5" stroke="#FFFFFF" strokeWidth="1.5" />

          {/* Floating celebration sparkles */}
          {(mood === 'celebrating' || mood === 'excited') && (
            <g>
              <polygon points="24,34 27,40 33,43 27,46 24,52 21,46 15,43 21,40" fill="#FFD65A" />
              <polygon points="136,28 139,34 145,37 139,40 136,46 133,40 127,37 133,34" fill="#65D69A" />
            </g>
          )}
          {mood === 'thinking' && (
            <g>
              <circle cx="126" cy="28" r="4" fill="#9A83F5" opacity="0.8" />
              <circle cx="134" cy="18" r="6" fill="#9A83F5" opacity="0.6" />
            </g>
          )}
        </svg>
      </motion.div>
    </div>
  );
};
