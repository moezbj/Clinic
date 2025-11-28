'use client';
import { useMemo, useState } from 'react';

type Patient = { id: string; name: string; gender: 'Male' | 'Female' | 'Other'; age: number; date: string; clinic?: string; doctor?: string };
type Vaccination = { vaccine?: string; dose?: string; batch?: string; date?: string; site?: string; notes?: string };

export default function Vaccine() {
  const prev = new Date();
  prev.setDate(prev.getDate() - 1);
  const [patients] = useState<Patient[]>([
    { id: 'PT-2001', name: 'Alice Johnson', gender: 'Female', age: 22, date: new Date().toISOString().slice(0, 10), clinic: 'Immunization', doctor: 'Dr. White' },
    { id: 'PT-2002', name: 'Robert King', gender: 'Male', age: 45, date: new Date().toISOString().slice(0, 10), clinic: 'General', doctor: 'Dr. Smith' },
    { id: 'PT-2003', name: 'Sara Ahmed', gender: 'Female', age: 30, date: prev.toISOString().slice(0, 10), clinic: 'General', doctor: 'Dr. Brown' },
  ]);
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = useMemo(() => patients.find((p) => p.id === selectedId) || null, [patients, selectedId]);
  const [vacc, setVacc] = useState<Vaccination>({ date: new Date().toISOString().slice(0, 10) });

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return patients;
    return patients.filter((p) => p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q));
  }, [patients, query]);

  function reset() {
    setVacc({ date: new Date().toISOString().slice(0, 10) });
  }

  function save() {
    setVacc({ date: new Date().toISOString().slice(0, 10) });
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
                <div className="text-sm font-semibold text-[#1A202C]">Vaccination</div>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-[#4A5568]">Vaccine</label>
                    <input className="mt-1 w-full rounded-md border border-[#E8E8E8] px-3 py-2 text-sm" value={vacc.vaccine || ''} onChange={(e) => setVacc({ ...vacc, vaccine: e.target.value })} />
                  </div>
                  <div>
                    <label className="text-xs text-[#4A5568]">Dose</label>
                    <select className="mt-1 w-full rounded-md border border-[#E8E8E8] px-3 py-2 text-sm" value={vacc.dose || ''} onChange={(e) => setVacc({ ...vacc, dose: e.target.value })}>
                      <option value=""></option>
                      <option value="1st">1st</option>
                      <option value="2nd">2nd</option>
                      <option value="Booster">Booster</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs text-[#4A5568]">Batch number</label>
                    <input className="mt-1 w-full rounded-md border border-[#E8E8E8] px-3 py-2 text-sm" value={vacc.batch || ''} onChange={(e) => setVacc({ ...vacc, batch: e.target.value })} />
                  </div>
                  <div>
                    <label className="text-xs text-[#4A5568]">Date</label>
                    <input type="date" className="mt-1 w-full rounded-md border border-[#E8E8E8] px-3 py-2 text-sm" value={vacc.date || ''} onChange={(e) => setVacc({ ...vacc, date: e.target.value })} />
                  </div>
                  <div>
                    <label className="text-xs text-[#4A5568]">Site</label>
                    <select className="mt-1 w-full rounded-md border border-[#E8E8E8] px-3 py-2 text-sm" value={vacc.site || ''} onChange={(e) => setVacc({ ...vacc, site: e.target.value })}>
                      <option value=""></option>
                      <option value="Left arm">Left arm</option>
                      <option value="Right arm">Right arm</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div className="col-span-2">
                    <label className="text-xs text-[#4A5568]">Notes</label>
                    <textarea className="mt-1 w-full rounded-md border border-[#E8E8E8] px-3 py-2 text-sm" rows={3} value={vacc.notes || ''} onChange={(e) => setVacc({ ...vacc, notes: e.target.value })} />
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