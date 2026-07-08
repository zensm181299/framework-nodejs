const express = require('express');
const responseHandler = require('./middleware/responseHandler');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const config = require('./config');
const errorHandler = require('./middleware/errorHandler');
const apiRoutes = require('./routes');

const app = express();

// --- BENTENG KEAMANAN ---
// 1. Pengamanan HTTP Header dengan Helmet
app.use(helmet());

// 2. Pengaturan CORS (Batasi hanya domain tertentu jika sudah production)
app.use(cors({ origin: '*' })); 

// 3. Rate Limiting (Mencegah Brute Force & DDoS)
const limiter = rateLimit({
  windowMs: 5 * 60 * 1000, // 15 menit
  max: 100, // Maksimal 100 request per IP dalam 15 menit
  message: { message: 'Too many requests from this IP, please try again later.' }
});
app.use('/api/', limiter); // Terapkan hanya untuk rute API

// --- MIDDLEWARE STANDAR ---
app.use(express.json()); // Parsing body bertipe JSON

app.use(responseHandler);

// --- MASTER ROUTE (Hanya dipasang 1 kali saja di sini) ---
app.use('/api', apiRoutes);

// --- GLOBAL ERROR HANDLER ---
// Harus ditaruh paling bawah setelah semua route didefinisikan
app.use(errorHandler);

// --- JALANKAN SERVER ---
app.listen(config.app.port, () => {
  console.log(`Server running on port ${config.app.port} in ${config.app.env} mode`);
});