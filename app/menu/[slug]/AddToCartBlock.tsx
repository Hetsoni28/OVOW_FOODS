"use client";

import { useState } from "react";
import { IconPlus, IconMinus, IconCheck, IconShoppingBag, IconArrowRight, IconBellOff, IconStatusAvailable, IconStatusLimited, IconStatusSoldOut, IconSwaminarayan, IconPaneer, IconCheese, IconRaita, IconOnionGarlic } from "@/components/atoms/Icons";
import { useCart } from "@/context/CartContext";
import { Product } from "@/types";
import { motion, AnimatePresence } from "framer-motion";

export function AddToCartBlock({ product }: { product: Product }) {
  const { addItem, openCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [floatingPop, setFloatingPop] = useState<number | null>(null);
  const [wantsRaita, setWantsRaita] = useState(true);
  const [variant, setVariant] = useState<'regular' | 'swaminarayan'>('regular');
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);

  // Global paid extras — available on every product
  const EXTRAS_LIST = [
    { id: 'paneer', name: 'Extra Paneer', Icon: IconPaneer, price: 50, desc: 'Rich, soft paneer cubes' },
    { id: 'cheese', name: 'Extra Cheese', Icon: IconCheese, price: 50, desc: 'Melted cheese topping' },
    { id: 'raita',  name: 'Extra Raita',  Icon: IconRaita,  price: 79, desc: 'Freshly prepared boondi raita' },
  ];

  const toggleExtra = (id: string) => {
    setSelectedExtras((prev) =>
      prev.includes(id) ? prev.filter((e) => e !== id) : [...prev, id]
    );
  };

  const extrasTotal = EXTRAS_LIST.filter((e) => selectedExtras.includes(e.id)).reduce((sum, e) => sum + e.price, 0);
  const totalPerUnit = product.price + extrasTotal;

  // Resolve status: new field takes priority, legacy boolean as fallback
  const status = product.availabilityStatus ?? (product.available === false ? 'soldout' : 'available');
  const isSoldOut = status === 'soldout' || product.available === false; // matches the product page badge
  const isLimited = status === 'limited';

  const handleDecrease = () => setQuantity((q) => Math.max(1, q - 1));
  const handleIncrease = () => setQuantity((q) => q + 1);

  const handleAdd = () => {
    if (isSoldOut) return;
    const chosenExtras = EXTRAS_LIST.filter((e) => selectedExtras.includes(e.id)).map((e) => ({ name: e.name, price: e.price }));
    for (let i = 0; i < quantity; i++) {
      addItem({
        ...product,
        price: product.price + extrasTotal, // bake extras price into cart item price
        variant,
        addons: product.includedRaita ? { wantsRaita } : undefined,
        extras: chosenExtras.length > 0 ? chosenExtras : undefined,
      });
    }
    setAdded(true);
    setFloatingPop(quantity);

    setTimeout(() => setFloatingPop(null), 1000);
    setTimeout(() => {
      setAdded(false);
      setQuantity(1);
      openCart();
    }, 800);
  };

  // ── SOLD OUT STATE ─────────────────────────────────────────────────────────
  if (isSoldOut) {
    return (
      <div className="mt-12 pt-8 border-t border-primary/10">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2 bg-red-50 border border-red-200 px-4 py-2.5 w-fit">
            <IconStatusSoldOut size={12} />
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-red-600">
              Currently Unavailable
            </span>
          </div>
          <div className="bg-primary/[0.03] border border-primary/[0.08] p-5">
            <div className="flex items-start gap-3">
              <IconBellOff size={18} className="text-primary/30 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm font-semibold text-primary/70">
                  We&apos;re preparing something delicious.
                </p>
                <p className="text-xs text-primary/70 mt-1 leading-relaxed">
                  This item is temporarily unavailable. Please check back soon or explore our other dishes.
                </p>
              </div>
            </div>
          </div>
          <button
            disabled
            className="w-full flex items-center justify-center gap-3 px-8 py-4 bg-primary/5 text-primary/70 cursor-not-allowed border border-primary/[0.08]"
          >
            <IconShoppingBag size={18} />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em]">
              Not Available Right Now
            </span>
          </button>
        </div>
      </div>
    );
  }

  // ── AVAILABLE / LIMITED STATE ───────────────────────────────────────
  return (
    <div className="mt-12 pt-8 border-t border-primary/10">

      {/* ── Availability Status Banner ── */}
      {isLimited ? (
        <div className="flex items-center gap-2 mb-6 bg-amber-50 border border-amber-200 px-4 py-2.5">
          <IconStatusLimited size={13} />
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-amber-700">
            Limited Availability Today — Order soon!
          </span>
        </div>
      ) : (
        <div className="flex items-center gap-2 mb-6">
          <IconStatusAvailable size={13} />
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#2E7D4F]">
            Freshly Available Today
          </span>
        </div>
      )}

      {/* ── Customise: app-style option groups (real radio / checkbox inputs) ── */}
      <OptionGroup title="Preparation style" hint="Required · Pick 1">
        <OptionRow
          type="radio" name="variant" checked={variant === "regular"} onChange={() => setVariant("regular")}
          icon={<IconOnionGarlic size={30} className="text-[#0B2118]" />}
          title="Regular" desc="Cooked with onion & garlic"
        />
        <OptionRow
          type="radio" name="variant" checked={variant === "swaminarayan"} onChange={() => setVariant("swaminarayan")}
          icon={<IconSwaminarayan size={30} />}
          title="Swaminarayan" desc="No onion, no garlic"
        />
      </OptionGroup>

      {product.includedRaita && (
        <OptionGroup title="On the house" hint="Free with this dish">
          <OptionRow
            type="checkbox" checked={wantsRaita} onChange={() => setWantsRaita((v) => !v)}
            icon={<IconRaita size={30} className="text-[#0B2118]" />}
            title="Boondi raita" desc="The perfect companion to your biryani"
            price={<span className="text-xs font-bold uppercase tracking-wider text-[#14532D]">Free</span>}
          />
        </OptionGroup>
      )}

      <OptionGroup title="Make it extra" hint="Optional · Add any">
        {EXTRAS_LIST.map((extra) => (
          <OptionRow
            key={extra.id}
            type="checkbox" checked={selectedExtras.includes(extra.id)} onChange={() => toggleExtra(extra.id)}
            icon={<extra.Icon size={30} className="text-[#0B2118]" />}
            title={extra.name} desc={extra.desc}
            price={<span className="text-[15px] font-semibold tabular-nums text-[#0B2118]">+₹{extra.price}</span>}
          />
        ))}
      </OptionGroup>

      {/* ── QUANTITY + ADD BUTTON ─── */}
      {/* Phones: sticky order bar above the bottom navigation; desktop: inline */}
      <div className="fixed inset-x-3 bottom-[80px] z-40 flex items-center gap-3 rounded-2xl border border-primary/10 bg-white/95 p-2.5 shadow-[0_10px_30px_rgba(11,33,24,0.18)] backdrop-blur-md md:static md:z-auto md:flex-row md:gap-4 md:rounded-none md:border-0 md:bg-transparent md:p-0 md:shadow-none md:backdrop-blur-none lg:gap-5">

        {/* Quantity Selector */}
        <div className="flex shrink-0 items-center gap-1 md:gap-6 bg-[#F8F4EA] md:bg-white/60 md:backdrop-blur-md px-1 md:px-6 py-1 md:py-3 rounded-xl md:rounded-none border border-primary/10 shadow-sm">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={handleDecrease}
            aria-label="Decrease quantity"
            className="w-10 h-10 rounded-none bg-primary/5 flex items-center justify-center text-primary/70 hover:text-primary hover:bg-primary/10 transition-colors disabled:opacity-30 disabled:hover:bg-primary/5"
            disabled={quantity <= 1}
          >
            <IconMinus size={18} strokeWidth={2.5} />
          </motion.button>

          <div className="relative w-8 h-8 flex items-center justify-center overflow-hidden" aria-live="polite" aria-label={`Quantity ${quantity}`} role="status">
            <AnimatePresence mode="popLayout">
              <motion.span
                key={quantity}
                initial={{ y: 20, opacity: 0, scale: 0.8 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                exit={{ y: -20, opacity: 0, scale: 0.8 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                className="absolute font-serif text-2xl font-bold text-primary"
              >
                {quantity}
              </motion.span>
            </AnimatePresence>
          </div>

          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={handleIncrease}
            aria-label="Increase quantity"
            className="w-10 h-10 rounded-none bg-primary/5 flex items-center justify-center text-primary/70 hover:text-primary hover:bg-primary/10 transition-colors"
          >
            <IconPlus size={18} strokeWidth={2.5} />
          </motion.button>
        </div>

        {/* Add Button */}
        <motion.button
          whileHover={!added ? { scale: 1.02, y: -2 } : {}}
          whileTap={{ scale: 0.98 }}
          onClick={handleAdd}
          disabled={added}
          suppressHydrationWarning
          className={`group relative overflow-hidden flex-1 min-w-0 flex items-center justify-between px-4 md:px-8 py-3.5 md:py-4 rounded-xl md:rounded-none transition-all duration-500 shadow-xl ${
            added
              ? "bg-[#25D366] shadow-[#25D366]/30 text-white"
              : "bg-[#C9A24A] shadow-[#C9A24A]/20 text-[#0B2118] hover:bg-[#0B2118] hover:text-white hover:shadow-[#0B2118]/20"
          }`}
        >
          {!added && (
            <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 pointer-events-none" />
          )}

          <div className="flex items-center gap-3">
            <AnimatePresence mode="popLayout">
              {added ? (
                <motion.div
                  key="check"
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 200, damping: 15 }}
                >
                  <IconCheck size={20} strokeWidth={3} />
                </motion.div>
              ) : (
                <motion.div key="bag" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                  <IconShoppingBag size={20} className="text-white/80" />
                </motion.div>
              )}
            </AnimatePresence>
            <span className="text-[11px] font-bold uppercase tracking-[0.2em]">
              {added ? <>Added<span className="hidden md:inline"> to Cart</span></> : <>Add<span className="hidden md:inline"> to Order</span></>}
            </span>
          </div>

          <AnimatePresence>
            {floatingPop !== null && (
              <motion.div
                initial={{ opacity: 0, y: 0, scale: 0.5 }}
                animate={{ opacity: 1, y: -60, scale: 1.5 }}
                exit={{ opacity: 0, y: -80, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="absolute top-1/2 left-1/4 text-white font-serif font-bold text-2xl pointer-events-none drop-shadow-xl"
              >
                +{floatingPop}
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence mode="popLayout">
            {!added && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex items-center gap-3"
              >
                <div className="w-px h-6 bg-white/20" />
                <span className="font-serif text-xl font-bold tracking-wider">
                  ₹{(totalPerUnit * quantity).toLocaleString("en-IN")}
                </span>
                <IconArrowRight size={16} className="text-white/50" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </div>
  );
}

/* ── Option group + row (app-style customise list) ─────────────────────── */

function OptionGroup({ title, hint, children }: { title: string; hint: string; children: React.ReactNode }) {
  return (
    <fieldset className="mb-5 overflow-hidden rounded-2xl border border-primary/10 bg-white">
      <legend className="sr-only">{title}</legend>
      <div aria-hidden="true" className="flex items-baseline justify-between border-b border-primary/10 px-4 py-3">
        <span className="font-serif text-lg text-[#0B2118]">{title}</span>
        <span className="text-[11px] font-semibold uppercase tracking-wider text-primary/70">{hint}</span>
      </div>
      <div className="divide-y divide-primary/10">{children}</div>
    </fieldset>
  );
}

function OptionRow({
  type, name, checked, onChange, icon, title, desc, price,
}: {
  type: "radio" | "checkbox";
  name?: string;
  checked: boolean;
  onChange: () => void;
  icon: React.ReactNode;
  title: string;
  desc: string;
  price?: React.ReactNode;
}) {
  return (
    <label
      className={`flex min-h-[72px] cursor-pointer items-center gap-3.5 px-4 py-3 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-inset has-[:focus-visible]:ring-[#86671C] ${
        checked ? "bg-[#C9A24A]/10" : "hover:bg-primary/[0.03]"
      }`}
    >
      <input type={type} name={name} checked={checked} onChange={onChange} className="sr-only" />
      <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-colors ${checked ? "bg-white shadow-sm" : "bg-[#F4EFE3]"}`}>
        {icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[15px] font-semibold text-[#0B2118]">{title}</span>
        <span className="block text-xs leading-snug text-primary/70">{desc}</span>
      </span>
      {price && <span className="shrink-0">{price}</span>}
      {type === "radio" ? (
        <span aria-hidden="true" className={`flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full border-2 transition-colors ${checked ? "border-[#1F6B40]" : "border-primary/30"}`}>
          {checked && <span className="h-3 w-3 rounded-full bg-[#1F6B40]" />}
        </span>
      ) : (
        <span aria-hidden="true" className={`flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-md border-2 transition-colors ${checked ? "border-[#1F6B40] bg-[#1F6B40]" : "border-primary/30 bg-white"}`}>
          {checked && <IconCheck size={13} strokeWidth={3} className="text-white" />}
        </span>
      )}
    </label>
  );
}
