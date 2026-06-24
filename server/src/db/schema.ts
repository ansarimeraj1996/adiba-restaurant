import { mysqlTable, int, varchar, text, timestamp, boolean, decimal } from 'drizzle-orm/mysql-core';

export const menuItems = mysqlTable('menu_items', {
  id: int('id').autoincrement().primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  description: text('description'),
  price: decimal('price', { precision: 10, scale: 2 }).notNull(),
  category: varchar('category', { length: 100 }).notNull(),
  image: varchar('image', { length: 500 }),
  isAvailable: boolean('is_available').default(true),
  isFeatured: boolean('is_featured').default(false),
  createdAt: timestamp('created_at').defaultNow(),
});

export const reservations = mysqlTable('reservations', {
  id: int('id').autoincrement().primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  email: varchar('email', { length: 255 }).notNull(),
  phone: varchar('phone', { length: 20 }).notNull(),
  date: varchar('date', { length: 20 }).notNull(),
  time: varchar('time', { length: 20 }).notNull(),
  guests: int('guests').notNull(),
  occasion: varchar('occasion', { length: 100 }),
  message: text('message'),
  status: varchar('status', { length: 20 }).default('pending'),
  isRead: boolean('is_read').default(false),
  createdAt: timestamp('created_at').defaultNow(),
});

export const gallery = mysqlTable('gallery', {
  id: int('id').autoincrement().primaryKey(),
  title: varchar('title', { length: 255 }),
  image: varchar('image', { length: 500 }).notNull(),
  category: varchar('category', { length: 100 }).default('general'),
  createdAt: timestamp('created_at').defaultNow(),
});

export const siteSettings = mysqlTable('site_settings', {
  id: int('id').autoincrement().primaryKey(),
  key: varchar('key', { length: 100 }).notNull().unique(),
  value: text('value'),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const teamMembers = mysqlTable('team_members', {
  id: int('id').autoincrement().primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  role: varchar('role', { length: 255 }).notNull(),
  image: varchar('image', { length: 500 }),
  bio: text('bio'),
  displayOrder: int('display_order').default(0),
  createdAt: timestamp('created_at').defaultNow(),
});
