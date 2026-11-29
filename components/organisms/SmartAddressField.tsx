"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { IconMapPin } from "@/components/atoms/Icons";
import { inputCls } from "./SharedUI";

/* ─────────────────────────────────────────────────────────────────────────────
   Delivery Zone — Ahmedabad metro (coord-based, most reliable)
   Covers: Bopal, South Bopal, Sanand, Vastral, Naroda, Gandhinagar, etc.
───────────────────────────────────────────────────────────────────────────── */
const ZONE = { minLat: 22.80, maxLat: 23.25, minLon: 72.28, maxLon: 72.80 };
const AMD_BBOX = `${ZONE.minLon},${ZONE.minLat},${ZONE.maxLon},${ZONE.maxLat}`;
function isInZone(lat: number, lon: number) {
  return lat >= ZONE.minLat && lat <= ZONE.maxLat && lon >= ZONE.minLon && lon <= ZONE.maxLon;
}

/* ─────────────────────────────────────────────────────────────────────────────
   Address cleaner — makes Nominatim display_name human-friendly
───────────────────────────────────────────────────────────────────────────── */
// Administrative noise words to strip from Nominatim parts
const STRIP_WORDS = [
  "india", "ahmedabad district", "district",
  "taluka", "tehsil", "ward", "gram panchayat",
];

function fixCamelCase(str: string): string {
  // Fix Nominatim concatenation bugs like "SabarmatiTaluka" → "Sabarmati Taluka"
  return str
    .replace(/([a-z])([A-Z])/g, "$1 $2")  // camelCase split
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2"); // e.g. "ABCDef" → "ABC Def"
}

function cleanAddress(raw: string): string {
  return raw
    .split(", ")
    .map(part => fixCamelCase(part.trim()))
    .filter((part, index, arr) => {
      const lower = part.toLowerCase().trim();
      if (!lower) return false;
      // Strip administrative noise
      if (STRIP_WORDS.some(w => lower === w || lower.endsWith(" " + w))) return false;
      // Strip pure number-only parts (e.g. ward numbers)
      if (/^\d+$/.test(lower)) return false;
      // Remove consecutive duplicates
      if (index > 0 && arr[index - 1].toLowerCase() === lower) return false;
      return true;
    })
    .join(", ");
}

/* ─────────────────────────────────────────────────────────────────────────────
   Photon feature type (for search autocomplete)
───────────────────────────────────────────────────────────────────────────── */
interface PhotonFeature {
  type: "Feature";
  geometry: { type: "Point"; coordinates: [number, number] };
  properties: {
    osm_id?: number;
    name?: string;
    street?: string;
    housenumber?: string;
    postcode?: string;
    city?: string;
    district?: string;
    county?: string;
    state?: string;
    country?: string;
    suburb?: string;
    neighbourhood?: string;
  };
}

// Unified suggestion type used in state
export interface AddressSuggestion {
  id: string;
  title: string;    // Bold line — area/building name
  subtitle: string; // Dim line — full address
  address: string;  // Value to fill into the field
  lat: number;
  lon: number;
}

// Nominatim search result (forward geocode)
interface NominatimSearchResult {
  place_id: number;
  display_name: string;
  lat: string;
  lon: string;
  // Structured address — same fields as reverse geocode
  address: {
    amenity?:       string;
    building?:      string;
    tourism?:       string;
    house_number?:  string;
    house_name?:    string;
    road?:          string;
    pedestrian?:    string;
    neighbourhood?: string;
    suburb?:        string;
    quarter?:       string;
    city?:          string;
    town?:          string;
    village?:       string;
    county?:        string;
    state?:         string;
    postcode?:      string;
  };
}

