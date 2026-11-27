import { Star } from "lucide-react";
import { img, type Product } from "@/lib/stores";
import { useShop } from "@/lib/shop-context";
import { Price } from "./Price";

export function ProductCard({ product }: { product: Product }) {
  const { setViewing } = useShop();
  const second = product.images[1];
  return (
    <button onClick={() => setViewing(product)} className="group text-left" aria-label={`View ${product.name}`}>
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-card">
        <img src={img(product.images[0] ?? "", 700)} alt={product.name} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
        {second && (
          <img src={img(second, 700)} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-0 transition duration-700 group-hover:opacity-100" />
        )}
        {product.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-background/90 px-2.5 py-1 text-[11px] font-medium backdrop-blur">
            {product.badge}
          </span>
        )}
        <span className="absolute inset-x-3 bottom-3 translate-y-2 rounded-full bg-primary py-2.5 text-center text-xs font-medium text-primary-foreground opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100">
          Quick view
        </span>
      </div>
      <div className="mt-3 space-y-1">
        <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
          <span>{product.category}</span>
          <span className="inline-flex items-center gap-1"><Star className="h-3 w-3 fill-current" /> {product.rating}</span>
        </div>
        <p className="truncate text-sm font-medium">{product.name}</p>
        <Price usd={product.price} {...(product.compareAt ? { compareAt: product.compareAt } : {})} className="text-sm" />
      </div>
    </button>
  );
}
