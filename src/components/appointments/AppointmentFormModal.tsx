'use client';
import { useEffect, useState } from 'react';

type Patient = { _id: string; name: string };
type Doctor = { _id: string; name: string; clinic?: string };

export default function AppointmentFormModal({ open, onClose, date, onCreated }: { open: boolean; onClose: () => void; date: string; onCreated: (e: { id: string; patientName: string; doctorName: string; startTime: string; endTime: string }) => void }) {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [patientId, setPatientId] = useState('');
  const [doctorId, setDoctorId] = useState('');
  const [clinic, setClinic] = useState('');
  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('10:00');

  useEffect(() => {
    if (!open) return;
    (async () => {
      const p = await fetch('/api/patients');
      const pj = await p.json();
      if (p.ok && pj.ok) setPatients((pj.data as { _id: string; name: string }[]).map((x) => ({ _id: x._id, name: x.name })));
      const d = await fetch('/api/doctors');
      const dj = await d.json();
      if (d.ok && dj.ok) setDoctors(dj.data);
    })();
  }, [open]);

  async function save() {
    const patient = patients.find((x) => x._id === patientId);
    const doctor = doctors.find((x) => x._id === doctorId);
    if (!patient || !doctor || !clinic) return;
    const res = await fetch('/api/appointments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        patientId: patient._id,
        patientName: patient.name,
        clinic,
        doctorId: doctor._id,
        doctorName: doctor.name,
        date,
        startTime,
        endTime,
      }),
    });
    const data = await res.json();
    if (res.ok && data.ok) {
      onCreated({ id: data.data.id, patientName: patient.name, doctorName: doctor.name, startTime, endTime });
      onClose();
    }
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30">
      <div className="w-[560px] rounded-xl border border-zinc-200 bg-white p-4 shadow-lg">
        <div className="text-sm font-medium text-[#1A202C]">New appointment</div>
        <div className="mt-3 grid grid-cols-2 gap-3">
          <div className="col-span-2">
            <label className="text-xs text-[#4A5568]">Patient</label>
            <select className="mt-1 w-full rounded-md border border-[#E8E8E8] px-3 py-2 text-sm" value={patientId} onChange={(e) => setPatientId(e.target.value)}>
              <option value="">Select patient</option>
              {patients.map((p) => (
                <option key={p._id} value={p._id}>{p.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs text-[#4A5568]">Clinic</label>
            <input className="mt-1 w-full rounded-md border border-[#E8E8E8] px-3 py-2 text-sm" value={clinic} onChange={(e) => setClinic(e.target.value)} />
          </div>
          <div>
            <label className="text-xs text-[#4A5568]">Doctor</label>
            <select className="mt-1 w-full rounded-md border border-[#E8E8E8] px-3 py-2 text-sm" value={doctorId} onChange={(e) => setDoctorId(e.target.value)}>
              <option value="">Select doctor</option>
              {doctors.map((d) => (
                <option key={d._id} value={d._id}>{d.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs text-[#4A5568]">Date</label>
            <input type="date" className="mt-1 w-full rounded-md border border-[#E8E8E8] px-3 py-2 text-sm" value={date} readOnly />
          </div>
          <div>
            <label className="text-xs text-[#4A5568]">Start time</label>
            <input type="time" className="mt-1 w-full rounded-md border border-[#E8E8E8] px-3 py-2 text-sm" value={startTime} onChange={(e) => setStartTime(e.target.value)} />
          </div>
          <div>
            <label className="text-xs text-[#4A5568]">End time</label>
            <input type="time" className="mt-1 w-full rounded-md border border-[#E8E8E8] px-3 py-2 text-sm" value={endTime} onChange={(e) => setEndTime(e.target.value)} />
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