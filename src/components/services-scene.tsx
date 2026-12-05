"use client";
import Image from "next/image";
import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { EnquiryButton } from "./interactive";
import { Media } from "./media";

const services = [
  { id: "ertek", label: "Valuation", title: "What price should you ask?", copy: "Start with comparable sales and the features that set your home apart. A valuation can help you choose an asking price before you list.", x: 83.3, y: 18.1, mobileY: 22 },
  { id: "energ", label: "Energy performance", title: "How efficient is the home?", copy: "Review heating, insulation and past energy use. If you need a more detailed picture, ask what a home energy assessment would cover.", x: 36.5, y: 14.1, mobileY: 20 },
  { id: "lakber", label: "Interior design", title: "Before the photos", copy: "Small changes to lighting, furniture and finishes can make rooms easier to photograph and help buyers understand how the space works.", x: 46.7, y: 29.4, mobileY: 28 },
  { id: "kulfold", label: "Relocation guidance", title: "New to Vancouver?", copy: "Compare neighbourhoods around your commute, budget and daily routine. We can use those priorities to narrow the search before you book viewings.", x: 11.7, y: 16.2, mobileY: 21 },
  { id: "jog", label: "Legal review", title: "What are you signing?", copy: "Make time to review the title, contract and closing terms with your legal adviser. Bring questions about conditions and deadlines before you commit.", x: 27.5, y: 81.8, mobileY: 53 },
  { id: "hitel", label: "Mortgage planning", title: "How much can you borrow?", copy: "Discuss pre-approval, monthly costs and your down payment with a lender or mortgage broker before you set your search range.", x: 48.8, y: 84.7, mobileY: 55 },
  { id: "felujit", label: "Renovation", title: "Planning to renovate?", copy: "Separate essential repairs from optional upgrades. Get estimates and check which permits or approvals you may need before you budget.", x: 70, y: 85.9, mobileY: 55 },
] as const;

export function ServicesScene() {
  const [active, setActive] = useState(0);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const service = services[active];
  const position = {
    "--service-x": service.x + "%",
    "--service-y": service.y + "%",
  } as CSSProperties;

  function navigate(event: KeyboardEvent<HTMLButtonElement>) {
    const next = event.key === "Home" ? 0
      : event.key === "End" ? services.length - 1
      : event.key === "ArrowRight" || event.key === "ArrowDown" ? (active + 1) % services.length
      : event.key === "ArrowLeft" || event.key === "ArrowUp" ? (active + services.length - 1) % services.length
      : null;
    if (next === null) return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return <div className="service-scene">
    <div className="service-frame">
      <Media name="services" alt="Living room with documents, keys and a floor plan on the table" sizes="(max-width: 800px) 100vw, 91vw" />
      <div className="service-hotspots" role="tablist" aria-label="Explore real estate services">
        {services.map((item, index) => <button key={item.id} id={"service-" + item.id}
          ref={(el) => { tabs.current[index] = el; }}
          className="service-hotspot" type="button" role="tab" aria-label={item.label}
          aria-controls="service-detail" aria-selected={active === index} tabIndex={active === index ? 0 : -1}
          onClick={() => setActive(index)} onKeyDown={navigate}
          style={{ "--service-x": item.x + "%", "--service-y": item.y + "%", "--service-mobile-y": item.mobileY + "%" } as CSSProperties}>
          <Image src={"/media/service-" + item.id + ".png"} alt="" width={28} height={28} />
        </button>)}
      </div>
    </div>
    <div id="service-detail" role="tabpanel" aria-labelledby={"service-" + service.id}
      className="service-detail" data-side={service.x > 54 ? "left" : "right"}
      data-level={service.y > 55 ? "bottom" : "top"} style={position}>
      <div className="service-detail-copy" key={service.id}>
        <p className="eyebrow"><Image src={"/media/service-" + service.id + ".png"} alt="" width={18} height={18} />{service.label}</p>
        <h3>{service.title}</h3>
        <p>{service.copy}</p>
        <EnquiryButton className="service-enquiry">Ask about this <span aria-hidden="true">⌝</span></EnquiryButton>
      </div>
    </div>
  </div>;
}
