'use client';
import { useMemo, useState } from 'react';

type Patient = { id: string; name: string; gender: 'Male' | 'Female' | 'Other'; age: number; date: string; clinic?: string; doctor?: string; notes?: string };
type Vitals = { temperature?: string; pulse?: string; bloodPressure?: string; respiration?: string; spo2?: string; weight?: string; height?: string };

export default function VitalSigns() {
  const prev = new Date();
  prev.setDate(prev.getDate() - 1);
  const [patients] = useState<Patient[]>([
    { id: 'PT-1001', name: 'John Carter', gender: 'Male', age: 34, date: new Date().toISOString().slice(0, 10), clinic: 'General', doctor: 'Dr. Smith' },
    { id: 'PT-1002', name: 'Emily Stone', gender: 'Female', age: 28, date: new Date().toISOString().slice(0, 10), clinic: 'Pediatrics', doctor: 'Dr. Brown' },
    { id: 'PT-1003', name: 'Michael Lee', gender: 'Male', age: 41, date: prev.toISOString().slice(0, 10), clinic: 'General', doctor: 'Dr. Smith' },
  ]);
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = useMemo(() => patients.find((p) => p.id === selectedId) || null, [patients, selectedId]);
  const [vitals, setVitals] = useState<Vitals>({});

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return patients;
    return patients.filter((p) => p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q));
  }, [patients, query]);

  function reset() {
    setVitals({});
  }

  function save() {
    setVitals({});
  }

  return (
    <div className="grid gap-6 xl:grid-cols-3">
      <div className="rounded-xl border border-zinc-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-3">
          <div className="text-sm font-medium text-[#1A202C]">Waiting list</div>
          <div className="flex items-center gap-2">
            <input className="h-9 w-48 rounded-md border border-[#E8E8E8] px-3 text-sm" placeholder="Search patient" value={query} onChange={(e) => setQuery(e.target.value)} />
          </div>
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
              {filtered.map((p) => (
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
              {filtered.length === 0 && (
                <tr>
                  <td className="px-3 py-6 text-center text-zinc-500" colSpan={5}>No patients</td>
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
          <div>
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
                <div className="text-sm font-semibold text-[#1A202C]">Vital signs</div>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-[#4A5568]">Temperature (°C)</label>
                    <input className="mt-1 w-full rounded-md border border-[#E8E8E8] px-3 py-2 text-sm" value={vitals.temperature || ''} onChange={(e) => setVitals({ ...vitals, temperature: e.target.value })} />
                  </div>
                  <div>
                    <label className="text-xs text-[#4A5568]">Pulse (bpm)</label>
                    <input className="mt-1 w-full rounded-md border border-[#E8E8E8] px-3 py-2 text-sm" value={vitals.pulse || ''} onChange={(e) => setVitals({ ...vitals, pulse: e.target.value })} />
                  </div>
                  <div>
                    <label className="text-xs text-[#4A5568]">Blood pressure (mmHg)</label>
                    <input className="mt-1 w-full rounded-md border border-[#E8E8E8] px-3 py-2 text-sm" value={vitals.bloodPressure || ''} onChange={(e) => setVitals({ ...vitals, bloodPressure: e.target.value })} />
                  </div>
                  <div>
                    <label className="text-xs text-[#4A5568]">Respiration (rpm)</label>
                    <input className="mt-1 w-full rounded-md border border-[#E8E8E8] px-3 py-2 text-sm" value={vitals.respiration || ''} onChange={(e) => setVitals({ ...vitals, respiration: e.target.value })} />
                  </div>
                  <div>
                    <label className="text-xs text-[#4A5568]">SpO2 (%)</label>
                    <input className="mt-1 w-full rounded-md border border-[#E8E8E8] px-3 py-2 text-sm" value={vitals.spo2 || ''} onChange={(e) => setVitals({ ...vitals, spo2: e.target.value })} />
                  </div>
                  <div>
                    <label className="text-xs text-[#4A5568]">Weight (kg)</label>
                    <input className="mt-1 w-full rounded-md border border-[#E8E8E8] px-3 py-2 text-sm" value={vitals.weight || ''} onChange={(e) => setVitals({ ...vitals, weight: e.target.value })} />
                  </div>
                  <div>
                    <label className="text-xs text-[#4A5568]">Height (cm)</label>
                    <input className="mt-1 w-full rounded-md border border-[#E8E8E8] px-3 py-2 text-sm" value={vitals.height || ''} onChange={(e) => setVitals({ ...vitals, height: e.target.value })} />
                  </div>
                </div>
                <div className="mt-4 flex justify-end gap-2">
                  <button className="rounded-md border border-[#E8E8E8] px-4 py-2 text-sm" onClick={reset}>Clear</button>
                  <button className="rounded-md bg-[#00A0D7] px-4 py-2 text-sm text-white" onClick={save}>Save</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}