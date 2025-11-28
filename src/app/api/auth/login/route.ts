import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { compare, hashSync } from 'bcryptjs';
import { signToken, type Role } from '@/lib/server/auth';

const USE_MOCK = process.env.USE_MOCK_AUTH === 'true' || !process.env.MONGODB_URI;

const MOCK_USERS: Array<{ _id: string; email: string; role: Role; passwordHash: string }> = [
  { _id: 'u1', email: 'doctor@myclinic.com', role: 'Doctor', passwordHash: hashSync('test1234', 10) },
  { _id: 'u2', email: 'pharmacy@myclinic.com', role: 'Pharmacy', passwordHash: hashSync('test1234', 10) },
  { _id: 'u3', email: 'nurse@myclinic.com', role: 'Nurse', passwordHash: hashSync('test1234', 10) },
  { _id: 'u4', email: 'radiology@myclinic.com', role: 'RadiologyLab', passwordHash: hashSync('test1234', 10) },
  { _id: 'u5', email: 'secretary@myclinic.com', role: 'Secretary', passwordHash: hashSync('test1234', 10) },
];

export async function POST(req: Request) {
  const body = await req.json();
  const email = (body?.email || '').toLowerCase().trim();
  const password = body?.password || '';

  if (!email || !password) {
    return NextResponse.json({ ok: false, error: 'Missing credentials' }, { status: 400 });
  }

  if (USE_MOCK) {
    const user = MOCK_USERS.find((u) => u.email === email);
    if (!user) {
      return NextResponse.json({ ok: false, error: 'Invalid credentials' }, { status: 401 });
    }
    const valid = await compare(password, user.passwordHash);
    if (!valid) {
      return NextResponse.json({ ok: false, error: 'Invalid credentials' }, { status: 401 });
    }
    const role = user.role;
    const token = await signToken({ userId: String(user._id), email, role });
    const res = NextResponse.json({ ok: true, role });
    res.cookies.set('auth_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 7 * 24 * 60 * 60,
    });
    return res;
  }

  const db = await getDb();
  const user = await db.collection('users').findOne({ email });
  if (!user || !user.passwordHash || !user.role) {
    return NextResponse.json({ ok: false, error: 'Invalid credentials' }, { status: 401 });
  }

  const valid = await compare(password, user.passwordHash as string);
  if (!valid) {
    return NextResponse.json({ ok: false, error: 'Invalid credentials' }, { status: 401 });
  }

  const role = String(user.role) as Role;
  const token = await signToken({ userId: String(user._id), email, role });
  const res = NextResponse.json({ ok: true, role });

  res.cookies.set('auth_token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 7 * 24 * 60 * 60,
  });

  return res;
}