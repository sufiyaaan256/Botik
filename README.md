# Botik - Seller Inventory Dashboard

This is the initial version of the Botik inventory management system.

## Setup Instructions

### 1. Database Setup
1. Create a PostgreSQL database named `botik`.
2. Run the SQL commands in `server/schema.sql` to create the inventory table.
3. Update `server/.env` with your PostgreSQL credentials if they differ from the defaults.

### 2. Start the Backend
```bash
cd server
npm install
npm run dev
```
The server will run on [http://localhost:5000](http://localhost:5000).

### 3. Start the Frontend
```bash
cd client
npm install
npm run dev
```
The frontend will run on [http://localhost:5173](http://localhost:5173) (default Vite port).

## Features Implemented
- **Summary Bar**: Real-time stats on total items, in stock, low stock, and sold out.
- **Inventory Form**: Add items with name, sizes, price, and stock.
- **Inventory Cards**: 
  - Status badges (In Stock / Low Stock / Out of Stock).
  - Instant stock update (+ / - buttons).
  - Delete functionality.
- **Mobile Friendly**: Responsive grid layout and touch-friendly controls.
- **Flat UI**: Clean, minimal design with a black/white/gray palette.
