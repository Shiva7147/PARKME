"use client";

import React, { useState } from "react";
import {
  Bell,
  CarFront,
  CheckSquare,
  Clock,
  Home,
  MapPin,
  MessageSquareText,
  Monitor,
  PlayCircle,
  PlusCircle,
  RotateCcw,
  Store,
  TimerOff,
  User,
  Wallet,
  X,
} from "lucide-react";
import { useParkVolt } from "@/lib/store";
import { MobileScreenId } from "@/lib/types";
import { ParkVoltLogo, UserAvatar } from "./ParkVoltAssets";

export function ShellHeader({
  onOpenTour,
  onOpenFeatures,
  onOpenWorkspace,
}: {
  onOpenTour: () => void;
  onOpenFeatures: () => void;
  onOpenWorkspace?: () => void;
}) {
  const {
    viewMode,
    setViewMode,
    userRole,
    setUserRole,
    mobileScreen,
    setMobileScreen,
    simulateTimeAdvance,
    triggerOverstayDemo,
    resetDemo,
    lastActionToast,
    clearToast,
    notifications,
    markAllNotificationsRead,
    testedFeatures,
  } = useParkVolt();

  const [notifOpen, setNotifOpen] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;
  const testedCount = Object.values(testedFeatures).filter(Boolean).length;

  const isDriverActive =
    viewMode === "mobile" && userRole === "driver" && mobileScreen !== "ai-support";
  const isVendorActive =
    viewMode === "mobile" && userRole === "vendor" && mobileScreen !== "ai-support";
  const isAiActive = viewMode === "mobile" && mobileScreen === "ai-support";
  const isAdminActive = viewMode === "admin";

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#E5E4E0] bg-[#FFFFFF]">
        <div className="max-w-[1360px] mx-auto px-3 sm:px-6 h-14 lg:h-16 flex items-center justify-between gap-1.5 sm:gap-3">
          {/* Brand */}
          <button
            type="button"
            onClick={() => {
              setViewMode("mobile");
              setUserRole("driver");
              setMobileScreen("driver-home");
            }}
            className="flex items-center gap-1.5 sm:gap-2 text-left cursor-pointer shrink-0 min-w-0 active:scale-95 transition-transform duration-100"
          >
            <ParkVoltLogo size={30} variant="onyx" />
            <div className="min-w-0">
              <span className="text-[14px] sm:text-[15px] font-semibold text-[#18181B] tracking-tight block leading-none">
                ParkVolt
              </span>
              <span className="hidden sm:block text-[11px] text-[#71717A] mt-0.5">
                India Hourly Parking
              </span>
            </div>
          </button>

          {/* Primary Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 rounded-xl bg-[#F2F1EF] p-1 border border-[#E5E4E0]">
            <button
              type="button"
              onClick={() => {
                setViewMode("mobile");
                setUserRole("driver");
                setMobileScreen("driver-home");
              }}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap inline-flex items-center gap-1.5 cursor-pointer ${
                isDriverActive
                  ? "bg-[#18181B] text-[#FFFFFF]"
                  : "text-[#52525B] hover:text-[#18181B]"
              }`}
            >
              <CarFront className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>Driver App</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setViewMode("mobile");
                setUserRole("vendor");
                setMobileScreen("vendor-dashboard");
              }}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap inline-flex items-center gap-1.5 cursor-pointer ${
                isVendorActive
                  ? "bg-[#18181B] text-[#FFFFFF]"
                  : "text-[#52525B] hover:text-[#18181B]"
              }`}
            >
              <Store className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>Vendor Host</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setViewMode("mobile");
                setMobileScreen("ai-support");
              }}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap inline-flex items-center gap-1.5 cursor-pointer ${
                isAiActive
                  ? "bg-[#18181B] text-[#FFFFFF]"
                  : "text-[#52525B] hover:text-[#18181B]"
              }`}
            >
              <MessageSquareText className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>AI Support</span>
            </button>

            <button
              type="button"
              onClick={() => setViewMode("admin")}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap inline-flex items-center gap-1.5 cursor-pointer ${
                isAdminActive
                  ? "bg-[#18181B] text-[#FFFFFF]"
                  : "text-[#52525B] hover:text-[#18181B]"
              }`}
            >
              <Monitor className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>Admin Portal</span>
            </button>
          </nav>

          {/* Mobile & Tablet Compact Controls (< lg) */}
          <div className="flex lg:hidden items-center gap-1 sm:gap-1.5 shrink-0">
            <button
              type="button"
              aria-label="Mobile notifications"
              onClick={() => {
                setNotifOpen((o) => !o);
                markAllNotificationsRead();
              }}
              className="relative h-8 w-8 sm:h-9 sm:w-9 rounded-xl bg-[#FFFFFF] border border-[#E5E4E0] flex items-center justify-center text-[#52525B] active:scale-95 cursor-pointer"
            >
              <Bell className="w-3.5 h-3.5 sm:w-4 sm:h-4" strokeWidth={1.75} />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 h-4 min-w-4 px-1 rounded-full bg-[#D97706] text-[#FFFFFF] text-[9px] font-semibold flex items-center justify-center tabular-nums">
                  {unreadCount}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={onOpenFeatures}
              aria-label="Open feature guide"
              className="h-8 sm:h-9 px-2 sm:px-2.5 rounded-xl bg-[#F6F5F1] border border-[#E5E4DF] text-[11px] font-semibold text-[#171717] whitespace-nowrap cursor-pointer tabular-nums inline-flex items-center gap-1 active:scale-95"
            >
              <CheckSquare className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#C2410C]" strokeWidth={1.75} />
              <span>{testedCount}/8</span>
            </button>
            <button
              type="button"
              onClick={() => {
                if (viewMode === "admin") {
                  setViewMode("mobile");
                  setUserRole("driver");
                  setMobileScreen("driver-home");
                } else {
                  const next = userRole === "driver" ? "vendor" : "driver";
                  setUserRole(next);
                  setMobileScreen(
                    next === "vendor" ? "vendor-dashboard" : "driver-home"
                  );
                }
              }}
              className="h-8 sm:h-9 px-2 sm:px-2.5 rounded-xl bg-[#F2F1EF] border border-[#E5E4E0] text-[11px] font-semibold text-[#18181B] whitespace-nowrap cursor-pointer inline-flex items-center gap-1 active:scale-95"
            >
              {viewMode === "admin" ? (
                <>
                  <CarFront className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#D97706]" strokeWidth={1.75} />
                  <span>App</span>
                </>
              ) : userRole === "driver" ? (
                <>
                  <Store className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#D97706]" strokeWidth={1.75} />
                  <span>Host</span>
                </>
              ) : (
                <>
                  <CarFront className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#D97706]" strokeWidth={1.75} />
                  <span>Driver</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => setViewMode(viewMode === "admin" ? "mobile" : "admin")}
              className={`h-8 sm:h-9 px-2 sm:px-2.5 rounded-xl text-[11px] font-semibold border whitespace-nowrap cursor-pointer inline-flex items-center gap-1 active:scale-95 ${
                viewMode === "admin"
                  ? "bg-[#18181B] text-[#FFFFFF] border-[#18181B]"
                  : "bg-[#FFFFFF] text-[#52525B] border-[#E5E4E0]"
              }`}
            >
              <Monitor className="w-3 h-3 sm:w-3.5 sm:h-3.5" strokeWidth={1.75} />
              <span>Admin</span>
            </button>
          </div>

          {/* Right Desktop Controls (lg+) */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            {onOpenWorkspace && (
              <button
                type="button"
                onClick={onOpenWorkspace}
                className="px-2.5 py-1.5 rounded-lg bg-[#F6F5F1] border border-[#E5E4DF] text-[11px] font-semibold text-[#171717] hover:border-[#171717] cursor-pointer"
              >
                Role &amp; Car
              </button>
            )}

            <button
              type="button"
              onClick={onOpenFeatures}
              className="px-2.5 py-1.5 rounded-lg bg-[#F6F5F1] border border-[#E5E4DF] text-[11px] font-medium text-[#52525B] hover:text-[#171717] inline-flex items-center gap-1 cursor-pointer tabular-nums"
            >
              <CheckSquare className="w-3.5 h-3.5 text-[#C2410C]" />
              <span>Walkthrough ({testedCount}/8)</span>
            </button>

            <button
              type="button"
              onClick={onOpenTour}
              className="px-2.5 py-1.5 rounded-lg bg-[#FFFFFF] border border-[#E5E4E0] text-[11px] font-medium text-[#18181B] hover:bg-[#F2F1EF] inline-flex items-center gap-1 cursor-pointer"
            >
              <PlayCircle className="w-3.5 h-3.5 text-[#D97706]" />
              <span className="hidden xl:inline">Tour</span>
            </button>

            <button
              type="button"
              onClick={() => simulateTimeAdvance(20)}
              className="px-2.5 py-1.5 rounded-lg bg-[#FFFFFF] border border-[#E5E4E0] text-[11px] font-medium text-[#18181B] hover:bg-[#F2F1EF] inline-flex items-center gap-1 cursor-pointer"
            >
              <Clock className="w-3 h-3 text-[#D97706]" />
              <span>+20m</span>
            </button>

            <button
              type="button"
              onClick={triggerOverstayDemo}
              className="px-2.5 py-1.5 rounded-lg bg-[#FFFFFF] border border-[#E5E4E0] text-[11px] font-medium text-[#18181B] hover:bg-[#FEE2E2] hover:border-[#FCA5A5] inline-flex items-center gap-1 cursor-pointer"
            >
              <TimerOff className="w-3 h-3 text-[#B91C1C]" />
              <span className="hidden xl:inline">Overstay</span>
            </button>

            {/* Notifications Bell */}
            <button
              type="button"
              aria-label="Notifications"
              onClick={() => {
                setNotifOpen((o) => !o);
                markAllNotificationsRead();
              }}
              className="relative h-8 w-8 rounded-lg bg-[#FFFFFF] border border-[#E5E4E0] flex items-center justify-center text-[#52525B] hover:text-[#18181B] cursor-pointer"
            >
              <Bell className="w-3.5 h-3.5" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 h-4 min-w-4 px-1 rounded-full bg-[#D97706] text-[#FFFFFF] text-[9px] font-semibold flex items-center justify-center tabular-nums">
                  {unreadCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={resetDemo}
              title="Reset demo state"
              className="h-8 w-8 rounded-lg bg-[#FFFFFF] border border-[#E5E4E0] flex items-center justify-center text-[#52525B] hover:text-[#18181B] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>

            <div className="hidden xl:flex items-center gap-2 pl-2 border-l border-[#E5E4E0]">
              <UserAvatar
                initials={userRole === "driver" ? "AM" : "RD"}
                size={30}
              />
            </div>
          </div>
        </div>

        {notifOpen && (
          <div className="absolute top-16 right-4 w-[calc(100%-2rem)] max-w-[330px] rounded-2xl bg-[#FFFFFF] border border-[#E5E4E0] shadow-xl p-3 space-y-2 z-50">
            <div className="flex items-center justify-between pb-1.5 border-b border-[#E5E4E0]">
              <span className="text-xs font-semibold text-[#18181B]">
                Live Activity Alerts
              </span>
              <button
                type="button"
                onClick={() => setNotifOpen(false)}
                className="text-[#71717A] hover:text-[#18181B] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="max-h-[260px] overflow-y-auto clean-scroll space-y-2">
              {notifications.map((n) => (
                <div
                  key={n.id}
                  className="rounded-xl bg-[#F7F7F6] border border-[#E5E4E0] p-2.5"
                >
                  <div className="flex justify-between gap-2">
                    <span className="text-[11px] font-semibold text-[#18181B]">
                      {n.title}
                    </span>
                    <span className="text-[10px] text-[#71717A] shrink-0">
                      {n.time}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#52525B] mt-0.5">
                    {n.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Floating Auto-Dismissing Toast */}
      {lastActionToast && (
        <div className="fixed top-[66px] inset-x-3.5 sm:inset-x-auto sm:top-20 sm:right-4 z-30 sm:max-w-[340px] rounded-xl bg-[#18181B] text-[#FFFFFF] px-3.5 py-2.5 shadow-lg border border-[#27272A] flex items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 min-w-0">
            <span className="h-2 w-2 rounded-full bg-[#D97706] shrink-0" />
            <span className="truncate">{lastActionToast}</span>
          </div>
          <button
            type="button"
            onClick={clearToast}
            aria-label="Dismiss notification"
            className="text-[#A1A1AA] hover:text-[#FFFFFF] cursor-pointer shrink-0 p-1"
          >
            <X className="w-3.5 h-3.5" strokeWidth={1.75} />
          </button>
        </div>
      )}
    </>
  );
}

export function MobileBottomTabBar() {
  const { viewMode, setViewMode, userRole, mobileScreen, setMobileScreen } =
    useParkVolt();

  if (viewMode === "admin") return null;

  const tabs: {
    id: MobileScreenId;
    label: string;
    icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  }[] =
    userRole === "driver"
      ? [
          { id: "driver-home", label: "Home", icon: Home },
          { id: "driver-map", label: "Find", icon: MapPin },
          { id: "driver-vehicles", label: "Garage", icon: CarFront },
          { id: "driver-payment", label: "Wallet", icon: Wallet },
          { id: "driver-profile", label: "Account", icon: User },
        ]
      : [
          { id: "vendor-dashboard", label: "Host", icon: Store },
          { id: "vendor-add-spot", label: "Add Bay", icon: PlusCircle },
          { id: "ai-support", label: "AI Desk", icon: MessageSquareText },
          { id: "driver-receipts", label: "Payouts", icon: Wallet },
          { id: "driver-profile", label: "Account", icon: User },
        ];

  return (
    <nav
      aria-label="Primary mobile navigation"
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 border-t border-[#E5E4E0] bg-[#FFFFFF] px-2 pt-1.5 pb-[max(8px,env(safe-area-inset-bottom))]"
    >
      <div className="grid grid-cols-5 gap-1">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active =
            mobileScreen === tab.id ||
            (tab.id === "driver-home" &&
              (mobileScreen === "driver-checkin" ||
                mobileScreen === "driver-timer" ||
                mobileScreen === "driver-complete")) ||
            (tab.id === "driver-map" && mobileScreen === "driver-book") ||
            (tab.id === "driver-payment" && mobileScreen === "driver-receipts") ||
            (tab.id === "driver-profile" &&
              userRole === "driver" &&
              mobileScreen === "ai-support");
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setViewMode("mobile");
                setMobileScreen(tab.id);
              }}
              className={`relative min-h-[50px] py-1.5 rounded-xl flex flex-col items-center justify-center gap-0.5 cursor-pointer active:scale-95 transition-transform duration-100 ${
                active
                  ? "text-[#18181B] bg-[#F2F1EF]"
                  : "text-[#71717A] hover:text-[#18181B]"
              }`}
            >
              {active && (
                <span className="absolute top-0.5 h-0.5 w-6 rounded-full bg-[#D97706]" />
              )}
              <Icon
                className={`w-[19px] h-[19px] ${
                  active ? "text-[#D97706]" : ""
                }`}
                strokeWidth={active ? 2 : 1.75}
              />
              <span className={`text-[11px] ${active ? "font-semibold" : "font-medium"}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
