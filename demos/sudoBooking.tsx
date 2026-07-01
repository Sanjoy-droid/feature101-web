"use client";

import { useState } from "react";
import { format, addMinutes, isSameDay } from "date-fns";
import { Ban, CalendarDays, CalendarX2, History, Loader2 } from "lucide-react";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// ─── Config ─────────────────────────────────────────────────────────────────

const RESOURCE_NAME = "Demo Resource";
const AVAILABLE_FROM = "09:00";
const AVAILABLE_TO = "17:00";
const SLOT_DURATION_MINUTES = 60;

function formatHourLabel(time: string): string {
  const [hour, minute] = time.split(":").map(Number);
  const period = hour >= 12 ? "PM" : "AM";
  const displayHour = hour % 12 === 0 ? 12 : hour % 12;
  return `${displayHour}:${String(minute).padStart(2, "0")} ${period}`;
}

// Formats a raw minute count → "30-min slots" / "1 hr slots" / "1 hr 30 min slots".
function formatDurationLabel(minutes: number): string {
  if (minutes < 60) return `${minutes}-min slots`;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  const hourLabel = `${hours} hr${hours > 1 ? "s" : ""}`;
  return rest === 0 ? `${hourLabel} slots` : `${hourLabel} ${rest} min slots`;
}

// ─── Data model — single source of truth ─────────────────────────────────────
// One flat list of bookings for the resource. `mine` marks which ones belong
// to the current user. No more syncing two arrays by id.

interface Booking {
  id: string;
  startTime: Date;
  endTime: Date;
  mine: boolean;
}

interface TimeSlot {
  startTime: Date;
  endTime: Date;
  taken: boolean;
}

function generateSlots(date: Date, bookingsOnDate: Booking[]): TimeSlot[] {
  const [fromHour, fromMin] = AVAILABLE_FROM.split(":").map(Number);
  const [toHour, toMin] = AVAILABLE_TO.split(":").map(Number);

  const slotStart = new Date(date);
  slotStart.setHours(fromHour, fromMin, 0, 0);
  const slotEnd = new Date(date);
  slotEnd.setHours(toHour, toMin, 0, 0);

  const slots: TimeSlot[] = [];
  let cursor = new Date(slotStart);

  while (cursor < slotEnd) {
    const end = addMinutes(cursor, SLOT_DURATION_MINUTES);
    if (end > slotEnd) break;

    const taken = bookingsOnDate.some(
      (b) => b.startTime < end && b.endTime > cursor,
    );

    slots.push({ startTime: new Date(cursor), endTime: new Date(end), taken });
    cursor = end;
  }

  return slots;
}

// ─── Seed data ────────────────────────────────────────────────────────────────
// Clearly labeled: one taken-by-someone-else slot today, one taken-by-me slot
// today, one upcoming booking of mine, one past booking of mine.

const today = new Date();
today.setHours(0, 0, 0, 0);

function atHour(base: Date, hour: number): Date {
  const d = new Date(base);
  d.setHours(hour, 0, 0, 0);
  return d;
}

const yesterday = new Date(today);
yesterday.setDate(yesterday.getDate() - 1);

const nextWeek = new Date(today);
nextWeek.setDate(nextWeek.getDate() + 5);

const initialBookings: Booking[] = [
  // today, 11am–12pm, mine — blocks the slot AND shows in "My Bookings"
  {
    id: "seed-mine-today",
    startTime: atHour(today, 11),
    endTime: atHour(today, 12),
    mine: true,
  },
  // today, 2pm–3pm, someone else's — blocks the slot only
  {
    id: "seed-other-today",
    startTime: atHour(today, 14),
    endTime: atHour(today, 15),
    mine: false,
  },
  // next week, 10am–11am, mine — upcoming
  {
    id: "seed-mine-upcoming",
    startTime: atHour(nextWeek, 10),
    endTime: atHour(nextWeek, 11),
    mine: true,
  },
  // yesterday, 3pm–4pm, mine — past
  {
    id: "seed-mine-past",
    startTime: atHour(yesterday, 15),
    endTime: atHour(yesterday, 16),
    mine: true,
  },
];

