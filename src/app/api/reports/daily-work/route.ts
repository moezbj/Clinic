import { NextResponse } from 'next/server';

type DailyItem = {
  id: string;
  time: string; // HH:MM
  patient: string;
  type: 'Consultation' | 'Follow-up' | 'Procedure' | 'Lab' | 'Imaging';
  status: 'Completed' | 'Cancelled' | 'No-show' | 'Scheduled';
  notes?: string;
};

type DailyReport = {
  date: string; // YYYY-MM-DD
  items: DailyItem[];
  totals: {
    scheduled: number;
    completed: number;
    cancelled: number;
    noShow: number;
  };
};

const MOCK: Record<string, DailyReport> = {
  '2025-11-27': {
    date: '2025-11-27',
    items: [
      { id: 'DW-1001', time: '09:00', patient: 'John Snow', type: 'Consultation', status: 'Completed' },
      { id: 'DW-1002', time: '10:30', patient: 'Arya Stark', type: 'Follow-up', status: 'Completed' },
      { id: 'DW-1003', time: '12:00', patient: 'Sansa Stark', type: 'Lab', status: 'Cancelled' },
      { id: 'DW-1004', time: '14:00', patient: 'Tyrion Lannister', type: 'Imaging', status: 'Scheduled' },
      { id: 'DW-1005', time: '15:30', patient: 'Bran Stark', type: 'Procedure', status: 'No-show' },
    ],
    totals: { scheduled: 1, completed: 2, cancelled: 1, noShow: 1 },
  },
};

export async function GET(req: Request) {
  const url = new URL(req.url);
  const date = url.searchParams.get('date') || new Date().toISOString().slice(0, 10);
  const report = MOCK[date] || { date, items: [], totals: { scheduled: 0, completed: 0, cancelled: 0, noShow: 0 } };
  const q = (url.searchParams.get('q') || '').toLowerCase();
  const type = url.searchParams.get('type') || '';
  const status = url.searchParams.get('status') || '';
  let items = report.items;
  if (q) items = items.filter((i) => `${i.id} ${i.patient}`.toLowerCase().includes(q));
  if (type) items = items.filter((i) => i.type === type);
  if (status) items = items.filter((i) => i.status === status);
  return NextResponse.json({ ok: true, data: { ...report, items } });
}