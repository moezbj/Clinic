'use client';
import { useRef, useState } from 'react';

type FormDoc = { id: string; title: string; category: string; contentHtml: string; createdAt: string };

export default function FormEditor({ open, onClose, onSaved }: { open: boolean; onClose: () => void; onSaved: (f: FormDoc) => void }) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Consent');
  const editorRef = useRef<HTMLDivElement>(null);

  function cmd(action: string, value?: string) {
    document.execCommand(action, false, value);
  }

  async function save() {
    const html = editorRef.current?.innerHTML?.trim() || '';
    const res = await fetch('/api/forms', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ title, category, contentHtml: html }) });
    const data = await res.json();
    if (res.ok && data.ok) {
      onSaved(data.data as FormDoc);
      onClose();
    }
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30">
      <div className="w-[900px] rounded-xl border border-zinc-200 bg-white p-4 shadow-lg">
        <div className="flex items-center justify-between">
          <div className="text-sm font-medium text-[#1A202C]">Create form</div>
          <div className="flex gap-2">
            <button className="rounded-md border border-[#E8E8E8] px-3 py-1.5 text-sm" onClick={onClose}>Cancel</button>
            <button className="rounded-md bg-[#00A0D7] px-3 py-1.5 text-sm text-white" onClick={save}>Save</button>
          </div>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs text-[#4A5568]">Title</label>
            <input className="mt-1 w-full rounded-md border border-[#E8E8E8] px-3 py-2 text-sm" value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>
          <div>
            <label className="text-xs text-[#4A5568]">Category</label>
            <select className="mt-1 w-full rounded-md border border-[#E8E8E8] px-3 py-2 text-sm" value={category} onChange={(e) => setCategory(e.target.value)}>
              {['Consent', 'Instructions', 'Report', 'Template'].map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="mt-3 rounded-md border border-[#E8E8E8]">
          <div className="flex items-center gap-1 border-b border-[#E8E8E8] bg-[#F7FAFC] px-2 py-1">
            <button className="rounded px-2 py-1 text-sm hover:bg-white" onClick={() => cmd('bold')}>B</button>
            <button className="rounded px-2 py-1 text-sm italic hover:bg-white" onClick={() => cmd('italic')}>I</button>
            <button className="rounded px-2 py-1 text-sm underline hover:bg-white" onClick={() => cmd('underline')}>U</button>
            <button className="rounded px-2 py-1 text-sm hover:bg-white" onClick={() => cmd('insertUnorderedList')}>• List</button>
            <button className="rounded px-2 py-1 text-sm hover:bg-white" onClick={() => cmd('insertOrderedList')}>1. List</button>
            <button className="rounded px-2 py-1 text-sm hover:bg-white" onClick={() => cmd('formatBlock', 'h3')}>H3</button>
          </div>
          <div ref={editorRef} className="min-h-[260px] px-3 py-2 text-sm" contentEditable suppressContentEditableWarning />
        </div>
      </div>
    </div>
  );
}