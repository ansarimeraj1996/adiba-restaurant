import { Router } from 'express';
import { getDb, schema } from '../db/index.js';
import { eq } from 'drizzle-orm';
import { authMiddleware } from '../middleware/auth.js';
import multer from 'multer';
import sharp from 'sharp';
import path from 'path';
import fs from 'fs';

const router = Router();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 10 * 1024 * 1024 } });

// Public: get all team members
router.get('/', async (_req, res) => {
  try {
    const db = await getDb();
    if (!db) return res.json([]);
    const members = await db.select().from(schema.teamMembers).orderBy(schema.teamMembers.displayOrder).catch(() => []);
    res.json(members);
  } catch {
    res.json([]);
  }
});

// Admin: add member
router.post('/', authMiddleware, upload.single('image'), async (req, res) => {
  try {
    const { name, role, bio } = req.body;
    if (!name || !role) return res.status(400).json({ error: 'Name and role are required' });

    let imagePath: string | null = null;
    if (req.file) {
      const filename = `team_${Date.now()}.webp`;
      const uploadDir = path.join(process.cwd(), 'uploads');
      if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });
      await sharp(req.file.buffer).resize(400, 400, { fit: 'cover' }).webp({ quality: 85 }).toFile(path.join(uploadDir, filename));
      imagePath = `/uploads/${filename}`;
    }

    const db = await getDb();
    if (!db) return res.status(503).json({ error: 'DB unavailable' });
    await db.insert(schema.teamMembers).values({ name, role, bio: bio || null, image: imagePath });
    res.json({ success: true });
  } catch {
    res.status(500).json({ error: 'Failed to add member' });
  }
});

// Admin: update
router.put('/:id', authMiddleware, upload.single('image'), async (req, res) => {
  try {
    const { name, role, bio } = req.body;
    const id = parseInt(req.params.id);

    let imagePath: string | undefined;
    if (req.file) {
      const filename = `team_${Date.now()}.webp`;
      const uploadDir = path.join(process.cwd(), 'uploads');
      if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });
      await sharp(req.file.buffer).resize(400, 400, { fit: 'cover' }).webp({ quality: 85 }).toFile(path.join(uploadDir, filename));
      imagePath = `/uploads/${filename}`;
    }

    const db = await getDb();
    if (!db) return res.status(503).json({ error: 'DB unavailable' });
    const updateData: Record<string, unknown> = { name, role, bio: bio || null };
    if (imagePath) updateData.image = imagePath;
    await db.update(schema.teamMembers).set(updateData).where(eq(schema.teamMembers.id, id));
    res.json({ success: true });
  } catch {
    res.status(500).json({ error: 'Failed to update member' });
  }
});

// Admin: delete
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const db = await getDb();
    if (!db) return res.status(503).json({ error: 'DB unavailable' });
    await db.delete(schema.teamMembers).where(eq(schema.teamMembers.id, parseInt(req.params.id)));
    res.json({ success: true });
  } catch {
    res.status(500).json({ error: 'Failed to delete member' });
  }
});

export default router;
