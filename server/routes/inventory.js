const express = require('express');
const supabase = require('../lib/supabase');
const verifyToken = require('../middleware/auth');

const router = express.Router();

// All inventory routes require auth
router.use(verifyToken);

// ─────────────────────────────────────────
// GET /api/inventory/items
// Get all items for authenticated shop with sizes
// ─────────────────────────────────────────
router.get('/items', async (req, res) => {
    try {
        const { shop_id } = req.shop;

        const { data: items, error } = await supabase
            .from('items')
            .select(`
                *,
                sizes: item_sizes (*)
            `)
            .eq('shop_id', shop_id)
            .order('created_at', { ascending: false });

        if (error) throw error;

        res.json(items);
    } catch (err) {
        console.error('GET /items error:', err.message);
        res.status(500).json({ error: 'Failed to fetch items' });
    }
});

// ─────────────────────────────────────────
// POST /api/inventory/items
// Create a new item with sizes
// ─────────────────────────────────────────
router.post('/items', async (req, res) => {
    try {
        const { shop_id } = req.shop;
        const { name, price, image_url, sizes, product_id } = req.body;

        if (!name || !price) {
            return res.status(400).json({ error: 'name and price are required' });
        }

        // Insert item
        const { data: item, error: itemError } = await supabase
            .from('items')
            .insert({ shop_id, name, price, image_url: image_url || null, product_id: product_id || null })
            .select()
            .single();

        if (itemError) throw itemError;

        // Insert sizes
        let insertedSizes = [];
        if (sizes && sizes.length > 0) {
            const sizeRows = sizes.map(s => ({
                item_id: item.id,
                size: s.size,
                stock: s.stock ?? 0,
            }));

            const { data: sizesData, error: sizesError } = await supabase
                .from('item_sizes')
                .insert(sizeRows)
                .select();

            if (sizesError) throw sizesError;
            insertedSizes = sizesData;
        }

        res.status(201).json({ ...item, sizes: insertedSizes });
    } catch (err) {
        console.error('POST /items error:', err.message);
        res.status(500).json({ error: 'Failed to create item' });
    }
});

// ─────────────────────────────────────────
// DELETE /api/inventory/items/:id
// Delete item (cascades to item_sizes)
// ─────────────────────────────────────────
router.delete('/items/:id', async (req, res) => {
    try {
        const { shop_id } = req.shop;
        const { id } = req.params;

        // Verify item belongs to this shop
        const { data: item, error: fetchError } = await supabase
            .from('items')
            .select('id')
            .eq('id', id)
            .eq('shop_id', shop_id)
            .single();

        if (fetchError || !item) {
            return res.status(404).json({ error: 'Item not found' });
        }

        const { error } = await supabase
            .from('items')
            .delete()
            .eq('id', id);

        if (error) throw error;

        res.json({ message: 'Item deleted' });
    } catch (err) {
        console.error('DELETE /items/:id error:', err.message);
        res.status(500).json({ error: 'Failed to delete item' });
    }
});

// ─────────────────────────────────────────
// PATCH /api/inventory/items/:id/sizes/:sizeId
// Update stock for a specific size
// ─────────────────────────────────────────
router.patch('/items/:id/sizes/:sizeId', async (req, res) => {
    try {
        const { shop_id } = req.shop;
        const { id, sizeId } = req.params;
        const { stock } = req.body;

        if (stock === undefined || stock === null) {
            return res.status(400).json({ error: 'stock is required' });
        }

        // Verify item belongs to this shop
        const { data: item, error: fetchError } = await supabase
            .from('items')
            .select('id')
            .eq('id', id)
            .eq('shop_id', shop_id)
            .single();

        if (fetchError || !item) {
            return res.status(404).json({ error: 'Item not found' });
        }

        // Update the size's stock
        const { data: updatedSize, error } = await supabase
            .from('item_sizes')
            .update({ stock })
            .eq('id', sizeId)
            .eq('item_id', id)
            .select()
            .single();

        if (error || !updatedSize) {
            return res.status(404).json({ error: 'Size not found' });
        }

        res.json(updatedSize);
    } catch (err) {
        console.error('PATCH /items/:id/sizes/:sizeId error:', err.message);
        res.status(500).json({ error: 'Failed to update stock' });
    }
});

module.exports = router;