// ─── Widget half ────────────────────────────────────────────────────────────

function SudoBookingWidget({
  bookings,
  onBook,
  bookingSlotKey,
}: {
  bookings: Booking[];
  onBook: (slot: TimeSlot) => void;
  bookingSlotKey: string | null;
}) {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(today);

  const slots = selectedDate
    ? generateSlots(
        selectedDate,
        bookings.filter((b) => isSameDay(b.startTime, selectedDate)),
      )
    : [];

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle>Book {RESOURCE_NAME}</CardTitle>
        <p className="text-sm text-muted-foreground">
          Available {formatHourLabel(AVAILABLE_FROM)}–
          {formatHourLabel(AVAILABLE_TO)}
          {" · "}
          {formatDurationLabel(SLOT_DURATION_MINUTES)}
        </p>
      </CardHeader>
      <CardContent className="flex flex-col gap-6 sm:flex-row">
        <Calendar
          mode="single"
          selected={selectedDate}
          onSelect={(date) => date && setSelectedDate(date)}
          disabled={{ before: today }}
          className="rounded-md border shrink-0"
        />

        <div className="flex-1 min-w-0">
          {!selectedDate && (
            <div className="flex h-full min-h-[200px] flex-col items-center justify-center gap-2 text-center">
              <CalendarDays className="h-8 w-8 text-muted-foreground/50" />
              <p className="text-sm text-muted-foreground">
                Select a date to see available slots.
              </p>
            </div>
          )}

          {selectedDate && slots.length === 0 && (
            <div className="flex h-full min-h-[200px] flex-col items-center justify-center gap-2 text-center">
              <CalendarX2 className="h-8 w-8 text-muted-foreground/50" />
              <p className="text-sm text-muted-foreground">
                No slots available on this date.
              </p>
            </div>
          )}

          {selectedDate && slots.length > 0 && (
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {slots.map((slot) => {
                const key = slot.startTime.toISOString();
                const isBookingThis = bookingSlotKey === key;
                const isLoading = bookingSlotKey !== null;

                return (
                  <Button
                    key={key}
                    variant={slot.taken ? "secondary" : "outline"}
                    disabled={slot.taken || isLoading}
                    onClick={() => onBook(slot)}
                    className="w-full text-sm disabled:pointer-events-auto disabled:cursor-not-allowed disabled:hover:bg-secondary"
                  >
                    <span className="flex items-center justify-center gap-1.5">
                      {isBookingThis && (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      )}
                      {slot.taken && !isBookingThis && (
                        <Ban className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                      )}
                      {isBookingThis
                        ? "Booking..."
                        : format(slot.startTime, "h:mm a")}
                    </span>
                  </Button>
                );
              })}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

// ─── List half ──────────────────────────────────────────────────────────────

function SudoBookingRow({
  booking,
  onCancel,
  isCancelling,
}: {
  booking: Booking;
  onCancel: (id: string) => void;
  isCancelling: boolean;
}) {
  return (
    <div className="flex items-center justify-between rounded-md border p-3">
      <div className="flex flex-col gap-0.5">
        <span className="text-sm font-medium">
          {format(booking.startTime, "MMM d, yyyy")}
        </span>
        <span className="text-xs text-muted-foreground">
          {format(booking.startTime, "h:mm a")}
          {" – "}
          {format(booking.endTime, "h:mm a")}
        </span>
      </div>
      <Button
        variant="ghost"
        size="sm"
        disabled={isCancelling}
        onClick={() => onCancel(booking.id)}
        className="text-destructive hover:text-destructive hover:bg-destructive/10"
      >
        {isCancelling ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin" />
        ) : (
          "Cancel"
        )}
      </Button>
    </div>
  );
}

function SudoPastRow({ booking }: { booking: Booking }) {
  return (
    <div className="flex items-center justify-between rounded-md border p-3 opacity-60">
      <div className="flex flex-col gap-0.5">
        <span className="text-sm font-medium">
          {format(booking.startTime, "MMM d, yyyy")}
        </span>
        <span className="text-xs text-muted-foreground">
          {format(booking.startTime, "h:mm a")}
          {" – "}
          {format(booking.endTime, "h:mm a")}
        </span>
      </div>
      <Badge variant="outline" className="text-xs">
        Past
      </Badge>
    </div>
  );
}

function SudoBookingList({
  myBookings,
  onCancel,
  cancellingId,
}: {
  myBookings: Booking[];
  onCancel: (id: string) => void;
  cancellingId: string | null;
}) {
  const now = new Date();
  const upcoming = myBookings.filter((b) => b.startTime > now);
  const past = myBookings.filter((b) => b.startTime <= now);

  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle>My Bookings</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="upcoming">
          <TabsList className="mb-4 w-full">
            <TabsTrigger value="upcoming" className="flex-1 gap-1.5">
              Upcoming
              {upcoming.length > 0 && (
                <Badge variant="secondary" className="text-xs">
                  {upcoming.length}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="past" className="flex-1 gap-1.5">
              Past
              {past.length > 0 && (
                <Badge variant="secondary" className="text-xs">
                  {past.length}
                </Badge>
              )}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="upcoming">
            {upcoming.length === 0 ? (
              <div className="flex flex-col items-center justify-center gap-2 py-8 text-center">
                <CalendarX2 className="h-8 w-8 text-muted-foreground/50" />
                <p className="text-sm text-muted-foreground">
                  No upcoming bookings.
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                {upcoming.map((b) => (
                  <SudoBookingRow
                    key={b.id}
                    booking={b}
                    onCancel={onCancel}
                    isCancelling={cancellingId === b.id}
                  />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="past">
            {past.length === 0 ? (
              <div className="flex flex-col items-center justify-center gap-2 py-8 text-center">
                <History className="h-8 w-8 text-muted-foreground/50" />
                <p className="text-sm text-muted-foreground">
                  No past bookings.
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                {past.map((b) => (
                  <SudoPastRow key={b.id} booking={b} />
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}

// ─── Root ─────────────────────────────────────────────────────────────────────

export default function SudoBooking() {
  const [bookings, setBookings] = useState<Booking[]>(initialBookings);
  const [bookingSlotKey, setBookingSlotKey] = useState<string | null>(null);
  const [cancellingId, setCancellingId] = useState<string | null>(null);

  const myBookings = bookings.filter((b) => b.mine);

  function handleBook(slot: TimeSlot) {
    const key = slot.startTime.toISOString();
    setBookingSlotKey(key);

    setTimeout(() => {
      const booking: Booking = {
        id: `mock-${Date.now()}`,
        startTime: slot.startTime,
        endTime: slot.endTime,
        mine: true,
      };
      setBookings((prev) => [...prev, booking]);
      setBookingSlotKey(null);
      toast.success(
        `Booked ${format(slot.startTime, "MMM d, h:mm a")} (preview-only)`,
        { position: "top-center" },
      );
    }, 500);
  }

  function handleCancel(id: string) {
    setCancellingId(id);

    setTimeout(() => {
      setBookings((prev) => prev.filter((b) => b.id !== id));
      setCancellingId(null);
      toast.success("Booking cancelled (preview-only)", {
        position: "top-center",
      });
    }, 500);
  }

  return (
    <main className="min-h-screen bg-background px-4 py-20">
      <div className="mx-auto max-w-5xl space-y-8">
        <div className="space-y-1.5">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Book a Resource
          </h1>
          <p className="text-muted-foreground">
            Pick a time, manage what you&apos;ve booked.
          </p>
        </div>

        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-10">
          <div className="lg:flex-1">
            <SudoBookingWidget
              bookings={bookings}
              onBook={handleBook}
              bookingSlotKey={bookingSlotKey}
            />
          </div>
          <div className="lg:w-[380px] lg:shrink-0">
            <SudoBookingList
              myBookings={myBookings}
              onCancel={handleCancel}
              cancellingId={cancellingId}
            />
          </div>
        </div>
      </div>
    </main>
  );
}
