/**
 * next/image loader.
 *
 * - Unsplash URLs (temporary placeholder photography) are sized and converted
 *   to modern formats by the Unsplash/Imgix CDN.
 * - Any other source (e.g. real photography placed in /public) is passed
 *   through with a width hint so responsive srcsets stay valid.
 */
type LoaderArgs = { src: string; width: number; quality?: number };

export default function imageLoader({ src, width, quality }: LoaderArgs) {
  if (src.startsWith("https://images.unsplash.com/")) {
    const url = new URL(src);
    url.searchParams.set("auto", "format");
    url.searchParams.set("fit", "max");
    url.searchParams.set("w", String(width));
    url.searchParams.set("q", String(quality ?? 72));
    return url.href;
  }

  const separator = src.includes("?") ? "&" : "?";
  return `${src}${separator}w=${width}`;
}
