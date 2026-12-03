"use client";

import React, { useEffect, useState } from "react";
import { ArrowRight, CarFront, Check, Monitor, ShieldCheck, Store } from "lucide-react";
import { useParkVolt } from "@/lib/store";
import { ParkVoltLogo, getVehiclePhoto } from "./ParkVoltAssets";

type SelectedWorkspace = "driver" | "vendor" | "admin";

export function LaunchExperience({
  initialStage = "splash",
  onComplete,
}: {
  initialStage?: "splash" | "choose";
  onComplete: () => void;
}) {
  const {
    vehicles,
    selectedVehicleId,
    setSelectedVehicleId,
    setViewMode,
    setUserRole,
    setMobileScreen,
    userRole,
    viewMode,
  } = useParkVolt();

  const [stage, setStage] = useState<"splash" | "choose" | "exiting">(
    initialStage
  );
  const [pickedRole, setPickedRole] = useState<SelectedWorkspace>(
    viewMode === "admin" ? "admin" : userRole
  );

  useEffect(() => {
    if (stage !== "splash") return;
    const timer = setTimeout(() => {
      setStage("choose");
    }, 760);
    return () => clearTimeout(timer);
  }, [stage]);

  const selectedVehicle =
    vehicles.find((v) => v.id === selectedVehicleId) ?? vehicles[0];

  const handleEnter = () => {
    if (pickedRole === "admin") {
      setViewMode("admin");
    } else if (pickedRole === "vendor") {
      setViewMode("mobile");
      setUserRole("vendor");
      setMobileScreen("vendor-dashboard");
    } else {
      setViewMode("mobile");
      setUserRole("driver");
      setMobileScreen("driver-home");
    }
    setStage("exiting");
    setTimeout(() => onComplete(), 200);
  };

  if (stage === "splash") {
    return (
      <div
        onClick={() => setStage("choose")}
        className="fixed inset-0 z-50 bg-[#222120] text-[#FBF9F5] flex flex-col items-center justify-center px-6 cursor-pointer select-none"
      >
        <div className="pv-enter flex flex-col items-center text-center max-w-[320px] w-full">
          <ParkVoltLogo size={64} variant="amber" />
          <h1 className="mt-5 text-2xl font-semibold tracking-tight text-[#FFFFFF]">
            ParkVolt
          </h1>
          <p className="mt-1 text-xs text-[#E8E1D5]">
            Bengaluru Hourly Parking &amp; Host Marketplace
          </p>

          <div className="mt-7 w-full h-1.5 rounded-full bg-[#33302E] overflow-hidden">
            <div className="h-full w-full bg-[#D45B29] rounded-full pv-progress-fill" />
          </div>

          <p className="mt-3 text-[11px] text-[#7A7267]">
            Loading live hubs across Indiranagar, MG Road &amp; Koramangala
          </p>
        </div>
      </div>
    );
  }

  const roles: {
    id: SelectedWorkspace;
    title: string;
    subtitle: string;
    badge: string;
    icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  }[] = [
    {
      id: "driver",
      title: "Driver / Car Owner",
      subtitle: "Browse live Bengaluru street bays, slide your hourly time window, and check in with QR or PIN.",
      badge: "Book & Park",
      icon: CarFront,
    },
    {
      id: "vendor",
      title: "Parking Host",
      subtitle: "Manage driveway availability by hour, adjust rates live, and withdraw earnings via Razorpay.",
      badge: "Rent Space",
      icon: Store,
    },
    {
      id: "admin",
      title: "Operations Admin",
      subtitle: "Monitor Bengaluru grid occupancy, approve host KYC, and resolve escalations & settlements.",
      badge: "City Desk",
      icon: Monitor,
    },
  ];

  return (
    <div
      className={`min-h-screen bg-[#FBF9F5] text-[#222120] flex flex-col justify-between transition-opacity duration-200 ${
        stage === "exiting" ? "opacity-0" : "opacity-100"
      }`}
    >
      <div className="max-w-[960px] w-full mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-7 pv-enter">
        {/* Top Editorial Masthead */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <ParkVoltLogo size={38} variant="onyx" />
            <div>
              <p className="text-base font-semibold tracking-tight leading-none text-[#222120]">
                ParkVolt
              </p>
              <p className="text-[11px] text-[#7A7267] mt-0.5">
                Bengaluru Urban Parking
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F0EBE1] border border-[#E8E1D5] px-3 py-1.5 text-[11px] font-medium text-[#5C554C]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#D45B29]" strokeWidth={1.75} />
            <span>Verified Hosts • UPI &amp; Wallet</span>
          </span>
        </div>

        {/* Welcome Heading */}
        <div className="space-y-1.5 max-w-[620px]">
          <p className="text-xs font-semibold text-[#D45B29]">
            Welcome to ParkVolt
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#222120]">
            Choose how you want to continue
          </h2>
          <p className="text-xs sm:text-sm text-[#5C554C] leading-relaxed">
            Pick your role below. Drivers can select their car or bike right here before finding a bay.
          </p>
        </div>

        {/* 3 Role Selection Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {roles.map((r) => {
            const Icon = r.icon;
            const active = pickedRole === r.id;
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => setPickedRole(r.id)}
                className={`text-left rounded-2xl p-5 border transition-transform duration-150 active:scale-[0.99] cursor-pointer flex flex-col justify-between gap-4 ${
                  active
                    ? "bg-[#222120] text-[#FFFFFF] border-[#222120] shadow-lg"
                    : "bg-[#FFFFFF] text-[#222120] border-[#E8E1D5] hover:border-[#222120]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`h-10 w-10 rounded-xl flex items-center justify-center ${
                      active
                        ? "bg-[#D45B29] text-[#FFFFFF]"
                        : "bg-[#F0EBE1] text-[#222120]"
                    }`}
                  >
                    <Icon className="w-5 h-5" strokeWidth={1.75} />
                  </span>
                  <span
                    className={`px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                      active
                        ? "bg-[#33302E] text-[#E9A13B]"
                        : "bg-[#F0EBE1] text-[#5C554C]"
                    }`}
                  >
                    {r.badge}
                  </span>
                </div>

                <div>
                  <h3 className="text-sm sm:text-base font-semibold">
                    {r.title}
                  </h3>
                  <p
                    className={`mt-1 text-xs leading-relaxed ${
                      active ? "text-[#D6CBB9]" : "text-[#5C554C]"
                    }`}
                  >
                    {r.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Vehicle Pre-Selection (when Driver is chosen) */}
        {pickedRole === "driver" && (
          <div className="rounded-2xl bg-[#FFFFFF] border border-[#E8E1D5] p-4 sm:p-5 space-y-3.5 pv-enter">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-semibold text-[#222120]">
                  What are you driving today?
                </h3>
                <p className="text-xs text-[#7A7267]">
                  3 Car sizes &amp; 1 Bike option • Selected:{" "}
                  <span className="font-semibold text-[#222120]">{selectedVehicle.name}</span>
                </p>
              </div>
              <span className="text-[11px] font-semibold text-[#D45B29]">
                {selectedVehicle.spec}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {vehicles.map((v) => {
                const isSelected = v.id === selectedVehicle.id;
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setSelectedVehicleId(v.id)}
                    className={`rounded-2xl border p-3 text-left cursor-pointer transition-transform active:scale-95 ${
                      isSelected
                        ? "border-[#D45B29] bg-[#FDF0E8] ring-1 ring-[#D45B29]/30"
                        : "border-[#E8E1D5] bg-[#FBF9F5] hover:border-[#222120]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-[#FFFFFF] border border-[#E8E1D5] text-[#222120]">
                        {v.type === "Car" ? "Sedan" : v.type}
                      </span>
                      {isSelected && (
                        <span className="h-5 w-5 rounded-full bg-[#D45B29] text-[#FFFFFF] flex items-center justify-center">
                          <Check className="w-3 h-3" strokeWidth={2.5} />
                        </span>
                      )}
                    </div>
                    <div className="h-16 w-full flex items-center justify-center bg-[#FFFFFF] rounded-xl p-1.5 border border-[#E8E1D5]/70">
                      <img
                        src={getVehiclePhoto(v.type)}
                        alt={v.name}
                        className="w-full h-full object-contain mix-blend-multiply"
                      />
                    </div>
                    <p className="mt-2 text-xs font-semibold text-[#222120] truncate">
                      {v.name}
                    </p>
                    <p className="text-[10px] font-mono text-[#7A7267]">
                      {v.spec}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Primary Continue CTA */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-1">
          <p className="text-xs text-[#7A7267]">
            You can switch roles or vehicles anytime from the top bar.
          </p>
          <button
            type="button"
            onClick={handleEnter}
            className="h-12 px-6 rounded-2xl bg-[#D45B29] text-[#FFFFFF] text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#B5451B] active:scale-[0.98] transition-transform cursor-pointer shadow-sm"
          >
            <span>
              {pickedRole === "driver"
                ? `Continue as Driver • ${selectedVehicle.type === "Car" ? "Sedan" : selectedVehicle.type}`
                : pickedRole === "vendor"
                ? "Open Host Garage"
                : "Open Operations Portal"}
            </span>
            <ArrowRight className="w-4 h-4" strokeWidth={2} />
          </button>
        </div>
      </div>
    </div>
  );
}
