'use client';
import { useState } from 'react';
import PatientFormModal from './PatientFormModal';

type Patient = {
  _id: string;
  name: string;
  gender?: 'Male' | 'Female' | 'Other';
  phone?: string;
  lastVisit?: string;
};

export default function PatientTable({ initial = [] as Patient[] }: { initial?: Patient[] }) {
  const [patients, setPatients] = useState<Patient[]>(initial);
  const [open, setOpen] = useState(false);
  const [edit, setEdit] = useState<Patient | null>(null);

  function onSaved(p: Patient) {
    const idx = patients.findIndex((x) => x._id === p._id);
    const next = idx >= 0 ? patients.map((x, i) => (i === idx ? { ...x, ...p } : x)) : [p, ...patients];
    next.sort((a, b) => a.name.localeCompare(b.name));
    setPatients(next);
    setEdit(null);
    setOpen(false);
  }

  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="text-sm font-medium text-[#4A5568]">Patient profiles</div>
        <button className="rounded-md bg-[#00A0D7] px-4 py-2 text-sm text-white" onClick={() => { setEdit(null); setOpen(true); }}>New patient</button>
      </div>
      <div className="mt-3 overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead>
            <tr className="text-[#4A5568]">
              <th className="px-3 py-2">Name</th>
              <th className="px-3 py-2">Gender</th>
              <th className="px-3 py-2">Phone</th>
              <th className="px-3 py-2">Last visit</th>
              <th className="px-3 py-2">Actions</th>
            </tr>
          </thead>
          <tbody className="text-[#2D3748]">
            {patients.map((p) => (
              <tr key={p._id} className="border-t border-zinc-100">
                <td className="px-3 py-2">{p.name}</td>
                <td className="px-3 py-2">{p.gender || '-'}</td>
                <td className="px-3 py-2">{p.phone || '-'}</td>
                <td className="px-3 py-2">{p.lastVisit || '-'}</td>
                <td className="px-3 py-2">
                  <button className="rounded-md border border-[#E8E8E8] px-3 py-1 text-sm hover:bg-zinc-100" onClick={() => { setEdit(p); setOpen(true); }}>Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <PatientFormModal open={open} onClose={() => setOpen(false)} onSaved={onSaved} initial={edit || undefined} />
    </div>
  );
}