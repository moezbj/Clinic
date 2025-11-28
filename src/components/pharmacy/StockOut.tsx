'use client';
import { useState } from 'react';

type Row = { id: string; date: string; destination: string; item: string; qty: number };

export default function StockOut() {
  const [rows, setRows] = useState<Row[]>([
    { id: 'SO-2001', date: '2025-11-27', destination: 'Ward A', item: 'Paracetamol 500mg', qty: 20 },
  ]);
  const [destination, setDestination] = useState('');
  const [item, setItem] = useState('');
  const [qty, setQty] = useState(0);
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));

  function add() {
    if (!destination || !item || qty <= 0) return;
    const id = `SO-${String(rows.length + 2001)}`;
    setRows([{ id, date, destination, item, qty }, ...rows]);
    setDestination(''); setItem(''); setQty(0);
  }

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm">
        <div className="text-sm font-medium text-[#1A202C]">Stock out</div>
        <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-3">
          <div>
            <label className="text-xs text-[#4A5568]">Destination</label>
            <input className="mt-1 w-full rounded-md border border-[#E8E8E8] px-3 py-2 text-sm" value={destination} onChange={(e) => setDestination(e.target.value)} />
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
        </div>
        <div className="mt-3 flex justify-end">
          <button className="rounded-md bg-[#00A0D7] px-4 py-2 text-sm text-white" onClick={add}>Add</button>
        </div>
      </div>

      <div className="rounded-xl border border-zinc-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-3">
          <div className="text-sm font-medium text-[#1A202C]">Recent stock out</div>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="bg-[#F7FAFC] text-[#4A5568]">
                <th className="px-3 py-2">ID</th>
                <th className="px-3 py-2">Date</th>
                <th className="px-3 py-2">Destination</th>
                <th className="px-3 py-2">Item</th>
                <th className="px-3 py-2">Qty</th>
              </tr>
            </thead>
            <tbody className="text-[#2D3748]">
              {rows.map((r) => (
                <tr key={r.id} className="border-t border-zinc-100">
                  <td className="px-3 py-2">{r.id}</td>
                  <td className="px-3 py-2">{r.date}</td>
                  <td className="px-3 py-2">{r.destination}</td>
                  <td className="px-3 py-2">{r.item}</td>
                  <td className="px-3 py-2">{r.qty}</td>
                </tr>
              ))}
              {rows.length === 0 && (
                <tr>
                  <td className="px-3 py-6 text-center text-zinc-500" colSpan={5}>No transactions</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}