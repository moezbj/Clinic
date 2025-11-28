'use client';
import { useMemo, useState } from 'react';
import VisitFormModal from './VisitFormModal';

type Visit = {
  id: string;
  patient: string;
  doctor: string;
  date: string;
  status: 'Scheduled' | 'Completed' | 'Cancelled' | 'No-show';
  type: 'Consultation' | 'Follow-up' | 'Lab' | 'Imaging';
};

export default function VisitTable({ initial = [] as Visit[] }: { initial?: Visit[] }) {
  const [visits, setVisits] = useState<Visit[]>(initial);
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('');
  const [type, setType] = useState('');
  const [date, setDate] = useState('');

  const filtered = useMemo(() => {
    let data = visits;
    const qq = q.trim().toLowerCase();
    if (qq) data = data.filter((v) => `${v.id} ${v.patient} ${v.doctor}`.toLowerCase().includes(qq));
    if (status) data = data.filter((v) => v.status === status);
    if (type) data = data.filter((v) => v.type === type);
    if (date) data = data.filter((v) => v.date === date);
    return data;
  }, [visits, q, status, type, date]);

  function onSaved(v: Visit) {
    const idx = visits.findIndex((x) => x.id === v.id);
    const next = idx >= 0 ? visits.map((x, i) => (i === idx ? { ...x, ...v } : x)) : [v, ...visits];
    setVisits(next);
    setOpen(false);
  }

  return (
    <div className="rounded-xl border border-zinc-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-3">
        <div className="text-sm font-medium text-[#1A202C]">Clinic visits</div>
        <div className="flex items-center gap-2">
          <input className="h-9 w-56 rounded-md border border-[#E8E8E8] px-3 text-sm" placeholder="Search" value={q} onChange={(e) => setQ(e.target.value)} />
          <select className="h-9 rounded-md border border-[#E8E8E8] px-2 text-sm" value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">Status</option>
            {['Scheduled', 'Completed', 'Cancelled', 'No-show'].map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <select className="h-9 rounded-md border border-[#E8E8E8] px-2 text-sm" value={type} onChange={(e) => setType(e.target.value)}>
            <option value="">Type</option>
            {['Consultation', 'Follow-up', 'Lab', 'Imaging'].map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
          <input type="date" className="h-9 rounded-md border border-[#E8E8E8] px-2 text-sm" value={date} onChange={(e) => setDate(e.target.value)} />
          <button className="h-9 rounded-md bg-[#00A0D7] px-4 text-sm text-white" onClick={() => setOpen(true)}>New visit</button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead>
            <tr className="bg-[#F7FAFC] text-[#4A5568]">
              <th className="px-3 py-2">Visit ID</th>
              <th className="px-3 py-2">Patient</th>
              <th className="px-3 py-2">Doctor</th>
              <th className="px-3 py-2">Date</th>
              <th className="px-3 py-2">Status</th>
              <th className="px-3 py-2">Type</th>
            </tr>
          </thead>
          <tbody className="text-[#2D3748]">
            {filtered.map((v) => (
              <tr key={v.id} className="border-t border-zinc-100">
                <td className="px-3 py-2">{v.id}</td>
                <td className="px-3 py-2">{v.patient}</td>
                <td className="px-3 py-2">{v.doctor}</td>
                <td className="px-3 py-2">{v.date}</td>
                <td className="px-3 py-2">
                  <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs ${
                    v.status === 'Scheduled' ? 'bg-[#00A0D7]/10 text-[#00A0D7]' :
                    v.status === 'Completed' ? 'bg-green-100 text-green-700' :
                    v.status === 'Cancelled' ? 'bg-red-100 text-red-700' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>{v.status}</span>
                </td>
                <td className="px-3 py-2">{v.type}</td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td className="px-3 py-6 text-center text-zinc-500" colSpan={6}>No visits found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <VisitFormModal open={open} onClose={() => setOpen(false)} onSaved={onSaved} />
    </div>
  );
}