"use client";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { site, navigation, properties, developments } from "../config";
import { Brand } from "./brand";
import { Media } from "./media";
import { NeighbourhoodOutline, neighbourhoods } from "./vancouver-market";

const emptyFilters = {
  location: "", types: [] as string[], rooms: "",
  areaMin: "", areaMax: "", priceMin: "", priceMax: "", waterfront: false,
};
type Filters = typeof emptyFilters;
const propertyTypes = ["Condo", "Townhouse", "Detached house"];

export function Header() {
  const [sticky, setSticky] = useState(false);
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    const update = () => setSticky(window.scrollY > 50);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return <header className={"header " + (sticky || menu ? "solid" : "")}>
    <div className="utility wrap">
      <div>{site.phone && <a href={"tel:" + site.phone}>{site.phone}</a>}{site.email ? <a href={"mailto:" + site.email}>{site.email}</a> : <a href="#contact">Personal real estate guidance</a>}</div>
      <div><a href="#about">About Sina</a><a href="#markets">Explore markets</a><span>◎ &nbsp; EN</span><span>CAD</span></div>
    </div>
    <div className="nav wrap">
      <Brand />
      <button className="menu-toggle" type="button" aria-expanded={menu} aria-controls="primary-navigation" onClick={() => setMenu(!menu)}>{menu ? "Close" : "Menu"} <span aria-hidden="true">{menu ? "×" : "☰"}</span></button>
      <nav id="primary-navigation" aria-label="Primary navigation" className={menu ? "open" : ""}>
        {navigation.map(([label, link]) => <a key={link} href={link} onClick={() => setMenu(false)}>{label}</a>)}
      </nav>
      <a className="nav-end" href="#contact"><span aria-hidden="true">♙</span> GET IN TOUCH</a>
    </div>
  </header>;
}

const fields = [
  ["region", "Location", "♧"], ["types", "Type", "⌂"], ["rooms", "Bedrooms", "▤"],
  ["area", "Floor area", "□"], ["price", "Price", "◇"],
] as const;
type Field = typeof fields[number][0];
const cad = new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD", maximumFractionDigits: 0 });
const areaRanges = [["Up to 750 sq ft", "", "750"], ["750–1,200 sq ft", "750", "1200"], ["1,200–2,000 sq ft", "1200", "2000"], ["Over 2,000 sq ft", "2000", ""]];
const priceRanges = [["Up to $750k", "", "750000"], ["$750k–$1.25M", "750000", "1250000"], ["$1.25M–$2M", "1250000", "2000000"], ["Over $2M", "2000000", ""]];
const inverted = (min: string, max: string) => max !== "" && Number(min) > Number(max);

function filterLabel(field: Field, filters: Filters) {
  switch (field) {
    case "region": return filters.location;
    case "types": return filters.types.join(", ");
    case "rooms": return filters.rooms && filters.rooms + "+ beds";
    case "area":
    case "price": {
      const min = filters[field === "area" ? "areaMin" : "priceMin"];
      const max = filters[field === "area" ? "areaMax" : "priceMax"];
      const format = (value: string) => field === "area" ? value + " sq ft" : cad.format(Number(value));
      if (min && max) return format(min) + " – " + format(max);
      return min ? format(min) + "+" : max ? "Up to " + format(max) : "";
    }
  }
}

