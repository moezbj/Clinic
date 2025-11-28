type Props = { label: string; value: string; accent?: string };

export default function StatCard({ label, value, accent = '#00A0D7' }: Props) {
  return (
    <div className="rounded-lg border border-zinc-200 bg-white p-4">
      <div className="flex items-center justify-between">
        <div className="text-sm text-[#4A5568]">{label}</div>
        <div className="h-8 w-8 rounded-md" style={{ backgroundColor: accent }} />
      </div>
      <div className="mt-2 text-2xl font-semibold text-[#1A202C]">{value}</div>
    </div>
  );
}