const express = require('express');
const supabase = require('../lib/supabase');
const verifyToken = require('../middleware/auth');

const router = express.Router();

// All inventory routes require auth
router.use(verifyToken);

// ─────────────────────────────────────────
// POST /api/inventory/upload
// Upload base64 compressed images to Supabase Storage
// ─────────────────────────────────────────
router.post('/upload', async (req, res) => {
    try {
        const { images } = req.body;
        if (!images || !Array.isArray(images) || images.length === 0) {
            return res.status(400).json({ error: 'No images provided' });
        }

        const urls = [];
        const shopId = req.shop.shop_id;

        for (let i = 0; i < images.length; i++) {
            const base64Str = images[i];
            
            // Validate and parse base64
            const matches = base64Str.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);
            if (!matches || matches.length !== 3) {
                return res.status(400).json({ error: `Invalid image format for image index ${i}` });
            }

            const contentType = matches[1];
            const buffer = Buffer.from(matches[2], 'base64');
            
            // Unique filepath: shops/shop_id/timestamp-index.ext
            const ext = contentType.split('/')[1] || 'jpg';
            const filename = `shops/${shopId}/${Date.now()}-${i}.${ext}`;

            // Upload directly to Supabase Storage
            let { data, error } = await supabase.storage
                .from('products')
                .upload(filename, buffer, {
                    contentType,
                    upsert: true
                });

            if (error) {
                // If bucket is not found or not created, auto-create it
                if (error.message.includes('bucket') || error.message.includes('not found')) {
                    const { error: createBucketError } = await supabase.storage.createBucket('products', { 
                        public: true,
                        allowedMimeTypes: ['image/jpeg', 'image/png', 'image/webp']
                    });
                    
                    if (createBucketError) throw createBucketError;
                    
                    // Retry upload
                    const { data: retryData, error: retryError } = await supabase.storage
                        .from('products')
                        .upload(filename, buffer, {
                            contentType,
                            upsert: true
                        });
                        
                    if (retryError) throw retryError;
                } else {
                    throw error;
                }
            }

            // Fetch public URL
            const { data: publicUrlData } = supabase.storage
                .from('products')
                .getPublicUrl(filename);

            urls.push(publicUrlData.publicUrl);
        }

        res.json({ urls });
    } catch (err) {
        console.error('POST /upload error:', err.message);
        res.status(500).json({ error: 'Failed to upload product images' });
    }
});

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

// ─────────────────────────────────────────
// PUT /api/inventory/items/:id
// Edit item details (name, price, image_url, product_id, sizes)
// ─────────────────────────────────────────
router.put('/items/:id', async (req, res) => {
    try {
        const { shop_id } = req.shop;
        const { id } = req.params;
        const { name, price, image_url, product_id, sizes } = req.body;

        if (!name || price === undefined) {
            return res.status(400).json({ error: 'name and price are required' });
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

        // Update item details
        const { data: updatedItem, error: updateError } = await supabase
            .from('items')
            .update({
                name: name.trim(),
                price: Number(price) || 0,
                product_id: product_id ? product_id.trim() : null,
                image_url: image_url || null
            })
            .eq('id', id)
            .select()
            .single();

        if (updateError) throw updateError;

        // Sync sizes if provided
        if (sizes && Array.isArray(sizes)) {
            // Delete old sizes
            await supabase
                .from('item_sizes')
                .delete()
                .eq('item_id', id);

            // Insert new sizes
            if (sizes.length > 0) {
                const sizeRows = sizes.map(s => ({
                    item_id: id,
                    size: s.size.trim().toUpperCase(),
                    stock: Number(s.stock) || 0
                }));
                const { error: sizesError } = await supabase
                    .from('item_sizes')
                    .insert(sizeRows);
                
                if (sizesError) throw sizesError;
            }
        }

        // Fetch updated sizes to return complete item
        const { data: finalSizes, error: finalSizesError } = await supabase
            .from('item_sizes')
            .select('*')
            .eq('item_id', id);

        if (finalSizesError) throw finalSizesError;

        res.json({ ...updatedItem, sizes: finalSizes });
    } catch (err) {
        console.error('PUT /items/:id error:', err.message);
        res.status(500).json({ error: 'Failed to update item details' });
    }
});

module.exports = router;
