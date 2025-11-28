import DashboardLayout from '@/components/dashboard/Layout';
import VitalSigns from '@/components/nurse/VitalSigns';

export default function VitalSignsPage() {
  return (
    <DashboardLayout title="Vital signs">
      <VitalSigns />
    </DashboardLayout>
  );
}