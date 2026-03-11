import { BriefcaseBusiness } from "lucide-react";

import { Link } from "@/i18n/navigation";

type BrandMarkProps = {
  locale: string;
};

export function BrandMark({ locale }: BrandMarkProps) {
  return (
    <Link href="/" locale={locale} className="inline-flex items-center gap-3">
      <span className="flex size-11 items-center justify-center rounded-2xl bg-primary text-white shadow-[var(--shadow-soft)]">
        <BriefcaseBusiness className="size-5" />
      </span>
      <span>
        <span className="heading-display block text-lg font-extrabold tracking-tight text-primary">
          Direct Ya
        </span>
        <span className="block text-xs uppercase tracking-[0.22em] text-muted">
          Modern Trust
        </span>
      </span>
    </Link>
  );
}
