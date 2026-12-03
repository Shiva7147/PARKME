"use client";

import React, { useState } from "react";
import {
  ArrowUpRight,
  Calendar,
  CarFront,
  CheckCircle2,
  ChevronLeft,
  Clock,
  IndianRupee,
  Lock,
  MapPin,
  Minus,
  Plus,
  Star,
  ToggleLeft,
  ToggleRight,
  Users,
} from "lucide-react";
import { useParkVolt } from "@/lib/store";
import { ParkingSpot, VehicleType } from "@/lib/types";
import { formatINR } from "@/lib/utils";
import { getSpotPhoto } from "../ParkVoltAssets";

export function VendorDashboardScreen() {
  const {
    spots,
    bookings,
    commissionPct,
    vendorAvailableBalance,
    payouts,
    markAsParked,
    vendorToggleSpotOverride,
    vendorToggleSlotHour,
    vendorUpdateHourlyRate,
    vendorRequestPayout,
    setMobileScreen,
  } = useParkVolt();

  const vendorSpots = spots.filter((s) => s.vendorId === "vendor-1");
  const totalVendorBays = vendorSpots.reduce((sum, s) => sum + s.totalBays, 0);
  const openVendorBays = vendorSpots.reduce(
    (sum, s) => sum + (s.status === "BLOCKED_BY_VENDOR" ? 0 : s.availableBays),
    0
  );
  const vendorAllotments = bookings.filter(
    (b) =>
      vendorSpots.some((s) => s.id === b.spotId) &&
      (b.state === "PARKED" || b.state === "RESERVED" || b.state === "OVERSTAY")
  );

  const [slotSpotId, setSlotSpotId] = useState<string>(
    vendorSpots[0]?.id ?? "spot-1"
  );
  const [slotDate, setSlotDate] = useState<"Today" | "Tomorrow">("Today");

  const activeSlotSpot =
    vendorSpots.find((s) => s.id === slotSpotId) ?? vendorSpots[0];
  const daySlots = activeSlotSpot
    ? slotDate === "Today"
      ? activeSlotSpot.todaySlots
      : activeSlotSpot.tomorrowSlots
    : [];

  return (
    <div className="space-y-5 pv-enter">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold text-[#D45B29]">
            Host Garage Dashboard
          </p>
          <h1 className="text-xl sm:text-2xl font-semibold text-[#222120] tracking-tight">
            Your Garage &amp; Live Allotments
          </h1>
          <p className="text-xs text-[#7A7267] mt-0.5">
            {vendorSpots.length} garages • {openVendorBays}/{totalVendorBays} bays open • {vendorAllotments.length} drivers allotted right now
          </p>
        </div>
        <button
          type="button"
          onClick={() => setMobileScreen("vendor-add-spot")}
          className="h-10 px-4 rounded-xl bg-[#D45B29] text-[#FFFFFF] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer hover:bg-[#B5451B] active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>Add Parking Space</span>
        </button>
      </div>

      {/* Top Row: Garage Balance & Summary + People Allotted Right Now */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        <div className="lg:col-span-5 rounded-2xl bg-[#222120] p-5 text-[#FFFFFF] flex flex-col justify-between gap-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs text-[#D6CBB9]">
                Host Balance (after {commissionPct}% fee)
              </p>
              <p className="mt-1 text-3xl font-semibold tabular-nums">
                {formatINR(vendorAvailableBalance)}
              </p>
              <p className="mt-1 text-[11px] text-[#A19789]">
                HDFC Bank •••• 9182 • Razorpay Route
              </p>
            </div>
            <div className="h-11 w-11 rounded-xl bg-[#D45B29] flex items-center justify-center shrink-0">
              <IndianRupee className="w-5 h-5" />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[#33302E] text-center">
            <div className="rounded-xl bg-[#33302E] p-2">
              <p className="text-[10px] text-[#D6CBB9]">Garages</p>
              <p className="text-sm font-semibold tabular-nums">{vendorSpots.length}</p>
            </div>
            <div className="rounded-xl bg-[#33302E] p-2">
              <p className="text-[10px] text-[#D6CBB9]">Open Bays</p>
              <p className="text-sm font-semibold tabular-nums">
                {openVendorBays}/{totalVendorBays}
              </p>
            </div>
            <div className="rounded-xl bg-[#33302E] p-2">
              <p className="text-[10px] text-[#D6CBB9]">Rating</p>
              <p className="text-sm font-semibold tabular-nums inline-flex items-center justify-center gap-1">
                <Star className="w-3 h-3 text-[#E9A13B] fill-[#E9A13B]" />
                <span>4.9</span>
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 pt-2 border-t border-[#33302E]">
            <span className="text-[11px] text-[#A19789] truncate">
              Last UTR: {payouts[0]?.utr ?? "UTR519084"}
            </span>
            <button
              type="button"
              onClick={vendorRequestPayout}
              disabled={vendorAvailableBalance <= 0}
              className="h-9 px-3.5 rounded-xl bg-[#D45B29] text-[#FFFFFF] text-xs font-semibold inline-flex items-center gap-1 hover:bg-[#B5451B] disabled:opacity-40 cursor-pointer shrink-0"
            >
              <span>Withdraw</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Live Allotted Drivers Card */}
        <div className="lg:col-span-7 rounded-2xl bg-[#FFFFFF] border border-[#E8E1D5] p-5 space-y-3 flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-[#D45B29]" />
              <h2 className="text-sm font-semibold text-[#222120]">
                People Allotted Right Now ({vendorAllotments.length})
              </h2>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-[#FDF0E8] border border-[#F5CDB9] text-[10px] font-semibold text-[#B5451B]">
              Live Bay Sync
            </span>
          </div>

          {vendorAllotments.length === 0 ? (
            <div className="rounded-xl bg-[#FBF9F5] border border-[#E8E1D5] p-4 text-xs text-[#7A7267]">
              No drivers currently allotted. New reservations appear here automatically.
            </div>
          ) : (
            <div className="space-y-2.5">
              {vendorAllotments.map((b) => {
                const isOverstay = b.state === "OVERSTAY";
                const isParked = b.state === "PARKED";
                return (
                  <div
                    key={b.id}
                    className={`rounded-xl border p-3.5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 ${
                      isOverstay
                        ? "bg-[#FEE2E2]/50 border-[#FCA5A5]"
                        : "bg-[#FBF9F5] border-[#E8E1D5]"
                    }`}
                  >
                    <div className="flex items-start gap-2.5 min-w-0">
                      <span
                        className={`h-9 w-9 rounded-xl flex items-center justify-center shrink-0 ${
                          isOverstay
                            ? "bg-[#B91C1C] text-[#FFFFFF]"
                            : isParked
                            ? "bg-[#222120] text-[#E9A13B]"
                            : "bg-[#FDF0E8] text-[#D45B29] border border-[#F5CDB9]"
                        }`}
                      >
                        <CarFront className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <p className="text-xs font-semibold text-[#222120]">
                            {b.driverName} • {b.vehicleName}
                          </p>
                          <span
                            className={`px-2 py-0.5 rounded-md text-[10px] font-semibold ${
                              isOverstay
                                ? "bg-[#FEE2E2] text-[#B91C1C]"
                                : isParked
                                ? "bg-[#222120] text-[#FFFFFF]"
                                : "bg-[#FDF0E8] text-[#B5451B]"
                            }`}
                          >
                            {b.state}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#5C554C] truncate mt-0.5">
                          {b.spotTitle} •{" "}
                          <span className="font-mono text-[#222120]">
                            {b.vehiclePlate}
                          </span>
                        </p>
                        <p className="text-[10px] text-[#7A7267] font-mono">
                          {b.startTime}–{b.endTime} • Gate PIN #{b.gatePin}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-xs font-semibold text-[#222120] tabular-nums">
                        {formatINR(b.vendorNetPayout)} net
                      </span>
                      {b.state === "RESERVED" && b.driverName === "Aarav Mehta" && (
                        <button
                          type="button"
                          onClick={() => markAsParked("Vendor Gate PIN")}
                          className="h-8 px-3 rounded-lg bg-[#D45B29] text-[#FFFFFF] text-[11px] font-semibold cursor-pointer"
                        >
                          Verify PIN
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Hourly Slot Schedule Manager */}
      {activeSlotSpot && (
        <div className="rounded-2xl bg-[#FFFFFF] border border-[#E5E4E0] p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-semibold text-[#18181B] flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-[#D97706]" />
                <span>Hourly Slot Schedule Control</span>
              </h2>
              <p className="text-[11px] text-[#71717A]">
                Click any free/paused hour to block or reopen it for drivers
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <select
                value={activeSlotSpot.id}
                onChange={(e) => setSlotSpotId(e.target.value)}
                className="rounded-xl bg-[#F7F7F6] border border-[#E5E4E0] px-3 py-1.5 text-xs font-medium text-[#18181B]"
              >
                {vendorSpots.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.title}
                  </option>
                ))}
              </select>

              <div className="inline-flex rounded-xl bg-[#F2F1EF] p-1 border border-[#E5E4E0]">
                {(["Today", "Tomorrow"] as const).map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setSlotDate(d)}
                    className={`px-3 py-1 rounded-lg text-xs font-medium cursor-pointer ${
                      slotDate === d
                        ? "bg-[#18181B] text-[#FFFFFF]"
                        : "text-[#52525B]"
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-9 gap-2">
            {daySlots.map((sl) => (
              <button
                key={sl.hour}
                type="button"
                disabled={sl.status === "BOOKED"}
                onClick={() =>
                  vendorToggleSlotHour(activeSlotSpot.id, slotDate, sl.hour)
                }
                className={`py-2 px-2 rounded-xl border text-center tabular-nums ${
                  sl.status === "BOOKED"
                    ? "bg-[#FEF3C7] border-[#FDE68A] text-[#B45309] cursor-not-allowed"
                    : sl.status === "BLOCKED"
                    ? "bg-[#F2F1EF] border-[#E5E4E0] text-[#71717A] cursor-pointer"
                    : "bg-[#FFFFFF] border-[#E5E4E0] text-[#18181B] hover:border-[#18181B] cursor-pointer"
                }`}
              >
                <p className="text-[11px] font-semibold">{sl.label}</p>
                <p className="text-[9px]">
                  {sl.status === "BOOKED"
                    ? "Booked"
                    : sl.status === "BLOCKED"
                    ? "Blocked"
                    : "Open"}
                </p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Host Spaces Grid */}
      <div className="space-y-3">
        <h2 className="text-sm font-semibold text-[#18181B]">
          Your Listed Spaces (1-Tap Manual Override &amp; Rate Control)
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {vendorSpots.map((spot) => {
            const isBlocked = spot.status === "BLOCKED_BY_VENDOR";
            const isParked = spot.status === "PARKED";

            return (
              <div
                key={spot.id}
                className="rounded-2xl bg-[#FFFFFF] border border-[#E5E4E0] overflow-hidden flex flex-col justify-between"
              >
                <img
                  src={getSpotPhoto(spot.photoVariant)}
                  alt={spot.title}
                  className="w-full h-36 object-cover border-b border-[#E5E4E0]"
                />
                <div className="p-4 space-y-3">
                  <div>
                    <p className="text-sm font-semibold text-[#18181B]">
                      {spot.title}
                    </p>
                    <p className="text-[11px] text-[#71717A] flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3" />
                      {spot.area}
                    </p>
                  </div>

                  <div className="flex items-center justify-between rounded-xl bg-[#F7F7F6] border border-[#E5E4E0] px-3 py-2">
                    <span className="text-[11px] text-[#52525B]">Hourly Rate</span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label="Decrease hourly rate"
                        onClick={() =>
                          vendorUpdateHourlyRate(spot.id, spot.hourlyRate - 10)
                        }
                        className="h-9 w-9 rounded-lg bg-[#FFFFFF] border border-[#E5E4E0] flex items-center justify-center cursor-pointer active:scale-95"
                      >
                        <Minus className="w-3.5 h-3.5" strokeWidth={1.75} />
                      </button>
                      <span className="text-xs font-semibold tabular-nums min-w-[54px] text-center">
                        {formatINR(spot.hourlyRate)}/hr
                      </span>
                      <button
                        type="button"
                        aria-label="Increase hourly rate"
                        onClick={() =>
                          vendorUpdateHourlyRate(spot.id, spot.hourlyRate + 10)
                        }
                        className="h-9 w-9 rounded-lg bg-[#FFFFFF] border border-[#E5E4E0] flex items-center justify-center cursor-pointer active:scale-95"
                      >
                        <Plus className="w-3.5 h-3.5" strokeWidth={1.75} />
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-[#E5E4E0]">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#52525B]">
                      {isParked ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#D97706]" />
                          <span className="text-[#B45309]">Auto-Occupied</span>
                        </>
                      ) : isBlocked ? (
                        <>
                          <Lock className="w-3.5 h-3.5 text-[#71717A]" />
                          <span>Paused</span>
                        </>
                      ) : (
                        <>
                          <Clock className="w-3.5 h-3.5 text-[#18181B]" />
                          <span>
                            Open ({spot.availableBays}/{spot.totalBays})
                          </span>
                        </>
                      )}
                    </span>

                    <button
                      type="button"
                      onClick={() => vendorToggleSpotOverride(spot.id)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#18181B] cursor-pointer"
                    >
                      {isBlocked ? (
                        <>
                          <ToggleLeft className="w-5 h-5 text-[#71717A]" />
                          <span>Unblock</span>
                        </>
                      ) : (
                        <>
                          <ToggleRight className="w-5 h-5 text-[#D97706]" />
                          <span>Block</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Settled Razorpay Payout History */}
      <div className="rounded-2xl bg-[#FFFFFF] border border-[#E5E4E0] p-5 space-y-3">
        <h2 className="text-sm font-semibold text-[#18181B]">
          Recent Razorpay Route Payouts
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {payouts.map((po) => (
            <div
              key={po.id}
              className="rounded-xl bg-[#F7F7F6] border border-[#E5E4E0] p-3 flex items-center justify-between"
            >
              <div>
                <p className="text-xs font-semibold text-[#18181B] tabular-nums">
                  {formatINR(po.amount)}
                </p>
                <p className="text-[10px] font-mono text-[#71717A]">{po.utr}</p>
                <p className="text-[10px] text-[#71717A]">{po.date}</p>
              </div>
              <span className="px-2 py-0.5 rounded-md bg-[#18181B] text-[#FFFFFF] text-[10px] font-semibold">
                {po.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function VendorAddSpotScreen() {
  const { vendorAddSpot, setMobileScreen } = useParkVolt();

  const [title, setTitle] = useState("Domlur Flyover Covered Driveway");
  const [area, setArea] = useState("Domlur, Bengaluru");
  const [hourlyRate, setHourlyRate] = useState(65);
  const [schedule, setSchedule] = useState("Mon–Sun • 06:00 AM – 11:00 PM");
  const [types, setTypes] = useState<VehicleType[]>(["Car", "Hatchback", "SUV"]);
  const [photoVariant, setPhotoVariant] =
    useState<ParkingSpot["photoVariant"]>("driveway");

  const toggleType = (t: VehicleType) => {
    setTypes((prev) =>
      prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]
    );
  };

  return (
    <div className="max-w-[620px] mx-auto rounded-2xl bg-[#FFFFFF] border border-[#E5E4E0] p-6 space-y-4">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => setMobileScreen("vendor-dashboard")}
          className="h-9 w-9 rounded-xl bg-[#F7F7F6] border border-[#E5E4E0] flex items-center justify-center cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <h1 className="text-base font-semibold text-[#18181B]">
          List New Parking Space
        </h1>
        <div className="w-9" />
      </div>

      {/* Location Photo Style Selector */}
      <div className="space-y-2">
        <label className="text-xs font-medium text-[#52525B]">
          Location Photo Type
        </label>
        <div className="grid grid-cols-3 gap-2.5">
          {[
            { id: "bay" as const, label: "Covered Canopy" },
            { id: "driveway" as const, label: "Villa Driveway" },
            { id: "basement" as const, label: "Concrete Basement" },
          ].map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPhotoVariant(p.id)}
              className={`rounded-xl overflow-hidden border-2 text-left cursor-pointer ${
                photoVariant === p.id
                  ? "border-[#D97706]"
                  : "border-[#E5E4E0] opacity-80"
              }`}
            >
              <img
                src={getSpotPhoto(p.id)}
                alt={p.label}
                className="w-full h-16 object-cover"
              />
              <p className="px-2 py-1 text-[10px] font-semibold text-[#18181B] bg-[#F7F7F6]">
                {p.label}
              </p>
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <div>
          <label className="text-xs font-medium text-[#52525B]">
            Parking Space Title
          </label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="mt-1 w-full rounded-xl bg-[#F7F7F6] border border-[#E5E4E0] px-3 py-2.5 text-base sm:text-xs focus:outline-none focus:border-[#18181B]"
          />
        </div>

        <div>
          <label className="text-xs font-medium text-[#52525B]">
            Locality / Landmark
          </label>
          <input
            value={area}
            onChange={(e) => setArea(e.target.value)}
            className="mt-1 w-full rounded-xl bg-[#F7F7F6] border border-[#E5E4E0] px-3 py-2.5 text-base sm:text-xs focus:outline-none focus:border-[#18181B]"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-medium text-[#52525B]">
              Hourly Rate (₹)
            </label>
            <input
              type="number"
              value={hourlyRate}
              onChange={(e) => setHourlyRate(Number(e.target.value) || 40)}
              className="mt-1 w-full rounded-xl bg-[#F7F7F6] border border-[#E5E4E0] px-3 py-2.5 text-base sm:text-xs font-semibold tabular-nums focus:outline-none focus:border-[#18181B]"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-[#52525B]">
              Availability Hours
            </label>
            <input
              value={schedule}
              onChange={(e) => setSchedule(e.target.value)}
              className="mt-1 w-full rounded-xl bg-[#F7F7F6] border border-[#E5E4E0] px-3 py-2.5 text-base sm:text-xs focus:outline-none focus:border-[#18181B]"
            />
          </div>
        </div>

        <div>
          <label className="text-xs font-medium text-[#52525B]">
            Accepted Vehicle Types
          </label>
          <div className="mt-1.5 grid grid-cols-3 sm:grid-cols-5 gap-2">
            {(["Car", "Hatchback", "SUV", "EV", "Bike"] as VehicleType[]).map((t) => {
              const active = types.includes(t);
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => toggleType(t)}
                  className={`py-2 rounded-xl text-[11px] font-medium border cursor-pointer ${
                    active
                      ? "bg-[#18181B] text-[#FFFFFF] border-[#18181B]"
                      : "bg-[#F7F7F6] text-[#52525B] border-[#E5E4E0]"
                  }`}
                >
                  {t}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() =>
          vendorAddSpot({
            title: title.trim() || "Private Parking Bay",
            area: area.trim() || "Bengaluru",
            hourlyRate,
            schedule,
            vehicleTypes: types.length > 0 ? types : ["Car"],
            photoVariant,
          })
        }
        className="w-full py-3.5 rounded-xl bg-[#D97706] text-[#FFFFFF] text-xs font-semibold hover:bg-[#B45309] cursor-pointer"
      >
        Publish Spot Live on Map
      </button>
    </div>
  );
}
