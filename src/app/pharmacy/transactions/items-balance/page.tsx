import DashboardLayout from '@/components/dashboard/Layout';
import ItemsBalance from '@/components/pharmacy/ItemsBalance';

export default function PharmacyItemsBalancePage() {
  return (
    <DashboardLayout title="Items balance">
      <ItemsBalance />
    </DashboardLayout>
  );
}