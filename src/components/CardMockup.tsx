"use client";

import { useState } from "react";

type Props = { finish?: "gold" | "silver" | "black"; name?: string; interactive?: boolean };

export function CardMockup({ finish = "gold", name = "SIZNING ISMINGIZ", interactive = false }: Props) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  return (
    <div className="card-shell" aria-label={`${finish} rangli metall karta maketi`} onPointerMove={(event) => {
      if (!interactive) return;
      const bounds = event.currentTarget.getBoundingClientRect();
      setTilt({ x: (event.clientY - bounds.top - bounds.height / 2) / 22, y: (bounds.left + bounds.width / 2 - event.clientX) / 22 });
    }} onPointerLeave={() => setTilt({ x: 0, y: 0 })}>
      <div className={`metal-card finish-${finish}${interactive ? " is-interactive" : ""}`} style={interactive ? { transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` } : undefined}>
        <div className="card-topline"><span>KHOREZM</span><span className="card-mark">خ</span></div>
        <div className="card-pattern" aria-hidden="true">
          <svg viewBox="0 0 180 120" fill="none">
            <path d="M90 8 108 35 140 25 130 56 166 70 130 83 140 112 108 103 90 116 72 103 40 112 50 83 14 70 50 56 40 25 72 35 90 8Z" stroke="currentColor" strokeWidth="1.2"/>
            <path d="M90 25 102 49 128 58 108 75 112 99 90 85 68 99 72 75 52 58 78 49 90 25Z" stroke="currentColor" strokeWidth="1"/>
            <circle cx="90" cy="64" r="17" stroke="currentColor" strokeWidth="1"/><circle cx="90" cy="64" r="4" fill="currentColor"/>
          </svg>
        </div>
        <div className="card-name">{name || "SIZNING ISMINGIZ"}</div>
        <div className="card-bottomline"><span>HAND-FINISHED METAL</span><span className="card-serial">01 / KH</span></div>
      </div>
    </div>
  );
}
