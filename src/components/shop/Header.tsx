import { Link, useNavigate } from "@tanstack/react-router";
import { Check, ChevronDown, Search, ShoppingBag, Store as StoreIcon, Truck, User } from "lucide-react";
import { useShop } from "@/lib/shop-context";
import { STORES } from "@/lib/stores";
import { CURRENCIES, formatPrice, type Currency } from "@/lib/checkout";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function Header() {
  const shop = useShop();
  const { store } = shop;
  const navigate = useNavigate();

  const goCategory = (c: string) => {
    shop.setCategory(c);
    void navigate({ to: "/" }).then(() =>
      document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" }),
    );
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-chrome/90 backdrop-blur-md">
      <div className="border-b border-border/70">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between gap-4 px-4 text-xs text-muted-foreground sm:px-6">
          <DropdownMenu>
            <DropdownMenuTrigger className="inline-flex items-center gap-1.5 rounded-md px-1 py-0.5 font-medium text-foreground outline-hidden hover:text-foreground/70 focus-visible:ring-2 focus-visible:ring-ring">
              <StoreIcon className="h-3.5 w-3.5" />
              <span className="text-muted-foreground">Store:</span> {store.name}
              <ChevronDown className="h-3.5 w-3.5" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-64">
              <DropdownMenuLabel className="text-xs text-muted-foreground">Our stores</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {STORES.map((s) => (
                <DropdownMenuItem key={s.id} onSelect={() => shop.setStoreId(s.id)} className="flex items-center justify-between">
                  <span>{s.name}</span>
                  {s.id === store.id && <Check className="h-4 w-4" />}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <span className="hidden items-center gap-1.5 md:inline-flex">
            <Truck className="h-3.5 w-3.5" /> Free delivery on orders over {formatPrice(store.freeShippingOver, shop.currency)}
          </span>
          <select
            aria-label="Currency"
            value={shop.currency}
            onChange={(e) => shop.setCurrency(e.target.value as Currency)}
            className="cursor-pointer bg-transparent font-medium text-foreground outline-hidden"
          >
            {(Object.keys(CURRENCIES) as Currency[]).map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-4 sm:px-6">
        <Link to="/" onClick={() => shop.setCategory("All")} className="flex shrink-0 items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-sm font-bold text-primary-foreground">
            {store.short[0]}
          </span>
          <span className="text-lg font-semibold tracking-tight">{store.short}</span>
        </Link>
        <nav className="hidden items-center gap-5 text-sm text-muted-foreground lg:flex">
          {store.categories.map((c) => (
            <button key={c.name} onClick={() => goCategory(c.name)} className="transition-colors hover:text-foreground">
              {c.name}
            </button>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <label className="relative hidden sm:block">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              value={shop.search}
              onChange={(e) => shop.setSearch(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && goCategory("All")}
              placeholder={`Search ${store.short}`}
              aria-label="Search products"
              className="h-10 w-56 rounded-full border border-border bg-background pl-9 pr-4 text-sm outline-hidden transition focus:w-72 focus:border-foreground/30"
            />
          </label>
          <button aria-label="Account" className="grid h-10 w-10 place-items-center rounded-full hover:bg-secondary">
            <User className="h-5 w-5" />
          </button>
          <button
            aria-label="Open cart"
            onClick={() => shop.setCartOpen(true)}
            className="relative grid h-10 w-10 place-items-center rounded-full hover:bg-secondary"
          >
            <ShoppingBag className="h-5 w-5" />
            {shop.count > 0 && (
              <span data-testid="cart-count" className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-primary px-1 text-[10px] font-semibold text-primary-foreground">
                {shop.count}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
