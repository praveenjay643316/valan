import Database from 'better-sqlite3';
import path from 'path';
import bcrypt from 'bcrypt';

// Create database file in the project root
const dbPath = path.join(process.cwd(), 'valan.db');
export const db = new Database(dbPath);

// Database initialization queries
export const initializeDatabase = () => {
  try {
    // Create bookings table
    db.exec(`
      CREATE TABLE IF NOT EXISTS bookings (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        phone TEXT NOT NULL,
        pickup TEXT NOT NULL,
        dropoff TEXT NOT NULL,
        date TEXT NOT NULL,
        time TEXT NOT NULL,
        vehicle_type TEXT NOT NULL,
        journey_type TEXT CHECK(journey_type IN ('one-way', 'round-trip', 'multi-city')) NOT NULL,
        status TEXT CHECK(status IN ('pending', 'confirmed', 'completed', 'cancelled')) DEFAULT 'pending',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Create contact_messages table
    db.exec(`
      CREATE TABLE IF NOT EXISTS contact_messages (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        phone TEXT NOT NULL,
        subject TEXT NOT NULL,
        message TEXT NOT NULL,
        service_type TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Create corporate_inquiries table
    db.exec(`
      CREATE TABLE IF NOT EXISTS corporate_inquiries (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        company_name TEXT NOT NULL,
        contact_person TEXT NOT NULL,
        email TEXT NOT NULL,
        phone TEXT NOT NULL,
        requirement TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Create admin_users table
    db.exec(`
      CREATE TABLE IF NOT EXISTS admin_users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        password_hash TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        role TEXT CHECK(role IN ('admin', 'super_admin')) DEFAULT 'admin',
        is_active BOOLEAN DEFAULT 1,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        last_login DATETIME
      )
    `);

    // Create packages table
    db.exec(`
      CREATE TABLE IF NOT EXISTS packages (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        description TEXT NOT NULL,
        from_location TEXT NOT NULL,
        to_location TEXT NOT NULL,
        distance_km INTEGER NOT NULL,
        duration_hours INTEGER NOT NULL,
        vehicle_type TEXT NOT NULL,
        vehicle_model TEXT NOT NULL,
        vehicle_image TEXT,
        price_per_km REAL NOT NULL,
        base_price REAL NOT NULL,
        total_price REAL NOT NULL,
        inclusions TEXT, -- JSON string of included services
        exclusions TEXT, -- JSON string of excluded services
        highlights TEXT, -- JSON string of package highlights
        is_active BOOLEAN DEFAULT 1,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Create admin sessions table for security
    db.exec(`
      CREATE TABLE IF NOT EXISTS admin_sessions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        admin_id INTEGER NOT NULL,
        session_token TEXT UNIQUE NOT NULL,
        expires_at DATETIME NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (admin_id) REFERENCES admin_users (id) ON DELETE CASCADE
      )
    `);

    // Insert default admin user (password: admin123)
    const defaultAdminExists = db.prepare('SELECT COUNT(*) as count FROM admin_users WHERE username = ?').get('admin') as { count: number };
    if (defaultAdminExists.count === 0) {
      // Using bcrypt hash for 'admin123'
      const passwordHash = bcrypt.hashSync('admin123', 10);

      db.prepare(`
        INSERT INTO admin_users (username, password_hash, email, role)
        VALUES (?, ?, ?, ?)
      `).run('admin', passwordHash, 'admin@valantravels.in', 'super_admin');
      
      console.log('Default admin user created: username=admin, password=admin123');
    }

    console.log('Database tables initialized successfully');
    return true;
  } catch (error) {
    console.error('Error initializing database:', error);
    throw error;
  }
};

// Initialize database on module load
initializeDatabase();