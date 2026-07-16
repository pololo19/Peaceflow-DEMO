"use client";

import Image from "next/image";
import { angleForScore, arcPath, polarPoint } from "@/lib/polar";

const CX = 100;
const CY = 100;
const RING_R = 82;
const RING_WIDTH = 14;
const NEEDLE_LEN = 68;

interface CompassDialProps {
  value: number; // 0-100, either live score or countdown progress*100
  centerBig: string;
  centerSmall: string;
  centerTiny?: string;
  mode?: "score" | "countdown";
  showNeedle?: boolean;
  dim?: boolean;
}

export function CompassDial({ value, centerBig, centerSmall, centerTiny, mode = "score", showNeedle = true, dim = false }: CompassDialProps) {
  const needleAngle = angleForScore(value);
  const tip = polarPoint(CX, CY, NEEDLE_LEN, needleAngle);
  const tail = polarPoint(CX, CY, 12, needleAngle + 180);

  return (
    <div className={`relative aspect-square w-full transition-opacity duration-500 ${dim ? "opacity-40" : "opacity-100"}`}>
      {mode === "score" && (
        <Image
          src="/compass-kompass.png"
          alt=""
          fill
          sizes="(max-width: 480px) 90vw, 400px"
          className="rounded-full object-cover drop-shadow-[0_10px_40px_rgba(0,0,0,0.55)]"
          priority
        />
      )}

      <svg viewBox="0 0 200 200" className={`relative h-full w-full ${mode === "countdown" ? "drop-shadow-[0_10px_40px_rgba(0,0,0,0.55)]" : ""}`}>
        <defs>
          <radialGradient id="bezel" cx="35%" cy="30%" r="75%">
            <stop offset="0%" stopColor="#5a4530" />
            <stop offset="55%" stopColor="#3a2c1c" />
            <stop offset="100%" stopColor="#241a10" />
          </radialGradient>
          <radialGradient id="face" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#1c130b" stopOpacity="0.97" />
            <stop offset="65%" stopColor="#1c130b" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#1c130b" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="needleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f4f4f4" />
            <stop offset="100%" stopColor="#9a9a9a" />
          </linearGradient>
        </defs>

        {mode === "countdown" && (
          <>
            <circle cx={CX} cy={CY} r={98} fill="url(#bezel)" />
            <circle cx={CX} cy={CY} r={98} fill="none" stroke="#000" strokeOpacity="0.35" strokeWidth="1" />
            <circle cx={CX} cy={CY} r={RING_R} stroke="#2c2418" strokeWidth={RING_WIDTH} fill="none" />
            <path
              d={arcPath(CX, CY, RING_R, 180, 180 + value * 3.6)}
              stroke="#3f8fd6"
              strokeWidth={RING_WIDTH}
              strokeLinecap="round"
              fill="none"
            />
            <circle cx={CX} cy={CY} r={62} fill="#120d08" stroke="#000" strokeOpacity="0.4" strokeWidth="1" />
          </>
        )}

        {/* Blend patch over the image's baked-in readout so our live text sits cleanly */}
        {mode === "score" && <circle cx={CX} cy={CY} r={30} fill="url(#face)" />}

        {/* Needle */}
        {showNeedle && (
          <g>
            <line x1={tail.x} y1={tail.y} x2={tip.x} y2={tip.y} stroke="url(#needleGrad)" strokeWidth={2.6} strokeLinecap="round" />
            <circle cx={CX} cy={CY} r={5.5} fill="#c9c9c9" stroke="#3a3a3a" strokeWidth="1" />
          </g>
        )}

        {/* Center readout */}
        <text x={CX} y={97} fill="#f3ead9" fontSize="30" fontWeight="600" textAnchor="middle" fontFamily="var(--font-sans)">
          {centerBig}
        </text>
        <text x={CX} y={114} fill="#a99b82" fontSize="8" textAnchor="middle">
          {centerSmall}
        </text>
        {centerTiny && (
          <text x={CX} y={124} fill="#8a7c66" fontSize="7" textAnchor="middle">
            {centerTiny}
          </text>
        )}
      </svg>
    </div>
  );
}
