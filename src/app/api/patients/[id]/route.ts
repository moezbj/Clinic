import { NextResponse, type NextRequest } from 'next/server';
import { getDb } from '@/lib/db';
import { ObjectId } from 'mongodb';

type PatientUpdate = {
  name?: string;
  gender?: 'Male' | 'Female' | 'Other';
  birthdate?: string;
  phone?: string;
  lastVisit?: string;
  notes?: string;
};

const USE_MOCK = process.env.USE_MOCK_AUTH === 'true' || !process.env.MONGODB_URI;
type Patient = {
  _id: string;
  name: string;
  gender?: 'Male' | 'Female' | 'Other';
  birthdate?: string;
  phone?: string;
  lastVisit?: string;
  notes?: string;
};
const getMock = (): Patient[] => (globalThis as unknown as { __PATIENTS__: Patient[] }).__PATIENTS__;

export async function PUT(req: NextRequest, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const body = (await req.json()) as PatientUpdate;
  if (USE_MOCK) {
    const list = getMock() || [];
    const idx = list.findIndex((p) => p._id === id);
    if (idx === -1) return NextResponse.json({ ok: false, error: 'Not found' }, { status: 404 });
    list[idx] = { ...list[idx], ...body };
    return NextResponse.json({ ok: true, data: list[idx] });
  }
  const db = await getDb();
  let _id: ObjectId;
  try {
    _id = new ObjectId(id);
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid id' }, { status: 400 });
  }
  await db.collection('patients').updateOne({ _id }, { $set: body });
  const updated = await db.collection('patients').findOne({ _id });
  if (!updated) return NextResponse.json({ ok: false, error: 'Not found' }, { status: 404 });
  return NextResponse.json({ ok: true, data: { ...updated, _id: String(updated._id) } });
}