import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { randomUUID } from 'crypto';

type Patient = {
  _id: string;
  name: string;
  gender?: 'Male' | 'Female' | 'Other';
  birthdate?: string;
  phone?: string;
  lastVisit?: string;
  notes?: string;
  email?: string;
  address?: string;
  city?: string;
  country?: string;
  maritalStatus?: 'Single' | 'Married' | 'Divorced' | 'Widowed';
  occupation?: string;
  nationalId?: string;
  insuranceProvider?: string;
  insuranceNumber?: string;
  emergencyContactName?: string;
  emergencyContactPhone?: string;
  bloodGroup?: 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';
  allergies?: string;
  conditions?: string;
};

const USE_MOCK = process.env.USE_MOCK_AUTH === 'true' || !process.env.MONGODB_URI;
const MOCK: Patient[] = [
  { _id: 'p1', name: 'John Snow', gender: 'Male', phone: '+1 555-0100', lastVisit: '2025-11-12' },
  { _id: 'p2', name: 'Arya Stark', gender: 'Female', phone: '+1 555-0101', lastVisit: '2025-11-26' },
  { _id: 'p3', name: 'Tyrion Lannister', gender: 'Male', phone: '+1 555-0102', lastVisit: '2025-11-20' },
];
if (USE_MOCK) {
  const g = globalThis as unknown as { __PATIENTS__?: Patient[] };
  g.__PATIENTS__ = g.__PATIENTS__ || MOCK;
}

export async function GET() {
  if (USE_MOCK) {
    const g = globalThis as unknown as { __PATIENTS__?: Patient[] };
    const list = g.__PATIENTS__ || MOCK;
    return NextResponse.json({ ok: true, data: list });
  }
  const db = await getDb();
  const docs = await db.collection('patients').find().toArray();
  type DbPatient = {
    _id: unknown;
    name: string;
    gender?: 'Male' | 'Female' | 'Other';
    birthdate?: string;
    phone?: string;
    lastVisit?: string;
    notes?: string;
    email?: string;
    address?: string;
    city?: string;
    country?: string;
    maritalStatus?: 'Single' | 'Married' | 'Divorced' | 'Widowed';
    occupation?: string;
    nationalId?: string;
    insuranceProvider?: string;
    insuranceNumber?: string;
    emergencyContactName?: string;
    emergencyContactPhone?: string;
    bloodGroup?: 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';
    allergies?: string;
    conditions?: string;
  };
  const data: Patient[] = (docs as unknown as DbPatient[]).map((d) => ({
    _id: String(d._id),
    name: d.name,
    gender: d.gender,
    birthdate: d.birthdate,
    phone: d.phone,
    lastVisit: d.lastVisit,
    notes: d.notes,
    email: d.email,
    address: d.address,
    city: d.city,
    country: d.country,
    maritalStatus: d.maritalStatus,
    occupation: d.occupation,
    nationalId: d.nationalId,
    insuranceProvider: d.insuranceProvider,
    insuranceNumber: d.insuranceNumber,
    emergencyContactName: d.emergencyContactName,
    emergencyContactPhone: d.emergencyContactPhone,
    bloodGroup: d.bloodGroup,
    allergies: d.allergies,
    conditions: d.conditions,
  }));
  return NextResponse.json({ ok: true, data });
}

export async function POST(req: Request) {
  const body = await req.json();
  const name = String(body?.name || '').trim();
  if (!name) return NextResponse.json({ ok: false, error: 'Name required' }, { status: 400 });
  const doc: Patient = {
    _id: randomUUID(),
    name,
    gender: body?.gender,
    birthdate: body?.birthdate,
    phone: body?.phone,
    lastVisit: body?.lastVisit,
    notes: body?.notes,
    email: body?.email,
    address: body?.address,
    city: body?.city,
    country: body?.country,
    maritalStatus: body?.maritalStatus,
    occupation: body?.occupation,
    nationalId: body?.nationalId,
    insuranceProvider: body?.insuranceProvider,
    insuranceNumber: body?.insuranceNumber,
    emergencyContactName: body?.emergencyContactName,
    emergencyContactPhone: body?.emergencyContactPhone,
    bloodGroup: body?.bloodGroup,
    allergies: body?.allergies,
    conditions: body?.conditions,
  };
  if (USE_MOCK) {
    const g = globalThis as unknown as { __PATIENTS__?: Patient[] };
    const list = g.__PATIENTS__ || [];
    g.__PATIENTS__ = [doc, ...list];
    return NextResponse.json({ ok: true, data: doc }, { status: 201 });
  }
  const db = await getDb();
  const res = await db.collection('patients').insertOne({
    name: doc.name,
    gender: doc.gender,
    birthdate: doc.birthdate,
    phone: doc.phone,
    lastVisit: doc.lastVisit,
    notes: doc.notes,
    email: doc.email,
    address: doc.address,
    city: doc.city,
    country: doc.country,
    maritalStatus: doc.maritalStatus,
    occupation: doc.occupation,
    nationalId: doc.nationalId,
    insuranceProvider: doc.insuranceProvider,
    insuranceNumber: doc.insuranceNumber,
    emergencyContactName: doc.emergencyContactName,
    emergencyContactPhone: doc.emergencyContactPhone,
    bloodGroup: doc.bloodGroup,
    allergies: doc.allergies,
    conditions: doc.conditions,
  });
  return NextResponse.json({ ok: true, data: { ...doc, _id: String(res.insertedId) } }, { status: 201 });
}