import { Hono } from 'hono';
import { cors } from "hono/cors";
import { drizzle } from 'drizzle-orm/d1';
import { eq, desc } from 'drizzle-orm';
import { bookings, blockedDates, testimonials } from './database/schema';

type Env = { DB: D1Database };

const app = new Hono<{ Bindings: Env }>().basePath('api');

app.use(cors({ origin: "*" }));

app.get('/ping', (c) => c.json({ message: `Pong! ${Date.now()}` }));

// --- BOOKINGS ---
app.post('/bookings', async (c) => {
  const db = drizzle(c.env.DB);
  const body = await c.req.json();
  const now = new Date().toISOString();
  await db.insert(bookings).values({
    name: body.name,
    email: body.email,
    phone: body.phone,
    eventType: body.eventType,
    eventDate: body.eventDate,
    guests: body.guests || '',
    message: body.message || '',
    status: 'pending',
    createdAt: now,
  });
  return c.json({ success: true });
});

app.get('/bookings', async (c) => {
  const db = drizzle(c.env.DB);
  const all = await db.select().from(bookings).orderBy(desc(bookings.createdAt));
  return c.json(all);
});

app.patch('/bookings/:id', async (c) => {
  const db = drizzle(c.env.DB);
  const id = parseInt(c.req.param('id'));
  const body = await c.req.json();
  await db.update(bookings).set({ status: body.status }).where(eq(bookings.id, id));
  return c.json({ success: true });
});

app.delete('/bookings/:id', async (c) => {
  const db = drizzle(c.env.DB);
  const id = parseInt(c.req.param('id'));
  await db.delete(bookings).where(eq(bookings.id, id));
  return c.json({ success: true });
});

// --- BLOCKED DATES ---
app.get('/blocked-dates', async (c) => {
  const db = drizzle(c.env.DB);
  const all = await db.select().from(blockedDates);
  return c.json(all);
});

app.post('/blocked-dates', async (c) => {
  const db = drizzle(c.env.DB);
  const body = await c.req.json();
  const now = new Date().toISOString();
  try {
    await db.insert(blockedDates).values({
      date: body.date,
      reason: body.reason || 'Ocupado',
      createdAt: now,
    });
    return c.json({ success: true });
  } catch {
    return c.json({ error: 'Data já bloqueada' }, 400);
  }
});

app.delete('/blocked-dates/:id', async (c) => {
  const db = drizzle(c.env.DB);
  const id = parseInt(c.req.param('id'));
  await db.delete(blockedDates).where(eq(blockedDates.id, id));
  return c.json({ success: true });
});

// --- TESTIMONIALS ---
app.get('/testimonials', async (c) => {
  const db = drizzle(c.env.DB);
  const all = await db.select().from(testimonials).where(eq(testimonials.approved, true));
  return c.json(all);
});

app.get('/testimonials/all', async (c) => {
  const db = drizzle(c.env.DB);
  const all = await db.select().from(testimonials).orderBy(desc(testimonials.id));
  return c.json(all);
});

app.post('/testimonials', async (c) => {
  const db = drizzle(c.env.DB);
  const body = await c.req.json();
  await db.insert(testimonials).values({
    name: body.name,
    eventType: body.eventType || '',
    date: body.date || '',
    content: body.content,
    rating: body.rating || 5,
    approved: false,
  });
  return c.json({ success: true });
});

app.patch('/testimonials/:id', async (c) => {
  const db = drizzle(c.env.DB);
  const id = parseInt(c.req.param('id'));
  const body = await c.req.json();
  await db.update(testimonials).set({ approved: body.approved }).where(eq(testimonials.id, id));
  return c.json({ success: true });
});

app.delete('/testimonials/:id', async (c) => {
  const db = drizzle(c.env.DB);
  const id = parseInt(c.req.param('id'));
  await db.delete(testimonials).where(eq(testimonials.id, id));
  return c.json({ success: true });
});

// Seed initial testimonials
app.post('/seed', async (c) => {
  const db = drizzle(c.env.DB);
  const existing = await db.select().from(testimonials);
  if (existing.length === 0) {
    await db.insert(testimonials).values([
      { name: 'Ana & Rodrigo', eventType: 'Casamento', date: 'Setembro 2024', content: 'A Doce Sopro transformou o nosso casamento num sonho. Cada detalhe foi tratado com um cuidado e uma beleza que nunca esqueceremos.', rating: 5, approved: true },
      { name: 'Família Oliveira', eventType: 'Batizado', date: 'Março 2024', content: 'Ficámos encantados com a delicadeza e perfeição de cada peça. Os nossos convidados não paravam de elogiar!', rating: 5, approved: true },
      { name: 'Marta Ferreira', eventType: 'Festa Elegante', date: 'Dezembro 2023', content: 'Profissionalismo e criatividade em estado puro. A Doce Sopro fez do aniversário da minha mãe um momento verdadeiramente especial.', rating: 5, approved: true },
      { name: 'Carlos & Sofia', eventType: 'Casamento', date: 'Junho 2024', content: 'Simplesmente perfeito. A mesa de doces foi o elemento mais fotografado do nosso casamento. Obrigado por tudo!', rating: 5, approved: true },
    ]);
  }
  return c.json({ success: true });
});

export default app;
