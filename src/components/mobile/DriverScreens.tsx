"use client";

import React, { useEffect, useState } from "react";
import {
  AlertCircle,
  Bike,
  Calendar,
  CarFront,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  CreditCard,
  FileText,
  IndianRupee,
  KeyRound,
  LocateFixed,
  MapPin,
  MessageSquareText,
  Navigation,
  Plus,
  QrCode,
  RotateCcw,
  Search,
  ShieldCheck,
  Star,
  Store,
  Truck,
  Wallet,
  X,
  Zap,
} from "lucide-react";
import { useParkVolt } from "@/lib/store";
import { formatHourLabel, INITIAL_PAYMENT_METHODS } from "@/lib/mock-data";
import { Booking, MobileScreenId, VehicleType } from "@/lib/types";
import { formatINR } from "@/lib/utils";
import { WarmMap } from "../WarmMap";
import {
  getSpotPhoto,
  getVehiclePhoto,
  PaymentBrandMark,
  UserAvatar,
} from "../ParkVoltAssets";

export function DriverSubNav() {
  const { mobileScreen, setMobileScreen, activeBooking } = useParkVolt();

  const items: { id: typeof mobileScreen; label: string }[] = [
    { id: "driver-home", label: "Overview" },
    { id: "driver-map", label: "Find & Book" },
    { id: "driver-vehicles", label: "My Garage" },
    { id: "driver-payment", label: "Wallet & Pay" },
    ...(activeBooking
      ? [
          {
            id: (activeBooking.state === "RESERVED"
              ? "driver-checkin"
              : "driver-timer") as typeof mobileScreen,
            label:
              activeBooking.state === "RESERVED"
                ? "QR Check-In"
                : "Live Session",
          },
        ]
      : []),
    { id: "driver-receipts", label: "Receipts & GST" },
    { id: "driver-profile", label: "Account" },
  ];

  return (
    <div className="hidden lg:flex items-center gap-1.5 pb-5 border-b border-[#E5E4E0] mb-6 overflow-x-auto">
      {items.map((it) => {
        const active =
          mobileScreen === it.id ||
          (it.id === "driver-map" && mobileScreen === "driver-book");
        return (
          <button
            key={it.id}
            type="button"
            onClick={() => setMobileScreen(it.id)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap cursor-pointer ${
              active
                ? "bg-[#18181B] text-[#FFFFFF]"
                : "bg-[#FFFFFF] text-[#52525B] border border-[#E5E4E0] hover:text-[#18181B]"
            }`}
          >
            {it.label}
          </button>
        );
      })}
    </div>
  );
}

export function DriverHomeScreen() {
  const {
    spots,
    selectedSpotId,
    setSelectedSpotId,
    activeBooking,
    vehicles,
    selectedVehicleId,
    setMobileScreen,
  } = useParkVolt();

  const nearestSpot = spots.find((s) => s.id === selectedSpotId) ?? spots[0];
  const vehicle = vehicles.find((v) => v.id === selectedVehicleId) ?? vehicles[0];

  const bookedMins = activeBooking ? activeBooking.durationHours * 60 : 120;
  const elapsed = activeBooking ? activeBooking.elapsedMinutes : 0;
  const pct = activeBooking
    ? Math.min(100, Math.round((elapsed / bookedMins) * 100))
    : 0;
  const remainingMins = Math.max(0, bookedMins - elapsed);
  const remH = Math.floor(remainingMins / 60);
  const remM = remainingMins % 60;

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-2xl bg-[#FFFFFF] border border-[#E5E4E0] p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h1 className="text-xl sm:text-2xl font-semibold text-[#18181B] tracking-tight">
                  Effortless Hourly Parking
                </h1>
                <p className="mt-1 text-xs text-[#71717A]">
                  {vehicle.name} •{" "}
                  <span className="font-mono text-[#18181B]">{vehicle.plate}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setMobileScreen("driver-vehicles")}
                className="px-3 py-1.5 rounded-xl bg-[#F2F1EF] border border-[#E5E4E0] text-[11px] font-medium text-[#18181B] hover:bg-[#E5E4E0] cursor-pointer shrink-0"
              >
                Switch Vehicle
              </button>
            </div>

            <div className="relative mt-4 rounded-2xl bg-[#F7F7F6] border border-[#E5E4E0] overflow-hidden px-4 py-3 flex items-center justify-center">
              <img
                src={getVehiclePhoto(vehicle.type)}
                alt={vehicle.name}
                className="w-full max-w-[440px] h-[160px] sm:h-[200px] object-contain mix-blend-multiply"
              />
              {activeBooking && (
                <button
                  type="button"
                  onClick={() =>
                    setMobileScreen(
                      activeBooking.state === "RESERVED"
                        ? "driver-checkin"
                        : "driver-timer"
                    )
                  }
                  className="absolute top-3 right-3 px-3 py-1.5 rounded-xl bg-[#18181B] text-[#FFFFFF] text-[11px] font-medium flex items-center gap-1.5 cursor-pointer"
                >
                  <span className="h-2 w-2 rounded-full bg-[#D97706]" />
                  <span>
                    {activeBooking.state === "OVERSTAY"
                      ? "Overstay Active"
                      : activeBooking.state === "RESERVED"
                      ? "Tap to Check-In"
                      : `${activeBooking.startTime}–${activeBooking.endTime}`}
                  </span>
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() =>
                setMobileScreen(
                  activeBooking
                    ? activeBooking.state === "RESERVED"
                      ? "driver-checkin"
                      : "driver-timer"
                    : "driver-map"
                )
              }
              className="text-left rounded-2xl bg-[#18181B] p-4 sm:p-5 text-[#FFFFFF] flex flex-col justify-between min-h-[132px] cursor-pointer hover:bg-[#27272A]"
            >
              <div className="flex items-center gap-1.5 text-xs text-[#D4D4D8]">
                <Clock className="w-4 h-4 text-[#D97706]" strokeWidth={1.75} />
                <span>{activeBooking ? "Slot Timer" : "Bay Availability"}</span>
              </div>

              <div className="mt-3">
                <div className="relative h-8 w-full rounded-lg bg-[#27272A] overflow-hidden flex items-center px-3">
                  <div
                    className="absolute inset-y-0 left-0 bg-[#D97706] rounded-lg transition-all"
                    style={{ width: `${activeBooking ? Math.max(16, pct) : 100}%` }}
                  />
                  <span className="relative z-10 text-xs font-semibold tabular-nums text-[#FFFFFF]">
                    {activeBooking
                      ? `${pct}% elapsed`
                      : `${spots.filter((s) => s.status === "AVAILABLE").length} bays open`}
                  </span>
                </div>
                <p className="mt-2 text-[11px] text-[#A1A1AA]">
                  {activeBooking
                    ? `PIN #${activeBooking.gatePin} • ${activeBooking.checkedInBy ?? "Reserved"}`
                    : "Tap to book nearby"}
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setMobileScreen("driver-book")}
              className="text-left rounded-2xl bg-[#FFFFFF] border border-[#E5E4E0] p-4 sm:p-5 flex flex-col justify-between min-h-[132px] cursor-pointer hover:border-[#18181B]"
            >
              <div className="flex items-center gap-1.5 text-xs text-[#52525B]">
                <Navigation className="w-4 h-4 text-[#D97706]" strokeWidth={1.75} />
                <span>{activeBooking ? "Remaining" : "Nearest Bay"}</span>
              </div>

              <div>
                <div className="flex items-baseline gap-2">
                  <span
                    className={`text-xl sm:text-2xl font-semibold tabular-nums ${
                      activeBooking?.state === "OVERSTAY"
                        ? "text-[#B91C1C]"
                        : "text-[#18181B]"
                    }`}
                  >
                    {activeBooking
                      ? activeBooking.state === "OVERSTAY"
                        ? `+${activeBooking.overstayMinutes}m`
                        : `${remH}h ${remM}m`
                      : `${nearestSpot.distanceKm} km`}
                  </span>
                  <span className="text-xs text-[#71717A] tabular-nums">
                    {activeBooking
                      ? activeBooking.state === "OVERSTAY"
                        ? `+${formatINR(activeBooking.overstayFee)} fine`
                        : `${formatINR(activeBooking.hourlyRate)}/hr`
                      : `${nearestSpot.walkMins}m walk`}
                  </span>
                </div>
                <p className="mt-1.5 text-[11px] text-[#71717A] truncate">
                  {activeBooking
                    ? activeBooking.state === "OVERSTAY"
                      ? "Overstay penalty active"
                      : activeBooking.spotTitle
                    : "Pick hourly time slot"}
                </p>
              </div>
            </button>
          </div>

          {/* 4 Quick Shortcuts Strip */}
          <div className="grid grid-cols-4 gap-2">
            {(
              [
                { label: "Find Bay", icon: MapPin, target: "driver-map" },
                {
                  label:
                    activeBooking?.state === "RESERVED"
                      ? "Check-In"
                      : "Live Ring",
                  icon: QrCode,
                  target:
                    activeBooking?.state === "RESERVED"
                      ? "driver-checkin"
                      : "driver-timer",
                },
                { label: "GST Bills", icon: FileText, target: "driver-receipts" },
                { label: "AI Desk", icon: MessageSquareText, target: "ai-support" },
              ] as {
                label: string;
                icon: React.ComponentType<{
                  className?: string;
                  strokeWidth?: number;
                }>;
                target: MobileScreenId;
              }[]
            ).map((q) => {
              const Icon = q.icon;
              return (
                <button
                  key={q.label}
                  type="button"
                  onClick={() => setMobileScreen(q.target)}
                  className="rounded-xl bg-[#FFFFFF] border border-[#E5E4E0] py-3 px-2 flex flex-col items-center justify-center gap-1 hover:border-[#18181B] active:scale-95 transition-transform duration-100 cursor-pointer"
                >
                  <Icon className="w-4 h-4 text-[#D97706]" strokeWidth={1.75} />
                  <span className="text-[11px] font-semibold text-[#18181B]">
                    {q.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-2xl bg-[#FFFFFF] border border-[#E5E4E0] p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#18181B]">
                <MapPin className="w-4 h-4 text-[#D97706]" />
                <span>Nearby Bays (Bengaluru)</span>
              </div>
              <button
                type="button"
                onClick={() => setMobileScreen("driver-map")}
                className="text-xs font-medium text-[#B45309] hover:underline cursor-pointer"
              >
                Full Map
              </button>
            </div>

            <WarmMap
              spots={spots}
              selectedSpotId={selectedSpotId}
              onSelectSpot={setSelectedSpotId}
              heightClass="h-[200px]"
              compact
            />

            <div className="rounded-xl bg-[#F7F7F6] border border-[#E5E4E0] p-3 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#18181B] truncate">
                  {nearestSpot.title}
                </p>
                <p className="text-[11px] text-[#71717A] truncate">
                  {nearestSpot.address}
                </p>
                <p className="mt-1 text-xs font-semibold text-[#18181B] tabular-nums">
                  {formatINR(nearestSpot.hourlyRate)}/hr •{" "}
                  <span className="text-[#B45309]">
                    {nearestSpot.todaySlots.filter((s) => s.status === "FREE").length} free slots today
                  </span>
                </p>
              </div>
              <img
                src={getSpotPhoto(nearestSpot.photoVariant)}
                alt={nearestSpot.title}
                className="w-20 h-14 rounded-xl object-cover border border-[#E5E4E0] shrink-0"
              />
            </div>

            <button
              type="button"
              onClick={() => {
                setSelectedSpotId(nearestSpot.id);
                setMobileScreen("driver-book");
              }}
              className="w-full py-3 rounded-xl bg-[#18181B] text-[#FFFFFF] text-xs font-semibold hover:bg-[#27272A] cursor-pointer"
            >
              Book Selected Bay &amp; Time Slot
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function DriverMapScreen() {
  const { spots, selectedSpotId, setSelectedSpotId, setMobileScreen } =
    useParkVolt();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "ev" | "under60">("all");

  const filtered = spots.filter((s) => {
    const matchesQuery =
      s.title.toLowerCase().includes(query.toLowerCase()) ||
      s.area.toLowerCase().includes(query.toLowerCase());
    if (!matchesQuery) return false;
    if (filter === "ev") return s.vehicleTypes.includes("EV");
    if (filter === "under60") return s.hourlyRate <= 60;
    return true;
  });

  const activeList = filtered.length > 0 ? filtered : spots;
  const selectedSpot =
    spots.find((s) => s.id === selectedSpotId) ?? activeList[0];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setMobileScreen("driver-home")}
            className="h-9 w-9 rounded-xl bg-[#FFFFFF] border border-[#E5E4E0] flex items-center justify-center cursor-pointer hover:bg-[#F2F1EF]"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="text-lg font-semibold text-[#18181B]">
              Find Parking Near You
            </h1>
            <p className="text-[11px] text-[#71717A]">
              Live hourly slot availability synced with verified hosts
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar w-full lg:w-auto pb-0.5">
          {[
            { id: "all" as const, label: "All Bays", icon: MapPin },
            { id: "ev" as const, label: "EV Ready", icon: Zap },
            { id: "under60" as const, label: "Under ₹60/hr", icon: IndianRupee },
          ].map((f) => {
            const Icon = f.icon;
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`h-9 px-3.5 rounded-xl text-xs font-medium border whitespace-nowrap inline-flex items-center gap-1.5 shrink-0 active:scale-95 cursor-pointer ${
                  active
                    ? "bg-[#18181B] text-[#FFFFFF] border-[#18181B]"
                    : "bg-[#FFFFFF] text-[#52525B] border-[#E5E4E0] hover:text-[#18181B]"
                }`}
              >
                <Icon
                  className={`w-3.5 h-3.5 ${active ? "text-[#D97706]" : "text-[#71717A]"}`}
                  strokeWidth={1.75}
                />
                <span>{f.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 items-start">
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center gap-2 rounded-xl bg-[#FFFFFF] border border-[#E5E4E0] px-3.5 py-2.5">
            <Search className="w-4 h-4 text-[#71717A] shrink-0" strokeWidth={1.75} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Indiranagar, Koramangala, MG Road..."
              className="w-full bg-transparent text-base sm:text-xs text-[#18181B] placeholder:text-[#71717A] focus:outline-none"
            />
          </div>

          <div className="rounded-2xl bg-[#FFFFFF] border border-[#E5E4E0] p-2.5 sm:p-3.5 grid grid-cols-2 gap-2.5 sm:gap-3">
            <div className="flex items-center gap-2 min-w-0">
              <span className="h-6 w-6 rounded-full bg-[#18181B] text-[#FFFFFF] flex items-center justify-center shrink-0">
                <LocateFixed className="w-3.5 h-3.5" strokeWidth={1.75} />
              </span>
              <div className="min-w-0">
                <p className="text-[10px] text-[#71717A]">From</p>
                <p className="text-[11px] sm:text-xs font-medium text-[#18181B] truncate">
                  Koramangala
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 min-w-0">
              <span className="h-6 w-6 rounded-full bg-[#D97706] text-[#FFFFFF] flex items-center justify-center shrink-0">
                <MapPin className="w-3.5 h-3.5" strokeWidth={1.75} />
              </span>
              <div className="min-w-0">
                <p className="text-[10px] text-[#71717A]">Selected Bay</p>
                <p className="text-[11px] sm:text-xs font-medium text-[#18181B] truncate">
                  {selectedSpot.area}
                </p>
              </div>
            </div>
          </div>

          <WarmMap
            spots={activeList}
            selectedSpotId={selectedSpotId}
            onSelectSpot={setSelectedSpotId}
            heightClass="h-[250px] sm:h-[280px] lg:h-[360px]"
          />

          {/* Selected Pin Quick-Book Bar (always visible right under map) */}
          <div className="rounded-2xl bg-[#18181B] text-[#FFFFFF] p-3.5 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[11px] text-[#F59E0B] font-semibold">
                Selected on Map • {selectedSpot.distanceKm} km away
              </p>
              <p className="text-xs font-semibold truncate mt-0.5">
                {selectedSpot.title}
              </p>
            </div>
            <button
              type="button"
              disabled={selectedSpot.status === "BLOCKED_BY_VENDOR"}
              onClick={() => setMobileScreen("driver-book")}
              className="h-10 px-4 rounded-xl bg-[#D97706] text-[#FFFFFF] text-xs font-semibold hover:bg-[#B45309] shrink-0 cursor-pointer disabled:opacity-50 active:scale-95"
            >
              {selectedSpot.status === "BLOCKED_BY_VENDOR"
                ? "Paused"
                : `Book • ₹${selectedSpot.hourlyRate}/hr`}
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-2.5">
          {activeList.map((spot) => {
            const isSelected = spot.id === selectedSpotId;
            const isBlocked = spot.status === "BLOCKED_BY_VENDOR";
            const freeSlots = spot.todaySlots.filter(
              (sl) => sl.status === "FREE"
            ).length;

            return (
              <div
                key={spot.id}
                className={`rounded-2xl border p-3.5 flex items-center gap-3 ${
                  isBlocked
                    ? "bg-[#F2F1EF] border-[#E5E4E0] opacity-60"
                    : isSelected
                    ? "bg-[#FFFFFF] border-[#D97706] ring-1 ring-[#D97706]/30"
                    : "bg-[#FFFFFF] border-[#E5E4E0]"
                }`}
              >
                <button
                  type="button"
                  disabled={isBlocked}
                  onClick={() => setSelectedSpotId(spot.id)}
                  className="flex items-center gap-3 min-w-0 flex-1 text-left cursor-pointer disabled:cursor-not-allowed"
                >
                  <img
                    src={getSpotPhoto(spot.photoVariant)}
                    alt={spot.title}
                    className="w-20 h-16 rounded-xl object-cover border border-[#E5E4E0] shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-[#18181B] truncate">
                      {spot.title}
                    </p>
                    <p className="text-[11px] text-[#71717A] flex items-center gap-1 truncate">
                      <span>{spot.distanceKm} km • {spot.walkMins}m walk •</span>
                      <Star className="w-3 h-3 text-[#D97706] fill-[#D97706] inline shrink-0" />
                      <span>{spot.rating}</span>
                    </p>
                    <p className="mt-1 text-xs font-semibold text-[#18181B] tabular-nums">
                      {formatINR(spot.hourlyRate)}/hr •{" "}
                      <span className="text-[#B45309] font-medium">
                        {freeSlots} slots free
                      </span>
                    </p>
                  </div>
                </button>
                <button
                  type="button"
                  disabled={isBlocked}
                  onClick={() => {
                    setSelectedSpotId(spot.id);
                    setMobileScreen("driver-book");
                  }}
                  className={`px-3.5 py-2 rounded-xl text-[11px] font-semibold shrink-0 ${
                    isBlocked
                      ? "bg-[#E5E4E0] text-[#71717A] cursor-not-allowed"
                      : "bg-[#18181B] text-[#FFFFFF] hover:bg-[#27272A] cursor-pointer"
                  }`}
                >
                  {isBlocked ? "Paused" : "Book Bay"}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function DriverBookScreen() {
  const {
    spots,
    selectedSpotId,
    vehicles,
    selectedVehicleId,
    startBookingCheckout,
    setMobileScreen,
  } = useParkVolt();

  const spot = spots.find((s) => s.id === selectedSpotId) ?? spots[0];
  const vehicle = vehicles.find((v) => v.id === selectedVehicleId) ?? vehicles[0];

  const [dateTab, setDateTab] = useState<"Today" | "Tomorrow">("Today");
  const slots = dateTab === "Today" ? spot.todaySlots : spot.tomorrowSlots;

  const firstFree = slots.find((sl) => sl.status === "FREE")?.hour ?? 10;
  const [startHour, setStartHour] = useState<number>(firstFree);
  const [hours, setHours] = useState<number>(2);
  const [activePhotoIdx, setActivePhotoIdx] = useState<number>(0);

  const gallery =
    spot.galleryImages.length > 0
      ? spot.galleryImages
      : [getSpotPhoto(spot.photoVariant)];
  const activePhoto = gallery[activePhotoIdx] ?? gallery[0];

  // Validate contiguous hours are all FREE and within 06:00 AM - 11:00 PM operating window
  const selectedRange = Array.from({ length: hours }, (_, i) => startHour + i);
  const rangeIssues = selectedRange.map((hr) => ({
    hr,
    slot: slots.find((sl) => sl.hour === hr),
  }));
  const conflictIssue = rangeIssues.find(
    (item) => !item.slot || item.slot.status !== "FREE"
  );
  const conflictMessage = conflictIssue
    ? !conflictIssue.slot
      ? `${formatHourLabel(conflictIssue.hr)} extends past closing time (11:00 PM). Choose fewer hours or an earlier start slot.`
      : `${conflictIssue.slot.label} is unavailable (${conflictIssue.slot.status.toLowerCase()}). Choose fewer hours or a different start slot.`
    : null;

  const vehicleCompatible = spot.vehicleTypes.includes(vehicle.type);
  const isUnavailable =
    spot.status === "BLOCKED_BY_VENDOR" ||
    spot.availableBays === 0 ||
    Boolean(conflictIssue) ||
    !vehicleCompatible;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start pb-20 lg:pb-0">
      {/* Left 7 cols: Multi-Photo Location Gallery + Visual Hourly Time-Slot Picker */}
      <div className="lg:col-span-7 space-y-4">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setMobileScreen("driver-map")}
            className="h-9 w-9 rounded-xl bg-[#FFFFFF] border border-[#E5E4E0] flex items-center justify-center cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="text-lg font-semibold text-[#18181B]">
              {spot.title}
            </h1>
            <p className="text-xs text-[#71717A]">{spot.address}</p>
          </div>
        </div>

        {/* Multi-Photo Gallery */}
        <div className="rounded-2xl bg-[#FFFFFF] border border-[#E5E4E0] p-4 space-y-3">
          <img
            src={activePhoto}
            alt={spot.title}
            className="w-full h-52 sm:h-64 rounded-xl object-cover border border-[#E5E4E0]"
          />
          <div className="grid grid-cols-3 gap-2.5">
            {gallery.map((img, idx) => (
              <button
                key={`${img}-${idx}`}
                type="button"
                onClick={() => setActivePhotoIdx(idx)}
                className={`rounded-xl overflow-hidden border-2 cursor-pointer ${
                  activePhotoIdx === idx
                    ? "border-[#D97706]"
                    : "border-transparent opacity-75 hover:opacity-100"
                }`}
              >
                <img
                  src={img}
                  alt={`${spot.title} view ${idx + 1}`}
                  className="w-full h-16 object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Visual Hourly Time-Slot Grid */}
        <div className="rounded-2xl bg-[#FFFFFF] border border-[#E5E4E0] p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-semibold text-[#18181B] flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-[#D97706]" />
                <span>Select Date, Duration &amp; Start Hour</span>
              </h2>
              <p className="text-[11px] text-[#71717A] mt-0.5">
                {spot.schedule} • Highlighted block shows your full slot
              </p>
            </div>

            <div className="inline-flex rounded-xl bg-[#F2F1EF] p-1 border border-[#E5E4E0]">
              {(["Today", "Tomorrow"] as const).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => {
                    setDateTab(d);
                    const nextSlots =
                      d === "Today" ? spot.todaySlots : spot.tomorrowSlots;
                    const first =
                      nextSlots.find((s) => s.status === "FREE")?.hour ?? 10;
                    setStartHour(first);
                  }}
                  className={`px-3 py-1 rounded-lg text-xs font-medium cursor-pointer ${
                    dateTab === d
                      ? "bg-[#18181B] text-[#FFFFFF]"
                      : "text-[#52525B]"
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          {/* Duration Pills ABOVE Grid for instant visual feedback */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E5E4E0]">
            <span className="text-xs font-medium text-[#52525B]">
              How many hours?
            </span>
            <div className="flex flex-wrap gap-1.5">
              {[1, 2, 3, 4, 6].map((h) => (
                <button
                  key={h}
                  type="button"
                  onClick={() => setHours(h)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer tabular-nums ${
                    hours === h
                      ? "bg-[#D97706] text-[#FFFFFF] border-[#D97706]"
                      : "bg-[#F7F7F6] text-[#18181B] border-[#E5E4E0]"
                  }`}
                >
                  {h} {h === 1 ? "hr" : "hrs"}
                </button>
              ))}
            </div>
          </div>

          {/* 1-Hour Slot Pills */}
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
            {slots.map((sl) => {
              const isSelected = selectedRange.includes(sl.hour);
              const isUnavailableSlot = sl.status !== "FREE";

              return (
                <button
                  key={sl.hour}
                  type="button"
                  disabled={isUnavailableSlot}
                  onClick={() => setStartHour(sl.hour)}
                  className={`py-2 px-2 rounded-xl border text-center tabular-nums ${
                    isUnavailableSlot
                      ? "bg-[#F2F1EF] border-[#E5E4E0] text-[#A1A1AA] line-through cursor-not-allowed"
                      : isSelected
                      ? "bg-[#18181B] border-[#18181B] text-[#FFFFFF] cursor-pointer"
                      : "bg-[#FFFFFF] border-[#E5E4E0] text-[#18181B] hover:border-[#D97706] cursor-pointer"
                  }`}
                >
                  <p className="text-[11px] font-semibold">{sl.label}</p>
                  <p
                    className={`text-[9px] ${
                      isSelected ? "text-[#D97706]" : "text-[#71717A]"
                    }`}
                  >
                    {sl.status === "BOOKED"
                      ? "Booked"
                      : sl.status === "BLOCKED"
                      ? "Paused"
                      : isSelected
                      ? "Selected"
                      : "Free"}
                  </p>
                </button>
              );
            })}
          </div>

          {conflictMessage && (
            <div className="rounded-xl bg-[#FEE2E2] border border-[#FCA5A5] px-3.5 py-2.5 flex items-center gap-2 text-xs text-[#B91C1C]">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{conflictMessage}</span>
            </div>
          )}
        </div>
      </div>

      {/* Right 5 cols: Sticky Checkout Summary + Compatibility + Reviews */}
      <div className="lg:col-span-5 space-y-4">
        <div className="rounded-2xl bg-[#FFFFFF] border border-[#E5E4E0] p-5 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#52525B]">
              Booking Summary
            </span>
            <span className="text-base font-semibold text-[#B45309] tabular-nums">
              {formatINR(spot.hourlyRate)}/hr
            </span>
          </div>

          <div className="rounded-xl bg-[#F7F7F6] border border-[#E5E4E0] p-3.5 space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-[#52525B]">Selected Window</span>
              <span className="font-semibold text-[#18181B] tabular-nums">
                {dateTab}, {formatHourLabel(startHour)} –{" "}
                {formatHourLabel(startHour + hours)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#52525B]">Vehicle Match</span>
              <span
                className={`font-semibold ${
                  vehicleCompatible ? "text-[#18181B]" : "text-[#B91C1C]"
                }`}
              >
                {vehicle.name} ({vehicleCompatible ? "Compatible" : "Too large"})
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#52525B]">Host &amp; Rating</span>
              <span className="font-medium text-[#18181B] inline-flex items-center gap-1">
                <span>{spot.vendorName} •</span>
                <Star className="w-3 h-3 text-[#D97706] fill-[#D97706]" />
                <span>{spot.rating}</span>
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#52525B]">Grace &amp; Overstay</span>
              <span className="text-[#18181B]">10m grace, then 1.5x/hr</span>
            </div>
          </div>

          <div className="rounded-xl bg-[#FEF3C7]/45 border border-[#FDE68A] p-3 text-[11px] text-[#B45309]">
            <strong>Gate Instructions:</strong> {spot.gateInstruction}
          </div>

          <button
            type="button"
            disabled={isUnavailable}
            onClick={() =>
              startBookingCheckout(spot.id, dateTab, startHour, hours)
            }
            className={`w-full py-3.5 rounded-xl text-xs font-semibold ${
              isUnavailable
                ? "bg-[#E5E4E0] text-[#71717A] cursor-not-allowed"
                : "bg-[#18181B] text-[#FFFFFF] hover:bg-[#27272A] cursor-pointer"
            }`}
          >
            {conflictIssue
              ? "Slot Conflict — Adjust Time"
              : !vehicleCompatible
              ? "Vehicle Not Supported at Bay"
              : `Continue to Pay • ${formatINR(spot.hourlyRate * hours)}`}
          </button>
        </div>

        {/* Driver Reviews */}
        {spot.reviews.length > 0 && (
          <div className="rounded-2xl bg-[#FFFFFF] border border-[#E5E4E0] p-5 space-y-3">
            <p className="text-xs font-semibold text-[#18181B] flex items-center gap-1.5">
              <Star className="w-3.5 h-3.5 text-[#D97706] fill-[#D97706]" />
              <span>Driver Reviews ({spot.reviews.length})</span>
            </p>
            {spot.reviews.map((rev) => (
              <div
                key={rev.id}
                className="rounded-xl bg-[#F7F7F6] border border-[#E5E4E0] p-3 text-xs space-y-1"
              >
                <div className="flex justify-between">
                  <span className="font-semibold text-[#18181B]">
                    {rev.author}
                  </span>
                  <span className="text-[11px] text-[#71717A] inline-flex items-center gap-1">
                    <Star className="w-3 h-3 text-[#D97706] fill-[#D97706]" />
                    <span>{rev.rating} • {rev.date}</span>
                  </span>
                </div>
                <p className="text-[11px] text-[#52525B]">{rev.comment}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Mobile Sticky Bottom Checkout Bar */}
      <div className="lg:hidden fixed bottom-[64px] inset-x-0 z-30 border-t border-[#E5E4E0] bg-[#FFFFFF] px-3.5 py-2.5 flex items-center justify-between gap-3 shadow-sm">
        <div className="min-w-0">
          <p className="text-[11px] text-[#71717A] tabular-nums truncate">
            {dateTab}, {formatHourLabel(startHour)} – {formatHourLabel(startHour + hours)}
          </p>
          <p className="text-sm font-semibold text-[#18181B] tabular-nums">
            {conflictIssue
              ? "Slot conflict"
              : !vehicleCompatible
              ? "Size mismatch"
              : `${formatINR(spot.hourlyRate * hours)} (${hours} ${hours === 1 ? "hr" : "hrs"})`}
          </p>
        </div>
        <button
          type="button"
          disabled={isUnavailable}
          onClick={() =>
            startBookingCheckout(spot.id, dateTab, startHour, hours)
          }
          className={`h-10 px-4 rounded-xl text-xs font-semibold shrink-0 active:scale-95 ${
            isUnavailable
              ? "bg-[#E5E4E0] text-[#71717A] cursor-not-allowed"
              : "bg-[#D97706] text-[#FFFFFF] hover:bg-[#B45309] cursor-pointer"
          }`}
        >
          {isUnavailable ? "Adjust Slot" : `Continue • ${formatINR(spot.hourlyRate * hours)}`}
        </button>
      </div>
    </div>
  );
}

export function DriverVehiclesScreen() {
  const {
    vehicles,
    selectedVehicleId,
    setSelectedVehicleId,
    addVehicle,
    setMobileScreen,
  } = useParkVolt();
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState("");
  const [newPlate, setNewPlate] = useState("");
  const [newType, setNewType] = useState<VehicleType>("Car");

  const currentIdx = Math.max(
    0,
    vehicles.findIndex((v) => v.id === selectedVehicleId)
  );
  const current = vehicles[currentIdx] ?? vehicles[0];

  const categories: {
    type: VehicleType;
    label: string;
    icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  }[] = [
    { type: "Car", label: "Sedan", icon: CarFront },
    { type: "Hatchback", label: "Hatchback", icon: CarFront },
    { type: "SUV", label: "SUV / XUV", icon: Truck },
    { type: "EV", label: "Electric EV", icon: Zap },
    { type: "Bike", label: "Two-Wheeler", icon: Bike },
  ];

  const cycle = (dir: -1 | 1) => {
    const nextIdx = (currentIdx + dir + vehicles.length) % vehicles.length;
    setSelectedVehicleId(vehicles[nextIdx].id);
  };

  return (
    <div className="max-w-[980px] mx-auto space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold text-[#18181B]">My Garage</h1>
          <p className="text-xs text-[#71717A] mt-0.5">
            Select your car, hatchback, SUV, EV, or bike — bays match clearance automatically
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setMobileScreen("driver-map")}
            className="h-10 px-4 rounded-xl bg-[#D97706] text-[#FFFFFF] text-xs font-semibold cursor-pointer hover:bg-[#B45309] active:scale-95"
          >
            Find Bays
          </button>
          <button
            type="button"
            onClick={() => setShowAdd((s) => !s)}
            className="h-10 px-4 rounded-xl bg-[#18181B] text-[#FFFFFF] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer active:scale-95"
          >
            <Plus className="w-3.5 h-3.5" strokeWidth={1.75} />
            <span>Add Vehicle</span>
          </button>
        </div>
      </div>

      <div className="rounded-2xl bg-[#FFFFFF] border border-[#E5E4E0] p-5">
        <div className="flex items-center justify-between">
          <div>
            <span className="px-2.5 py-0.5 rounded-md bg-[#FEF3C7] text-[#B45309] text-[10px] font-semibold">
              Active Vehicle • {current.type}
            </span>
            <h2 className="mt-2 text-lg font-semibold text-[#18181B]">
              {current.name}
            </h2>
            <p className="text-xs font-mono text-[#52525B]">
              {current.plate} • {current.spec}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => cycle(-1)}
              className="h-9 w-9 rounded-xl border border-[#E5E4E0] bg-[#F7F7F6] flex items-center justify-center cursor-pointer hover:bg-[#E5E4E0]"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => cycle(1)}
              className="h-9 w-9 rounded-xl border border-[#E5E4E0] bg-[#F7F7F6] flex items-center justify-center cursor-pointer hover:bg-[#E5E4E0]"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="mt-4 rounded-2xl bg-[#F7F7F6] border border-[#E5E4E0] p-4 flex items-center justify-center">
          <img
            src={getVehiclePhoto(current.type)}
            alt={current.name}
            className="w-full max-w-[460px] h-[190px] sm:h-[220px] object-contain mix-blend-multiply"
          />
        </div>

        <div className="mt-4 grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const active = current.type === cat.type;
            return (
              <button
                key={cat.type}
                type="button"
                onClick={() => {
                  const found = vehicles.find((v) => v.type === cat.type);
                  if (found) setSelectedVehicleId(found.id);
                }}
                className={`rounded-2xl p-3 border text-left cursor-pointer ${
                  active
                    ? "bg-[#18181B] text-[#FFFFFF] border-[#18181B]"
                    : "bg-[#F7F7F6] text-[#18181B] border-[#E5E4E0] hover:border-[#18181B]"
                }`}
              >
                <Icon
                  className={`w-4 h-4 ${active ? "text-[#D97706]" : "text-[#52525B]"}`}
                />
                <p className="mt-2 text-xs font-semibold">{cat.label}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Full Registered Fleet Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {vehicles.map((v) => {
          const isCurrent = v.id === current.id;
          return (
            <button
              key={v.id}
              type="button"
              onClick={() => setSelectedVehicleId(v.id)}
              className={`rounded-2xl bg-[#FFFFFF] border p-3.5 text-left cursor-pointer flex items-center gap-3 ${
                isCurrent
                  ? "border-[#D97706] ring-1 ring-[#D97706]/30"
                  : "border-[#E5E4E0] hover:border-[#18181B]"
              }`}
            >
              <div className="w-24 h-16 rounded-xl bg-[#F7F7F6] p-1.5 flex items-center justify-center shrink-0">
                <img
                  src={getVehiclePhoto(v.type)}
                  alt={v.name}
                  className="w-full h-full object-contain mix-blend-multiply"
                />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#18181B] truncate">
                  {v.name}
                </p>
                <p className="text-[10px] font-mono text-[#71717A]">{v.plate}</p>
                <span className="mt-1 inline-block text-[10px] font-medium text-[#B45309]">
                  {v.type}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {showAdd && (
        <div className="rounded-2xl bg-[#FFFFFF] border border-[#E5E4E0] p-5 space-y-3">
          <h3 className="text-sm font-semibold text-[#18181B]">
            Register New Indian Vehicle
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Model (e.g. Maruti Swift)"
              className="rounded-xl bg-[#F7F7F6] border border-[#E5E4E0] px-3 py-2.5 text-base sm:text-xs focus:outline-none focus:border-[#18181B]"
            />
            <input
              value={newPlate}
              onChange={(e) => setNewPlate(e.target.value)}
              placeholder="KA 01 AB 1234"
              className="rounded-xl bg-[#F7F7F6] border border-[#E5E4E0] px-3 py-2.5 text-base sm:text-xs font-mono uppercase focus:outline-none focus:border-[#18181B]"
            />
            <select
              value={newType}
              onChange={(e) => setNewType(e.target.value as VehicleType)}
              className="rounded-xl bg-[#F7F7F6] border border-[#E5E4E0] px-3 py-2.5 text-base sm:text-xs"
            >
              <option value="Car">Sedan</option>
              <option value="Hatchback">Hatchback</option>
              <option value="SUV">SUV / XUV</option>
              <option value="EV">Electric (EV)</option>
              <option value="Bike">Two-Wheeler</option>
            </select>
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowAdd(false)}
              className="px-4 py-2 rounded-xl border border-[#E5E4E0] text-xs cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                if (newName.trim() && newPlate.trim()) {
                  addVehicle(newName.trim(), newPlate.trim(), newType);
                  setNewName("");
                  setNewPlate("");
                  setShowAdd(false);
                }
              }}
              className="px-4 py-2 rounded-xl bg-[#D97706] text-[#FFFFFF] text-xs font-semibold cursor-pointer"
            >
              Save Vehicle
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export function DriverPaymentScreen() {
  const {
    walletBalance,
    topUpWallet,
    promoApplied,
    applyPromoCode,
    clearPromoCode,
    spots,
    selectedSpotId,
    draftDate,
    draftStartHour,
    draftHours,
    commissionPct,
    selectedPaymentId,
    setSelectedPaymentId,
    confirmRazorpayBooking,
  } = useParkVolt();

  const [promoInput, setPromoInput] = useState("PARK20");

  const spot = spots.find((s) => s.id === selectedSpotId) ?? spots[0];
  const rawCost = spot.hourlyRate * draftHours;
  const discount = promoApplied ? Math.min(20, rawCost - 10) : 0;
  const parkingCost = rawCost - discount;
  const platformFee = Math.round((parkingCost * commissionPct) / 100);
  const vendorShare = parkingCost - platformFee;
  const walletInsufficient =
    selectedPaymentId === "pm-wallet" && walletBalance < parkingCost;

  return (
    <div className="max-w-[560px] mx-auto space-y-4">
      <div className="rounded-2xl bg-[#18181B] p-4 sm:p-5 text-[#FFFFFF] flex flex-wrap sm:flex-nowrap items-center justify-between gap-3">
        <div>
          <p className="text-xs text-[#A1A1AA]">ParkVolt Wallet Balance</p>
          <p className="mt-1 text-2xl font-semibold tabular-nums">
            {formatINR(walletBalance)}
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => topUpWallet(1000)}
            className="h-10 px-3.5 rounded-xl bg-[#27272A] border border-[#3F3F46] text-xs font-semibold text-[#FFFFFF] hover:bg-[#3F3F46] active:scale-95 cursor-pointer"
          >
            + ₹1,000 Top-up
          </button>
          <div className="h-10 w-10 rounded-xl bg-[#D97706] flex items-center justify-center text-[#FFFFFF]">
            <Wallet className="w-5 h-5" strokeWidth={1.75} />
          </div>
        </div>
      </div>

      <div className="rounded-2xl bg-[#FFFFFF] border border-[#E5E4E0] p-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-xs font-semibold text-[#18181B]">
              {spot.title} ({draftDate}, {formatHourLabel(draftStartHour)}–
              {formatHourLabel(draftStartHour + draftHours)})
            </p>
            <p className="text-[11px] text-[#71717A] tabular-nums">
              Razorpay Route Split: {formatINR(vendorShare)} Host •{" "}
              {formatINR(platformFee)} Platform ({commissionPct}%)
            </p>
          </div>
          <div className="text-right shrink-0">
            {discount > 0 && (
              <p className="text-[10px] text-[#71717A] line-through tabular-nums">
                {formatINR(rawCost)}
              </p>
            )}
            <span className="text-base font-semibold text-[#18181B] tabular-nums">
              {formatINR(parkingCost)}
            </span>
          </div>
        </div>

        {/* Promo Code Strip */}
        <div className="pt-2 border-t border-[#E5E4E0] flex items-center gap-2">
          <input
            value={promoInput}
            onChange={(e) => setPromoInput(e.target.value)}
            placeholder="Promo code (e.g. PARK20)"
            disabled={promoApplied}
            className="flex-1 rounded-xl bg-[#F7F7F6] border border-[#E5E4E0] px-3 py-2 text-base sm:text-xs font-mono uppercase focus:outline-none focus:border-[#18181B]"
          />
          {promoApplied ? (
            <button
              type="button"
              onClick={clearPromoCode}
              className="h-9 px-3 rounded-xl border border-[#E5E4E0] text-xs font-medium text-[#52525B] cursor-pointer active:scale-95"
            >
              Remove (-₹{discount})
            </button>
          ) : (
            <button
              type="button"
              onClick={() => applyPromoCode(promoInput)}
              className="h-9 px-3.5 rounded-xl bg-[#F2F1EF] border border-[#E5E4E0] text-xs font-semibold text-[#18181B] hover:bg-[#E5E4E0] cursor-pointer active:scale-95"
            >
              Apply
            </button>
          )}
        </div>
      </div>

      <div className="rounded-2xl bg-[#FFFFFF] border border-[#E5E4E0] p-4 space-y-2.5">
        <p className="text-xs font-semibold text-[#52525B]">
          Select Razorpay Payment Method
        </p>
        {INITIAL_PAYMENT_METHODS.map((pm) => {
          const active = selectedPaymentId === pm.id;
          return (
            <button
              key={pm.id}
              type="button"
              onClick={() => setSelectedPaymentId(pm.id)}
              className={`w-full rounded-xl border px-3.5 py-3 flex items-center justify-between cursor-pointer ${
                active
                  ? "bg-[#FEF3C7]/45 border-[#D97706]"
                  : "bg-[#F7F7F6] border-[#E5E4E0] hover:bg-[#F2F1EF]"
              }`}
            >
              <div className="flex items-center gap-3 text-left">
                <PaymentBrandMark type={pm.type} />
                <div>
                  <p className="text-xs font-semibold text-[#18181B]">
                    {pm.label}
                  </p>
                  <p className="text-[11px] text-[#71717A] tabular-nums">
                    {pm.sublabel}
                  </p>
                </div>
              </div>
              <span
                className={`h-4 w-4 rounded-full border flex items-center justify-center ${
                  active ? "border-[#D97706]" : "border-[#71717A]"
                }`}
              >
                {active && (
                  <span className="h-2 w-2 rounded-full bg-[#D97706]" />
                )}
              </span>
            </button>
          );
        })}

        {walletInsufficient && (
          <p className="text-xs text-[#B91C1C]">
            Insufficient Wallet balance. Click &ldquo;+ ₹1,000 Top-up&rdquo; above or pick UPI / Card.
          </p>
        )}

        <button
          type="button"
          disabled={walletInsufficient}
          onClick={confirmRazorpayBooking}
          className="mt-2 w-full py-3.5 rounded-xl bg-[#18181B] text-[#FFFFFF] text-xs font-semibold hover:bg-[#27272A] disabled:opacity-45 cursor-pointer"
        >
          Pay {formatINR(parkingCost)} &amp; Lock Time Slot
        </button>
      </div>
    </div>
  );
}

export function DriverCheckInScreen() {
  const { activeBooking, spots, markAsParked, setMobileScreen } = useParkVolt();
  const bookedSpot =
    spots.find((s) => s.id === activeBooking?.spotId) ?? spots[0];

  return (
    <div className="max-w-[540px] mx-auto rounded-2xl bg-[#FFFFFF] border border-[#E5E4E0] p-6 space-y-5 text-center">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => setMobileScreen("driver-home")}
          className="h-9 w-9 rounded-xl bg-[#F7F7F6] border border-[#E5E4E0] flex items-center justify-center cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <span className="text-xs font-mono text-[#71717A]">
          {activeBooking?.id ?? "BK-8941"} • Gate PIN #{activeBooking?.gatePin ?? bookedSpot.gatePin}
        </span>
        <div className="w-9" />
      </div>

      <div className="py-2 flex flex-col items-center">
        <div className="h-32 w-32 rounded-full bg-[#FEF3C7]/60 border border-[#FDE68A] flex items-center justify-center">
          <div className="h-20 w-20 rounded-full bg-[#FFFFFF] border border-[#E5E4E0] flex items-center justify-center text-[#18181B]">
            <QrCode className="w-10 h-10" strokeWidth={1.5} />
          </div>
        </div>

        <h2 className="mt-4 text-lg font-semibold text-[#18181B]">
          Software Check-In (No IoT Hardware Needed)
        </h2>
        <p className="mt-1 text-xs text-[#52525B] max-w-[360px]">
          Confirm arrival using any of these 3 real-world triggers — bay status immediately flips to{" "}
          <strong className="text-[#18181B]">Occupied / Parked</strong> for Host &amp; Admin:
        </p>
      </div>

      {/* Dynamic Turn-by-Turn Navigation Guidance */}
      <div className="rounded-xl bg-[#F7F7F6] border border-[#E5E4E0] p-3 text-left text-xs space-y-1">
        <div className="flex items-center justify-between">
          <span className="font-semibold text-[#18181B] flex items-center gap-1.5">
            <Navigation className="w-3.5 h-3.5 text-[#D97706]" />
            <span>Route to {bookedSpot.title}</span>
          </span>
          <span className="text-[11px] font-mono text-[#B45309]">
            {bookedSpot.walkMins + 2} mins • {bookedSpot.distanceKm} km
          </span>
        </div>
        <p className="text-[11px] text-[#52525B]">
          {bookedSpot.address} — {bookedSpot.gateInstruction}
        </p>
      </div>

      <div className="space-y-2.5 text-left">
        <button
          type="button"
          onClick={() => markAsParked("Driver QR")}
          className="w-full py-3.5 px-4 rounded-xl bg-[#D97706] text-[#FFFFFF] text-xs font-semibold hover:bg-[#B45309] flex items-center justify-between cursor-pointer"
        >
          <span className="flex items-center gap-2">
            <QrCode className="w-4 h-4" />
            <span>1. Scan Bay QR &amp; Mark Parked</span>
          </span>
          <span>Confirm</span>
        </button>

        <button
          type="button"
          onClick={() => markAsParked("GPS Geofence (32m)")}
          className="w-full py-3 px-4 rounded-xl bg-[#18181B] text-[#FFFFFF] text-xs font-semibold hover:bg-[#27272A] flex items-center justify-between cursor-pointer"
        >
          <span className="flex items-center gap-2">
            <LocateFixed className="w-4 h-4 text-[#D97706]" />
            <span>2. Verify GPS Geofence (32m from Bay)</span>
          </span>
          <span>Auto-Sync</span>
        </button>

        <button
          type="button"
          onClick={() => markAsParked("Vendor Gate PIN")}
          className="w-full py-3 px-4 rounded-xl bg-[#F7F7F6] border border-[#E5E4E0] text-[#18181B] text-xs font-semibold hover:border-[#18181B] flex items-center justify-between cursor-pointer"
        >
          <span className="flex items-center gap-2">
            <KeyRound className="w-4 h-4 text-[#D97706]" />
            <span>3. Host / Security Confirmed PIN #{activeBooking?.gatePin ?? "4821"}</span>
          </span>
          <span>Verify</span>
        </button>
      </div>
    </div>
  );
}

function LiveElapsedReadout({
  elapsedH,
  elapsedM,
}: {
  elapsedH: number;
  elapsedM: number;
}) {
  const [tickSec, setTickSec] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setTickSec((s) => (s + 1) % 60), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <p className="mt-0.5 text-sm font-semibold text-[#18181B] tabular-nums font-mono">
      {elapsedH > 0 ? `${elapsedH}h ` : ""}
      {elapsedM}m {String(tickSec).padStart(2, "0")}s
    </p>
  );
}

export function DriverTimerScreen() {
  const {
    activeBooking,
    bookings,
    extendActiveBooking,
    endParkingAndSettle,
    simulateTimeAdvance,
    triggerOverstayDemo,
    setMobileScreen,
  } = useParkVolt();

  const booking = activeBooking ?? bookings[0];
  const bookedMins = booking.durationHours * 60;
  const pct = Math.min(
    100,
    Math.round((booking.elapsedMinutes / bookedMins) * 100)
  );
  const isOverstay = booking.state === "OVERSTAY";
  const currentTotal = booking.baseAmount + booking.overstayFee;

  const r = 74;
  const circ = 2 * Math.PI * r;
  const dashOffset = circ - (pct / 100) * circ;
  const elapsedH = Math.floor(booking.elapsedMinutes / 60);
  const elapsedM = booking.elapsedMinutes % 60;

  return (
    <div className="max-w-[540px] mx-auto rounded-2xl bg-[#FFFFFF] border border-[#E5E4E0] p-4 sm:p-6 space-y-5">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setMobileScreen("driver-home")}
          className="h-9 w-9 rounded-xl bg-[#F7F7F6] border border-[#E5E4E0] flex items-center justify-center cursor-pointer shrink-0 active:scale-95"
        >
          <ChevronLeft className="w-4 h-4" strokeWidth={1.75} />
        </button>
        <div className="text-center min-w-0 flex-1">
          <p className="text-sm font-semibold text-[#18181B] truncate">
            {booking.vehicleName}
          </p>
          <p className="text-[11px] text-[#71717A] font-mono">
            {booking.vehiclePlate} • {booking.startTime}–{booking.endTime}
          </p>
        </div>
        <div className="w-9 sm:hidden shrink-0" />
        <div className="hidden sm:flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => simulateTimeAdvance(20)}
            className="px-2.5 py-1.5 rounded-xl bg-[#F7F7F6] border border-[#E5E4E0] text-[11px] font-medium cursor-pointer hover:bg-[#E5E4E0]"
          >
            +20m
          </button>
          <button
            type="button"
            onClick={triggerOverstayDemo}
            className="px-2.5 py-1.5 rounded-xl bg-[#FEE2E2] border border-[#FCA5A5] text-[11px] font-medium text-[#B91C1C] cursor-pointer hover:bg-[#FECACA]"
          >
            Test Overstay
          </button>
        </div>
      </div>

      {/* Mobile Demo Simulation Strip */}
      <div className="grid grid-cols-2 gap-2 sm:hidden">
        <button
          type="button"
          onClick={() => simulateTimeAdvance(20)}
          className="h-9 rounded-xl bg-[#F7F7F6] border border-[#E5E4E0] text-xs font-medium text-[#18181B] active:scale-95 cursor-pointer"
        >
          Simulate +20m
        </button>
        <button
          type="button"
          onClick={triggerOverstayDemo}
          className="h-9 rounded-xl bg-[#FEE2E2] border border-[#FCA5A5] text-xs font-medium text-[#B91C1C] active:scale-95 cursor-pointer"
        >
          Test Overstay
        </button>
      </div>

      <div className="text-center">
        <p className="text-sm font-semibold text-[#18181B] tabular-nums">
          Total: {formatINR(currentTotal)}
          {isOverstay && (
            <span className="ml-2 text-xs text-[#B91C1C]">
              (+{formatINR(booking.overstayFee)} overstay fine)
            </span>
          )}
        </p>
      </div>

      <div className="relative mx-auto w-[196px] h-[196px] flex items-center justify-center">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 180 180">
          <circle
            cx="90"
            cy="90"
            r={r}
            fill="none"
            stroke="#F2F1EF"
            strokeWidth="10"
          />
          <circle
            cx="90"
            cy="90"
            r={r}
            fill="none"
            stroke={isOverstay ? "#B91C1C" : "#D97706"}
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={dashOffset}
            className="transition-all duration-300"
          />
        </svg>
        <div className="absolute inset-6 rounded-full bg-[#F7F7F6] overflow-hidden flex items-center justify-center border border-[#E5E4E0]">
          <img
            src="/images/car-top-down.jpg"
            alt="Parked car overhead"
            className="w-[82px] h-[132px] object-contain mix-blend-multiply"
          />
        </div>
      </div>

      <div className="text-center">
        <p
          className={`text-base font-semibold tabular-nums ${
            isOverstay ? "text-[#B91C1C]" : "text-[#18181B]"
          }`}
        >
          {isOverstay
            ? `Overstay +${booking.overstayMinutes} mins`
            : `Parked • ${pct}% Elapsed`}
        </p>
        <p className="text-xs text-[#71717A] mt-0.5">
          {booking.spotTitle} • Checked in via {booking.checkedInBy ?? "Driver QR"}
        </p>
      </div>

      <div className="rounded-2xl bg-[#F7F7F6] border border-[#E5E4E0] p-3.5 grid grid-cols-2 divide-x divide-[#E5E4E0] text-center">
        <div>
          <p className="text-[11px] text-[#71717A]">Hourly Rate</p>
          <p className="mt-0.5 text-sm font-semibold text-[#18181B] tabular-nums">
            {formatINR(booking.hourlyRate)}/hr
          </p>
        </div>
        <div>
          <p className="text-[11px] text-[#71717A]">Live Elapsed</p>
          <LiveElapsedReadout elapsedH={elapsedH} elapsedM={elapsedM} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => extendActiveBooking(1)}
          className="py-3 rounded-xl bg-[#18181B] text-[#FFFFFF] text-xs font-semibold hover:bg-[#27272A] cursor-pointer"
        >
          Extend +1 Hr
        </button>
        <button
          type="button"
          onClick={endParkingAndSettle}
          className="py-3 rounded-xl bg-[#D97706] text-[#FFFFFF] text-xs font-semibold hover:bg-[#B45309] cursor-pointer"
        >
          End Parking
        </button>
      </div>
    </div>
  );
}

export function DriverCompleteScreen() {
  const { bookings, setMobileScreen } = useParkVolt();
  const latest = bookings[0];

  return (
    <div className="max-w-[500px] mx-auto rounded-2xl bg-[#FFFFFF] border border-[#E5E4E0] p-6 text-center space-y-6">
      <div>
        <p className="text-xs font-semibold text-[#18181B]">
          {latest.vehicleName}
        </p>
        <p className="text-[11px] text-[#71717A] font-mono">
          {latest.razorpayPaymentId}
        </p>
      </div>

      <div className="py-4 flex flex-col items-center">
        <div className="h-40 w-40 rounded-full bg-[#FEF3C7]/60 border border-dashed border-[#D97706]/50 flex items-center justify-center">
          <div className="h-24 w-24 rounded-full bg-[#F7F7F6] flex items-center justify-center">
            <div className="h-14 w-14 rounded-full bg-[#18181B] text-[#D97706] flex items-center justify-center">
              <Check className="w-7 h-7" strokeWidth={2.2} />
            </div>
          </div>
        </div>

        <p className="mt-6 text-lg font-semibold text-[#18181B] tabular-nums">
          Settled: {formatINR(latest.totalPaid)}
        </p>
        <p className="mt-1 text-xs text-[#52525B]">
          GST invoice issued • Host share queued via Razorpay Route
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => setMobileScreen("driver-receipts")}
          className="py-3 rounded-xl border border-[#E5E4E0] bg-[#F7F7F6] text-xs font-semibold text-[#18181B] cursor-pointer"
        >
          View GST Invoice
        </button>
        <button
          type="button"
          onClick={() => setMobileScreen("driver-home")}
          className="py-3 rounded-xl bg-[#18181B] text-[#FFFFFF] text-xs font-semibold cursor-pointer"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
}

export function DriverReceiptsScreen() {
  const { bookings } = useParkVolt();
  const [invoiceBooking, setInvoiceBooking] = useState<Booking | null>(null);

  const rules = [
    "UPI Autopay & Instant Razorpay settlement",
    "10-minute grace period before overstay billing",
    "Automatic 18% GST tax invoice (SAC 996743)",
    "Policy-guarded AI auto-refunds for occupied bays",
  ];

  return (
    <div className="max-w-[860px] mx-auto space-y-5">
      <h1 className="text-xl font-semibold text-[#18181B]">
        Payments &amp; GST Receipts
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {rules.map((r) => (
          <div
            key={r}
            className="rounded-xl bg-[#FFFFFF] border border-[#E5E4E0] px-3.5 py-3 flex items-center gap-2.5 text-xs text-[#18181B]"
          >
            <span className="h-5 w-5 rounded-md bg-[#18181B] text-[#D97706] flex items-center justify-center shrink-0">
              <Check className="w-3 h-3" strokeWidth={2.5} />
            </span>
            <span>{r}</span>
          </div>
        ))}
      </div>

      <div className="space-y-2.5">
        {bookings.map((b) => (
          <div
            key={b.id}
            className="rounded-2xl bg-[#FFFFFF] border border-[#E5E4E0] p-4 flex flex-wrap items-center justify-between gap-4"
          >
            <div className="min-w-0">
              <p className="text-sm font-semibold text-[#18181B] truncate">
                {b.spotTitle}
              </p>
              <p className="text-[11px] text-[#71717A] font-mono">
                {b.id} • {b.bookingDate} {b.startTime}–{b.endTime} •{" "}
                {b.vehiclePlate}
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <div className="text-right">
                <p className="text-sm font-semibold text-[#18181B] tabular-nums">
                  {formatINR(b.totalPaid + b.overstayFee)}
                </p>
                <p className="text-[11px] font-medium text-[#B45309]">
                  {b.state}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setInvoiceBooking(b)}
                className="px-3 py-1.5 rounded-xl bg-[#F7F7F6] border border-[#E5E4E0] text-[11px] font-semibold text-[#18181B] hover:border-[#18181B] cursor-pointer"
              >
                GST Invoice
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* GST Tax Invoice Modal */}
      {invoiceBooking && (
        <div className="fixed inset-0 z-50 bg-[#18181B]/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-[440px] rounded-2xl bg-[#FFFFFF] border border-[#E5E4E0] p-5 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E5E4E0] pb-3">
              <div>
                <p className="text-sm font-semibold text-[#18181B]">
                  Tax Invoice • {invoiceBooking.id}
                </p>
                <p className="text-[11px] text-[#71717A]">
                  ParkVolt Mobility Pvt Ltd • SAC 996743
                </p>
              </div>
              <button
                type="button"
                onClick={() => setInvoiceBooking(null)}
                className="h-8 w-8 rounded-lg bg-[#F7F7F6] border border-[#E5E4E0] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-[#52525B]">Location</span>
                <span className="font-medium text-[#18181B]">
                  {invoiceBooking.spotTitle}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#52525B]">Slot Window</span>
                <span className="font-mono text-[#18181B]">
                  {invoiceBooking.bookingDate} {invoiceBooking.startTime}–
                  {invoiceBooking.endTime}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#52525B]">Razorpay Ref</span>
                <span className="font-mono text-[#18181B]">
                  {invoiceBooking.razorpayPaymentId}
                </span>
              </div>
              <div className="border-t border-[#E5E4E0] pt-2 flex justify-between">
                <span className="text-[#52525B]">
                  Base Parking ({invoiceBooking.durationHours}h)
                </span>
                <span className="tabular-nums">
                  {formatINR(invoiceBooking.baseAmount)}
                </span>
              </div>
              {invoiceBooking.overstayFee > 0 && (
                <div className="flex justify-between text-[#B91C1C]">
                  <span>
                    Overstay Fine ({invoiceBooking.overstayMinutes}m)
                  </span>
                  <span className="tabular-nums">
                    {formatINR(invoiceBooking.overstayFee)}
                  </span>
                </div>
              )}
              <div className="flex justify-between text-[#71717A]">
                <span>CGST (9%) + SGST (9%) on Platform Fee</span>
                <span className="tabular-nums">
                  {formatINR(invoiceBooking.gstAmount)}
                </span>
              </div>
              <div className="border-t border-[#E5E4E0] pt-2 flex justify-between text-sm font-semibold text-[#18181B]">
                <span>Total Paid</span>
                <span className="tabular-nums">
                  {formatINR(
                    invoiceBooking.totalPaid + invoiceBooking.overstayFee
                  )}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setInvoiceBooking(null)}
              className="w-full py-2.5 rounded-xl bg-[#18181B] text-[#FFFFFF] text-xs font-semibold cursor-pointer"
            >
              Close Invoice
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export function DriverProfileScreen() {
  const { userRole, setUserRole, setMobileScreen, resetDemo } = useParkVolt();

  const items = [
    {
      label: "Vehicles & Plates",
      icon: CarFront,
      onClick: () => setMobileScreen("driver-vehicles"),
    },
    {
      label: "Payments & GST Receipts",
      icon: CreditCard,
      onClick: () => setMobileScreen("driver-receipts"),
    },
    {
      label: "24/7 AI Support & Auto-Refunds",
      icon: MessageSquareText,
      onClick: () => setMobileScreen("ai-support"),
    },
    {
      label: "Terms & Host Liability",
      icon: FileText,
      onClick: () => setMobileScreen("driver-receipts"),
    },
  ];

  return (
    <div className="max-w-[560px] mx-auto space-y-4">
      <div className="rounded-2xl bg-[#FFFFFF] border border-[#E5E4E0] overflow-hidden">
        <div className="h-16 bg-[#18181B] flex items-center justify-between px-4">
          <span className="text-xs text-[#D4D4D8]">
            Bengaluru • Verified Account
          </span>
          <ShieldCheck className="w-4 h-4 text-[#D97706]" />
        </div>
        <div className="px-4 pb-5 -mt-6 flex flex-col items-center text-center">
          <UserAvatar initials={userRole === "driver" ? "AM" : "RD"} size={52} />
          <h2 className="mt-2 text-base font-semibold text-[#18181B]">
            {userRole === "driver" ? "Aarav Mehta" : "Rohan Deshmukh"}
          </h2>
          <p className="text-xs text-[#71717A]">
            {userRole === "driver"
              ? "aarav.mehta@parkvolt.in"
              : "rohan.host@parkvolt.in"}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={() => {
          const next = userRole === "driver" ? "vendor" : "driver";
          setUserRole(next);
          setMobileScreen(next === "vendor" ? "vendor-dashboard" : "driver-home");
        }}
        className="w-full rounded-2xl bg-[#18181B] text-[#FFFFFF] px-4 py-3.5 flex items-center justify-between cursor-pointer hover:bg-[#27272A]"
      >
        <div className="flex items-center gap-3">
          <span className="h-9 w-9 rounded-xl bg-[#D97706] flex items-center justify-center">
            <Store className="w-4 h-4" />
          </span>
          <div className="text-left">
            <p className="text-xs font-semibold">
              {userRole === "driver"
                ? "Switch to Vendor (Host) Mode"
                : "Switch to Driver Mode"}
            </p>
            <p className="text-[11px] text-[#A1A1AA]">
              Manage driveways, time slots &amp; Razorpay payouts
            </p>
          </div>
        </div>
        <ChevronRight className="w-4 h-4 text-[#A1A1AA]" />
      </button>

      <div className="space-y-2">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              type="button"
              onClick={item.onClick}
              className="w-full rounded-xl bg-[#FFFFFF] border border-[#E5E4E0] px-4 py-3 flex items-center justify-between hover:border-[#18181B] cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <span className="h-8 w-8 rounded-lg bg-[#F2F1EF] text-[#18181B] flex items-center justify-center">
                  <Icon className="w-4 h-4" />
                </span>
                <span className="text-xs font-medium text-[#18181B]">
                  {item.label}
                </span>
              </div>
              <ChevronRight className="w-4 h-4 text-[#71717A]" />
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={() => setMobileScreen("ai-support")}
          className="h-11 rounded-xl border border-[#FDE68A] bg-[#FEF3C7]/60 text-[#B45309] text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
        >
          <MessageSquareText className="w-4 h-4" strokeWidth={1.75} />
          <span>24/7 AI Support Desk</span>
        </button>

        <button
          type="button"
          onClick={resetDemo}
          className="h-11 rounded-xl border border-[#E5E4E0] bg-[#FFFFFF] text-[#52525B] text-xs font-semibold flex items-center justify-center gap-1.5 hover:border-[#18181B] cursor-pointer active:scale-95"
        >
          <RotateCcw className="w-4 h-4" strokeWidth={1.75} />
          <span>Reset Prototype Data</span>
        </button>
      </div>
    </div>
  );
}
