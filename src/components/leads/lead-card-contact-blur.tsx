type LeadCardContactBlurProps = {
  isUnlocked: boolean;
  contactName?: string;
  phone?: string;
};

export function LeadCardContactBlur({
  contactName,
  isUnlocked,
  phone,
}: LeadCardContactBlurProps) {
  return (
    <div className="rounded-2xl bg-primary/4 p-4">
      <p className="text-xs uppercase tracking-[0.2em] text-muted">Contact</p>
      <div className={isUnlocked ? "mt-2" : "mt-2 blur-[4px] select-none"}>
        <p className="font-semibold text-primary">{contactName ?? "Maria Torres"}</p>
        <p className="text-sm text-muted">{phone ?? "+57 300 000 0000"}</p>
      </div>
    </div>
  );
}
