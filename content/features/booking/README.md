# `booking`

Drop-in slot booking system. Calendar picker, server-enforced availability, conflict detection, cancellation. Pure Prisma + Server Actions — no external scheduling service.

```bash
npx feature101@latest add booking
```

## Usage

```tsx
import { BookingWidget, BookingList } from "@/features/booking";

<BookingWidget
  resourceId="room-42"
  resourceName="Conference Room"
  availableFrom="09:00"
  availableTo="17:00"
  slotDurationMinutes={60}
  onBookingConfirmed={(booking) => console.log(booking)}
/>

<BookingList onCancelConfirmed={(bookingId) => console.log(bookingId)} />
```

`resourceId` is opaque — the primitive doesn't model what a resource _is_. Pass a room ID, a service ID, a userId being booked, anything stable from your app.

`availableFrom` / `availableTo` are `"HH:mm"` strings treated as **UTC**, and enforced server-side in `createBooking` — not just a UI hint. If your app needs local-timezone support, adjust `generateSlots` in `BookingWidget.tsx`.

## Props

**`BookingWidget`**

| Prop                  | Type                         | Required | Description                                        |
| --------------------- | ---------------------------- | -------- | -------------------------------------------------- |
| `resourceId`          | `string`                     | ✅       | Opaque ID of the thing being booked                |
| `resourceName`        | `string`                     | ✅       | Display name in the card header                    |
| `availableFrom`       | `string`                     | ✅       | `"HH:mm"` UTC — start of bookable window           |
| `availableTo`         | `string`                     | ✅       | `"HH:mm"` UTC — end of bookable window             |
| `slotDurationMinutes` | `number`                     | ✅       | Slot length; server validates exact match          |
| `onBookingConfirmed`  | `(booking: Booking) => void` | —        | Fires on server confirm only, never optimistically |
| `className`           | `string`                     | —        | Custom classes for the card wrapper                |

**`BookingList`**

| Prop                | Type                          | Required | Description                                        |
| ------------------- | ----------------------------- | -------- | -------------------------------------------------- |
| `onCancelConfirmed` | `(bookingId: string) => void` | —        | Fires on server confirm only, never optimistically |
| `className`         | `string`                      | —        | Custom classes for the card wrapper                |

## What's included

```
features/booking/
├── index.ts
├── booking.actions.ts      # createBooking, cancelBooking, getUserBookings, getResourceBookings
├── booking.hooks.tsx        # useBooking — mount fetch, optimistic book/cancel
├── booking.store.ts         # userBookings + resourceSlots cache, keyed by resourceId:date
├── booking.types.ts
└── components/
    ├── BookingWidget.tsx    # calendar + slot picker + book action
    └── BookingList.tsx      # upcoming / past tabs, cancel action

app/booking/page.tsx          # demo page composing both components — delete once evaluated
prisma/schema.prisma          # Booking model + BookingStatus enum merged in
```

## Architecture notes

- `resourceSlots` and `userBookings` are separate store slices. Booking or cancelling a slot patches both in the same action, so a `BookingWidget` and `BookingList` mounted on the same page always agree — no callbacks, no prop wiring between them.
- Overlap conflicts are checked server-side in `createBooking` with a Prisma `findFirst` against `status: "CONFIRMED"` bookings for that resource — client-side "taken" state is a UI hint, not the source of truth.
- `userId` on `Booking` is a plain `String`, not a relation — see the tip block above the model in `schema.prisma` for wiring it to your `User` model once you have one.

## Try it

Visit `/booking` after install to see `BookingWidget` and `BookingList` composed together on a real page.
