'use client';
import { useState } from 'react';

type PatientForm = {
  _id?: string;
  name: string;
  gender?: 'Male' | 'Female' | 'Other';
  birthdate?: string;
  phone?: string;
  notes?: string;
  email?: string;
  address?: string;
  city?: string;
  country?: string;
  maritalStatus?: 'Single' | 'Married' | 'Divorced' | 'Widowed';
  occupation?: string;
  nationalId?: string;
  insuranceProvider?: string;
  insuranceNumber?: string;
  emergencyContactName?: string;
  emergencyContactPhone?: string;
  bloodGroup?: 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';
  allergies?: string;
  conditions?: string;
};

type SavedPatient = {
  _id: string;
  name: string;
  gender?: 'Male' | 'Female' | 'Other';
  birthdate?: string;
  phone?: string;
  lastVisit?: string;
  notes?: string;
  email?: string;
  address?: string;
  city?: string;
  country?: string;
  maritalStatus?: 'Single' | 'Married' | 'Divorced' | 'Widowed';
  occupation?: string;
  nationalId?: string;
  insuranceProvider?: string;
  insuranceNumber?: string;
  emergencyContactName?: string;
  emergencyContactPhone?: string;
  bloodGroup?: 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';
  allergies?: string;
  conditions?: string;
};

