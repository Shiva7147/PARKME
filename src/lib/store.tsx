"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  AiChatMessage,
  AppNotification,
  AppViewMode,
  BankAccountInfo,
  Booking,
  DisputeCase,
  FeatureKey,
  MobileScreenId,
  ParkingSpot,
  Vehicle,
  VehicleType,
  VendorKycItem,
  VendorPayoutItem,
  WalletTransaction,
} from "./types";
import {
  buildDailySlots,
  formatHourLabel,
  INITIAL_BANK_ACCOUNT,
  INITIAL_BOOKINGS,
  INITIAL_DISPUTES,
  INITIAL_KYC_QUEUE,
  INITIAL_NOTIFICATIONS,
  INITIAL_PAYOUTS,
  INITIAL_SPOTS,
  INITIAL_VEHICLES,
  INITIAL_WALLET_TRANSACTIONS,
} from "./mock-data";

interface ParkVoltContextValue {
  viewMode: AppViewMode;
  setViewMode: (m: AppViewMode) => void;
  mobileScreen: MobileScreenId;
  setMobileScreen: (s: MobileScreenId) => void;
  userRole: "driver" | "vendor";
  setUserRole: (r: "driver" | "vendor") => void;

  walletBalance: number;
  walletTransactions: WalletTransaction[];
  bankAccount: BankAccountInfo;
  updateBankAccount: (updates: Partial<BankAccountInfo>) => void;
  topUpWallet: (amount: number, sourceLabel?: string) => void;
  withdrawFromWallet: (amount: number, destinationLabel?: string) => boolean;
  checkoutPending: boolean;
  setCheckoutPending: (pending: boolean) => void;
  promoApplied: boolean;
  applyPromoCode: (code: string) => boolean;
  clearPromoCode: () => void;
  vendorAvailableBalance: number;
  commissionPct: number;
  setCommissionPct: (pct: number) => void;

  spots: ParkingSpot[];
  selectedSpotId: string;
  setSelectedSpotId: (id: string) => void;

  vehicles: Vehicle[];
  selectedVehicleId: string;
  setSelectedVehicleId: (id: string) => void;
  addVehicle: (name: string, plate: string, type: VehicleType) => void;

  selectedPaymentId: string;
  setSelectedPaymentId: (id: string) => void;

  draftDate: "Today" | "Tomorrow";
  setDraftDate: (d: "Today" | "Tomorrow") => void;
  draftStartHour: number;
  setDraftStartHour: (h: number) => void;
  draftHours: number;
  setDraftHours: (h: number) => void;

  bookings: Booking[];
  activeBooking: Booking | null;
  kycQueue: VendorKycItem[];
  disputes: DisputeCase[];
  aiMessages: AiChatMessage[];
  notifications: AppNotification[];
  payouts: VendorPayoutItem[];
  testedFeatures: Record<FeatureKey, boolean>;
  lastActionToast: string | null;
  clearToast: () => void;
  markAllNotificationsRead: () => void;

  // End-to-end live actions
  startBookingCheckout: (
    spotId: string,
    date: "Today" | "Tomorrow",
    startHour: number,
    hours: number
  ) => void;
  confirmRazorpayBooking: () => void;
  markAsParked: (
    by: "Driver QR" | "GPS Geofence (32m)" | "Vendor Gate PIN"
  ) => void;
  extendActiveBooking: (extraHours: number) => void;
  simulateTimeAdvance: (mins: number) => void;
  triggerOverstayDemo: () => void;
  endParkingAndSettle: () => void;
  vendorToggleSpotOverride: (spotId: string) => void;
  vendorToggleSlotHour: (
    spotId: string,
    date: "Today" | "Tomorrow",
    hour: number
  ) => void;
  vendorUpdateHourlyRate: (spotId: string, rate: number) => void;
  vendorRequestPayout: () => void;
  vendorAddSpot: (payload: {
    title: string;
    area: string;
    hourlyRate: number;
    schedule: string;
    vehicleTypes: VehicleType[];
    photoVariant: ParkingSpot["photoVariant"];
  }) => void;
  approveVendorKyc: (kycId: string) => void;
  rejectVendorKyc: (kycId: string) => void;
  resolveDisputeAdmin: (disputeId: string, refund: boolean) => void;
  sendAiSupportMessage: (text: string) => void;
  resetDemo: () => void;
}

const ParkVoltContext = createContext<ParkVoltContextValue | null>(null);

const INITIAL_AI_MESSAGES: AiChatMessage[] = [
  {
    id: "ai-1",
    sender: "ai",
    text: "Hello Aarav. I am the ParkVolt AI Support & Refund Desk. I can verify live check-ins, auto-refund blocked spots under policy, or review overstay charges.",
    policyTag: "AI Policy Engine Active",
    timestamp: "09:10 AM",
  },
];

