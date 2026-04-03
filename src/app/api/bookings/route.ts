import { NextRequest, NextResponse } from 'next/server';
import { db } from '../../../../lib/db';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      tripType,
      pickupLocation,
      dropLocation,
      pickupDate,
      pickupTime,
      vehicleType,
      passengers,
      customerName,
      customerEmail,
      customerPhone,
      specialRequests
    } = body;

    // Validate required fields
    if (!tripType || !pickupLocation || !dropLocation || !pickupDate || !pickupTime || !vehicleType || !passengers || !customerName || !customerEmail || !customerPhone) {
      return NextResponse.json(
        { error: 'All required fields must be filled' },
        { status: 400 }
      );
    }

    // Insert booking into database using existing schema
    const stmt = db.prepare(
      `INSERT INTO bookings (name, email, phone, pickup, dropoff, date, time, vehicle_type, journey_type)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
    );
    
    const result = stmt.run(
      customerName, 
      customerEmail, 
      customerPhone, 
      pickupLocation, 
      dropLocation, 
      pickupDate, 
      pickupTime, 
      vehicleType, 
      tripType === 'oneway' ? 'one-way' : tripType === 'roundtrip' ? 'round-trip' : 'multi-city'
    );

    return NextResponse.json({
      message: 'Booking submitted successfully',
      bookingId: result.lastInsertRowid
    });
  } catch (error) {
    console.error('Booking submission error:', error);
    return NextResponse.json(
      { error: 'Failed to submit booking' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const stmt = db.prepare('SELECT * FROM bookings ORDER BY created_at DESC');
    const rows = stmt.all();
    return NextResponse.json(rows);
  } catch (error) {
    console.error('Error fetching bookings:', error);
    return NextResponse.json(
      { error: 'Failed to fetch bookings' },
      { status: 500 }
    );
  }
}