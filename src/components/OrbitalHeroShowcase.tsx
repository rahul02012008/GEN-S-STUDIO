import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { buildGmailUrl, formatINR, PC_BUILDS } from '../data/studioData';
import { StudioImage } from './StudioImage';

interface OrbitalHeroShowcaseProps {
  onSelectBuild: (buildId: string) => void;
}

const FEATURED_ORBIT_IDS = [
  'gs-studio-x99',
  'gs-tensor-dual-4090',
  'gs-apex-4080s',
  'gs-render-tower',
  'gs-inference-mini-24g',
  'gs-fleet-enterprise',
];

const ORBIT_RADIUS_PCT = 40;
const AUTO_SPEED_DEG_PER_SEC = 7.5;

function normalizeDeg(deg: number): number {
  return ((deg % 360) + 360) % 360;
}

function shortestDeltaDeg(from: number, to: number): number {
  return ((to - from + 540) % 360) - 180;
}

export const OrbitalHeroShowcase: React.FC<OrbitalHeroShowcaseProps> = ({ onSelectBuild }) => {
  const orbitBuilds = useMemo(() => {
    const mapped = FEATURED_ORBIT_IDS.map((id) => PC_BUILDS.find((b) => b.id === id)).filter(
      (b): b is (typeof PC_BUILDS)[number] => Boolean(b)
    );
    return mapped.length === 6 ? mapped : PC_BUILDS.slice(0, 6);
  }, []);

  const stepDeg = 360 / orbitBuilds.length;

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(() => {
    if (typeof window === 'undefined') return true;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [isHovering, setIsHovering] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const tickRingRef = useRef<HTMLDivElement | null>(null);
  const nodeInnerRefs = useRef<Array<HTMLSpanElement | null>>([]);

  const angleRef = useRef(0);
  const targetAngleRef = useRef<number | null>(null);
  const dragVelocityRef = useRef(0);
  const dragStateRef = useRef<{
    active: boolean;
    pointerId: number;
    startPointerAngle: number;
    lastPointerAngle: number;
    lastTime: number;
    moved: boolean;
  }>({
    active: false,
    pointerId: -1,
    startPointerAngle: 0,
    lastPointerAngle: 0,
    lastTime: 0,
    moved: false,
  });

  const applyTransforms = useCallback((deg: number) => {
    if (ringRef.current) {
      ringRef.current.style.transform = `rotate(${deg}deg)`;
    }
    if (tickRingRef.current) {
      tickRingRef.current.style.transform = `rotate(${-deg * 0.4}deg)`;
    }
    for (let i = 0; i < nodeInnerRefs.current.length; i += 1) {
      const el = nodeInnerRefs.current[i];
      if (el) {
        el.style.transform = `rotate(${-deg}deg)`;
      }
    }
  }, []);

  const getIndexAtTop = useCallback(
    (deg: number) => {
      const raw = Math.round(normalizeDeg(-deg) / stepDeg) % orbitBuilds.length;
      return raw;
    },
    [orbitBuilds.length, stepDeg]
  );

  const focusIndex = useCallback(
    (index: number) => {
      const wrapped = ((index % orbitBuilds.length) + orbitBuilds.length) % orbitBuilds.length;
      setActiveIndex(wrapped);
      const desiredMod = normalizeDeg(-wrapped * stepDeg);
      const delta = shortestDeltaDeg(normalizeDeg(angleRef.current), desiredMod);
      targetAngleRef.current = angleRef.current + delta;
    },
    [orbitBuilds.length, stepDeg]
  );

  useEffect(() => {
    let rafId = 0;
    let lastTs = performance.now();

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setIsPlaying(false);
    }

    const tick = (ts: number) => {
      const dt = Math.min((ts - lastTs) / 1000, 0.05);
      lastTs = ts;

      if (!dragStateRef.current.active) {
        if (targetAngleRef.current !== null) {
          const diff = targetAngleRef.current - angleRef.current;
          if (Math.abs(diff) < 0.25) {
            angleRef.current = targetAngleRef.current;
            targetAngleRef.current = null;
          } else {
            angleRef.current += diff * Math.min(1, dt * 8.5);
          }
          applyTransforms(angleRef.current);
        } else if (Math.abs(dragVelocityRef.current) > 0.3) {
          angleRef.current += dragVelocityRef.current * dt;
          dragVelocityRef.current *= Math.pow(0.08, dt);
          applyTransforms(angleRef.current);
          const nextIdx = getIndexAtTop(angleRef.current);
          setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
        } else if (isPlaying && !isHovering && !reducedMotion) {
          angleRef.current += AUTO_SPEED_DEG_PER_SEC * dt;
          applyTransforms(angleRef.current);
          const nextIdx = getIndexAtTop(angleRef.current);
          setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    applyTransforms(angleRef.current);
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [applyTransforms, getIndexAtTop, isHovering, isPlaying]);

  const getPointerAngleDeg = (clientX: number, clientY: number) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return 0;
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    return (Math.atan2(clientY - cy, clientX - cx) * 180) / Math.PI;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    targetAngleRef.current = null;
    dragVelocityRef.current = 0;
    const pAngle = getPointerAngleDeg(e.clientX, e.clientY);
    dragStateRef.current = {
      active: true,
      pointerId: e.pointerId,
      startPointerAngle: pAngle,
      lastPointerAngle: pAngle,
      lastTime: performance.now(),
      moved: false,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.active || dragStateRef.current.pointerId !== e.pointerId) return;
    const now = performance.now();
    const pAngle = getPointerAngleDeg(e.clientX, e.clientY);
    const delta = shortestDeltaDeg(dragStateRef.current.lastPointerAngle, pAngle);
    const totalDelta = shortestDeltaDeg(dragStateRef.current.startPointerAngle, pAngle);

    if (Math.abs(totalDelta) > 4) {
      dragStateRef.current.moved = true;
    }

    if (dragStateRef.current.moved) {
      angleRef.current += delta;
      const dt = Math.max((now - dragStateRef.current.lastTime) / 1000, 0.008);
      dragVelocityRef.current = delta / dt;
      applyTransforms(angleRef.current);
      const nextIdx = getIndexAtTop(angleRef.current);
      setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
    }

    dragStateRef.current.lastPointerAngle = pAngle;
    dragStateRef.current.lastTime = now;
  };

  const handlePointerEnd = () => {
    if (!dragStateRef.current.active) return;
    dragStateRef.current.active = false;
    setIsDragging(false);
  };

  const activeBuild = orbitBuilds[activeIndex] ?? orbitBuilds[0];

  const heroGmailUrl = buildGmailUrl(
    `Custom Workflow Quote: ${activeBuild.shortName} (INR)`,
    `Hello Gen S Studio,\n\nI'd like a custom PC build recommendation and INR quotation starting from ${activeBuild.name} (${formatINR(
      activeBuild.basePriceInr
    )}).`
  );

  return (
    <section
      aria-label="Interactive custom PC showcase"
      className="bg-plum text-white rounded-3xl p-6 sm:p-8 lg:p-10 border-2 border-ink grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center overflow-hidden"
    >
      {/* Left Column: Editorial Hero Copy, Active Rig Readout & Controls */}
      <div className="lg:col-span-6 flex flex-col gap-6">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold text-volt tracking-wide">
          <span>Custom PC Atelier</span>
          <span aria-hidden="true">·</span>
          <span>India (₹)</span>
          <span aria-hidden="true">·</span>
          <span>Direct Quote</span>
        </div>

        <div>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold leading-[1.08] tracking-tight text-white">
            Tell us what you create. We’ll quote the exact rig.
          </h1>
          <p className="text-sm sm:text-[15px] leading-relaxed text-white/90 mt-4 max-w-lg">
            Spin the showcase to compare flagship AI towers, compact gaming rigs, and silent studio
            workstations. Our engineers reply in Gmail or Messages within 4 hours.
          </p>
        </div>

        {/* Dynamic Primary Actions */}
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={heroGmailUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-full bg-coral text-white border-2 border-ink text-sm font-bold hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
          >
            Start Quote in Gmail
          </a>
          <a
            href={`/builds/${activeBuild.id}`}
            onClick={(e) => {
              e.preventDefault();
              onSelectBuild(activeBuild.id);
            }}
            className="px-6 py-3 rounded-full bg-cream text-ink border-2 border-ink text-sm font-bold hover:bg-volt transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <span>Configure {activeBuild.shortName}</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
        </div>

        {/* Active Spotlight Spec Strip & Orbit Controls */}
        <div className="pt-5 border-t border-white/25 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="min-w-0">
            <div className="text-xs font-semibold text-volt">
              {activeBuild.category} · {activeBuild.buildTime}
            </div>
            <div className="font-display text-xl sm:text-2xl font-bold text-white mt-0.5 flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
              <span>{activeBuild.name}</span>
              <span className="text-signal tabular-nums text-lg sm:text-xl">
                {formatINR(activeBuild.basePriceInr)}
              </span>
            </div>
            <p className="text-xs text-white/80 mt-1 truncate max-w-md">
              {activeBuild.summarySpecs}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0" role="group" aria-label="Showcase controls">
            <button
              type="button"
              onClick={() => focusIndex(activeIndex - 1)}
              aria-label="Show previous PC build"
              className="w-10 h-10 rounded-full bg-cream/15 text-white border border-white/40 hover:bg-volt hover:text-ink hover:border-ink transition-colors flex items-center justify-center cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-label={isPlaying ? 'Pause showcase rotation' : 'Resume showcase rotation'}
              aria-pressed={!isPlaying}
              className="w-10 h-10 rounded-full bg-volt text-ink border-2 border-ink hover:bg-signal transition-colors flex items-center justify-center cursor-pointer"
            >
              {isPlaying ? (
                <Pause className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Play className="w-4 h-4 ml-0.5" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={() => focusIndex(activeIndex + 1)}
              aria-label="Show next PC build"
              className="w-10 h-10 rounded-full bg-cream/15 text-white border border-white/40 hover:bg-volt hover:text-ink hover:border-ink transition-colors flex items-center justify-center cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Right Column: Interactive Round Orbital PC Stage */}
      <div className="lg:col-span-6 flex flex-col items-center gap-3">
        <div
          ref={stageRef}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => {
            setIsHovering(false);
            handlePointerEnd();
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          className={`relative w-full max-w-[330px] sm:max-w-[430px] lg:max-w-[460px] aspect-square mx-auto select-none touch-none ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          {/* Outer Circular Track Rail (passes behind satellite PCs) */}
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] rounded-full border-2 border-white/30 pointer-events-none"
          />

          {/* Inner Architectural Dashed Dial Ring (counter-rotates subtly) */}
          <div
            ref={tickRingRef}
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[65%] h-[65%] rounded-full border border-dashed border-volt/70 pointer-events-none"
          />

          {/* Subtle Radial Accent Halo behind centerpiece */}
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[56%] h-[56%] rounded-full bg-ink/25 pointer-events-none"
          />

          {/* Top Focus Marker Triangle */}
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-0 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-volt border-2 border-ink z-20 pointer-events-none"
          />

          {/* Orbiting Ring of 6 Upright Round PC Thumbnails */}
          <div ref={ringRef} className="absolute inset-0 will-change-transform z-10">
            {orbitBuilds.map((build, idx) => {
              const angleRad = ((idx * stepDeg - 90) * Math.PI) / 180;
              const leftPct = 50 + ORBIT_RADIUS_PCT * Math.cos(angleRad);
              const topPct = 50 + ORBIT_RADIUS_PCT * Math.sin(angleRad);
              const isActive = idx === activeIndex;

              return (
                <button
                  key={build.id}
                  type="button"
                  onClick={() => {
                    if (dragStateRef.current.moved) return;
                    focusIndex(idx);
                  }}
                  onFocus={() => {
                    setIsHovering(true);
                    focusIndex(idx);
                  }}
                  onBlur={() => setIsHovering(false)}
                  aria-label={`Spotlight ${build.name} (${formatINR(build.basePriceInr)})`}
                  aria-pressed={isActive}
                  style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 w-[18.5%] aspect-square rounded-full border-2 overflow-hidden transition-[border-color,box-shadow,scale] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-volt cursor-pointer ${
                    isActive
                      ? 'border-volt ring-2 ring-ink scale-110 z-20'
                      : 'border-ink bg-cream hover:border-volt hover:scale-105 opacity-95 hover:opacity-100'
                  }`}
                >
                  <span
                    ref={(el) => {
                      nodeInnerRefs.current[idx] = el;
                    }}
                    className="block w-full h-full will-change-transform"
                  >
                    <StudioImage
                      src={build.image}
                      alt={build.imageAlt}
                      loading={idx < 3 ? 'eager' : 'lazy'}
                      decoding={idx < 3 ? 'sync' : 'async'}
                      sizes="(max-width: 640px) 64px, 90px"
                      className="w-full h-full object-cover pointer-events-none"
                    />
                  </span>
                </button>
              );
            })}
          </div>

          {/* Center Focal Round PC Spotlight */}
          <a
            href={`/builds/${activeBuild.id}`}
            onClick={(e) => {
              e.preventDefault();
              if (dragStateRef.current.moved) return;
              onSelectBuild(activeBuild.id);
            }}
            aria-label={`Open configurator for ${activeBuild.name} starting at ${formatINR(
              activeBuild.basePriceInr
            )}`}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[52%] aspect-square rounded-full border-4 border-ink bg-cream overflow-hidden z-20 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-volt"
          >
            {orbitBuilds.map((build, idx) => {
              const isActive = idx === activeIndex;
              return (
                <StudioImage
                  key={build.id}
                  src={build.image}
                  alt={isActive ? `${build.name} — ${build.summarySpecs}` : ''}
                  aria-hidden={!isActive}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  decoding={idx === 0 ? 'sync' : 'async'}
                  fetchPriority={idx === 0 ? 'high' : 'auto'}
                  sizes="(max-width: 640px) 180px, 260px"
                  className={`absolute inset-0 w-full h-full object-cover transition-all duration-300 pointer-events-none ${
                    isActive
                      ? 'opacity-100 scale-100 group-hover:scale-105'
                      : 'opacity-0 scale-95'
                  }`}
                />
              );
            })}

            {/* Measured bottom contrast scrim for readable centerpiece label */}
            <div className="absolute inset-x-0 bottom-0 pt-8 pb-3.5 px-4 bg-gradient-to-t from-ink/90 via-ink/55 to-transparent flex flex-col items-center text-center pointer-events-none">
              <span className="font-display text-xs sm:text-sm font-bold text-white leading-tight truncate max-w-full">
                {activeBuild.shortName}
              </span>
              <span className="text-[11px] font-semibold text-volt tabular-nums mt-0.5">
                {formatINR(activeBuild.basePriceInr)}
              </span>
            </div>
          </a>
        </div>

        {/* Quiet unboxed interaction cue */}
        <p className="text-xs font-medium text-white/80 text-center">
          Drag the circle to spin · Click any PC to focus · Tap center to configure
        </p>
      </div>
    </section>
  );
};
