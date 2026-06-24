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

const DEMO_MENU = [
  { id: 1, name: 'Butter Chicken', description: 'Creamy tomato-based curry with tender chicken', price: '320.00', category: 'Main Course', image: null, isAvailable: true, isFeatured: true },
  { id: 2, name: 'Paneer Tikka', description: 'Grilled cottage cheese with aromatic spices', price: '280.00', category: 'Starters', image: null, isAvailable: true, isFeatured: true },
  { id: 3, name: 'Dum Biryani', description: 'Fragrant basmati rice layered with tender meat and saffron', price: '380.00', category: 'Rice & Biryani', image: null, isAvailable: true, isFeatured: true },
  { id: 4, name: 'Dal Makhani', description: 'Slow-cooked black lentils in rich butter gravy', price: '220.00', category: 'Main Course', image: null, isAvailable: true, isFeatured: false },
  { id: 5, name: 'Seekh Kebab', description: 'Minced lamb with fresh herbs, grilled over charcoal', price: '320.00', category: 'Starters', image: null, isAvailable: true, isFeatured: false },
  { id: 6, name: 'Garlic Naan', description: 'Soft leavened bread with garlic butter, baked in tandoor', price: '80.00', category: 'Breads', image: null, isAvailable: true, isFeatured: false },
  { id: 7, name: 'Gulab Jamun', description: 'Soft milk-solid dumplings in rose-flavoured syrup', price: '120.00', category: 'Desserts', image: null, isAvailable: true, isFeatured: false },
  { id: 8, name: 'Mango Lassi', description: 'Thick yogurt blended with fresh Alphonso mangoes', price: '100.00', category: 'Beverages', image: null, isAvailable: true, isFeatured: false },
];

async function processImage(buffer: Buffer, prefix: string): Promise<string> {
  const filename = `${prefix}_${Date.now()}.webp`;
  const uploadDir = path.join(process.cwd(), 'uploads');
  if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });
  await sharp(buffer).resize(800, 600, { fit: 'cover' }).webp({ quality: 82 }).toFile(path.join(uploadDir, filename));
  return `/uploads/${filename}`;
}

// Public: get all menu items
router.get('/', async (_req, res) => {
  try {
    const db = await getDb();
    if (!db) return res.json(DEMO_MENU);
    const items = await db.select().from(schema.menuItems).catch(() => DEMO_MENU);
    res.json(items);
  } catch {
    res.json(DEMO_MENU);
  }
});

// Admin: create
router.post('/', authMiddleware, upload.single('image'), async (req, res) => {
  try {
    const { name, description, price, category, isAvailable, isFeatured } = req.body;
    const db = await getDb();
    if (!db) return res.status(503).json({ error: 'Database unavailable' });

    const imagePath = req.file ? await processImage(req.file.buffer, 'menu') : null;

    await db.insert(schema.menuItems).values({
      name, description: description || null, price,
      category,
      image: imagePath,
      isAvailable: isAvailable === 'true',
      isFeatured: isFeatured === 'true',
    });
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create item' });
  }
});

// Admin: update
router.put('/:id', authMiddleware, upload.single('image'), async (req, res) => {
  try {
    const { name, description, price, category, isAvailable, isFeatured } = req.body;
    const id = parseInt(req.params.id);
    const db = await getDb();
    if (!db) return res.status(503).json({ error: 'Database unavailable' });

    const updateData: Record<string, unknown> = {
      name, description: description || null, price, category,
      isAvailable: isAvailable === 'true',
      isFeatured: isFeatured === 'true',
    };
    if (req.file) updateData.image = await processImage(req.file.buffer, 'menu');

    await db.update(schema.menuItems).set(updateData).where(eq(schema.menuItems.id, id));
    res.json({ success: true });
  } catch {
    res.status(500).json({ error: 'Failed to update item' });
  }
});

// Admin: delete
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const db = await getDb();
    if (!db) return res.status(503).json({ error: 'Database unavailable' });
    await db.delete(schema.menuItems).where(eq(schema.menuItems.id, parseInt(req.params.id)));
    res.json({ success: true });
  } catch {
    res.status(500).json({ error: 'Failed to delete item' });
  }
});

export default router;
