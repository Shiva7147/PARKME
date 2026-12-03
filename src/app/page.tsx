"use client";

import React, { useEffect, useState } from "react";
import { ParkVoltProvider, useParkVolt } from "@/lib/store";
import { LaunchExperience } from "@/components/LaunchExperience";
import { FloatingHelpBot } from "@/components/FloatingHelpBot";
import { MobileBottomTabBar, ShellHeader } from "@/components/ShellHeader";
import { OnboardingTourModal } from "@/components/mobile/OnboardingScreens";
import { FeatureCheckModal } from "@/components/FeatureCheckModal";
import {
  DriverBookScreen,
  DriverCheckInScreen,
  DriverCompleteScreen,
  DriverHomeScreen,
  DriverMapScreen,
  DriverPaymentScreen,
  DriverProfileScreen,
  DriverReceiptsScreen,
  DriverSubNav,
  DriverTimerScreen,
} from "@/components/mobile/DriverScreens";
import {
  VendorAddSpotScreen,
  VendorDashboardScreen,
} from "@/components/mobile/VendorScreens";
import { AiSupportScreen } from "@/components/mobile/AiSupportScreen";
import { AdminDashboard } from "@/components/admin/AdminDashboard";

function AppShell() {
  const { viewMode, userRole, mobileScreen, selectedSpotId } = useParkVolt();
  const [launchStage, setLaunchStage] = useState<null | "splash" | "choose">(
    "splash"
  );
  const [tourOpen, setTourOpen] = useState(false);
  const [featuresOpen, setFeaturesOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [mobileScreen, viewMode, userRole]);

  if (launchStage !== null) {
    return (
      <LaunchExperience
        initialStage={launchStage}
        onComplete={() => setLaunchStage(null)}
      />
    );
  }

  const renderMobileAppView = () => {
    switch (mobileScreen) {
      case "driver-home":
        return <DriverHomeScreen />;
      case "driver-map":
        return <DriverMapScreen />;
      case "driver-book":
        return <DriverBookScreen key={selectedSpotId} />;
      case "driver-vehicles":
        return <DriverHomeScreen />;
      case "driver-payment":
        return <DriverPaymentScreen />;
      case "driver-checkin":
        return <DriverCheckInScreen />;
      case "driver-timer":
        return <DriverTimerScreen />;
      case "driver-complete":
        return <DriverCompleteScreen />;
      case "driver-receipts":
        return <DriverReceiptsScreen />;
      case "driver-profile":
        return <DriverProfileScreen />;
      case "vendor-dashboard":
        return <VendorDashboardScreen />;
      case "vendor-add-spot":
        return <VendorAddSpotScreen />;
      case "ai-support":
        return <AiSupportScreen />;
      default:
        return <DriverHomeScreen />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F5] text-[#222120] pv-enter">
      <ShellHeader
        onOpenTour={() => setTourOpen(true)}
        onOpenFeatures={() => setFeaturesOpen(true)}
        onOpenWorkspace={() => setLaunchStage("choose")}
      />

      <main className="flex-1 w-full max-w-[1360px] mx-auto px-3.5 sm:px-6 pt-4 pb-28 lg:py-6 lg:pb-10">
        {viewMode === "admin" ? (
          <AdminDashboard />
        ) : (
          <>
            {userRole === "driver" && mobileScreen !== "ai-support" && (
              <DriverSubNav />
            )}
            {renderMobileAppView()}
          </>
        )}
      </main>

      <MobileBottomTabBar />
      <FloatingHelpBot />
      <OnboardingTourModal open={tourOpen} onClose={() => setTourOpen(false)} />
      <FeatureCheckModal
        open={featuresOpen}
        onClose={() => setFeaturesOpen(false)}
      />
    </div>
  );
}

export default function Home() {
  return (
    <ParkVoltProvider>
      <AppShell />
    </ParkVoltProvider>
  );
}
