import express from "express";
import { createServer as createViteServer } from "vite";
import Stripe from 'stripe';
import dotenv from 'dotenv';
import Database from 'better-sqlite3';

dotenv.config();

const db = new Database('app.db');
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_mock');

// Initialize Database
db.exec(`
  CREATE TABLE IF NOT EXISTS records (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    year TEXT,
    type TEXT,
    date TEXT
  );
  CREATE TABLE IF NOT EXISTS requests (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    type TEXT,
    title TEXT,
    status TEXT,
    date TEXT
  );
`);

// Seed data if empty
const recordCount = db.prepare('SELECT count(*) as count FROM records').get() as any;
if (recordCount.count === 0) {
  const insertRecord = db.prepare('INSERT INTO records (name, year, type, date) VALUES (?, ?, ?, ?)');
  insertRecord.run('Income Tax Return 2023-24', '2024', 'IT', '2024-07-15');
  insertRecord.run('GST Annual Return GSTR-9', '2023', 'GST', '2023-12-20');
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  app.get("/api/records", (req, res) => {
    const records = db.prepare('SELECT * FROM records ORDER BY date DESC').all();
    res.json(records);
  });

  app.get("/api/requests", (req, res) => {
    const requests = db.prepare('SELECT * FROM requests ORDER BY date DESC').all();
    res.json(requests);
  });

  app.post("/api/requests", (req, res) => {
    const { type, title, status, date } = req.body;
    const info = db.prepare('INSERT INTO requests (type, title, status, date) VALUES (?, ?, ?, ?)').run(type, title, status, date);
    res.json({ id: info.lastInsertRowid });
  });

  // Stripe Checkout Session
  app.post('/api/create-checkout-session', async (req, res) => {
    try {
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        line_items: [
          {
            price_data: {
              currency: 'inr',
              product_data: {
                name: 'Premium Business Subscription',
              },
              unit_amount: 500000, // ₹5000.00
            },
            quantity: 1,
          },
        ],
        mode: 'payment',
        success_url: `${process.env.APP_URL}/subscription?success=true`,
        cancel_url: `${process.env.APP_URL}/subscription?canceled=true`,
      });

      res.json({ id: session.id });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static('dist'));
    app.get('*', (req, res) => {
      res.sendFile('dist/index.html', { root: '.' });
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