function FilterPanel({ field, draft, setDraft, close, apply }: {
  field: Field; draft: Filters; setDraft: (value: Filters) => void; close: () => void; apply: () => void;
}) {
  const panel = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  useEffect(() => {
    const element = panel.current;
    const anchor = element?.parentElement;
    if (!element || !anchor) return;
    const place = () => {
      const rect = anchor.getBoundingClientRect();
      const width = element.offsetWidth;
      const rightAligned = field === "price";
      const preferred = rightAligned ? rect.right - width : rect.left;
      const left = Math.max(12, Math.min(preferred, document.documentElement.clientWidth - width - 12));
      const below = window.innerHeight - rect.bottom;
      const above = rect.top;
      element.style.setProperty("--filter-left", (left - rect.left) + "px");
      element.style.setProperty("--filter-notch", (rect.left - left + 18) + "px");
      element.dataset.direction = below >= element.offsetHeight + 16 || below > above ? "down" : "up";
    };
    place();
    const observer = new ResizeObserver(place);
    observer.observe(element);
    window.addEventListener("resize", place);
    return () => { observer.disconnect(); window.removeEventListener("resize", place); };
  }, [field]);

  const matches = neighbourhoods.filter((name) =>
    name.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()));
  const minKey = field === "area" ? "areaMin" : "priceMin";
  const maxKey = field === "area" ? "areaMax" : "priceMax";
  const badRange = (field === "area" || field === "price") && inverted(draft[minKey], draft[maxKey]);

  function clear() {
    setQuery("");
    switch (field) {
      case "region": setDraft({ ...draft, location: "" }); break;
      case "types": setDraft({ ...draft, types: [] }); break;
      case "rooms": setDraft({ ...draft, rooms: "" }); break;
      default: setDraft({ ...draft, [minKey]: "", [maxKey]: "" });
    }
  }

  return <div ref={panel} className={"filter-panel filter-panel-" + field} id={"search-filter-" + field}
    role="group" aria-label={fields.find(([name]) => name === field)?.[1]}
    onKeyDown={(event) => {
      if (event.key === "Escape") { event.stopPropagation(); close(); }
      if (event.key === "Enter" && event.target instanceof HTMLInputElement && event.target.type !== "checkbox") {
        event.preventDefault();
        if (!badRange) apply();
      }
    }}>
    {field === "region" && <div className="filter-location">
      <div className="filter-countries"><p className="filter-caption">Canada</p><p className="filter-city">Vancouver, BC</p></div>
      <div className="filter-location-options">
        <label className="filter-location-input"><span aria-hidden="true">⌕</span>
          <input type="search" placeholder="Search Vancouver neighbourhoods…" aria-label="Find a neighbourhood" value={query} onChange={(event) => setQuery(event.target.value)} />
        </label>
        <p className="filter-caption">Vancouver neighbourhoods</p>
        <div className="filter-towns">
          {matches.map((location) => <button key={location} type="button" aria-pressed={draft.location === location}
            onClick={() => setDraft({ ...draft, location: draft.location === location ? "" : location })}>{location}</button>)}
          {!matches.length && <p>No neighbourhoods match your search.</p>}
        </div>
      </div>
    </div>}
    {field === "types" && <div className="filter-types">
      {propertyTypes.map((type) => <label key={type}>
        <input type="checkbox" checked={draft.types.includes(type)} onChange={(event) => setDraft({
          ...draft, types: event.target.checked ? [...draft.types, type] : draft.types.filter((value) => value !== type),
        })} />{type}
      </label>)}
    </div>}
    {field === "rooms" && <>
      <p className="filter-caption">Minimum number of bedrooms</p>
      <div className="filter-options">{["1", "2", "3", "4", "5"].map((rooms) =>
        <button key={rooms} type="button" aria-pressed={draft.rooms === rooms}
          onClick={() => setDraft({ ...draft, rooms })}>{rooms}+</button>)}</div>
    </>}
    {(field === "area" || field === "price") && <>
      {field === "price" && <div className="filter-currency"><p className="filter-caption">Currency</p><span>CAD</span></div>}
      <div className="filter-range">
        {[[minKey, "Minimum", "0"], [maxKey, "Maximum", "Any"]].map(([key, label, placeholder]) =>
          <label key={key} className="filter-caption">{label}
            <span><input type="number" min="0" step="1" inputMode="numeric" placeholder={placeholder}
              value={draft[key as typeof minKey | typeof maxKey]} onChange={(event) => setDraft({
                ...draft, [key]: event.target.value === "" ? "" : String(Math.max(0, Math.floor(Number(event.target.value)))),
              })} /><small aria-hidden="true">{field === "area" ? "sq ft" : "$"}</small></span>
          </label>)}
      </div>
      <p className="filter-caption">Popular ranges</p>
      <div className="filter-options">{(field === "area" ? areaRanges : priceRanges).map(([label, min, max]) =>
        <button key={label} type="button" aria-pressed={draft[minKey] === min && draft[maxKey] === max}
          onClick={() => setDraft({ ...draft, [minKey]: min, [maxKey]: max })}>{label}</button>)}</div>
      {badRange && <p className="filter-error" role="status">Maximum must be at least the minimum.</p>}
    </>}
    <div className="filter-footer">
      <button type="button" onClick={clear}>Clear</button>
      <button type="button" onClick={apply} disabled={badRange}>Done</button>
    </div>
  </div>;
}

