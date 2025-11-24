import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';

dotenv.config();

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'psikiaterdb', // Sesuai dengan database yang ada
  port: process.env.DB_PORT || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

const pool = mysql.createPool(dbConfig);

// Export pool for general use
const createConnection = async () => {
  try {
    const connection = await pool.getConnection();
    console.log('✅ Database connection established');
    return connection;
  } catch (error) {
    console.error('❌ Failed to get database connection:', error.message);
    throw error;
  }
};

// Initialize database tables dengan pengecekan yang lebih baik
const initializeDatabase = async () => {
  let connection;
  try {
    connection = await createConnection();
    
    console.log('🔄 Checking database structure...');

    // Cek struktur tabel users
    const [userTables] = await connection.execute(`
      SELECT COLUMN_NAME, DATA_TYPE 
      FROM INFORMATION_SCHEMA.COLUMNS 
      WHERE TABLE_SCHEMA = ? AND TABLE_NAME = 'users'
    `, [dbConfig.database]);

    console.log('Current users table columns:', userTables);

    // Jika kolom 'nama' tidak ada tapi 'name' ada, kita perlu migrasi
    const hasNamaColumn = userTables.some(col => col.COLUMN_NAME === 'nama');
    const hasNameColumn = userTables.some(col => col.COLUMN_NAME === 'name');

    if (hasNameColumn && !hasNamaColumn) {
      console.log('🔄 Migrating from "name" to "nama" column...');
      await connection.execute('ALTER TABLE users CHANGE name nama VARCHAR(255) NOT NULL');
      console.log('✅ Column name changed to nama');
    }

    // Create users table if not exists dengan struktur yang benar
    const createUsersTable = `
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        nama VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        role ENUM('admin', 'user') DEFAULT 'user',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `;
    
    await connection.execute(createUsersTable);
    console.log('✅ Users table ready');

    // Hapus user admin duplikat
    try {
      const [duplicateAdmins] = await connection.execute(
        "SELECT id, email FROM users WHERE email LIKE '%admin%'"
      );
      
      if (duplicateAdmins.length > 1) {
        console.log('🔄 Removing duplicate admin users...');
        // Simpan satu admin dengan email mindcare.com
        const keepId = duplicateAdmins.find(admin => admin.email === 'admin@mindcare.com')?.id;
        
        if (keepId) {
          await connection.execute(
            'DELETE FROM users WHERE email LIKE "%admin%" AND id != ?',
            [keepId]
          );
          console.log('✅ Duplicate admin users removed');
        }
      }
    } catch (error) {
      console.log('No duplicate admin users found');
    }

    // Create default admin user if not exists
    try {
      const [adminUsers] = await connection.execute(
        "SELECT id FROM users WHERE email = 'admin@mindcare.com'"
      );
      
      if (adminUsers.length === 0) {
        const hashedPassword = await bcrypt.hash('admin123', 12);
        
        await connection.execute(
          'INSERT INTO users (nama, email, password, role) VALUES (?, ?, ?, ?)',
          ['Administrator', 'admin@mindcare.com', hashedPassword, 'admin']
        );
        console.log('✅ Default admin user created: admin@mindcare.com / admin123');
      } else {
        console.log('✅ Admin user already exists');
      }
    } catch (error) {
      console.error('Error creating admin user:', error.message);
    }

    // Buat tabel lainnya...
    const createPsikiaterTable = `
      CREATE TABLE IF NOT EXISTS psikiater (
        id INT AUTO_INCREMENT PRIMARY KEY,
        nama VARCHAR(255) NOT NULL,
        spesialisasi VARCHAR(255) NOT NULL,
        pengalaman INT NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        telepon VARCHAR(20) NOT NULL,
        alamat TEXT NOT NULL,
        jadwal JSON,
        biaya DECIMAL(10,2) NOT NULL,
        rating DECIMAL(3,2) DEFAULT 0,
        foto VARCHAR(500) NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `;
    
    await connection.execute(createPsikiaterTable);
    console.log('✅ Psikiater table ready');

    console.log('🎉 Database initialization completed successfully!');
    
  } catch (error) {
    console.error('❌ Database initialization error:', error.message);
    throw error;
  } finally {
    if (connection) {
      connection.release();
    }
  }
};

// Test database connection
const testConnection = async () => {
  try {
    const connection = await createConnection();
    
    // Test query untuk melihat data users
    const [users] = await connection.execute('SELECT id, nama, email, role FROM users');
    console.log('📊 Current users in database:', users);
    
    console.log('✅ Database connection test successful');
    connection.release();
    return true;
  } catch (error) {
    console.error('❌ Database connection test failed:', error.message);
    return false;
  }
};

export { createConnection, initializeDatabase, testConnection, pool };