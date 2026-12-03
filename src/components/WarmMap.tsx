"use client";

import React, { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { ExternalLink, MapPin, Navigation } from "lucide-react";
import { ParkingSpot } from "@/lib/types";

const RealBengaluruMap = dynamic(() => import("./RealBengaluruMap"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-[#ECEBE6] text-xs text-[#71717A]">
      Loading live Bengaluru street grid...
    </div>
  ),
});

interface WarmMapProps {
  spots: ParkingSpot[];
  selectedSpotId: string;
  onSelectSpot: (id: string) => void;
  heightClass?: string;
  compact?: boolean;
}

export function WarmMap({
  spots,
  selectedSpotId,
  onSelectSpot,
  heightClass = "h-[260px]",
  compact = false,
}: WarmMapProps) {
  const [mapSource, setMapSource] = useState<"street" | "gmaps">("street");

  const selectedSpot = useMemo(
    () => spots.find((s) => s.id === selectedSpotId) ?? spots[0],
    [spots, selectedSpotId]
  );

  const gmapsEmbedUrl = selectedSpot
    ? `https://maps.google.com/maps?q=${selectedSpot.lat},${selectedSpot.lng}&z=15&output=embed`
    : `https://maps.google.com/maps?q=12.9719,77.6412&z=13&output=embed`;

  const gmapsDirectionsUrl = selectedSpot
    ? `https://www.google.com/maps/dir/?api=1&destination=${selectedSpot.lat},${selectedSpot.lng}`
    : `https://www.google.com/maps/search/?api=1&query=Bengaluru+parking`;

  return (
    <div
      className={`relative w-full ${heightClass} overflow-hidden rounded-2xl border border-[#E5E4E0] bg-[#ECEBE6]`}
    >
      {mapSource === "street" ? (
        <RealBengaluruMap
          spots={spots}
          selectedSpotId={selectedSpotId}
          onSelectSpot={onSelectSpot}
        />
      ) : (
        <iframe
          title={`Google Maps — ${selectedSpot?.title ?? "Bengaluru Parking"}`}
          src={gmapsEmbedUrl}
          className="w-full h-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      )}

      {/* Top Overlay: Locality badge + Street / Google Maps switcher */}
      <div className="absolute top-2.5 left-2.5 right-2.5 z-[410] flex items-center justify-between gap-2 pointer-events-none">
        <div className="pointer-events-auto inline-flex items-center gap-1.5 rounded-xl bg-[#FFFFFF] px-2.5 py-1.5 text-[11px] font-medium text-[#171717] border border-[#E5E4E0] shadow-xs max-w-[58%] truncate">
          <Navigation className="w-3 h-3 text-[#C2410C] shrink-0" strokeWidth={1.75} />
          <span className="truncate">
            {compact ? "Bengaluru Grid" : selectedSpot?.area ?? "Bengaluru"}
          </span>
        </div>

        <div className="pointer-events-auto flex items-center gap-1 rounded-xl bg-[#FFFFFF] p-0.5 border border-[#E5E4E0] shadow-xs">
          <button
            type="button"
            onClick={() => setMapSource("street")}
            className={`px-2 py-1 rounded-lg text-[10px] font-semibold cursor-pointer ${
              mapSource === "street"
                ? "bg-[#171717] text-[#FFFFFF]"
                : "text-[#52525B] hover:text-[#171717]"
            }`}
          >
            Street Map
          </button>
          <button
            type="button"
            onClick={() => setMapSource("gmaps")}
            className={`px-2 py-1 rounded-lg text-[10px] font-semibold cursor-pointer inline-flex items-center gap-1 ${
              mapSource === "gmaps"
                ? "bg-[#C2410C] text-[#FFFFFF]"
                : "text-[#52525B] hover:text-[#171717]"
            }`}
          >
            <MapPin className="w-2.5 h-2.5" strokeWidth={2} />
            <span>Google Maps</span>
          </button>
        </div>
      </div>

      {/* Bottom-left Google Maps direct navigation chip */}
      {!compact && (
        <a
          href={gmapsDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-3 left-3 z-[410] inline-flex items-center gap-1.5 rounded-xl bg-[#FFFFFF] border border-[#E5E4E0] px-3 py-1.5 text-[11px] font-semibold text-[#171717] shadow-xs hover:border-[#171717]"
        >
          <span>Directions</span>
          <ExternalLink className="w-3 h-3 text-[#C2410C]" strokeWidth={1.75} />
        </a>
      )}
    </div>
  );
}
