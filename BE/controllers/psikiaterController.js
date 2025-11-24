import Psikiater from "../models/Psikiater.js";

// GET semua psikiater

// controllers/psikiaterController.js
import { createConnection } from '../config/database.js';

export const getAllPsikiater = async (req, res) => {
  let connection;
  try {
    console.log('🔍 Getting all psikiater from database...');
    
    connection = await createConnection();
    
    // Test query sederhana dulu
    const [rows] = await connection.execute('SELECT 1 as test');
    console.log('✅ Database connection test:', rows);
    
    // Query psikiater
    const [psikiater] = await connection.execute(`
      SELECT id, nama, spesialisasi, pengalaman, email, telepon, alamat, biaya, rating, foto 
      FROM psikiater 
      ORDER BY nama
    `);
    
    console.log(`✅ Found ${psikiater.length} psikiater in database`);
    
    res.json(psikiater);
    
  } catch (error) {
    console.error('❌ Database error in getAllPsikiater:', error);
    res.status(500).json({ 
      message: 'Database error: ' + error.message 
    });
  } finally {
    if (connection) {
      await connection.end();
    }
  }
};

// GET psikiater by ID
export const getPsikiaterById = async (req, res) => {
  try {
    const psikiater = await Psikiater.getById(req.params.id);
    if (!psikiater) {
      return res.status(404).json({ message: "Psikiater tidak ditemukan" });
    }
    res.json(psikiater);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// CREATE psikiater baru
export const createPsikiater = async (req, res) => {
  try {
    const newPsikiater = await Psikiater.create(req.body);
    res.status(201).json(newPsikiater);
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      res.status(400).json({ message: "Email sudah terdaftar" });
    } else {
      res.status(400).json({ message: error.message });
    }
  }
};

// UPDATE psikiater
export const updatePsikiater = async (req, res) => {
  try {
    const updatedPsikiater = await Psikiater.update(req.params.id, req.body);
    if (!updatedPsikiater) {
      return res.status(404).json({ message: "Psikiater tidak ditemukan" });
    }
    res.json(updatedPsikiater);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// DELETE psikiater
export const deletePsikiater = async (req, res) => {
  try {
    const deleted = await Psikiater.delete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: "Psikiater tidak ditemukan" });
    }
    res.json({ message: "Psikiater berhasil dihapus" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
