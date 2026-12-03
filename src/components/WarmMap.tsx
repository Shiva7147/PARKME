"use client";

import React, { useMemo, useRef, useState } from "react";
import { ParkingSpot } from "@/lib/types";
import { LocateFixed, Lock, Minus, Navigation, Plus, Zap } from "lucide-react";

interface WarmMapProps {
  spots: ParkingSpot[];
  selectedSpotId: string;
  onSelectSpot: (id: string) => void;
  heightClass?: string;
  compact?: boolean;
}

function projectToPercent(lat: number, lng: number) {
  const minLat = 12.905;
  const maxLat = 12.985;
  const minLng = 77.582;
  const maxLng = 77.652;

  const rawX = ((lng - minLng) / (maxLng - minLng)) * 72 + 14;
  const rawY = (1 - (lat - minLat) / (maxLat - minLat)) * 68 + 16;

  return {
    x: Math.min(86, Math.max(14, rawX)),
    y: Math.min(82, Math.max(18, rawY)),
  };
}

export function WarmMap({
  spots,
  selectedSpotId,
  onSelectSpot,
  heightClass = "h-[260px]",
  compact = false,
}: WarmMapProps) {
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const transformLayerRef = useRef<HTMLDivElement | null>(null);
  const panRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const dragRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  }>({ active: false, startX: 0, startY: 0, origX: 0, origY: 0 });

  const selectedSpot = useMemo(
    () => spots.find((s) => s.id === selectedSpotId) ?? spots[0],
    [spots, selectedSpotId]
  );

  const originPos = { x: 48, y: 66 };
  const targetPos = selectedSpot
    ? projectToPercent(selectedSpot.lat, selectedSpot.lng)
    : { x: 74, y: 28 };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button")) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      origX: panRef.current.x,
      origY: panRef.current.y,
    };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dx = Math.max(
      -100,
      Math.min(100, dragRef.current.origX + (e.clientX - dragRef.current.startX))
    );
    const dy = Math.max(
      -80,
      Math.min(80, dragRef.current.origY + (e.clientY - dragRef.current.startY))
    );
    panRef.current = { x: dx, y: dy };
    if (transformLayerRef.current) {
      transformLayerRef.current.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${zoom})`;
    }
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    setIsDragging(false);
    setPan(panRef.current);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <div
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      className={`relative w-full ${heightClass} overflow-hidden rounded-2xl border border-[#E5E4E0] bg-[#ECECE9] select-none touch-none cursor-grab active:cursor-grabbing`}
    >
      <div
        ref={transformLayerRef}
        className={`absolute inset-0 will-change-transform ${
          isDragging ? "" : "transition-transform duration-150 ease-out"
        }`}
        style={{
          transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
          transformOrigin: `${targetPos.x}% ${targetPos.y}%`,
        }}
      >
        <svg
          viewBox="0 0 600 380"
          className="w-full h-full object-cover"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <rect width="600" height="380" fill="#ECECE9" />

          {/* Architectural city blocks — pure neutral zinc/stone, zero green/blue */}
          <rect x="35" y="28" width="110" height="72" rx="8" fill="#E3E2DE" />
          <rect x="175" y="34" width="145" height="66" rx="8" fill="#E3E2DE" />
          <rect x="360" y="26" width="120" height="80" rx="8" fill="#E3E2DE" />
          <rect x="52" y="138" width="125" height="90" rx="8" fill="#E3E2DE" />
          <rect x="215" y="135" width="140" height="84" rx="8" fill="#E3E2DE" />
          <rect x="392" y="140" width="145" height="88" rx="8" fill="#E3E2DE" />
          <rect x="82" y="262" width="150" height="82" rx="8" fill="#E3E2DE" />
          <rect x="275" y="256" width="160" height="86" rx="8" fill="#E3E2DE" />

          {/* Minor streets */}
          <path
            d="M0 70 H600 M0 165 H600 M0 275 H600 M95 0 V380 M265 0 V380 M445 0 V380"
            stroke="#F7F7F5"
            strokeWidth="5"
          />

          {/* Arterial avenues */}
          <path
            d="M0 118 Q 210 105, 380 122 T 600 110"
            stroke="#FFFFFF"
            strokeWidth="12"
            fill="none"
          />
          <path
            d="M0 235 Q 250 245, 420 220 T 600 242"
            stroke="#FFFFFF"
            strokeWidth="11"
            fill="none"
          />
          <path
            d="M168 0 Q 192 180, 152 380"
            stroke="#FFFFFF"
            strokeWidth="11"
            fill="none"
          />
          <path
            d="M366 0 Q 345 190, 388 380"
            stroke="#FFFFFF"
            strokeWidth="12"
            fill="none"
          />
          <path
            d="M510 0 L 470 380"
            stroke="#FFFFFF"
            strokeWidth="7"
            fill="none"
          />

          {/* Neighborhood labels */}
          <text x="108" y="108" fill="#71717A" fontSize="10" fontWeight="600" letterSpacing="1.1">
            MG ROAD
          </text>
          <text x="388" y="102" fill="#71717A" fontSize="10" fontWeight="600" letterSpacing="1.1">
            INDIRANAGAR
          </text>
          <text x="230" y="224" fill="#71717A" fontSize="10" fontWeight="600" letterSpacing="1.1">
            KORAMANGALA
          </text>
          <text x="404" y="326" fill="#71717A" fontSize="10" fontWeight="600" letterSpacing="1.1">
            HSR LAYOUT
          </text>
          <text x="55" y="214" fill="#A1A1AA" fontSize="8.5" fontWeight="500">
            80 Feet Rd
          </text>
          <text x="380" y="186" fill="#A1A1AA" fontSize="8.5" fontWeight="500">
            100 Feet Rd
          </text>

          {/* Dashed live route line */}
          <path
            d={`M ${(originPos.x / 100) * 600} ${(originPos.y / 100) * 380} Q ${
              ((originPos.x + targetPos.x) / 200) * 600
            } ${((originPos.y + targetPos.y) / 200) * 380 - 28}, ${
              (targetPos.x / 100) * 600
            } ${(targetPos.y / 100) * 380}`}
            stroke="#D97706"
            strokeWidth="2.5"
            strokeDasharray="6 5"
            fill="none"
          />
        </svg>

        {/* Driver current GPS marker */}
        <div
          style={{ left: `${originPos.x}%`, top: `${originPos.y}%` }}
          className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        >
          <div className="h-6 w-6 rounded-full bg-[#18181B]/15 flex items-center justify-center">
            <div className="h-3 w-3 rounded-full bg-[#18181B] border-2 border-[#FFFFFF]" />
          </div>
        </div>

        {/* Interactive Spot Price Pins */}
        {spots.map((spot) => {
          const pos = projectToPercent(spot.lat, spot.lng);
          const isSelected = spot.id === selectedSpotId;
          const isBlocked = spot.status === "BLOCKED_BY_VENDOR";
          const isOccupied =
            spot.status === "PARKED" || spot.status === "RESERVED";
          const isEv = spot.vehicleTypes.includes("EV");

          return (
            <button
              key={spot.id}
              type="button"
              onClick={() => onSelectSpot(spot.id)}
              style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1 rounded-xl border font-semibold transition-transform duration-150 active:scale-95 cursor-pointer ${
                compact ? "px-2 py-1 text-[11px]" : "px-2.5 py-1.5 text-[11px]"
              } ${
                isBlocked
                  ? "bg-[#71717A] text-[#FFFFFF] border-[#FFFFFF]/80 opacity-85"
                  : isSelected
                  ? "z-20 scale-105 bg-[#D97706] text-[#FFFFFF] border-[#FFFFFF] shadow-md"
                  : isOccupied
                  ? "z-10 bg-[#27272A] text-[#FFFFFF] border-[#FFFFFF]/80 shadow-sm"
                  : "z-10 bg-[#18181B] text-[#FFFFFF] border-[#FFFFFF]/85 shadow-sm hover:scale-105"
              }`}
            >
              <span
                className={`inline-flex items-center justify-center w-4 h-4 rounded text-[9px] font-semibold ${
                  isSelected
                    ? "bg-[#FFFFFF] text-[#B45309]"
                    : isBlocked
                    ? "bg-[#52525B] text-[#FFFFFF]"
                    : "bg-[#D97706] text-[#FFFFFF]"
                }`}
              >
                {isBlocked ? (
                  <Lock className="w-2.5 h-2.5" strokeWidth={2} />
                ) : isEv ? (
                  <Zap className="w-2.5 h-2.5" strokeWidth={2.2} />
                ) : (
                  "P"
                )}
              </span>
              <span className="tabular-nums">₹{spot.hourlyRate}</span>
            </button>
          );
        })}
      </div>

      {/* Top-Left Live Grid Badge */}
      <div className="pointer-events-none absolute top-2.5 left-2.5 z-20 inline-flex items-center gap-1.5 rounded-lg bg-[#FFFFFF] px-2.5 py-1.5 text-[11px] font-medium text-[#18181B] border border-[#E5E4E0]">
        <Navigation className="w-3 h-3 text-[#D97706]" strokeWidth={1.75} />
        <span>Bengaluru • Pan map</span>
      </div>

      {/* Bottom-Right Map Controls */}
      <div className="absolute bottom-2.5 right-2.5 z-20 flex flex-col rounded-xl bg-[#FFFFFF] border border-[#E5E4E0] overflow-hidden shadow-sm">
        <button
          type="button"
          aria-label="Zoom in map"
          onClick={() => setZoom((z) => Math.min(1.5, Number((z + 0.15).toFixed(2))))}
          className="h-9 w-9 flex items-center justify-center text-[#18181B] hover:bg-[#F2F1EF] active:bg-[#E5E4E0] border-b border-[#E5E4E0] cursor-pointer"
        >
          <Plus className="w-4 h-4" strokeWidth={1.75} />
        </button>
        <button
          type="button"
          aria-label="Zoom out map"
          onClick={() => setZoom((z) => Math.max(0.95, Number((z - 0.15).toFixed(2))))}
          className="h-9 w-9 flex items-center justify-center text-[#18181B] hover:bg-[#F2F1EF] active:bg-[#E5E4E0] border-b border-[#E5E4E0] cursor-pointer"
        >
          <Minus className="w-4 h-4" strokeWidth={1.75} />
        </button>
        <button
          type="button"
          aria-label="Recenter map"
          onClick={() => {
            setZoom(1);
            const reset = { x: 0, y: 0 };
            panRef.current = reset;
            setPan(reset);
          }}
          className="h-9 w-9 flex items-center justify-center text-[#18181B] hover:bg-[#F2F1EF] active:bg-[#E5E4E0] cursor-pointer"
        >
          <LocateFixed className="w-4 h-4" strokeWidth={1.75} />
        </button>
      </div>
    </div>
  );
}
