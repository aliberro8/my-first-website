import { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { categories, products, type Category } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function Products() {
  const [params, setParams] = useSearchParams();
  const initialCat = (params.get("cat") as Category) || "All";
  const [active, setActive] = useState<Category>(initialCat);
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<"featured" | "low" | "high" | "rating">("featured");

  useEffect(() => {
    if (active === "All") params.delete("cat");
    else params.set("cat", active);
    setParams(params, { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  const list = useMemo(() => {
    let arr = products.filter((p) => active === "All" || p.category === active);
    if (q.trim()) {
      const s = q.toLowerCase();
      arr = arr.filter((p) => p.name.toLowerCase().includes(s) || p.tagline.toLowerCase().includes(s));
    }
    if (sort === "low") arr = [...arr].sort((a, b) => a.price - b.price);
    if (sort === "high") arr = [...arr].sort((a, b) => b.price - a.price);
    if (sort === "rating") arr = [...arr].sort((a, b) => b.rating - a.rating);
    return arr;
  }, [active, q, sort]);

  return (
    <div className="mx-auto max-w-7xl px-3 py-6 xs:py-8 sm:py-12 sm:px-6 lg:px-8">
      <div className="border-b border-white/10 pb-4 xs:pb-5 sm:pb-8">
        <p className="text-[9px] font-bold uppercase tracking-wider text-yellow-400 xs:text-[10px] sm:text-sm">Shop</p>
        <h1 className="mt-1 text-xl font-black xs:text-2xl sm:text-4xl md:text-5xl">All Products</h1>
        <p className="mt-1.5 max-w-2xl text-xs text-white/70 xs:mt-2 sm:mt-2 sm:text-sm">
          Browse our full catalog of supplements, performance fuel, recovery formulas, and pro gear.
        </p>
      </div>

      {/* Filters */}
      <div className="mt-4 flex flex-col gap-2.5 xs:mt-5 xs:gap-3 sm:mt-8 sm:gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-1 xs:gap-1.5 sm:gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`rounded-full px-2 py-1 text-[9px] font-bold uppercase tracking-wider transition xs:px-3 xs:text-[10px] sm:px-4 sm:py-1.5 sm:text-xs ${
                active === c
                  ? "bg-yellow-400 text-black"
                  : "border border-white/15 text-white/80 hover:border-yellow-400 hover:text-yellow-400"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-2 xs:gap-2.5 sm:flex-row sm:gap-2 lg:max-w-sm">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search..."
            className="w-full rounded-md border border-white/15 bg-white/5 px-2.5 py-2 text-xs placeholder-white/40 focus:border-yellow-400 focus:outline-none xs:px-3 sm:text-sm"
          />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as typeof sort)}
            className="rounded-md border border-white/15 bg-neutral-900 px-2.5 py-2 text-xs focus:border-yellow-400 focus:outline-none xs:px-3 sm:text-sm"
          >
            <option value="featured">Featured</option>
            <option value="low">Price: Low → High</option>
            <option value="high">Price: High → Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </div>

      <p className="mt-3 text-xs text-white/50 xs:mt-4 sm:mt-6 sm:text-sm">{list.length} product{list.length === 1 ? "" : "s"}</p>

      {list.length === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-white/15 p-6 text-center text-xs text-white/60 xs:mt-8 xs:p-8 sm:mt-12 sm:p-12 sm:text-sm">
          No products match your filters.
        </div>
      ) : (
        <div className="mt-4 grid grid-cols-2 gap-2 xs:gap-2.5 sm:mt-6 sm:gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {list.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
