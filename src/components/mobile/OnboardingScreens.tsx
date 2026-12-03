"use client";

import React, { useState } from "react";
import { ArrowRight, X } from "lucide-react";
import {
  ContactlessPayIllustration,
  ParkVoltLogo,
  SmartSyncPillarIllustration,
} from "../ParkVoltAssets";

export function OnboardingTourModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [step, setStep] = useState<0 | 1 | 2 | 3>(1);

  if (!open) return null;

  const slides = {
    1: {
      title: "Hassle-Free Parking",
      body: "Seamlessly find, reserve, and pay for hourly parking across residential driveways and commercial bays.",
      cta: "Next",
    },
    2: {
      title: "Live Host Bay Sync",
      body: "Scan the bay QR or tap Mark Parked on arrival — vendor availability updates in real time automatically.",
      cta: "Next",
    },
    3: {
      title: "Auto Razorpay & AI Desk",
      body: "Cashless UPI & card settlements with split host payouts and 24/7 AI policy-guarded refunds.",
      cta: "Enter Prototype",
    },
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#18181B]/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="relative w-full max-w-[400px] rounded-[28px] bg-[#FFFFFF] border border-[#E5E4E0] overflow-hidden shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close tour"
          className="absolute top-3.5 right-3.5 z-20 h-8 w-8 rounded-full bg-[#F2F1EF] border border-[#E5E4E0] flex items-center justify-center text-[#18181B] cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {step === 0 ? (
          <div className="pt-12 flex flex-col items-center text-center bg-[#F7F7F6]">
            <ParkVoltLogo size={54} variant="onyx" />
            <h2 className="mt-4 text-xl font-semibold text-[#18181B]">
              ParkVolt India
            </h2>
            <p className="mt-1 text-xs text-[#71717A]">
              Hourly Urban Parking &amp; Host Marketplace
            </p>
            <button
              type="button"
              onClick={() => setStep(1)}
              className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#18181B] text-[#FFFFFF] text-xs font-semibold cursor-pointer"
            >
              <span>View Onboarding</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <div className="mt-6 w-full px-6">
              <img
                src="/images/car-side-profile.jpg"
                alt="ParkVolt sedan"
                className="w-full h-[140px] object-cover mix-blend-multiply"
              />
            </div>
          </div>
        ) : (
          <div className="flex flex-col bg-[#F7F7F6]">
            <div className="h-[250px] flex items-center justify-center p-4">
              {step === 1 && (
                <img
                  src="/images/covered-parking-bay.jpg"
                  alt="Covered bay"
                  className="w-full h-full object-cover rounded-2xl"
                />
              )}
              {step === 2 && <SmartSyncPillarIllustration />}
              {step === 3 && <ContactlessPayIllustration />}
            </div>

            <div className="mx-3 mb-3 rounded-[24px] bg-[#18181B] px-6 py-6 text-center text-[#FFFFFF]">
              <h2 className="text-lg font-semibold">{slides[step].title}</h2>
              <p className="mt-2 text-xs text-[#A1A1AA] leading-relaxed">
                {slides[step].body}
              </p>

              <div className="mt-5 flex items-center justify-center gap-2">
                {[1, 2, 3].map((idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setStep(idx as 1 | 2 | 3)}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      idx === step ? "w-6 bg-[#D97706]" : "w-3 bg-[#3F3F46]"
                    }`}
                  />
                ))}
              </div>

              <div className="mt-5 flex items-center gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 text-xs text-[#A1A1AA] hover:text-[#FFFFFF] cursor-pointer"
                >
                  Skip
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (step < 3) setStep((step + 1) as 2 | 3);
                    else onClose();
                  }}
                  className="flex-1 py-2.5 rounded-xl bg-[#D97706] text-[#FFFFFF] text-xs font-semibold hover:bg-[#B45309] transition-colors cursor-pointer"
                >
                  {slides[step].cta}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