export function Search() {
  const [filters, setFilters] = useState<Filters>(emptyFilters);
  const [draft, setDraft] = useState<Filters>(emptyFilters);
  const [advanced, setAdvanced] = useState(false);
  const [open, setOpen] = useState<Field | null>(null);
  const form = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const clear = () => { setFilters(emptyFilters); setOpen(null); };
    const outside = (event: PointerEvent) => {
      if (event.target instanceof Node && !form.current?.contains(event.target)) setOpen(null);
    };
    window.addEventListener("clear-property-search", clear);
    document.addEventListener("pointerdown", outside);
    return () => {
      window.removeEventListener("clear-property-search", clear);
      document.removeEventListener("pointerdown", outside);
    };
  }, []);

  useEffect(() => {
    const searchNeighbourhood = (event: Event) => {
      const location = (event as CustomEvent<string>).detail;
      if (!neighbourhoods.includes(location)) return;
      const next = { ...emptyFilters, location };
      setFilters(next);
      setOpen(null);
      window.dispatchEvent(new CustomEvent<Filters>("property-search", { detail: next }));
      document.getElementById("properties")?.scrollIntoView();
    };
    window.addEventListener("neighbourhood-search", searchNeighbourhood);
    return () => window.removeEventListener("neighbourhood-search", searchNeighbourhood);
  }, []);

  function closePanel() {
    if (open) document.getElementById("search-trigger-" + open)?.focus();
    setOpen(null);
  }
  function submit(e: FormEvent) {
    e.preventDefault();
    setOpen(null);
    window.dispatchEvent(new CustomEvent<Filters>("property-search", { detail: filters }));
    document.getElementById("properties")?.scrollIntoView();
  }
  return <form ref={form} className={"search " + (advanced ? "expanded" : "")} onSubmit={submit}
    onKeyDown={(event) => { if (event.key === "Escape" && open) closePanel(); }}>
    <button className="mobile-search-trigger" type="button" aria-expanded={advanced} onClick={() => setAdvanced(!advanced)}>
      <span aria-hidden="true">⌕</span><span><b>Where to look?</b><small>Type · Beds · Price</small></span><i aria-hidden="true">›</i>
    </button>
    <div className="search-bar">
      {fields.map(([name, label, icon]) => <div key={name} className="search-field" data-open={open === name}>
        <button className="filter-trigger" id={"search-trigger-" + name} type="button" aria-label={label}
          aria-expanded={open === name} aria-controls={open === name ? "search-filter-" + name : undefined}
          onClick={() => { setDraft(filters); setOpen(open === name ? null : name); }}>
          <span className="filter-icon" aria-hidden="true">{icon}</span>
          <span className="filter-value">{filterLabel(name, filters) || label}</span>
          <span className="filter-chevron" aria-hidden="true" />
        </button>
        {open === name && <FilterPanel key={name} field={name} draft={draft} setDraft={setDraft}
          close={closePanel} apply={() => { setFilters(draft); closePanel(); }} />}
      </div>)}
      <button className="button gold" type="submit"><span aria-hidden="true">⌕</span> Search</button>
    </div>
    {advanced && <div className="advanced-tools">
      <span>Refine your results by location, property type, rooms, floor area and price.</span>
      <button type="button" onClick={() => { setFilters(emptyFilters); setOpen(null); }}>Reset search</button>
    </div>}
    <div className="search-tools">
      <button type="button" aria-expanded={advanced} onClick={() => { setAdvanced(!advanced); setOpen(null); }}>{advanced ? "Basic search" : "Advanced search"}</button>
      <label className="switch"><input type="checkbox" checked={filters.waterfront} onChange={(e) => {
        setFilters({ ...filters, waterfront: e.target.checked });
        setDraft({ ...draft, waterfront: e.target.checked });
      }} /><span /> Waterfront</label>
    </div>
  </form>;
}

function Carousel({ children, label }: { children: ReactNode; label: string }) {
  const rail = useRef<HTMLDivElement>(null);
  function move(direction: number) {
    const first = rail.current?.firstElementChild;
    if (first) rail.current?.scrollBy({ left: direction * (first.getBoundingClientRect().width + 20) });
  }
  return <div className="carousel">
    <div className="rail" ref={rail} aria-label={label} tabIndex={0}>{children}</div>
    <div className="carousel-controls"><button type="button" aria-label={"Previous " + label} onClick={() => move(-1)}>‹</button><button type="button" aria-label={"Next " + label} onClick={() => move(1)}>›</button></div>
  </div>;
}

