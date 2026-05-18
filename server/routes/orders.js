const express = require('express');
const supabase = require('../lib/supabase');
const verifyToken = require('../middleware/auth');

const router = express.Router();

// All order routes require shop authentication
router.use(verifyToken);

// ─────────────────────────────────────────
// GET /api/orders
// Fetch all orders for the current shop with item details
// ─────────────────────────────────────────
router.get('/', async (req, res) => {
    try {
        const { shop_id } = req.shop;

        const { data: orders, error } = await supabase
            .from('orders')
            .select(`
                *,
                item:items (
                    id,
                    name,
                    product_id,
                    price,
                    image_url
                )
            `)
            .eq('shop_id', shop_id)
            .order('created_at', { ascending: false });

        if (error) throw error;

        res.json(orders || []);
    } catch (err) {
        console.error('GET /api/orders error:', err.message);
        res.status(500).json({ error: 'Failed to fetch orders' });
    }
});

// ─────────────────────────────────────────
// PATCH /api/orders/:id/status
// Update order status (new, confirmed, shipped)
// ─────────────────────────────────────────
router.patch('/:id/status', async (req, res) => {
    try {
        const { shop_id } = req.shop;
        const { id } = req.params;
        const { status } = req.body;

        if (!status || !['new', 'confirmed', 'shipped'].includes(status)) {
            return res.status(400).json({ error: 'Invalid or missing status (must be new, confirmed, or shipped)' });
        }

        // Update status only if it belongs to the authenticated shop
        const { data: order, error } = await supabase
            .from('orders')
            .update({ status })
            .eq('id', id)
            .eq('shop_id', shop_id)
            .select()
            .single();

        if (error || !order) {
            return res.status(404).json({ error: 'Order not found or access denied' });
        }

        res.json({ message: 'Order status updated successfully', order });
    } catch (err) {
        console.error('PATCH /api/orders/:id/status error:', err.message);
        res.status(500).json({ error: 'Failed to update order status' });
    }
});

// ─────────────────────────────────────────
// DELETE /api/orders/:id
// Cancel / Delete an order
// ─────────────────────────────────────────
router.delete('/:id', async (req, res) => {
    try {
        const { shop_id } = req.shop;
        const { id } = req.params;

        const { error } = await supabase
            .from('orders')
            .delete()
            .eq('id', id)
            .eq('shop_id', shop_id);

        if (error) throw error;

        res.json({ message: 'Order cancelled and deleted successfully' });
    } catch (err) {
        console.error('DELETE /api/orders/:id error:', err.message);
        res.status(500).json({ error: 'Failed to delete order' });
    }
});

module.exports = router;
