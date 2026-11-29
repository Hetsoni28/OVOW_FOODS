import Link from "next/link";
import {
  IconPhone, IconInstagram, IconFacebook, IconMapPin, IconMail, IconClock, IconArrowRight, IconNavigation,
  IconLeaf, IconShieldCheck, IconChefHat,
} from "@/components/atoms/Icons";
import { IconSwaminarayan } from "@/components/atoms/Icons";
import { WhatsAppIcon } from "@/components/atoms/WhatsAppIcon";
import { Logo } from "@/components/atoms/Logo";
import { COMPANY_CONFIG } from "@/lib/config";

const ORDER_LINKS = [
  { label: "Full menu", href: "/menu" },
  { label: "Dum Matka Biryani", href: "/menu/dum-matka-biryani" },
  { label: "Party & bulk orders", href: "/party-bulk-orders" },
  { label: "Your orders", href: "/orders" },
];

const COMPANY_LINKS = [
  { label: "About us", href: "/about" },
  { label: "Reviews", href: "/reviews" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

const PROMISES = [
  { icon: IconLeaf, text: "100% pure vegetarian" },
  { icon: null, text: "Swaminarayan option" },
  { icon: IconShieldCheck, text: "No preservatives" },
  { icon: IconChefHat, text: "Freshly cooked daily" },
];

const WHATSAPP_URL = `https://wa.me/${COMPANY_CONFIG.whatsapp}?text=${encodeURIComponent("Hello OVOW FOODS! I'd like to place an order.")}`;
const TEL = `tel:${COMPANY_CONFIG.phone.replace(/\s+/g, "")}`;

export function Footer() {
  const { value, count } = COMPANY_CONFIG.googleRating;

  return (
    <footer className="mt-auto bg-[#123B2A] text-white">
      {/* ── Order strip ─────────────────────────────────────────────── */}
      <div className="border-b border-white/10">
        <div className="container-x flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between md:py-12">
          <div>
            <p className="font-serif text-3xl leading-tight md:text-4xl">
              Hungry? <em className="text-[#E9D9AE]">Order in a few taps.</em>
            </p>
            <p className="mt-2 text-sm text-white/70">Delivery & takeaway from Ghatlodiya · Open daily till 4 am</p>
          </div>
          <div className="grid grid-cols-3 gap-2 md:flex md:gap-3">
            <Link
              href="/menu"
              className="col-span-3 flex h-12 items-center justify-center gap-2 rounded-xl bg-[#C9A24A] px-6 text-[13px] font-semibold uppercase tracking-[0.14em] text-[#0B2118] transition-colors hover:bg-[#F4EFE3] md:col-span-1"
            >
              Order now <IconArrowRight size={16} />
            </Link>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="col-span-2 flex h-12 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 text-[13px] font-semibold text-[#0B2118] transition-opacity hover:opacity-90 md:col-span-1"
            >
              <WhatsAppIcon className="h-5 w-5" /> WhatsApp
            </a>
            <a
              href={TEL}
              aria-label={`Call ${COMPANY_CONFIG.phone}`}
              className="flex h-12 items-center justify-center gap-2 rounded-xl border border-white/20 px-5 text-[13px] font-semibold transition-colors hover:border-white/50"
            >
              <IconPhone size={16} /> <span className="hidden md:inline">Call</span>
            </a>
          </div>
        </div>
      </div>

      {/* ── Main grid ───────────────────────────────────────────────── */}
      <div className="container-x grid gap-10 py-12 md:grid-cols-12 md:gap-8 md:py-16">
        {/* Brand */}
        <div className="md:col-span-4">
          <Link href="/" className="inline-flex items-center gap-3" aria-label="OVOW FOODS — home">
            <Logo className="h-12 w-12" />
            <span className="font-serif text-2xl font-bold tracking-tight">OVOW FOODS</span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
            A 100% pure veg premium cloud kitchen in Ahmedabad — fresh, hygienic food with ghar jaisa swaad.
          </p>

          <a
            href={COMPANY_CONFIG.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2.5 rounded-xl border border-white/15 px-3.5 py-2.5 text-sm transition-colors hover:border-white/40"
          >
            <span className="font-serif text-lg text-white">{value}</span>
            <span aria-hidden="true" className="tracking-[0.08em] text-[#F4C542]">★★★★★</span>
            <span className="text-xs text-white/70">{count} Google reviews</span>
          </a>

          <div className="mt-5 flex gap-2">
            {[
              { href: COMPANY_CONFIG.instagram, label: "OVOW FOODS on Instagram", icon: <IconInstagram size={18} /> },
              { href: COMPANY_CONFIG.facebook, label: "OVOW FOODS on Facebook", icon: <IconFacebook size={18} /> },
              { href: COMPANY_CONFIG.mapsUrl, label: "OVOW FOODS on Google Maps", icon: <IconMapPin size={18} /> },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-[#C9A24A] hover:text-[#C9A24A]"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Link columns */}
        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 md:col-span-4">
          {[
            { title: "Order", links: ORDER_LINKS },
            { title: "Company", links: COMPANY_LINKS },
          ].map((col) => (
            <div key={col.title}>
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#C9A24A]">{col.title}</h2>
              <ul className="mt-4 space-y-1">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="inline-block py-1.5 text-[15px] text-white/80 transition-colors hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        {/* Kitchen info */}
        <div className="md:col-span-4">
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#C9A24A]">The kitchen</h2>
          <ul className="mt-4 space-y-4 text-[15px] text-white/80">
            <li className="flex gap-3">
              <IconMapPin size={18} className="mt-0.5 shrink-0 text-[#C9A24A]" />
              <span>
                {COMPANY_CONFIG.address}
                <a href={COMPANY_CONFIG.directionsUrl} target="_blank" rel="noopener noreferrer" className="mt-1 flex items-center gap-1.5 py-1 text-sm font-semibold text-[#E9D9AE] hover:text-white">
                  <IconNavigation size={14} /> Get directions
                </a>
              </span>
            </li>
            <li className="flex gap-3">
              <IconClock size={18} className="mt-0.5 shrink-0 text-[#C9A24A]" />
              <span>Open daily · 11 am – 4 am<br /><span className="text-sm text-white/70">Delivery & takeaway</span></span>
            </li>
            <li className="flex gap-3">
              <IconPhone size={18} className="mt-0.5 shrink-0 text-[#C9A24A]" />
              <a href={TEL} className="py-0.5 hover:text-white">{COMPANY_CONFIG.phone}</a>
            </li>
            <li className="flex gap-3">
              <IconMail size={18} className="mt-0.5 shrink-0 text-[#C9A24A]" />
              <a href={`mailto:${COMPANY_CONFIG.email}`} className="py-0.5 hover:text-white">{COMPANY_CONFIG.email}</a>
            </li>
          </ul>
        </div>
      </div>

      {/* ── Promises ────────────────────────────────────────────────── */}
      <div className="border-t border-white/10">
        <ul className="container-x grid grid-cols-2 gap-x-4 gap-y-3 py-6 md:flex md:justify-between">
          {PROMISES.map((p) => (
            <li key={p.text} className="flex items-center gap-2.5 text-[13px] text-white/80">
              {p.icon ? <p.icon size={18} className="shrink-0 text-[#C9A24A]" /> : <IconSwaminarayan size={18} />}
              {p.text}
            </li>
          ))}
        </ul>
      </div>

      {/* ── Bottom bar ──────────────────────────────────────────────── */}
      <div className="border-t border-white/10 bg-[#0F3324] pb-[calc(64px+env(safe-area-inset-bottom))] md:pb-0">
        <div className="container-x flex flex-col gap-4 py-6 text-xs text-white/60 md:flex-row md:items-center md:justify-between">
          <p>&copy; {new Date().getFullYear()} OVOW FOODS. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/privacy-policy" className="py-1 hover:text-white">Privacy policy</Link>
            <Link href="/terms-and-conditions" className="py-1 hover:text-white">Terms &amp; conditions</Link>
            <a
              href="https://www.hntech.in/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Designed and developed by HNTECH (opens in a new tab)"
              className="py-1 hover:text-white"
            >
              Designed &amp; developed by <span className="font-semibold text-[#C9A24A]">HNTECH</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
