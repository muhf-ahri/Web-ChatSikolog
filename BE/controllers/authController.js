import { createConnection } from '../config/database.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'psikiater-secret-key-2024';

// REGISTER user baru
export const register = async (req, res) => {
  let connection;
  try {
    const { nama, email, password } = req.body;

    console.log('Register attempt:', { nama, email });

    if (!nama || !email || !password) {
      return res.status(400).json({ 
        success: false,
        message: 'Semua field harus diisi' 
      });
    }

    connection = await createConnection();

    // Check if user already exists
    const [existingUsers] = await connection.execute(
      'SELECT * FROM users WHERE email = ?', 
      [email.toLowerCase().trim()]
    );
    
    if (existingUsers.length > 0) {
      return res.status(400).json({ 
        success: false,
        message: 'Email sudah terdaftar' 
      });
    }

    // Hash password and create user
    const hashedPassword = await bcrypt.hash(password, 12);
    
    const [result] = await connection.execute(
      'INSERT INTO users (nama, email, password, role) VALUES (?, ?, ?, ?)',
      [nama.trim(), email.toLowerCase().trim(), hashedPassword, 'user']
    );

    // Generate JWT token
    const token = jwt.sign(
      { 
        userId: result.insertId, 
        email: email.toLowerCase().trim(), 
        role: 'user' 
      },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      success: true,
      message: 'Registrasi berhasil',
      data: {
        user: {
          id: result.insertId,
          nama: nama.trim(),
          email: email.toLowerCase().trim(),
          role: 'user'
        },
        token
      }
    });

  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Terjadi kesalahan server: ' + error.message 
    });
  } finally {
    if (connection) {
      await connection.end();
    }
  }
};

// LOGIN user
export const login = async (req, res) => {
  let connection;
  try {
    const { email, password } = req.body;

    console.log('Login attempt:', { email });

    if (!email || !password) {
      return res.status(400).json({ 
        success: false,
        message: 'Email dan password harus diisi' 
      });
    }

    connection = await createConnection();

    // Check if user exists
    const [users] = await connection.execute(
      'SELECT * FROM users WHERE email = ?', 
      [email.toLowerCase().trim()]
    );
    
    if (users.length === 0) {
      return res.status(401).json({ 
        success: false,
        message: 'Email atau password salah' 
      });
    }

    const user = users[0];

    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password);
    
    if (!isValidPassword) {
      return res.status(401).json({ 
        success: false,
        message: 'Email atau password salah' 
      });
    }

    // Generate JWT token
    const token = jwt.sign(
      { 
        userId: user.id, 
        email: user.email, 
        role: user.role 
      },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      success: true,
      message: 'Login berhasil',
      data: {
        user: {
          id: user.id,
          nama: user.nama,
          email: user.email,
          role: user.role
        },
        token
      }
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Terjadi kesalahan server: ' + error.message 
    });
  } finally {
    if (connection) {
      await connection.end();
    }
  }
};

// GET current user profile - INI YANG DIEKSPORT
export const getProfile = async (req, res) => {
  let connection;
  try {
    const userId = req.user.userId;
    
    connection = await createConnection();

    const [users] = await connection.execute(
      'SELECT id, nama, email, role, created_at FROM users WHERE id = ?', 
      [userId]
    );
    
    if (users.length === 0) {
      return res.status(404).json({ 
        success: false,
        message: 'User tidak ditemukan' 
      });
    }

    res.json({
      success: true,
      data: users[0]
    });

  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Terjadi kesalahan server' 
    });
  } finally {
    if (connection) {
      await connection.end();
    }
  }
};

// Export semua function yang diperlukan
export default {
  register,
  login,
  getProfile
};