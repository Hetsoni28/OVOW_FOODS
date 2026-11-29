"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { getLineKey } from "@/lib/cart";
import { productImageAlt } from "@/lib/seo";
import { IconSearch, IconX, IconMinus, IconPlus, IconUtensilsCrossed } from "@/components/atoms/Icons";
import type { Product, Category } from "@/types";

/**
 * App-style menu for phones (shown below the md breakpoint):
 * sticky search + category chips, one scrolling list grouped by category,
 * full-width dish rows with an ADD button that turns into a quantity stepper.
 */

// Navbar (~72px) + this sticky bar (~112px): where section headings should land when jumped to
const STICKY_OFFSET = 190;

const categoryOf = (p: Product) =>
  (typeof p.category === "string" ? p.category : p.category?.name) || "More dishes";
const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const isTop = (p: Product) => !!(p.signature || p.isBestSeller || p.isBestseller);

export function MobileMenuView({ products, categories }: { products: Product[]; categories: Category[] }) {
  const [query, setQuery] = useState("");
  const [activeCat, setActiveCat] = useState<string>("");
  const chipsRef = useRef<HTMLDivElement>(null);

  // Group dishes by category in the menu's category order; best-sellers first inside each group
  const groups = useMemo(() => {
    const order = categories.map((c) => c.name);
    const map = new Map<string, Product[]>();
    for (const p of products) {
      const c = categoryOf(p);
      map.set(c, [...(map.get(c) ?? []), p]);
    }
    const names = [...map.keys()].sort((a, b) => {
      const ia = order.indexOf(a), ib = order.indexOf(b);
      return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
    });
    return names.map((name) => ({
      name,
      id: `cat-${slugify(name)}`,
      items: [...map.get(name)!].sort((a, b) => Number(isTop(b)) - Number(isTop(a))),
    }));
  }, [products, categories]);

  const q = query.trim().toLowerCase();
  const results = useMemo(
    () =>
      q
        ? products.filter(
            (p) =>
              p.name.toLowerCase().includes(q) ||
              p.description?.toLowerCase().includes(q) ||
              categoryOf(p).toLowerCase().includes(q)
          )
        : [],
    [products, q]
  );

  // Scroll-spy: highlight the chip of the section currently under the sticky bar
  useEffect(() => {
    if (q) return;
    const sections = groups.map((g) => document.getElementById(g.id)).filter(Boolean) as HTMLElement[];
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveCat(visible[0].target.id);
      },
      { rootMargin: `-${STICKY_OFFSET}px 0px -55% 0px` }
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, [groups, q]);

  // Keep the active chip visible in the horizontal strip
  useEffect(() => {
    const chip = chipsRef.current?.querySelector<HTMLElement>(`[data-cat="${activeCat}"]`);
    chip?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }, [activeCat]);

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    setActiveCat(id);
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - STICKY_OFFSET + 8, behavior: "smooth" });
  };

  return (
    <div className="pb-44">
      {/* Sticky toolbar: search + category chips */}
      <div className="sticky top-[72px] z-30 -mx-4 border-b border-primary/10 bg-[#F8F4EA]/95 px-4 pb-3 pt-3 backdrop-blur-md">
        <label className="relative block">
          <span className="sr-only">Search dishes</span>
          <IconSearch size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-primary/70" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search biryani, paneer, dal…"
            autoComplete="off"
            enterKeyHint="search"
            className="h-12 w-full rounded-2xl border border-primary/10 bg-white pl-11 pr-11 text-[15px] text-primary shadow-sm placeholder:text-primary/60 focus:border-[#86671C] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-1 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center text-primary/70"
            >
              <IconX size={16} />
            </button>
          )}
        </label>

        {!q && (
          <nav aria-label="Menu categories" className="mt-3">
            <div ref={chipsRef} className="-mx-4 flex gap-2 overflow-x-auto px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {groups.map((g) => {
                const active = activeCat === g.id;
                return (
                  <button
                    key={g.id}
                    type="button"
                    data-cat={g.id}
                    onClick={() => jumpTo(g.id)}
                    aria-current={active ? "true" : undefined}
                    className={`flex h-9 shrink-0 items-center gap-1.5 rounded-full border px-4 text-[13px] font-semibold transition-colors ${
                      active ? "border-[#0B2118] bg-[#0B2118] text-white" : "border-primary/15 bg-white text-primary"
                    }`}
                  >
                    {g.name}
                    <span className={`text-[11px] font-medium ${active ? "text-white/70" : "text-primary/70"}`}>{g.items.length}</span>
                  </button>
                );
              })}
            </div>
          </nav>
        )}
      </div>

      {q ? (
        <section aria-labelledby="search-results-title" className="pt-5">
          <h2 id="search-results-title" className="text-[13px] font-semibold text-primary/70">
            {results.length} {results.length === 1 ? "result" : "results"} for &ldquo;{query.trim()}&rdquo;
          </h2>
          {results.length ? (
            <ul className="mt-2 divide-y divide-primary/10">
              {results.map((p) => (
                <li key={p.slug}>
                  <DishRow product={p} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="py-16 text-center">
              <IconUtensilsCrossed size={32} className="mx-auto text-primary/40" />
              <p className="mt-4 font-serif text-xl text-primary">Nothing matches that</p>
              <p className="mt-1 text-sm text-primary/70">Try &ldquo;biryani&rdquo;, &ldquo;paneer&rdquo; or &ldquo;roti&rdquo;.</p>
              <button type="button" onClick={() => setQuery("")} className="mt-6 h-11 rounded-full bg-[#0B2118] px-6 text-sm font-semibold text-white">
                Show full menu
              </button>
            </div>
          )}
        </section>
      ) : (
        groups.map((g) => (
          <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`} className="scroll-mt-[190px] pt-7">
            <h2 id={`${g.id}-title`} className="flex items-baseline justify-between font-serif text-2xl text-[#0B2118]">
              {g.name}
              <span className="font-sans text-xs font-semibold text-primary/70">
                {g.items.length} {g.items.length === 1 ? "dish" : "dishes"}
              </span>
            </h2>
            <ul className="mt-1 divide-y divide-primary/10">
              {g.items.map((p) => (
                <li key={p.slug}>
                  <DishRow product={p} />
                </li>
              ))}
            </ul>
          </section>
        ))
      )}
    </div>
  );
}

/* ── One dish row ─────────────────────────────────────────────────────────── */

function DishRow({ product }: { product: Product }) {
  const { items, addItem, increment, decrement } = useCart();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const status = product.availabilityStatus ?? (product.available === false ? "soldout" : "available");
  const soldOut = status === "soldout" || product.available === false;
  const preOrder = status === "preorder";
  const limited = status === "limited";

  // The plain (no customisation) line for this dish — what ADD creates
  const lineKey = getLineKey({ slug: product.slug, variant: "regular" });
  const qty = mounted ? items.find((i) => getLineKey(i) === lineKey)?.quantity ?? 0 : 0;

  const rating = Number((product as { avgRating?: number }).avgRating);
  const reviews = Number((product as { reviewCount?: number }).reviewCount);
  const hasDiscount = !!product.originalPrice && product.originalPrice > product.price;

  const tap = () => {
    try { navigator.vibrate?.(8); } catch {}
  };

  return (
    <article className={`flex gap-4 py-5 ${soldOut ? "opacity-60" : ""}`}>
      {/* Text side */}
      <Link href={`/menu/${product.slug}`} className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span aria-label="Vegetarian" role="img" className="flex h-4 w-4 items-center justify-center rounded-[3px] border border-[#2E7D4F]">
            <span className="h-2 w-2 rounded-full bg-[#2E7D4F]" />
          </span>
          {isTop(product) && !soldOut && (
            <span className="text-[11px] font-semibold text-[#7D6020]">
              {product.signature ? "★ Signature" : "★ Bestseller"}
            </span>
          )}
          {limited && !soldOut && <span className="text-[11px] font-semibold text-amber-800">Limited today</span>}
          {preOrder && <span className="text-[11px] font-semibold text-purple-800">Pre-order</span>}
        </div>
        <h3 className="mt-1.5 font-serif text-[17px] leading-snug text-[#0B2118]">{product.name}</h3>
        <p className="mt-1 flex items-baseline gap-2 text-[15px] font-semibold text-[#0B2118]">
          ₹{product.price}
          {hasDiscount && <span className="text-xs font-normal text-primary/70 line-through">₹{product.originalPrice}</span>}
        </p>
        {rating > 0 && reviews > 0 && (
          <p className="mt-1 text-xs text-primary/70">
            <span className="font-semibold text-[#2E7D4F]">★ {rating.toFixed(1)}</span> · {reviews} {reviews === 1 ? "review" : "reviews"}
          </p>
        )}
        {product.description && <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-primary/70">{product.description}</p>}
      </Link>

      {/* Photo + ADD */}
      <div className="w-[118px] shrink-0">
        <div className="relative pb-4">
        <Link href={`/menu/${product.slug}`} tabIndex={-1} aria-hidden="true" className="block h-[118px] w-[118px] overflow-hidden rounded-2xl bg-primary/5">
          {product.thumbnailUrl ? (
            <Image src={product.thumbnailUrl} alt={productImageAlt(product)} width={236} height={236} sizes="118px" className="h-full w-full object-cover" />
          ) : (
            <span className="flex h-full w-full items-center justify-center text-primary/30">
              <IconUtensilsCrossed size={28} />
            </span>
          )}
        </Link>

        <div className="absolute inset-x-2 bottom-0">
          {soldOut ? (
            <span className="flex h-10 w-full items-center justify-center rounded-xl border border-primary/15 bg-white text-[12px] font-bold uppercase text-primary/70 shadow-md">
              Sold out
            </span>
          ) : qty === 0 ? (
            <button
              type="button"
              onClick={() => { tap(); addItem({ ...product, variant: "regular" }); }}
              aria-label={`Add ${product.name} to cart`}
              className="flex h-10 w-full items-center justify-center rounded-xl border border-[#2E7D4F]/40 bg-white text-[14px] font-extrabold tracking-wide text-[#1F6B40] shadow-md active:scale-95 transition-transform"
            >
              ADD
            </button>
          ) : (
            <div className="flex h-10 w-full items-center justify-between rounded-xl bg-[#1F6B40] text-white shadow-md" role="group" aria-label={`${product.name} quantity`}>
              <button type="button" onClick={() => { tap(); decrement(lineKey); }} aria-label={qty === 1 ? `Remove ${product.name}` : `Decrease ${product.name}`} className="flex h-10 w-9 items-center justify-center active:scale-90">
                <IconMinus size={16} strokeWidth={3} />
              </button>
              <span className="text-[15px] font-bold tabular-nums" aria-live="polite">{qty}</span>
              <button type="button" onClick={() => { tap(); increment(lineKey); }} aria-label={`Increase ${product.name}`} className="flex h-10 w-9 items-center justify-center active:scale-90">
                <IconPlus size={16} strokeWidth={3} />
              </button>
            </div>
          )}
        </div>
        </div>
        {!soldOut && (
          <Link href={`/menu/${product.slug}`} className="mt-1 block py-1.5 text-center text-xs text-primary/70 underline-offset-2 hover:underline">
            Customise
          </Link>
        )}
      </div>
    </article>
  );
}
