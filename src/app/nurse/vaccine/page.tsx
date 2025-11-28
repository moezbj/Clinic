import DashboardLayout from '@/components/dashboard/Layout';
import Vaccine from '@/components/nurse/Vaccine';

export default function VaccinePage() {
  return (
    <DashboardLayout title="Vaccine">
      <Vaccine />
    </DashboardLayout>
  );
}