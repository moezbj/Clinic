'use client';
import { useMemo, useState } from 'react';

type Row = { id: string; name: string; category: string; stock: number; min: number; value: number };

export default function ItemsBalance() {
  const [rows] = useState<Row[]>([
    { id: 'I-1001', name: 'Paracetamol 500mg', category: 'Analgesic', stock: 120, min: 40, value: 540 },
    { id: 'I-1002', name: 'Amoxicillin 500mg', category: 'Antibiotic', stock: 80, min: 30, value: 792 },
  ]);
  const totalItems = useMemo(() => rows.length, [rows]);
  const totalStock = useMemo(() => rows.reduce((s, r) => s + r.stock, 0), [rows]);
  const totalValue = useMemo(() => rows.reduce((s, r) => s + r.value, 0), [rows]);
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        <Card label="Total items" value={totalItems} accent="#00A0D7" />
        <Card label="Total stock" value={totalStock} accent="#16A34A" />
        <Card label="Total value" value={`$${totalValue.toFixed(2)}`} accent="#CA8A04" />
      </div>
      <div className="rounded-xl border border-zinc-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-3">
          <div className="text-sm font-medium text-[#1A202C]">Items balance</div>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="bg-[#F7FAFC] text-[#4A5568]">
                <th className="px-3 py-2">Item ID</th>
                <th className="px-3 py-2">Name</th>
                <th className="px-3 py-2">Category</th>
                <th className="px-3 py-2">Stock</th>
                <th className="px-3 py-2">Min</th>
                <th className="px-3 py-2">Value</th>
              </tr>
            </thead>
            <tbody className="text-[#2D3748]">
              {rows.map((r) => (
                <tr key={r.id} className="border-t border-zinc-100">
                  <td className="px-3 py-2">{r.id}</td>
                  <td className="px-3 py-2">{r.name}</td>
                  <td className="px-3 py-2">{r.category}</td>
                  <td className="px-3 py-2">{r.stock}</td>
                  <td className="px-3 py-2">{r.min}</td>
                  <td className="px-3 py-2">${r.value.toFixed(2)}</td>
                </tr>
              ))}
              {rows.length === 0 && (
                <tr>
                  <td className="px-3 py-6 text-center text-zinc-500" colSpan={6}>No items</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function Card({ label, value, accent }: { label: string; value: number | string; accent: string }) {
  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="text-sm text-[#4A5568]">{label}</div>
        <div className="h-8 w-8 rounded-md" style={{ backgroundColor: accent }} />
      </div>
      <div className="mt-2 text-2xl font-semibold text-[#1A202C]">{value}</div>
    </div>
  );
}