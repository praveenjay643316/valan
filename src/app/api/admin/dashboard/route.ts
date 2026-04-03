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

// Get dashboard data (admin only)
export async function GET(request: NextRequest) {
  try {
    const session = await verifyAdminSession(request);
    if (!session) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Get all bookings
    const bookings = db.prepare(`
      SELECT * FROM bookings 
      ORDER BY created_at DESC
    `).all();

    // Get all contact messages
    const contactMessages = db.prepare(`
      SELECT * FROM contact_messages 
      ORDER BY created_at DESC
    `).all();

    // Get all corporate inquiries
    const corporateInquiries = db.prepare(`
      SELECT * FROM corporate_inquiries 
      ORDER BY created_at DESC
    `).all();

    // Get statistics
    const stats = {
      totalBookings: db.prepare('SELECT COUNT(*) as count FROM bookings').get() as { count: number },
      pendingBookings: db.prepare('SELECT COUNT(*) as count FROM bookings WHERE status = ?').get('pending') as { count: number },
      confirmedBookings: db.prepare('SELECT COUNT(*) as count FROM bookings WHERE status = ?').get('confirmed') as { count: number },
      totalContacts: db.prepare('SELECT COUNT(*) as count FROM contact_messages').get() as { count: number },
      totalCorporateInquiries: db.prepare('SELECT COUNT(*) as count FROM corporate_inquiries').get() as { count: number },
      totalPackages: db.prepare('SELECT COUNT(*) as count FROM packages').get() as { count: number },
      activePackages: db.prepare('SELECT COUNT(*) as count FROM packages WHERE is_active = 1').get() as { count: number }
    };

    return NextResponse.json({
      bookings,
      contactMessages,
      corporateInquiries,
      stats: {
        totalBookings: stats.totalBookings.count,
        pendingBookings: stats.pendingBookings.count,
        confirmedBookings: stats.confirmedBookings.count,
        totalContacts: stats.totalContacts.count,
        totalCorporateInquiries: stats.totalCorporateInquiries.count,
        totalPackages: stats.totalPackages.count,
        activePackages: stats.activePackages.count
      }
    });

  } catch (error) {
    console.error('Dashboard data error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// Update booking status (admin only)
export async function PUT(request: NextRequest) {
  try {
    const session = await verifyAdminSession(request);
    if (!session) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const { bookingId, status } = await request.json();

    if (!bookingId || !status) {
      return NextResponse.json(
        { error: 'Booking ID and status are required' },
        { status: 400 }
      );
    }

    // Validate status
    const validStatuses = ['pending', 'confirmed', 'completed', 'cancelled'];
    if (!validStatuses.includes(status)) {
      return NextResponse.json(
        { error: 'Invalid status' },
        { status: 400 }
      );
    }

    db.prepare('UPDATE bookings SET status = ? WHERE id = ?').run(status, bookingId);

    return NextResponse.json({
      message: 'Booking status updated successfully'
    });

  } catch (error) {
    console.error('Update booking status error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}