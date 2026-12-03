"use client";

import React from "react";
import { ArrowRight, CheckCircle2, Circle, ShieldCheck, X } from "lucide-react";
import { useParkVolt } from "@/lib/store";
import { FeatureKey } from "@/lib/types";

interface FeatureRow {
  key: FeatureKey;
  title: string;
  howItWorks: string;
  actionLabel: string;
  onJump: () => void;
}

export function FeatureCheckModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const {
    testedFeatures,
    setViewMode,
    setUserRole,
    setMobileScreen,
    activeBooking,
  } = useParkVolt();

  if (!open) return null;

  const rows: FeatureRow[] = [
    {
      key: "vehicleGarage",
      title: "1. Quick Car (3 Sizes) & Bike Switcher on Home",
      howItWorks:
        "Pick Car (Hatchback, Sedan, SUV) or Bike right on the Home screen before opening the map — bays validate size automatically.",
      actionLabel: "Open Home",
      onJump: () => {
        setViewMode("mobile");
        setUserRole("driver");
        setMobileScreen("driver-home");
        onClose();
      },
    },
    {
      key: "timeSlotBooking",
      title: "2. Visual Hourly Time-Slot Picker & Conflict Detection",
      howItWorks:
        "Pick Today/Tomorrow and click hourly slots (06:00 AM–10:00 PM). Already booked or vendor-blocked hours cannot be double-booked.",
      actionLabel: "Pick Time Slot",
      onJump: () => {
        setViewMode("mobile");
        setUserRole("driver");
        setMobileScreen("driver-book");
        onClose();
      },
    },
    {
      key: "razorpaySplit",
      title: "3. Razorpay Route Split Checkout & GST",
      howItWorks:
        "Driver pays via UPI/Card/Wallet; platform commission (15%) and host share split automatically with SAC 996743 GST invoice.",
      actionLabel: "Open Checkout",
      onJump: () => {
        setViewMode("mobile");
        setUserRole("driver");
        setMobileScreen("driver-payment");
        onClose();
      },
    },
    {
      key: "softwareCheckIn",
      title: "4. Software Check-In (No IoT Hardware Required)",
      howItWorks:
        "Status moves Reserved -> Parked via Driver QR Scan, 32m GPS Geofence Match, or Vendor Gate PIN — syncing across Driver, Host & Admin.",
      actionLabel: "Open Check-In",
      onJump: () => {
        setViewMode("mobile");
        setUserRole("driver");
        setMobileScreen("driver-checkin");
        onClose();
      },
    },
    {
      key: "liveOverstay",
      title: "5. Live Session Timer, Extensions & 1.5x Overstay Fine",
      howItWorks:
        "Live ticking timer tracks elapsed hours; extending adds free hours, while overstaying past 10m grace applies a 1.5x penalty before exit.",
      actionLabel: "Open Timer",
      onJump: () => {
        setViewMode("mobile");
        setUserRole("driver");
        setMobileScreen(activeBooking ? "driver-timer" : "driver-home");
        onClose();
      },
    },
    {
      key: "vendorSlotControl",
      title: "6. Vendor Hourly Schedule, Rate Stepper & Payouts",
      howItWorks:
        "Hosts toggle individual 1-hour slots (Free/Blocked), adjust ₹/hr rate live, confirm arrivals, and withdraw via Razorpay IMPS.",
      actionLabel: "Open Host Desk",
      onJump: () => {
        setViewMode("mobile");
        setUserRole("vendor");
        setMobileScreen("vendor-dashboard");
        onClose();
      },
    },
    {
      key: "aiRefund",
      title: "7. 24/7 AI Support & Policy-Guarded Auto-Refunds",
      howItWorks:
        "AI checks booking state + deterministic rules (e.g. Policy #R-102 occupied bay -> instant ₹ refund; disputed overstay -> escalated).",
      actionLabel: "Open AI Desk",
      onJump: () => {
        setViewMode("mobile");
        setMobileScreen("ai-support");
        onClose();
      },
    },
    {
      key: "adminApproval",
      title: "8. Web Admin Portal (KYC Approval, Map & Split Ledger)",
      howItWorks:
        "Approving a pending host publishes their bay live to the Driver Map; admins also resolve escalated AI disputes and tune commission %.",
      actionLabel: "Open Admin",
      onJump: () => {
        setViewMode("admin");
        onClose();
      },
    },
  ];

  const completedCount = Object.values(testedFeatures).filter(Boolean).length;

  return (
    <div className="fixed inset-0 z-50 bg-[#18181B]/60 flex items-end sm:items-center justify-center sm:p-4">
      <div className="w-full max-w-[780px] max-h-[88dvh] rounded-t-3xl sm:rounded-2xl bg-[#FFFFFF] border border-[#E5E4E0] shadow-2xl flex flex-col overflow-hidden">
        <div className="px-4 sm:px-5 py-4 border-b border-[#E5E4E0] flex items-center justify-between gap-3 shrink-0">
          <div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#D97706]" strokeWidth={1.75} />
              <h2 className="text-sm sm:text-base font-semibold text-[#18181B]">
                Working Features &amp; End-to-End Check Guide
              </h2>
            </div>
            <p className="text-xs text-[#71717A] mt-0.5">
              Every real-world feature is interactive — tap to jump live ({completedCount}/{rows.length} tested).
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close feature guide"
            className="h-9 w-9 rounded-xl bg-[#F7F7F6] border border-[#E5E4E0] flex items-center justify-center text-[#18181B] cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" strokeWidth={1.75} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto clean-scroll p-4 sm:p-5 space-y-2.5 bg-[#F7F7F6]">
          {rows.map((row) => {
            const done = testedFeatures[row.key];
            return (
              <div
                key={row.key}
                className="rounded-xl bg-[#FFFFFF] border border-[#E5E4E0] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-start gap-3">
                  {done ? (
                    <CheckCircle2 className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" strokeWidth={1.75} />
                  ) : (
                    <Circle className="w-4 h-4 text-[#A1A1AA] shrink-0 mt-0.5" strokeWidth={1.75} />
                  )}
                  <div>
                    <p className="text-xs font-semibold text-[#18181B]">
                      {row.title}
                    </p>
                    <p className="text-[11px] text-[#52525B] mt-0.5 leading-relaxed">
                      {row.howItWorks}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={row.onJump}
                  className="px-3.5 py-2 rounded-xl bg-[#18181B] text-[#FFFFFF] text-xs font-semibold inline-flex items-center justify-center gap-1.5 hover:bg-[#27272A] cursor-pointer shrink-0 w-full sm:w-auto active:scale-95"
                >
                  <span>{row.actionLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#D97706]" strokeWidth={1.75} />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
