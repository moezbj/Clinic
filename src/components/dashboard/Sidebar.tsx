'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useMemo } from 'react';

type NavItem = { label: string; href: string };

function getRole(pathname: string): 'doctor' | 'pharmacy' | 'nurse' | 'radiologyLab' | 'secretary' {
  const seg = pathname.split('/').filter(Boolean)[0] as 'doctor' | 'pharmacy' | 'nurse' | 'radiologyLab' | 'secretary' | undefined;
  if (seg === 'pharmacy') return 'pharmacy';
  if (seg === 'nurse') return 'nurse';
  if (seg === 'radiologyLab') return 'radiologyLab';
  if (seg === 'secretary') return 'secretary';
  return 'doctor';
}

function getNav(role: ReturnType<typeof getRole>): NavItem[] {
  if (role === 'pharmacy') {
    return [
      { label: 'Dashboard', href: '/pharmacy' },
      { label: 'Pharmacy items', href: '/pharmacy/definitions' },
      { label: 'Transactions', href: '/pharmacy/transactions' },
      { label: 'Reports', href: '/pharmacy/reports' },
    ];
  }
  if (role === 'nurse') {
    return [
      { label: 'Dashboard', href: '/nurse' },
      { label: 'Vital signs', href: '/nurse/vital-signs' },
      { label: 'Vaccine', href: '/nurse/vaccine' },
      { label: 'Today list', href: '/nurse/today-list' },
      { label: 'Forms', href: '/nurse/forms' },
      { label: 'Ordres', href: '/nurse/orders' },
    ];
  }
  if (role === 'radiologyLab') {
    return [
      { label: 'Dashboard', href: '/radiologyLab' },
      { label: 'Waiting list', href: '/radiologyLab/waiting-list' },
      { label: 'Radiology ordres', href: '/radiologyLab/orders' },
      { label: 'Reports', href: '/radiologyLab/reports' },
      { label: 'Forms', href: '/radiologyLab/forms' },
    ];
  }
  if (role === 'secretary') {
    return [
      { label: 'Dashboard', href: '/secretary' },
      { label: 'Appointments', href: '/secretary/appointments' },
      { label: 'Patient profiles', href: '/secretary/patients' },
      { label: 'Clinic visits', href: '/secretary/visits' },
      { label: 'Forms', href: '/secretary/forms' },
    ];
  }
  return [
    { label: 'Dashboard', href: '/doctor' },
    { label: 'Appointments', href: '/doctor/appointments' },
    { label: 'Patient profiles', href: '/doctor/patients' },
    { label: 'Clinic visits', href: '/doctor/visits' },
    { label: 'Forms', href: '/doctor/forms' },
    { label: 'My favorits', href: '/doctor/favorites' },
    { label: 'Reports', href: '/doctor/reports' },
    { label: 'Waiting list', href: '/doctor/waiting-list' },
  ];
}

export default function Sidebar() {
  const pathname = usePathname();
  const role = getRole(pathname);
  const items = getNav(role);
  const [reportsOpen, setReportsOpen] = useState(false);
  const [transactionsOpen, setTransactionsOpen] = useState(false);
  const isDoctor = role === 'doctor';
  const isPharmacy = role === 'pharmacy';
  const reportSubs = useMemo(() => (
    [
      { label: 'Daily work', href: '/doctor/reports/daily-work' },
      { label: 'Appointments', href: '/doctor/reports/appointments' },
      { label: 'Monthly expenses', href: '/doctor/reports/monthly-expenses' },
      { label: 'Doctor income', href: '/doctor/reports/income' },
    ] as NavItem[]
  ), []);
  return (
    <aside className="h-screen w-64 shrink-0 border-r border-zinc-200 bg-white">
      <div className="px-6 py-5">
        <div className="text-2xl font-bold text-[#00A0D7]">MyClinic</div>
      </div>
      <nav className="px-3 space-y-1">
        {items.map((item) => {
          const active = pathname === item.href || pathname.startsWith(item.href + '/');
          if (isDoctor && item.label === 'Reports') {
            return (
              <div key={item.href}>
                <button
                  type="button"
                  aria-expanded={reportsOpen}
                  className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-sm ${reportsOpen ? 'bg-[#00A0D7]/10 text-[#00A0D7]' : 'text-zinc-700 hover:bg-zinc-100'}`}
                  onClick={() => setReportsOpen((o) => !o)}
                >
                  <span>Reports</span>
                  <span className={`inline-block transition-transform ${reportsOpen ? 'rotate-180' : ''}`}>▾</span>
                </button>
                {reportsOpen && (
                  <div className="mt-1 space-y-1">
                    {reportSubs.map((sub) => {
                      const subActive = pathname === sub.href || pathname.startsWith(sub.href + '/');
                      return (
                        <Link key={sub.href} href={sub.href} className={`ml-4 flex items-center rounded-md px-3 py-1.5 text-sm ${subActive ? 'bg-[#00A0D7]/10 text-[#00A0D7]' : 'text-zinc-700 hover:bg-zinc-100'}`}>
                          {sub.label}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          }
          if (isPharmacy && item.label === 'Transactions') {
            const subs: NavItem[] = [
              { label: 'Stock in transactions', href: '/pharmacy/transactions/stock-in' },
              { label: 'Stock out transactions', href: '/pharmacy/transactions/stock-out' },
              { label: 'Items balance', href: '/pharmacy/transactions/items-balance' },
              { label: 'Waiting list stock out', href: '/pharmacy/transactions/waiting-list-out' },
            ];
            return (
              <div key={item.href}>
                <button
                  type="button"
                  aria-expanded={transactionsOpen}
                  className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-sm ${transactionsOpen ? 'bg-[#00A0D7]/10 text-[#00A0D7]' : 'text-zinc-700 hover:bg-zinc-100'}`}
                  onClick={() => setTransactionsOpen((o) => !o)}
                >
                  <span>Transactions</span>
                  <span className={`inline-block transition-transform ${transactionsOpen ? 'rotate-180' : ''}`}>▾</span>
                </button>
                {transactionsOpen && (
                  <div className="mt-1 space-y-1">
                    {subs.map((sub) => {
                      const subActive = pathname === sub.href || pathname.startsWith(sub.href + '/');
                      return (
                        <Link key={sub.href} href={sub.href} className={`ml-4 flex items-center rounded-md px-3 py-1.5 text-sm ${subActive ? 'bg-[#00A0D7]/10 text-[#00A0D7]' : 'text-zinc-700 hover:bg-zinc-100'}`}>
                          {sub.label}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          }
          return (
            <Link key={item.href} href={item.href} className={`flex items-center rounded-md px-3 py-2 text-sm ${active ? 'bg-[#00A0D7]/10 text-[#00A0D7]' : 'text-zinc-700 hover:bg-zinc-100'}`}>
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}