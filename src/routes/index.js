const express = require('express');
const router = express.Router();

// 1. Import semua sub-rute Anda
const userRoutes = require('./userRoutes');
// const productRoutes = require('./productRoutes'); // Contoh rute masa depan

// 2. Petakan ke jalur URL masing-masing
router.use('/auth', userRoutes);
// router.use('/products', productRoutes); // Contoh rute masa depan

// Rute tes dasar untuk memastikan API berjalan
router.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'Server is healthy' });
});

module.exports = router;