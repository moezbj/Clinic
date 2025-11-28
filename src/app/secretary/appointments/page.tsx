import DashboardLayout from '@/components/dashboard/Layout';
import Calendar from '@/components/appointments/Calendar';

const events = {
  '2025-11-27': [
    { id: 'e4', title: 'New patient registration', time: '09:00' },
  ],
  '2025-11-28': [
    { id: 'e5', title: 'Clinic visit - Room 2', time: '13:00' },
  ],
};

export default function SecretaryAppointmentsPage() {
  return (
    <DashboardLayout title="Appointments">
      <Calendar events={events} />
    </DashboardLayout>
  );
}