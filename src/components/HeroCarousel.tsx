import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useToast } from "./Toast";
import { products, type Product } from "../data/products";
import SmartImage from "./SmartImage";

export default function HeroCarousel() {
  const { add } = useCart();
  const { push } = useToast();
  const slides: Product[] = products.slice(0, 6);
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setIdx((i) => (i + 1) % slides.length);
    }, 4000);
    return () => clearInterval(t);
  }, [slides.length]);

  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-gradient-to-br from-black via-neutral-950 to-black">
      <div className="mx-auto max-w-7xl px-3 pb-2 pt-4 xs:pb-3 xs:pt-5 sm:px-6 sm:pb-4 sm:pt-10 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-2 xs:gap-3 sm:gap-4">
          <div className="flex-1">
            <p className="text-[9px] font-bold uppercase tracking-widest text-yellow-400 xs:text-[10px] sm:text-xs">
              ⭐ Featured — slides every 4s
            </p>
            <h2 className="mt-0.5 text-lg font-black xs:mt-1 xs:text-xl sm:text-3xl md:text-4xl">
              Sliding Gallery <span className="text-yellow-400">→</span>
            </h2>
            <p className="mt-1 max-w-xl text-xs text-white/60 xs:text-[13px] sm:text-sm">
              Each product scrolls with its own photo, description, and price.
            </p>
          </div>
          <div className="hidden gap-1.5 md:flex md:gap-2">
            {slides.map((s, i) => (
              <button
                key={s.id}
                onClick={() => setIdx(i)}
                aria-label={`Slide ${i + 1}`}
                className={`h-2 rounded-full transition-all ${
                  i === idx ? "w-8 bg-yellow-400 sm:w-10" : "w-2 bg-white/30"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="relative mx-auto max-w-7xl px-3 pb-6 sm:px-6 sm:pb-10 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl xs:rounded-3xl border border-white/10 bg-neutral-900 shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
          {slides.map((slide, i) => (
            <div
              key={slide.id}
              className={`grid w-full grid-cols-1 items-center gap-0 md:grid-cols-2 transition-all duration-700 ease-in-out ${
                i === idx
                  ? "relative translate-x-0 opacity-100"
                  : "absolute inset-0 translate-x-full opacity-0"
              }`}
              aria-hidden={i !== idx}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden xs:aspect-[3/2] sm:aspect-auto sm:h-[240px] md:h-[300px] lg:h-[420px]">
                <SmartImage
                  src={slide.image}
                  fallbacks={slide.imageFallbacks}
                  alt={slide.name}
                  className="h-full w-full object-cover transition-transform duration-[4000ms] ease-linear md:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/50 md:hidden" />
                {slide.badge && (
                  <span className={`absolute left-2 top-2 rounded-full px-2 py-0.5 text-[8px] font-black uppercase tracking-wider xs:left-3 xs:top-3 xs:px-2.5 xs:py-1 xs:text-[9px] sm:left-4 sm:top-4 sm:px-3 sm:py-1.5 sm:text-xs ${
                    slide.badge === "Best Seller" ? "bg-yellow-400 text-black" :
                    slide.badge === "New" ? "bg-emerald-500 text-white" :
                    "bg-red-500 text-white"
                  }`}>
                    {slide.badge}
                  </span>
                )}
              </div>

              <div className="relative p-3 xs:p-4 sm:p-6 md:p-8 lg:p-10">
                <div className="text-[8px] font-bold uppercase tracking-widest text-yellow-400 xs:text-[9px] sm:text-[10px]">
                  {slide.category}
                </div>
                <h3 className="mt-0.5 text-base font-black leading-tight xs:mt-1 xs:text-lg sm:mt-2 sm:text-2xl md:text-3xl">
                  {slide.name}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-white/80 xs:text-[13px] sm:mt-3 sm:text-sm">{slide.description}</p>

                <div className="mt-2.5 flex flex-wrap items-baseline gap-1.5 xs:mt-3 xs:gap-2 sm:mt-5 sm:gap-3">
                  <span className="text-xl font-black text-yellow-400 xs:text-2xl sm:text-3xl">${slide.price}</span>
                  {slide.oldPrice && (
                    <span className="text-xs text-white/40 line-through xs:text-sm sm:text-lg">${slide.oldPrice}</span>
                  )}
                  <span className="rounded-md bg-white/5 px-1 py-0.5 text-[8px] text-white/60 xs:px-1.5 xs:text-[9px] sm:ml-2 sm:px-2 sm:py-0.5 sm:text-xs">
                    {slide.tagline}
                  </span>
                </div>

                <div className="mt-2 flex items-center gap-0.5 text-xs text-white/70 xs:mt-2.5 xs:text-[13px] sm:mt-5 sm:text-sm">
                  <span className="text-yellow-400">{"★".repeat(Math.round(slide.rating))}</span>
                  <span className="ml-0.5">{slide.rating.toFixed(1)} · {slide.reviews} reviews</span>
                </div>

                <div className="mt-2 flex flex-wrap gap-1.5 xs:mt-3 xs:gap-2 sm:mt-6 sm:gap-3">
                  <button
                    onClick={() => {
                      add(slide);
                      push(`${slide.name} added to cart`);
                    }}
                    className="flex-1 rounded-md bg-yellow-400 px-2 py-1.5 text-xs font-bold uppercase tracking-wide text-black hover:bg-yellow-300 xs:px-3 xs:py-2 xs:text-[13px] sm:flex-none sm:px-5 sm:py-2.5 sm:text-sm"
                  >
                    Add to Cart +
                  </button>
                  <Link
                    to="/products"
                    className="flex-1 rounded-md border border-white/20 px-2 py-1.5 text-xs font-bold uppercase tracking-wide hover:border-yellow-400 hover:text-yellow-400 xs:px-3 xs:py-2 xs:text-[13px] sm:flex-none sm:px-5 sm:py-2.5 sm:text-sm"
                  >
                    Browse All
                  </Link>
                </div>
              </div>
            </div>
          ))}

          <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/5">
            <div key={idx} className="h-full bg-yellow-400" style={{ animation: "slideProgress 4s linear forwards" }} />
          </div>
        </div>

        <div className="mt-3 hidden items-center gap-2 overflow-x-auto xs:mt-4 sm:mt-6 md:flex md:gap-3">
          {slides.map((s, i) => (
            <button
              key={s.id}
              onClick={() => setIdx(i)}
              className={`group flex w-32 shrink-0 items-center gap-2 rounded-lg border p-1.5 text-left transition xs:w-36 sm:w-40 sm:gap-3 sm:p-2 ${
                i === idx ? "border-yellow-400 bg-yellow-400/5" : "border-white/10 hover:border-yellow-400/60"
              }`}
            >
              <SmartImage
                src={s.image}
                fallbacks={s.imageFallbacks}
                alt={s.name}
                className="h-12 w-12 rounded-md object-cover xs:h-14 xs:w-14 sm:h-16 sm:w-16"
                loading="lazy"
              />
              <div className="min-w-0">
                <div className="truncate text-xs font-bold xs:text-sm">{s.name}</div>
                <div className="text-xs text-yellow-400">${s.price}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes slideProgress {
          from { width: 0%; }
          to   { width: 100%; }
        }
      `}</style>
    </section>
  );
}
