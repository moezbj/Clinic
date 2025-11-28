import DashboardLayout from '@/components/dashboard/Layout';
import Definitions from '@/components/pharmacy/Definitions';

export default function PharmacyDefinitionsPage() {
  return (
    <DashboardLayout title="Pharmacy definitions">
      <Definitions />
    </DashboardLayout>
  );
}