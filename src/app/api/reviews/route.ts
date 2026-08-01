import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { reviews } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function GET(request: NextRequest) {
  try {
    const hotelId = request.nextUrl.searchParams.get("hotelId");
    if (!hotelId) return NextResponse.json([]);
    const results = await db.select().from(reviews).where(eq(reviews.hotelId, parseInt(hotelId)));
    return NextResponse.json(results);
  } catch {
    return NextResponse.json([]);
  }
}
