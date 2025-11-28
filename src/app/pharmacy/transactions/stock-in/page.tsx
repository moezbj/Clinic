import DashboardLayout from '@/components/dashboard/Layout';
import StockIn from '@/components/pharmacy/StockIn';

export default function PharmacyStockInPage() {
  return (
    <DashboardLayout title="Stock in transactions">
      <StockIn />
    </DashboardLayout>
  );
}