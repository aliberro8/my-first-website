import { Link, useSearchParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useToast } from "../components/Toast";
import SmartImage from "../components/SmartImage";
import { products } from "../data/products";

export default function Cart() {
  const {
    items,
    setQty,
    remove,
    clear,
    subtotal,
    count,
    add,
    isFirstTimeUser,
    firstTimeCodeApplied,
    applyFirstTimeCode,
    firstTimeDiscountPct,
    discountAmount,
  } = useCart();
  const { push } = useToast();
  const [params] = useSearchParams();

  // Handle "Add to cart" link from home page spotlight: /cart?add=treadmill
  if (typeof window !== "undefined") {
    const addId = params.get("add");
    if (addId) {
      const p = products.find((x) => x.id === addId);
      if (p) {
        add(p);
        push(`${p.name} added to cart`);
        window.history.replaceState({}, "", "/cart");
      }
    }
  }

  const discountedSubtotal = subtotal - discountAmount;
  const shipping = discountedSubtotal >= 50 || discountedSubtotal === 0 ? 0 : 5;
  const tax = +(discountedSubtotal * 0.08).toFixed(2);
  const total = +(discountedSubtotal + shipping + tax).toFixed(2);

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-3 py-8 text-center xs:py-12 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-yellow-400/10 text-2xl xs:h-16 xs:w-16 xs:text-3xl sm:h-20 sm:w-20 sm:text-4xl">🛒</div>
        <h1 className="mt-3 text-xl font-black xs:mt-4 xs:text-2xl sm:mt-6 sm:text-3xl">Your cart is empty</h1>
        <p className="mt-0.5 text-xs text-white/60 xs:mt-1 sm:mt-2 sm:text-sm">Looks like you haven't added anything yet.</p>
        <Link
          to="/products"
          className="mt-3 inline-block rounded-md bg-yellow-400 px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-black hover:bg-yellow-300 xs:mt-4 xs:px-4 xs:py-2 sm:mt-6 sm:px-6 sm:py-3 sm:text-sm"
        >
          Browse products →
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-3 py-6 xs:py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="flex flex-col items-start justify-between gap-2 border-b border-white/10 pb-3 xs:pb-4 sm:flex-row sm:items-end sm:pb-6">
        <div>
          <p className="text-[9px] font-bold uppercase tracking-wider text-yellow-400 xs:text-[10px] sm:text-sm">Your Cart</p>
          <h1 className="mt-1 text-xl font-black xs:text-2xl sm:text-4xl">Shopping Bag ({count})</h1>
        </div>
        <button
          onClick={() => { clear(); push("Cart cleared"); }}
          className="text-xs text-white/60 hover:text-red-400 sm:text-sm"
        >
          Clear all
        </button>
      </div>

      <div className="mt-4 grid gap-4 xs:mt-5 xs:gap-5 sm:mt-6 sm:gap-8 lg:grid-cols-3">
        {/* Items */}
        <ul className="space-y-2 xs:space-y-2.5 sm:space-y-4 lg:col-span-2">
          {items.map(({ product, qty }) => (
            <li key={product.id} className="flex gap-2 rounded-xl border border-white/10 bg-neutral-900 p-2 xs:gap-3 xs:p-3 sm:gap-4 sm:p-4">
              <SmartImage
                src={product.image}
                fallbacks={product.imageFallbacks}
                alt={product.name}
                className="h-16 w-16 shrink-0 rounded-md object-cover xs:h-20 xs:w-20 sm:h-24 sm:w-24 md:h-28 md:w-28"
                loading="lazy"
              />
              <div className="flex flex-1 flex-col">
                <div className="flex flex-col justify-between gap-1 xs:gap-2 sm:flex-row sm:gap-4">
                  <div className="min-w-0">
                    <div className="text-[9px] font-semibold uppercase tracking-wider text-yellow-400 xs:text-[10px] sm:text-[11px]">
                      {product.category}
                    </div>
                    <h3 className="text-xs font-bold xs:text-sm sm:text-base">{product.name}</h3>
                    <p className="text-[11px] text-white/50 xs:text-xs">{product.tagline}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-extrabold xs:text-sm sm:text-base">${(product.price * qty).toFixed(2)}</div>
                    <div className="text-[10px] text-white/50 xs:text-[11px] sm:text-xs">${product.price} ea</div>
                  </div>
                </div>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-1.5 pt-1.5 xs:gap-2 xs:pt-2 sm:pt-3">
                  <div className="inline-flex items-center overflow-hidden rounded-md border border-white/15">
                    <button
                      onClick={() => setQty(product.id, qty - 1)}
                      className="px-1.5 py-0.5 text-xs hover:bg-white/5 xs:px-2 xs:py-1 sm:px-3 sm:py-1.5"
                      aria-label="Decrease"
                    >
                      −
                    </button>
                    <span className="w-6 text-center text-xs font-bold xs:w-7 xs:text-xs sm:w-10 sm:text-sm">{qty}</span>
                    <button
                      onClick={() => setQty(product.id, qty + 1)}
                      className="px-1.5 py-0.5 text-xs hover:bg-white/5 xs:px-2 xs:py-1 sm:px-3 sm:py-1.5"
                      aria-label="Increase"
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={() => remove(product.id)}
                    className="text-[9px] font-semibold text-white/60 hover:text-red-400 xs:text-[10px] sm:text-xs"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        {/* Summary */}
        <aside className="h-fit rounded-xl border border-white/10 bg-neutral-900 p-4 xs:p-5 sm:p-6 lg:sticky lg:top-24">
          <h2 className="text-base font-bold xs:text-lg">Order Summary</h2>

          {/* Promo code */}
          <div className="mt-4 rounded-md border border-yellow-400/40 bg-yellow-400/5 p-3 text-sm">
            {isFirstTimeUser ? (
              firstTimeCodeApplied ? (
                <div className="flex items-center justify-between text-emerald-400">
                  <span className="font-bold">
                    ✓ {firstTimeDiscountPct}% welcome discount applied
                  </span>
                  <span className="font-black">-${discountAmount.toFixed(2)}</span>
                </div>
              ) : (
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-white/80">
                    First-time buyer? Use{" "}
                    <span className="font-black text-yellow-400">
                      WELCOME{firstTimeDiscountPct}
                    </span>{" "}
                    for {firstTimeDiscountPct}% OFF.
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      applyFirstTimeCode();
                      push(`${firstTimeDiscountPct}% discount applied!`);
                    }}
                    className="rounded-md bg-yellow-400 px-3 py-1.5 text-xs font-black uppercase tracking-wider text-black hover:bg-yellow-300"
                  >
                    Apply →
                  </button>
                </div>
              )
            ) : (
              <div className="text-white/60">
                🎁 Welcome back! Promo box reserved for first-time buyers.
              </div>
            )}
          </div>

          <div className="mt-4 space-y-2 border-b border-white/10 pb-4 text-sm">
            <Row label="Subtotal" value={`$${subtotal.toFixed(2)}`} />
            {firstTimeCodeApplied && isFirstTimeUser && (
              <Row
                label={`Welcome discount (${firstTimeDiscountPct}%)`}
                value={`-$${discountAmount.toFixed(2)}`}
              />
            )}
            <Row label="Shipping" value={shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`} />
            <Row label="Tax (8%)" value={`$${tax.toFixed(2)}`} />
          </div>
          <div className="mt-4 flex items-center justify-between">
            <span className="font-bold">Total</span>
            <span className="text-2xl font-black text-yellow-400">${total.toFixed(2)}</span>
          </div>
          {discountedSubtotal < 50 && (
            <p className="mt-3 text-xs text-white/60">
              Add{" "}
              <span className="font-bold text-yellow-400">
                ${(50 - discountedSubtotal).toFixed(2)}
              </span>{" "}
              more for free shipping.
            </p>
          )}
          <Link
            to="/checkout"
            className="mt-5 block rounded-md bg-yellow-400 px-4 py-3 text-center text-sm font-bold uppercase tracking-wide text-black hover:bg-yellow-300"
          >
            Proceed to Checkout →
          </Link>
          <Link
            to="/products"
            className="mt-3 block text-center text-xs font-semibold text-white/60 hover:text-yellow-400"
          >
            ← Continue shopping
          </Link>
        </aside>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between text-white/80">
      <span>{label}</span>
      <span>{value}</span>
    </div>
  );
}
