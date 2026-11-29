"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  IconHome, IconSquareMenu, IconReceipt, IconShoppingBag, IconMenu, IconX,
  IconStar, IconUser, IconImages, IconMapPin, IconPhone, IconChevronRight,
} from "@/components/atoms/Icons";
import { useCart } from "@/context/CartContext";
import { openWhatsAppInquiry } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/atoms/WhatsAppIcon";
import { InstallAppButton } from "@/components/atoms/InstallAppButton";
import { useDialog } from "@/hooks/useDialog";
import { COMPANY_CONFIG } from "@/lib/config";
import { useState, useEffect } from "react";
import { AnimatePresence, motion, useScroll, useMotionValueEvent } from "framer-motion";

const TABS = [
  { label: "Home", href: "/", icon: IconHome },
  { label: "Menu", href: "/menu", icon: IconSquareMenu },
  { label: "Orders", href: "/orders", icon: IconReceipt },
];

const MORE_LINKS = [
  { label: "Party & bulk orders", href: "/party-bulk-orders", icon: IconUser, note: "Weddings, birthdays, office lunches" },
  { label: "Reviews", href: "/reviews", icon: IconStar, note: "What our guests say" },
  { label: "Gallery", href: "/gallery", icon: IconImages, note: "Dishes & kitchen" },
  { label: "About us", href: "/about", icon: IconHome, note: "Our story" },
  { label: "Contact", href: "/contact", icon: IconMapPin, note: "Phone, WhatsApp, location" },
];

/** Phone navigation: Home · Menu · Orders · Cart · More (bottom sheet). */
export function MobileBottomBar() {
  const { count, openCart } = useCart();
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const sheetRef = useDialog<HTMLDivElement>(moreOpen, () => setMoreOpen(false));

  // ALL hooks must be called BEFORE any conditional returns (React Rules of Hooks)
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    // Always show the bar at the very end of the page so the footer never ends in a blank strip
    const nearEnd = window.innerHeight + latest >= document.documentElement.scrollHeight - 140;
    if (nearEnd) {
      setHidden(false);
    } else if (latest > 50) {
      if (latest > previous) setHidden(true);
      else if (latest < previous) setHidden(false);
    } else {
      setHidden(false);
    }
  });

  useEffect(() => { setMounted(true); }, []);
  // Close the sheet whenever the page changes
  useEffect(() => { setMoreOpen(false); }, [pathname]);
  // Lock page scroll behind the sheet
  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", moreOpen);
    return () => document.documentElement.classList.remove("menu-open");
  }, [moreOpen]);

  // Hide on transactional pages only
  if (!mounted || pathname === "/checkout" || pathname === "/cart" || pathname.startsWith("/receipt")) return null;

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/"));
  const tabCls = (active: boolean) =>
    `flex flex-1 flex-col items-center justify-center gap-1 pt-2.5 pb-1 text-[10px] font-semibold uppercase tracking-wider transition-colors ${
      active ? "text-[#0B2118]" : "text-primary/70"
    }`;

  return (
    <>
      <motion.nav
        aria-label="Main"
        variants={{ visible: { y: 0 }, hidden: { y: "100%" } }}
        animate={hidden && !moreOpen ? "hidden" : "visible"}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        suppressHydrationWarning
        className="fixed bottom-0 left-0 right-0 z-50 flex items-stretch border-t border-primary/10 bg-[#F9F6F0] pb-[max(12px,env(safe-area-inset-bottom))] md:hidden"
      >
        {TABS.map(({ label, href, icon: Icon }) => {
          const active = isActive(href);
          return (
            <Link key={href} href={href} aria-current={active ? "page" : undefined} className={tabCls(active)}>
              <span className={`flex h-7 w-12 items-center justify-center rounded-full transition-colors ${active ? "bg-[#C9A24A]/25" : ""}`}>
                <Icon size={19} strokeWidth={active ? 2 : 1.6} />
              </span>
              {label}
            </Link>
          );
        })}

        {/* Cart */}
        <button
          onClick={openCart}
          suppressHydrationWarning
          aria-label={count > 0 ? `Cart, ${count} ${count === 1 ? "item" : "items"}` : "Cart"}
          className={tabCls(false)}
        >
          <span className="relative flex h-7 w-12 items-center justify-center">
            <IconShoppingBag size={19} strokeWidth={1.6} />
            {count > 0 && (
              <span aria-hidden="true" className="absolute -top-1 right-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#C9A24A] px-1 text-[9px] font-bold text-[#0B2118]">
                {count > 9 ? "9+" : count}
              </span>
            )}
          </span>
          Cart
        </button>

        {/* More */}
        <button
          onClick={() => setMoreOpen(true)}
          suppressHydrationWarning
          aria-haspopup="dialog"
          aria-expanded={moreOpen}
          className={tabCls(moreOpen)}
        >
          <span className={`flex h-7 w-12 items-center justify-center rounded-full ${moreOpen ? "bg-[#C9A24A]/25" : ""}`}>
            <IconMenu size={19} strokeWidth={1.6} />
          </span>
          More
        </button>
      </motion.nav>

      {/* "More" bottom sheet */}
      <AnimatePresence>
        {moreOpen && (
          <>
            <motion.div
              key="more-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              aria-hidden="true"
              onClick={() => setMoreOpen(false)}
              className="fixed inset-0 z-[60] bg-black/40 md:hidden"
            />
            <motion.div
              key="more-sheet"
              ref={sheetRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="more-sheet-title"
              tabIndex={-1}
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 32, stiffness: 320 }}
              className="fixed inset-x-0 bottom-0 z-[70] max-h-[85vh] overflow-y-auto rounded-t-[28px] bg-[#F9F6F0] px-5 pb-[max(20px,env(safe-area-inset-bottom))] pt-3 shadow-2xl md:hidden"
            >
              <div aria-hidden="true" className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-primary/20" />
              <div className="flex items-center justify-between">
                <h2 id="more-sheet-title" className="font-serif text-2xl text-[#0B2118]">More</h2>
                <button onClick={() => setMoreOpen(false)} aria-label="Close" className="-mr-2 flex h-11 w-11 items-center justify-center text-primary/70">
                  <IconX size={20} />
                </button>
              </div>

              <ul className="mt-3 divide-y divide-primary/10 rounded-2xl border border-primary/10 bg-white">
                {MORE_LINKS.map(({ label, href, icon: Icon, note }) => (
                  <li key={href}>
                    <Link href={href} className="flex items-center gap-4 px-4 py-3.5" aria-current={isActive(href) ? "page" : undefined}>
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F4EFE3] text-[#7D6020]">
                        <Icon size={18} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[15px] font-semibold text-[#0B2118]">{label}</span>
                        <span className="block truncate text-xs text-primary/70">{note}</span>
                      </span>
                      <IconChevronRight size={16} className="text-primary/50" />
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <button
                  onClick={() => openWhatsAppInquiry()}
                  className="flex h-12 items-center justify-center gap-2 rounded-2xl bg-[#25D366] text-sm font-semibold text-[#0B2118]"
                >
                  <WhatsAppIcon className="h-5 w-5" /> WhatsApp
                </button>
                <a
                  href={`tel:${COMPANY_CONFIG.phone.replace(/\s+/g, "")}`}
                  className="flex h-12 items-center justify-center gap-2 rounded-2xl border border-primary/15 bg-white text-sm font-semibold text-[#0B2118]"
                >
                  <IconPhone size={16} /> Call us
                </a>
              </div>

              <div className="mt-4">
                <InstallAppButton />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
