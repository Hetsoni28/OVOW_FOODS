import { GOOGLE_REVIEWS } from "@/data/googleReviews";
import { COMPANY_CONFIG } from "@/lib/config";
import { IconArrowRight } from "@/components/atoms/Icons";

/** Google "G" mark (brand colours) — identifies where the reviews come from */
function GoogleMark({ size = 16 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24">
      <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8z" />
      <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1A12 12 0 0 0 12 24z" />
      <path fill="#FBBC05" d="M5.3 14.3a7.2 7.2 0 0 1 0-4.6V6.6h-4a12 12 0 0 0 0 10.8l4-3.1z" />
      <path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.3 6.6l4 3.1c.9-2.9 3.6-4.9 6.7-4.9z" />
    </svg>
  );
}

function Stars() {
  return <span aria-hidden="true" className="tracking-[0.08em] text-[#E8A317]">★★★★★</span>;
}

/**
 * Customer reviews from our Google listing.
 * `variant="home"` — chapter-style section (swipe cards on phones);
 * `variant="page"` — compact block for the Reviews page.
 */
export function GoogleReviewsSection({ variant = "home", limit }: { variant?: "home" | "page"; limit?: number }) {
  const reviews = limit ? GOOGLE_REVIEWS.slice(0, limit) : GOOGLE_REVIEWS;
  const { value, count } = COMPANY_CONFIG.googleRating;

  const summary = (
    <a
      href={COMPANY_CONFIG.mapsUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-3 rounded-2xl border border-primary/10 bg-white px-4 py-3 shadow-sm"
    >
      <GoogleMark size={22} />
      <span className="flex flex-col leading-tight">
        <span className="flex items-baseline gap-2">
          <span className="font-serif text-2xl text-[#0B2118]">{value}</span>
          <Stars />
        </span>
        <span className="text-xs text-primary/70">{count} reviews on Google</span>
      </span>
    </a>
  );

  const cards = (
    <ul tabIndex={0} aria-label="Google reviews — swipe or use arrow keys for more" className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-3 [&::-webkit-scrollbar]:hidden">
      {reviews.map((r) => (
        <li key={r.name} className="w-[82%] shrink-0 snap-start md:w-auto">
          <figure className="flex h-full flex-col rounded-2xl border border-primary/10 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <Stars />
              <GoogleMark />
            </div>
            <blockquote className="mt-3 flex-1 text-[15px] leading-relaxed text-[#0B2118]">&ldquo;{r.text}&rdquo;</blockquote>
            {r.dish && <p className="mt-3 text-xs font-semibold text-[#7D6020]">{r.dish}</p>}
            <figcaption className="mt-4 flex items-center gap-3 border-t border-primary/10 pt-4">
              <span aria-hidden="true" className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F4EFE3] font-serif text-sm text-[#0B2118]">
                {r.name.charAt(0)}
              </span>
              <span className="text-sm">
                <span className="block font-semibold text-[#0B2118]">{r.name}</span>
                <span className="block text-xs text-primary/70">{r.localGuide ? "Local Guide · " : ""}Google review</span>
              </span>
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );

  const allLink = (
    <a
      href={COMPANY_CONFIG.mapsUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex items-center gap-3 text-[13px] font-semibold uppercase tracking-[0.16em] text-[#0B2118]"
    >
      <span className="link-rule">Read all {count} reviews on Google</span>
      <IconArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
    </a>
  );

  if (variant === "page") {
    return (
      <section aria-labelledby="google-reviews-title" className="mb-12">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
          <h2 id="google-reviews-title" className="font-serif text-3xl text-[#0B2118]">From Google</h2>
          {summary}
        </div>
        {cards}
        <div className="mt-6">{allLink}</div>
      </section>
    );
  }

  return (
    <section className="overflow-hidden bg-[#EFE9DB] py-24 text-primary md:py-32">
      <div className="container-x">
        <div className="flex flex-col gap-6 border-b border-primary/15 pb-10 md:flex-row md:items-end md:justify-between md:pb-12">
          <div>
            <h2 className="font-serif text-5xl leading-[1] tracking-[-0.02em] text-[#0B2118] md:text-7xl">
              Loved like <em className="text-[#7D6020]">ghar ka khana</em>
            </h2>
          </div>
          {summary}
        </div>
        <div className="mt-10">{cards}</div>
        <div className="mt-8">{allLink}</div>
      </div>
    </section>
  );
}
