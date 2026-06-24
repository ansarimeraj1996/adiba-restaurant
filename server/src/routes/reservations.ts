import { Router } from 'express';
import { getDb, schema } from '../db/index.js';
import { eq } from 'drizzle-orm';
import { authMiddleware } from '../middleware/auth.js';

const router = Router();

// Public: submit reservation
router.post('/', async (req, res) => {
  try {
    const { name, email, phone, date, time, guests, occasion, message } = req.body;
    if (!name || !email || !phone || !date || !time || !guests) {
      return res.status(400).json({ error: 'All required fields must be filled' });
    }

    const db = await getDb();
    if (!db) return res.json({ success: true, message: 'Reservation received (demo mode)' });

    await db.insert(schema.reservations).values({
      name, email, phone, date, time,
      guests: parseInt(guests),
      occasion: occasion || null,
      message: message || null,
    });
    res.json({ success: true, message: 'Reservation submitted successfully!' });
  } catch {
    res.status(500).json({ error: 'Failed to submit reservation' });
  }
});

// Admin: get all
router.get('/', authMiddleware, async (_req, res) => {
  try {
    const db = await getDb();
    if (!db) return res.json([]);
    const items = await db.select().from(schema.reservations).orderBy(schema.reservations.createdAt).catch(() => []);
    res.json(items);
  } catch {
    res.json([]);
  }
});

// Admin: unread count
router.get('/unread-count', authMiddleware, async (_req, res) => {
  try {
    const db = await getDb();
    if (!db) return res.json({ count: 0 });
    const items = await db.select().from(schema.reservations).where(eq(schema.reservations.isRead, false)).catch(() => []);
    res.json({ count: items.length });
  } catch {
    res.json({ count: 0 });
  }
});

// Admin: mark read
router.put('/:id/read', authMiddleware, async (req, res) => {
  try {
    const db = await getDb();
    if (!db) return res.status(503).json({ error: 'DB unavailable' });
    await db.update(schema.reservations).set({ isRead: true }).where(eq(schema.reservations.id, parseInt(req.params.id)));
    res.json({ success: true });
  } catch {
    res.status(500).json({ error: 'Failed to update' });
  }
});

// Admin: update status
router.put('/:id/status', authMiddleware, async (req, res) => {
  try {
    const { status } = req.body;
    const db = await getDb();
    if (!db) return res.status(503).json({ error: 'DB unavailable' });
    await db.update(schema.reservations).set({ status }).where(eq(schema.reservations.id, parseInt(req.params.id)));
    res.json({ success: true });
  } catch {
    res.status(500).json({ error: 'Failed to update status' });
  }
});

// Admin: delete
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const db = await getDb();
    if (!db) return res.status(503).json({ error: 'DB unavailable' });
    await db.delete(schema.reservations).where(eq(schema.reservations.id, parseInt(req.params.id)));
    res.json({ success: true });
  } catch {
    res.status(500).json({ error: 'Failed to delete' });
  }
});

export default router;
