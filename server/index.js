require('dotenv').config();
const express = require('express');
const cors = require('cors');

const authRoutes      = require('./routes/auth');
const inventoryRoutes = require('./routes/inventory');
const shopRoutes      = require('./routes/shop');
const orderRoutes     = require('./routes/orders');

const app = express();
const port = process.env.PORT || 5000;

// ─────────────────────────────────────────
// Middleware
// ─────────────────────────────────────────
app.use(cors({
    origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
    credentials: true,
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// ─────────────────────────────────────────
// Routes
// ─────────────────────────────────────────
app.use('/api/auth',      authRoutes);
app.use('/api/inventory', inventoryRoutes);
app.use('/api/shop',      shopRoutes);
app.use('/api/orders',    orderRoutes);

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// 404 fallback
app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

// Global error handler
app.use((err, req, res, next) => {
    console.error('Unhandled error:', err.message);
    res.status(500).json({ error: 'Internal server error' });
});

app.listen(port, () => {
    console.log(`✅ Botik server running on port ${port}`);
});
