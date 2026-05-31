import { useCart } from "../context/CartContext";
import type { Product } from "../data/products";
import { useToast } from "./Toast";
import SmartImage from "./SmartImage";

const badgeStyles: Record<string, string> = {
  "Best Seller": "bg-yellow-400 text-black",
  "New": "bg-emerald-500 text-white",
  "Sale": "bg-red-500 text-white",
};

export default function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  const { push } = useToast();

  return (
    <div className="group relative overflow-hidden rounded-xl border border-white/10 bg-neutral-900 transition hover:border-yellow-400/60 hover:shadow-[0_0_30px_rgba(250,204,21,0.15)]">
      {product.badge && (
        <span className={`absolute left-2 top-2 z-10 rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider xs:left-3 xs:top-3 xs:px-2.5 xs:py-1 xs:text-[10px] sm:px-3 sm:py-1.5 sm:text-[11px] ${badgeStyles[product.badge]}`}>
          {product.badge}
        </span>
      )}

      <div className="aspect-square overflow-hidden bg-neutral-800">
        <SmartImage
          src={product.image}
          fallbacks={product.imageFallbacks}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
        />
      </div>

      <div className="p-2.5 xs:p-3 sm:p-4">
        <div className="text-[10px] font-semibold uppercase tracking-wider text-yellow-400 xs:text-[11px] sm:text-[12px]">
          {product.category}
        </div>
        <h3 className="mt-0.5 text-sm font-bold text-white xs:mt-1 xs:text-base">{product.name}</h3>
        <p className="mt-0.5 text-xs text-white/50 xs:text-[13px]">{product.tagline}</p>

        <div className="mt-1.5 flex items-center gap-1 text-xs xs:mt-2 xs:gap-0.5">
          <span className="text-yellow-400">{"★".repeat(Math.round(product.rating))}</span>
          <span className="text-white/40 text-[11px]">({product.reviews})</span>
        </div>

        <div className="mt-2 flex items-end justify-between gap-2 xs:mt-2.5 xs:gap-2 sm:mt-3">
          <div className="flex-1">
            <span className="text-lg font-extrabold text-white xs:text-xl">${product.price}</span>
            {product.oldPrice && (
              <span className="ml-1 text-xs text-white/40 line-through">${product.oldPrice}</span>
            )}
          </div>
          <button
            onClick={() => {
              add(product);
              push(`${product.name} added to cart`);
            }}
            className="rounded-md bg-yellow-400 px-2 py-1.5 text-xs font-bold text-black transition hover:bg-yellow-300 active:scale-95 xs:px-2.5 xs:py-2 sm:px-3 sm:py-2 sm:text-sm"
          >
            Add +
          </button>
        </div>
      </div>
    </div>
  );
}
