'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr('');
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (!res.ok || !data.ok) {
      setErr(data.error || 'Login failed');
      return;
    }
    const role = String(data.role);
    const path = role === 'Doctor' ? '/doctor' : role === 'Pharmacy' ? '/pharmacy' : role === 'Nurse' ? '/nurse' : role === 'RadiologyLab' ? '/radiologyLab' : role === 'Secretary' ? '/secretary' : '/login';
    router.replace(path);
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#80CFEB] via-[#40B8E1] to-[#02A1D7] opacity-20" />
        <div className="absolute left-[65%] top-[20%] h-[300px] w-[300px] rounded-full" style={{ background: 'radial-gradient(circle at 70% 65%, rgba(27, 173, 222, 0.6) 0%, rgba(255, 255, 255, 0.5) 100%)' }} />
        <div className="absolute left-10 bottom-10 grid grid-cols-5 gap-3 opacity-30">
          {Array.from({ length: 25 }).map((_, i) => (
            <div key={i} className="h-2.5 w-2.5 rounded-full bg-gradient-to-br from-black to-white" />
          ))}
        </div>
      </div>
      <div className="relative w-full max-w-xl bg-white shadow-lg rounded-lg p-8">
        <h1 className="text-[30px] font-bold text-[#1A202C]">Login to your account</h1>
        <form onSubmit={onSubmit} className="mt-6">
          {err && <div className="mb-4 text-sm text-red-600">{err}</div>}
          <div className="space-y-4">
            <div>
              <label className="block text-[16px] text-[#4A5568]">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-2 w-full h-[50px] rounded-[5px] border border-[#E8E8E8] px-3 text-[14px] text-[#2D3748] outline-none focus:ring-2 focus:ring-[#00A0D7]"
                placeholder="example@email.com"
              />
            </div>
            <div>
              <label className="block text-[16px] text-[#4A5568]">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-2 w-full h-[50px] rounded-[5px] border border-[#E8E8E8] px-3 text-[14px] text-[#2D3748] outline-none focus:ring-2 focus:ring-[#00A0D7]"
                placeholder="*********"
              />
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between">
            <label className="inline-flex items-center gap-2 text-[14px] text-[#2D3748]">
              <input type="checkbox" className="h-4 w-4 rounded border border-[#E8E8E8]" />
              Remember me
            </label>
            <a href="#" className="text-[14px] text-[#2D3748] hover:text-[#00A0D7]">Forgot password?</a>
          </div>
          <button type="submit" className="mt-6 w-full h-[50px] rounded-[5px] bg-[#00A0D7] text-white text-[18px] font-semibold">LOGIN</button>
          <div className="mt-6 flex items-center justify-between text-[16px]">
            <span className="text-[#8D8D8D]">No Account ?</span>
            <a href="#" className="text-[#00A0D7]">Sign up</a>
          </div>
        </form>
      </div>
    </div>
  );
}