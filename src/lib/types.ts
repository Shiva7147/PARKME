export type VehicleType =
  | "Car"
  | "Hatchback"
  | "SUV"
  | "EV"
  | "Bike";

export type AppViewMode = "mobile" | "admin";

export type MobileScreenId =
  | "driver-home"
  | "driver-map"
  | "driver-book"
  | "driver-vehicles"
  | "driver-payment"
  | "driver-checkin"
  | "driver-timer"
  | "driver-complete"
  | "driver-receipts"
  | "driver-profile"
  | "vendor-dashboard"
  | "vendor-add-spot"
  | "ai-support";

export type SpotStatus = "AVAILABLE" | "RESERVED" | "PARKED" | "BLOCKED_BY_VENDOR";

export type SlotHourStatus = "FREE" | "BOOKED" | "BLOCKED";

export interface HourlySlot {
  hour: number; // 24h e.g. 6..22
  label: string; // "06:00 AM"
  endLabel: string; // "07:00 AM"
  status: SlotHourStatus;
}

export interface SpotReview {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export interface ParkingSpot {
  id: string;
  title: string;
  area: string;
  city: string;
  address: string;
  lat: number;
  lng: number;
  hourlyRate: number;
  distanceKm: number;
  walkMins: number;
  totalBays: number;
  availableBays: number;
  status: SpotStatus;
  vendorId: string;
  vendorName: string;
  rating: number;
  vehicleTypes: VehicleType[];
  amenities: string[];
  schedule: string;
  gateInstruction: string;
  gatePin: string;
  verified: boolean;
  photoVariant: "bay" | "driveway" | "basement" | "evbay" | "rooftop";
  galleryImages: string[];
  todaySlots: HourlySlot[];
  tomorrowSlots: HourlySlot[];
  reviews: SpotReview[];
}

export interface Vehicle {
  id: string;
  name: string;
  plate: string;
  type: VehicleType;
  spec: string;
}

export type BookingState =
  | "RESERVED"
  | "PARKED"
  | "OVERSTAY"
  | "COMPLETED"
  | "REFUNDED";

export interface Booking {
  id: string;
  spotId: string;
  spotTitle: string;
  spotArea: string;
  driverName: string;
  vehicleName: string;
  vehiclePlate: string;
  bookingDate: "Today" | "Tomorrow";
  startHour: number;
  startTime: string;
  endTime: string;
  durationHours: number;
  elapsedMinutes: number;
  hourlyRate: number;
  baseAmount: number;
  platformFee: number;
  gstAmount: number;
  overstayMinutes: number;
  overstayFee: number;
  totalPaid: number;
  vendorNetPayout: number;
  paymentMethod: string;
  razorpayPaymentId: string;
  gatePin: string;
  state: BookingState;
  checkedInBy?: "Driver QR" | "GPS Geofence (32m)" | "Vendor Gate PIN";
  createdAt: string;
}

export interface VendorKycItem {
  id: string;
  vendorName: string;
  phone: string;
  spotTitle: string;
  area: string;
  panNumber: string;
  aadhaarVerified: boolean;
  bankVerified: boolean;
  hourlyRate: number;
  submittedAt: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
}

export interface DisputeCase {
  id: string;
  bookingId: string;
  raisedBy: "Driver" | "Vendor";
  userName: string;
  reason: string;
  amountInvolved: number;
  aiAssessment: string;
  status: "AUTO_REFUNDED" | "ESCALATED_TO_ADMIN" | "RESOLVED_BY_ADMIN";
  timestamp: string;
}

export interface AiChatMessage {
  id: string;
  sender: "user" | "ai";
  text: string;
  policyTag?: string;
  actionTaken?: string;
  timestamp: string;
}

export interface PaymentMethodItem {
  id: string;
  label: string;
  sublabel: string;
  type: "upi" | "card" | "wallet";
}

export interface AppNotification {
  id: string;
  title: string;
  detail: string;
  time: string;
  read: boolean;
}

export interface VendorPayoutItem {
  id: string;
  amount: number;
  utr: string;
  status: "SETTLED" | "PROCESSING";
  date: string;
}

export interface WalletTransaction {
  id: string;
  type: "TOPUP" | "WITHDRAW" | "PARKING_DEBIT" | "REFUND_CREDIT" | "HOST_PAYOUT";
  title: string;
  subtitle: string;
  amount: number;
  refId: string;
  timestamp: string;
}

export interface BankAccountInfo {
  accountHolder: string;
  phone: string;
  email: string;
  upiId: string;
  bankName: string;
  accountNumberMasked: string;
  ifsc: string;
  dlNumber: string;
  panMasked: string;
  kycVerified: boolean;
}

export type FeatureKey =
  | "timeSlotBooking"
  | "vehicleGarage"
  | "razorpaySplit"
  | "softwareCheckIn"
  | "liveOverstay"
  | "vendorSlotControl"
  | "aiRefund"
  | "adminApproval";
