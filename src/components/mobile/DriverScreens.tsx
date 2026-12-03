"use client";

import React, { useEffect, useState } from "react";
import {
  AlertCircle,
  ArrowDownLeft,
  ArrowUpRight,
  Bike,
  Building2,
  CarFront,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  CreditCard,
  ExternalLink,
  IndianRupee,
  KeyRound,
  Landmark,
  LocateFixed,
  MapPin,
  MessageSquareText,
  Navigation,
  Plus,
  QrCode,
  RotateCcw,
  Search,
  ShieldCheck,
  SlidersHorizontal,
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
    walletBalance,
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
    <div className="space-y-5 pv-enter">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-2xl bg-[#FFFFFF] border border-[#E5E4DF] p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold text-[#C2410C]">
                  Bengaluru • Ready to Park
                </p>
                <h1 className="text-xl sm:text-2xl font-semibold text-[#171717] tracking-tight mt-0.5">
                  Reserve Your Bay
                </h1>
                <p className="mt-1 text-xs text-[#71717A]">
                  {vehicle.name} •{" "}
                  <span className="font-mono text-[#171717]">{vehicle.plate}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setMobileScreen("driver-vehicles")}
                className="px-3 py-2 rounded-xl bg-[#F6F5F1] border border-[#E5E4DF] text-[11px] font-semibold text-[#171717] hover:border-[#171717] cursor-pointer shrink-0 active:scale-95"
              >
                Change Vehicle
              </button>
            </div>

            <div className="relative mt-4 rounded-2xl bg-[#F6F5F1] border border-[#E5E4DF] overflow-hidden px-4 py-3 flex items-center justify-center">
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
                  className="absolute top-3 right-3 px-3 py-1.5 rounded-xl bg-[#171717] text-[#FFFFFF] text-[11px] font-medium flex items-center gap-1.5 cursor-pointer"
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      activeBooking.state === "OVERSTAY"
                        ? "bg-[#B91C1C]"
                        : "bg-[#D97706]"
                    }`}
                  />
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

          <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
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
              className="text-left rounded-2xl bg-[#171717] p-4 sm:p-5 text-[#FFFFFF] flex flex-col justify-between min-h-[132px] cursor-pointer hover:bg-[#262626] active:scale-[0.99]"
            >
              <div className="flex items-center gap-1.5 text-xs text-[#D4D4D8]">
                <Clock className="w-4 h-4 text-[#D97706]" strokeWidth={1.75} />
                <span>{activeBooking ? "Active Session" : "Live Bays"}</span>
              </div>

              <div className="mt-3">
                <div className="relative h-8 w-full rounded-lg bg-[#262626] overflow-hidden flex items-center px-3">
                  <div
                    className="absolute inset-y-0 left-0 bg-[#C2410C] rounded-lg transition-all"
                    style={{ width: `${activeBooking ? Math.max(16, pct) : 100}%` }}
                  />
                  <span className="relative z-10 text-xs font-semibold tabular-nums text-[#FFFFFF]">
                    {activeBooking
                      ? `${pct}% elapsed`
                      : `${spots.filter((s) => s.status === "AVAILABLE").length} hubs open`}
                  </span>
                </div>
                <p className="mt-2 text-[11px] text-[#A1A1AA] truncate">
                  {activeBooking
                    ? `PIN #${activeBooking.gatePin} • ${activeBooking.checkedInBy ?? "Reserved"}`
                    : "Tap to pick a street bay"}
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setMobileScreen("driver-book")}
              className="text-left rounded-2xl bg-[#FFFFFF] border border-[#E5E4DF] p-4 sm:p-5 flex flex-col justify-between min-h-[132px] cursor-pointer hover:border-[#171717] active:scale-[0.99]"
            >
              <div className="flex items-center gap-1.5 text-xs text-[#52525B]">
                <Navigation className="w-4 h-4 text-[#C2410C]" strokeWidth={1.75} />
                <span>{activeBooking ? "Remaining" : "Nearest Bay"}</span>
              </div>

              <div>
                <div className="flex items-baseline gap-2">
                  <span
                    className={`text-xl sm:text-2xl font-semibold tabular-nums ${
                      activeBooking?.state === "OVERSTAY"
                        ? "text-[#B91C1C]"
                        : "text-[#171717]"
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
                    : "Slide hourly booking"}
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
                      : "Pass",
                  icon: QrCode,
                  target:
                    activeBooking?.state === "RESERVED"
                      ? "driver-checkin"
                      : "driver-timer",
                },
                { label: formatINR(walletBalance), icon: Wallet, target: "driver-payment" },
                { label: "Help Desk", icon: MessageSquareText, target: "ai-support" },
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
                  className="rounded-xl bg-[#FFFFFF] border border-[#E5E4DF] py-3 px-2 flex flex-col items-center justify-center gap-1 hover:border-[#171717] active:scale-95 transition-transform duration-100 cursor-pointer"
                >
                  <Icon className="w-4 h-4 text-[#C2410C]" strokeWidth={1.75} />
                  <span className="text-[11px] font-semibold text-[#171717] tabular-nums truncate max-w-full">
                    {q.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-2xl bg-[#FFFFFF] border border-[#E5E4DF] p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#171717]">
                <MapPin className="w-4 h-4 text-[#C2410C]" strokeWidth={1.75} />
                <span>Live Bengaluru Street Grid</span>
              </div>
              <button
                type="button"
                onClick={() => setMobileScreen("driver-map")}
                className="text-xs font-semibold text-[#C2410C] hover:underline cursor-pointer"
              >
                Full Map
              </button>
            </div>

            <WarmMap
              spots={spots}
              selectedSpotId={selectedSpotId}
              onSelectSpot={setSelectedSpotId}
              heightClass="h-[220px]"
              compact
            />

            <div className="rounded-xl bg-[#F6F5F1] border border-[#E5E4DF] p-3 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#171717] truncate">
                  {nearestSpot.title}
                </p>
                <p className="text-[11px] text-[#71717A] truncate">
                  {nearestSpot.address}
                </p>
                <p className="mt-1 text-xs font-semibold text-[#171717] tabular-nums">
                  {formatINR(nearestSpot.hourlyRate)}/hr •{" "}
                  <span className="text-[#C2410C]">
                    {nearestSpot.todaySlots.filter((s) => s.status === "FREE").length} open slots today
                  </span>
                </p>
              </div>
              <img
                src={getSpotPhoto(nearestSpot.photoVariant)}
                alt={nearestSpot.title}
                className="w-20 h-14 rounded-xl object-cover border border-[#E5E4DF] shrink-0"
              />
            </div>

            <button
              type="button"
              onClick={() => {
                setSelectedSpotId(nearestSpot.id);
                setMobileScreen("driver-book");
              }}
              className="w-full h-11 rounded-xl bg-[#C2410C] text-[#FFFFFF] text-xs font-semibold hover:bg-[#9A3412] active:scale-[0.99] cursor-pointer"
            >
              Book Time Window • {formatINR(nearestSpot.hourlyRate)}/hr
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
  const [selectedBayId, setSelectedBayId] = useState<string>("Bay P-01");
  const [activePhotoIdx, setActivePhotoIdx] = useState<number>(0);

  const gallery =
    spot.galleryImages.length > 0
      ? spot.galleryImages
      : [getSpotPhoto(spot.photoVariant)];
  const activePhoto = gallery[activePhotoIdx] ?? gallery[0];

  const bayOptions = [
    { id: "Bay P-01", label: "Bay P-01 • Standard" },
    ...(spot.vehicleTypes.includes("EV")
      ? [{ id: "Bay P-02", label: "Bay P-02 • EV 7.4kW" }]
      : []),
    { id: "Bay P-03", label: "Bay P-03 • Compact" },
  ];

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
      ? `${formatHourLabel(conflictIssue.hr)} extends past closing time (11:00 PM). Slide earlier or shorten duration.`
      : `${conflictIssue.slot.label} is unavailable (${conflictIssue.slot.status.toLowerCase()}). Slide to an open window.`
    : null;

  const vehicleCompatible = spot.vehicleTypes.includes(vehicle.type);
  const isUnavailable =
    spot.status === "BLOCKED_BY_VENDOR" ||
    spot.availableBays === 0 ||
    Boolean(conflictIssue) ||
    !vehicleCompatible;

  const totalCost = spot.hourlyRate * hours;
  const freeCount = slots.filter((sl) => sl.status === "FREE").length;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start pb-24 lg:pb-0 pv-enter">
      {/* Left 7 cols: Editorial Venue Photo Hero + Playo Timeline Slider */}
      <div className="lg:col-span-7 space-y-4">
        <div className="flex items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => setMobileScreen("driver-map")}
              className="h-9 w-9 rounded-xl bg-[#FFFFFF] border border-[#E5E4DF] flex items-center justify-center cursor-pointer shrink-0 active:scale-95"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="min-w-0">
              <h1 className="text-base sm:text-lg font-semibold text-[#171717] truncate">
                {spot.title}
              </h1>
              <p className="text-xs text-[#71717A] truncate">{spot.address}</p>
            </div>
          </div>

          <a
            href={`https://www.google.com/maps/dir/?api=1&destination=${spot.lat},${spot.lng}`}
            target="_blank"
            rel="noopener noreferrer"
            className="h-9 px-3 rounded-xl bg-[#FFFFFF] border border-[#E5E4DF] text-[11px] font-semibold text-[#171717] inline-flex items-center gap-1.5 shrink-0 hover:border-[#171717]"
          >
            <Navigation className="w-3.5 h-3.5 text-[#C2410C]" />
            <span className="hidden sm:inline">Directions</span>
            <ExternalLink className="w-3 h-3 text-[#71717A]" />
          </a>
        </div>

        {/* Editorial Venue Photo Card */}
        <div className="rounded-2xl bg-[#FFFFFF] border border-[#E5E4DF] p-3.5 space-y-3">
          <div className="relative rounded-xl overflow-hidden border border-[#E5E4DF]">
            <img
              src={activePhoto}
              alt={spot.title}
              className="w-full h-52 sm:h-64 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#171717]/75 via-[#171717]/15 to-transparent flex flex-col justify-end p-4 text-[#FFFFFF]">
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-1 rounded-full bg-[#FFFFFF]/20 backdrop-blur-xs text-[11px] font-semibold inline-flex items-center gap-1">
                  <Star className="w-3 h-3 text-[#F59E0B] fill-[#F59E0B]" />
                  <span>{spot.rating} • Verified Host</span>
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[#C2410C] text-[11px] font-semibold tabular-nums">
                  {formatINR(spot.hourlyRate)}/hr
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            {gallery.map((img, idx) => (
              <button
                key={`${img}-${idx}`}
                type="button"
                onClick={() => setActivePhotoIdx(idx)}
                className={`rounded-xl overflow-hidden border-2 cursor-pointer ${
                  activePhotoIdx === idx
                    ? "border-[#C2410C]"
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

        {/* Playo-Inspired Time-Slot Timeline & Slider Card */}
        <div className="rounded-2xl bg-[#FFFFFF] border border-[#E5E4DF] p-4 sm:p-5 space-y-4">
          {/* Date Strip + Bay Selector */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-semibold text-[#171717] flex items-center gap-1.5">
                <SlidersHorizontal className="w-4 h-4 text-[#C2410C]" />
                <span>Slide to Select Time Window</span>
              </h2>
              <p className="text-[11px] text-[#71717A] mt-0.5 tabular-nums">
                {freeCount} open hours on {dateTab} • {spot.schedule}
              </p>
            </div>

            <div className="inline-flex rounded-xl bg-[#EFEDE7] p-1 border border-[#E5E4DF]">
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
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                    dateTab === d
                      ? "bg-[#171717] text-[#FFFFFF]"
                      : "text-[#52525B]"
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          {/* Bay Picker Chips (Playo Court Switcher style) */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
            {bayOptions.map((bay) => {
              const active = selectedBayId === bay.id;
              return (
                <button
                  key={bay.id}
                  type="button"
                  onClick={() => setSelectedBayId(bay.id)}
                  className={`h-8 px-3 rounded-xl text-[11px] font-semibold border whitespace-nowrap cursor-pointer shrink-0 ${
                    active
                      ? "bg-[#171717] text-[#FFFFFF] border-[#171717]"
                      : "bg-[#F6F5F1] text-[#52525B] border-[#E5E4DF] hover:text-[#171717]"
                  }`}
                >
                  {bay.label}
                </button>
              );
            })}
          </div>

          {/* Live Window Readout Banner */}
          <div className="rounded-2xl bg-[#171717] text-[#FFFFFF] p-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-[11px] text-[#A1A1AA]">
                Selected Time Slot • {selectedBayId}
              </p>
              <p className="mt-0.5 text-lg sm:text-xl font-semibold tabular-nums">
                {formatHourLabel(startHour)} → {formatHourLabel(startHour + hours)}
              </p>
            </div>
            <div className="text-right">
              <p className="text-[11px] text-[#F59E0B] font-semibold tabular-nums">
                {hours} {hours === 1 ? "Hour" : "Hours"} × {formatINR(spot.hourlyRate)}/hr
              </p>
              <p className="mt-0.5 text-xl font-semibold tabular-nums">
                {formatINR(totalCost)}
              </p>
            </div>
          </div>

          {/* Continuous 17-Hour Visual Timeline Ruler (Tap any block to snap!) */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[11px] text-[#71717A]">
              <span>Timeline (06 AM – 11 PM)</span>
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1">
                  <span className="h-2 w-2 rounded-xs bg-[#C2410C]" /> Selected
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2 w-2 rounded-xs bg-[#D4D2CC]" /> Booked
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2 w-2 rounded-xs border border-[#D4D2CC] bg-[#FFFFFF]" /> Open
                </span>
              </div>
            </div>

            <div className="grid grid-cols-[repeat(17,minmax(0,1fr))] gap-1 p-1.5 rounded-xl bg-[#F6F5F1] border border-[#E5E4DF]">
              {slots.map((sl) => {
                const inRange = selectedRange.includes(sl.hour);
                const unavailable = sl.status !== "FREE";
                return (
                  <button
                    key={sl.hour}
                    type="button"
                    disabled={unavailable}
                    title={`${sl.label} – ${sl.endLabel} (${sl.status})`}
                    onClick={() => setStartHour(sl.hour)}
                    className={`h-8 rounded-md text-[9px] font-semibold tabular-nums flex items-center justify-center transition-colors ${
                      inRange && unavailable
                        ? "bg-[#B91C1C] text-[#FFFFFF] cursor-not-allowed"
                        : inRange
                        ? "bg-[#C2410C] text-[#FFFFFF] cursor-pointer"
                        : unavailable
                        ? "bg-[#D4D2CC] text-[#71717A] cursor-not-allowed"
                        : "bg-[#FFFFFF] border border-[#E5E4DF] text-[#52525B] hover:border-[#171717] cursor-pointer"
                    }`}
                  >
                    {sl.hour > 12 ? sl.hour - 12 : sl.hour}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dual Playo Range Sliders (Start Hour + Duration) */}
          <div className="rounded-xl bg-[#F6F5F1] border border-[#E5E4DF] p-3.5 space-y-3.5">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-[#52525B]">
                  Start Time Slider
                </span>
                <span className="font-semibold text-[#171717] tabular-nums">
                  {formatHourLabel(startHour)}
                </span>
              </div>
              <input
                type="range"
                aria-label="Start hour slider"
                min={6}
                max={22}
                step={1}
                value={startHour}
                onChange={(e) => setStartHour(Number(e.target.value))}
                className="w-full accent-[#C2410C] cursor-pointer h-2"
              />
              <div className="flex justify-between text-[10px] text-[#71717A] tabular-nums">
                <span>06 AM</span>
                <span>10 AM</span>
                <span>02 PM</span>
                <span>06 PM</span>
                <span>10 PM</span>
              </div>
            </div>

            <div className="pt-2 border-t border-[#E5E4DF] space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-[#52525B]">
                  Duration Slider
                </span>
                <span className="font-semibold text-[#C2410C] tabular-nums">
                  {hours} {hours === 1 ? "Hour" : "Hours"} ({hours * 60} mins)
                </span>
              </div>
              <input
                type="range"
                aria-label="Duration slider"
                min={1}
                max={6}
                step={1}
                value={hours}
                onChange={(e) => setHours(Number(e.target.value))}
                className="w-full accent-[#C2410C] cursor-pointer h-2"
              />
              <div className="flex flex-wrap gap-1.5 pt-1">
                {[1, 2, 3, 4, 6].map((h) => (
                  <button
                    key={h}
                    type="button"
                    onClick={() => setHours(h)}
                    className={`px-3 py-1 rounded-lg text-[11px] font-semibold border cursor-pointer tabular-nums ${
                      hours === h
                        ? "bg-[#171717] text-[#FFFFFF] border-[#171717]"
                        : "bg-[#FFFFFF] text-[#52525B] border-[#E5E4DF]"
                    }`}
                  >
                    {h}h
                  </button>
                ))}
              </div>
            </div>
          </div>

          {conflictMessage && (
            <div className="rounded-xl bg-[#FEE2E2] border border-[#FCA5A5] px-3.5 py-2.5 flex items-center gap-2 text-xs text-[#B91C1C]">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{conflictMessage}</span>
            </div>
          )}

          {/* Detailed Hour Pills (scrollable/compact confirmation) */}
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
                      ? "bg-[#EFEDE7] border-[#E5E4DF] text-[#A1A1AA] line-through cursor-not-allowed"
                      : isSelected
                      ? "bg-[#171717] border-[#171717] text-[#FFFFFF] cursor-pointer"
                      : "bg-[#FFFFFF] border-[#E5E4DF] text-[#171717] hover:border-[#C2410C] cursor-pointer"
                  }`}
                >
                  <p className="text-[11px] font-semibold">{sl.label}</p>
                  <p
                    className={`text-[10px] ${
                      isSelected ? "text-[#F59E0B]" : "text-[#71717A]"
                    }`}
                  >
                    {sl.status === "BOOKED"
                      ? "Booked"
                      : sl.status === "BLOCKED"
                      ? "Paused"
                      : formatINR(spot.hourlyRate)}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Right 5 cols: Playo Price Breakdown & Checkout Summary + Reviews */}
      <div className="lg:col-span-5 space-y-4">
        <div className="rounded-2xl bg-[#FFFFFF] border border-[#E5E4DF] p-5 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#52525B]">
              Booking &amp; Price Breakdown
            </span>
            <span className="text-base font-semibold text-[#C2410C] tabular-nums">
              {formatINR(spot.hourlyRate)}/hr
            </span>
          </div>

          <div className="rounded-xl bg-[#F6F5F1] border border-[#E5E4DF] p-3.5 space-y-2.5 text-xs">
            <div className="flex justify-between">
              <span className="text-[#52525B]">Time Window</span>
              <span className="font-semibold text-[#171717] tabular-nums">
                {dateTab}, {formatHourLabel(startHour)} –{" "}
                {formatHourLabel(startHour + hours)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#52525B]">Slot Rate ({hours} hrs)</span>
              <span className="font-medium text-[#171717] tabular-nums">
                {formatINR(spot.hourlyRate)} × {hours} = {formatINR(totalCost)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#52525B]">Vehicle Match</span>
              <span
                className={`font-semibold ${
                  vehicleCompatible ? "text-[#171717]" : "text-[#B91C1C]"
                }`}
              >
                {vehicle.name} ({vehicleCompatible ? "Fits" : "Too large"})
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#52525B]">Host Rating</span>
              <span className="font-medium text-[#171717] inline-flex items-center gap-1">
                <span>{spot.vendorName} •</span>
                <Star className="w-3 h-3 text-[#D97706] fill-[#D97706]" />
                <span>{spot.rating}</span>
              </span>
            </div>
            <div className="pt-2 border-t border-[#E5E4DF] flex justify-between font-semibold text-sm text-[#171717]">
              <span>Total Payable (Incl. GST)</span>
              <span className="tabular-nums">{formatINR(totalCost)}</span>
            </div>
          </div>

          <div className="rounded-xl bg-[#FFEDD5]/60 border border-[#FED7AA] p-3 text-[11px] text-[#9A3412]">
            <strong>Gate Instructions:</strong> {spot.gateInstruction}
          </div>

          <button
            type="button"
            disabled={isUnavailable}
            onClick={() =>
              startBookingCheckout(spot.id, dateTab, startHour, hours)
            }
            className={`w-full h-11 rounded-xl text-xs font-semibold ${
              isUnavailable
                ? "bg-[#E5E4DF] text-[#71717A] cursor-not-allowed"
                : "bg-[#C2410C] text-[#FFFFFF] hover:bg-[#9A3412] cursor-pointer"
            }`}
          >
            {conflictIssue
              ? "Slot Conflict — Adjust Slider"
              : !vehicleCompatible
              ? "Vehicle Not Supported at Bay"
              : `Continue to Pay • ${formatINR(totalCost)}`}
          </button>
        </div>

        {/* Driver Reviews */}
        {spot.reviews.length > 0 && (
          <div className="rounded-2xl bg-[#FFFFFF] border border-[#E5E4DF] p-5 space-y-3">
            <p className="text-xs font-semibold text-[#171717] flex items-center gap-1.5">
              <Star className="w-3.5 h-3.5 text-[#D97706] fill-[#D97706]" />
              <span>Driver Reviews ({spot.reviews.length})</span>
            </p>
            {spot.reviews.map((rev) => (
              <div
                key={rev.id}
                className="rounded-xl bg-[#F6F5F1] border border-[#E5E4DF] p-3 text-xs space-y-1"
              >
                <div className="flex justify-between">
                  <span className="font-semibold text-[#171717]">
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
      <div className="lg:hidden fixed bottom-[64px] inset-x-0 z-30 border-t border-[#E5E4DF] bg-[#FFFFFF] px-3.5 py-2.5 flex items-center justify-between gap-3 shadow-sm">
        <div className="min-w-0">
          <p className="text-[11px] text-[#71717A] tabular-nums truncate">
            {dateTab}, {formatHourLabel(startHour)} – {formatHourLabel(startHour + hours)}
          </p>
          <p className="text-sm font-semibold text-[#171717] tabular-nums">
            {conflictIssue
              ? "Slot conflict"
              : !vehicleCompatible
              ? "Size mismatch"
              : `${formatINR(totalCost)} (${hours} ${hours === 1 ? "hr" : "hrs"})`}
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
              ? "bg-[#E5E4DF] text-[#71717A] cursor-not-allowed"
              : "bg-[#C2410C] text-[#FFFFFF] hover:bg-[#9A3412] cursor-pointer"
          }`}
        >
          {isUnavailable ? "Adjust Slot" : `Continue • ${formatINR(totalCost)}`}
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
    walletTransactions,
    bankAccount,
    topUpWallet,
    withdrawFromWallet,
    checkoutPending,
    setMobileScreen,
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
  const [walletDrawer, setWalletDrawer] = useState<"none" | "add" | "withdraw">("none");
  const [customAmt, setCustomAmt] = useState("500");
  const [withdrawDest, setWithdrawDest] = useState<"bank" | "upi">("bank");

  const spot = spots.find((s) => s.id === selectedSpotId) ?? spots[0];
  const rawCost = spot.hourlyRate * draftHours;
  const discount = promoApplied ? Math.min(20, rawCost - 10) : 0;
  const parkingCost = rawCost - discount;
  const platformFee = Math.round((parkingCost * commissionPct) / 100);
  const vendorShare = parkingCost - platformFee;
  const walletInsufficient =
    selectedPaymentId === "pm-wallet" && walletBalance < parkingCost;

  const parsedCustom = Math.max(0, Number(customAmt) || 0);

  return (
    <div className="max-w-[620px] mx-auto space-y-4 pv-enter">
      {/* Wallet Hero Card with Add Money + Withdraw */}
      <div className="rounded-2xl bg-[#171717] p-5 text-[#FFFFFF] space-y-4">
        <div className="flex flex-wrap sm:flex-nowrap items-start justify-between gap-3">
          <div>
            <p className="text-xs text-[#A1A1AA]">ParkVolt Wallet Balance</p>
            <p className="mt-1 text-3xl font-semibold tabular-nums">
              {formatINR(walletBalance)}
            </p>
            <p className="mt-1 text-[11px] text-[#D4D4D8] flex items-center gap-1.5">
              <Landmark className="w-3.5 h-3.5 text-[#F59E0B]" />
              <span>
                {bankAccount.bankName} {bankAccount.accountNumberMasked} • {bankAccount.upiId}
              </span>
            </p>
          </div>
          <div className="h-11 w-11 rounded-xl bg-[#C2410C] flex items-center justify-center text-[#FFFFFF] shrink-0">
            <Wallet className="w-5 h-5" strokeWidth={1.75} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-[#262626]">
          <button
            type="button"
            onClick={() =>
              setWalletDrawer((d) => (d === "add" ? "none" : "add"))
            }
            className={`h-10 rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer active:scale-95 ${
              walletDrawer === "add"
                ? "bg-[#C2410C] text-[#FFFFFF]"
                : "bg-[#262626] text-[#FFFFFF] hover:bg-[#3F3F46]"
            }`}
          >
            <ArrowDownLeft className="w-4 h-4 text-[#F59E0B]" />
            <span>Add Money</span>
          </button>

          <button
            type="button"
            onClick={() =>
              setWalletDrawer((d) => (d === "withdraw" ? "none" : "withdraw"))
            }
            className={`h-10 rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer active:scale-95 ${
              walletDrawer === "withdraw"
                ? "bg-[#FFFFFF] text-[#171717]"
                : "bg-[#262626] text-[#FFFFFF] hover:bg-[#3F3F46]"
            }`}
          >
            <ArrowUpRight className="w-4 h-4 text-[#F59E0B]" />
            <span>Withdraw to Bank</span>
          </button>
        </div>

        {/* Inline Add Money / Withdraw Panel */}
        {walletDrawer !== "none" && (
          <div className="rounded-xl bg-[#262626] border border-[#3F3F46] p-3.5 space-y-3 pv-enter">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-[#FFFFFF]">
                {walletDrawer === "add"
                  ? "Instant UPI / Card Top-up"
                  : "Withdraw Money from Wallet"}
              </p>
              <button
                type="button"
                onClick={() => setWalletDrawer("none")}
                className="text-[#A1A1AA] hover:text-[#FFFFFF] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(walletDrawer === "add"
                ? [200, 500, 1000, 2000]
                : [500, 1000, 2000, walletBalance]
              ).map((amt, idx) => (
                <button
                  key={`${amt}-${idx}`}
                  type="button"
                  onClick={() => setCustomAmt(String(amt))}
                  className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold tabular-nums cursor-pointer ${
                    Number(customAmt) === amt
                      ? "bg-[#C2410C] text-[#FFFFFF]"
                      : "bg-[#171717] text-[#D4D4D8] border border-[#3F3F46]"
                  }`}
                >
                  {walletDrawer === "withdraw" && idx === 3
                    ? `All (${formatINR(walletBalance)})`
                    : formatINR(amt)}
                </button>
              ))}
            </div>

            {walletDrawer === "withdraw" && (
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setWithdrawDest("bank")}
                  className={`p-2 rounded-lg border text-left text-[11px] cursor-pointer ${
                    withdrawDest === "bank"
                      ? "border-[#F59E0B] bg-[#171717] text-[#FFFFFF]"
                      : "border-[#3F3F46] text-[#A1A1AA]"
                  }`}
                >
                  <p className="font-semibold">Bank IMPS</p>
                  <p className="text-[10px] truncate">
                    {bankAccount.bankName} {bankAccount.accountNumberMasked}
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => setWithdrawDest("upi")}
                  className={`p-2 rounded-lg border text-left text-[11px] cursor-pointer ${
                    withdrawDest === "upi"
                      ? "border-[#F59E0B] bg-[#171717] text-[#FFFFFF]"
                      : "border-[#3F3F46] text-[#A1A1AA]"
                  }`}
                >
                  <p className="font-semibold">Instant UPI</p>
                  <p className="text-[10px] truncate">{bankAccount.upiId}</p>
                </button>
              </div>
            )}

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
              <input
                type="number"
                value={customAmt}
                onChange={(e) => setCustomAmt(e.target.value)}
                placeholder="Enter INR amount"
                className="flex-1 min-w-0 rounded-xl bg-[#171717] border border-[#3F3F46] px-3 py-2 text-base sm:text-xs text-[#FFFFFF] tabular-nums focus:outline-none focus:border-[#F59E0B]"
              />
              <button
                type="button"
                onClick={() => {
                  if (walletDrawer === "add") {
                    if (parsedCustom > 0) {
                      topUpWallet(parsedCustom, bankAccount.upiId);
                      setWalletDrawer("none");
                    }
                  } else {
                    const dest =
                      withdrawDest === "upi"
                        ? bankAccount.upiId
                        : `${bankAccount.bankName} ${bankAccount.accountNumberMasked}`;
                    if (withdrawFromWallet(parsedCustom, dest)) {
                      setWalletDrawer("none");
                    }
                  }
                }}
                className="h-10 px-4 rounded-xl bg-[#C2410C] text-[#FFFFFF] text-xs font-semibold hover:bg-[#9A3412] cursor-pointer shrink-0"
              >
                {walletDrawer === "add"
                  ? `Add ${formatINR(parsedCustom)}`
                  : `Send ${formatINR(parsedCustom)}`}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Active Slot Checkout Summary */}
      <div className="rounded-2xl bg-[#FFFFFF] border border-[#E5E4DF] p-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <span className="text-[10px] font-semibold text-[#C2410C]">
              {checkoutPending ? "Ready to Lock Slot" : "Selected Bay Draft"}
            </span>
            <p className="text-xs font-semibold text-[#171717] mt-0.5">
              {spot.title} ({draftDate}, {formatHourLabel(draftStartHour)}–
              {formatHourLabel(draftStartHour + draftHours)})
            </p>
            <p className="text-[11px] text-[#71717A] tabular-nums">
              Host share: {formatINR(vendorShare)} • Platform fee ({commissionPct}%): {formatINR(platformFee)}
            </p>
          </div>
          <div className="text-right shrink-0">
            {discount > 0 && (
              <p className="text-[10px] text-[#71717A] line-through tabular-nums">
                {formatINR(rawCost)}
              </p>
            )}
            <span className="text-base font-semibold text-[#171717] tabular-nums">
              {formatINR(parkingCost)}
            </span>
          </div>
        </div>

        {/* Promo Code Strip */}
        <div className="pt-2 border-t border-[#E5E4DF] flex items-center gap-2">
          <input
            value={promoInput}
            onChange={(e) => setPromoInput(e.target.value)}
            placeholder="Promo code (e.g. PARK20)"
            disabled={promoApplied}
            className="flex-1 rounded-xl bg-[#F6F5F1] border border-[#E5E4DF] px-3 py-2 text-base sm:text-xs font-mono uppercase focus:outline-none focus:border-[#171717]"
          />
          {promoApplied ? (
            <button
              type="button"
              onClick={clearPromoCode}
              className="h-9 px-3 rounded-xl border border-[#E5E4DF] text-xs font-medium text-[#52525B] cursor-pointer active:scale-95"
            >
              Remove (-₹{discount})
            </button>
          ) : (
            <button
              type="button"
              onClick={() => applyPromoCode(promoInput)}
              className="h-9 px-3.5 rounded-xl bg-[#EFEDE7] border border-[#E5E4DF] text-xs font-semibold text-[#171717] hover:bg-[#E5E4DF] cursor-pointer active:scale-95"
            >
              Apply
            </button>
          )}
        </div>
      </div>

      {/* Razorpay Payment Methods */}
      <div className="rounded-2xl bg-[#FFFFFF] border border-[#E5E4DF] p-4 space-y-2.5">
        <p className="text-xs font-semibold text-[#52525B]">
          Pay via Wallet, UPI, or Card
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
                  ? "bg-[#FFEDD5]/55 border-[#C2410C]"
                  : "bg-[#F6F5F1] border-[#E5E4DF] hover:bg-[#EFEDE7]"
              }`}
            >
              <div className="flex items-center gap-3 text-left">
                <PaymentBrandMark type={pm.type} />
                <div>
                  <p className="text-xs font-semibold text-[#171717]">
                    {pm.label}
                  </p>
                  <p className="text-[11px] text-[#71717A] tabular-nums">
                    {pm.id === "pm-wallet"
                      ? `Balance: ${formatINR(walletBalance)}`
                      : pm.id === "pm-upi"
                      ? `${bankAccount.upiId} • Instant`
                      : pm.sublabel}
                  </p>
                </div>
              </div>
              <span
                className={`h-4 w-4 rounded-full border flex items-center justify-center ${
                  active ? "border-[#C2410C]" : "border-[#71717A]"
                }`}
              >
                {active && (
                  <span className="h-2 w-2 rounded-full bg-[#C2410C]" />
                )}
              </span>
            </button>
          );
        })}

        {walletInsufficient && (
          <p className="text-xs text-[#B91C1C]">
            Wallet balance too low. Tap &ldquo;Add Money&rdquo; above or pick UPI / Card.
          </p>
        )}

        <button
          type="button"
          disabled={walletInsufficient}
          onClick={confirmRazorpayBooking}
          className="mt-2 w-full h-11 rounded-xl bg-[#171717] text-[#FFFFFF] text-xs font-semibold hover:bg-[#262626] disabled:opacity-45 cursor-pointer"
        >
          Pay {formatINR(parkingCost)} &amp; Lock Time Slot
        </button>
      </div>

      {/* Recent Wallet Passbook Ledger */}
      <div className="rounded-2xl bg-[#FFFFFF] border border-[#E5E4DF] p-4 space-y-3">
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold text-[#171717]">
            Wallet Passbook &amp; Transfers
          </p>
          <button
            type="button"
            onClick={() => setMobileScreen("driver-profile")}
            className="text-[11px] font-semibold text-[#C2410C] hover:underline cursor-pointer"
          >
            Bank Details
          </button>
        </div>

        <div className="divide-y divide-[#E5E4DF]">
          {walletTransactions.slice(0, 5).map((tx) => {
            const isCredit = tx.amount > 0;
            return (
              <div
                key={tx.id}
                className="py-2.5 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className={`h-8 w-8 rounded-lg flex items-center justify-center shrink-0 ${
                      isCredit
                        ? "bg-[#FFEDD5] text-[#C2410C]"
                        : "bg-[#F6F5F1] text-[#171717]"
                    }`}
                  >
                    {isCredit ? (
                      <ArrowDownLeft className="w-4 h-4" />
                    ) : (
                      <ArrowUpRight className="w-4 h-4" />
                    )}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#171717] truncate">
                      {tx.title}
                    </p>
                    <p className="text-[10px] text-[#71717A] truncate">
                      {tx.subtitle} • {tx.timestamp}
                    </p>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <p
                    className={`text-xs font-semibold tabular-nums ${
                      isCredit ? "text-[#C2410C]" : "text-[#171717]"
                    }`}
                  >
                    {isCredit ? `+${formatINR(tx.amount)}` : `-${formatINR(Math.abs(tx.amount))}`}
                  </p>
                  <p className="text-[9px] font-mono text-[#71717A]">
                    {tx.refId}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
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

        <h2 className="mt-4 text-lg font-semibold text-[#171717]">
          Arrive &amp; Check In
        </h2>
        <p className="mt-1 text-xs text-[#52525B] max-w-[360px]">
          Confirm your arrival using the bay QR standee, 32m GPS match, or Gate PIN — the bay updates immediately for you and your host.
        </p>
      </div>

      {/* Dynamic Turn-by-Turn Navigation Guidance + Google Maps Launch */}
      <div className="rounded-xl bg-[#F6F5F1] border border-[#E5E4DF] p-3.5 text-left text-xs space-y-2">
        <div className="flex items-center justify-between gap-2">
          <span className="font-semibold text-[#171717] flex items-center gap-1.5 min-w-0">
            <Navigation className="w-3.5 h-3.5 text-[#C2410C] shrink-0" />
            <span className="truncate">Route to {bookedSpot.title}</span>
          </span>
          <span className="text-[11px] font-mono text-[#C2410C] shrink-0">
            {bookedSpot.walkMins + 2} mins • {bookedSpot.distanceKm} km
          </span>
        </div>
        <p className="text-[11px] text-[#52525B]">
          {bookedSpot.address} — {bookedSpot.gateInstruction}
        </p>
        <a
          href={`https://www.google.com/maps/dir/?api=1&destination=${bookedSpot.lat},${bookedSpot.lng}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#C2410C] hover:underline"
        >
          <span>Open Turn-by-Turn in Google Maps</span>
          <ExternalLink className="w-3 h-3" />
        </a>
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
  const {
    userRole,
    setUserRole,
    setMobileScreen,
    resetDemo,
    bankAccount,
    updateBankAccount,
    walletBalance,
  } = useParkVolt();

  const [editingAccount, setEditingAccount] = useState(false);
  const [upiDraft, setUpiDraft] = useState(bankAccount.upiId);
  const [bankDraft, setBankDraft] = useState(bankAccount.bankName);
  const [ifscDraft, setIfscDraft] = useState(bankAccount.ifsc);
  const [phoneDraft, setPhoneDraft] = useState(bankAccount.phone);
  const [dlDraft, setDlDraft] = useState(bankAccount.dlNumber);

  const items = [
    {
      label: "Vehicles & Plates",
      icon: CarFront,
      onClick: () => setMobileScreen("driver-vehicles"),
    },
    {
      label: `ParkVolt Wallet (${formatINR(walletBalance)})`,
      icon: Wallet,
      onClick: () => setMobileScreen("driver-payment"),
    },
    {
      label: "Payments & GST Receipts",
      icon: CreditCard,
      onClick: () => setMobileScreen("driver-receipts"),
    },
    {
      label: "Help & Instant Refunds",
      icon: MessageSquareText,
      onClick: () => setMobileScreen("ai-support"),
    },
  ];

  return (
    <div className="max-w-[580px] mx-auto space-y-4 pv-enter">
      <div className="rounded-2xl bg-[#FFFFFF] border border-[#E5E4DF] overflow-hidden">
        <div className="h-16 bg-[#171717] flex items-center justify-between px-4">
          <span className="text-xs text-[#D4D4D8]">
            Bengaluru • KYC Verified Account
          </span>
          <ShieldCheck className="w-4 h-4 text-[#F59E0B]" />
        </div>
        <div className="px-4 pb-5 -mt-6 flex flex-col items-center text-center">
          <UserAvatar initials={userRole === "driver" ? "AM" : "RD"} size={52} />
          <h2 className="mt-2 text-base font-semibold text-[#171717]">
            {userRole === "driver" ? bankAccount.accountHolder : "Rohan Deshmukh"}
          </h2>
          <p className="text-xs text-[#71717A]">
            {userRole === "driver"
              ? `${bankAccount.email} • ${bankAccount.phone}`
              : "rohan.host@parkvolt.in • +91 98450 31290"}
          </p>
        </div>
      </div>

      {/* Account, Bank & KYC Details Card */}
      <div className="rounded-2xl bg-[#FFFFFF] border border-[#E5E4DF] p-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Building2 className="w-4 h-4 text-[#C2410C]" />
            <h3 className="text-xs font-semibold text-[#171717]">
              Account, Bank &amp; Payout Details
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setEditingAccount((e) => !e)}
            className="text-[11px] font-semibold text-[#C2410C] hover:underline cursor-pointer"
          >
            {editingAccount ? "Cancel" : "Edit Details"}
          </button>
        </div>

        {editingAccount ? (
          <div className="space-y-2.5 pt-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label className="text-[10px] font-medium text-[#71717A]">
                  Phone Number
                </label>
                <input
                  value={phoneDraft}
                  onChange={(e) => setPhoneDraft(e.target.value)}
                  className="mt-0.5 w-full rounded-xl bg-[#F6F5F1] border border-[#E5E4DF] px-3 py-2 text-base sm:text-xs"
                />
              </div>
              <div>
                <label className="text-[10px] font-medium text-[#71717A]">
                  Driving Licence
                </label>
                <input
                  value={dlDraft}
                  onChange={(e) => setDlDraft(e.target.value)}
                  className="mt-0.5 w-full rounded-xl bg-[#F6F5F1] border border-[#E5E4DF] px-3 py-2 text-base sm:text-xs font-mono"
                />
              </div>
              <div>
                <label className="text-[10px] font-medium text-[#71717A]">
                  UPI ID (Withdrawals &amp; Autopay)
                </label>
                <input
                  value={upiDraft}
                  onChange={(e) => setUpiDraft(e.target.value)}
                  className="mt-0.5 w-full rounded-xl bg-[#F6F5F1] border border-[#E5E4DF] px-3 py-2 text-base sm:text-xs font-mono"
                />
              </div>
              <div>
                <label className="text-[10px] font-medium text-[#71717A]">
                  Bank &amp; IFSC
                </label>
                <div className="flex gap-1.5 mt-0.5">
                  <input
                    value={bankDraft}
                    onChange={(e) => setBankDraft(e.target.value)}
                    className="w-1/2 rounded-xl bg-[#F6F5F1] border border-[#E5E4DF] px-2.5 py-2 text-base sm:text-xs"
                  />
                  <input
                    value={ifscDraft}
                    onChange={(e) => setIfscDraft(e.target.value)}
                    className="w-1/2 rounded-xl bg-[#F6F5F1] border border-[#E5E4DF] px-2.5 py-2 text-base sm:text-xs font-mono uppercase"
                  />
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                updateBankAccount({
                  phone: phoneDraft,
                  dlNumber: dlDraft,
                  upiId: upiDraft,
                  bankName: bankDraft,
                  ifsc: ifscDraft.toUpperCase(),
                });
                setEditingAccount(false);
              }}
              className="w-full h-10 rounded-xl bg-[#C2410C] text-[#FFFFFF] text-xs font-semibold cursor-pointer"
            >
              Save Account &amp; Bank Details
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2.5 text-xs bg-[#F6F5F1] border border-[#E5E4DF] rounded-xl p-3">
            <div>
              <p className="text-[10px] text-[#71717A]">Linked Bank</p>
              <p className="font-semibold text-[#171717]">
                {bankAccount.bankName} {bankAccount.accountNumberMasked}
              </p>
              <p className="text-[10px] font-mono text-[#71717A]">
                IFSC: {bankAccount.ifsc}
              </p>
            </div>
            <div>
              <p className="text-[10px] text-[#71717A]">Saved UPI</p>
              <p className="font-mono font-semibold text-[#171717] truncate">
                {bankAccount.upiId}
              </p>
              <p className="text-[10px] text-[#C2410C] font-medium">
                DL &amp; PAN Verified
              </p>
            </div>
            <div>
              <p className="text-[10px] text-[#71717A]">Driving Licence</p>
              <p className="font-mono text-[11px] text-[#171717]">
                {bankAccount.dlNumber}
              </p>
            </div>
            <div>
              <p className="text-[10px] text-[#71717A]">PAN Card</p>
              <p className="font-mono text-[11px] text-[#171717]">
                {bankAccount.panMasked}
              </p>
            </div>
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={() => {
          const next = userRole === "driver" ? "vendor" : "driver";
          setUserRole(next);
          setMobileScreen(next === "vendor" ? "vendor-dashboard" : "driver-home");
        }}
        className="w-full rounded-2xl bg-[#171717] text-[#FFFFFF] px-4 py-3.5 flex items-center justify-between cursor-pointer hover:bg-[#262626]"
      >
        <div className="flex items-center gap-3">
          <span className="h-9 w-9 rounded-xl bg-[#C2410C] flex items-center justify-center">
            <Store className="w-4 h-4" />
          </span>
          <div className="text-left">
            <p className="text-xs font-semibold">
              {userRole === "driver"
                ? "Switch to Parking Host Mode"
                : "Switch to Driver Mode"}
            </p>
            <p className="text-[11px] text-[#A1A1AA]">
              Manage driveways, time slots &amp; payouts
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
              className="w-full rounded-xl bg-[#FFFFFF] border border-[#E5E4DF] px-4 py-3 flex items-center justify-between hover:border-[#171717] cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <span className="h-8 w-8 rounded-lg bg-[#F6F5F1] text-[#171717] flex items-center justify-center">
                  <Icon className="w-4 h-4" />
                </span>
                <span className="text-xs font-medium text-[#171717]">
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
          className="h-11 rounded-xl border border-[#FED7AA] bg-[#FFEDD5]/60 text-[#9A3412] text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
        >
          <MessageSquareText className="w-4 h-4" strokeWidth={1.75} />
          <span>Help &amp; Auto-Refunds</span>
        </button>

        <button
          type="button"
          onClick={resetDemo}
          className="h-11 rounded-xl border border-[#E5E4DF] bg-[#FFFFFF] text-[#52525B] text-xs font-semibold flex items-center justify-center gap-1.5 hover:border-[#171717] cursor-pointer active:scale-95"
        >
          <RotateCcw className="w-4 h-4" strokeWidth={1.75} />
          <span>Reset Session Data</span>
        </button>
      </div>
    </div>
  );
}
