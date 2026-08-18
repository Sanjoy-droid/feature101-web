import { FeatureConfig } from "../types";

export const booking: FeatureConfig = {
  slug: "booking",
  name: "Booking",
  isNew: false,
  description:
    "Drop-in slot booking system with calendar picker, server-enforced availability, conflict detection, and cancellation — pure Prisma and Server Actions, no external scheduling service.",
  descriptionLinks: {},
  category: "booking",
  dependencies: [
    "@prisma/client",
    "@prisma/adapter-pg",
    "pg",
    "dotenv",
    "zustand",
    "zod",
    "date-fns",
    "@date-fns/tz",
  ],
  devDependencies: ["prisma", "@types/pg"],
  shadcnComponents: ["calendar", "button", "badge", "card", "skeleton", "tabs"],
  envVars: [
    {
      key: "DATABASE_URL",
      description: "PostgreSQL connection string.",
      example: "postgresql://user:pass@localhost:5432/mydb",
      required: true,
    },
  ],
  props: [
    {
      name: "resourceId",
      type: "string",
      required: true,
      description:
        "Opaque ID for the thing being booked — a userId, roomId, serviceId, or any stable string from your app.",
    },
    {
      name: "resourceName",
      type: "string",
      required: true,
      description: "Display name shown in the booking card header.",
    },
    {
      name: "availableFrom",
      type: "string",
      required: true,
      description:
        'Start of bookable window in "HH:mm" UTC format (e.g. "09:00"). Enforced server-side — not just a UI hint.',
    },
    {
      name: "availableTo",
      type: "string",
      required: true,
      description:
        'End of bookable window in "HH:mm" UTC format (e.g. "17:00"). Enforced server-side — not just a UI hint.',
    },
    {
      name: "slotDurationMinutes",
      type: "number",
      required: true,
      description:
        "Slot length in minutes (e.g. 30, 60). Server validates that booked slots match this duration exactly.",
    },
    {
      name: "onBookingConfirmed",
      type: "(booking: Booking) => void",
      required: false,
      description:
        "Callback fired with real server result on confirm only. Never fires optimistically.",
    },
    {
      name: "className",
      type: "string",
      required: false,
      description: "Custom CSS classes for the card wrapper (BookingWidget).",
    },
  ],
  previewImage: {
    light: "/previews/booking-light.png",
    dark: "/previews/booking-dark.png",
  },
  postInstall: [
    "Replace the stub in lib/get-current-user.ts with your real auth provider",
    "Import: import { BookingWidget, BookingList } from '@/features/booking'",
    "Visit /booking to see both components composed on a real page — delete app/booking/page.tsx once you're done evaluating",
    'Usage: <BookingWidget resourceId="room-42" resourceName="Conference Room" availableFrom="09:00" availableTo="17:00" slotDurationMinutes={60} />',
    "Usage: <BookingList onCancelConfirmed={(id) => console.log(id)} />",
  ],
  notes: [
    "availableFrom / availableTo are UTC — adjust generateSlots in BookingWidget.tsx if your app needs local timezone support",
    "resourceId is opaque — the primitive doesn't model what a resource is, pass any ID from your app",
    "BookingList also accepts className and onCancelConfirmed?: (bookingId: string) => void, fired on confirm only",
    "Visit /booking after install to see both components composed on a real page — delete app/booking/page.tsx once you're done evaluating",
  ],
};
