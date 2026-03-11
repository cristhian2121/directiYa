import { Badge } from "@/components/ui/badge";

type LeadCardMetaProps = {
  verified: boolean;
  premium: boolean;
  soldOut: boolean;
};

export function LeadCardMeta({
  premium,
  soldOut,
  verified,
}: LeadCardMetaProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {verified ? <Badge variant="accent">Verified</Badge> : null}
      {premium ? <Badge variant="highlight">Premium</Badge> : null}
      {soldOut ? <Badge variant="muted">Sold out</Badge> : <Badge variant="success">Available</Badge>}
    </div>
  );
}
