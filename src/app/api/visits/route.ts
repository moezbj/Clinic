import { NextResponse } from 'next/server';
import { randomUUID } from 'crypto';

type Visit = {
  id: string;
  patient: string;
  doctor: string;
  date: string; // YYYY-MM-DD
  status: 'Scheduled' | 'Completed' | 'Cancelled' | 'No-show';
  type: 'Consultation' | 'Follow-up' | 'Lab' | 'Imaging';
};

const MOCK: Visit[] = [
  { id: 'V-1001', patient: 'John Snow', doctor: 'Dr. House', date: '2025-11-27', status: 'Scheduled', type: 'Consultation' },
  { id: 'V-1002', patient: 'Arya Stark', doctor: 'Dr. Grey', date: '2025-11-26', status: 'Completed', type: 'Follow-up' },
  { id: 'V-1003', patient: 'Tyrion Lannister', doctor: 'Dr. Watson', date: '2025-11-20', status: 'Completed', type: 'Lab' },
  { id: 'V-1004', patient: 'Daenerys Targaryen', doctor: 'Dr. House', date: '2025-11-29', status: 'Scheduled', type: 'Imaging' },
  { id: 'V-1005', patient: 'Sansa Stark', doctor: 'Dr. Grey', date: '2025-11-29', status: 'Cancelled', type: 'Consultation' },
];

const g = globalThis as unknown as { __VISITS__?: Visit[] };
g.__VISITS__ = g.__VISITS__ || MOCK;

export async function GET(req: Request) {
  const url = new URL(req.url);
  const q = (url.searchParams.get('q') || '').toLowerCase();
  const status = url.searchParams.get('status') || '';
  const type = url.searchParams.get('type') || '';
  const date = url.searchParams.get('date') || '';

  let data = g.__VISITS__ || MOCK;
  if (q) {
    data = data.filter((v) => `${v.id} ${v.patient} ${v.doctor}`.toLowerCase().includes(q));
  }
  if (status) data = data.filter((v) => v.status === status);
  if (type) data = data.filter((v) => v.type === type);
  if (date) data = data.filter((v) => v.date === date);

  return NextResponse.json({ ok: true, data });
}

export async function POST(req: Request) {
  const body = await req.json();
  const patient = String(body?.patient || '').trim();
  const doctor = String(body?.doctor || '').trim();
  const date = String(body?.date || '').trim();
  const status = body?.status as Visit['status'];
  const type = body?.type as Visit['type'];
  if (!patient || !doctor || !date || !status || !type) {
    return NextResponse.json({ ok: false, error: 'Missing required fields' }, { status: 400 });
  }
  const id = `V-${randomUUID().slice(0, 8)}`;
  const doc: Visit = { id, patient, doctor, date, status, type };
  const list = g.__VISITS__ || [];
  g.__VISITS__ = [doc, ...list];
  return NextResponse.json({ ok: true, data: doc }, { status: 201 });
}