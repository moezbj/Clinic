import DashboardLayout from '@/components/dashboard/Layout';
import Calendar from '@/components/appointments/Calendar';

const events = {
  '2025-11-27': [
    { id: 'e1', title: 'John Snow - Follow-up', time: '10:00' },
    { id: 'e2', title: 'Arya Stark - Checkup', time: '11:30' },
  ],
  '2025-11-29': [
    { id: 'e3', title: 'Tyrion Lannister - Lab review', time: '14:00' },
  ],
};

export default function DoctorAppointmentsPage() {
  return (
    <DashboardLayout title="Appointments">
      <Calendar events={events} />
    </DashboardLayout>
  );
}