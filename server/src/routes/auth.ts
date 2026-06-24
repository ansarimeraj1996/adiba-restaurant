import { Router } from 'express';
import jwt from 'jsonwebtoken';
import { authMiddleware, AuthRequest } from '../middleware/auth.js';

const router = Router();

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@adiba.com';
    const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';

    if (email !== adminEmail || password !== adminPassword) {
      res.status(401).json({ error: 'Invalid email or password' });
      return;
    }

    const token = jwt.sign(
      { email },
      process.env.JWT_SECRET || 'adiba-secret',
      { expiresIn: '7d' }
    );

    res.json({ token, email });
  } catch {
    res.status(500).json({ error: 'Server error' });
  }
});

router.get('/verify', authMiddleware, (req: AuthRequest, res) => {
  res.json({ email: req.admin?.email });
});

export default router;
