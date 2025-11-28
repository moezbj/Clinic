'use client';
import { useState } from 'react';

type Item = { id: string; name: string; category: string; unit: string; price: number; stock: number };

export default function Definitions({ initial = [] as Item[] }: { initial?: Item[] }) {
  const [q, setQ] = useState('');
  const [category, setCategory] = useState('');
  const [items] = useState<Item[]>(initial.length ? initial : [
    { id: 'I-1001', name: 'Paracetamol 500mg', category: 'Analgesic', unit: 'Box', price: 4.5, stock: 120 },
    { id: 'I-1002', name: 'Amoxicillin 500mg', category: 'Antibiotic', unit: 'Box', price: 9.9, stock: 80 },
    { id: 'I-1003', name: 'Ibuprofen 200mg', category: 'NSAID', unit: 'Box', price: 6.0, stock: 140 },
  ]);
  const filtered = items.filter((it) => (q ? `${it.id} ${it.name}`.toLowerCase().includes(q.toLowerCase()) : true) && (category ? it.category === category : true));
  return (
    <div className="rounded-xl border border-zinc-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-3">
        <div className="text-sm font-medium text-[#1A202C]">Pharmacy definitions</div>
        <div className="flex items-center gap-2">
          <input className="h-9 w-56 rounded-md border border-[#E8E8E8] px-3 text-sm" placeholder="Search" value={q} onChange={(e) => setQ(e.target.value)} />
          <select className="h-9 rounded-md border border-[#E8E8E8] px-2 text-sm" value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="">Category</option>
            {['Analgesic', 'Antibiotic', 'NSAID'].map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <button className="h-9 rounded-md bg-[#00A0D7] px-4 text-sm text-white">New item</button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead>
            <tr className="bg-[#F7FAFC] text-[#4A5568]">
              <th className="px-3 py-2">Item ID</th>
              <th className="px-3 py-2">Name</th>
              <th className="px-3 py-2">Category</th>
              <th className="px-3 py-2">Unit</th>
              <th className="px-3 py-2">Price</th>
              <th className="px-3 py-2">Stock</th>
            </tr>
          </thead>
          <tbody className="text-[#2D3748]">
            {filtered.map((it) => (
              <tr key={it.id} className="border-t border-zinc-100">
                <td className="px-3 py-2">{it.id}</td>
                <td className="px-3 py-2">{it.name}</td>
                <td className="px-3 py-2">{it.category}</td>
                <td className="px-3 py-2">{it.unit}</td>
                <td className="px-3 py-2">${it.price.toFixed(2)}</td>
                <td className="px-3 py-2">{it.stock}</td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td className="px-3 py-6 text-center text-zinc-500" colSpan={6}>No items</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}