'use client';
import { useState } from 'react';

type Row = { id: string; requestDate: string; requester: string; item: string; qty: number; status: 'Pending' | 'Approved' | 'Declined' };

export default function WaitingListOut() {
  const [rows, setRows] = useState<Row[]>([
    { id: 'WL-3001', requestDate: '2025-11-27', requester: 'Ward A', item: 'Ibuprofen 200mg', qty: 30, status: 'Pending' },
  ]);

  function updateStatus(id: string, status: Row['status']) {
    setRows(rows.map((r) => (r.id === id ? { ...r, status } : r)));
  }

  return (
    <div className="rounded-xl border border-zinc-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-3">
        <div className="text-sm font-medium text-[#1A202C]">Waiting list - stock out requests</div>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead>
            <tr className="bg-[#F7FAFC] text-[#4A5568]">
              <th className="px-3 py-2">ID</th>
              <th className="px-3 py-2">Request date</th>
              <th className="px-3 py-2">Requester</th>
              <th className="px-3 py-2">Item</th>
              <th className="px-3 py-2">Qty</th>
              <th className="px-3 py-2">Status</th>
              <th className="px-3 py-2">Actions</th>
            </tr>
          </thead>
          <tbody className="text-[#2D3748]">
            {rows.map((r) => (
              <tr key={r.id} className="border-t border-zinc-100">
                <td className="px-3 py-2">{r.id}</td>
                <td className="px-3 py-2">{r.requestDate}</td>
                <td className="px-3 py-2">{r.requester}</td>
                <td className="px-3 py-2">{r.item}</td>
                <td className="px-3 py-2">{r.qty}</td>
                <td className="px-3 py-2">
                  <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs ${
                    r.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                    r.status === 'Approved' ? 'bg-green-100 text-green-700' :
                    'bg-red-100 text-red-700'
                  }`}>{r.status}</span>
                </td>
                <td className="px-3 py-2">
                  <div className="flex gap-2">
                    <button className="rounded-md border border-[#E8E8E8] px-3 py-1 text-sm" onClick={() => updateStatus(r.id, 'Approved')}>Approve</button>
                    <button className="rounded-md border border-[#E8E8E8] px-3 py-1 text-sm" onClick={() => updateStatus(r.id, 'Declined')}>Decline</button>
                  </div>
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td className="px-3 py-6 text-center text-zinc-500" colSpan={7}>No requests</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}