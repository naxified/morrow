/** How long the bag takes to reach the cart, in ms. */
const FLIGHT = 720;

/**
 * Sends a copy of a product image in an arc from where it sits into the header cart button,
 * then gives the cart a little knock. Returns how long to wait before showing the cart,
 * or 0 when nothing flew (no image, no cart button on screen, or reduced motion).
 */
export function flyToCart(from?: Element | null): number {
  if (typeof window === "undefined" || !(from instanceof HTMLImageElement)) return 0;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return 0;
  const cart = document.querySelector<HTMLElement>("[data-cart-target]");
  if (!cart) return 0;

  const a = from.getBoundingClientRect();
  const b = cart.getBoundingClientRect();
  if (!a.width || !b.width || b.bottom < 0) return 0;

  // The copy is sized and placed like the source; the outer box carries it across, the inner one up then down,
  // which together trace an arc.
  const outer = document.createElement("div");
  outer.className = "fly";
  outer.style.cssText = `left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`;
  const img = document.createElement("img");
  img.src = from.currentSrc || from.src;
  img.alt = "";
  outer.appendChild(img);
  document.body.appendChild(outer);

  const dx = b.left + b.width / 2 - (a.left + a.width / 2);
  const dy = b.top + b.height / 2 - (a.top + a.height / 2);
  const end = Math.min(0.5, 30 / Math.max(a.width, a.height));
  // The top of the arc sits a little above the higher end of the trip, but never off the top of the screen.
  const centerY = a.top + a.height / 2;
  const peak = Math.max(Math.min(0, dy) - Math.min(140, Math.max(50, Math.abs(dy) * 0.3)), 40 - centerY);

  outer.animate([{ transform: "translateX(0)" }, { transform: `translateX(${dx}px)` }], { duration: FLIGHT, easing: "cubic-bezier(.5, 0, .3, 1)", fill: "forwards" });
  img.animate(
    [
      { transform: "translateY(0) scale(1) rotate(0deg)", opacity: 1 },
      { transform: `translateY(${peak}px) scale(${(1 + end) / 1.6}) rotate(-12deg)`, opacity: 1, offset: 0.35 },
      { transform: `translateY(${dy}px) scale(${end}) rotate(8deg)`, opacity: 0.9 },
    ],
    { duration: FLIGHT, easing: "cubic-bezier(.4, 0, .6, 1)", fill: "forwards" },
  ).onfinish = () => {
    outer.remove();
    cart.classList.remove("cart-hit");
    void cart.offsetWidth; // restart the knock if two bags land close together
    cart.classList.add("cart-hit");
  };

  return FLIGHT;
}
