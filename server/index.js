const express = require('express');
const cors = require('cors');
const db = require('./db');
const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Get all inventory items
app.get('/api/inventory', async (req, res) => {
    try {
        const result = await db.query('SELECT * FROM inventory ORDER BY created_at DESC');
        res.json(result.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server error' });
    }
});

// Add a new inventory item
app.post('/api/inventory', async (req, res) => {
    try {
        const { name, sizes, price, stock } = req.body;
        const result = await db.query(
            'INSERT INTO inventory (name, sizes, price, stock) VALUES ($1, $2, $3, $4) RETURNING *',
            [name, sizes, price, stock]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server error' });
    }
});

// Update stock quantity
app.patch('/api/inventory/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { stock } = req.body;
        const result = await db.query(
            'UPDATE inventory SET stock = $1 WHERE id = $2 RETURNING *',
            [stock, id]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Item not found' });
        }
        res.json(result.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server error' });
    }
});

// Delete an inventory item
app.delete('/api/inventory/:id', async (req, res) => {
    try {
        const { id } = req.params;
        await db.query('DELETE FROM inventory WHERE id = $1', [id]);
        res.json({ message: 'Item deleted' });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server error' });
    }
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
