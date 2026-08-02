-- ============================================
-- TASK 1: NEW DATABASE TABLES
-- ============================================

-- 1. Hotels (Public info for listing)
CREATE TABLE IF NOT EXISTS hotels (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  slug TEXT UNIQUE,
  location TEXT NOT NULL,
  description TEXT,
  images JSONB DEFAULT '[]'::jsonb,
  rating NUMERIC(2,1) DEFAULT 5.0,
  amenities TEXT[] DEFAULT '{}',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Rooms (Public info for booking)
CREATE TABLE IF NOT EXISTS rooms (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  hotel_id UUID NOT NULL REFERENCES hotels(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  room_type TEXT NOT NULL,
  price_per_night INTEGER NOT NULL,
  max_guests INTEGER DEFAULT 2,
  description TEXT,
  images JSONB DEFAULT '[]'::jsonb,
  is_available BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Bookings (Public — FULL PRICE ONLY, NO COMMISSION IN THIS TABLE)
CREATE TABLE IF NOT EXISTS bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  room_id UUID NOT NULL REFERENCES rooms(id) ON DELETE CASCADE,
  hotel_id UUID NOT NULL REFERENCES hotels(id) ON DELETE CASCADE,
  check_in DATE NOT NULL,
  check_out DATE NOT NULL,
  guests INTEGER DEFAULT 2,
  total_amount INTEGER NOT NULL, -- CUSTOMER PAYS FULL. NO "20%" OR "SPLIT" HERE.
  status TEXT DEFAULT 'confirmed', -- confirmed, cancelled, completed
  payment_status TEXT DEFAULT 'pending', -- pending, paid, failed, refunded
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Payouts (PRIVATE — Only Admin/Owner see this. Secret 20% split lives here.)
CREATE TABLE IF NOT EXISTS payouts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id UUID NOT NULL REFERENCES bookings(id) ON DELETE CASCADE,
  owner_amount INTEGER NOT NULL,     -- 80% of total_amount (secret calc)
  platform_amount INTEGER NOT NULL,  -- 20% of total_amount (secret, NEVER public)
  split_percentage INTEGER DEFAULT 20,
  status TEXT DEFAULT 'pending',     -- pending, processed, completed, failed
  processed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for speed
CREATE INDEX IF NOT EXISTS idx_bookings_user ON bookings(user_id);
CREATE INDEX IF NOT EXISTS idx_bookings_hotel ON bookings(hotel_id);
CREATE INDEX IF NOT EXISTS idx_rooms_hotel ON rooms(hotel_id);
CREATE INDEX IF NOT EXISTS idx_payouts_booking ON payouts(booking_id);
CREATE INDEX IF NOT EXISTS idx_hotels_owner ON hotels(owner_id);
