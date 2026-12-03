/** Smoothly scrolls to an in-page anchor (e.g. "#about") without adding the hash to the URL. */
export function scrollToHash(hash: string): boolean {
  if (!hash.startsWith("#") || hash.length < 2) return false;
  const target = document.querySelector(hash);
  if (!target) return false;
  target.scrollIntoView({ behavior: "smooth" });
  return true;
}
