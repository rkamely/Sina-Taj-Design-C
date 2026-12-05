import Image from "next/image";

export function Media({ name, alt = "", eager = false, sizes = "(max-width: 700px) 100vw, 55vw" }: {
  name: string; alt?: string; eager?: boolean; sizes?: string;
}) {
  return <Image src={"/media/" + name + ".webp"} alt={alt} fill sizes={sizes} preload={eager} />;
}
