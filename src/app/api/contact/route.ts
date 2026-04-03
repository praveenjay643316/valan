import { NextRequest, NextResponse } from 'next/server';
import { db } from '../../../../lib/db';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, subject, message, serviceType } = body;

    // Validate required fields
    if (!name || !email || !phone || !subject || !message) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    // Insert contact message into database
    const stmt = db.prepare(
      `INSERT INTO contact_messages (name, email, phone, subject, message, service_type)
       VALUES (?, ?, ?, ?, ?, ?)`
    );
    
    const result = stmt.run(name, email, phone, subject, message, serviceType || null);

    return NextResponse.json({
      message: 'Contact message submitted successfully',
      messageId: result.lastInsertRowid
    });
  } catch (error) {
    console.error('Contact submission error:', error);
    return NextResponse.json(
      { error: 'Failed to submit contact message' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const stmt = db.prepare('SELECT * FROM contact_messages ORDER BY created_at DESC');
    const rows = stmt.all();
    return NextResponse.json(rows);
  } catch (error) {
    console.error('Error fetching contact messages:', error);
    return NextResponse.json(
      { error: 'Failed to fetch contact messages' },
      { status: 500 }
    );
  }
}