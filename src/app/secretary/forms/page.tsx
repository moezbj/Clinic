import DashboardLayout from '@/components/dashboard/Layout';
import { headers } from 'next/headers';
import FormsClient from '@/components/forms/FormsClient';

type FormDoc = { id: string; title: string; category: string; contentHtml: string; createdAt: string };

export default async function SecretaryFormsPage() {
  const h = await headers();
  const origin = process.env.NEXT_PUBLIC_BASE_URL || `${h.get('x-forwarded-proto') ?? 'http'}://${h.get('host') ?? 'localhost:3000'}`;
  const res = await fetch(`${origin}/api/forms`, { cache: 'no-store' });
  const json = await res.json();
  const initial: FormDoc[] = res.ok && json.ok ? json.data : [];
  return (
    <DashboardLayout title="Forms">
      <FormsClient initial={initial} />
    </DashboardLayout>
  );
}