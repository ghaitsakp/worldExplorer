import React, { useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Compass, Plane, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import { ContinentName, CountryData } from '../../types/game';
import {
  ATLAS_ISO_SET,
  CONTINENT_CAMERA_PRESETS,
  CONTINENT_LABEL_ANCHORS,
  COUNTRY_BORDERS_PATH_D,
  COUNTRY_GEO_META,
  MAP_VIEWBOX_HEIGHT,
  MAP_VIEWBOX_WIDTH,
  WORLD_FEATURES,
  graticulePathD,
  projectCountryCoords,
  spherePathD,
  worldProjection,
} from '../../data/worldGeo';

interface RealWorldMapProps {
  mode?: 'explore' | 'quiz';
  countries: CountryData[];
  selectedContinent?: ContinentName;
  selectedCountryId?: string | null;
  visitedCountryIds?: string[];
  hoveredCountryId?: string | null;
  onHoverCountry?: (countryId: string | null) => void;
  onSelectCountry: (countryId: string) => void;
  reduceMotion?: boolean;
  /** Travel animation (explore mode) */
  travelOriginCoords?: { x: number; y: number } | null;
  travelTargetCountry?: CountryData | null;
  /** Quiz mode feedback pins */
  quizTargetCountryId?: string;
  quizPickedCountryId?: string | null;
  /** Controlled zoom/focus trigger key when continent changes */
  focusContinentTrigger?: ContinentName;
}

interface CameraState {
  zoom: number;
  cx: number;
  cy: number;
}

const DEFAULT_CAMERA: CameraState = {
  zoom: 1,
  cx: MAP_VIEWBOX_WIDTH / 2,
  cy: MAP_VIEWBOX_HEIGHT / 2,
};

function clampCamera(zoom: number, cx: number, cy: number): CameraState {
  const clampedZoom = Math.max(1, Math.min(4, Number(zoom.toFixed(2))));
  const vw = MAP_VIEWBOX_WIDTH / clampedZoom;
  const vh = MAP_VIEWBOX_HEIGHT / clampedZoom;
  const halfW = vw / 2;
  const halfH = vh / 2;
  return {
    zoom: clampedZoom,
    cx: Math.max(halfW, Math.min(MAP_VIEWBOX_WIDTH - halfW, cx)),
    cy: Math.max(halfH, Math.min(MAP_VIEWBOX_HEIGHT - halfH, cy)),
  };
}

export const RealWorldMap: React.FC<RealWorldMapProps> = ({
  mode = 'explore',
  countries,
  selectedContinent = 'Semua',
  selectedCountryId = null,
  visitedCountryIds = [],
  hoveredCountryId = null,
  onHoverCountry,
  onSelectCountry,
  reduceMotion = false,
  travelOriginCoords = null,
  travelTargetCountry = null,
  quizTargetCountryId,
  quizPickedCountryId = null,
  focusContinentTrigger,
}) => {
  const [camera, setCamera] = useState<CameraState>(() => {
    if (focusContinentTrigger && focusContinentTrigger !== 'Semua') {
      const preset = CONTINENT_CAMERA_PRESETS[focusContinentTrigger];
      return clampCamera(preset.zoom, preset.focus[0], preset.focus[1]);
    }
    return DEFAULT_CAMERA;
  });
  const [hoveredAtlasName, setHoveredAtlasName] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const svgWrapperRef = useRef<HTMLDivElement>(null);
  const dragState = useRef<{
    active: boolean;
    moved: boolean;
    startX: number;
    startY: number;
    startCx: number;
    startCy: number;
  }>({ active: false, moved: false, startX: 0, startY: 0, startCx: 500, startCy: 260 });

  // Sync camera whenever the user picks a continent filter
  const lastContinentRef = useRef<ContinentName | undefined>(focusContinentTrigger);
  if (focusContinentTrigger !== lastContinentRef.current) {
    lastContinentRef.current = focusContinentTrigger;
    const preset = CONTINENT_CAMERA_PRESETS[focusContinentTrigger || 'Semua'];
    const nextCam = clampCamera(preset.zoom, preset.focus[0], preset.focus[1]);
    setCamera(nextCam);
  }

  const vw = MAP_VIEWBOX_WIDTH / camera.zoom;
  const vh = MAP_VIEWBOX_HEIGHT / camera.zoom;
  const vx = camera.cx - vw / 2;
  const vy = camera.cy - vh / 2;

  const countryById = useMemo(
    () => new Map(countries.map((c) => [c.id, c])),
    [countries]
  );

  const projectedMarkers = useMemo(() => {
    return countries
      .filter((c) => selectedContinent === 'Semua' || c.continent === selectedContinent)
      .map((c) => ({
        country: c,
        coords: projectCountryCoords(c.id, c.mapCoords),
      }));
  }, [countries, selectedContinent]);

  const continentLabels = useMemo(
    () =>
      CONTINENT_LABEL_ANCHORS.map((item) => {
        const pt = worldProjection(item.lonLat);
        return pt ? { ...item, x: pt[0], y: pt[1] } : null;
      }).filter((x): x is NonNullable<typeof x> => x !== null),
    []
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    dragState.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startY: e.clientY,
      startCx: camera.cx,
      startCy: camera.cy,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.active || !svgWrapperRef.current) return;
    const dxPx = e.clientX - dragState.current.startX;
    const dyPx = e.clientY - dragState.current.startY;
    if (Math.abs(dxPx) > 4 || Math.abs(dyPx) > 4) {
      dragState.current.moved = true;
    }
    const rect = svgWrapperRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const scaleX = vw / rect.width;
    const scaleY = vh / rect.height;
    setCamera(
      clampCamera(
        camera.zoom,
        dragState.current.startCx - dxPx * scaleX,
        dragState.current.startCy - dyPx * scaleY
      )
    );
  };

  const handlePointerUp = () => {
    dragState.current.active = false;
    setIsDragging(false);
  };

  const handleZoomBy = (delta: number) => {
    setCamera((prev) => clampCamera(prev.zoom + delta, prev.cx, prev.cy));
  };

  const handleResetView = () => {
    const preset = CONTINENT_CAMERA_PRESETS[selectedContinent || 'Semua'];
    setCamera(clampCamera(preset.zoom, preset.focus[0], preset.focus[1]));
  };

  const showAllLabels =
    mode === 'explore' &&
    (camera.zoom >= 1.75 || (selectedContinent !== 'Semua' && projectedMarkers.length <= 15));

  const targetProjected = travelTargetCountry
    ? projectCountryCoords(travelTargetCountry.id, travelTargetCountry.mapCoords)
    : null;

  const flightArcPath = useMemo(() => {
    if (!travelOriginCoords || !targetProjected) return '';
    const mx = (travelOriginCoords.x + targetProjected.x) / 2;
    const dist = Math.hypot(
      targetProjected.x - travelOriginCoords.x,
      targetProjected.y - travelOriginCoords.y
    );
    const my = Math.min(travelOriginCoords.y, targetProjected.y) - Math.min(90, dist * 0.28);
    return `M ${travelOriginCoords.x} ${travelOriginCoords.y} Q ${mx} ${my} ${targetProjected.x} ${targetProjected.y}`;
  }, [travelOriginCoords, targetProjected]);

  const pinScale = 1 / Math.pow(camera.zoom, 0.58);

  return (
    <div className="relative w-full h-full flex flex-col select-none bg-gradient-to-b from-[#49B2F2] via-[#3A9FE3] to-[#2B86CC] overflow-hidden">
      {/* Zoom & Pan Controls */}
      <div className="absolute top-3 right-3 z-20 flex items-center gap-1 bg-white/95 p-1.5 rounded-2xl shadow-md border border-sky-100">
        <button
          type="button"
          onClick={() => handleZoomBy(0.45)}
          aria-label="Perbesar peta"
          className="p-2 rounded-xl hover:bg-sky-50 text-slate-700 cursor-pointer"
        >
          <ZoomIn className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => handleZoomBy(-0.45)}
          aria-label="Perkecil peta"
          className="p-2 rounded-xl hover:bg-sky-50 text-slate-700 cursor-pointer"
        >
          <ZoomOut className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={handleResetView}
          aria-label="Reset posisi peta"
          className="p-2 rounded-xl hover:bg-sky-50 text-slate-700 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      {/* Top-left info pill: visited counter in explore, or hovered territory */}
      {mode === 'explore' && (
        <div className="absolute top-3 left-3 z-20 flex flex-wrap items-center gap-2 pointer-events-none">
          <div className="bg-white/95 px-3.5 py-2 rounded-2xl shadow-md border border-sky-100 text-xs font-extrabold text-slate-700 flex items-center gap-2 tabular-nums">
            <Compass className="w-4 h-4 text-[#FF9D50]" />
            <span>
              {visitedCountryIds.length}/{countries.length} Negara Dikunjungi
            </span>
          </div>
          {hoveredAtlasName && (
            <div className="bg-slate-900/90 text-white px-3 py-1.5 rounded-xl text-xs font-bold shadow-md">
              {hoveredAtlasName}
            </div>
          )}
        </div>
      )}

      {/* Draggable Map Canvas */}
      <div
        ref={svgWrapperRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        className={`flex-1 w-full h-full flex items-center justify-center touch-none ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        <div className="relative w-full aspect-[1000/520] max-h-full">
          <svg
            viewBox={`${vx} ${vy} ${vw} ${vh}`}
            className="w-full h-full block"
            role="img"
            aria-label="Peta Dunia Geografis Interaktif"
          >
            <defs>
              <radialGradient id="realOceanGrad" cx="48%" cy="42%" r="65%">
                <stop offset="0%" stopColor="#7FD3FF" />
                <stop offset="55%" stopColor="#52B8F5" />
                <stop offset="100%" stopColor="#2F8ED9" />
              </radialGradient>
              <clipPath id="globeSphereClip">
                <path d={spherePathD} />
              </clipPath>
            </defs>

            {/* Ocean Sphere */}
            <path
              d={spherePathD}
              fill="url(#realOceanGrad)"
              stroke="#FFFFFF"
              strokeWidth={2 / camera.zoom}
              strokeOpacity="0.65"
            />

            {/* Latitude / Longitude Grid inside Globe */}
            <g clipPath="url(#globeSphereClip)">
              <path
                d={graticulePathD}
                fill="none"
                stroke="#FFFFFF"
                strokeOpacity="0.22"
                strokeWidth={0.7 / camera.zoom}
                strokeDasharray="3 3"
              />

              {/* All 177 Real Country Polygons */}
              {WORLD_FEATURES.map((feat) => {
                const playable = feat.playableCountryId
                  ? countryById.get(feat.playableCountryId)
                  : undefined;
                const inContinentFilter =
                  selectedContinent === 'Semua' || feat.continent === selectedContinent;

                const isSelected = Boolean(playable && playable.id === selectedCountryId);
                const isHovered = Boolean(playable && playable.id === hoveredCountryId);
                const isVisited = Boolean(
                  playable && visitedCountryIds.includes(playable.id)
                );

                // Quiz coloring
                const isQuizTarget =
                  mode === 'quiz' &&
                  Boolean(quizPickedCountryId) &&
                  playable?.id === quizTargetCountryId;
                const isQuizWrongPick =
                  mode === 'quiz' &&
                  Boolean(quizPickedCountryId) &&
                  playable?.id === quizPickedCountryId &&
                  quizPickedCountryId !== quizTargetCountryId;

                let fillColor = feat.isAntarctica ? '#EFF8FF' : '#CFE9B8';
                if (mode === 'explore') {
                  if (isSelected) fillColor = '#FF9D50';
                  else if (isHovered && playable) fillColor = '#FFC170';
                  else if (isVisited) fillColor = '#4CD18D';
                  else if (playable) fillColor = '#FFE17D';
                  else if (feat.isAntarctica) fillColor = '#EFF8FF';
                  else fillColor = '#CBE5B7';
                } else {
                  if (isQuizTarget) fillColor = '#4CD18D';
                  else if (isQuizWrongPick) fillColor = '#F87171';
                  else if (playable) fillColor = '#BFE7AE';
                  else if (feat.isAntarctica) fillColor = '#EFF8FF';
                  else fillColor = '#D2E8C2';
                }

                const displayTitle = playable ? playable.name : feat.atlasName;

                return (
                  <path
                    key={feat.key}
                    d={feat.pathD}
                    fill={fillColor}
                    fillOpacity={inContinentFilter ? 1 : 0.38}
                    stroke={isSelected ? '#7C2D12' : '#FFFFFF'}
                    strokeOpacity={isSelected ? 0.95 : 0.72}
                    strokeWidth={(isSelected ? 1.7 : 0.55) / camera.zoom}
                    className={playable ? 'cursor-pointer transition-colors duration-150' : ''}
                    onMouseEnter={() => {
                      if (mode === 'explore') {
                        setHoveredAtlasName(displayTitle);
                        if (playable && onHoverCountry) onHoverCountry(playable.id);
                      }
                    }}
                    onMouseLeave={() => {
                      if (mode === 'explore') {
                        setHoveredAtlasName(null);
                        if (playable && onHoverCountry) onHoverCountry(null);
                      }
                    }}
                    onClick={() => {
                      if (dragState.current.moved) return;
                      if (playable) onSelectCountry(playable.id);
                    }}
                  />
                );
              })}

              {/* Crisp Shared Country Borders Overlay */}
              <path
                d={COUNTRY_BORDERS_PATH_D}
                fill="none"
                stroke="#FFFFFF"
                strokeOpacity="0.65"
                strokeWidth={0.55 / camera.zoom}
                pointerEvents="none"
              />

              {/* Subtle Continent Watermark Labels */}
              {mode === 'explore' &&
                continentLabels.map((lbl) => {
                  const active =
                    selectedContinent === 'Semua' || selectedContinent === lbl.continent;
                  return (
                    <text
                      key={lbl.continent}
                      x={lbl.x}
                      y={lbl.y}
                      textAnchor="middle"
                      pointerEvents="none"
                      opacity={active ? 0.45 : 0.15}
                      style={{ fontSize: `${11 / Math.sqrt(camera.zoom)}px` }}
                      className="font-display font-extrabold fill-slate-800 tracking-wider"
                    >
                      {lbl.label}
                    </text>
                  );
                })}

              {/* Flight Route Arc during travel animation */}
              {flightArcPath && (
                <path
                  d={flightArcPath}
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth={2.8 / camera.zoom}
                  strokeDasharray={`${7 / camera.zoom} ${5 / camera.zoom}`}
                  pointerEvents="none"
                />
              )}

              {/* Playable Country Markers / Pins */}
              {projectedMarkers
                .slice()
                .sort((a, b) => {
                  const idA = a.country.id;
                  const idB = b.country.id;
                  if (idA === selectedCountryId || idA === quizTargetCountryId) return 1;
                  if (idB === selectedCountryId || idB === quizTargetCountryId) return -1;
                  if (idA === hoveredCountryId) return 1;
                  if (idB === hoveredCountryId) return -1;
                  return 0;
                })
                .map(({ country, coords }) => {
                  const isSelected = country.id === selectedCountryId;
                  const isHovered = country.id === hoveredCountryId;
                  const isVisited = visitedCountryIds.includes(country.id);

                  const isQuizTarget =
                    mode === 'quiz' &&
                    Boolean(quizPickedCountryId) &&
                    country.id === quizTargetCountryId;
                  const isQuizWrong =
                    mode === 'quiz' &&
                    Boolean(quizPickedCountryId) &&
                    country.id === quizPickedCountryId &&
                    quizPickedCountryId !== quizTargetCountryId;

                  const showLabel =
                    mode === 'explore'
                      ? isSelected || isHovered || showAllLabels
                      : Boolean(quizPickedCountryId && (isQuizTarget || isQuizWrong));

                  let pinFill = '#FFFFFF';
                  if (mode === 'explore') {
                    if (isSelected) pinFill = '#FF9D50';
                    else if (isVisited) pinFill = '#22C55E';
                  } else {
                    if (isQuizTarget) pinFill = '#22C55E';
                    else if (isQuizWrong) pinFill = '#EF4444';
                  }

                  const shortLabel =
                    country.name === 'Amerika Serikat' ? 'AS' : country.name;
                  const pillW = Math.max(62, shortLabel.length * 6.4 + 16);

                  return (
                    <g
                      key={country.id}
                      transform={`translate(${coords.x}, ${coords.y}) scale(${pinScale})`}
                      onClick={() => {
                        if (dragState.current.moved) return;
                        onSelectCountry(country.id);
                      }}
                      onMouseEnter={() => {
                        if (mode === 'explore') {
                          setHoveredAtlasName(country.name);
                          if (onHoverCountry) onHoverCountry(country.id);
                        }
                      }}
                      onMouseLeave={() => {
                        if (mode === 'explore') {
                          setHoveredAtlasName(null);
                          if (onHoverCountry) onHoverCountry(null);
                        }
                      }}
                      className="cursor-pointer"
                    >
                      <circle r="13" fill="transparent" />
                      {(() => {
                        const iso = COUNTRY_GEO_META[country.id]?.isoId;
                        const isSmallIslandPin = Boolean(iso && !ATLAS_ISO_SET.has(iso));
                        return isSmallIslandPin ? (
                          <circle
                            r="10.5"
                            fill="#A7F3D0"
                            fillOpacity="0.24"
                            stroke="#FFFFFF"
                            strokeOpacity="0.85"
                            strokeWidth="1.2"
                            strokeDasharray="2.5 2"
                          />
                        ) : null;
                      })()}
                      {(isSelected || isQuizTarget) && (
                        <circle r="15" fill="#FFD65A" opacity="0.55" />
                      )}
                      <circle
                        r={isSelected || isQuizTarget || isQuizWrong ? 9.5 : isHovered ? 8 : 6}
                        fill={pinFill}
                        stroke={isSelected ? '#FFFFFF' : '#1E293B'}
                        strokeWidth={isSelected ? 2.2 : 1.5}
                      />
                      {mode === 'explore' && isVisited && !isSelected ? (
                        <path
                          d="M-2.6,0 L-0.8,2.1 L3,-2.1"
                          fill="none"
                          stroke="#FFFFFF"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                        />
                      ) : (
                        <circle
                          r={isSelected || isQuizTarget ? 3.2 : 2.3}
                          fill={
                            isSelected || isQuizTarget || isQuizWrong
                              ? '#FFFFFF'
                              : mode === 'quiz'
                              ? '#FF9D50'
                              : country.accentColor
                          }
                        />
                      )}

                      {showLabel && (
                        <g transform="translate(0, 16)">
                          <rect
                            x={-pillW / 2}
                            y="-8"
                            width={pillW}
                            height="16"
                            rx="8"
                            fill={isSelected || isQuizTarget || isQuizWrong ? '#0F172A' : '#FFFFFF'}
                            fillOpacity="0.96"
                            stroke={isSelected ? '#FFD65A' : '#CBD5E1'}
                            strokeWidth="1.2"
                          />
                          <text
                            textAnchor="middle"
                            y="3.5"
                            className={`font-display font-bold text-[9px] ${
                              isSelected || isQuizTarget || isQuizWrong
                                ? 'fill-white'
                                : 'fill-slate-800'
                            }`}
                          >
                            {shortLabel}
                          </text>
                        </g>
                      )}
                    </g>
                  );
                })}
            </g>
          </svg>

          {/* Flying Airplane Overlay during Travel Animation */}
          <AnimatePresence>
            {travelOriginCoords && targetProjected && !reduceMotion && (
              <motion.div
                initial={{
                  left: `${((travelOriginCoords.x - vx) / vw) * 100}%`,
                  top: `${((travelOriginCoords.y - vy) / vh) * 100}%`,
                  scale: 0.75,
                  opacity: 0,
                }}
                animate={{
                  left: `${((targetProjected.x - vx) / vw) * 100}%`,
                  top: `${((targetProjected.y - vy) / vh) * 100}%`,
                  scale: [0.95, 1.35, 1],
                  opacity: 1,
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.2, ease: 'easeInOut' }}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none"
              >
                <div className="bg-[#FF9D50] text-white p-2.5 rounded-full shadow-xl border-2 border-white">
                  <Plane className="w-6 h-6" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Legend (Explore Mode) */}
      {mode === 'explore' && (
        <div className="absolute bottom-3 left-3 z-20 bg-white/95 px-3 py-1.5 rounded-2xl shadow-md border border-sky-100 flex flex-wrap items-center gap-3 text-[11px] font-bold text-slate-700 pointer-events-none">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FFE17D] border border-slate-400" />
            Belum Dikunjungi
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#4CD18D] border border-emerald-700" />
            Dikunjungi
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF9D50] border border-amber-900" />
            Dipilih
          </span>
        </div>
      )}
    </div>
  );
};
