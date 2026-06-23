# booking

Slot-based booking system with calendar picker, server-enforced availability, conflict detection, and cancellation — pure Prisma + Server Actions, no external scheduling service.

## Install

```bash
npx feature101@latest add booking
```

## What you get

- `<BookingWidget />` — calendar + time slot grid. Shows available/taken slots for any resource on any date. Server validates every booking against your configured hours and duration — not just the UI.
- `<BookingList />` — the current user's upcoming and past bookings with one-click cancel and optimistic removal.
- 4 server actions: `createBooking`, `cancelBooking`, `getUserBookings`, `getResourceBookings`
- Zustand store with slot cache, optimistic cancel, and rollback
- Prisma `Booking` model with conflict-check indexes

## Setup

```bash
# 1. Run migrations
npx prisma migrate dev

# 2. Replace the auth stub
# lib/get-current-user.ts → return your real session userId
```

## Usage

```tsx
import { BookingWidget, BookingList } from "@/features/booking";

// Drop the widget anywhere — a service page, a profile, a modal
<BookingWidget
  resourceId="room_xyz"
  resourceName="Conference Room A"
  availableFrom="09:00"       // UTC — server enforces this
  availableTo="17:00"         // UTC — server enforces this
  slotDurationMinutes={60}
  onBookingConfirmed={(booking) => console.log("booked", booking.id)}
/>

// Drop the list anywhere — dashboard, account page, sidebar
<BookingList
  onCancelConfirmed={(bookingId) => console.log("cancelled", bookingId)}
/>
```

## Props

### `<BookingWidget />`

| Prop                  | Type                         | Required | Description                                              |
| --------------------- | ---------------------------- | -------- | -------------------------------------------------------- |
| `resourceId`          | `string`                     | ✅       | Opaque ID — a userId, roomId, serviceId, anything        |
| `resourceName`        | `string`                     | ✅       | Display name shown in the card header                    |
| `availableFrom`       | `string`                     | ✅       | Start of bookable window, `"HH:mm"` UTC (e.g. `"09:00"`) |
| `availableTo`         | `string`                     | ✅       | End of bookable window, `"HH:mm"` UTC (e.g. `"17:00"`)   |
| `slotDurationMinutes` | `number`                     | ✅       | Slot length in minutes — `30`, `60`, etc.                |
| `onBookingConfirmed`  | `(booking: Booking) => void` | —        | Fires on server confirm only, never optimistic           |
| `className`           | `string`                     | —        | Custom CSS classes                                       |

### `<BookingList />`

| Prop                | Type                          | Required | Description                                    |
| ------------------- | ----------------------------- | -------- | ---------------------------------------------- |
| `onCancelConfirmed` | `(bookingId: string) => void` | —        | Fires on server confirm only, never optimistic |
| `className`         | `string`                      | —        | Custom CSS classes                             |

## Security

Every server action calls `getCurrentUserId()` first — unauthenticated requests are dead-stopped before touching the DB. `createBooking` validates server-side that the slot falls within `availableFrom`/`availableTo` and matches `slotDurationMinutes` exactly. A malicious curl with an out-of-hours time is rejected — the UI is not the only gate.

## Notes

- `availableFrom` / `availableTo` are interpreted as UTC. If your users are in a specific timezone, adjust `generateSlots` in `BookingWidget.tsx` and the UTC boundary logic in `booking.actions.ts` — you own the code.
- `resourceId` is opaque — the primitive doesn't model what a resource is. Pass any stable ID from your app.
- Slot cache is keyed by `resourceId:date`. Switching dates re-fetches only uncached dates. Booking a slot marks it taken locally without re-fetching.
