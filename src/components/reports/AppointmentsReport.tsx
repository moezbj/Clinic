'use client';
import { useEffect, useMemo, useState } from 'react';
import ReportFormModal from './ReportFormModal';

type ApptItem = { id: string; date: string; time: string; patient: string; status: 'Scheduled' | 'Completed' | 'Cancelled' | 'No-show' };

export default function AppointmentsReport({ initialStart, initialEnd }: { initialStart: string; initialEnd: string }) {
  const [start, setStart] = useState(initialStart);
  const [end, setEnd] = useState(initialEnd);
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('');
  const [items, setItems] = useState<ApptItem[]>([]);
  const [totals, setTotals] = useState({ scheduled: 0, completed: 0, cancelled: 0, noShow: 0 });
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  async function load() {
    setLoading(true);
    const params = new URLSearchParams({ start, end });
    if (q) params.set('q', q);
    if (status) params.set('status', status);
    const res = await fetch(`/api/reports/appointments?${params.toString()}`);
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
  }, [start, end, q, status]);

  const totalCount = useMemo(() => items.length, [items]);

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm">
        <div className="flex flex-wrap items-center gap-2">
          <input type="date" className="h-9 rounded-md border border-[#E8E8E8] px-2 text-sm" value={start} onChange={(e) => setStart(e.target.value)} />
          <span className="text-sm text-[#4A5568]">to</span>
          <input type="date" className="h-9 rounded-md border border-[#E8E8E8] px-2 text-sm" value={end} onChange={(e) => setEnd(e.target.value)} />
          <input className="h-9 w-56 rounded-md border border-[#E8E8E8] px-3 text-sm" placeholder="Search patient or ID" value={q} onChange={(e) => setQ(e.target.value)} />
          <select className="h-9 rounded-md border border-[#E8E8E8] px-2 text-sm" value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">Status</option>
            {['Scheduled', 'Completed', 'Cancelled', 'No-show'].map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
          <button className="h-9 rounded-md border border-[#E8E8E8] px-4 text-sm">Export CSV</button>
          <button className="h-9 rounded-md bg-[#00A0D7] px-4 text-sm text-white" onClick={() => setOpen(true)}>Create report</button>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-4">
          <Stat label="Scheduled" value={totals.scheduled} accent="#00A0D7" />
          <Stat label="Completed" value={totals.completed} accent="#16A34A" />
          <Stat label="Cancelled" value={totals.cancelled} accent="#DC2626" />
          <Stat label="No-show" value={totals.noShow} accent="#CA8A04" />
        </div>
      </div>
      <ReportFormModal open={open} onClose={() => setOpen(false)} defaults={{ start, end, status }} />

      <div className="rounded-xl border border-zinc-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-3">
          <div className="text-sm font-medium text-[#1A202C]">Appointments ({totalCount})</div>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="bg-[#F7FAFC] text-[#4A5568]">
                <th className="px-3 py-2">Date</th>
                <th className="px-3 py-2">Time</th>
                <th className="px-3 py-2">Patient</th>
                <th className="px-3 py-2">Status</th>
              </tr>
            </thead>
            <tbody className="text-[#2D3748]">
              {loading && (
                <tr>
                  <td className="px-3 py-6 text-center text-zinc-500" colSpan={4}>Loading...</td>
                </tr>
              )}
              {!loading && items.map((i) => (
                <tr key={i.id} className="border-t border-zinc-100">
                  <td className="px-3 py-2">{i.date}</td>
                  <td className="px-3 py-2">{i.time}</td>
                  <td className="px-3 py-2">{i.patient}</td>
                  <td className="px-3 py-2">
                    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs ${
                      i.status === 'Scheduled' ? 'bg-[#00A0D7]/10 text-[#00A0D7]' :
                      i.status === 'Completed' ? 'bg-green-100 text-green-700' :
                      i.status === 'Cancelled' ? 'bg-red-100 text-red-700' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>{i.status}</span>
                  </td>
                </tr>
              ))}
              {!loading && items.length === 0 && (
                <tr>
                  <td className="px-3 py-6 text-center text-zinc-500" colSpan={4}>No items</td>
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