// Build a clean, human-readable string from Photon properties
function buildPhotonLabel(p: PhotonFeature["properties"]): string {
  const parts: string[] = [];
  // POI/Building name
  if (p.name) parts.push(p.name);
  // House number + street
  if (p.housenumber && p.street) parts.push(`${p.housenumber}, ${p.street}`);
  else if (p.street && !parts.some(x => x.includes(p.street!))) parts.push(p.street);
  // Neighbourhood / suburb / district
  const local = p.neighbourhood || p.suburb || p.district;
  if (local && local !== p.city && !parts.some(x => x.includes(local!))) parts.push(local);
  // City
  if (p.city && !parts.some(x => x.includes(p.city!))) parts.push(p.city);
  // State
  if (p.state) parts.push(p.state);
  // Pincode
  if (p.postcode) parts.push(p.postcode);
  // Deduplicate
  return [...new Set(parts)].join(", ");
}

/* ─────────────────────────────────────────────────────────────────────────────
   Nominatim reverse geocode result type
   Full address object — all fields Nominatim can return for Indian addresses
───────────────────────────────────────────────────────────────────────────── */
interface NominatimReverseResult {
  display_name: string;
  address: {
    // Building / POI name
    amenity?:      string; // society / apartment / shop name
    building?:     string; // sometimes used instead of amenity
    tourism?:      string;
    leisure?:      string;
    // House / flat
    house_number?: string;
    house_name?:   string;
    // Street
    road?:         string;
    pedestrian?:   string;
    path?:         string;
    // Area
    neighbourhood?:string;
    suburb?:       string;
    quarter?:      string;
    // City / district
    city?:         string;
    town?:         string;
    village?:      string;
    county?:       string;
    state_district?:string;
    state?:        string;
    postcode?:     string;
    country?:      string;
  };
}

/** Build a clean Indian address from structured Nominatim reverse-geocode fields.
 *  Priority: society/apartment → house+street → area → city → pincode
 */
function buildReverseAddress(addr: NominatimReverseResult["address"]): string {
  const parts: string[] = [];

  // 1. Building / society / apartment name (most specific)
  const building = addr.amenity || addr.building || addr.tourism || addr.leisure || addr.house_name;
  if (building) parts.push(fixCamelCase(building));

  // 2. House number + street
  const street = addr.road || addr.pedestrian || addr.path;
  if (addr.house_number && street) {
    parts.push(`${addr.house_number}, ${fixCamelCase(street)}`);
  } else if (street && !parts.some(p => p.toLowerCase().includes(street.toLowerCase()))) {
    parts.push(fixCamelCase(street));
  }

  // 3. Neighbourhood / suburb (area name like "Bopal", "South Bopal")
  const area = addr.neighbourhood || addr.suburb || addr.quarter;
  if (area && !parts.some(p => p.toLowerCase().includes(area.toLowerCase()))) {
    parts.push(fixCamelCase(area));
  }

  // 4. City
  const city = addr.city || addr.town || addr.village;
  if (city && !parts.some(p => p.toLowerCase().includes(city.toLowerCase()))) {
    parts.push(fixCamelCase(city));
  }

  // 5. Pincode
  if (addr.postcode) parts.push(addr.postcode);

  // Fallback: if we got nothing useful, strip display_name later
  return parts.join(", ");
}

