import { useRef, type KeyboardEvent, type MouseEvent, type ReactNode } from "react";

import { BASE_COORDS, type Coords } from "@/data/location";
import { useLanguage } from "@/i18n/LanguageContext";
import { cn } from "@/lib/utils";

/*
 * Simulated map – a static SVG street plan around the simulated GPS position.
 * The prototype has no map provider; 1 SVG unit ≈ 0.00002° ≈ 2.2 m.
 */
const SIZE = 400;
const CENTER = SIZE / 2;
const DEG_PER_UNIT = 0.00002;
const METRES_PER_UNIT = 2.2;

export function coordsToPoint({ lat, lng }: Coords) {
  return {
    x: CENTER + (lng - BASE_COORDS.lng) / DEG_PER_UNIT,
    y: CENTER - (lat - BASE_COORDS.lat) / DEG_PER_UNIT,
  };
}

export function pointToCoords(x: number, y: number): Coords {
  return {
    lat: BASE_COORDS.lat - (y - CENTER) * DEG_PER_UNIT,
    lng: BASE_COORDS.lng + (x - CENTER) * DEG_PER_UNIT,
  };
}

const ROADS = [
  "M-20 120 L180 40 L420 -10",
  "M-20 260 C80 250 140 300 220 230 S360 170 420 150",
  "M60 -20 L140 130 L250 330 L300 420",
  "M330 -20 L280 120 L180 260 L120 420",
  "M-20 360 L150 330 L250 360 L420 330",
  "M240 40 L420 90",
  "M20 150 L60 230",
];

const BUILDINGS = [
  "M20 30 L90 10 L110 70 L40 90 Z",
  "M200 80 L260 60 L280 110 L220 130 Z",
  "M300 200 L360 180 L380 240 L320 260 Z",
  "M150 160 L200 140 L230 200 L180 220 Z",
  "M20 290 L80 280 L90 320 L30 330 Z",
  "M300 290 L370 280 L380 310 L310 320 Z",
];

interface SimulatedMapProps {
  coords: Coords | null;
  accuracy: number | null;
  zoom?: number;
  /** When provided, clicking the map (or arrow keys) moves the pin there. */
  onPick?: (coords: Coords, via: "pointer" | "keyboard") => void;
  className?: string;
  children?: ReactNode;
}

export function SimulatedMap({
  coords,
  accuracy,
  zoom = 1,
  onPick,
  className,
  children,
}: SimulatedMapProps) {
  const { t } = useLanguage();
  const label = t.location.mapLabel;
  const groupRef = useRef<SVGGElement>(null);
  const pin = coords ? coordsToPoint(coords) : null;
  const focus = pin ?? { x: CENTER, y: CENTER };
  const accuracyRadius = accuracy ? Math.max(24, accuracy / METRES_PER_UNIT) : 0;

  function handleClick(event: MouseEvent<SVGSVGElement>) {
    if (!onPick || !groupRef.current) return;
    const matrix = groupRef.current.getScreenCTM();
    if (!matrix) return;
    const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
    onPick(pointToCoords(point.x, point.y), "pointer");
  }

  // Keyboard alternative to tapping: arrow keys move the pin by ~20 m.
  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (!onPick) return;
    const step = 9 / zoom;
    const delta: Record<string, [number, number]> = {
      ArrowUp: [0, -step],
      ArrowDown: [0, step],
      ArrowLeft: [-step, 0],
      ArrowRight: [step, 0],
    };
    const move = delta[event.key];
    if (!move) return;
    event.preventDefault();
    onPick(pointToCoords(focus.x + move[0], focus.y + move[1]), "keyboard");
  }

  return (
    <div className={cn("relative overflow-hidden bg-[#e7eaee]", className)}>
      <div
        className="absolute inset-0 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:ring-inset"
        {...(onPick
          ? {
              role: "application",
              tabIndex: 0,
              "aria-label": `${label}. ${t.location.mapKeyboardHint}`,
              onKeyDown: handleKeyDown,
            }
          : { role: "img", "aria-label": label })}
      >
        <svg
          viewBox={`0 0 ${SIZE} ${SIZE}`}
          preserveAspectRatio="xMidYMid slice"
          className={cn("absolute inset-0 size-full", onPick && "cursor-crosshair")}
          onClick={handleClick}
          aria-hidden="true"
        >
          <g
            ref={groupRef}
            transform={`translate(${focus.x} ${focus.y}) scale(${zoom}) translate(${-focus.x} ${-focus.y})`}
          >
            <rect x={-SIZE} y={-SIZE} width={SIZE * 3} height={SIZE * 3} fill="#e7eaee" />
            {BUILDINGS.map((d) => (
              <path key={d} d={d} fill="#dadee4" stroke="#c3c8cf" strokeWidth={1.5} />
            ))}
            {ROADS.map((d) => (
              <path
                key={`o${d}`}
                d={d}
                fill="none"
                stroke="#b5bcc6"
                strokeWidth={20}
                strokeLinecap="round"
              />
            ))}
            {ROADS.map((d) => (
              <path
                key={d}
                d={d}
                fill="none"
                stroke="#ffffff"
                strokeWidth={16}
                strokeLinecap="round"
              />
            ))}

            {pin && (
              <g transform={`translate(${pin.x} ${pin.y})`}>
                {accuracyRadius > 0 && (
                  <>
                    <circle
                      r={accuracyRadius}
                      fill="rgba(26,127,69,0.08)"
                      stroke="#5fb383"
                      strokeWidth={2 / zoom}
                    />
                    <circle
                      r={accuracyRadius * 1.4}
                      fill="none"
                      stroke="#a5d6b8"
                      strokeWidth={1.5 / zoom}
                    />
                  </>
                )}
                <g transform={`scale(${1 / zoom})`}>
                  <circle r={9} fill="#fff" stroke="#1f2328" strokeWidth={3} />
                  <circle r={4} fill="#1f2328" />
                  <path
                    d="M0 -16 C-6 -24 -14 -30 -14 -40 A14 14 0 0 1 14 -40 C14 -30 6 -24 0 -16 Z"
                    fill="#1f2328"
                  />
                  <circle cy={-40} r={5.5} fill="#fff" />
                </g>
              </g>
            )}
          </g>
        </svg>
      </div>
      {children}
    </div>
  );
}
