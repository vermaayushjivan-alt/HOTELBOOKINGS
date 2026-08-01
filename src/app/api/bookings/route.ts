import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { bookings } from "@/db/schema";

function generateBookingId() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let id = "SB";
  for (let i = 0; i < 8; i++) id += chars[Math.floor(Math.random() * chars.length)];
  return id;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { hotelId, guestName, guestEmail, guestPhone, roomType, rooms, guests, checkIn, checkOut, nights, roomPrice, totalAmount, commissionAmount, specialRequests } = body;

    if (!hotelId || !guestName || !guestEmail || !guestPhone || !roomType || !checkIn || !checkOut || !totalAmount) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const bookingId = generateBookingId();

    const result = await db.insert(bookings).values({
      bookingId,
      hotelId,
      guestName,
      guestEmail,
      guestPhone,
      roomType,
      rooms: rooms || 1,
      guests: guests || 1,
      checkIn,
      checkOut,
      nights: nights || 1,
      roomPrice,
      totalAmount,
      commissionAmount: commissionAmount || Math.round(totalAmount * 0.2),
      specialRequests: specialRequests || null,
      status: "confirmed",
      paymentStatus: "pending",
    }).returning();

    return NextResponse.json({
      success: true,
      message: "Booking confirmed!",
      booking: result[0],
    });
  } catch (error) {
    console.error("Booking error:", error);
    return NextResponse.json({ error: "Booking failed" }, { status: 500 });
  }
}

export async function GET() {
  try {
    const results = await db.select().from(bookings);
    return NextResponse.json(results);
  } catch (error) {
    console.error("Bookings fetch error:", error);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}