/* ─────────────────────────────────────────────────────────────────────────────
   Component
───────────────────────────────────────────────────────────────────────────── */
interface SmartAddressFieldProps {
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

const LS_KEY = "ovow_recent_addresses";
const MAX_RECENT = 3;

function loadRecent(): string[] {
  try { return JSON.parse(localStorage.getItem(LS_KEY) ?? "[]"); } catch { return []; }
}
function saveRecent(address: string) {
  try {
    const prev = loadRecent().filter(a => a !== address);
    localStorage.setItem(LS_KEY, JSON.stringify([address, ...prev].slice(0, MAX_RECENT)));
  } catch { /* ignore */ }
}

export function SmartAddressField({ value, onChange, error }: SmartAddressFieldProps) {
  const [locLoading, setLocLoading]   = useState(false);
  const [locError, setLocError]       = useState<string | null>(null);
  const [locSuccess, setLocSuccess]   = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState<AddressSuggestion[]>([]);
  const [searching, setSearching]     = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [mode, setMode] = useState<"default" | "search" | "filled">(value ? "filled" : "default");
  const [recentAddresses, setRecentAddresses] = useState<string[]>([]);
  const [activeIdx, setActiveIdx] = useState(-1); // keyboard-highlighted suggestion
  // Query the current results belong to — "No results" only shows once a search
  // for exactly what's typed has finished (not while the user is still typing)
  const [searchedQuery, setSearchedQuery] = useState("");

  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const searchSeqRef = useRef(0); // ignores responses from searches that are no longer the latest
  const wrapperRef  = useRef<HTMLDivElement>(null);

  // Load recent addresses from localStorage (client only)
  useEffect(() => { setRecentAddresses(loadRecent()); }, []);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node))
        setShowSuggestions(false);
    };
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, []);

  /* ── GPS Reverse Geocode via Nominatim ────────────────────────────── */
  // Uses structured address fields (not display_name) so society/apartment names
  // are preserved correctly.
  async function reverseGeocode(lat: number, lon: number): Promise<string> {
    try {
      // zoom=18 = building-level detail (returns amenity/building names)
      const url = `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json&addressdetails=1&zoom=18&accept-language=en`;
      // No custom User-Agent: browsers ignore it, and it forces a CORS preflight in Firefox
      const res = await fetch(url);
      if (!res.ok) throw new Error("Nominatim failed");
      const data: NominatimReverseResult = await res.json();

      // Try structured address first (preserves society/apartment names)
      const structured = buildReverseAddress(data.address);
      if (structured && structured.length >= 8) return structured;

      // Fallback: clean the display_name string
      return cleanAddress(data.display_name);
    } catch {
      return "";
    }
  }

  async function handleUseLocation() {
    setLocError(null);
    setLocSuccess(false);
    if (!navigator.geolocation) {
      setLocError("Location not supported by your browser.");
      return;
    }
    setLocLoading(true);
    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        const { latitude: lat, longitude: lon } = coords;
        try {
          // Zone check first — using coordinates (most reliable)
          if (!isInZone(lat, lon)) {
            setLocError("We deliver only within Ahmedabad & nearby areas. Please type your address manually.");
            setLocLoading(false);
            return;
          }
          const address = await reverseGeocode(lat, lon);
          if (!address || address.length < 8) {
            setLocError("Could not detect your address. Please type it manually.");
          } else {
            onChange(address);
            saveRecent(address);
            setRecentAddresses(loadRecent());
            setLocSuccess(true);
            setMode("filled");
            setTimeout(() => setLocSuccess(false), 4000);
          }
        } catch {
          setLocError("Error fetching address. Please type it manually.");
        } finally {
          setLocLoading(false);
        }
      },
      (err) => {
        setLocLoading(false);
        const msgs: Record<number, string> = {
          1: "Location permission denied. Please type your address.",
          2: "Location unavailable. Please type your address.",
          3: "Location timed out. Please try again.",
        };
        setLocError(msgs[err.code] ?? "Could not get location.");
      },
      { timeout: 12000, enableHighAccuracy: true, maximumAge: 0 }
    );
  }



  /* ── Search: Photon first, Nominatim only as a fallback ──────────────
     Photon is built for search-as-you-type. Nominatim's public usage policy
     forbids autocomplete, so it is only queried when Photon finds nothing. */
  const doSearch = useCallback((q: string) => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    const seq = ++searchSeqRef.current;
    if (q.trim().length < 3) { setSuggestions([]); setShowSuggestions(false); setSearching(false); return; }

    debounceRef.current = setTimeout(async () => {
      setSearching(true);
      try {
        // 1. Photon — fast, biased to Ahmedabad bounding box
        const photonSettled = await fetch(`https://photon.komoot.io/api/?q=${encodeURIComponent(q)}&limit=10&lang=en&bbox=${AMD_BBOX}`)
          .then(r => r.json() as Promise<{ features?: PhotonFeature[] }>)
          .then(value => ({ status: "fulfilled" as const, value }), () => ({ status: "rejected" as const }));
        if (seq !== searchSeqRef.current) return;

        // ── Process Photon results
        const photonResults: AddressSuggestion[] =
          photonSettled.status === "fulfilled"
            ? (photonSettled.value.features ?? [])
                .filter(f => {
                  const [lon, lat] = f.geometry.coordinates;
                  return lat >= ZONE.minLat - 0.1 && lat <= ZONE.maxLat + 0.1 &&
                         lon >= ZONE.minLon - 0.1 && lon <= ZONE.maxLon + 0.1;
                })
                .map(f => {
                  const p = f.properties;
                  const title = p.name || p.street || p.neighbourhood || p.suburb || p.city || "Location";
                  const address = buildPhotonLabel(p);
                  return {
                    id: `photon-${p.osm_id ?? Math.random()}`,
                    title,
                    subtitle: address !== title ? address : "",
                    address,
                    lat: f.geometry.coordinates[1],
                    lon: f.geometry.coordinates[0],
                  };
                })
            : [];

        // 2. Nominatim — broader DB, only when Photon had nothing in our zone
        const nomSettled = photonResults.length > 0
          ? { status: "rejected" as const }
          : await fetch(
            `https://nominatim.openstreetmap.org/search?` +
            new URLSearchParams({
              q:             `${q}, Ahmedabad, Gujarat`,
              format:        "json",
              addressdetails:"1",
              namedetails:   "1",
              extratags:     "1",
              limit:         "8",
              countrycodes:  "in",
              viewbox:       AMD_BBOX,
              bounded:       "0",
            }).toString()
          )
            .then(r => r.json() as Promise<NominatimSearchResult[]>)
            .then(value => ({ status: "fulfilled" as const, value }), () => ({ status: "rejected" as const }));
        if (seq !== searchSeqRef.current) return;

        // ── Process Nominatim results (uses structured address fields)
        const nomResults: AddressSuggestion[] =
          nomSettled.status === "fulfilled"
            ? (Array.isArray(nomSettled.value) ? nomSettled.value : [])
                .filter(r => {
                  const lat = parseFloat(r.lat), lon = parseFloat(r.lon);
                  return lat >= ZONE.minLat - 0.15 && lat <= ZONE.maxLat + 0.15 &&
                         lon >= ZONE.minLon - 0.15 && lon <= ZONE.maxLon + 0.15;
                })
                .map(r => {
                  // Prefer structured address (preserves society/apartment names)
                  const structured = buildReverseAddress(r.address);
                  const label = structured && structured.length >= 6
                    ? structured
                    : cleanAddress(r.display_name);
                  const parts = label.split(", ");
                  return {
                    id: `nom-${r.place_id}`,
                    title: parts[0] || label,
                    subtitle: parts.slice(1, 4).join(", "),
                    address: label,
                    lat: parseFloat(r.lat),
                    lon: parseFloat(r.lon),
                  };
                })
            : [];

        // ── Merge + deduplicate (~50m grid)
        const seen = new Set<string>();
        const merged: AddressSuggestion[] = [];
        for (const s of [...photonResults, ...nomResults]) {
          const bucket = `${Math.round(s.lat * 1000)},${Math.round(s.lon * 1000)}`;
          if (!seen.has(bucket) && s.address) {
            seen.add(bucket);
            merged.push(s);
          }
        }

        setSuggestions(merged.slice(0, 8));
        setShowSuggestions(merged.length > 0);
        setActiveIdx(-1);
        setSearchedQuery(q.trim());
      } catch {
        if (seq !== searchSeqRef.current) return;
        setSuggestions([]);
        setShowSuggestions(false);
        setSearchedQuery(q.trim());
      } finally {
        if (seq === searchSeqRef.current) setSearching(false);
      }
    }, 380);
  }, []);


  function handleSelect(s: AddressSuggestion) {
    onChange(s.address);
    if (s.address) { saveRecent(s.address); setRecentAddresses(loadRecent()); }
    setSearchQuery("");
    setSuggestions([]);
    setShowSuggestions(false);
    setLocSuccess(true);
    setMode("filled");
    setTimeout(() => setLocSuccess(false), 4000);
  }

  // Combobox keyboard support: ↑/↓ to move, Enter to pick, Escape to close
  function handleSearchKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter" && activeIdx < 0 && searchQuery.trim().length >= 3) {
      e.preventDefault();
      applyTypedAddress();
      return;
    }
    if (!showSuggestions || suggestions.length === 0) {
      if (e.key === "Escape") setSearchQuery("");
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIdx((i) => (i + 1) % suggestions.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIdx((i) => (i <= 0 ? suggestions.length - 1 : i - 1));
    } else if (e.key === "Enter" && activeIdx >= 0) {
      e.preventDefault();
      handleSelect(suggestions[activeIdx]);
    } else if (e.key === "Escape") {
      e.preventDefault();
      setShowSuggestions(false);
      setActiveIdx(-1);
    }
  }

  // Many new societies aren't on OpenStreetMap yet — never dead-end the customer:
  // put what they typed into the address box and let them add area + pincode.
  function applyTypedAddress() {
    const typed = searchQuery.trim();
    if (!typed) return;
    onChange(value && !value.toLowerCase().includes(typed.toLowerCase()) ? `${typed}, ${value}` : `${typed}, `);
    setSearchQuery("");
    setSuggestions([]);
    setShowSuggestions(false);
    setSearchedQuery("");
    setMode("filled");
    requestAnimationFrame(() => {
      const el = document.getElementById("address") as HTMLTextAreaElement | null;
      if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
    });
  }

  function handleSelectRecent(addr: string) {
    onChange(addr);
    setSearchQuery("");
    setSuggestions([]);
    setShowSuggestions(false);
    setLocSuccess(true);
    setMode("filled");
    setTimeout(() => setLocSuccess(false), 4000);
  }

  /* ── Render ────────────────────────────────────────────────────────── */
  return (
    <div ref={wrapperRef} className="space-y-3">

      {/* Action buttons — 2-col grid, full width, text wraps gracefully */}
      {mode !== "filled" && (
        <div className="grid grid-cols-2 gap-2">
          {/* GPS Button */}
          <button type="button" onClick={handleUseLocation} disabled={locLoading}
            className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 px-2 sm:px-4 py-3 border-2 border-dashed border-[#C9A24A]/40 rounded-xl text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.08em] sm:tracking-widest text-[#86671C] hover:border-[#C9A24A] hover:bg-[#C9A24A]/5 transition-all disabled:opacity-50 disabled:cursor-wait group leading-tight text-center">
            {locLoading
              ? <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
              : <svg className="w-4 h-4 flex-shrink-0 group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/><circle cx="12" cy="12" r="8" strokeDasharray="3 3"/></svg>}
            <span>{locLoading ? "Locating…" : "Use My Location"}</span>
          </button>

          {/* Search Button */}
          <button type="button" onClick={() => { setMode("search"); setLocError(null); }}
            className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 px-2 sm:px-4 py-3 border-2 border-dashed border-primary/20 rounded-xl text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.08em] sm:tracking-widest text-primary/70 hover:border-primary/40 hover:text-primary transition-all group leading-tight text-center">
            <svg className="w-4 h-4 flex-shrink-0 group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
            <span>Search Address</span>
          </button>
        </div>
      )}

      {/* Search input with Photon autocomplete */}
      {mode === "search" && (
        <div className="relative">

          {/* Recent addresses — shown above input when available */}
          {recentAddresses.length > 0 && !searchQuery && (
            <div className="mb-2 space-y-1">
              <p className="text-[9px] font-bold uppercase tracking-widest text-primary/70 mb-1.5">Recent</p>
              {recentAddresses.map((addr, i) => (
                <button key={i} type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => handleSelectRecent(addr)}
                  className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl border border-primary/8 hover:border-[#C9A24A]/30 hover:bg-[#C9A24A]/5 transition-all text-left group">
                  <svg className="w-3.5 h-3.5 flex-shrink-0 text-primary/30 group-hover:text-[#C9A24A] transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
                  </svg>
                  <span className="text-xs text-primary/70 truncate group-hover:text-primary transition-colors">{addr}</span>
                </button>
              ))}
              <div className="flex items-center gap-2 pt-1">
                <div className="flex-1 h-px bg-primary/6"/>
                <span className="text-[9px] font-bold uppercase tracking-widest text-primary/70">or search new</span>
                <div className="flex-1 h-px bg-primary/6"/>
              </div>
            </div>
          )}

          <div className="relative">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary/30 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
            {searching && <svg className="absolute right-3 top-1/2 -translate-y-1/2 animate-spin w-4 h-4 text-[#C9A24A]" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>}
            <input autoFocus type="text" value={searchQuery}
              role="combobox"
              aria-label="Search for your delivery address"
              aria-autocomplete="list"
              aria-expanded={showSuggestions && suggestions.length > 0}
              aria-controls="address-suggestions"
              aria-activedescendant={activeIdx >= 0 ? `address-option-${activeIdx}` : undefined}
              autoComplete="off"
              onKeyDown={handleSearchKeyDown}
              onChange={(e) => { setSearchQuery(e.target.value); doSearch(e.target.value); }}
              placeholder="Area, building, street or landmark…"
              className="w-full border-2 border-[#C9A24A]/40 focus:border-[#C9A24A] bg-white rounded-xl pl-10 pr-10 py-3 text-sm text-primary placeholder:text-primary/30 focus:outline-none transition-colors"/>
          </div>

          {showSuggestions && suggestions.length > 0 && (
            /* max-h-48 on mobile keeps dropdown above keyboard; 64 on sm+ */
            <ul id="address-suggestions" role="listbox" aria-label="Address suggestions"
              className="absolute top-full left-0 right-0 z-50 mt-1.5 bg-white border border-primary/10 rounded-xl shadow-2xl overflow-hidden max-h-48 sm:max-h-64 overflow-y-auto">
              {suggestions.map((s, idx) => (
                <li key={s.id} id={`address-option-${idx}`} role="option" aria-selected={idx === activeIdx}
                  onMouseDown={(e) => e.preventDefault() /* keep focus in the input */}
                  onClick={() => handleSelect(s)}
                  onMouseEnter={() => setActiveIdx(idx)}
                  className={`w-full flex items-start gap-3 px-4 py-3 cursor-pointer transition-colors text-left border-b border-primary/[0.06] last:border-0 ${idx === activeIdx ? "bg-[#C9A24A]/15" : "hover:bg-[#C9A24A]/5"}`}>
                  <IconMapPin size={13} className="text-[#C9A24A] mt-0.5 flex-shrink-0"/>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-primary leading-snug truncate">{s.title}</p>
                    {s.subtitle && (
                      <p className="text-[10px] text-primary/70 leading-snug mt-0.5 truncate">{s.subtitle}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
          {/* Screen-reader status for the search */}
          <p className="sr-only" role="status" aria-live="polite">
            {searching ? "Searching addresses…" : searchQuery.length >= 3 ? `${suggestions.length} address suggestion${suggestions.length === 1 ? "" : "s"} available` : ""}
          </p>
          {/* No results message */}
          {!searching && searchQuery.trim().length >= 3 && searchedQuery === searchQuery.trim() && !showSuggestions && (
            <div className="absolute top-full left-0 right-0 z-50 mt-1.5 bg-white border border-primary/10 rounded-xl shadow-lg p-3 space-y-2">
              <p className="text-xs text-primary/70 text-center">
                Not on the map yet — that&apos;s common for newer societies.
              </p>
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={applyTypedAddress}
                className="w-full flex items-center justify-center gap-2 px-3 py-3 rounded-lg bg-[#0B2118] text-white text-xs font-bold tracking-wide hover:bg-primary transition-colors"
              >
                <IconMapPin size={14} />
                <span className="truncate">Use &ldquo;{searchQuery.trim()}&rdquo; as my address</span>
              </button>
              <p className="text-[11px] text-primary/70 text-center">Then add your area, landmark &amp; pincode below. Or tap &ldquo;Use my location&rdquo;.</p>
            </div>
          )}
        </div>
      )}

      {/* OR divider */}
      {(mode === "default" || mode === "search") && (
        <div className="flex items-center gap-3">
          <div className="flex-1 h-px bg-primary/8"/>
          <span className="text-[10px] font-bold uppercase tracking-widest text-primary/70">or type manually</span>
          <div className="flex-1 h-px bg-primary/8"/>
        </div>
      )}

      {/* ── Flat / Floor field — shown after auto-fill ── */}
      {mode === "filled" && (
        <div className="relative group">
          <svg className="absolute left-0 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-primary/30 group-focus-within:text-[#C9A24A] transition-colors pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 10.5h18M3 6h18M3 15h18M3 19.5h18"/>
          </svg>
          <input
            type="text"
            aria-label="Flat, floor or wing (optional)"
            autoComplete="address-line2"
            placeholder="Flat / Floor / Wing (optional)"
            className="w-full border-b-2 border-primary/10 focus:border-[#C9A24A] pl-8 py-2.5 text-sm text-primary placeholder:text-primary/25 bg-transparent focus:outline-none transition-colors"
            onBlur={(e) => {
              const flat = e.target.value.trim();
              if (flat && !value.startsWith(flat)) {
                onChange(`${flat}, ${value}`);
              }
            }}
          />
        </div>
      )}

      {/* Editable textarea — always shown */}
      <div className="relative group">
        <IconMapPin size={18}
          className={`absolute left-0 top-3 pointer-events-none transition-colors ${locSuccess ? "text-green-500" : "text-primary/70 group-focus-within:text-[#C9A24A]"}`}/>
        <textarea id="address" rows={2} value={value}
          autoComplete="street-address"
          aria-required="true"
          aria-invalid={!!error}
          aria-describedby={error ? "address-error" : undefined}
          onChange={(e) => { onChange(e.target.value); if (mode === "default" && e.target.value) setMode("filled"); }}
          placeholder="Full delivery address with landmark"
          className={`${inputCls(error)} pl-8 resize-none`}/>
        {locSuccess && (
          /* On mobile show below the textarea, not overlapping it */
          <div className="mt-1 inline-flex items-center gap-1 bg-green-50 border border-green-200 rounded-full px-2 py-0.5 self-start">
            <svg className="w-3 h-3 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/></svg>
            <span className="text-[9px] font-bold text-green-600 uppercase tracking-widest">Auto-filled</span>
          </div>
        )}
        {mode === "filled" && !locSuccess && (
          // Below the box (not over it) so it never covers the typed address or scrollbar
          <div className="mt-1 flex justify-end">
            <button type="button" onClick={() => { setMode("default"); setLocError(null); }}
              aria-label="Change address — search or use my location"
              className="px-2 py-1.5 text-[11px] font-bold uppercase tracking-widest text-[#86671C] hover:opacity-70 transition-opacity">
              Change
            </button>
          </div>
        )}
      </div>

      {/* Error message */}
      {locError && (
        <p role="alert" className="text-xs text-red-700 flex items-center gap-1.5 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
          <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><circle cx="12" cy="12" r="10"/><path d="M12 8v4m0 4h.01"/></svg>
          {locError}
        </p>
      )}
    </div>
  );
}
