import { NextResponse } from 'next/server';
import { randomUUID } from 'crypto';

type Appointment = {
  id: string;
  patientId: string;
  patientName: string;
  clinic: string;
  doctorId: string;
  doctorName: string;
  date: string;
  startTime: string;
  endTime: string;
};

const g = globalThis as unknown as { __APPOINTMENTS__?: Appointment[] };
g.__APPOINTMENTS__ = g.__APPOINTMENTS__ || [];

export async function POST(req: Request) {
  const body = await req.json();
  const patientId = String(body?.patientId || '').trim();
  const patientName = String(body?.patientName || '').trim();
  const clinic = String(body?.clinic || '').trim();
  const doctorId = String(body?.doctorId || '').trim();
  const doctorName = String(body?.doctorName || '').trim();
  const date = String(body?.date || '').trim();
  const startTime = String(body?.startTime || '').trim();
  const endTime = String(body?.endTime || '').trim();
  if (!patientId || !patientName || !clinic || !doctorId || !doctorName || !date || !startTime || !endTime) {
    return NextResponse.json({ ok: false, error: 'Missing fields' }, { status: 400 });
  }
  const id = `AP-${randomUUID().slice(0, 8)}`;
  const doc: Appointment = { id, patientId, patientName, clinic, doctorId, doctorName, date, startTime, endTime };
  g.__APPOINTMENTS__ = [doc, ...(g.__APPOINTMENTS__ || [])];
  return NextResponse.json({ ok: true, data: doc }, { status: 201 });
}