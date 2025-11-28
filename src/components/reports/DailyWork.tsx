'use client';
import { useEffect, useMemo, useState } from 'react';

type Item = {
  id: string;
  time: string;
  patient: string;
  type: 'Consultation' | 'Follow-up' | 'Procedure' | 'Lab' | 'Imaging';
  status: 'Completed' | 'Cancelled' | 'No-show' | 'Scheduled';
  notes?: string;
};

export default function DailyWork({ initialDate }: { initialDate: string }) {
  const [date, setDate] = useState(initialDate);
  const [loading, setLoading] = useState(false);
  const [items, setItems] = useState<Item[]>([]);
  const [totals, setTotals] = useState({ scheduled: 0, completed: 0, cancelled: 0, noShow: 0 });
  const [q, setQ] = useState('');
  const [type, setType] = useState('');
  const [status, setStatus] = useState('');

  async function load() {
    setLoading(true);
    const params = new URLSearchParams({ date });
    if (q) params.set('q', q);
    if (type) params.set('type', type);
    if (status) params.set('status', status);
    const res = await fetch(`/api/reports/daily-work?${params.toString()}`);
    const json = await res.json();
    if (res.ok && json.ok) {
      setItems(json.data.items);
      setTotals(json.data.totals);
    }
    setLoading(false);
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [date, q, type, status]);

  const totalCount = useMemo(() => items.length, [items]);

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm">
        <div className="flex flex-wrap items-center gap-2">
          <input type="date" className="h-9 rounded-md border border-[#E8E8E8] px-2 text-sm" value={date} onChange={(e) => setDate(e.target.value)} />
          <input className="h-9 w-56 rounded-md border border-[#E8E8E8] px-3 text-sm" placeholder="Search patient or ID" value={q} onChange={(e) => setQ(e.target.value)} />
          <select className="h-9 rounded-md border border-[#E8E8E8] px-2 text-sm" value={type} onChange={(e) => setType(e.target.value)}>
            <option value="">Type</option>
            {['Consultation', 'Follow-up', 'Procedure', 'Lab', 'Imaging'].map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
          <select className="h-9 rounded-md border border-[#E8E8E8] px-2 text-sm" value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">Status</option>
            {['Scheduled', 'Completed', 'Cancelled', 'No-show'].map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-4">
          <Stat label="Scheduled" value={totals.scheduled} accent="#00A0D7" />
          <Stat label="Completed" value={totals.completed} accent="#16A34A" />
          <Stat label="Cancelled" value={totals.cancelled} accent="#DC2626" />
          <Stat label="No-show" value={totals.noShow} accent="#CA8A04" />
        </div>
      </div>

      <div className="rounded-xl border border-zinc-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-3">
          <div className="text-sm font-medium text-[#1A202C]">Daily work ({totalCount})</div>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="bg-[#F7FAFC] text-[#4A5568]">
                <th className="px-3 py-2">Time</th>
                <th className="px-3 py-2">Patient</th>
                <th className="px-3 py-2">Type</th>
                <th className="px-3 py-2">Status</th>
                <th className="px-3 py-2">Notes</th>
              </tr>
            </thead>
            <tbody className="text-[#2D3748]">
              {loading && (
                <tr>
                  <td className="px-3 py-6 text-center text-zinc-500" colSpan={5}>Loading...</td>
                </tr>
              )}
              {!loading && items.map((i) => (
                <tr key={i.id} className="border-t border-zinc-100">
                  <td className="px-3 py-2">{i.time}</td>
                  <td className="px-3 py-2">{i.patient}</td>
                  <td className="px-3 py-2">{i.type}</td>
                  <td className="px-3 py-2">
                    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs ${
                      i.status === 'Scheduled' ? 'bg-[#00A0D7]/10 text-[#00A0D7]' :
                      i.status === 'Completed' ? 'bg-green-100 text-green-700' :
                      i.status === 'Cancelled' ? 'bg-red-100 text-red-700' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>{i.status}</span>
                  </td>
                  <td className="px-3 py-2">{i.notes || '-'}</td>
                </tr>
              ))}
              {!loading && items.length === 0 && (
                <tr>
                  <td className="px-3 py-6 text-center text-zinc-500" colSpan={5}>No items</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value, accent }: { label: string; value: number; accent: string }) {
  return (
    <div className="rounded-lg border border-zinc-200 bg-white p-4">
      <div className="flex items-center justify-between">
        <div className="text-sm text-[#4A5568]">{label}</div>
        <div className="h-8 w-8 rounded-md" style={{ backgroundColor: accent }} />
      </div>
      <div className="mt-2 text-2xl font-semibold text-[#1A202C]">{value}</div>
    </div>
  );
}