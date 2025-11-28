import { NextResponse } from 'next/server';

type Doctor = { _id: string; name: string; clinic?: string };

const MOCK: Doctor[] = [
  { _id: 'd1', name: 'Dr. House', clinic: 'General' },
  { _id: 'd2', name: 'Dr. Grey', clinic: 'Surgery' },
  { _id: 'd3', name: 'Dr. Watson', clinic: 'Internal' },
];

export async function GET() {
  return NextResponse.json({ ok: true, data: MOCK });
}