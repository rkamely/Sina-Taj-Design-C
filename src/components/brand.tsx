import Image from "next/image";
import { site } from "../config";

export function Brand() {
  return <a className="brand" href="#top" aria-label={site.name + " home"}>
    <Image src="/mark.svg" width={39} height={43} alt="" />
    <span>SINA <b>TAJBAKHSH</b><small>REAL ESTATE</small></span>
  </a>;
}
