'use client';
import { useState } from 'react';
import FormEditor from '@/components/forms/FormEditor';

type FormDoc = { id: string; title: string; category: string; contentHtml: string; createdAt: string };

export default function FormsClient({ initial }: { initial: FormDoc[] }) {
  const [forms, setForms] = useState<FormDoc[]>(initial);
  const [open, setOpen] = useState(false);

  function onSaved(f: FormDoc) {
    setForms([f, ...forms]);
    setOpen(false);
  }

  return (
    <div className="rounded-xl border border-zinc-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-3">
        <div className="text-sm font-medium text-[#1A202C]">Create and manage forms</div>
        <button className="h-9 rounded-md bg-[#00A0D7] px-4 text-sm text-white" onClick={() => setOpen(true)}>New form</button>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead>
            <tr className="bg-[#F7FAFC] text-[#4A5568]">
              <th className="px-3 py-2">Form ID</th>
              <th className="px-3 py-2">Title</th>
              <th className="px-3 py-2">Category</th>
              <th className="px-3 py-2">Created</th>
            </tr>
          </thead>
          <tbody className="text-[#2D3748]">
            {forms.map((f) => (
              <tr key={f.id} className="border-t border-zinc-100">
                <td className="px-3 py-2">{f.id}</td>
                <td className="px-3 py-2">{f.title}</td>
                <td className="px-3 py-2">{f.category}</td>
                <td className="px-3 py-2">{new Date(f.createdAt).toLocaleString()}</td>
              </tr>
            ))}
            {forms.length === 0 && (
              <tr>
                <td className="px-3 py-6 text-center text-zinc-500" colSpan={4}>No forms yet</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <FormEditor open={open} onClose={() => setOpen(false)} onSaved={onSaved} />
    </div>
  );
}