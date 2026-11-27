import { useEffect, useState } from "react";
import { Minus, Plus, RotateCcw, ShieldCheck, ShoppingBag, Star, Truck } from "lucide-react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { useShop } from "@/lib/shop-context";
import { img } from "@/lib/stores";
import { cn } from "@/lib/utils";
import { Price } from "./Price";

export function ProductModal() {
  const { viewing: p, setViewing, add, setCartOpen } = useShop();
  const [active, setActive] = useState(0);
  const [qty, setQty] = useState(1);
  const [opts, setOpts] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!p) return;
    setActive(0);
    setQty(1);
    setOpts(Object.fromEntries(p.variants.map((v) => [v.label, v.options[0] ?? ""])));
  }, [p]);

  const deliveryBy = new Date(Date.now() + 2 * 864e5).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });

  return (
    <Dialog open={!!p} onOpenChange={(o) => !o && setViewing(null)}>
      <DialogContent className="max-h-[92vh] max-w-5xl gap-0 overflow-y-auto p-0 sm:rounded-3xl">
        {p && (
          <div className="grid md:grid-cols-2">
            <div className="bg-card p-4 sm:p-6">
              <div className="aspect-square overflow-hidden rounded-2xl bg-background">
                <img src={img(p.images[active] ?? p.images[0] ?? "", 1100)} alt={p.name} className="h-full w-full object-cover" />
              </div>
              {p.images.length > 1 && (
                <div className="mt-3 flex gap-2">
                  {p.images.map((im, i) => (
                    <button
                      key={im}
                      onClick={() => setActive(i)}
                      aria-label={`Image ${i + 1}`}
                      className={cn("h-16 w-16 overflow-hidden rounded-xl border-2 transition", i === active ? "border-foreground" : "border-transparent opacity-70 hover:opacity-100")}
                    >
                      <img src={img(im, 200)} alt="" className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="flex flex-col gap-5 p-6 sm:p-8">
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">{p.category}</p>
                <DialogTitle className="mt-2 text-2xl font-semibold tracking-tight">{p.name}</DialogTitle>
                <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                  <Star className="h-4 w-4 fill-current text-foreground" /> {p.rating} · {p.reviews.toLocaleString()} reviews
                </div>
                <Price usd={p.price} {...(p.compareAt ? { compareAt: p.compareAt } : {})} className="mt-4 text-xl" />
                <DialogDescription className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.blurb}</DialogDescription>
              </div>

              {p.variants.map((v) => (
                <div key={v.label}>
                  <p className="mb-2 text-sm font-medium">
                    {v.label}: <span className="font-normal text-muted-foreground">{opts[v.label]}</span>
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {v.options.map((o) => (
                      <button
                        key={o}
                        onClick={() => setOpts((s) => ({ ...s, [v.label]: o }))}
                        aria-pressed={opts[v.label] === o}
                        className={cn(
                          "min-w-11 rounded-full border px-4 py-2 text-sm transition",
                          opts[v.label] === o ? "border-foreground bg-primary text-primary-foreground" : "border-border hover:border-foreground/40",
                        )}
                      >
                        {o}
                      </button>
                    ))}
                  </div>
                </div>
              ))}

              <div className="flex items-center gap-3">
                <div className="flex items-center rounded-full border border-border">
                  <button aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid h-11 w-11 place-items-center"><Minus className="h-4 w-4" /></button>
                  <span className="w-8 text-center text-sm font-medium">{qty}</span>
                  <button aria-label="Increase quantity" onClick={() => setQty((q) => Math.min(p.stock, q + 1))} className="grid h-11 w-11 place-items-center"><Plus className="h-4 w-4" /></button>
                </div>
                <button
                  onClick={() => {
                    add(p, opts, qty);
                    toast.success(`${p.name} added to bag`);
                    setViewing(null);
                    setCartOpen(true);
                  }}
                  className="flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-primary text-sm font-medium text-primary-foreground transition hover:bg-primary/90"
                >
                  <ShoppingBag className="h-4 w-4" /> Add to Cart
                </button>
              </div>

              <p className="flex items-center gap-2 text-sm">
                <span className={cn("h-2 w-2 rounded-full", p.stock <= 6 ? "bg-warning" : "bg-success")} />
                {p.stock <= 6 ? `Only ${p.stock} left in stock` : "In stock, ready to ship"}
              </p>

              <div className="grid gap-3 rounded-2xl bg-card p-4 text-sm">
                <p className="flex items-center gap-3"><Truck className="h-4 w-4 shrink-0" /> Guaranteed delivery by <strong className="font-medium">{deliveryBy}</strong></p>
                <p className="flex items-center gap-3"><ShieldCheck className="h-4 w-4 shrink-0" /> Authentic product with full warranty</p>
                <p className="flex items-center gap-3"><RotateCcw className="h-4 w-4 shrink-0" /> Free 30-day returns</p>
              </div>

              <dl className="divide-y divide-border text-sm">
                {p.specs.map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 py-2.5">
                    <dt className="text-muted-foreground">{k}</dt>
                    <dd className="text-right font-medium">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
