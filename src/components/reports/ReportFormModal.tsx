'use client';
import { useRef, useState } from 'react';

type Defaults = { start: string; end: string; status?: string };

export default function ReportFormModal({ open, onClose, defaults }: { open: boolean; onClose: () => void; defaults: Defaults }) {
  const [title, setTitle] = useState('Appointments report');
  const [start, setStart] = useState(defaults.start);
  const [end, setEnd] = useState(defaults.end);
  const [status, setStatus] = useState(defaults.status || '');
  const editorRef = useRef<HTMLDivElement>(null);

  function cmd(action: string, value?: string) {
    document.execCommand(action, false, value);
  }

  function save() {
    onClose();
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30">
      <div className="w-[900px] rounded-xl border border-zinc-200 bg-white p-4 shadow-lg">
        <div className="flex items-center justify-between">
          <div className="text-sm font-medium text-[#1A202C]">Create appointments report</div>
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
            <label className="text-xs text-[#4A5568]">Status filter</label>
            <select className="mt-1 w-full rounded-md border border-[#E8E8E8] px-3 py-2 text-sm" value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="">All</option>
              {['Scheduled', 'Completed', 'Cancelled', 'No-show'].map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs text-[#4A5568]">Start date</label>
            <input type="date" className="mt-1 w-full rounded-md border border-[#E8E8E8] px-3 py-2 text-sm" value={start} onChange={(e) => setStart(e.target.value)} />
          </div>
          <div>
            <label className="text-xs text-[#4A5568]">End date</label>
            <input type="date" className="mt-1 w-full rounded-md border border-[#E8E8E8] px-3 py-2 text-sm" value={end} onChange={(e) => setEnd(e.target.value)} />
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