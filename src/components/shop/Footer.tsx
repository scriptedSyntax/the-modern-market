import { CreditCard, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { useShop } from "@/lib/shop-context";

export function Footer() {
  const { store } = useShop();
  const perks = [
    { icon: Truck, t: "Fast delivery", d: "Same-day in the city" },
    { icon: ShieldCheck, t: "Secure checkout", d: "256-bit encryption" },
    { icon: RotateCcw, t: "30-day returns", d: "Hassle-free" },
    { icon: CreditCard, t: "Flexible payment", d: "Card & M-Pesa" },
  ];
  return (
    <footer className="mt-24 border-t border-border bg-chrome">
      <div className="mx-auto grid max-w-7xl gap-6 border-b border-border px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        {perks.map(({ icon: Icon, t, d }) => (
          <div key={t} className="flex items-center gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-border bg-background">
              <Icon className="h-4 w-4" />
            </span>
            <div>
              <p className="text-sm font-medium">{t}</p>
              <p className="text-xs text-muted-foreground">{d}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div>
          <p className="text-lg font-semibold tracking-tight">{store.name}</p>
          <p className="mt-2 text-sm text-muted-foreground">{store.tagline}</p>
        </div>
        {[
          ["Shop", store.categories.map((c) => c.name)],
          ["Help", ["Order tracking", "Shipping", "Returns", "Contact us"]],
          ["Company", ["About", "Careers", "Privacy", "Terms"]],
        ].map(([title, links]) => (
          <div key={title as string}>
            <p className="text-sm font-medium">{title as string}</p>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              {(links as string[]).map((l) => <li key={l}>{l}</li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-7xl px-4 py-5 text-xs text-muted-foreground sm:px-6">
          © 2026 {store.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
