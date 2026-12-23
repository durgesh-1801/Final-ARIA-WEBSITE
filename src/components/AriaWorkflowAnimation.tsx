import React, { useEffect, useId, useRef, useState } from 'react';

type ScenarioId = 'normal' | 'uncertain' | 'high';

const SCENARIOS: { id: ScenarioId; label: string; startSec: number; holdSec: number }[] = [
  { id: 'normal', label: 'Normal', startSec: 0, holdSec: 4.8 },
  { id: 'uncertain', label: 'Uncertain', startSec: 6, holdSec: 10.8 },
  { id: 'high', label: 'High risk', startSec: 12, holdSec: 16.8 },
];

const TOTAL_DURATION_SEC = 18;

const DESKTOP_LAYOUT = {
  input: {
    x: 24,
    w: 296,
    h: 72,
    startY: 64,
    gap: 16,
  },
  gauge: {
    x: 384,
    y: 64,
    w: 344,
    h: 192,
  },
  connector: {
    endpointSpacing: 24,
    turnRatio: [0.25, 0.44, 0.63, 0.81] as const,
  },
} as const;

const DESKTOP_INPUT_CONNECTORS = ([0, 1, 2, 3] as const).map((i) => {
  const { input, gauge, connector } = DESKTOP_LAYOUT;
  const sourceX = input.x + input.w;
  const sourceY = input.startY + i * (input.h + input.gap) + input.h / 2;
  const targetX = gauge.x;
  const firstTargetY = gauge.y + (gauge.h - 3 * connector.endpointSpacing) / 2;
  const targetY = firstTargetY + i * connector.endpointSpacing;
  const turnX = Math.round(sourceX + (targetX - sourceX) * connector.turnRatio[i]);
  const d =
    sourceY === targetY
      ? `M ${sourceX} ${sourceY} L ${targetX} ${targetY}`
      : `M ${sourceX} ${sourceY} L ${turnX} ${sourceY} L ${turnX} ${targetY} L ${targetX} ${targetY}`;
  return {
    id: `desktop-conn-${i + 1}`,
    laneClass: `aria-conn-${i + 1}`,
    packetDelayOffset: i * -0.12,
    sourceX,
    sourceY,
    turnX,
    targetX,
    targetY,
    d,
  };
});

const MOBILE_LAYOUT = {
  input: {
    x: 16,
    w: 280,
    h: 56,
    startY: 40,
    gap: 8,
  },
  gauge: {
    x: 16,
    y: 320,
    w: 312,
    h: 160,
  },
  railXs: [322, 314, 306] as const,
} as const;

const MOBILE_INPUT_CONNECTORS = ([0, 1, 2, 3] as const).map((i) => {
  const { input, gauge, railXs } = MOBILE_LAYOUT;
  const cardTop = input.startY + i * (input.h + input.gap);
  if (i === 3) {
    const sourceX = input.x + input.w / 2;
    const sourceY = cardTop + input.h;
    const targetX = sourceX;
    const targetY = gauge.y;
    return {
      id: `mobile-conn-${i + 1}`,
      laneClass: `aria-conn-${i + 1}`,
      packetDelayOffset: i * -0.12,
      targetX,
      targetY,
      d: `M ${sourceX} ${sourceY} L ${targetX} ${targetY}`,
    };
  }
  const sourceX = input.x + input.w;
  const sourceY = cardTop + input.h / 2;
  const targetX = railXs[i];
  const targetY = gauge.y;
  return {
    id: `mobile-conn-${i + 1}`,
    laneClass: `aria-conn-${i + 1}`,
    packetDelayOffset: i * -0.12,
    targetX,
    targetY,
    d: `M ${sourceX} ${sourceY} L ${targetX} ${sourceY} L ${targetX} ${targetY}`,
  };
});

