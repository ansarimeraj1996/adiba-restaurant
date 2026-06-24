import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
dotenv.config();

import authRouter from './routes/auth.js';
import menuRouter from './routes/menu.js';
import reservationsRouter from './routes/reservations.js';
import galleryRouter from './routes/gallery.js';
import teamRouter from './routes/team.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded files
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));

// API routes
app.use('/api/auth', authRouter);
app.use('/api/menu', menuRouter);
app.use('/api/reservations', reservationsRouter);
app.use('/api/gallery', galleryRouter);
app.use('/api/team', teamRouter);

// Serve frontend in production
const publicDir = path.join(__dirname, '..', 'public');
app.use(express.static(publicDir));
app.get('*', (_req, res) => {
  res.sendFile(path.join(publicDir, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`\n🍽️  ADIBA Restaurant v3 — Server running on http://localhost:${PORT}`);
  console.log(`📊  Admin panel: http://localhost:${PORT}/admin`);
  console.log(`🔑  Login: admin@adiba.com / admin123\n`);
});
