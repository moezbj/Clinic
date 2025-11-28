import { NextResponse } from 'next/server';
import { randomUUID } from 'crypto';

type Form = {
  id: string;
  title: string;
  category: string;
  contentHtml: string;
  createdAt: string;
};

const MOCK: Form[] = [
  { id: 'F-1001', title: 'General Consent', category: 'Consent', contentHtml: '<p>Patient agrees to ...</p>', createdAt: '2025-11-25T08:00:00Z' },
  { id: 'F-1002', title: 'Follow-up Instructions', category: 'Instructions', contentHtml: '<p>Take medication ...</p>', createdAt: '2025-11-26T10:30:00Z' },
];

const g = globalThis as unknown as { __FORMS__?: Form[] };
g.__FORMS__ = g.__FORMS__ || MOCK;

export async function GET(req: Request) {
  const url = new URL(req.url);
  const q = (url.searchParams.get('q') || '').toLowerCase();
  const category = url.searchParams.get('category') || '';
  let data = g.__FORMS__ || [];
  if (q) data = data.filter((f) => `${f.id} ${f.title} ${f.category}`.toLowerCase().includes(q));
  if (category) data = data.filter((f) => f.category === category);
  return NextResponse.json({ ok: true, data });
}

export async function POST(req: Request) {
  const body = await req.json();
  const title = String(body?.title || '').trim();
  const category = String(body?.category || '').trim();
  const contentHtml = String(body?.contentHtml || '').trim();
  if (!title || !category || !contentHtml) return NextResponse.json({ ok: false, error: 'Missing fields' }, { status: 400 });
  const id = `F-${randomUUID().slice(0, 8)}`;
  const doc: Form = { id, title, category, contentHtml, createdAt: new Date().toISOString() };
  const list = g.__FORMS__ || [];
  g.__FORMS__ = [doc, ...list];
  return NextResponse.json({ ok: true, data: doc }, { status: 201 });
}