const SIMULATION_CSS = `
  .aria-sim-root {
    --aria-ease: cubic-bezier(0.4, 0, 0.2, 1);
  }

  /* Gauge needle: -58deg (Low) -> 0deg (Medium) -> +58deg (High) */
  @keyframes ariaNeedleLoop {
    0%, 4% { transform: rotate(-58deg); }
    12%, 31% { transform: rotate(-52deg); }
    35%, 38% { transform: rotate(-52deg); }
    43%, 63% { transform: rotate(0deg); }
    67%, 70% { transform: rotate(0deg); }
    76%, 96% { transform: rotate(56deg); }
    100% { transform: rotate(-58deg); }
  }

  /* Gauge zone highlight */
  @keyframes ariaZoneLow {
    0%, 31% { opacity: 1; }
    33%, 100% { opacity: 0.35; }
  }
  @keyframes ariaZoneMed {
    0%, 33% { opacity: 0.35; }
    38%, 63% { opacity: 1; }
    66%, 100% { opacity: 0.35; }
  }
  @keyframes ariaZoneHigh {
    0%, 66% { opacity: 0.35; }
    72%, 97% { opacity: 1; }
    100% { opacity: 0.35; }
  }

  /* Scenario visibility blocks (smooth fade in, 1s+ hold, fade out before loop reset) */
  @keyframes ariaActNormal {
    0% { opacity: 0; transform: translateY(4px); }
    3%, 29% { opacity: 1; transform: translateY(0); }
    33%, 100% { opacity: 0; transform: translateY(-2px); }
  }
  @keyframes ariaActUncertain {
    0%, 33% { opacity: 0; transform: translateY(4px); }
    36%, 62% { opacity: 1; transform: translateY(0); }
    66%, 100% { opacity: 0; transform: translateY(-2px); }
  }
  @keyframes ariaActHigh {
    0%, 66% { opacity: 0; transform: translateY(4px); }
    69%, 96% { opacity: 1; transform: translateY(0); }
    100% { opacity: 0; transform: translateY(-2px); }
  }

  /* Input lane activity highlights (keep >= 0.78 opacity so text always meets WCAG AA) */
  @keyframes ariaLaneVoice {
    0%, 3% { opacity: 0.78; }
    6%, 28% { opacity: 0.96; }
    33%, 36% { opacity: 0.78; }
    39%, 62% { opacity: 1; }
    67%, 70% { opacity: 0.85; }
    73%, 96% { opacity: 1; }
    100% { opacity: 0.78; }
  }
  @keyframes ariaLaneAccel {
    0%, 4% { opacity: 0.78; }
    8%, 28% { opacity: 0.94; }
    33%, 68% { opacity: 0.78; }
    74%, 96% { opacity: 1; }
    100% { opacity: 0.78; }
  }
  @keyframes ariaLaneGyro {
    0%, 5% { opacity: 0.78; }
    10%, 28% { opacity: 0.94; }
    33%, 69% { opacity: 0.78; }
    76%, 96% { opacity: 1; }
    100% { opacity: 0.78; }
  }
  @keyframes ariaLaneContext {
    0%, 6% { opacity: 0.78; }
    12%, 28% { opacity: 0.94; }
    33%, 70% { opacity: 0.82; }
    78%, 96% { opacity: 1; }
    100% { opacity: 0.78; }
  }

  /* Line stroke draw animations (normalized via SVG pathLength=100) */
  @keyframes ariaDrawInputs {
    0% { stroke-dashoffset: 100; opacity: 0.3; }
    8%, 29% { stroke-dashoffset: 0; opacity: 0.75; }
    33% { stroke-dashoffset: 0; opacity: 0.45; }
    40%, 62% { stroke-dashoffset: 0; opacity: 0.75; }
    66% { stroke-dashoffset: 0; opacity: 0.45; }
    73%, 96% { stroke-dashoffset: 0; opacity: 0.85; }
    100% { stroke-dashoffset: 100; opacity: 0.3; }
  }

  /* Per-input full-length connector active highlight */
  @keyframes ariaConnVoice {
    0%, 3% { stroke-opacity: 0.45; stroke-width: 1.75; }
    6%, 28% { stroke-opacity: 0.8; stroke-width: 2; }
    33%, 36% { stroke-opacity: 0.45; stroke-width: 1.75; }
    39%, 62% { stroke-opacity: 1; stroke-width: 2.5; }
    67%, 70% { stroke-opacity: 0.55; stroke-width: 1.75; }
    73%, 96% { stroke-opacity: 1; stroke-width: 2.5; }
    100% { stroke-opacity: 0.45; stroke-width: 1.75; }
  }
  @keyframes ariaConnAccel {
    0%, 4% { stroke-opacity: 0.45; stroke-width: 1.75; }
    8%, 28% { stroke-opacity: 0.78; stroke-width: 2; }
    33%, 68% { stroke-opacity: 0.45; stroke-width: 1.75; }
    74%, 96% { stroke-opacity: 1; stroke-width: 2.5; }
    100% { stroke-opacity: 0.45; stroke-width: 1.75; }
  }
  @keyframes ariaConnGyro {
    0%, 5% { stroke-opacity: 0.45; stroke-width: 1.75; }
    10%, 28% { stroke-opacity: 0.78; stroke-width: 2; }
    33%, 69% { stroke-opacity: 0.45; stroke-width: 1.75; }
    76%, 96% { stroke-opacity: 1; stroke-width: 2.5; }
    100% { stroke-opacity: 0.45; stroke-width: 1.75; }
  }
  @keyframes ariaConnContext {
    0%, 6% { stroke-opacity: 0.45; stroke-width: 1.75; }
    12%, 28% { stroke-opacity: 0.78; stroke-width: 2; }
    33%, 70% { stroke-opacity: 0.55; stroke-width: 1.75; }
    78%, 96% { stroke-opacity: 1; stroke-width: 2.5; }
    100% { stroke-opacity: 0.45; stroke-width: 1.75; }
  }

  @keyframes ariaDrawBackend {
    0%, 71% { stroke-dashoffset: 100; opacity: 0.25; }
    77%, 96% { stroke-dashoffset: 0; opacity: 1; }
    100% { stroke-dashoffset: 100; opacity: 0.25; }
  }

  @keyframes ariaDrawAlerts {
    0%, 76% { stroke-dashoffset: 100; opacity: 0.25; }
    82%, 96% { stroke-dashoffset: 0; opacity: 1; }
    100% { stroke-dashoffset: 100; opacity: 0.25; }
  }

  /* Data packets traveling along full multi-segment connector paths */
  @keyframes ariaPacketPath {
    0%, 3% { offset-distance: 0%; opacity: 0; }
    6% { opacity: 1; }
    14% { offset-distance: 100%; opacity: 1; }
    16%, 33% { offset-distance: 100%; opacity: 0; }
    36% { offset-distance: 0%; opacity: 0; }
    39% { opacity: 1; }
    46% { offset-distance: 100%; opacity: 1; }
    48%, 67% { offset-distance: 100%; opacity: 0; }
    70% { offset-distance: 0%; opacity: 0; }
    72% { opacity: 1; }
    79% { offset-distance: 100%; opacity: 1; }
    81%, 100% { offset-distance: 100%; opacity: 0; }
  }

  @keyframes ariaPacketBackend {
    0%, 73% { transform: translateX(0px); opacity: 0; }
    75% { opacity: 1; }
    82% { transform: translateX(62px); opacity: 1; }
    84%, 100% { transform: translateX(62px); opacity: 0; }
  }

  @keyframes ariaPacketSos {
    0%, 74% { transform: translateX(0px); opacity: 0; }
    76% { opacity: 0.9; }
    86% { transform: translateX(440px); opacity: 0.9; }
    88%, 100% { transform: translateX(440px); opacity: 0; }
  }

  /* Phone Cancel tap highlight in Uncertain act */
  @keyframes ariaCancelTap {
    0%, 46% { opacity: 0.55; transform: scale(1); }
    49%, 55% { opacity: 1; transform: scale(1.04); }
    57%, 100% { opacity: 0.55; transform: scale(1); }
  }

  /* High-risk backend & alert card illumination (standby >= 0.72 for WCAG AA legibility) */
  @keyframes ariaBackendCard {
    0%, 72% { opacity: 0.72; }
    76%, 96% { opacity: 1; }
    100% { opacity: 0.72; }
  }
  @keyframes ariaAlert1 {
    0%, 77% { opacity: 0.72; transform: translateY(3px); }
    81%, 96% { opacity: 1; transform: translateY(0); }
    100% { opacity: 0.72; transform: translateY(0); }
  }
  @keyframes ariaAlert2 {
    0%, 78.5% { opacity: 0.72; transform: translateY(3px); }
    82.5%, 96% { opacity: 1; transform: translateY(0); }
    100% { opacity: 0.72; transform: translateY(0); }
  }
  @keyframes ariaAlert3 {
    0%, 80% { opacity: 0.72; transform: translateY(3px); }
    84%, 96% { opacity: 1; transform: translateY(0); }
    100% { opacity: 0.72; transform: translateY(0); }
  }

  .aria-anim-needle {
    transform-origin: 556px 180px;
    animation: ariaNeedleLoop 18s infinite var(--aria-ease);
  }
  .aria-anim-needle-mobile {
    transform-origin: 172px 426px;
    animation: ariaNeedleLoop 18s infinite var(--aria-ease);
  }
  .aria-zone-low { animation: ariaZoneLow 18s infinite var(--aria-ease); }
  .aria-zone-med { animation: ariaZoneMed 18s infinite var(--aria-ease); }
  .aria-zone-high { animation: ariaZoneHigh 18s infinite var(--aria-ease); }

  .aria-act-normal { animation: ariaActNormal 18s infinite var(--aria-ease); }
  .aria-act-uncertain { animation: ariaActUncertain 18s infinite var(--aria-ease); }
  .aria-act-high { animation: ariaActHigh 18s infinite var(--aria-ease); }

  .aria-lane-1 { animation: ariaLaneVoice 18s infinite var(--aria-ease); }
  .aria-lane-2 { animation: ariaLaneAccel 18s infinite var(--aria-ease); }
  .aria-lane-3 { animation: ariaLaneGyro 18s infinite var(--aria-ease); }
  .aria-lane-4 { animation: ariaLaneContext 18s infinite var(--aria-ease); }

  .aria-draw-in { stroke-dasharray: 100; animation: ariaDrawInputs 18s infinite var(--aria-ease); }
  .aria-conn-1 { stroke-dasharray: 100; animation: ariaDrawInputs 18s infinite var(--aria-ease), ariaConnVoice 18s infinite var(--aria-ease); }
  .aria-conn-2 { stroke-dasharray: 100; animation: ariaDrawInputs 18s infinite var(--aria-ease), ariaConnAccel 18s infinite var(--aria-ease); }
  .aria-conn-3 { stroke-dasharray: 100; animation: ariaDrawInputs 18s infinite var(--aria-ease), ariaConnGyro 18s infinite var(--aria-ease); }
  .aria-conn-4 { stroke-dasharray: 100; animation: ariaDrawInputs 18s infinite var(--aria-ease), ariaConnContext 18s infinite var(--aria-ease); }
  .aria-draw-be { stroke-dasharray: 100; animation: ariaDrawBackend 18s infinite var(--aria-ease); }
  .aria-draw-alerts { stroke-dasharray: 100; animation: ariaDrawAlerts 18s infinite var(--aria-ease); }

  .aria-pkt-path { offset-rotate: 0deg; animation: ariaPacketPath 18s infinite var(--aria-ease); }
  .aria-pkt-be { animation: ariaPacketBackend 18s infinite var(--aria-ease); }
  .aria-pkt-sos { animation: ariaPacketSos 18s infinite var(--aria-ease); }

  .aria-cancel-btn {
    transform-origin: 654px 329px;
    animation: ariaCancelTap 18s infinite var(--aria-ease);
  }
  .aria-be-card { animation: ariaBackendCard 18s infinite var(--aria-ease); }
  .aria-al-1 { animation: ariaAlert1 18s infinite var(--aria-ease); }
  .aria-al-2 { animation: ariaAlert2 18s infinite var(--aria-ease); }
  .aria-al-3 { animation: ariaAlert3 18s infinite var(--aria-ease); }

  .aria-sim-paused * {
    animation-play-state: paused !important;
  }

  /* Static overrides for prefers-reduced-motion or explicit static scenario inspection */
  .aria-sim-static * {
    animation: none !important;
  }
`;

