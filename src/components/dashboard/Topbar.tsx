'use client';
import { useState } from 'react';
import { usePathname } from 'next/navigation';

export default function Topbar({ title }: { title: string }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const seg = pathname.split('/').filter(Boolean)[0] || '';

  async function logout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    window.location.href = '/login';
  }

  return (
    <div className="flex items-center justify-between border-b border-zinc-200 bg-white px-6 py-4">
      <h1 className="text-xl font-semibold text-[#1A202C]">{title}</h1>
      <div className="relative flex items-center gap-3">
        <input className="h-10 w-64 rounded-md border border-[#E8E8E8] px-3 text-sm outline-none focus:ring-2 focus:ring-[#00A0D7]" placeholder="Search" />
        <button
          type="button"
          aria-haspopup="menu"
          aria-expanded={open}
          className="h-9 w-9 rounded-full bg-[#00A0D7]/20 ring-0"
          onClick={() => setOpen((o) => !o)}
        />
        {open && (
          <div className="absolute right-0 top-12 z-50 w-40 rounded-md border border-zinc-200 bg-white shadow-lg">
            <a href={`/${seg}/settings`} className="block px-3 py-2 text-sm text-zinc-700 hover:bg-zinc-100">Settings</a>
            <button className="block w-full px-3 py-2 text-left text-sm text-red-600 hover:bg-zinc-100" onClick={logout}>Logout</button>
          </div>
        )}
      </div>
    </div>
  );
}