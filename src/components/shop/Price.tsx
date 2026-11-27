import { useShop } from "@/lib/shop-context";
import { formatPrice } from "@/lib/checkout";
import { cn } from "@/lib/utils";

export function Price({ usd, compareAt, className }: { usd: number; compareAt?: number; className?: string }) {
  const { currency } = useShop();
  return (
    <span className={cn("inline-flex items-baseline gap-2", className)}>
      <span className="font-semibold text-foreground">{formatPrice(usd, currency)}</span>
      {compareAt ? (
        <span className="text-sm text-muted-foreground line-through">{formatPrice(compareAt, currency)}</span>
      ) : null}
    </span>
  );
}
