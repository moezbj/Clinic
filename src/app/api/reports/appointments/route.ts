import { NextResponse } from 'next/server';

type ApptItem = {
  id: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  patient: string;
  status: 'Scheduled' | 'Completed' | 'Cancelled' | 'No-show';
};

type ApptReport = {
  start: string;
  end: string;
  totals: {
    scheduled: number;
    completed: number;
    cancelled: number;
    noShow: number;
  };
  items: ApptItem[];
};

const MOCK: ApptItem[] = [
  { id: 'A-1001', date: '2025-11-26', time: '09:00', patient: 'John Snow', status: 'Completed' },
  { id: 'A-1002', date: '2025-11-26', time: '11:30', patient: 'Arya Stark', status: 'Completed' },
  { id: 'A-1003', date: '2025-11-27', time: '10:00', patient: 'Sansa Stark', status: 'Scheduled' },
  { id: 'A-1004', date: '2025-11-27', time: '14:00', patient: 'Tyrion Lannister', status: 'No-show' },
  { id: 'A-1005', date: '2025-11-28', time: '13:00', patient: 'Bran Stark', status: 'Cancelled' },
  { id: 'A-1006', date: '2025-11-29', time: '15:00', patient: 'Daenerys Targaryen', status: 'Scheduled' },
];

function inRange(date: string, start: string, end: string) {
  return date >= start && date <= end;
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  const start = url.searchParams.get('start') || new Date().toISOString().slice(0, 10);
  const end = url.searchParams.get('end') || start;
  const q = (url.searchParams.get('q') || '').toLowerCase();
  const status = url.searchParams.get('status') || '';

  let items = MOCK.filter((i) => inRange(i.date, start, end));
  if (q) items = items.filter((i) => `${i.id} ${i.patient}`.toLowerCase().includes(q));
  if (status) items = items.filter((i) => i.status === status);

  const totals = items.reduce(
    (acc, i) => {
      if (i.status === 'Scheduled') acc.scheduled += 1;
      else if (i.status === 'Completed') acc.completed += 1;
      else if (i.status === 'Cancelled') acc.cancelled += 1;
      else acc.noShow += 1;
      return acc;
    },
    { scheduled: 0, completed: 0, cancelled: 0, noShow: 0 }
  );

  const report: ApptReport = { start, end, totals, items };
  return NextResponse.json({ ok: true, data: report });
}