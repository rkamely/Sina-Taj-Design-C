"use client";
import Image from "next/image";
import { useState } from "react";
import { featuredNeighbourhoods } from "../config";
import areas from "../vancouver-map.json";
import photos from "../vancouver-photos.json";

export const neighbourhoods = areas.map(({ name }) => name);
const featured = Object.keys(featuredNeighbourhoods);
const basics: Record<string, string> = featuredNeighbourhoods;

export function VancouverMarket() {
  const [active, setActive] = useState("Downtown");
  const [loaded, setLoaded] = useState("Downtown");
  const [previous, setPrevious] = useState("Downtown");
  const photo = photos[active as keyof typeof photos];
  const previousPhoto = photos[previous as keyof typeof photos];

  function selectNeighbourhood(name: string) {
    if (name === active) return;
    setPrevious(loaded);
    setActive(name);
  }

  const area = areas.find(({ name }) => name === active) ?? areas[0];
  const [x, y] = area.point;
  return <div className="market" data-reveal>
    <div className="market-photo">
      {previous !== active && <Image src={previousPhoto.src} alt="" className="market-photo-previous"
        fill sizes="(max-width: 800px) 100vw, 45vw" />}
      <Image key={photo.src} src={photo.src} alt={photo.alt} className="market-photo-current"
        data-ready={loaded === active} onLoad={() => setLoaded(active)}
        fill sizes="(max-width: 800px) 100vw, 45vw" />
      <div key={active} className="market-detail" aria-live="polite">
        <p>Vancouver · British Columbia</p>
        <h3>{active}</h3>
        {basics[active] && <p>{basics[active]}</p>}
        <button type="button" className="button light" onClick={() =>
          window.dispatchEvent(new CustomEvent("neighbourhood-search", { detail: active }))}>Explore properties</button>
      </div>
    </div>
    <div className="map vancouver-map">
      <svg viewBox="0 0 720 470" role="group" aria-label="Interactive map of Vancouver neighbourhoods">
        <text className="map-water" x="48" y="146">English Bay</text>
        <text className="map-water" x="558" y="82">Burrard Inlet</text>
        <text className="map-water" x="385" y="456">Fraser River</text>
        <text className="map-north" x="675" y="55">N</text>
        {areas.map(({ name, path }) => <path key={name} d={path} tabIndex={0} role="button"
          className="vancouver-area" aria-label={name} aria-pressed={name === active}
          onClick={() => selectNeighbourhood(name)} onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") { event.preventDefault(); selectNeighbourhood(name); }
          }}><title>{name}</title></path>)}
        <g key={active} className="vancouver-marker" transform={`translate(${x} ${y})`} pointerEvents="none" aria-hidden="true">
          <circle r="19" className="vancouver-marker-ring" /><circle r="6" className="vancouver-marker-dot" />
          <text y="-15" textAnchor="middle">{active}</text>
        </g>
      </svg>
    </div>
    <div className="market-options" aria-label="Featured neighbourhoods">{featured.map((name) =>
      <button key={name} type="button" aria-pressed={active === name} onClick={() => selectNeighbourhood(name)}>{name}</button>)}</div>
    <div className="market-credits">
      <a href="https://opendata.vancouver.ca/explore/dataset/local-area-boundary/">Boundaries © City of Vancouver</a>
      <a href={photo.page}>Photo by {photo.author}, cropped</a>
      {photo.licenseUrl ? <a href={photo.licenseUrl}>{photo.license}</a> : <span>{photo.license}</span>}
    </div>
  </div>;
}

export function NeighbourhoodOutline({ name }: { name: string }) {
  const area = areas.find((entry) => entry.name === name);
  return area && <svg className="neighbourhood-outline" viewBox="0 0 720 470" aria-hidden="true">
    {areas.map((entry) => <path key={entry.name} d={entry.path} data-active={entry === area} />)}
  </svg>;
}
