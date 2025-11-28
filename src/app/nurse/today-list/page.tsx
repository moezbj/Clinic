import DashboardLayout from '@/components/dashboard/Layout';
import TodayList from '@/components/nurse/TodayList';

export default function TodayListPage() {
  return (
    <DashboardLayout title="Today list">
      <TodayList />
    </DashboardLayout>
  );
}