// 1. Import library utama
const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

// 2. Inisialisasi app
const app = express();

// 3. Import Middleware & Routes
const authMiddleware = require('./middleware/authmiddleware');
const authRoutes = require('./route/authRoutes');
const userRoutes = require('./route/userRoutes');
const categoryRoutes = require('./route/categoryRoutes');
const productRoutes = require('./route/productRoutes');
const transactionRoutes = require('./route/transactionRoutes');

// 4. Gunakan Middleware Dasar
// Mengizinkan semua origin agar tidak kena blokir CORS saat testing di berbagai IP
app.use(cors({
    origin: '*', 
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
})); 
app.use(express.json());

// Akses folder uploads secara publik
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// ----------------------------------------------------------
// 🔒 GLOBAL AUTH MIDDLEWARE (PENYEMPURNAAN LOGIC)
// ----------------------------------------------------------
app.use((req, res, next) => {
  // Gunakan endsWith agar lebih fleksibel terhadap prefix URL
  const isPublicRoute = 
    req.path.endsWith('/login') || 
    req.path.endsWith('/register') || 
    req.path.endsWith('/refresh-token') || 
    req.path.endsWith('/logout') ||
    req.path.startsWith('/uploads') ||
    req.path === '/';

  if (isPublicRoute) {
    return next();
  }

  // Proteksi rute lainnya
  authMiddleware(req, res, next);
});

// ----------------------------------------------------------
// 🚀 Routes (Jalur API)
// ----------------------------------------------------------
app.use('/auth', authRoutes);
app.use('/users', userRoutes);
app.use('/categories', categoryRoutes);
app.use('/products', productRoutes);
app.use('/transactions', transactionRoutes);

// Jalur tes utama
app.get('/', (req, res) => res.send('Server running & Database connected!'));

// 5. Error Handling Middleware
app.use((err, req, res, next) => {
  console.error("Internal Error:", err.stack);
  res.status(500).json({ 
    success: false,
    error: 'Internal server error',
    message: err.message 
  });
});

// ----------------------------------------------------------
// 6. Jalankan Server
// ----------------------------------------------------------
const PORT = process.env.PORT || 3000;

// '0.0.0.0' mengizinkan koneksi dari IP manapun dalam satu jaringan
app.listen(PORT, '0.0.0.0', () => {
    console.log(`=================================================`);
    console.log(`🚀 SERVER STATUS: RUNNING`);
    console.log(`📡 LOCAL:   http://localhost:${PORT}`);
    console.log(`🌐 NETWORK: http://10.123.189.87:${PORT}`);
    console.log(`=================================================`);
});