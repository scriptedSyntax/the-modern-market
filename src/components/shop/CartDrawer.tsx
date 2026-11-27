import { Link } from "@tanstack/react-router";
import { Minus, Plus, ShoppingBag, Trash2, Truck } from "lucide-react";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Progress } from "@/components/ui/progress";
import { useShop } from "@/lib/shop-context";
import { formatPrice } from "@/lib/checkout";
import { img } from "@/lib/stores";
import { Price } from "./Price";

export function CartDrawer() {
  const { cartOpen, setCartOpen, items, subtotal, setQty, remove, currency, store, count } = useShop();
  const left = Math.max(0, store.freeShippingOver - subtotal);
  return (
    <Sheet open={cartOpen} onOpenChange={setCartOpen}>
      <SheetContent className="flex w-full flex-col gap-0 p-0 sm:max-w-md">
        <SheetHeader className="border-b border-border p-6">
          <SheetTitle>Your bag ({count})</SheetTitle>
          <SheetDescription className="sr-only">Items in your shopping bag</SheetDescription>
        </SheetHeader>
        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 p-6 text-center">
            <ShoppingBag className="h-10 w-10 text-muted-foreground" />
            <p className="font-medium">Your bag is empty</p>
            <button onClick={() => setCartOpen(false)} className="text-sm text-muted-foreground underline underline-offset-4">Continue shopping</button>
          </div>
        ) : (
          <>
            <div className="border-b border-border px-6 py-4">
              <p className="mb-2 flex items-center gap-2 text-xs">
                <Truck className="h-4 w-4" />
                {left > 0 ? <>Add <strong>{formatPrice(left, currency)}</strong> more for free delivery</> : <strong>You've unlocked free delivery</strong>}
              </p>
              <Progress value={Math.min(100, (subtotal / store.freeShippingOver) * 100)} className="h-1.5" />
            </div>
            <ul className="flex-1 divide-y divide-border overflow-y-auto px-6">
              {items.map((i) => (
                <li key={i.key} className="flex gap-4 py-5">
                  <img src={img(i.product.images[0] ?? "", 200)} alt={i.product.name} className="h-24 w-20 shrink-0 rounded-xl bg-card object-cover" />
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex justify-between gap-2">
                      <p className="truncate text-sm font-medium">{i.product.name}</p>
                      <button aria-label={`Remove ${i.product.name}`} onClick={() => remove(i.key)} className="text-muted-foreground hover:text-destructive"><Trash2 className="h-4 w-4" /></button>
                    </div>
                    <p className="mt-0.5 text-xs text-muted-foreground">{Object.values(i.options).join(" · ")}</p>
                    <div className="mt-auto flex items-center justify-between">
                      <div className="flex items-center rounded-full border border-border">
                        <button aria-label="Decrease" onClick={() => setQty(i.key, i.qty - 1)} className="grid h-8 w-8 place-items-center"><Minus className="h-3 w-3" /></button>
                        <span className="w-6 text-center text-sm">{i.qty}</span>
                        <button aria-label="Increase" onClick={() => setQty(i.key, Math.min(i.product.stock, i.qty + 1))} className="grid h-8 w-8 place-items-center"><Plus className="h-3 w-3" /></button>
                      </div>
                      <Price usd={i.product.price * i.qty} className="text-sm" />
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="space-y-3 border-t border-border bg-card p-6">
              <div className="flex justify-between text-sm"><span className="text-muted-foreground">Subtotal</span><Price usd={subtotal} /></div>
              <div className="flex justify-between text-sm"><span className="text-muted-foreground">Delivery</span><span>{left > 0 ? "Calculated at checkout" : "Free"}</span></div>
              <Link
                to="/checkout"
                onClick={() => setCartOpen(false)}
                className="flex h-12 items-center justify-center rounded-full bg-primary text-sm font-medium text-primary-foreground transition hover:bg-primary/90"
              >
                Proceed to Checkout
              </Link>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