export default function PatientFormModal({ open, onClose, onSaved, initial }: { open: boolean; onClose: () => void; onSaved: (p: SavedPatient) => void; initial?: PatientForm }) {
  const [form, setForm] = useState<PatientForm>(initial || { name: '' });

  async function save() {
    const payload = { ...form };
    if (form._id) {
      const res = await fetch(`/api/patients/${form._id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      const data = await res.json();
      if (res.ok && data.ok) {
        onSaved(data.data as SavedPatient);
        onClose();
      }
      return;
    }
    const res = await fetch('/api/patients', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    const data = await res.json();
    if (res.ok && data.ok) {
      onSaved(data.data as SavedPatient);
      onClose();
    }
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30" key={initial?._id || 'new'}>
      <div className="w-full max-w-3xl rounded-xl border border-zinc-200 bg-white p-6 shadow-lg">
        <div className="text-lg font-semibold text-[#1A202C]">{form._id ? 'Update patient' : 'Create patient'}</div>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="text-sm text-[#4A5568]">Name</label>
            <input className="mt-1 w-full rounded-md border border-[#E8E8E8] px-3 py-2 text-sm" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div>
            <label className="text-sm text-[#4A5568]">Gender</label>
            <select className="mt-1 w-full rounded-md border border-[#E8E8E8] px-3 py-2 text-sm" value={form.gender || ''} onChange={(e) => setForm({ ...form, gender: e.target.value as typeof form.gender })}>
              <option value="">Select</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div>
            <label className="text-sm text-[#4A5568]">Birthdate</label>
            <input type="date" className="mt-1 w-full rounded-md border border-[#E8E8E8] px-3 py-2 text-sm" value={form.birthdate || ''} onChange={(e) => setForm({ ...form, birthdate: e.target.value })} />
          </div>
          <div>
            <label className="text-sm text-[#4A5568]">Phone</label>
            <input className="mt-1 w-full rounded-md border border-[#E8E8E8] px-3 py-2 text-sm" value={form.phone || ''} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          </div>
          <div>
            <label className="text-sm text-[#4A5568]">Email</label>
            <input type="email" className="mt-1 w-full rounded-md border border-[#E8E8E8] px-3 py-2 text-sm" value={form.email || ''} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>
          <div>
            <label className="text-sm text-[#4A5568]">Address</label>
            <input className="mt-1 w-full rounded-md border border-[#E8E8E8] px-3 py-2 text-sm" value={form.address || ''} onChange={(e) => setForm({ ...form, address: e.target.value })} />
          </div>
          <div>
            <label className="text-sm text-[#4A5568]">City</label>
            <input className="mt-1 w-full rounded-md border border-[#E8E8E8] px-3 py-2 text-sm" value={form.city || ''} onChange={(e) => setForm({ ...form, city: e.target.value })} />
          </div>
          <div>
            <label className="text-sm text-[#4A5568]">Country</label>
            <input className="mt-1 w-full rounded-md border border-[#E8E8E8] px-3 py-2 text-sm" value={form.country || ''} onChange={(e) => setForm({ ...form, country: e.target.value })} />
          </div>
          <div>
            <label className="text-sm text-[#4A5568]">Marital status</label>
            <select className="mt-1 w-full rounded-md border border-[#E8E8E8] px-3 py-2 text-sm" value={form.maritalStatus || ''} onChange={(e) => setForm({ ...form, maritalStatus: e.target.value as typeof form.maritalStatus })}>
              <option value="">Select</option>
              <option value="Single">Single</option>
              <option value="Married">Married</option>
              <option value="Divorced">Divorced</option>
              <option value="Widowed">Widowed</option>
            </select>
          </div>
          <div>
            <label className="text-sm text-[#4A5568]">Occupation</label>
            <input className="mt-1 w-full rounded-md border border-[#E8E8E8] px-3 py-2 text-sm" value={form.occupation || ''} onChange={(e) => setForm({ ...form, occupation: e.target.value })} />
          </div>
          <div>
            <label className="text-sm text-[#4A5568]">National ID</label>
            <input className="mt-1 w-full rounded-md border border-[#E8E8E8] px-3 py-2 text-sm" value={form.nationalId || ''} onChange={(e) => setForm({ ...form, nationalId: e.target.value })} />
          </div>
          <div>
            <label className="text-sm text-[#4A5568]">Insurance provider</label>
            <input className="mt-1 w-full rounded-md border border-[#E8E8E8] px-3 py-2 text-sm" value={form.insuranceProvider || ''} onChange={(e) => setForm({ ...form, insuranceProvider: e.target.value })} />
          </div>
          <div>
            <label className="text-sm text-[#4A5568]">Insurance number</label>
            <input className="mt-1 w-full rounded-md border border-[#E8E8E8] px-3 py-2 text-sm" value={form.insuranceNumber || ''} onChange={(e) => setForm({ ...form, insuranceNumber: e.target.value })} />
          </div>
          <div>
            <label className="text-sm text-[#4A5568]">Emergency contact name</label>
            <input className="mt-1 w-full rounded-md border border-[#E8E8E8] px-3 py-2 text-sm" value={form.emergencyContactName || ''} onChange={(e) => setForm({ ...form, emergencyContactName: e.target.value })} />
          </div>
          <div>
            <label className="text-sm text-[#4A5568]">Emergency contact phone</label>
            <input className="mt-1 w-full rounded-md border border-[#E8E8E8] px-3 py-2 text-sm" value={form.emergencyContactPhone || ''} onChange={(e) => setForm({ ...form, emergencyContactPhone: e.target.value })} />
          </div>
          <div>
            <label className="text-sm text-[#4A5568]">Blood group</label>
            <select className="mt-1 w-full rounded-md border border-[#E8E8E8] px-3 py-2 text-sm" value={form.bloodGroup || ''} onChange={(e) => setForm({ ...form, bloodGroup: e.target.value as typeof form.bloodGroup })}>
              {['', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map((b) => (<option key={b} value={b}>{b || 'Select'}</option>))}
            </select>
          </div>
          <div className="md:col-span-2">
            <label className="text-sm text-[#4A5568]">Allergies</label>
            <textarea className="mt-1 w-full rounded-md border border-[#E8E8E8] px-3 py-2 text-sm" rows={2} value={form.allergies || ''} onChange={(e) => setForm({ ...form, allergies: e.target.value })} />
          </div>
          <div className="md:col-span-2">
            <label className="text-sm text-[#4A5568]">Chronic conditions</label>
            <textarea className="mt-1 w-full rounded-md border border-[#E8E8E8] px-3 py-2 text-sm" rows={2} value={form.conditions || ''} onChange={(e) => setForm({ ...form, conditions: e.target.value })} />
          </div>
          <div className="md:col-span-2">
            <label className="text-sm text-[#4A5568]">Notes</label>
            <textarea className="mt-1 w-full rounded-md border border-[#E8E8E8] px-3 py-2 text-sm" rows={3} value={form.notes || ''} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
          </div>
        </div>
        <div className="mt-6 flex justify-end gap-2">
          <button className="rounded-md border border-[#E8E8E8] px-4 py-2 text-sm" onClick={onClose}>Cancel</button>
          <button className="rounded-md bg-[#00A0D7] px-4 py-2 text-sm text-white" onClick={save}>{form._id ? 'Update' : 'Create'}</button>
        </div>
      </div>
    </div>
  );
}