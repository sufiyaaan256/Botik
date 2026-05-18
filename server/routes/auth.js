const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const supabase = require('../lib/supabase');

const router = express.Router();

// POST /api/auth/login
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ error: 'Email and password are required' });
        }

        // Fetch shop by email
        const { data: shop, error } = await supabase
            .from('shops')
            .select('*')
            .eq('email', email)
            .single();

        console.log('[LOGIN] email:', email);
        console.log('[LOGIN] supabase error:', error?.message || null);
        console.log('[LOGIN] shop found:', !!shop);

        if (error || !shop) {
            return res.status(401).json({ error: 'Invalid email or password' });
        }

        // Compare password with stored hash
        const isMatch = await bcrypt.compare(password, shop.password_hash);
        console.log('[LOGIN] password match:', isMatch);
        if (!isMatch) {
            return res.status(401).json({ error: 'Invalid email or password' });
        }

        // Sign JWT
        const token = jwt.sign(
            { shop_id: shop.id, shop_name: shop.shop_name, email: shop.email },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );

        // Return token + shop (without password_hash)
        const { password_hash, ...shopSafe } = shop;
        res.json({ token, shop: shopSafe });

    } catch (err) {
        console.error('Login error:', err.message);
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;
