import { NextRequest, NextResponse } from 'next/server';
import { db } from '../../../../../lib/db';

// Middleware to verify admin session
async function verifyAdminSession(request: NextRequest) {
  const sessionToken = request.cookies.get('admin_session')?.value;

  if (!sessionToken) {
    return null;
  }

  const session = db.prepare(`
    SELECT s.*, a.id, a.username, a.role
    FROM admin_sessions s
    JOIN admin_users a ON s.admin_id = a.id
    WHERE s.session_token = ? AND s.expires_at > datetime('now') AND a.is_active = 1
  `).get(sessionToken) as any;

  return session;
}

// Get all packages (public + admin)
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const isAdmin = searchParams.get('admin') === 'true';

    let query = 'SELECT * FROM packages';
    let params: any[] = [];

    if (!isAdmin) {
      // Public endpoint - only active packages
      query += ' WHERE is_active = 1';
    }

    query += ' ORDER BY created_at DESC';

    const packages = db.prepare(query).all(...params);

    return NextResponse.json({ packages });

  } catch (error) {
    console.error('Get packages error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// Create new package (admin only)
export async function POST(request: NextRequest) {
  try {
    const session = await verifyAdminSession(request);
    if (!session) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const {
      title,
      description,
      from_location,
      to_location,
      distance_km,
      duration_hours,
      vehicle_type,
      vehicle_model,
      vehicle_image,
      price_per_km,
      base_price,
      inclusions,
      exclusions,
      highlights
    } = await request.json();

    // Validate required fields
    if (!title || !description || !from_location || !to_location || !distance_km || !duration_hours || !vehicle_type || !vehicle_model || !price_per_km || !base_price) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Calculate total price
    const total_price = base_price + (distance_km * price_per_km);

    // Insert package
    const result = db.prepare(`
      INSERT INTO packages (
        title, description, from_location, to_location, distance_km, duration_hours,
        vehicle_type, vehicle_model, vehicle_image, price_per_km, base_price, total_price,
        inclusions, exclusions, highlights
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      title, description, from_location, to_location, distance_km, duration_hours,
      vehicle_type, vehicle_model, vehicle_image, price_per_km, base_price, total_price,
      JSON.stringify(inclusions || []),
      JSON.stringify(exclusions || []),
      JSON.stringify(highlights || [])
    );

    return NextResponse.json({
      message: 'Package created successfully',
      packageId: result.lastInsertRowid
    });

  } catch (error) {
    console.error('Create package error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// Update package (admin only)
export async function PUT(request: NextRequest) {
  try {
    const session = await verifyAdminSession(request);
    if (!session) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const {
      id,
      title,
      description,
      from_location,
      to_location,
      distance_km,
      duration_hours,
      vehicle_type,
      vehicle_model,
      vehicle_image,
      price_per_km,
      base_price,
      inclusions,
      exclusions,
      highlights,
      is_active
    } = await request.json();

    if (!id) {
      return NextResponse.json(
        { error: 'Package ID is required' },
        { status: 400 }
      );
    }

    // Calculate total price if pricing fields are provided
    let total_price;
    if (base_price !== undefined && price_per_km !== undefined && distance_km !== undefined) {
      total_price = base_price + (distance_km * price_per_km);
    }

    // Build dynamic update query
    const updateFields = [];
    const updateValues = [];

    if (title !== undefined) { updateFields.push('title = ?'); updateValues.push(title); }
    if (description !== undefined) { updateFields.push('description = ?'); updateValues.push(description); }
    if (from_location !== undefined) { updateFields.push('from_location = ?'); updateValues.push(from_location); }
    if (to_location !== undefined) { updateFields.push('to_location = ?'); updateValues.push(to_location); }
    if (distance_km !== undefined) { updateFields.push('distance_km = ?'); updateValues.push(distance_km); }
    if (duration_hours !== undefined) { updateFields.push('duration_hours = ?'); updateValues.push(duration_hours); }
    if (vehicle_type !== undefined) { updateFields.push('vehicle_type = ?'); updateValues.push(vehicle_type); }
    if (vehicle_model !== undefined) { updateFields.push('vehicle_model = ?'); updateValues.push(vehicle_model); }
    if (vehicle_image !== undefined) { updateFields.push('vehicle_image = ?'); updateValues.push(vehicle_image); }
    if (price_per_km !== undefined) { updateFields.push('price_per_km = ?'); updateValues.push(price_per_km); }
    if (base_price !== undefined) { updateFields.push('base_price = ?'); updateValues.push(base_price); }
    if (total_price !== undefined) { updateFields.push('total_price = ?'); updateValues.push(total_price); }
    if (inclusions !== undefined) { updateFields.push('inclusions = ?'); updateValues.push(JSON.stringify(inclusions)); }
    if (exclusions !== undefined) { updateFields.push('exclusions = ?'); updateValues.push(JSON.stringify(exclusions)); }
    if (highlights !== undefined) { updateFields.push('highlights = ?'); updateValues.push(JSON.stringify(highlights)); }
    if (is_active !== undefined) { updateFields.push('is_active = ?'); updateValues.push(is_active ? 1 : 0); }

    updateFields.push('updated_at = CURRENT_TIMESTAMP');
    updateValues.push(id);

    if (updateFields.length === 1) { // Only timestamp update
      return NextResponse.json(
        { error: 'No fields to update' },
        { status: 400 }
      );
    }

    const query = `UPDATE packages SET ${updateFields.join(', ')} WHERE id = ?`;
    db.prepare(query).run(...updateValues);

    return NextResponse.json({
      message: 'Package updated successfully'
    });

  } catch (error) {
    console.error('Update package error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// Delete package (admin only)
export async function DELETE(request: NextRequest) {
  try {
    const session = await verifyAdminSession(request);
    if (!session) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { error: 'Package ID is required' },
        { status: 400 }
      );
    }

    db.prepare('DELETE FROM packages WHERE id = ?').run(id);

    return NextResponse.json({
      message: 'Package deleted successfully'
    });

  } catch (error) {
    console.error('Delete package error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}