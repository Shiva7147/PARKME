"use client";

import React from "react";
import { ParkingSpot, VehicleType } from "@/lib/types";

export function getVehiclePhoto(type: VehicleType): string {
  switch (type) {
    case "Hatchback":
      return "/images/hatchback-car.jpg";
    case "SUV":
      return "/images/suv-xuv.jpg";
    case "Bike":
      return "/images/bike-ev.jpg";
    case "EV":
      return "/images/ev-car.jpg";
    case "Car":
    default:
      return "/images/car-side-profile.jpg";
  }
}

export function getSpotPhoto(variant: ParkingSpot["photoVariant"]): string {
  switch (variant) {
    case "basement":
      return "/images/basement-parking-bay.jpg";
    case "evbay":
      return "/images/urban-garage-lounge.jpg";
    case "rooftop":
      return "/images/church-street-bay.jpg";
    case "driveway":
      return "/images/villa-driveway-bay.jpg";
    case "bay":
    default:
      return "/images/covered-parking-bay.jpg";
  }
}

export function ParkVoltLogo({
  size = 44,
  variant = "onyx",
}: {
  size?: number;
  variant?: "onyx" | "amber" | "light";
}) {
  const bg =
    variant === "amber"
      ? "#D45B29"
      : variant === "onyx"
      ? "#222120"
      : "#FFFFFF";
  const fg = variant === "light" ? "#222120" : "#FFFFFF";
  const accent = variant === "amber" ? "#FFFFFF" : "#D45B29";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="ParkVolt logo mark"
    >
      <rect width="64" height="64" rx="16" fill={bg} />
      <path
        d="M17.5 31.5C17.5 23.4919 23.9919 17 32 17C40.0081 17 46.5 23.4919 46.5 31.5"
        stroke={fg}
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      <path
        d="M23.5 43.2C25.95 44.95 28.85 46 32 46C35.15 46 38.05 44.95 40.5 43.2"
        stroke={accent}
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      <path
        d="M31.5 26.5V33.5H37.5"
        stroke={fg}
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ContactlessPayIllustration() {
  return (
    <svg
      viewBox="0 0 280 260"
      className="w-full h-full max-w-[230px]"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M68 92C56 106 56 138 68 152"
        stroke="#D4D3CE"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M52 78C34 100 34 144 52 166"
        stroke="#E5E4E0"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M212 92C224 106 224 138 212 152"
        stroke="#D4D3CE"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M228 78C246 100 246 144 228 166"
        stroke="#E5E4E0"
        strokeWidth="4"
        strokeLinecap="round"
      />

      <rect x="88" y="36" width="104" height="182" rx="18" fill="#18181B" />
      <rect x="94" y="44" width="92" height="166" rx="12" fill="#FFFFFF" />
      <rect x="122" y="48" width="36" height="6" rx="3" fill="#18181B" />

      <rect x="108" y="64" width="64" height="16" rx="8" fill="#F2F1EF" />
      <text
        x="140"
        y="75"
        textAnchor="middle"
        fill="#52525B"
        fontSize="7"
        fontWeight="600"
      >
        UPI / RAZORPAY
      </text>

      <rect x="104" y="92" width="108" height="68" rx="10" fill="#D97706" />
      <rect x="114" y="104" width="18" height="13" rx="3" fill="#FEF3C7" />
      <rect x="114" y="128" width="62" height="5" rx="2.5" fill="#FFFBEB" />
      <rect x="114" y="138" width="38" height="4" rx="2" fill="#FDE68A" />

      <rect x="114" y="176" width="52" height="22" rx="8" fill="#18181B" />
      <text
        x="140"
        y="190"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="9"
        fontWeight="600"
      >
        PAY ₹120
      </text>
    </svg>
  );
}

export function SmartSyncPillarIllustration() {
  return (
    <svg
      viewBox="0 0 280 260"
      className="w-full h-full max-w-[230px]"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <ellipse cx="140" cy="228" rx="84" ry="12" fill="#E5E4E0" />
      <rect x="104" y="34" width="72" height="190" rx="14" fill="#18181B" />
      <rect x="112" y="42" width="56" height="174" rx="10" fill="#FFFFFF" />
      <rect x="122" y="54" width="36" height="10" rx="5" fill="#D97706" />
      <rect
        x="120"
        y="76"
        width="40"
        height="40"
        rx="6"
        fill="#F7F7F6"
        stroke="#E5E4E0"
        strokeWidth="1.5"
      />
      <rect x="126" y="82" width="11" height="11" rx="2" fill="#18181B" />
      <rect x="143" y="82" width="11" height="11" rx="2" fill="#18181B" />
      <rect x="126" y="99" width="11" height="11" rx="2" fill="#18181B" />
      <rect x="143" y="99" width="5" height="5" rx="1" fill="#D97706" />
      <rect x="149" y="105" width="5" height="5" rx="1" fill="#18181B" />
      <rect x="122" y="128" width="36" height="22" rx="6" fill="#F2F1EF" />
      <text
        x="140"
        y="143"
        textAnchor="middle"
        fill="#18181B"
        fontSize="10"
        fontWeight="600"
      >
        BAY 04
      </text>
      <rect
        x="126"
        y="164"
        width="28"
        height="36"
        rx="6"
        fill="#F7F7F6"
        stroke="#E5E4E0"
      />
      <circle cx="140" cy="182" r="7" fill="#D97706" />
    </svg>
  );
}

export function PaymentBrandMark({
  type,
}: {
  type: "upi" | "card" | "wallet";
}) {
  if (type === "upi") {
    return (
      <div className="h-7 w-10 rounded-md bg-[#F2F1EF] border border-[#E5E4E0] flex items-center justify-center text-[10px] font-semibold text-[#18181B] tracking-tight">
        UPI
      </div>
    );
  }
  if (type === "wallet") {
    return (
      <div className="h-7 w-10 rounded-md bg-[#18181B] flex items-center justify-center text-[10px] font-semibold text-[#FFFFFF]">
        PV
      </div>
    );
  }
  return (
    <div className="h-7 w-10 rounded-md bg-[#F7F7F6] border border-[#E5E4E0] flex items-center justify-center">
      <div className="flex -space-x-1.5">
        <span className="h-3.5 w-3.5 rounded-full bg-[#18181B] opacity-90" />
        <span className="h-3.5 w-3.5 rounded-full bg-[#D97706] opacity-90" />
      </div>
    </div>
  );
}

export function UserAvatar({
  initials = "AM",
  size = 36,
}: {
  initials?: string;
  size?: number;
}) {
  return (
    <div
      style={{ width: size, height: size }}
      className="rounded-full bg-[#18181B] text-[#FFFFFF] flex items-center justify-center font-semibold text-xs border border-[#E5E4E0] shrink-0"
    >
      {initials}
    </div>
  );
}
