'use client';
import { useMemo, useState } from 'react';

type Patient = { id: string; name: string; gender: 'Male' | 'Female' | 'Other'; age: number; date: string; clinic?: string; doctor?: string };

export default function TodayList() {
  const today = new Date().toISOString().slice(0, 10);
  const [patients] = useState<Patient[]>([
    { id: 'PT-3001', name: 'Noah Clark', gender: 'Male', age: 37, date: today, clinic: 'General', doctor: 'Dr. Smith' },
    { id: 'PT-3002', name: 'Olivia Green', gender: 'Female', age: 29, date: today, clinic: 'Immunization', doctor: 'Dr. White' },
    (() => { const d = new Date(today); d.setDate(d.getDate() - 1); return { id: 'PT-3003', name: 'Liam Davis', gender: 'Male', age: 50, date: d.toISOString().slice(0, 10), clinic: 'General', doctor: 'Dr. Brown' }; })(),
  ]);
  const onlyToday = useMemo(() => patients.filter((p) => p.date === today), [patients, today]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = useMemo(() => onlyToday.find((p) => p.id === selectedId) || null, [onlyToday, selectedId]);

  return (
    <div className="grid gap-6 xl:grid-cols-3">
      <div className="rounded-xl border border-zinc-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-3">
          <div className="text-sm font-medium text-[#1A202C]">Today list</div>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="bg-[#F7FAFC] text-[#4A5568]">
                <th className="px-3 py-2">Patient</th>
                <th className="px-3 py-2">Clinic</th>
                <th className="px-3 py-2">Doctor</th>
                <th className="px-3 py-2">Date</th>
                <th className="px-3 py-2">Action</th>
              </tr>
            </thead>
            <tbody className="text-[#2D3748]">
              {onlyToday.map((p) => (
                <tr key={p.id} className="border-t border-zinc-100">
                  <td className="px-3 py-2">
                    <div className="font-medium">{p.name}</div>
                    <div className="text-xs text-zinc-500">{p.id}</div>
                  </td>
                  <td className="px-3 py-2">{p.clinic || '-'}</td>
                  <td className="px-3 py-2">{p.doctor || '-'}</td>
                  <td className="px-3 py-2">{p.date}</td>
                  <td className="px-3 py-2">
                    <button className="h-8 w-8 rounded-md border border-[#E8E8E8] text-xl" title="Open" onClick={() => setSelectedId(p.id)}>+</button>
                  </td>
                </tr>
              ))}
              {onlyToday.length === 0 && (
                <tr>
                  <td className="px-3 py-6 text-center text-zinc-500" colSpan={5}>No patients today</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="xl:col-span-2 rounded-xl border border-zinc-200 bg-white p-4 shadow-sm">
        {!selected && (
          <div className="flex h-full items-center justify-center text-zinc-500">Select a patient from the list</div>
        )}
        {selected && (
          <div className="grid grid-cols-3 gap-4">
            <div className="rounded-lg border border-zinc-200 bg-[#F7FAFC] p-4">
              <div className="text-sm font-semibold text-[#1A202C]">Patient information</div>
              <div className="mt-3 text-sm text-[#2D3748]">Name: {selected.name}</div>
              <div className="text-sm text-[#2D3748]">ID: {selected.id}</div>
              <div className="text-sm text-[#2D3748]">Gender: {selected.gender}</div>
              <div className="text-sm text-[#2D3748]">Age: {selected.age}</div>
              <div className="text-sm text-[#2D3748]">Clinic: {selected.clinic || '-'}</div>
              <div className="text-sm text-[#2D3748]">Doctor: {selected.doctor || '-'}</div>
              <div className="text-sm text-[#2D3748]">Date: {selected.date}</div>
            </div>
            <div className="col-span-2 rounded-lg border border-zinc-200 bg-white p-4">
              <div className="text-sm font-semibold text-[#1A202C]">Details</div>
              <div className="mt-2 text-sm text-[#2D3748]">No actions for today list</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}