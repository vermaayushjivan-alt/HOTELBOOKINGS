// lib/db/types.ts
// New types for Task 1 — NO public commission info
// 20% split ONLY in private Payout table (secret)

export interface Hotel {
  id: string;
  owner_id: string;
  name: string;
  slug?: string;
  location: string;
  description?: string;
  images: string[]; // JSONB array
  rating: number;
  amenities: string[];
  is_active: boolean;
  created_at: string;
}

export interface Room {
  id: string;
  hotel_id: string;
  name: string;
  room_type: string;
  price_per_night: number;
  max_guests: number;
  description?: string;
  images: string[];
  is_available: boolean;
  created_at: string;
}

export interface Booking {
  id: string;
  user_id?: string;
  room_id: string;
  hotel_id: string;
  check_in: string; // YYYY-MM-DD
  check_out: string;
  guests: number;
  total_amount: number; // CUSTOMER SEES FULL PRICE ONLY — NO "20%" OR "SPLIT"
  status: 'confirmed' | 'cancelled' | 'completed';
  payment_status: 'pending' | 'paid' | 'failed' | 'refunded';
  created_at: string;
  // SECRET: No commission fields here ever.
}

export interface Payout {
  id: string;
  booking_id: string;
  owner_amount: number;     // 80% — private
  platform_amount: number;  // 20% — ABSOLUTELY SECRET, NEVER PUBLIC
  split_percentage: number; // 20
  status: 'pending' | 'processed' | 'completed' | 'failed';
  processed_at?: string;
  created_at: string;
}
