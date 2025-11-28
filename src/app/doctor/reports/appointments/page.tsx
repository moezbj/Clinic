import DashboardLayout from '@/components/dashboard/Layout';
import AppointmentsReport from '@/components/reports/AppointmentsReport';

export default function DoctorAppointmentsReportPage() {
  const today = new Date().toISOString().slice(0, 10);
  return (
    <DashboardLayout title="Appointments report">
      <AppointmentsReport initialStart={today} initialEnd={today} />
    </DashboardLayout>
  );
}