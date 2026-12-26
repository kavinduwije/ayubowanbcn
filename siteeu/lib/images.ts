import manifest from "./responsive-images.json";

const variants = manifest as unknown as Record<string, [number, string][]>;
/** srcSet for a local photo, if smaller copies exist (see scripts/responsive-images.mjs). */
export function srcSet(src: string) {
  return variants[src]?.map(([width, url]) => `${url} ${width}w`).join(", ");
}
export const cardSizes = "(max-width: 700px) 100vw, (max-width: 1190px) 50vw, 33vw";
export const wideSizes = "(max-width: 1400px) 100vw, 1400px";
export const halfSizes = "(max-width: 700px) 100vw, 50vw";
