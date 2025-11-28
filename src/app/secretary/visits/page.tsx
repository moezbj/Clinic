import DashboardLayout from '@/components/dashboard/Layout';
import VisitTable from '@/components/visits/VisitTable';
import { headers } from 'next/headers';

export default async function SecretaryVisitsPage() {
  const h = await headers();
  const origin = process.env.NEXT_PUBLIC_BASE_URL || `${h.get('x-forwarded-proto') ?? 'http'}://${h.get('host') ?? 'localhost:3000'}`;
  const res = await fetch(`${origin}/api/visits`, { cache: 'no-store' });
  const json = await res.json();
  const initial = res.ok && json.ok ? json.data : [];
  return (
    <DashboardLayout title="Clinic visits">
      <VisitTable initial={initial} />
    </DashboardLayout>
  );
}