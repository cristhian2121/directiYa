type StatCardProps = {
  label: string;
  value: string;
};

export function StatCard({ label, value }: StatCardProps) {
  return (
    <div className="card-shell p-5">
      <p className="text-sm text-muted">{label}</p>
      <p className="heading-display mt-2 text-2xl font-bold text-primary">{value}</p>
    </div>
  );
}
