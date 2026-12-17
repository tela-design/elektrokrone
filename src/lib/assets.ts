import type { ImageMetadata } from "astro";

// alle bilder aus src/assets/images. der schlüssel ist z.b. "/images/brand/logo.webp"
const files = import.meta.glob<ImageMetadata>("/src/assets/images/**/*.{webp,avif,jpg,jpeg,png,svg}", {
  eager: true,
  import: "default",
});
const images = new Map(Object.entries(files).map(([file, meta]) => [file.replace("/src/assets", ""), meta]));
const EXTENSIONS = [".webp", ".avif", ".jpg", ".jpeg", ".png", ".svg"];

// bilddaten (url, breite, höhe) zu einem schlüssel
export function asset(src: string): ImageMetadata {
  const meta = images.get(src);
  if (!meta) throw new Error(`bild fehlt: src/assets${src}`);
  return meta;
}

// erstes bild mit diesem namen, z.b. findImage("images/brand", "logo") -> "/images/brand/logo.svg"
export function findImage(dir: string, name: string): string | null {
  return EXTENSIONS.map((ext) => `/${dir}/${name}${ext}`).find((src) => images.has(src)) ?? null;
}

// alle bilder eines ordners, sortiert nach dateiname
export function listImages(dir: string): string[] {
  const prefix = `/${dir}/`;
  return [...images.keys()].filter((src) => src.startsWith(prefix) && !src.slice(prefix.length).includes("/")).sort();
}

// "01-led-deckenbeleuchtung.webp" -> "Led deckenbeleuchtung"
export function captionFromFile(src: string): string {
  const base = src
    .slice(src.lastIndexOf("/") + 1, src.lastIndexOf("."))
    .replace(/^\d+-/, "")
    .replace(/-/g, " ")
    // umschreibungen aus den dateinamen wieder lesbar machen
    .replace(/zaehler/g, "zähler")
    .replace(/haenge/g, "hänge")
    .replace(/\bled\b/g, "LED");
  return base.charAt(0).toUpperCase() + base.slice(1);
}
