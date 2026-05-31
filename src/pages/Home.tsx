import { Link } from "react-router-dom";
import { products } from "../data/products";
import type { Product } from "../data/products";
import ProductCard from "../components/ProductCard";
import HeroCarousel from "../components/HeroCarousel";
import SmartImage from "../components/SmartImage";
import { useCart } from "../context/CartContext";
import { useToast } from "../components/Toast";

function CategoryRow({
  title,
  subtitle,
  items,
  anchor,
}: {
  title: string;
  subtitle: string;
  items: Product[];
  anchor: string;
}) {
  return (
    <section id={anchor} className="mx-auto max-w-7xl px-3 py-8 xs:py-10 sm:py-12 sm:px-6 lg:py-16 lg:px-8">
      <div className="flex flex-col items-start justify-between gap-2 border-b border-white/10 pb-3 sm:flex-row sm:items-end sm:gap-4 sm:pb-5">
        <div className="flex-1">
          <p className="text-[9px] font-bold uppercase tracking-wider text-yellow-400 xs:text-[10px] sm:text-sm">Category</p>
          <h2 className="mt-1 text-xl font-black xs:text-2xl sm:text-3xl md:text-4xl">{title}</h2>
          <p className="mt-1 max-w-2xl text-xs text-white/60 sm:text-sm">{subtitle}</p>
        </div>
        <Link to="/products" className="shrink-0 text-xs font-semibold text-yellow-400 hover:underline whitespace-nowrap sm:text-sm">
          View all →
        </Link>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-2 xs:mt-5 xs:gap-3 sm:mt-8 sm:gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {items.slice(0, 4).map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}

function FirstTimeDiscountBanner() {
  const {
    isFirstTimeUser,
    firstTimeCodeApplied,
    applyFirstTimeCode,
    firstTimeDiscountPct,
  } = useCart();
  const { push } = useToast();

  if (!isFirstTimeUser) return null;

  return (
    <div className="border-y border-yellow-400/40 bg-gradient-to-r from-yellow-400/20 via-yellow-400/10 to-yellow-400/20">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-3 py-2 text-xs sm:px-6 sm:flex-row sm:gap-4 sm:py-3 sm:text-sm lg:px-8">
        <div className="flex items-center gap-2 sm:gap-3">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-yellow-400 text-xs font-black text-black xs:h-8 xs:w-8">%</span>
          <span className="font-semibold">
            🎉 First-time buyer? Use code{" "}
            <span className="rounded bg-yellow-400 px-1.5 py-0.5 font-black text-black xs:px-2">
              WELCOME{firstTimeDiscountPct}
            </span>{" "}
            for <span className="text-yellow-400 font-black">{firstTimeDiscountPct}% OFF</span>
          </span>
        </div>
        {firstTimeCodeApplied ? (
          <span className="rounded-md bg-emerald-500/20 px-2 py-1 text-xs font-bold text-emerald-400 xs:px-3 xs:py-1.5 sm:text-xs">
            ✓ Discount applied
          </span>
        ) : (
          <button
            onClick={() => {
              applyFirstTimeCode();
              push(`${firstTimeDiscountPct}% discount code applied!`);
            }}
            className="rounded-md bg-yellow-400 px-3 py-1 text-xs font-black uppercase tracking-wider text-black hover:bg-yellow-300 xs:px-4 xs:py-1.5 sm:text-xs"
          >
            Apply {firstTimeDiscountPct}% OFF →
          </button>
        )}
      </div>
    </div>
  );
}

function NewTreadmillSpotlight() {
  const { add } = useCart();
  const { push } = useToast();
  const spotlight = products.find((p) => p.id === "treadmill")!;

  return (
    <section className="relative overflow-hidden bg-neutral-950 py-12 xs:py-16 sm:py-24">
      <div className="absolute inset-0 bg-grid opacity-50" />
      <div className="relative mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 xs:gap-10 sm:gap-12 lg:grid-cols-2">
          <div className="relative mx-auto w-full max-w-xl">
            {/* Cloud popup */}
            <div className="absolute -top-6 left-4 z-20 animate-bounce xs:-top-8 xs:left-6 sm:-top-12">
              <div className="relative rounded-2xl bg-yellow-400 px-3 py-2 text-xs font-black uppercase tracking-wider text-black shadow-xl xs:px-4 xs:py-3 xs:text-sm sm:text-base">
                ✨ New Item!
                <span className="absolute -bottom-2 left-6 h-4 w-4 rotate-45 bg-yellow-400 xs:left-8" />
              </div>
            </div>
            <div
              className="absolute inset-0 -z-10 translate-y-6 scale-90 rounded-full blur-3xl"
              style={{
                background:
                  "radial-gradient(circle at 50% 55%, rgba(250,204,21,0.9) 0%, rgba(250,204,21,0.35) 30%, rgba(250,204,21,0) 65%)",
              }}
            />
            <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-neutral-800 to-neutral-900 p-4 shadow-2xl xs:p-5 sm:p-6">
              <SmartImage
                src={spotlight.image}
                fallbacks={spotlight.imageFallbacks}
                alt={spotlight.name}
                className="mx-auto max-h-[280px] xs:max-h-[350px] sm:max-h-[420px] w-full rounded-2xl object-contain"
                loading="lazy"
              />
            </div>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-yellow-400 xs:text-sm sm:text-base">Just dropped</p>
            <h2 className="mt-1 text-2xl font-black leading-tight xs:text-3xl sm:text-5xl">{spotlight.name}</h2>
            <p className="mt-2 text-sm leading-relaxed text-white/80 xs:mt-3 xs:text-base sm:mt-4 sm:text-lg">{spotlight.description}</p>
            <div className="mt-4 flex items-baseline gap-2 xs:mt-5 sm:mt-6 sm:gap-3">
              <span className="text-3xl font-black text-yellow-400 xs:text-4xl sm:text-5xl">${spotlight.price}</span>
              {spotlight.oldPrice && (
                <span className="text-base text-white/40 line-through xs:text-lg sm:text-xl">${spotlight.oldPrice}</span>
              )}
            </div>
            <ul className="mt-3 space-y-1 text-xs text-white/80 xs:mt-4 xs:space-y-1.5 xs:text-sm sm:mt-6 sm:space-y-2 sm:text-base">
              <li>⚡ Kinetic energy recovery battery stores energy as you run</li>
              <li>🔋 Recharge phones, lights, and smart devices from your workout</li>
              <li>🌱 Lower your carbon footprint while training harder</li>
              <li>📱 Bluetooth app, 12 preset programs, quiet belt motor</li>
            </ul>
            <button
              onClick={() => {
                add(spotlight);
                push(`${spotlight.name} added to cart`);
              }}
              className="mt-5 inline-block rounded-md bg-yellow-400 px-5 py-2 text-xs font-bold uppercase tracking-wide text-black hover:bg-yellow-300 xs:mt-6 xs:px-6 xs:py-2.5 xs:text-sm sm:mt-8 sm:px-8 sm:py-3"
            >
              Add to Cart →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const protein = products.filter((p) => p.category === "Protein");
  const performance = products.filter((p) => p.category === "Performance");
  const recovery = products.filter((p) => p.category === "Recovery");
  const gear = products.filter((p) => p.category === "Gear");

  return (
    <>
      {/* HERO */}
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img
            src="/images/hero.jpg"
            alt=""
            className="h-full w-full object-cover"
            onError={(e) => ((e.currentTarget as HTMLImageElement).style.display = "none")}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
        </div>

        <div className="mx-auto max-w-7xl px-3 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
          <span className="inline-flex items-center gap-2 rounded-full border border-yellow-400/40 bg-yellow-400/10 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-yellow-400 xs:px-3 xs:py-1 xs:text-[10px]">
            <span className="h-1.5 w-1.5 rounded-full bg-yellow-400" /> Free shipping over $50
          </span>
          <h1 className="mt-3 max-w-3xl text-3xl font-black leading-[0.95] xs:mt-4 xs:text-4xl sm:mt-5 sm:text-6xl lg:text-7xl">
            FUEL YOUR <span className="text-yellow-400">FITNESS</span> JOURNEY.
          </h1>
          <p className="mt-3 max-w-xl text-sm text-white/80 xs:mt-4 sm:mt-5 sm:text-lg">
            Lab-tested supplements & pro-grade gear engineered to crush plateaus and unlock your next PR.
          </p>
          <div className="mt-4 flex flex-wrap gap-2 xs:mt-5 xs:gap-3 sm:mt-8">
            <a
              href="#featured-products"
              className="rounded-md bg-yellow-400 px-4 py-2 text-xs font-bold uppercase tracking-wide text-black transition hover:bg-yellow-300 xs:px-5 xs:py-2.5 xs:text-sm"
            >
              Shop Products →
            </a>
            <Link
              to="/about"
              className="rounded-md border border-white/20 px-4 py-2 text-xs font-bold uppercase tracking-wide hover:border-yellow-400 hover:text-yellow-400 xs:px-5 xs:py-2.5 xs:text-sm"
            >
              Our Story
            </Link>
          </div>

          <div className="mt-12 grid max-w-2xl grid-cols-3 gap-6 border-t border-white/10 pt-8">
            {[["50k+", "Athletes"], ["4.8★", "Avg Rating"], ["3rd", "Party Tested"]].map(([k, v]) => (
              <div key={k}>
                <div className="text-2xl font-black text-yellow-400 sm:text-3xl">{k}</div>
                <div className="text-xs uppercase tracking-wider text-white/60">{v}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AUTO-SLIDING HERO CAROUSEL — slides left every 4s */}
      <HeroCarousel />

      {/* FIRST-TIME USER DISCOUNT */}
      <FirstTimeDiscountBanner />

      {/* MARQUEE */}
      <div className="overflow-hidden border-y border-white/10 bg-yellow-400 py-3 text-black">
        <div className="flex w-max animate-marquee gap-12 whitespace-nowrap text-sm font-black uppercase tracking-widest">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex gap-12">
              <span>★ Free Shipping $50+</span>
              <span>★ 30-Day Returns</span>
              <span>★ Lab Tested</span>
              <span>★ First-time buyers save 10%</span>
              <span>★ 50,000+ Athletes</span>
              <span>★ Subscribe & Save 15%</span>
            </div>
          ))}
        </div>
      </div>

      {/* CATEGORY SECTIONS — 4 products each */}
      <div id="featured-products">
        <CategoryRow
          anchor="protein"
          title="Protein"
          subtitle="Whey, vegan, and slow-release formulas to support every kind of goal."
          items={protein}
        />
        <CategoryRow
          anchor="performance"
          title="Performance"
          subtitle="Creatine, pre-workouts, pumps and endurance. Train harder, longer."
          items={performance}
        />
        <CategoryRow
          anchor="recovery"
          title="Recovery"
          subtitle="BCAAs, fish oil, sleep support, and glutamine — recover like a pro."
          items={recovery}
        />
        <CategoryRow
          anchor="gear"
          title="Gear"
          subtitle="Shakers, belts, wraps, and smart cardio equipment that lasts for years."
          items={gear}
        />
      </div>

      {/* NEW TREADMILL SPOTLIGHT */}
      <NewTreadmillSpotlight />

      {/* WHY US */}
      <section className="border-t border-white/10 bg-grid">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-black sm:text-4xl">
            Why <span className="text-yellow-400">50,000+</span> athletes choose us
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              { t: "Lab Tested", d: "Every batch is third-party verified for purity and potency." },
              { t: "Fast Shipping", d: "Free delivery on orders $50+. Most ship same-day." },
              { t: "Money-Back", d: "Not feeling it? 30-day no-questions-asked refund." },
            ].map((f) => (
              <div key={f.t} className="rounded-xl border border-white/10 bg-neutral-950/60 p-6">
                <div className="grid h-10 w-10 place-items-center rounded-md bg-yellow-400 font-black text-black">✓</div>
                <h3 className="mt-4 text-xl font-bold">{f.t}</h3>
                <p className="mt-1 text-sm text-white/70">{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
