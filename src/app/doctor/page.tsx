import DashboardLayout from '@/components/dashboard/Layout';
import StatCard from '@/components/dashboard/StatCard';

export default function DoctorPage() {
  return (
    <DashboardLayout title="Dashboard">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Appointments" value="24" />
        <StatCard label="Patients" value="132" />
        <StatCard label="Lab Requests" value="18" />
        <StatCard label="Pending Prescriptions" value="9" />
      </div>
      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2 rounded-lg border border-zinc-200 bg-white p-4">
          <div className="text-sm text-[#4A5568]">Today</div>
          <div className="mt-2 h-64 rounded-md bg-gradient-to-r from-[#80CFEB] via-[#40B8E1] to-[#02A1D7] opacity-30" />
        </div>
        <div className="rounded-lg border border-zinc-200 bg-white p-4">
          <div className="text-sm text-[#4A5568]">Notifications</div>
          <ul className="mt-2 space-y-2 text-sm text-[#2D3748]">
            <li>New patient registered</li>
            <li>Lab results ready</li>
            <li>3 appointments start in 30 min</li>
          </ul>
        </div>
      </div>
      <div className="mt-6 rounded-lg border border-zinc-200 bg-white p-4">
        <div className="text-sm text-[#4A5568]">Recent Patients</div>
        <div className="mt-3 overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="text-[#4A5568]">
                <th className="px-3 py-2">Name</th>
                <th className="px-3 py-2">Status</th>
                <th className="px-3 py-2">Last Visit</th>
              </tr>
            </thead>
            <tbody className="text-[#2D3748]">
              {[
                { n: 'John Snow', s: 'Follow-up', v: '2025-11-12' },
                { n: 'Arya Stark', s: 'New', v: '2025-11-26' },
                { n: 'Tyrion Lannister', s: 'Lab', v: '2025-11-20' },
              ].map((r) => (
                <tr key={r.n}>
                  <td className="px-3 py-2">{r.n}</td>
                  <td className="px-3 py-2">{r.s}</td>
                  <td className="px-3 py-2">{r.v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}