'use client';
import { useState } from 'react';

type Row = { id: string; date: string; supplier: string; item: string; qty: number; unitCost: number; total: number };

export default function StockIn() {
  const [rows, setRows] = useState<Row[]>([
    { id: 'SI-1001', date: '2025-11-27', supplier: 'MedSupplies Co.', item: 'Paracetamol 500mg', qty: 50, unitCost: 3.5, total: 175 },
  ]);
  const [supplier, setSupplier] = useState('');
  const [item, setItem] = useState('');
  const [qty, setQty] = useState(0);
  const [unitCost, setUnitCost] = useState(0);
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));

  function add() {
    if (!supplier || !item || qty <= 0 || unitCost <= 0) return;
    const total = qty * unitCost;
    const id = `SI-${String(rows.length + 1001)}`;
    setRows([{ id, date, supplier, item, qty, unitCost, total }, ...rows]);
    setSupplier(''); setItem(''); setQty(0); setUnitCost(0);
  }

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm">
        <div className="text-sm font-medium text-[#1A202C]">Stock in</div>
        <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-3">
          <div>
            <label className="text-xs text-[#4A5568]">Supplier</label>
            <input className="mt-1 w-full rounded-md border border-[#E8E8E8] px-3 py-2 text-sm" value={supplier} onChange={(e) => setSupplier(e.target.value)} />
          </div>
          <div>
            <label className="text-xs text-[#4A5568]">Item</label>
            <input className="mt-1 w-full rounded-md border border-[#E8E8E8] px-3 py-2 text-sm" value={item} onChange={(e) => setItem(e.target.value)} />
          </div>
          <div>
            <label className="text-xs text-[#4A5568]">Date</label>
            <input type="date" className="mt-1 w-full rounded-md border border-[#E8E8E8] px-3 py-2 text-sm" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
          <div>
            <label className="text-xs text-[#4A5568]">Quantity</label>
            <input type="number" className="mt-1 w-full rounded-md border border-[#E8E8E8] px-3 py-2 text-sm" value={qty} onChange={(e) => setQty(Number(e.target.value))} />
          </div>
          <div>
            <label className="text-xs text-[#4A5568]">Unit cost</label>
            <input type="number" className="mt-1 w-full rounded-md border border-[#E8E8E8] px-3 py-2 text-sm" value={unitCost} onChange={(e) => setUnitCost(Number(e.target.value))} />
          </div>
        </div>
        <div className="mt-3 flex justify-end">
          <button className="rounded-md bg-[#00A0D7] px-4 py-2 text-sm text-white" onClick={add}>Add</button>
        </div>
      </div>

      <div className="rounded-xl border border-zinc-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-3">
          <div className="text-sm font-medium text-[#1A202C]">Recent stock in</div>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="bg-[#F7FAFC] text-[#4A5568]">
                <th className="px-3 py-2">ID</th>
                <th className="px-3 py-2">Date</th>
                <th className="px-3 py-2">Supplier</th>
                <th className="px-3 py-2">Item</th>
                <th className="px-3 py-2">Qty</th>
                <th className="px-3 py-2">Unit cost</th>
                <th className="px-3 py-2">Total</th>
              </tr>
            </thead>
            <tbody className="text-[#2D3748]">
              {rows.map((r) => (
                <tr key={r.id} className="border-t border-zinc-100">
                  <td className="px-3 py-2">{r.id}</td>
                  <td className="px-3 py-2">{r.date}</td>
                  <td className="px-3 py-2">{r.supplier}</td>
                  <td className="px-3 py-2">{r.item}</td>
                  <td className="px-3 py-2">{r.qty}</td>
                  <td className="px-3 py-2">${r.unitCost.toFixed(2)}</td>
                  <td className="px-3 py-2">${r.total.toFixed(2)}</td>
                </tr>
              ))}
              {rows.length === 0 && (
                <tr>
                  <td className="px-3 py-6 text-center text-zinc-500" colSpan={7}>No transactions</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}