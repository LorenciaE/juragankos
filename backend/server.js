
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Database
require('./config/database.js');

// Import routes
const kamarRoutes = require('./routes/KamarRoutes.js');
const pengeluaranRoutes = require('./routes/PengeluaranRoutes.js');
const penyewaRoutes = require('./routes/PenyewaRoutes.js');
const pembayaranRoutes = require('./routes/PembayaranRoutes.js');
 
// Register routes
app.use('/api/rooms', kamarRoutes);
app.use('/api/expenses', pengeluaranRoutes);
app.use('/api/tenants', penyewaRoutes);
app.use('/api/payments', pembayaranRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Welcome to JuraganKos API' });
});

// Jalankan server hanya ketika dijalankan secara lokal
if (require.main === module) {
  const PORT = process.env.PORT || 5000;

  app.listen(PORT, () => {
    console.log(`Server backend berjalan di port ${PORT}`);
  });
}

// Export Express app untuk Vercel
module.exports = app;
