type LeadResultsHeaderProps = {
  count: number;
};

export function LeadResultsHeader({ count }: LeadResultsHeaderProps) {
  return (
    <div className="card-shell flex items-center justify-between p-4">
      <div>
        <p className="text-sm text-muted">Resultados activos</p>
        <p className="heading-display text-2xl font-bold text-primary">{count}</p>
      </div>
      <p className="text-sm text-muted">Maximo 3 ventas por lead.</p>
    </div>
  );
}