export const AriaWorkflowAnimation: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const descId = useId();

  const [userPaused, setUserPaused] = useState(false);
  const [hoverOrFocusPaused, setHoverOrFocusPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [activeScenario, setActiveScenario] = useState<ScenarioId>('normal');
  const [staticScenario, setStaticScenario] = useState<ScenarioId | null>(null);
  const [loopEpoch, setLoopEpoch] = useState(0);
  const [seekOffsetSec, setSeekOffsetSec] = useState(0);
  const [announcement, setAnnouncement] = useState('');

  // Detect prefers-reduced-motion; default to static High-risk frame when enabled
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => {
      setReducedMotion(mq.matches);
      if (mq.matches) {
        setActiveScenario('high');
        setStaticScenario('high');
      } else {
        setStaticScenario(null);
      }
    };
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, []);

  // Pause off-screen via IntersectionObserver to save CPU
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const isPaused = userPaused || hoverOrFocusPaused || !inView || reducedMotion;

  // Keep active scenario chip synced while playing
  const elapsedRef = useRef(0);
  useEffect(() => {
    if (isPaused || staticScenario !== null) return;
    let last = performance.now();
    const timer = window.setInterval(() => {
      const now = performance.now();
      elapsedRef.current = (elapsedRef.current + (now - last) / 1000) % TOTAL_DURATION_SEC;
      last = now;
      const t = elapsedRef.current;
      const next: ScenarioId = t < 6 ? 'normal' : t < 12 ? 'uncertain' : 'high';
      setActiveScenario((prev) => (prev === next ? prev : next));
    }, 200);
    return () => window.clearInterval(timer);
  }, [isPaused, staticScenario]);

  const handleTogglePlay = () => {
    if (reducedMotion) return;
    if (staticScenario !== null) {
      // Resume continuous animation starting from the currently viewed scenario
      const match = SCENARIOS.find((s) => s.id === staticScenario) ?? SCENARIOS[0];
      elapsedRef.current = match.startSec;
      setSeekOffsetSec(-match.startSec);
      setStaticScenario(null);
      setLoopEpoch((n) => n + 1);
      setUserPaused(false);
      setAnnouncement(`Playing simulation from ${match.label} scenario.`);
      return;
    }
    setUserPaused((prev) => {
      const next = !prev;
      setAnnouncement(next ? 'Simulation paused.' : 'Simulation playing.');
      return next;
    });
  };

  const handleSelectScenario = (scenario: ScenarioId) => {
    const target = SCENARIOS.find((s) => s.id === scenario)!;
    setActiveScenario(scenario);
    elapsedRef.current = target.holdSec;

    // Show the chosen scenario cleanly at full opacity right away so clicking
    // while hovering/focusing never freezes the diagram mid-fade.
    setStaticScenario(scenario);
    setAnnouncement(`Showing ${target.label} scenario.`);
  };

  const handleFocus = (e: React.FocusEvent<HTMLDivElement>) => {
    // Only pause the diagram when focus moves directly inside the SVG/diagram area,
    // never when interacting with the scenario buttons.
    if (e.target.closest('[data-sim-controls]')) return;
    setHoverOrFocusPaused(true);
  };
  const handleBlur = (e: React.FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
      setHoverOrFocusPaused(false);
    }
  };

  const showStatic = reducedMotion || staticScenario !== null;
  const staticMode: ScenarioId = staticScenario ?? 'high';
  const staticNeedleAngle = staticMode === 'normal' ? -52 : staticMode === 'uncertain' ? 0 : 56;
  const delayStyle = showStatic ? undefined : { animationDelay: `${seekOffsetSec}s` };

  const isNormalVis = showStatic ? staticMode === 'normal' : true;
  const isUncertainVis = showStatic ? staticMode === 'uncertain' : true;
  const isHighVis = showStatic ? staticMode === 'high' : true;

  return (
    <div
      ref={containerRef}
      role="region"
      aria-labelledby={titleId}
      aria-describedby={descId}
      onFocus={handleFocus}
      onBlur={handleBlur}
      className="aria-sim-root w-full max-w-[1200px] mx-auto bg-[#161213] border border-[#3A2A2D] rounded-xl p-4 sm:p-6"
    >
      <style>{SIMULATION_CSS}</style>

      <h3 id={titleId} className="sr-only">
        ARIA Intelligent Pipeline Simulation
      </h3>
      <p id={descId} className="sr-only">
        Illustrative simulation showing four on-device inputs—Voice tagged AI/ML, Accelerometer and
        Gyroscope tagged Rule-based V1, and Context—feeding an on-device risk gauge with Low, Medium,
        and High zones and a device check-in prompt. A separate direct User triggers SOS path leads
        directly to incident creation. Three scenarios cycle in order: Normal activity continues
        monitoring; Uncertain triggers an Are you safe prompt where Cancel returns to monitoring;
        High risk crosses the boundary from On-device to ARIA backend, creating an incident and
        triggering emergency contact notification, push notification, and location sharing where
        permitted.
      </p>

      {/* Controls Bar */}
      <div data-sim-controls="true" className="flex flex-wrap items-center justify-between gap-3 mb-4 sm:mb-6">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Simulation scenarios">
          {SCENARIOS.map((s) => {
            const isActive = activeScenario === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => handleSelectScenario(s.id)}
                aria-pressed={isActive}
                className={`min-h-[44px] px-4 py-2 rounded-full font-heading font-medium text-[13px] sm:text-[14px] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB2B8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#161213] border cursor-pointer ${isActive
                  ? 'bg-[#49131C] border-[#FFB2B8]/70 text-[#F2EDE9]'
                  : 'bg-[#0C0A0B] border-[#3A2A2D] text-[#D8D3D0] hover:border-[#FFB2B8]/40 hover:text-[#F2EDE9]'
                  }`}
              >
                {s.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleTogglePlay}
          disabled={reducedMotion}
          aria-label={
            reducedMotion
              ? 'Static view enabled for reduced motion'
              : userPaused || staticScenario !== null
                ? 'Play simulation'
                : 'Pause simulation'
          }
          className={`min-h-[44px] min-w-[44px] px-4 py-2 rounded-full font-heading font-semibold text-[13px] sm:text-[14px] inline-flex items-center justify-center gap-2 border transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB2B8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#161213] ${reducedMotion
            ? 'bg-[#0C0A0B] border-[#3A2A2D] text-[#D8D3D0]/60 cursor-not-allowed'
            : 'bg-[#0C0A0B] border-[#3A2A2D] text-[#F2EDE9] hover:border-[#FFB2B8]/50 hover:bg-[#5C1A24]/30 cursor-pointer'
            }`}
        >
          <span className="material-symbols-outlined !text-[18px] leading-none text-[#FFB4B4]" aria-hidden="true">
            {userPaused || staticScenario !== null || reducedMotion ? 'play_arrow' : 'pause'}
          </span>
          <span>
            {reducedMotion
              ? 'Static (Reduced motion)'
              : userPaused || staticScenario !== null
                ? 'Play'
                : 'Pause'}
          </span>
        </button>
      </div>

      <div className="sr-only" aria-live="polite">
        {announcement}
      </div>

      {/* Desktop Horizontal Layout (1024px+ so labels never shrink below ~11px) */}
      <div
        key={`desktop-${loopEpoch}`}
        onMouseEnter={() => setHoverOrFocusPaused(true)}
        onMouseLeave={() => setHoverOrFocusPaused(false)}
        className={`hidden lg:block w-full ${showStatic ? 'aria-sim-static' : isPaused ? 'aria-sim-paused' : ''
          }`}
      >
        <svg
          viewBox="0 0 1200 520"
          className="w-full h-auto block"
          style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
          aria-hidden="true"
        >
          {/* Safe internal grid: x=24..1176, y=24..496 */}
          <rect x="0" y="0" width="1200" height="520" rx="12" fill="#161213" />

          {/* Column / Boundary Headers */}
          <text x="24" y="42" fill="#FFB4B4" fontSize="13" fontWeight="600" letterSpacing="1.4">
            INPUT SIGNALS
          </text>
          <text x="384" y="42" fill="#FFB4B4" fontSize="13" fontWeight="600" letterSpacing="1.4">
            DECISION CORE
          </text>
          <text x="744" y="42" fill="#FFB4B4" fillOpacity="0.85" fontSize="13" fontWeight="600" letterSpacing="1.4" textAnchor="end">
            ON-DEVICE
          </text>
          <text x="776" y="42" fill="#FFB4B4" fillOpacity="0.85" fontSize="13" fontWeight="600" letterSpacing="1.4">
            ARIA BACKEND
          </text>

          {/* Dashed Vertical Boundary: On-device | ARIA backend */}
          <line
            x1="760"
            y1="24"
            x2="760"
            y2="496"
            stroke="#FFB4B4"
            strokeOpacity="0.45"
            strokeWidth="1.5"
            strokeDasharray="6 6"
          />

          {/* Connector Lines: Inputs -> Risk Gauge (computed from DESKTOP_LAYOUT) */}
          <g fill="none" stroke="#FFB4B4" strokeLinecap="round" strokeLinejoin="round">
            {DESKTOP_INPUT_CONNECTORS.map((conn) => (
              <path
                key={conn.id}
                d={conn.d}
                pathLength={100}
                className={showStatic ? undefined : conn.laneClass}
                strokeWidth={showStatic ? 1.75 : undefined}
                strokeOpacity={showStatic ? 0.75 : undefined}
                style={delayStyle}
              />
            ))}
          </g>

          {/* Gauge left-edge endpoint dots */}
          <g fill="#FFB4B4">
            {DESKTOP_INPUT_CONNECTORS.map((conn) => (
              <circle
                key={`${conn.id}-dot`}
                cx={conn.targetX}
                cy={conn.targetY}
                r="4"
                fillOpacity={showStatic ? 0.9 : 0.85}
              />
            ))}
          </g>

          {/* Data Packets along full Input Connector paths */}
          {!showStatic && (
            <g fill="#FFB4B4">
              {DESKTOP_INPUT_CONNECTORS.map((conn) => (
                <circle
                  key={`${conn.id}-pkt`}
                  cx="0"
                  cy="0"
                  r="3.5"
                  className="aria-pkt-path"
                  style={{
                    offsetPath: `path("${conn.d}")`,
                    animationDelay: `${seekOffsetSec + conn.packetDelayOffset}s`,
                  }}
                />
              ))}
            </g>
          )}

          {/* 4 Input Lanes (positioned from DESKTOP_LAYOUT.input) */}
          <g className={showStatic ? undefined : 'aria-lane-1'} style={delayStyle}>
            <rect
              x={DESKTOP_LAYOUT.input.x}
              y={DESKTOP_LAYOUT.input.startY}
              width={DESKTOP_LAYOUT.input.w}
              height={DESKTOP_LAYOUT.input.h}
              rx="12"
              fill="#0C0A0B"
              stroke="#3A2A2D"
              strokeWidth="1.25"
            />
            <text x={DESKTOP_LAYOUT.input.x + 16} y={DESKTOP_LAYOUT.input.startY + 28} fill="#F2EDE9" fontSize="15" fontWeight="600">Voice</text>
            <rect x={DESKTOP_LAYOUT.input.x + 200} y={DESKTOP_LAYOUT.input.startY + 12} width="80" height="24" rx="12" fill="#5C1A24" fillOpacity="0.45" stroke="#FFB4B4" strokeOpacity="0.45" strokeWidth="1" />
            <text x={DESKTOP_LAYOUT.input.x + 240} y={DESKTOP_LAYOUT.input.startY + 28} fill="#FFB4B4" fontSize="13" fontWeight="600" textAnchor="middle">AI/ML</text>
            <text x={DESKTOP_LAYOUT.input.x + 16} y={DESKTOP_LAYOUT.input.startY + 54} fill="#D8D3D0" fontSize="13" style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}>
              Audio &amp; distress cues
            </text>
          </g>

          <g className={showStatic ? undefined : 'aria-lane-2'} style={delayStyle}>
            <rect
              x={DESKTOP_LAYOUT.input.x}
              y={DESKTOP_LAYOUT.input.startY + (DESKTOP_LAYOUT.input.h + DESKTOP_LAYOUT.input.gap)}
              width={DESKTOP_LAYOUT.input.w}
              height={DESKTOP_LAYOUT.input.h}
              rx="12"
              fill="#0C0A0B"
              stroke="#3A2A2D"
              strokeWidth="1.25"
            />
            <text x={DESKTOP_LAYOUT.input.x + 16} y={DESKTOP_LAYOUT.input.startY + (DESKTOP_LAYOUT.input.h + DESKTOP_LAYOUT.input.gap) + 28} fill="#F2EDE9" fontSize="15" fontWeight="600">Accelerometer</text>
            <rect x={DESKTOP_LAYOUT.input.x + 152} y={DESKTOP_LAYOUT.input.startY + (DESKTOP_LAYOUT.input.h + DESKTOP_LAYOUT.input.gap) + 12} width="128" height="24" rx="12" fill="#5C1A24" fillOpacity="0.45" stroke="#FFB4B4" strokeOpacity="0.45" strokeWidth="1" />
            <text x={DESKTOP_LAYOUT.input.x + 216} y={DESKTOP_LAYOUT.input.startY + (DESKTOP_LAYOUT.input.h + DESKTOP_LAYOUT.input.gap) + 28} fill="#FFB4B4" fontSize="13" fontWeight="500" textAnchor="middle">Rule-based (V1)</text>
            <text x={DESKTOP_LAYOUT.input.x + 16} y={DESKTOP_LAYOUT.input.startY + (DESKTOP_LAYOUT.input.h + DESKTOP_LAYOUT.input.gap) + 54} fill="#D8D3D0" fontSize="13" style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}>
              Sudden motion &amp; impact
            </text>
          </g>

          <g className={showStatic ? undefined : 'aria-lane-3'} style={delayStyle}>
            <rect
              x={DESKTOP_LAYOUT.input.x}
              y={DESKTOP_LAYOUT.input.startY + 2 * (DESKTOP_LAYOUT.input.h + DESKTOP_LAYOUT.input.gap)}
              width={DESKTOP_LAYOUT.input.w}
              height={DESKTOP_LAYOUT.input.h}
              rx="12"
              fill="#0C0A0B"
              stroke="#3A2A2D"
              strokeWidth="1.25"
            />
            <text x={DESKTOP_LAYOUT.input.x + 16} y={DESKTOP_LAYOUT.input.startY + 2 * (DESKTOP_LAYOUT.input.h + DESKTOP_LAYOUT.input.gap) + 28} fill="#F2EDE9" fontSize="15" fontWeight="600">Gyroscope</text>
            <rect x={DESKTOP_LAYOUT.input.x + 152} y={DESKTOP_LAYOUT.input.startY + 2 * (DESKTOP_LAYOUT.input.h + DESKTOP_LAYOUT.input.gap) + 12} width="128" height="24" rx="12" fill="#5C1A24" fillOpacity="0.45" stroke="#FFB4B4" strokeOpacity="0.45" strokeWidth="1" />
            <text x={DESKTOP_LAYOUT.input.x + 216} y={DESKTOP_LAYOUT.input.startY + 2 * (DESKTOP_LAYOUT.input.h + DESKTOP_LAYOUT.input.gap) + 28} fill="#FFB4B4" fontSize="13" fontWeight="500" textAnchor="middle">Rule-based (V1)</text>
            <text x={DESKTOP_LAYOUT.input.x + 16} y={DESKTOP_LAYOUT.input.startY + 2 * (DESKTOP_LAYOUT.input.h + DESKTOP_LAYOUT.input.gap) + 54} fill="#D8D3D0" fontSize="13" style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}>
              Rotation &amp; orientation
            </text>
          </g>

          <g className={showStatic ? undefined : 'aria-lane-4'} style={delayStyle}>
            <rect
              x={DESKTOP_LAYOUT.input.x}
              y={DESKTOP_LAYOUT.input.startY + 3 * (DESKTOP_LAYOUT.input.h + DESKTOP_LAYOUT.input.gap)}
              width={DESKTOP_LAYOUT.input.w}
              height={DESKTOP_LAYOUT.input.h}
              rx="12"
              fill="#0C0A0B"
              stroke="#3A2A2D"
              strokeWidth="1.25"
            />
            <text x={DESKTOP_LAYOUT.input.x + 16} y={DESKTOP_LAYOUT.input.startY + 3 * (DESKTOP_LAYOUT.input.h + DESKTOP_LAYOUT.input.gap) + 28} fill="#F2EDE9" fontSize="15" fontWeight="600">Context</text>
            <text x={DESKTOP_LAYOUT.input.x + 16} y={DESKTOP_LAYOUT.input.startY + 3 * (DESKTOP_LAYOUT.input.h + DESKTOP_LAYOUT.input.gap) + 54} fill="#D8D3D0" fontSize="13" style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}>
              Device state &amp; recent activity
            </text>
          </g>

          {/* Direct User Triggers SOS Box & Path (y=424..488) */}
          <rect x="24" y="424" width="296" height="64" rx="12" fill="#49131C" fillOpacity="0.55" stroke="#FFB4B4" strokeOpacity="0.45" strokeWidth="1.25" />
          <text x="40" y="452" fill="#F2EDE9" fontSize="14" fontWeight="600">User triggers SOS</text>
          <text x="40" y="474" fill="#D8D3D0" fontSize="13" style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}>
            Direct manual escalation path
          </text>

          {/* Direct SOS Path routing cleanly below Phone Card (y=456) and up the x=776 channel */}
          <path
            d="M 320 456 L 776 456 L 776 136 L 792 136"
            fill="none"
            stroke="#FFB4B4"
            strokeOpacity="0.65"
            strokeWidth="1.75"
            strokeDasharray="5 4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="472" y="442" width="168" height="24" rx="12" fill="#161213" stroke="#3A2A2D" strokeWidth="1" />
          <text x="556" y="458" fill="#FFB4B4" fontSize="13" fontWeight="500" textAnchor="middle">
            Direct to incident
          </text>
          {!showStatic && (
            <circle cx="320" cy="456" r="3.5" fill="#FFB4B4" className="aria-pkt-sos" style={delayStyle} />
          )}

          {/* Decision Core Top: Risk Gauge Card (positioned from DESKTOP_LAYOUT.gauge) */}
          <rect
            x={DESKTOP_LAYOUT.gauge.x}
            y={DESKTOP_LAYOUT.gauge.y}
            width={DESKTOP_LAYOUT.gauge.w}
            height={DESKTOP_LAYOUT.gauge.h}
            rx="14"
            fill="#0C0A0B"
            stroke="#3A2A2D"
            strokeWidth="1.25"
          />
          <text x="400" y="88" fill="#FFB4B4" fontSize="13" fontWeight="600" letterSpacing="1">
            RISK GAUGE
          </text>

          {/* 3-Zone Gauge Arc (Low / Medium / High, no numbers) */}
          <g fill="none" strokeWidth="10" strokeLinecap="round">
            {/* Low Zone */}
            <path
              d="M 484 180 A 72 72 0 0 1 520 118"
              stroke="#5C1A24"
              className={showStatic ? undefined : 'aria-zone-low'}
              opacity={showStatic ? (staticMode === 'normal' ? 1 : 0.35) : undefined}
              style={delayStyle}
            />
            {/* Medium Zone */}
            <path
              d="M 528 114 A 72 72 0 0 1 584 114"
              stroke="#B84B59"
              className={showStatic ? undefined : 'aria-zone-med'}
              opacity={showStatic ? (staticMode === 'uncertain' ? 1 : 0.35) : undefined}
              style={delayStyle}
            />
            {/* High Zone */}
            <path
              d="M 592 118 A 72 72 0 0 1 628 180"
              stroke="#FFB4B4"
              className={showStatic ? undefined : 'aria-zone-high'}
              opacity={showStatic ? (staticMode === 'high' ? 1 : 0.35) : undefined}
              style={delayStyle}
            />
          </g>

          {/* Gauge Zone Labels */}
          <text x="462" y="182" fill="#D8D3D0" fontSize="13" fontWeight="500" textAnchor="end">
            Low
          </text>
          <text x="556" y="98" fill="#D8D3D0" fontSize="13" fontWeight="500" textAnchor="middle">
            Medium
          </text>
          <text x="650" y="182" fill="#FFB4B4" fontSize="13" fontWeight="600" textAnchor="start">
            High
          </text>

          {/* Gauge Needle */}
          <g
            className={showStatic ? undefined : 'aria-anim-needle'}
            style={
              showStatic
                ? { transform: `rotate(${staticNeedleAngle}deg)`, transformOrigin: '556px 180px' }
                : delayStyle
            }
          >
            <line x1="556" y1="180" x2="556" y2="122" stroke="#F2EDE9" strokeWidth="3" strokeLinecap="round" />
            <circle cx="556" cy="180" r="6" fill="#FFB4B4" />
          </g>

          {/* Dedicated Outcome Text Box inside Risk Gauge Card (non-overlapping acts) */}
          <rect x="400" y="204" width="312" height="36" rx="8" fill="#161213" stroke="#3A2A2D" strokeWidth="1" />
          {isNormalVis && (
            <text
              x="556"
              y="227"
              fill="#F2EDE9"
              fontSize="13"
              fontWeight="500"
              textAnchor="middle"
              className={showStatic ? undefined : 'aria-act-normal'}
              style={delayStyle}
            >
              Normal activity: continue monitoring.
            </text>
          )}
          {isUncertainVis && (
            <text
              x="556"
              y="227"
              fill="#FFB4B4"
              fontSize="13"
              fontWeight="500"
              textAnchor="middle"
              className={showStatic ? undefined : 'aria-act-uncertain'}
              style={delayStyle}
            >
              Uncertain signal: checking with user.
            </text>
          )}
          {isHighVis && (
            <text
              x="556"
              y="227"
              fill="#FFB4B4"
              fontSize="13"
              fontWeight="600"
              textAnchor="middle"
              className={showStatic ? undefined : 'aria-act-high'}
              style={delayStyle}
            >
              High risk: escalating to ARIA backend.
            </text>
          )}

          {/* Decision Core Bottom: On-Device Phone Prompt Card (x=384..728, y=272..400) */}
          <rect x="384" y="272" width="344" height="128" rx="14" fill="#0C0A0B" stroke="#3A2A2D" strokeWidth="1.25" />
          <text x="400" y="296" fill="#FFB4B4" fontSize="13" fontWeight="600" letterSpacing="1">
            ON-DEVICE PHONE CHECK-IN
          </text>

          {/* Normal standby phone message */}
          {isNormalVis && (
            <g className={showStatic ? undefined : 'aria-act-normal'} style={delayStyle}>
              <text x="400" y="336" fill="#D8D3D0" fontSize="14" fontWeight="500">
                No prompt needed
              </text>
              <text x="400" y="362" fill="#D8D3D0" fontSize="13" style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}>
                Signals remain within normal baseline
              </text>
            </g>
          )}

          {/* Uncertain phone check-in ("Are you safe?" + Cancel) */}
          {isUncertainVis && (
            <g className={showStatic ? undefined : 'aria-act-uncertain'} style={delayStyle}>
              <text x="400" y="335" fill="#F2EDE9" fontSize="16" fontWeight="600">
                Are you safe?
              </text>
              <g className={showStatic ? undefined : 'aria-cancel-btn'} style={delayStyle}>
                <rect x="600" y="312" width="108" height="34" rx="17" fill="#5C1A24" stroke="#FFB4B4" strokeWidth="1.25" />
                <text x="654" y="334" fill="#F2EDE9" fontSize="13" fontWeight="600" textAnchor="middle">
                  Cancel
                </text>
              </g>
              <text x="400" y="366" fill="#D8D3D0" fontSize="12.5" style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}>
                Tap Cancel → monitor · No response → escalate
              </text>
            </g>
          )}

          {/* High risk phone forwarding */}
          {isHighVis && (
            <g className={showStatic ? undefined : 'aria-act-high'} style={delayStyle}>
              <text x="400" y="332" fill="#F2EDE9" fontSize="15" fontWeight="600">
                Escalation confirmed
              </text>
              <text x="400" y="358" fill="#D8D3D0" fontSize="13" style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}>
                Forwarding incident to ARIA backend
              </text>
            </g>
          )}

          {/* Connector crossing On-device | ARIA backend boundary (x=728 -> x=792 at y=112) */}
          <path
            d="M 728 112 L 792 112"
            pathLength={100}
            fill="none"
            stroke="#FFB4B4"
            strokeWidth="2"
            strokeLinecap="round"
            className="aria-draw-be"
            style={delayStyle}
          />
          {!showStatic && (
            <circle cx="728" cy="112" r="4" fill="#FFB4B4" className="aria-pkt-be" style={delayStyle} />
          )}

          {/* Backend: Incident Created Card (x=792..1176, y=64..160) */}
          <g
            className={showStatic ? undefined : 'aria-be-card'}
            opacity={showStatic ? (staticMode === 'high' ? 1 : 0.35) : undefined}
            style={delayStyle}
          >
            <rect x="792" y="64" width="384" height="96" rx="14" fill="#49131C" stroke="#FFB4B4" strokeOpacity="0.65" strokeWidth="1.5" />
            <rect x="792" y="64" width="6" height="96" rx="3" fill="#FFB4B4" />
            <text x="816" y="102" fill="#F2EDE9" fontSize="17" fontWeight="600">
              Incident created
            </text>
            <text x="816" y="130" fill="#D8D3D0" fontSize="13" style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}>
              Triggered by high-risk signals or direct SOS
            </text>
          </g>

          {/* Backend Vertical Bus -> 3 Alerts */}
          <g fill="none" stroke="#FFB4B4" strokeOpacity="0.7" strokeWidth="1.75" strokeLinecap="round">
            <path pathLength={100} className="aria-draw-alerts" style={delayStyle} d="M 808 160 L 808 412" />
            <path pathLength={100} className="aria-draw-alerts" style={delayStyle} d="M 808 236 L 824 236" />
            <path pathLength={100} className="aria-draw-alerts" style={delayStyle} d="M 808 324 L 824 324" />
            <path pathLength={100} className="aria-draw-alerts" style={delayStyle} d="M 808 412 L 824 412" />
          </g>

          {/* Alert 1: Emergency contact notification (x=824..1176, y=200..272) */}
          <g
            className={showStatic ? undefined : 'aria-al-1'}
            opacity={showStatic ? (staticMode === 'high' ? 1 : 0.35) : undefined}
            style={delayStyle}
          >
            <rect x="824" y="200" width="352" height="72" rx="12" fill="#0C0A0B" stroke="#5C1A24" strokeWidth="1.5" />
            <circle cx="848" cy="236" r="12" fill="#5C1A24" fillOpacity="0.6" />
            <circle cx="848" cy="236" r="5" fill="#FFB4B4" />
            <text x="872" y="230" fill="#F2EDE9" fontSize="14" fontWeight="600">
              Emergency contact notification
            </text>
            <text x="872" y="252" fill="#D8D3D0" fontSize="13" style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}>
              Alerts trusted contacts with context
            </text>
          </g>

          {/* Alert 2: Push notification (x=824..1176, y=288..360) */}
          <g
            className={showStatic ? undefined : 'aria-al-2'}
            opacity={showStatic ? (staticMode === 'high' ? 1 : 0.35) : undefined}
            style={delayStyle}
          >
            <rect x="824" y="288" width="352" height="72" rx="12" fill="#0C0A0B" stroke="#5C1A24" strokeWidth="1.5" />
            <circle cx="848" cy="324" r="12" fill="#5C1A24" fillOpacity="0.6" />
            <circle cx="848" cy="324" r="5" fill="#FFB4B4" />
            <text x="872" y="318" fill="#F2EDE9" fontSize="14" fontWeight="600">
              Push notification
            </text>
            <text x="872" y="340" fill="#D8D3D0" fontSize="13" style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}>
              Live status delivered to device
            </text>
          </g>

          {/* Alert 3: Location sharing where permitted (x=824..1176, y=376..448) */}
          <g
            className={showStatic ? undefined : 'aria-al-3'}
            opacity={showStatic ? (staticMode === 'high' ? 1 : 0.35) : undefined}
            style={delayStyle}
          >
            <rect x="824" y="376" width="352" height="72" rx="12" fill="#0C0A0B" stroke="#5C1A24" strokeWidth="1.5" />
            <circle cx="848" cy="412" r="12" fill="#5C1A24" fillOpacity="0.6" />
            <circle cx="848" cy="412" r="5" fill="#FFB4B4" />
            <text x="872" y="406" fill="#F2EDE9" fontSize="14" fontWeight="600">
              Location sharing (where permitted)
            </text>
            <text x="872" y="428" fill="#D8D3D0" fontSize="13" style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}>
              Shared only when permission is granted
            </text>
          </g>
        </svg>
      </div>

      {/* Mobile Vertical Layout (below 768px) */}
      <div
        key={`mobile-${loopEpoch}`}
        onMouseEnter={() => setHoverOrFocusPaused(true)}
        onMouseLeave={() => setHoverOrFocusPaused(false)}
        className={`lg:hidden w-full ${showStatic ? 'aria-sim-static' : isPaused ? 'aria-sim-paused' : ''
          }`}
      >
        <svg
          viewBox="0 0 344 920"
          className="w-full h-auto block"
          style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
          aria-hidden="true"
        >
          <rect x="0" y="0" width="344" height="920" rx="12" fill="#161213" />

          {/* Section: ON-DEVICE */}
          <text x="16" y="28" fill="#FFB4B4" fontSize="14" fontWeight="600" letterSpacing="1.2">
            ON-DEVICE • INPUTS
          </text>

          {/* 4 Input Lanes stacked vertically (positioned from MOBILE_LAYOUT) */}
          <g className={showStatic ? undefined : 'aria-lane-1'} style={delayStyle}>
            <rect x={MOBILE_LAYOUT.input.x} y={MOBILE_LAYOUT.input.startY} width={MOBILE_LAYOUT.input.w} height={MOBILE_LAYOUT.input.h} rx="10" fill="#0C0A0B" stroke="#3A2A2D" strokeWidth="1.25" />
            <text x={MOBILE_LAYOUT.input.x + 12} y={MOBILE_LAYOUT.input.startY + 24} fill="#F2EDE9" fontSize="15" fontWeight="600">Voice</text>
            <rect x={MOBILE_LAYOUT.input.x + 196} y={MOBILE_LAYOUT.input.startY + 8} width="72" height="22" rx="11" fill="#5C1A24" fillOpacity="0.45" stroke="#FFB4B4" strokeOpacity="0.45" />
            <text x={MOBILE_LAYOUT.input.x + 232} y={MOBILE_LAYOUT.input.startY + 23} fill="#FFB4B4" fontSize="13" fontWeight="600" textAnchor="middle">AI/ML</text>
            <text x={MOBILE_LAYOUT.input.x + 12} y={MOBILE_LAYOUT.input.startY + 44} fill="#D8D3D0" fontSize="13">Audio &amp; distress cues</text>
          </g>

          <g className={showStatic ? undefined : 'aria-lane-2'} style={delayStyle}>
            <rect x={MOBILE_LAYOUT.input.x} y={MOBILE_LAYOUT.input.startY + (MOBILE_LAYOUT.input.h + MOBILE_LAYOUT.input.gap)} width={MOBILE_LAYOUT.input.w} height={MOBILE_LAYOUT.input.h} rx="10" fill="#0C0A0B" stroke="#3A2A2D" strokeWidth="1.25" />
            <text x={MOBILE_LAYOUT.input.x + 12} y={MOBILE_LAYOUT.input.startY + (MOBILE_LAYOUT.input.h + MOBILE_LAYOUT.input.gap) + 24} fill="#F2EDE9" fontSize="15" fontWeight="600">Accelerometer</text>
            <rect x={MOBILE_LAYOUT.input.x + 150} y={MOBILE_LAYOUT.input.startY + (MOBILE_LAYOUT.input.h + MOBILE_LAYOUT.input.gap) + 8} width="118" height="22" rx="11" fill="#5C1A24" fillOpacity="0.45" stroke="#FFB4B4" strokeOpacity="0.45" />
            <text x={MOBILE_LAYOUT.input.x + 209} y={MOBILE_LAYOUT.input.startY + (MOBILE_LAYOUT.input.h + MOBILE_LAYOUT.input.gap) + 23} fill="#FFB4B4" fontSize="13" fontWeight="500" textAnchor="middle">Rule-based (V1)</text>
            <text x={MOBILE_LAYOUT.input.x + 12} y={MOBILE_LAYOUT.input.startY + (MOBILE_LAYOUT.input.h + MOBILE_LAYOUT.input.gap) + 44} fill="#D8D3D0" fontSize="13">Sudden motion &amp; impact</text>
          </g>

          <g className={showStatic ? undefined : 'aria-lane-3'} style={delayStyle}>
            <rect x={MOBILE_LAYOUT.input.x} y={MOBILE_LAYOUT.input.startY + 2 * (MOBILE_LAYOUT.input.h + MOBILE_LAYOUT.input.gap)} width={MOBILE_LAYOUT.input.w} height={MOBILE_LAYOUT.input.h} rx="10" fill="#0C0A0B" stroke="#3A2A2D" strokeWidth="1.25" />
            <text x={MOBILE_LAYOUT.input.x + 12} y={MOBILE_LAYOUT.input.startY + 2 * (MOBILE_LAYOUT.input.h + MOBILE_LAYOUT.input.gap) + 24} fill="#F2EDE9" fontSize="15" fontWeight="600">Gyroscope</text>
            <rect x={MOBILE_LAYOUT.input.x + 150} y={MOBILE_LAYOUT.input.startY + 2 * (MOBILE_LAYOUT.input.h + MOBILE_LAYOUT.input.gap) + 8} width="118" height="22" rx="11" fill="#5C1A24" fillOpacity="0.45" stroke="#FFB4B4" strokeOpacity="0.45" />
            <text x={MOBILE_LAYOUT.input.x + 209} y={MOBILE_LAYOUT.input.startY + 2 * (MOBILE_LAYOUT.input.h + MOBILE_LAYOUT.input.gap) + 23} fill="#FFB4B4" fontSize="13" fontWeight="500" textAnchor="middle">Rule-based (V1)</text>
            <text x={MOBILE_LAYOUT.input.x + 12} y={MOBILE_LAYOUT.input.startY + 2 * (MOBILE_LAYOUT.input.h + MOBILE_LAYOUT.input.gap) + 44} fill="#D8D3D0" fontSize="13">Rotation &amp; orientation</text>
          </g>

          <g className={showStatic ? undefined : 'aria-lane-4'} style={delayStyle}>
            <rect x={MOBILE_LAYOUT.input.x} y={MOBILE_LAYOUT.input.startY + 3 * (MOBILE_LAYOUT.input.h + MOBILE_LAYOUT.input.gap)} width={MOBILE_LAYOUT.input.w} height={MOBILE_LAYOUT.input.h} rx="10" fill="#0C0A0B" stroke="#3A2A2D" strokeWidth="1.25" />
            <text x={MOBILE_LAYOUT.input.x + 12} y={MOBILE_LAYOUT.input.startY + 3 * (MOBILE_LAYOUT.input.h + MOBILE_LAYOUT.input.gap) + 24} fill="#F2EDE9" fontSize="15" fontWeight="600">Context</text>
            <text x={MOBILE_LAYOUT.input.x + 12} y={MOBILE_LAYOUT.input.startY + 3 * (MOBILE_LAYOUT.input.h + MOBILE_LAYOUT.input.gap) + 44} fill="#D8D3D0" fontSize="13">Device state &amp; recent activity</text>
          </g>

          {/* All 4 Mobile Input Connectors -> Risk Gauge Top Edge */}
          <g fill="none" stroke="#FFB4B4" strokeLinecap="round" strokeLinejoin="round">
            {MOBILE_INPUT_CONNECTORS.map((conn) => (
              <path
                key={conn.id}
                d={conn.d}
                pathLength={100}
                className={showStatic ? undefined : conn.laneClass}
                strokeWidth={showStatic ? 1.75 : undefined}
                strokeOpacity={showStatic ? 0.75 : undefined}
                style={delayStyle}
              />
            ))}
          </g>
          <g fill="#FFB4B4">
            {MOBILE_INPUT_CONNECTORS.map((conn) => (
              <circle key={`${conn.id}-dot`} cx={conn.targetX} cy={conn.targetY} r="3.5" fillOpacity="0.85" />
            ))}
          </g>
          {!showStatic && (
            <g fill="#FFB4B4">
              {MOBILE_INPUT_CONNECTORS.map((conn) => (
                <circle
                  key={`${conn.id}-pkt`}
                  cx="0"
                  cy="0"
                  r="3"
                  className="aria-pkt-path"
                  style={{
                    offsetPath: `path("${conn.d}")`,
                    animationDelay: `${seekOffsetSec + conn.packetDelayOffset}s`,
                  }}
                />
              ))}
            </g>
          )}

          {/* Mobile Risk Gauge Card (positioned from MOBILE_LAYOUT.gauge) */}
          <rect
            x={MOBILE_LAYOUT.gauge.x}
            y={MOBILE_LAYOUT.gauge.y}
            width={MOBILE_LAYOUT.gauge.w}
            height={MOBILE_LAYOUT.gauge.h}
            rx="12"
            fill="#0C0A0B"
            stroke="#3A2A2D"
            strokeWidth="1.25"
          />
          <text x="28" y="344" fill="#FFB4B4" fontSize="13" fontWeight="600" letterSpacing="1">
            RISK GAUGE
          </text>

          <g fill="none" strokeWidth="9" strokeLinecap="round">
            <path
              d="M 112 426 A 60 60 0 0 1 142 374"
              stroke="#5C1A24"
              className={showStatic ? undefined : 'aria-zone-low'}
              opacity={showStatic ? (staticMode === 'normal' ? 1 : 0.35) : undefined}
              style={delayStyle}
            />
            <path
              d="M 149 370 A 60 60 0 0 1 195 370"
              stroke="#B84B59"
              className={showStatic ? undefined : 'aria-zone-med'}
              opacity={showStatic ? (staticMode === 'uncertain' ? 1 : 0.35) : undefined}
              style={delayStyle}
            />
            <path
              d="M 202 374 A 60 60 0 0 1 232 426"
              stroke="#FFB4B4"
              className={showStatic ? undefined : 'aria-zone-high'}
              opacity={showStatic ? (staticMode === 'high' ? 1 : 0.35) : undefined}
              style={delayStyle}
            />
          </g>

          <text x="98" y="428" fill="#D8D3D0" fontSize="13" fontWeight="500" textAnchor="end">Low</text>
          <text x="172" y="356" fill="#D8D3D0" fontSize="13" fontWeight="500" textAnchor="middle">Medium</text>
          <text x="246" y="428" fill="#FFB4B4" fontSize="13" fontWeight="600" textAnchor="start">High</text>

          <g
            className={showStatic ? undefined : 'aria-anim-needle-mobile'}
            style={
              showStatic
                ? { transform: `rotate(${staticNeedleAngle}deg)`, transformOrigin: '172px 426px' }
                : delayStyle
            }
          >
            <line x1="172" y1="426" x2="172" y2="376" stroke="#F2EDE9" strokeWidth="2.75" strokeLinecap="round" />
            <circle cx="172" cy="426" r="5.5" fill="#FFB4B4" />
          </g>

          <rect x="28" y="438" width="288" height="32" rx="8" fill="#161213" stroke="#3A2A2D" />
          {isNormalVis && (
            <text x="172" y="458" fill="#F2EDE9" fontSize="13" fontWeight="500" textAnchor="middle" className={showStatic ? undefined : 'aria-act-normal'} style={delayStyle}>
              Normal activity: continue monitoring.
            </text>
          )}
          {isUncertainVis && (
            <text x="172" y="458" fill="#FFB4B4" fontSize="13" fontWeight="500" textAnchor="middle" className={showStatic ? undefined : 'aria-act-uncertain'} style={delayStyle}>
              Uncertain signal: checking with user.
            </text>
          )}
          {isHighVis && (
            <text x="172" y="458" fill="#FFB4B4" fontSize="13" fontWeight="600" textAnchor="middle" className={showStatic ? undefined : 'aria-act-high'} style={delayStyle}>
              High risk: escalating to backend.
            </text>
          )}

          {/* Mobile Phone Check-in Card (y=492..588) */}
          <rect x="16" y="492" width="312" height="96" rx="12" fill="#0C0A0B" stroke="#3A2A2D" strokeWidth="1.25" />
          <text x="28" y="514" fill="#FFB4B4" fontSize="13" fontWeight="600" letterSpacing="1">
            PHONE CHECK-IN
          </text>
          {isNormalVis && (
            <text x="28" y="546" fill="#D8D3D0" fontSize="14" className={showStatic ? undefined : 'aria-act-normal'} style={delayStyle}>
              Monitoring silently on-device
            </text>
          )}
          {isUncertainVis && (
            <g className={showStatic ? undefined : 'aria-act-uncertain'} style={delayStyle}>
              <text x="28" y="544" fill="#F2EDE9" fontSize="15" fontWeight="600">Are you safe?</text>
              <rect x="228" y="522" width="84" height="32" rx="16" fill="#5C1A24" stroke="#FFB4B4" strokeWidth="1.25" />
              <text x="270" y="543" fill="#F2EDE9" fontSize="13" fontWeight="600" textAnchor="middle">Cancel</text>
              <text x="28" y="574" fill="#D8D3D0" fontSize="12">Cancel → monitor · No response → escalate</text>
            </g>
          )}
          {isHighVis && (
            <text x="28" y="546" fill="#F2EDE9" fontSize="14" fontWeight="500" className={showStatic ? undefined : 'aria-act-high'} style={delayStyle}>
              Escalating incident to ARIA backend
            </text>
          )}

          {/* Direct SOS path pill (y=600..644) */}
          <rect x="16" y="600" width="312" height="44" rx="10" fill="#49131C" fillOpacity="0.55" stroke="#FFB4B4" strokeOpacity="0.45" />
          <text x="28" y="627" fill="#F2EDE9" fontSize="14" fontWeight="600">User triggers SOS</text>
          <text x="316" y="627" fill="#FFB4B4" fontSize="13" fontWeight="500" textAnchor="end">Direct path</text>

          {/* Horizontal Dashed Boundary: On-device / ARIA backend (y=664) */}
          <line x1="16" y1="664" x2="328" y2="664" stroke="#FFB4B4" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="6 6" />
          <text x="16" y="684" fill="#FFB4B4" fontSize="13" fontWeight="600" letterSpacing="1.2">
            ARIA BACKEND
          </text>

          {/* Backend Incident Created (y=696..760) */}
          <g
            className={showStatic ? undefined : 'aria-be-card'}
            opacity={showStatic ? (staticMode === 'high' ? 1 : 0.35) : undefined}
            style={delayStyle}
          >
            <rect x="16" y="696" width="312" height="64" rx="12" fill="#49131C" stroke="#FFB4B4" strokeOpacity="0.65" strokeWidth="1.5" />
            <rect x="16" y="696" width="5" height="64" rx="2.5" fill="#FFB4B4" />
            <text x="32" y="724" fill="#F2EDE9" fontSize="16" fontWeight="600">Incident created</text>
            <text x="32" y="746" fill="#D8D3D0" fontSize="13">High risk or direct SOS</text>
          </g>

          {/* 3 Alert Rows (y=772..904) */}
          <g
            className={showStatic ? undefined : 'aria-al-1'}
            opacity={showStatic ? (staticMode === 'high' ? 1 : 0.35) : undefined}
            style={delayStyle}
          >
            <rect x="16" y="772" width="312" height="40" rx="10" fill="#0C0A0B" stroke="#5C1A24" strokeWidth="1.25" />
            <circle cx="34" cy="792" r="4.5" fill="#FFB4B4" />
            <text x="48" y="797" fill="#F2EDE9" fontSize="14" fontWeight="500">Emergency contact notification</text>
          </g>

          <g
            className={showStatic ? undefined : 'aria-al-2'}
            opacity={showStatic ? (staticMode === 'high' ? 1 : 0.35) : undefined}
            style={delayStyle}
          >
            <rect x="16" y="820" width="312" height="40" rx="10" fill="#0C0A0B" stroke="#5C1A24" strokeWidth="1.25" />
            <circle cx="34" cy="840" r="4.5" fill="#FFB4B4" />
            <text x="48" y="845" fill="#F2EDE9" fontSize="14" fontWeight="500">Push notification</text>
          </g>

          <g
            className={showStatic ? undefined : 'aria-al-3'}
            opacity={showStatic ? (staticMode === 'high' ? 1 : 0.35) : undefined}
            style={delayStyle}
          >
            <rect x="16" y="868" width="312" height="40" rx="10" fill="#0C0A0B" stroke="#5C1A24" strokeWidth="1.25" />
            <circle cx="34" cy="888" r="4.5" fill="#FFB4B4" />
            <text x="48" y="893" fill="#F2EDE9" fontSize="14" fontWeight="500">Location sharing (where permitted)</text>
          </g>
        </svg>
      </div>

      {/* Caption */}
      <p className="mt-4 text-center font-body text-[13px] text-[#D8D3D0]/80">
        Illustrative simulation, not live data.
      </p>
    </div>
  );
};

export default AriaWorkflowAnimation;
