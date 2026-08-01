import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { hotels } from "@/db/schema";
import { ilike, eq, or, and } from "drizzle-orm";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const city = searchParams.get("city");
    const state = searchParams.get("state");
    const q = searchParams.get("q");
    const featured = searchParams.get("featured");
    const slug = searchParams.get("slug");

    if (slug) {
      const result = await db.select().from(hotels).where(eq(hotels.slug, slug));
      return NextResponse.json(result[0] || null);
    }

    const conditions = [];
    if (city) conditions.push(ilike(hotels.city, `%${city}%`));
    if (state) conditions.push(ilike(hotels.state, `%${state}%`));
    if (featured === "true") conditions.push(eq(hotels.featured, true));
    if (q) conditions.push(or(ilike(hotels.name, `%${q}%`), ilike(hotels.city, `%${q}%`), ilike(hotels.state, `%${q}%`)));

    const results = conditions.length > 0
      ? await db.select().from(hotels).where(and(...conditions))
      : await db.select().from(hotels);

    return NextResponse.json(results);
  } catch (error) {
    console.error("Hotels API error:", error);
    return NextResponse.json({ error: "Failed to fetch hotels" }, { status: 500 });
  }
}
