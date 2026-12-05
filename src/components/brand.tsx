import Image from "next/image";
import { site } from "../config";

export function Brand() {
  const [first, ...last] = site.name.split(" ");
  return <a className="brand" href="#top" aria-label={site.name + " home"}>
    <Image className="brand-mark" src="/mark.svg" width={39} height={43} alt="" />
    <span>{first.toUpperCase()} <b>{last.join(" ").toUpperCase()}</b><small>REAL ESTATE</small></span>
  </a>;
}
