import { Router } from 'express';
import { getDb, schema } from '../db/index.js';
import { eq } from 'drizzle-orm';
import { authMiddleware } from '../middleware/auth.js';
import multer from 'multer';
import sharp from 'sharp';
import path from 'path';
import fs from 'fs';

const router = Router();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 15 * 1024 * 1024 } });

// Public: get all gallery images
router.get('/', async (_req, res) => {
  try {
    const db = await getDb();
    if (!db) return res.json([]);
    const items = await db.select().from(schema.gallery).orderBy(schema.gallery.createdAt).catch(() => []);
    res.json(items);
  } catch {
    res.json([]);
  }
});

// Admin: upload image
router.post('/', authMiddleware, upload.single('image'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No image provided' });
    const { title, category } = req.body;

    const filename = `gallery_${Date.now()}.webp`;
    const uploadDir = path.join(process.cwd(), 'uploads');
    if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });
    await sharp(req.file.buffer).resize(1200, 900, { fit: 'cover' }).webp({ quality: 85 }).toFile(path.join(uploadDir, filename));

    const db = await getDb();
    if (!db) return res.status(503).json({ error: 'DB unavailable' });
    await db.insert(schema.gallery).values({ title: title || null, image: `/uploads/${filename}`, category: category || 'general' });
    res.json({ success: true });
  } catch {
    res.status(500).json({ error: 'Failed to upload' });
  }
});

// Admin: delete
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const db = await getDb();
    if (!db) return res.status(503).json({ error: 'DB unavailable' });
    await db.delete(schema.gallery).where(eq(schema.gallery.id, parseInt(req.params.id)));
    res.json({ success: true });
  } catch {
    res.status(500).json({ error: 'Failed to delete' });
  }
});

export default router;