function FeaturedProperty({ property: p }: { property: typeof properties[number] }) {
  const card = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = card.current;
    const photo = element?.querySelector(".card-image");
    if (!element || !photo || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    element.dataset.revealState = "waiting";
    let cancelled = false;
    let fallback: number | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const reveal = () => {
        if (cancelled || element.dataset.revealState !== "waiting") return;
        window.clearTimeout(fallback);
        element.dataset.revealState = "visible";
      };
      fallback = window.setTimeout(reveal, 650);
      photo.querySelector("img")?.decode().then(reveal, reveal);
    }, { threshold: .12 });
    observer.observe(photo);
    return () => {
      cancelled = true;
      observer.disconnect();
      window.clearTimeout(fallback);
      delete element.dataset.revealState;
    };
  }, []);

  return <article ref={card} className="card featured-card">
    <div className="card-image"><Media name={p.image} sizes="(max-width: 700px) 85vw, 33vw" /><span>{p.type}</span></div>
    <div className="card-copy"><p className="eyebrow">{p.location} · Vancouver</p><h3>{p.title}</h3>
      <div className="specs"><span>{p.area.toLocaleString("en-CA")} sq ft<small>Floor area</small></span><span>{p.rooms}<small>Bedrooms</small></span><span>{cad.format(p.price)}<small>Example price</small></span></div>
    </div>
  </article>;
}

export function PropertyCarousel() {
  const [filters, setFilters] = useState<Filters>(emptyFilters);
  useEffect(() => {
    const search = (event: Event) => setFilters((event as CustomEvent<Filters>).detail);
    window.addEventListener("property-search", search);
    return () => window.removeEventListener("property-search", search);
  }, []);
  const selected = properties.filter((p) => (!filters.location || p.location === filters.location)
    && (!filters.types.length || filters.types.includes(p.type)) && p.rooms >= Number(filters.rooms)
    && p.area >= Number(filters.areaMin) && (!filters.areaMax || p.area <= Number(filters.areaMax))
    && p.price >= Number(filters.priceMin) && (!filters.priceMax || p.price <= Number(filters.priceMax))
    && (!filters.waterfront || p.waterfront));
  const filtered = Object.values(filters).some((value) => Array.isArray(value) ? value.length > 0 : Boolean(value));
  return <>
    {filtered && <p className="result-info" role="status">{selected.length} matching examples <button type="button" onClick={() => { setFilters(emptyFilters); window.dispatchEvent(new Event("clear-property-search")); }}>Clear filters</button></p>}
    {selected.length ? <Carousel label="properties">{selected.map((p) =>
      <FeaturedProperty property={p} key={p.title} />)}</Carousel> : <p className="empty">No examples match these filters. <a href="#contact">Discuss your property search.</a></p>}
  </>;
}

export function DevelopmentCarousel() {
  return <Carousel label="projects">{developments.map((p) => <article className="card" key={p.title}>
    <div className="card-image"><NeighbourhoodOutline name={p.location} /><span>Example project</span></div>
    <div className="card-copy"><p className="eyebrow">{p.location}</p><h3>{p.title}</h3><a href="#contact">Discuss new developments</a></div>
  </article>)}</Carousel>;
}

export function Contact() {
  const [status, setStatus] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const open = () => dialog.current?.showModal();
    window.addEventListener("contact-open", open);
    return () => window.removeEventListener("contact-open", open);
  }, []);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const draft = ["Name: " + data.get("name"), "Email: " + data.get("email"), "", String(data.get("message"))].join("\n");
    if (site.email) {
      window.location.href = "mailto:" + site.email + "?subject=" + encodeURIComponent("Real estate enquiry") + "&body=" + encodeURIComponent(draft);
      setStatus("Your email app can open the draft for you to send.");
      return;
    }
    const url = URL.createObjectURL(new Blob([draft], { type: "text/plain" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "real-estate-enquiry.txt";
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setStatus("Your draft was downloaded.");
  }
  return <dialog ref={dialog} className="contact-dialog">
    <form method="dialog"><button className="dialog-close" aria-label="Close enquiry">×</button></form>
    <p className="eyebrow">Real estate enquiry</p>
    <h2>Tell me what you’re looking for.</h2>
    {!site.email && <p>Contact details are pending. You can download your enquiry as a draft.</p>}
    <form className="contact-form" onSubmit={submit}>
      <label>Full name<input name="name" autoComplete="name" required /></label>
      <label>Email<input name="email" type="email" autoComplete="email" required /></label>
      <label>How can I help?<textarea name="message" rows={4} required /></label>
      <button className="button gold" type="submit">{site.email ? "Prepare email" : "Download enquiry"}</button>
      <p role="status">{status}</p>
    </form>
  </dialog>;
}

export function EnquiryButton({ children, className = "button gold" }: { children: ReactNode; className?: string }) {
  return <button className={className} type="button" onClick={() => window.dispatchEvent(new Event("contact-open"))}>{children}</button>;
}
