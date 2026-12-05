"use client";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { site, markets, navigation, properties, developments } from "../config";
import { Brand } from "./brand";
import { Media } from "./media";

const emptyFilters = { region: "", type: "", rooms: "", area: "", price: "", waterfront: false };
type Filters = typeof emptyFilters;
const propertyTypes = ["House", "Apartment", "Villa"];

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
      <div><a href="#about">About Sina</a><a href="#markets">Explore markets</a><span>◎ &nbsp; EN</span><span>USD</span></div>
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
  ["region", "Location", "♧", markets.map(([country]) => country)],
  ["type", "Type", "⌂", propertyTypes],
  ["rooms", "Rooms", "▤", ["2", "4", "6", "8"]],
  ["area", "Floor area", "□", ["75", "100", "200", "300"]],
  ["price", "Price", "◇", ["300000", "500000", "1000000", "1500000"]],
] as const;
const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export function Search() {
  const [filters, setFilters] = useState<Filters>(emptyFilters);
  const [advanced, setAdvanced] = useState(false);
  useEffect(() => {
    const clear = () => setFilters(emptyFilters);
    window.addEventListener("clear-property-search", clear);
    return () => window.removeEventListener("clear-property-search", clear);
  }, []);
  function submit(e: FormEvent) {
    e.preventDefault();
    window.dispatchEvent(new CustomEvent<Filters>("property-search", { detail: filters }));
    document.getElementById("properties")?.scrollIntoView();
  }
  return <form className={"search " + (advanced ? "expanded" : "")} onSubmit={submit}>
    <button className="mobile-search-trigger" type="button" aria-expanded={advanced} onClick={() => setAdvanced(!advanced)}>
      <span aria-hidden="true">⌕</span><span><b>Where to look?</b><small>Type · Rooms · Price</small></span><i aria-hidden="true">›</i>
    </button>
    <div className="search-bar">
      {fields.map(([name, label, icon, values]) => <label key={name}>
        <span className="filter-icon" aria-hidden="true">{icon}</span>
        <select aria-label={label} value={filters[name]} onChange={(e) => setFilters({ ...filters, [name]: e.target.value })}>
          <option value="">{label}</option>{values.map((value) => <option key={value} value={value}>{name === "rooms" ? value + "+ rooms" : name === "area" ? value + "+ m²" : name === "price" ? "Up to " + usd.format(Number(value)) : value}</option>)}
        </select>
      </label>)}
      <button className="button gold" type="submit"><span aria-hidden="true">⌕</span> Search</button>
    </div>
    {advanced && <div className="advanced-tools">
      <span>Refine your results by location, property type, rooms, floor area and price.</span>
      <button type="button" onClick={() => setFilters(emptyFilters)}>Reset search</button>
    </div>}
    <div className="search-tools">
      <button type="button" aria-expanded={advanced} onClick={() => setAdvanced(!advanced)}>{advanced ? "Basic search" : "Advanced search"}</button>
      <label className="switch"><input type="checkbox" checked={filters.waterfront} onChange={(e) => setFilters({ ...filters, waterfront: e.target.checked })} /><span /> Waterfront</label>
    </div>
  </form>;
}

export function MarketSelector() {
  const [active, setActive] = useState(0);
  const [country, cities] = markets[active];
  return <div className="market" data-reveal>
    <div className="market-photo"><Media key={country} name={"country" + active} alt={country + " landscape"} /><div><span>Market guide</span><h3>{country}</h3><p>{cities}</p></div></div>
    <div className="map" aria-hidden="true"><div className="map-shape" /><div className="compass">✦</div><span className={"map-point point" + active}>● <b>{country}</b></span></div>
    <div className="market-options" aria-label="Markets">{markets.map(([name], index) => <button key={name} type="button" aria-pressed={active === index} onClick={() => setActive(index)}>{name}</button>)}</div>
  </div>;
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

export function PropertyCarousel() {
  const [filters, setFilters] = useState<Filters>(emptyFilters);
  useEffect(() => {
    const search = (event: Event) => setFilters((event as CustomEvent<Filters>).detail);
    window.addEventListener("property-search", search);
    return () => window.removeEventListener("property-search", search);
  }, []);
  const selected = properties.filter((p) => (!filters.region || p.region === filters.region)
    && (!filters.type || p.type === filters.type) && p.rooms >= Number(filters.rooms)
    && p.area >= Number(filters.area) && (!filters.price || p.price <= Number(filters.price))
    && (!filters.waterfront || p.waterfront));
  const filtered = Object.values(filters).some(Boolean);
  return <>
    {filtered && <p className="result-info" role="status">{selected.length} matching examples <button type="button" onClick={() => { setFilters(emptyFilters); window.dispatchEvent(new Event("clear-property-search")); }}>Clear filters</button></p>}
    {selected.length ? <Carousel label="properties">{selected.map((p) => <article className="card" key={p.title}>
      <div className="card-image"><Media name={p.image} alt={p.title} sizes="(max-width: 700px) 85vw, 33vw" /><span>{p.type}</span></div>
      <div className="card-copy"><p className="eyebrow">{p.location} · {p.region}</p><h3>{p.title}</h3><div className="specs"><span>{p.area} m²<small>Floor area</small></span><span>{p.rooms}<small>Rooms</small></span><span>{usd.format(p.price)}<small>Example price</small></span></div></div>
    </article>)}</Carousel> : <p className="empty">No examples match these filters. <a href="#contact">Discuss your property search.</a></p>}
  </>;
}

export function DevelopmentCarousel() {
  return <Carousel label="projects">{developments.map((p) => <article className="card" key={p.title}>
    <div className="card-image"><Media name={p.image} alt={p.title} sizes="(max-width: 700px) 85vw, 33vw" /><span>Example project</span></div>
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
