const express = require('express');
const bcrypt = require('bcryptjs');
const supabase = require('../lib/supabase');
const verifyToken = require('../middleware/auth');

const router = express.Router();

// All shop routes require auth
router.use(verifyToken);

// ─────────────────────────────────────────
// GET /api/shop/profile
// ─────────────────────────────────────────
router.get('/profile', async (req, res) => {
    try {
        const { shop_id } = req.shop;

        const { data: shop, error } = await supabase
            .from('shops')
            .select('id, shop_name, owner_name, email, whatsapp_number, instagram_handle, bot_active, greeting_message, collect_order_details, notify_on_zero_stock, suggest_alternatives, created_at')
            .eq('id', shop_id)
            .single();

        if (error || !shop) {
            return res.status(404).json({ error: 'Shop not found' });
        }

        res.json(shop);
    } catch (err) {
        console.error('GET /profile error:', err.message);
        res.status(500).json({ error: 'Failed to fetch profile' });
    }
});

// ─────────────────────────────────────────
// PATCH /api/shop/profile
// Update shop_name, owner_name, instagram_handle
// ─────────────────────────────────────────
router.patch('/profile', async (req, res) => {
    try {
        const { shop_id } = req.shop;
        const { shop_name, owner_name, instagram_handle } = req.body;

        const updates = {};
        if (shop_name !== undefined) updates.shop_name = shop_name;
        if (owner_name !== undefined) updates.owner_name = owner_name;
        if (instagram_handle !== undefined) updates.instagram_handle = instagram_handle;

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({ error: 'No fields to update' });
        }

        const { data: shop, error } = await supabase
            .from('shops')
            .update(updates)
            .eq('id', shop_id)
            .select('id, shop_name, owner_name, email, whatsapp_number, instagram_handle, bot_active, greeting_message, collect_order_details, notify_on_zero_stock, suggest_alternatives, created_at')
            .single();

        if (error) throw error;

        res.json(shop);
    } catch (err) {
        console.error('PATCH /profile error:', err.message);
        res.status(500).json({ error: 'Failed to update profile' });
    }
});

// ─────────────────────────────────────────
// PATCH /api/shop/bot-settings
// Update bot configuration toggles
// ─────────────────────────────────────────
router.patch('/bot-settings', async (req, res) => {
    try {
        const { shop_id } = req.shop;
        const {
            bot_active,
            greeting_message,
            collect_order_details,
            notify_on_zero_stock,
            suggest_alternatives,
        } = req.body;

        const updates = {};
        if (bot_active !== undefined) updates.bot_active = bot_active;
        if (greeting_message !== undefined) updates.greeting_message = greeting_message;
        if (collect_order_details !== undefined) updates.collect_order_details = collect_order_details;
        if (notify_on_zero_stock !== undefined) updates.notify_on_zero_stock = notify_on_zero_stock;
        if (suggest_alternatives !== undefined) updates.suggest_alternatives = suggest_alternatives;

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({ error: 'No settings to update' });
        }

        const { data: shop, error } = await supabase
            .from('shops')
            .update(updates)
            .eq('id', shop_id)
            .select('id, bot_active, greeting_message, collect_order_details, notify_on_zero_stock, suggest_alternatives')
            .single();

        if (error) throw error;

        res.json(shop);
    } catch (err) {
        console.error('PATCH /bot-settings error:', err.message);
        res.status(500).json({ error: 'Failed to update bot settings' });
    }
});

// ─────────────────────────────────────────
// PATCH /api/shop/password
// Change password after verifying current one
// ─────────────────────────────────────────
router.patch('/password', async (req, res) => {
    try {
        const { shop_id } = req.shop;
        const { current_password, new_password } = req.body;

        if (!current_password || !new_password) {
            return res.status(400).json({ error: 'current_password and new_password are required' });
        }

        if (new_password.length < 6) {
            return res.status(400).json({ error: 'New password must be at least 6 characters' });
        }

        // Fetch current hash
        const { data: shop, error: fetchError } = await supabase
            .from('shops')
            .select('password_hash')
            .eq('id', shop_id)
            .single();

        if (fetchError || !shop) {
            return res.status(404).json({ error: 'Shop not found' });
        }

        // Verify current password
        const isMatch = await bcrypt.compare(current_password, shop.password_hash);
        if (!isMatch) {
            return res.status(401).json({ error: 'Current password is incorrect' });
        }

        // Hash new password and update
        const newHash = await bcrypt.hash(new_password, 10);
        const { error: updateError } = await supabase
            .from('shops')
            .update({ password_hash: newHash })
            .eq('id', shop_id);

        if (updateError) throw updateError;

        res.json({ message: 'Password updated successfully' });
    } catch (err) {
        console.error('PATCH /password error:', err.message);
        res.status(500).json({ error: 'Failed to update password' });
    }
});

module.exports = router;