const INITIAL_TESTED_FEATURES: Record<FeatureKey, boolean> = {
  timeSlotBooking: false,
  vehicleGarage: false,
  razorpaySplit: false,
  softwareCheckIn: false,
  liveOverstay: false,
  vendorSlotControl: false,
  aiRefund: false,
  adminApproval: false,
};

export function ParkVoltProvider({ children }: { children: React.ReactNode }) {
  const [viewMode, setViewMode] = useState<AppViewMode>("mobile");
  const [mobileScreen, setMobileScreen] =
    useState<MobileScreenId>("driver-home");
  const [userRole, setUserRole] = useState<"driver" | "vendor">("driver");

  const [walletBalance, setWalletBalance] = useState<number>(4250);
  const [walletTransactions, setWalletTransactions] = useState<
    WalletTransaction[]
  >(INITIAL_WALLET_TRANSACTIONS);
  const [bankAccount, setBankAccount] = useState<BankAccountInfo>(
    INITIAL_BANK_ACCOUNT
  );
  const [checkoutPending, setCheckoutPending] = useState<boolean>(false);
  const [promoApplied, setPromoApplied] = useState<boolean>(false);
  const [vendorAvailableBalance, setVendorAvailableBalance] =
    useState<number>(2637);
  const [commissionPct, setCommissionPct] = useState<number>(15);

  const [spots, setSpots] = useState<ParkingSpot[]>(INITIAL_SPOTS);
  const [selectedSpotId, setSelectedSpotId] = useState<string>("spot-1");

  const [vehicles, setVehicles] = useState<Vehicle[]>(INITIAL_VEHICLES);
  const [selectedVehicleId, setSelectedVehicleId] = useState<string>("veh-1");

  const [selectedPaymentId, setSelectedPaymentId] = useState<string>("pm-visa");
  const [draftDate, setDraftDate] = useState<"Today" | "Tomorrow">("Today");
  const [draftStartHour, setDraftStartHour] = useState<number>(10);
  const [draftHours, setDraftHours] = useState<number>(2);

  const [bookings, setBookings] = useState<Booking[]>(INITIAL_BOOKINGS);
  const [kycQueue, setKycQueue] = useState<VendorKycItem[]>(INITIAL_KYC_QUEUE);
  const [disputes, setDisputes] = useState<DisputeCase[]>(INITIAL_DISPUTES);
  const [aiMessages, setAiMessages] =
    useState<AiChatMessage[]>(INITIAL_AI_MESSAGES);
  const [notifications, setNotifications] = useState<AppNotification[]>(
    INITIAL_NOTIFICATIONS
  );
  const [payouts, setPayouts] = useState<VendorPayoutItem[]>(INITIAL_PAYOUTS);
  const [testedFeatures, setTestedFeatures] = useState<
    Record<FeatureKey, boolean>
  >(INITIAL_TESTED_FEATURES);
  const [lastActionToast, setLastActionToast] = useState<string | null>(null);

  const pushNotif = (title: string, detail: string) => {
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        title,
        detail,
        time: "Just now",
        read: false,
      },
      ...prev,
    ]);
  };

  const notify = (msg: string, notifTitle?: string) => {
    setLastActionToast(msg);
    if (notifTitle) {
      pushNotif(notifTitle, msg);
    }
  };

  const markFeature = (key: FeatureKey) => {
    setTestedFeatures((prev) => (prev[key] ? prev : { ...prev, [key]: true }));
  };

  useEffect(() => {
    if (!lastActionToast) return;
    const t = setTimeout(() => setLastActionToast(null), 3500);
    return () => clearTimeout(t);
  }, [lastActionToast]);

  const clearToast = () => setLastActionToast(null);

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const activeBooking = useMemo(
    () =>
      bookings.find(
        (b) =>
          b.driverName === "Aarav Mehta" &&
          (b.state === "RESERVED" ||
            b.state === "PARKED" ||
            b.state === "OVERSTAY")
      ) ?? null,
    [bookings]
  );

  const addVehicle = (name: string, plate: string, type: VehicleType) => {
    const newVeh: Vehicle = {
      id: `veh-${Date.now()}`,
      name,
      plate: plate.toUpperCase(),
      type,
      spec: `${type} • Registered`,
    };
    setVehicles((prev) => [newVeh, ...prev]);
    setSelectedVehicleId(newVeh.id);
    markFeature("vehicleGarage");
    notify(`Added ${name} (${plate.toUpperCase()})`, "Vehicle Added");
  };

  const topUpWallet = (amount: number, sourceLabel = "UPI Autopay") => {
    const clean = Math.max(10, Math.round(amount));
    const refId = `UTR${Math.floor(52010000000 + Math.random() * 89999999)}`;
    setWalletBalance((b) => b + clean);
    setWalletTransactions((prev) => [
      {
        id: `TXN-${Math.floor(9100 + Math.random() * 890)}`,
        type: "TOPUP",
        title: "Wallet Top-up",
        subtitle: `Added via ${sourceLabel}`,
        amount: clean,
        refId,
        timestamp: "Just now",
      },
      ...prev,
    ]);
    notify(`Added ₹${clean} to ParkVolt Wallet.`, "Wallet Credited");
  };

  const withdrawFromWallet = (
    amount: number,
    destinationLabel = `${bankAccount.bankName} ${bankAccount.accountNumberMasked}`
  ) => {
    const clean = Math.round(amount);
    if (!clean || clean <= 0) {
      notify("Enter a valid withdrawal amount.");
      return false;
    }
    if (clean > walletBalance) {
      notify("Withdrawal exceeds available wallet balance.");
      return false;
    }
    const refId = `UTR${Math.floor(52020000000 + Math.random() * 89999999)}`;
    setWalletBalance((b) => b - clean);
    setWalletTransactions((prev) => [
      {
        id: `TXN-${Math.floor(9100 + Math.random() * 890)}`,
        type: "WITHDRAW",
        title: "Bank / UPI Withdrawal",
        subtitle: `Sent to ${destinationLabel}`,
        amount: -clean,
        refId,
        timestamp: "Just now",
      },
      ...prev,
    ]);
    notify(`Transferred ₹${clean} to ${destinationLabel} (${refId}).`, "Withdrawal Initiated");
    return true;
  };

  const updateBankAccount = (updates: Partial<BankAccountInfo>) => {
    setBankAccount((prev) => ({ ...prev, ...updates }));
    notify("Account & bank payout details updated.", "Account Saved");
  };

  const applyPromoCode = (code: string) => {
    if (code.trim().toUpperCase() === "PARK20") {
      setPromoApplied(true);
      notify("Promo code PARK20 applied (₹20 instant discount).");
      return true;
    }
    notify("Invalid promo code. Try PARK20 for ₹20 off.");
    return false;
  };

  const clearPromoCode = () => setPromoApplied(false);

  const startBookingCheckout = (
    spotId: string,
    date: "Today" | "Tomorrow",
    startHour: number,
    hours: number
  ) => {
    setSelectedSpotId(spotId);
    setDraftDate(date);
    setDraftStartHour(startHour);
    setDraftHours(hours);
    setCheckoutPending(true);
    markFeature("timeSlotBooking");
    setMobileScreen("driver-payment");
  };

  const confirmRazorpayBooking = () => {
    const spot = spots.find((s) => s.id === selectedSpotId) ?? spots[0];
    const vehicle =
      vehicles.find((v) => v.id === selectedVehicleId) ?? vehicles[0];
    const rawCost = spot.hourlyRate * draftHours;
    const discount = promoApplied ? Math.min(20, rawCost - 10) : 0;
    const baseAmount = rawCost - discount;
    const platformFee = Math.round((baseAmount * commissionPct) / 100);
    const gstAmount = Number((platformFee * 0.18).toFixed(2));
    const vendorNet = baseAmount - platformFee;

    const newBooking: Booking = {
      id: `BK-${Math.floor(8950 + Math.random() * 900)}`,
      spotId: spot.id,
      spotTitle: spot.title,
      spotArea: spot.area,
      driverName: "Aarav Mehta",
      vehicleName: vehicle.name,
      vehiclePlate: vehicle.plate,
      bookingDate: draftDate,
      startHour: draftStartHour,
      startTime: formatHourLabel(draftStartHour),
      endTime: formatHourLabel(draftStartHour + draftHours),
      durationHours: draftHours,
      elapsedMinutes: 0,
      hourlyRate: spot.hourlyRate,
      baseAmount,
      platformFee,
      gstAmount,
      overstayMinutes: 0,
      overstayFee: 0,
      totalPaid: baseAmount,
      vendorNetPayout: vendorNet,
      paymentMethod:
        selectedPaymentId === "pm-upi"
          ? "UPI Autopay"
          : selectedPaymentId === "pm-mc"
          ? "Mastercard •••• 8435"
          : selectedPaymentId === "pm-wallet"
          ? "ParkVolt Wallet"
          : "Visa •••• 4594",
      razorpayPaymentId: `pay_RZP${Math.floor(100000 + Math.random() * 899999)}`,
      gatePin: spot.gatePin,
      state: "RESERVED",
      createdAt: "Just now",
    };

    if (selectedPaymentId === "pm-wallet") {
      setWalletBalance((b) => Math.max(0, b - baseAmount));
      setWalletTransactions((prev) => [
        {
          id: `TXN-${Math.floor(9100 + Math.random() * 890)}`,
          type: "PARKING_DEBIT",
          title: spot.title,
          subtitle: `Booking ${newBooking.id} • ${newBooking.startTime} – ${newBooking.endTime}`,
          amount: -baseAmount,
          refId: newBooking.razorpayPaymentId,
          timestamp: "Just now",
        },
        ...prev,
      ]);
    }

    setBookings((prev) => [
      newBooking,
      ...prev.map((b) =>
        b.driverName === "Aarav Mehta" &&
        (b.state === "PARKED" || b.state === "RESERVED" || b.state === "OVERSTAY")
          ? { ...b, state: "COMPLETED" as const }
          : b
      ),
    ]);

    const bookedRange = Array.from(
      { length: draftHours },
      (_, idx) => draftStartHour + idx
    );

    setSpots((prev) =>
      prev.map((s) => {
        if (s.id !== spot.id) return s;
        const slotKey = draftDate === "Today" ? "todaySlots" : "tomorrowSlots";
        return {
          ...s,
          status: "RESERVED",
          availableBays: Math.max(0, s.availableBays - 1),
          [slotKey]: s[slotKey].map((sl) =>
            bookedRange.includes(sl.hour) ? { ...sl, status: "BOOKED" } : sl
          ),
        };
      })
    );

    markFeature("razorpaySplit");
    setCheckoutPending(false);
    setPromoApplied(false);
    setMobileScreen("driver-checkin");
    notify(
      `Razorpay ₹${baseAmount} captured for ${newBooking.startTime}–${newBooking.endTime}.`,
      "Slot Locked & Paid"
    );
  };

  const markAsParked = (
    by: "Driver QR" | "GPS Geofence (32m)" | "Vendor Gate PIN"
  ) => {
    if (!activeBooking) return;
    setBookings((prev) =>
      prev.map((b) =>
        b.id === activeBooking.id
          ? {
              ...b,
              state: "PARKED",
              checkedInBy: by,
              elapsedMinutes: Math.max(12, b.elapsedMinutes),
            }
          : b
      )
    );
    setSpots((prev) =>
      prev.map((s) =>
        s.id === activeBooking.spotId ? { ...s, status: "PARKED" } : s
      )
    );
    markFeature("softwareCheckIn");
    if (userRole === "driver") {
      setMobileScreen("driver-timer");
    }
    notify(
      `Status synced to PARKED via ${by}. Vendor & Admin updated live.`,
      "Car Checked In"
    );
  };

  const extendActiveBooking = (extraHours: number) => {
    if (!activeBooking) return;
    const extraAmount = activeBooking.hourlyRate * extraHours;
    const extraFee = Math.round((extraAmount * commissionPct) / 100);
    const newEndHour = activeBooking.startHour + activeBooking.durationHours + extraHours;
    setBookings((prev) =>
      prev.map((b) =>
        b.id === activeBooking.id
          ? {
              ...b,
              durationHours: b.durationHours + extraHours,
              endTime: formatHourLabel(newEndHour),
              baseAmount: b.baseAmount + extraAmount,
              totalPaid: b.totalPaid + extraAmount,
              platformFee: b.platformFee + extraFee,
              vendorNetPayout: b.vendorNetPayout + (extraAmount - extraFee),
              state: "PARKED",
              overstayMinutes: 0,
              overstayFee: 0,
            }
          : b
      )
    );
    notify(
      `Extended by ${extraHours}h until ${formatHourLabel(newEndHour)} (+₹${extraAmount}).`,
      "Booking Extended"
    );
  };

  const simulateTimeAdvance = (mins: number) => {
    if (!activeBooking) {
      notify("No active booking to advance. Book a spot first.");
      return;
    }
    setBookings((prev) =>
      prev.map((b) => {
        if (b.id !== activeBooking.id) return b;
        const nextElapsed = b.elapsedMinutes + mins;
        const totalBookedMins = b.durationHours * 60;
        if (nextElapsed > totalBookedMins + 10) {
          const overMins = nextElapsed - totalBookedMins;
          const penalty = Math.ceil((overMins / 60) * b.hourlyRate * 1.5);
          return {
            ...b,
            elapsedMinutes: nextElapsed,
            overstayMinutes: overMins,
            overstayFee: penalty,
            state: "OVERSTAY",
          };
        }
        return { ...b, elapsedMinutes: nextElapsed };
      })
    );
    notify(`Simulated +${mins} mins elapsed on active parking timer.`);
  };

  const triggerOverstayDemo = () => {
    if (!activeBooking) {
      notify("Book or select a spot first to test overstay.");
      return;
    }
    setBookings((prev) =>
      prev.map((b) => {
        if (b.id !== activeBooking.id) return b;
        const bookedMins = b.durationHours * 60;
        const overMins = 35;
        const penalty = Math.ceil((overMins / 60) * b.hourlyRate * 1.5);
        return {
          ...b,
          elapsedMinutes: bookedMins + overMins,
          overstayMinutes: overMins,
          overstayFee: penalty,
          state: "OVERSTAY",
        };
      })
    );
    markFeature("liveOverstay");
    setMobileScreen("driver-timer");
    notify(
      "Overstay triggered (+35m past slot). 1.5x overstay penalty applied.",
      "Overstay Alert"
    );
  };

  const endParkingAndSettle = () => {
    if (!activeBooking) return;
    const finalTotal = activeBooking.baseAmount + activeBooking.overstayFee;
    const extraVendorNet =
      activeBooking.overstayFee -
      Math.round((activeBooking.overstayFee * commissionPct) / 100);

    setBookings((prev) =>
      prev.map((b) =>
        b.id === activeBooking.id
          ? {
              ...b,
              totalPaid: finalTotal,
              vendorNetPayout: b.vendorNetPayout + extraVendorNet,
              state: "COMPLETED",
            }
          : b
      )
    );
    setVendorAvailableBalance(
      (v) => v + activeBooking.vendorNetPayout + extraVendorNet
    );
    setSpots((prev) =>
      prev.map((s) =>
        s.id === activeBooking.spotId
          ? {
              ...s,
              status: "AVAILABLE",
              availableBays: Math.min(s.totalBays, s.availableBays + 1),
            }
          : s
      )
    );
    setMobileScreen("driver-complete");
    notify(
      `Parking ended. ₹${finalTotal} settled via Razorpay Route.`,
      "Session Settled"
    );
  };

  const vendorToggleSpotOverride = (spotId: string) => {
    setSpots((prev) =>
      prev.map((s) => {
        if (s.id !== spotId) return s;
        const nextStatus =
          s.status === "BLOCKED_BY_VENDOR" ? "AVAILABLE" : "BLOCKED_BY_VENDOR";
        return {
          ...s,
          status: nextStatus,
          availableBays: nextStatus === "AVAILABLE" ? s.totalBays : 0,
        };
      })
    );
    markFeature("vendorSlotControl");
    notify("Vendor manually updated spot availability in real time.");
  };

  const vendorToggleSlotHour = (
    spotId: string,
    date: "Today" | "Tomorrow",
    hour: number
  ) => {
    const slotKey = date === "Today" ? "todaySlots" : "tomorrowSlots";
    setSpots((prev) =>
      prev.map((s) => {
        if (s.id !== spotId) return s;
        return {
          ...s,
          [slotKey]: s[slotKey].map((sl) => {
            if (sl.hour !== hour || sl.status === "BOOKED") return sl;
            return {
              ...sl,
              status: sl.status === "BLOCKED" ? "FREE" : "BLOCKED",
            };
          }),
        };
      })
    );
    markFeature("vendorSlotControl");
    notify(`Updated ${date} ${formatHourLabel(hour)} slot availability.`);
  };

  const vendorUpdateHourlyRate = (spotId: string, rate: number) => {
    const clean = Math.max(20, Math.min(500, rate));
    setSpots((prev) =>
      prev.map((s) => (s.id === spotId ? { ...s, hourlyRate: clean } : s))
    );
    markFeature("vendorSlotControl");
    notify(`Updated hourly rate to ₹${clean}/hr across Driver Map & Admin.`);
  };

  const vendorRequestPayout = () => {
    if (vendorAvailableBalance <= 0) {
      notify("No available host balance to withdraw.");
      return;
    }
    const amt = vendorAvailableBalance;
    setPayouts((prev) => [
      {
        id: `PO-${Math.floor(3120 + Math.random() * 800)}`,
        amount: amt,
        utr: `UTR5201${Math.floor(1000000 + Math.random() * 8999999)}`,
        status: "SETTLED",
        date: "Just now (Instant IMPS)",
      },
      ...prev,
    ]);
    setVendorAvailableBalance(0);
    notify(
      `Razorpay Route transferred ₹${amt} to linked HDFC Bank account.`,
      "Host Payout Sent"
    );
  };

  const vendorAddSpot = (payload: {
    title: string;
    area: string;
    hourlyRate: number;
    schedule: string;
    vehicleTypes: VehicleType[];
    photoVariant: ParkingSpot["photoVariant"];
  }) => {
    const imgMap: Record<ParkingSpot["photoVariant"], string[]> = {
      bay: [
        "/images/covered-parking-bay.jpg",
        "/images/villa-driveway-bay.jpg",
        "/images/basement-parking-bay.jpg",
      ],
      driveway: [
        "/images/villa-driveway-bay.jpg",
        "/images/covered-parking-bay.jpg",
        "/images/basement-parking-bay.jpg",
      ],
      basement: [
        "/images/basement-parking-bay.jpg",
        "/images/covered-parking-bay.jpg",
        "/images/villa-driveway-bay.jpg",
      ],
      evbay: [
        "/images/basement-parking-bay.jpg",
        "/images/covered-parking-bay.jpg",
        "/images/villa-driveway-bay.jpg",
      ],
      rooftop: [
        "/images/villa-driveway-bay.jpg",
        "/images/covered-parking-bay.jpg",
        "/images/basement-parking-bay.jpg",
      ],
    };

    const newSpot: ParkingSpot = {
      id: `spot-${Date.now()}`,
      title: payload.title,
      area: payload.area,
      city: "Bengaluru",
      address: `${payload.area}, Main Road`,
      lat: 12.955 + (Math.random() - 0.5) * 0.03,
      lng: 77.625 + (Math.random() - 0.5) * 0.03,
      hourlyRate: payload.hourlyRate,
      distanceKm: 1.8,
      walkMins: 4,
      totalBays: 2,
      availableBays: 2,
      status: "AVAILABLE",
      vendorId: "vendor-1",
      vendorName: "Rohan Deshmukh",
      rating: 5.0,
      vehicleTypes: payload.vehicleTypes,
      amenities: ["Verified Host", "CCTV"],
      schedule: payload.schedule,
      gateInstruction: "Scan QR plaque or enter Gate PIN at driveway pillar.",
      gatePin: String(Math.floor(1000 + Math.random() * 8999)),
      verified: true,
      photoVariant: payload.photoVariant,
      galleryImages: imgMap[payload.photoVariant],
      todaySlots: buildDailySlots([], []),
      tomorrowSlots: buildDailySlots([], []),
      reviews: [],
    };
    setSpots((prev) => [newSpot, ...prev]);
    setMobileScreen("vendor-dashboard");
    notify(
      `Published "${payload.title}" at ₹${payload.hourlyRate}/hr.`,
      "New Spot Published"
    );
  };

  const approveVendorKyc = (kycId: string) => {
    const item = kycQueue.find((k) => k.id === kycId);
    if (!item) return;
    setKycQueue((prev) =>
      prev.map((k) => (k.id === kycId ? { ...k, status: "APPROVED" } : k))
    );
    const newSpot: ParkingSpot = {
      id: `spot-kyc-${Date.now()}`,
      title: item.spotTitle,
      area: item.area,
      city: "Bengaluru",
      address: item.area,
      lat: 12.931 + (Math.random() - 0.5) * 0.02,
      lng: 77.585 + (Math.random() - 0.5) * 0.02,
      hourlyRate: item.hourlyRate,
      distanceKm: 2.9,
      walkMins: 5,
      totalBays: 2,
      availableBays: 2,
      status: "AVAILABLE",
      vendorId: `v-${item.id}`,
      vendorName: item.vendorName,
      rating: 4.9,
      vehicleTypes: ["Car", "Hatchback", "SUV", "Bike"],
      amenities: ["KYC Verified", "Covered"],
      schedule: "Daily • 06:00 AM – 11:00 PM",
      gateInstruction: "QR pass verified at gate.",
      gatePin: "5102",
      verified: true,
      photoVariant: "bay",
      galleryImages: [
        "/images/covered-parking-bay.jpg",
        "/images/villa-driveway-bay.jpg",
        "/images/basement-parking-bay.jpg",
      ],
      todaySlots: buildDailySlots([], []),
      tomorrowSlots: buildDailySlots([], []),
      reviews: [],
    };
    setSpots((prev) => [newSpot, ...prev]);
    markFeature("adminApproval");
    notify(
      `Admin approved ${item.vendorName}. Spot is now live on Driver Map.`,
      "KYC Approved"
    );
  };

  const rejectVendorKyc = (kycId: string) => {
    setKycQueue((prev) =>
      prev.map((k) => (k.id === kycId ? { ...k, status: "REJECTED" } : k))
    );
    notify("Vendor KYC rejected and notified via SMS.");
  };

  const resolveDisputeAdmin = (disputeId: string, refund: boolean) => {
    setDisputes((prev) =>
      prev.map((d) =>
        d.id === disputeId
          ? {
              ...d,
              status: "RESOLVED_BY_ADMIN",
              aiAssessment: refund
                ? `${d.aiAssessment} -> Admin approved ₹${d.amountInvolved} Razorpay refund.`
                : `${d.aiAssessment} -> Admin upheld charge with gate timestamp proof.`,
            }
          : d
      )
    );
    if (refund) {
      const d = disputes.find((x) => x.id === disputeId);
      if (d) setWalletBalance((b) => b + d.amountInvolved);
    }
    markFeature("adminApproval");
    notify(
      refund
        ? "Admin issued Razorpay refund to Driver wallet."
        : "Admin closed dispute with timestamp proof."
    );
  };

  const sendAiSupportMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const nowLabel = "Just now";
    const userMsg: AiChatMessage = {
      id: `u-${Date.now()}`,
      sender: "user",
      text: trimmed,
      timestamp: nowLabel,
    };

    const lower = trimmed.toLowerCase();
    const targetBooking = activeBooking ?? bookings[0];
    let aiReply: AiChatMessage;

    if (
      lower.includes("occupied") ||
      lower.includes("someone") ||
      lower.includes("blocked")
    ) {
      const refundAmt = targetBooking ? targetBooking.baseAmount : 120;
      if (targetBooking && targetBooking.state !== "REFUNDED") {
        setWalletBalance((b) => b + refundAmt);
        setBookings((prev) =>
          prev.map((b) =>
            b.id === targetBooking.id ? { ...b, state: "REFUNDED" } : b
          )
        );
        setDisputes((prev) => [
          {
            id: `DSP-${Math.floor(405 + Math.random() * 90)}`,
            bookingId: targetBooking.id,
            raisedBy: "Driver",
            userName: "Aarav Mehta",
            reason: "Spot occupied on arrival (AI verified)",
            amountInvolved: refundAmt,
            aiAssessment:
              "Rule #R-102 passed: within 15m of start + Bay unavailable -> 100% Instant Refund via Razorpay.",
            status: "AUTO_REFUNDED",
            timestamp: "Just now",
          },
          ...prev,
        ]);
      }
      markFeature("aiRefund");
      aiReply = {
        id: `ai-${Date.now() + 1}`,
        sender: "ai",
        text: `Verified booking ${targetBooking?.id ?? "BK-8941"}. Under Policy #R-102 (Occupied on Arrival), I have issued an instant 100% refund of ₹${refundAmt} to your Razorpay/Wallet and freed you to book the nearest open bay.`,
        policyTag: "Policy #R-102 • Auto-Refund",
        actionTaken: `Refunded ₹${refundAmt}`,
        timestamp: nowLabel,
      };
    } else if (
      lower.includes("overstay") ||
      lower.includes("fine") ||
      lower.includes("late")
    ) {
      const amt = targetBooking?.overstayFee || 180;
      setDisputes((prev) => [
        {
          id: `DSP-${Math.floor(405 + Math.random() * 90)}`,
          bookingId: targetBooking?.id ?? "BK-8941",
          raisedBy: "Driver",
          userName: "Aarav Mehta",
          reason: trimmed,
          amountInvolved: amt,
          aiAssessment:
            "Overstay waiver review escalated to Admin Operations Desk with GPS exit logs.",
          status: "ESCALATED_TO_ADMIN",
          timestamp: "Just now",
        },
        ...prev,
      ]);
      markFeature("aiRefund");
      aiReply = {
        id: `ai-${Date.now() + 1}`,
        sender: "ai",
        text: `I checked your booking logs for ${targetBooking?.id ?? "BK-8941"}. Overstay penalties require exit-gate timestamp validation when disputed. Ticket escalated to Admin Portal.`,
        policyTag: "Policy #O-204 • Escalated to Admin",
        actionTaken: "Ticket Logged in Admin",
        timestamp: nowLabel,
      };
    } else if (lower.includes("early") || lower.includes("cancel") || lower.includes("refund policy")) {
      const refundAmt = Math.round((targetBooking?.baseAmount ?? 120) * 0.5);
      setWalletBalance((b) => b + refundAmt);
      setWalletTransactions((prev) => [
        {
          id: `TXN-${Math.floor(9100 + Math.random() * 890)}`,
          type: "REFUND_CREDIT",
          title: "Early Exit Refund Credit",
          subtitle: `Policy #C-101 • ${targetBooking?.id ?? "BK-8941"}`,
          amount: refundAmt,
          refId: `rfnd_${Math.floor(100000 + Math.random() * 899999)}`,
          timestamp: "Just now",
        },
        ...prev,
      ]);
      markFeature("aiRefund");
      aiReply = {
        id: `ai-${Date.now() + 1}`,
        sender: "ai",
        text: `Under ParkVolt Cancellation Policy #C-101, unused full hours qualify for a 50% pro-rata refund. Credited ₹${refundAmt} instantly to your ParkVolt Wallet.`,
        policyTag: "Policy #C-101 • Partial Refund",
        actionTaken: `Credited ₹${refundAmt}`,
        timestamp: nowLabel,
      };
    } else if (lower.includes("gate") || lower.includes("pin") || lower.includes("check")) {
      markFeature("aiRefund");
      aiReply = {
        id: `ai-${Date.now() + 1}`,
        sender: "ai",
        text: `Your active Gate PIN is #${targetBooking?.gatePin ?? "4821"} for ${targetBooking?.spotTitle ?? "your selected bay"}. You can scan the bay QR standee, use 32m GPS arrival, or tap Gate PIN on the Check-In screen to mark yourself parked automatically.`,
        policyTag: "Gate Access • Live Sync",
        timestamp: nowLabel,
      };
    } else {
      aiReply = {
        id: `ai-${Date.now() + 1}`,
        sender: "ai",
        text: `I'm here 24/7. Booking ${targetBooking?.id ?? "BK-8945"} (${targetBooking?.spotTitle ?? "Indiranagar Bay"}) is synced. Ask about occupied bays, overstay charges, early refunds, or Gate PIN #${targetBooking?.gatePin ?? "4821"}.`,
        policyTag: "Help Assistant • Ready",
        timestamp: nowLabel,
      };
    }

    setAiMessages((prev) => [...prev, userMsg, aiReply]);
  };

  const resetDemo = () => {
    setSpots(INITIAL_SPOTS);
    setBookings(INITIAL_BOOKINGS);
    setVehicles(INITIAL_VEHICLES);
    setKycQueue(INITIAL_KYC_QUEUE);
    setDisputes(INITIAL_DISPUTES);
    setAiMessages(INITIAL_AI_MESSAGES);
    setNotifications(INITIAL_NOTIFICATIONS);
    setPayouts(INITIAL_PAYOUTS);
    setTestedFeatures(INITIAL_TESTED_FEATURES);
    setWalletBalance(4250);
    setWalletTransactions(INITIAL_WALLET_TRANSACTIONS);
    setBankAccount(INITIAL_BANK_ACCOUNT);
    setCheckoutPending(false);
    setPromoApplied(false);
    setVendorAvailableBalance(2637);
    setCommissionPct(15);
    setSelectedSpotId("spot-1");
    setSelectedVehicleId("veh-1");
    setDraftDate("Today");
    setDraftStartHour(10);
    setDraftHours(2);
    setUserRole("driver");
    setMobileScreen("driver-home");
    notify("Demo state reset to clean initial snapshot.");
  };

  return (
    <ParkVoltContext.Provider
      value={{
        viewMode,
        setViewMode,
        mobileScreen,
        setMobileScreen,
        userRole,
        setUserRole,
        walletBalance,
        walletTransactions,
        bankAccount,
        updateBankAccount,
        topUpWallet,
        withdrawFromWallet,
        checkoutPending,
        setCheckoutPending,
        promoApplied,
        applyPromoCode,
        clearPromoCode,
        vendorAvailableBalance,
        commissionPct,
        setCommissionPct,
        spots,
        selectedSpotId,
        setSelectedSpotId,
        vehicles,
        selectedVehicleId,
        setSelectedVehicleId,
        addVehicle,
        selectedPaymentId,
        setSelectedPaymentId,
        draftDate,
        setDraftDate,
        draftStartHour,
        setDraftStartHour,
        draftHours,
        setDraftHours,
        bookings,
        activeBooking,
        kycQueue,
        disputes,
        aiMessages,
        notifications,
        payouts,
        testedFeatures,
        lastActionToast,
        clearToast,
        markAllNotificationsRead,
        startBookingCheckout,
        confirmRazorpayBooking,
        markAsParked,
        extendActiveBooking,
        simulateTimeAdvance,
        triggerOverstayDemo,
        endParkingAndSettle,
        vendorToggleSpotOverride,
        vendorToggleSlotHour,
        vendorUpdateHourlyRate,
        vendorRequestPayout,
        vendorAddSpot,
        approveVendorKyc,
        rejectVendorKyc,
        resolveDisputeAdmin,
        sendAiSupportMessage,
        resetDemo,
      }}
    >
      {children}
    </ParkVoltContext.Provider>
  );
}

export function useParkVolt() {
  const ctx = useContext(ParkVoltContext);
  if (!ctx) throw new Error("useParkVolt must be used inside ParkVoltProvider");
  return ctx;
}
