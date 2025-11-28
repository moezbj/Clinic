import DashboardLayout from '@/components/dashboard/Layout';
import StockOut from '@/components/pharmacy/StockOut';

export default function PharmacyStockOutPage() {
  return (
    <DashboardLayout title="Stock out transactions">
      <StockOut />
    </DashboardLayout>
  );
}