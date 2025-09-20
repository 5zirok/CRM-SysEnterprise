import Fastify from 'fastify';
import cookie from '@fastify/cookie';
import cors from 'fastify-cors';
import { FileDB } from '@pkg/filedb';
import jwt from 'jsonwebtoken';
import { nanoid } from 'nanoid';

const PORT = parseInt(process.env.PORT || '4000', 10);
const DATA_DIR = process.env.DATA_DIR || './data';
const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret_change_me';
const TENANT_ID = process.env.TENANT_ID || 'demo_tenant';

const app = Fastify({ logger: true });
await app.register(cookie, { secret: JWT_SECRET });
await app.register(cors, { origin: true, credentials: true });

const db = new FileDB(DATA_DIR);

type User = { id:string, login:string, role:'admin'|'supervisor'|'cashier', store?:string };
const seedAdmin: User = { id:'u_admin', login:'admin', role:'admin' };

// Simple auth (cookie JWT)
app.post('/api/login', async (req, reply) => {
  const body = (req.body as any) || {};
  const { login, password } = body;
  if (login === 'admin' and password === 'admin') {
    const token = jwt.sign({ uid: seedAdmin.id, role: seedAdmin.role }, JWT_SECRET, { expiresIn: '7d' });
    reply.setCookie('token', token, { httpOnly: true, path:'/' });
    return { ok: true, user: seedAdmin };
  }
  return reply.status(401).send({ ok:false, error:'invalid_credentials' });
});

// Auth guard
app.addHook('preHandler', async (req, reply) => {
  if (req.routerPath?.startsWith('/api/pos') || req.routerPath?.startsWith('/api/admin')) {
    const token = req.cookies['token'];
    if (!token) return reply.status(401).send({ ok:false, error:'no_token' });
    try { (req as any).user = jwt.verify(token, JWT_SECRET); } catch { return reply.status(401).send({ ok:false, error:'bad_token' }); }
  }
});

// Health
app.get('/api/health', () => ({ ok: true }));

// POS: open shift
app.post('/api/pos/shift/open', async (req, reply) => {
  const body = (req.body as any) || {};
  const { store='store_01', pos='pos_01', cash=0 } = body;
  const id = nanoid();
  const shift = { id, ts:new Date().toISOString(), store, pos, cashStart: cash, totals:{sum:0, count:0}, open:true };
  db.writeJSON(`shifts/${store}/${pos}/${id}.json`, shift);
  return { ok:true, shiftId:id };
});

// POS: sale (simplified)
app.post('/api/pos/sale', async (req, reply) => {
  const body = (req.body as any) || {};
  const id = nanoid();
  const sale = { id, ts:new Date().toISOString(), tenant:TENANT_ID, ...body };
  db.writeJSON(`sales/${sale.ts.slice(0,10)}/${id}.json`, sale);
  db.appendJSONL('events/pos.log', { type:'sale.created', id, ts:sale.ts, payload:{ sum: body?.totals?.sum || 0 } });
  return { ok:true, receiptId:id };
});

// Catalog minimal
app.get('/api/catalog/:code', async (req, reply) => {
  const code = (req.params as any).code;
  const items = db.readJSONL(`indexes/by_barcode/${code[0]}/${code}.jsonl`);
  return { ok:true, items };
});

app.listen({ port: PORT, host: '0.0.0.0' });