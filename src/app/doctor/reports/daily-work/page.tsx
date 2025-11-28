import DashboardLayout from '@/components/dashboard/Layout';
import DailyWork from '@/components/reports/DailyWork';

export default function DoctorDailyWorkPage() {
  const today = new Date().toISOString().slice(0, 10);
  return (
    <DashboardLayout title="Daily work">
      <DailyWork initialDate={today} />
    </DashboardLayout>
  );
}