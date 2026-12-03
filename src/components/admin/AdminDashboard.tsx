"use client";

import React, { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  AlertTriangle,
  Check,
  IndianRupee,
  MapPin,
  Search,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";
import { useParkVolt } from "@/lib/store";
import { WEEKLY_REVENUE_DATA } from "@/lib/mock-data";
import { BookingState } from "@/lib/types";
import { formatINR } from "@/lib/utils";
import { WarmMap } from "../WarmMap";

export function AdminDashboard() {
  const {
    spots,
    selectedSpotId,
    setSelectedSpotId,
    bookings,
    kycQueue,
    disputes,
    commissionPct,
    setCommissionPct,
    approveVendorKyc,
    rejectVendorKyc,
    resolveDisputeAdmin,
    vendorToggleSpotOverride,
  } = useParkVolt();

  const [ledgerFilter, setLedgerFilter] = useState<"ALL" | BookingState>("ALL");
  const [ledgerQuery, setLedgerQuery] = useState("");

  const totalGross =
    160600 + bookings.reduce((sum, b) => sum + b.totalPaid, 0);
  const platformRevenue = Math.round((totalGross * commissionPct) / 100);
  const activeOccupiedCount = spots.filter(
    (s) => s.status === "PARKED" || s.status === "RESERVED"
  ).length;
  const openEscalations = disputes.filter(
    (d) => d.status === "ESCALATED_TO_ADMIN"
  ).length;

  const inspectedSpot =
    spots.find((s) => s.id === selectedSpotId) ?? spots[0];

  const filteredBookings = bookings.filter((b) => {
    if (ledgerFilter !== "ALL" && b.state !== ledgerFilter) return false;
    if (!ledgerQuery.trim()) return true;
    const q = ledgerQuery.toLowerCase();
    return (
      b.id.toLowerCase().includes(q) ||
      b.driverName.toLowerCase().includes(q) ||
      b.vehiclePlate.toLowerCase().includes(q) ||
      b.spotTitle.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-semibold text-[#18181B] tracking-tight">
            Operations &amp; Finance Portal
          </h1>
          <p className="text-xs text-[#71717A] mt-0.5">
            Live Bengaluru grid • Razorpay Route split settlements • AI dispute triage
          </p>
        </div>

        <div className="rounded-2xl bg-[#FFFFFF] border border-[#E5E4E0] px-4 py-2.5 flex items-center gap-4">
          <div>
            <p className="text-[11px] font-medium text-[#71717A]">
              Platform Commission
            </p>
            <p className="text-sm font-semibold text-[#18181B] tabular-nums">
              {commissionPct}% per booking
            </p>
          </div>
          <input
            type="range"
            min={10}
            max={25}
            step={1}
            value={commissionPct}
            onChange={(e) => setCommissionPct(Number(e.target.value))}
            className="w-28 accent-[#D97706] cursor-pointer"
          />
        </div>
      </div>

      {/* 4 KPI Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl bg-[#FFFFFF] border border-[#E5E4E0] p-5">
          <p className="text-xs text-[#52525B]">Gross Booking Volume (7d)</p>
          <p className="mt-2 text-2xl font-semibold text-[#18181B] tabular-nums">
            {formatINR(totalGross)}
          </p>
          <p className="mt-1 text-[11px] text-[#71717A]">
            +14.2% vs prior 7 days
          </p>
        </div>

        <div className="rounded-2xl bg-[#18181B] text-[#FFFFFF] p-5">
          <p className="text-xs text-[#A1A1AA]">
            Net Commission ({commissionPct}%)
          </p>
          <p className="mt-2 text-2xl font-semibold tabular-nums">
            {formatINR(platformRevenue)}
          </p>
          <p className="mt-1 text-[11px] text-[#D97706]">
            Razorpay Route auto-split active
          </p>
        </div>

        <div className="rounded-2xl bg-[#FFFFFF] border border-[#E5E4E0] p-5">
          <p className="text-xs text-[#52525B]">Live Bays Occupied / Total</p>
          <p className="mt-2 text-2xl font-semibold text-[#18181B] tabular-nums">
            {activeOccupiedCount} / {spots.length}
          </p>
          <p className="mt-1 text-[11px] text-[#71717A]">
            Synced via Driver &amp; Vendor app
          </p>
        </div>

        <div className="rounded-2xl bg-[#FFFFFF] border border-[#E5E4E0] p-5">
          <p className="text-xs text-[#52525B]">Escalated AI Disputes</p>
          <p className="mt-2 text-2xl font-semibold text-[#18181B] tabular-nums">
            {openEscalations}
          </p>
          <p className="mt-1 text-[11px] text-[#B45309]">
            84% resolved autonomously by AI
          </p>
        </div>
      </div>

      {/* Revenue Chart + Live City Map & Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 rounded-2xl bg-[#FFFFFF] border border-[#E5E4E0] p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-semibold text-[#18181B]">
                Weekly Gross Volume vs. Commission
              </h2>
              <p className="text-xs text-[#71717A]">
                Daily INR settlements across Bengaluru zones
              </p>
            </div>
            <span className="inline-flex items-center gap-3 text-[11px] text-[#52525B]">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-[#18181B]" /> Gross
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-[#D97706]" /> Fee
              </span>
            </span>
          </div>

          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={WEEKLY_REVENUE_DATA} barGap={4}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#F2F1EF"
                />
                <XAxis
                  dataKey="day"
                  tick={{ fill: "#71717A", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: "#71717A", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `₹${Math.round(v / 1000)}k`}
                />
                <Tooltip
                  cursor={{ fill: "#F7F7F6" }}
                  contentStyle={{
                    backgroundColor: "#FFFFFF",
                    borderColor: "#E5E4E0",
                    borderRadius: "12px",
                    fontSize: "12px",
                  }}
                />
                <Bar dataKey="gross" fill="#18181B" radius={[6, 6, 0, 0]} />
                <Bar
                  dataKey="commission"
                  fill="#D97706"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl bg-[#FFFFFF] border border-[#E5E4E0] p-5 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-[#18181B]">
                Live Operations Map
              </h2>
              <p className="text-xs text-[#71717A]">
                Click any pin to inspect host &amp; override status
              </p>
            </div>
            <MapPin className="w-4 h-4 text-[#D97706]" />
          </div>

          <WarmMap
            spots={spots}
            selectedSpotId={selectedSpotId}
            onSelectSpot={setSelectedSpotId}
            heightClass="h-[195px]"
          />

          {/* Selected Bay Inspector Card */}
          <div className="rounded-xl bg-[#F7F7F6] border border-[#E5E4E0] p-3 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#18181B] truncate">
                {inspectedSpot.title}
              </p>
              <p className="text-[11px] text-[#71717A] truncate">
                Host: {inspectedSpot.vendorName} • {formatINR(inspectedSpot.hourlyRate)}/hr •{" "}
                <span className="font-medium text-[#18181B]">
                  {inspectedSpot.status}
                </span>
              </p>
            </div>
            <button
              type="button"
              onClick={() => vendorToggleSpotOverride(inspectedSpot.id)}
              className="px-2.5 py-1.5 rounded-lg bg-[#18181B] text-[#FFFFFF] text-[11px] font-semibold shrink-0 cursor-pointer hover:bg-[#27272A]"
            >
              {inspectedSpot.status === "BLOCKED_BY_VENDOR"
                ? "Activate Bay"
                : "Pause Bay"}
            </button>
          </div>
        </div>
      </div>

      {/* Vendor KYC + AI Disputes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="rounded-2xl bg-[#FFFFFF] border border-[#E5E4E0] p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-[#D97706]" />
              <h2 className="text-base font-semibold text-[#18181B]">
                Vendor KYC &amp; Spot Approval Queue
              </h2>
            </div>
            <span className="text-xs text-[#71717A] tabular-nums">
              {kycQueue.filter((k) => k.status === "PENDING").length} pending
            </span>
          </div>

          <div className="space-y-3">
            {kycQueue.map((k) => (
              <div
                key={k.id}
                className="rounded-xl bg-[#F7F7F6] border border-[#E5E4E0] p-3.5 flex flex-wrap items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-[#18181B]">
                      {k.vendorName}
                    </span>
                    <span className="text-[10px] font-mono text-[#71717A]">
                      PAN: {k.panNumber}
                    </span>
                  </div>
                  <p className="text-xs text-[#52525B]">
                    {k.spotTitle} •{" "}
                    <span className="font-semibold text-[#18181B] tabular-nums">
                      {formatINR(k.hourlyRate)}/hr
                    </span>
                  </p>
                  <p className="text-[10px] text-[#71717A]">
                    DigiLocker Aadhaar: Verified • Bank Penny-Drop: Verified
                  </p>
                </div>

                {k.status === "PENDING" ? (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => rejectVendorKyc(k.id)}
                      className="h-8 px-3 rounded-lg border border-[#E5E4E0] bg-white text-xs text-[#52525B] hover:bg-[#F2F1EF] flex items-center gap-1 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" /> Reject
                    </button>
                    <button
                      type="button"
                      onClick={() => approveVendorKyc(k.id)}
                      className="h-8 px-3 rounded-lg bg-[#18181B] text-[#FFFFFF] text-xs font-semibold hover:bg-[#27272A] flex items-center gap-1 cursor-pointer"
                    >
                      <Check className="w-3.5 h-3.5 text-[#D97706]" /> Approve
                    </button>
                  </div>
                ) : (
                  <span
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold ${
                      k.status === "APPROVED"
                        ? "bg-[#18181B] text-[#FFFFFF]"
                        : "bg-[#FEE2E2] text-[#B91C1C]"
                    }`}
                  >
                    {k.status}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-[#FFFFFF] border border-[#E5E4E0] p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#D97706]" />
              <h2 className="text-base font-semibold text-[#18181B]">
                AI Dispute &amp; Refund Audit Log
              </h2>
            </div>
            <span className="text-xs text-[#71717A]">
              Policy Guardrails Active
            </span>
          </div>

          <div className="space-y-3">
            {disputes.map((d) => (
              <div
                key={d.id}
                className="rounded-xl bg-[#F7F7F6] border border-[#E5E4E0] p-3.5 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#18181B]">
                    {d.id} • {d.userName} ({d.bookingId})
                  </span>
                  <span className="text-xs font-semibold text-[#18181B] tabular-nums">
                    {formatINR(d.amountInvolved)}
                  </span>
                </div>
                <p className="text-xs text-[#52525B]">{d.reason}</p>
                <p className="text-[11px] text-[#71717A] bg-white rounded-lg border border-[#E5E4E0] px-2.5 py-1.5">
                  {d.aiAssessment}
                </p>

                <div className="flex items-center justify-between pt-1">
                  <span
                    className={`inline-flex items-center gap-1 text-[11px] font-semibold ${
                      d.status === "ESCALATED_TO_ADMIN"
                        ? "text-[#B91C1C]"
                        : "text-[#B45309]"
                    }`}
                  >
                    {d.status === "ESCALATED_TO_ADMIN" ? (
                      <AlertTriangle className="w-3.5 h-3.5" />
                    ) : (
                      <ShieldCheck className="w-3.5 h-3.5" />
                    )}
                    {d.status.replaceAll("_", " ")}
                  </span>

                  {d.status === "ESCALATED_TO_ADMIN" && (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => resolveDisputeAdmin(d.id, false)}
                        className="px-2.5 py-1 rounded-lg border border-[#E5E4E0] bg-white text-[11px] font-medium cursor-pointer"
                      >
                        Uphold Fee
                      </button>
                      <button
                        type="button"
                        onClick={() => resolveDisputeAdmin(d.id, true)}
                        className="px-2.5 py-1 rounded-lg bg-[#D97706] text-[#FFFFFF] text-[11px] font-semibold cursor-pointer"
                      >
                        Issue Refund
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bookings & Razorpay Route Split Ledger with Search & Filters */}
      <div className="rounded-2xl bg-[#FFFFFF] border border-[#E5E4E0] overflow-hidden">
        <div className="px-5 py-4 border-b border-[#E5E4E0] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <IndianRupee className="w-4 h-4 text-[#D97706]" />
            <h2 className="text-base font-semibold text-[#18181B]">
              Live Bookings &amp; Razorpay Route Split Ledger
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1.5 rounded-lg bg-[#F7F7F6] border border-[#E5E4E0] px-2.5 py-1.5">
              <Search className="w-3.5 h-3.5 text-[#71717A]" strokeWidth={1.75} />
              <input
                value={ledgerQuery}
                onChange={(e) => setLedgerQuery(e.target.value)}
                placeholder="Search ID or plate..."
                className="bg-transparent text-base sm:text-xs text-[#18181B] placeholder:text-[#71717A] focus:outline-none w-36"
              />
            </div>

            {(["ALL", "PARKED", "OVERSTAY", "COMPLETED", "REFUNDED"] as const).map(
              (st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setLedgerFilter(st)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border cursor-pointer ${
                    ledgerFilter === st
                      ? "bg-[#18181B] text-[#FFFFFF] border-[#18181B]"
                      : "bg-[#F7F7F6] text-[#52525B] border-[#E5E4E0]"
                  }`}
                >
                  {st}
                </button>
              )
            )}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[#F7F7F6] border-b border-[#E5E4E0] text-[#52525B]">
                <th className="py-3 px-4 font-medium">Booking ID</th>
                <th className="py-3 px-4 font-medium">Driver &amp; Plate</th>
                <th className="py-3 px-4 font-medium">Slot &amp; Bay</th>
                <th className="py-3 px-4 font-medium">Status</th>
                <th className="py-3 px-4 font-medium text-right">Gross</th>
                <th className="py-3 px-4 font-medium text-right">
                  Platform Fee
                </th>
                <th className="py-3 px-4 font-medium text-right">
                  Vendor Payout
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E4E0]">
              {filteredBookings.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="py-6 text-center text-xs text-[#71717A]"
                  >
                    No bookings match this filter.
                  </td>
                </tr>
              ) : (
                filteredBookings.map((b) => (
                  <tr key={b.id} className="hover:bg-[#F7F7F6]">
                    <td className="py-3 px-4 font-mono text-[#18181B]">
                      {b.id}
                    </td>
                    <td className="py-3 px-4">
                      <p className="font-medium text-[#18181B]">
                        {b.driverName}
                      </p>
                      <p className="text-[10px] font-mono text-[#71717A]">
                        {b.vehiclePlate}
                      </p>
                    </td>
                    <td className="py-3 px-4 text-[#52525B]">
                      <p>{b.spotTitle}</p>
                      <p className="text-[10px] font-mono text-[#71717A]">
                        {b.bookingDate} {b.startTime}–{b.endTime}
                      </p>
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-flex px-2 py-0.5 rounded-md text-[10px] font-semibold ${
                          b.state === "OVERSTAY"
                            ? "bg-[#FEE2E2] text-[#B91C1C]"
                            : b.state === "PARKED"
                            ? "bg-[#FEF3C7] text-[#B45309]"
                            : "bg-[#F2F1EF] text-[#18181B]"
                        }`}
                      >
                        {b.state}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right font-semibold tabular-nums">
                      {formatINR(b.totalPaid + b.overstayFee)}
                    </td>
                    <td className="py-3 px-4 text-right text-[#52525B] tabular-nums">
                      {formatINR(b.platformFee)}
                    </td>
                    <td className="py-3 px-4 text-right font-semibold text-[#18181B] tabular-nums">
                      {formatINR(b.vendorNetPayout)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
