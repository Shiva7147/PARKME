"use client";

import React, { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { LocateFixed, Minus, Plus } from "lucide-react";
import { ParkingSpot } from "@/lib/types";

interface RealBengaluruMapProps {
  spots: ParkingSpot[];
  selectedSpotId: string;
  onSelectSpot: (id: string) => void;
}

const DRIVER_ORIGIN: [number, number] = [12.9395, 77.6265];

export default function RealBengaluruMap({
  spots,
  selectedSpotId,
  onSelectSpot,
}: RealBengaluruMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const routeLineRef = useRef<L.Polyline | null>(null);
  const onSelectRef = useRef(onSelectSpot);

  useEffect(() => {
    onSelectRef.current = onSelectSpot;
  }, [onSelectSpot]);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: [12.948, 77.614],
      zoom: 12,
      zoomControl: false,
      attributionControl: false,
    });

    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
    }).addTo(map);

    // Driver GPS origin marker
    L.circleMarker(DRIVER_ORIGIN, {
      radius: 7,
      color: "#FFFFFF",
      weight: 2.5,
      fillColor: "#171717",
      fillOpacity: 1,
    })
      .bindTooltip("You • Koramangala", { direction: "top", offset: [0, -8] })
      .addTo(map);

    const markersLayer = L.layerGroup().addTo(map);
    markersLayerRef.current = markersLayer;
    mapRef.current = map;

    // Ensure proper tile sizing on responsive layout switches
    const timer = setTimeout(() => map.invalidateSize(), 120);

    return () => {
      clearTimeout(timer);
      map.remove();
      mapRef.current = null;
      markersLayerRef.current = null;
      routeLineRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const layer = markersLayerRef.current;
    if (!map || !layer) return;

    layer.clearLayers();
    if (routeLineRef.current) {
      routeLineRef.current.remove();
      routeLineRef.current = null;
    }

    const selectedSpot = spots.find((s) => s.id === selectedSpotId) ?? spots[0];

    if (selectedSpot) {
      routeLineRef.current = L.polyline(
        [DRIVER_ORIGIN, [selectedSpot.lat, selectedSpot.lng]],
        {
          color: "#C2410C",
          weight: 2.5,
          dashArray: "6 6",
          opacity: 0.9,
        }
      ).addTo(map);
    }

    spots.forEach((spot) => {
      const isSelected = spot.id === selectedSpotId;
      const isBlocked = spot.status === "BLOCKED_BY_VENDOR";
      const isEv = spot.vehicleTypes.includes("EV");

      const bg = isBlocked
        ? "#7A7267"
        : isSelected
        ? "#D45B29"
        : "#222120";
      const badgeBg = isSelected ? "#FFFFFF" : isBlocked ? "#5C554C" : "#E9A13B";
      const badgeColor = isSelected ? "#D45B29" : "#222120";
      const glyph = isBlocked ? "×" : isEv ? "⚡" : "P";

      const icon = L.divIcon({
        className: "parkvolt-map-pin",
        html: `<div style="display:inline-flex;align-items:center;gap:4px;padding:4px 9px;border-radius:12px;background:${bg};color:#FFFFFF;border:2px solid #FFFFFF;font-family:var(--font-jakarta),system-ui,sans-serif;font-size:11px;font-weight:600;box-shadow:0 6px 16px rgba(23,23,23,0.22);transform:${
          isSelected ? "scale(1.1)" : "scale(1)"
        };white-space:nowrap;cursor:pointer;">
          <span style="display:inline-flex;align-items:center;justify-content:center;width:15px;height:15px;border-radius:5px;background:${badgeBg};color:${badgeColor};font-size:9px;font-weight:700;">${glyph}</span>
          <span style="font-variant-numeric:tabular-nums;">₹${spot.hourlyRate}</span>
        </div>`,
        iconSize: [74, 30],
        iconAnchor: [37, 15],
      });

      const marker = L.marker([spot.lat, spot.lng], {
        icon,
        zIndexOffset: isSelected ? 500 : 10,
      }).addTo(layer);

      marker.on("click", () => {
        onSelectRef.current(spot.id);
        map.panTo([spot.lat, spot.lng], { animate: true, duration: 0.35 });
      });
    });
  }, [spots, selectedSpotId]);

  const handleRecenter = () => {
    const map = mapRef.current;
    if (!map) return;
    const spot = spots.find((s) => s.id === selectedSpotId);
    if (spot) {
      map.flyTo([spot.lat, spot.lng], 13, { duration: 0.35 });
    } else {
      map.flyTo([12.948, 77.614], 12, { duration: 0.35 });
    }
  };

  return (
    <div className="relative w-full h-full">
      <div ref={containerRef} className="w-full h-full z-0" />

      {/* Crisp Floating Zoom Controls */}
      <div className="absolute bottom-3 right-3 z-[400] flex flex-col rounded-xl bg-[#FFFFFF] border border-[#E5E4E0] overflow-hidden shadow-sm">
        <button
          type="button"
          aria-label="Zoom in map"
          onClick={() => mapRef.current?.zoomIn()}
          className="h-9 w-9 flex items-center justify-center text-[#171717] hover:bg-[#F2F1EF] active:bg-[#E5E4E0] border-b border-[#E5E4E0] cursor-pointer"
        >
          <Plus className="w-4 h-4" strokeWidth={1.75} />
        </button>
        <button
          type="button"
          aria-label="Zoom out map"
          onClick={() => mapRef.current?.zoomOut()}
          className="h-9 w-9 flex items-center justify-center text-[#171717] hover:bg-[#F2F1EF] active:bg-[#E5E4E0] border-b border-[#E5E4E0] cursor-pointer"
        >
          <Minus className="w-4 h-4" strokeWidth={1.75} />
        </button>
        <button
          type="button"
          aria-label="Recenter map"
          onClick={handleRecenter}
          className="h-9 w-9 flex items-center justify-center text-[#171717] hover:bg-[#F2F1EF] active:bg-[#E5E4E0] cursor-pointer"
        >
          <LocateFixed className="w-4 h-4" strokeWidth={1.75} />
        </button>
      </div>
    </div>
  );
}
