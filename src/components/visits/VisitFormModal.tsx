'use client';
import { useState } from 'react';

type Visit = {
  id: string;
  patient: string;
  doctor: string;
  date: string;
  status: 'Scheduled' | 'Completed' | 'Cancelled' | 'No-show';
  type: 'Consultation' | 'Follow-up' | 'Lab' | 'Imaging';
};

export default function VisitFormModal({ open, onClose, onSaved }: { open: boolean; onClose: () => void; onSaved: (v: Visit) => void }) {
  const [form, setForm] = useState<{ patient: string; doctor: string; date: string; status: Visit['status']; type: Visit['type'] }>({
    patient: '',
    doctor: '',
    date: '',
    status: 'Scheduled',
    type: 'Consultation',
  });

  async function save() {
    const res = await fetch('/api/visits', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    if (res.ok && data.ok) {
      onSaved(data.data as Visit);
      onClose();
    }
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30">
      <div className="w-[520px] rounded-xl border border-zinc-200 bg-white p-4 shadow-lg">
        <div className="text-sm font-medium text-[#1A202C]">New visit</div>
        <div className="mt-3 grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs text-[#4A5568]">Patient</label>
            <input className="mt-1 w-full rounded-md border border-[#E8E8E8] px-3 py-2 text-sm" value={form.patient} onChange={(e) => setForm({ ...form, patient: e.target.value })} />
          </div>
          <div>
            <label className="text-xs text-[#4A5568]">Doctor</label>
            <input className="mt-1 w-full rounded-md border border-[#E8E8E8] px-3 py-2 text-sm" value={form.doctor} onChange={(e) => setForm({ ...form, doctor: e.target.value })} />
          </div>
          <div>
            <label className="text-xs text-[#4A5568]">Date</label>
            <input type="date" className="mt-1 w-full rounded-md border border-[#E8E8E8] px-3 py-2 text-sm" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
          </div>
          <div>
            <label className="text-xs text-[#4A5568]">Status</label>
            <select className="mt-1 w-full rounded-md border border-[#E8E8E8] px-3 py-2 text-sm" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as Visit['status'] })}>
              {['Scheduled', 'Completed', 'Cancelled', 'No-show'].map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
          <div className="col-span-2">
            <label className="text-xs text-[#4A5568]">Type</label>
            <select className="mt-1 w-full rounded-md border border-[#E8E8E8] px-3 py-2 text-sm" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as Visit['type'] })}>
              {['Consultation', 'Follow-up', 'Lab', 'Imaging'].map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="mt-4 flex justify-end gap-2">
          <button className="rounded-md border border-[#E8E8E8] px-4 py-2 text-sm" onClick={onClose}>Cancel</button>
          <button className="rounded-md bg-[#00A0D7] px-4 py-2 text-sm text-white" onClick={save}>Save</button>
        </div>
      </div>
    </div>
  );
}