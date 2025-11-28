import DashboardLayout from '@/components/dashboard/Layout';
import WaitingListOut from '@/components/pharmacy/WaitingListOut';

export default function PharmacyWaitingListOutPage() {
  return (
    <DashboardLayout title="Waiting list - stock out">
      <WaitingListOut />
    </DashboardLayout>
  );
}