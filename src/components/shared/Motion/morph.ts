/**
 * Card to product page morph with the View Transitions API.
 * The clicked card's bag and the product page's main photo share one view-transition-name, so the
 * browser flies one into the other while the rest of the page cross-fades. Browsers without the API,
 * reduced motion and modified clicks fall back to a normal navigation.
 */

const NAME = "pdp-hero";
/** Longest we hold the old page on screen waiting for the new route to render. */
const WAIT_MS = 1500;

let settle: (() => void) | null = null;
let arrivingByMorph = false;

/** Called by RouteSettled once a new route has rendered, which lets the morph play. */
export function routeSettled() {
  settle?.();
  settle = null;
}

/** True while a product page is being rendered by a morph, so it can skip its own intro animation. */
export function isMorphArrival() {
  return arrivingByMorph;
}

type ClickLike = { metaKey: boolean; ctrlKey: boolean; shiftKey: boolean; altKey: boolean; button: number };

/** Starts the morph and returns true, or returns false so the link navigates normally. */
export function morphTo(e: ClickLike, href: string, from: HTMLElement | null | undefined, push: (href: string) => void): boolean {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return false;
  if (!from || typeof document === "undefined" || !("startViewTransition" in document)) return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;

  const root = document.documentElement;
  // Only the clicked card may carry the name in the old snapshot (a product page behind it would clash).
  root.classList.add("vt-leaving");
  from.style.viewTransitionName = NAME;

  const t = document.startViewTransition(
    () =>
      new Promise<void>((resolve) => {
        from.style.viewTransitionName = "";
        root.classList.remove("vt-leaving");
        arrivingByMorph = true;
        const timer = setTimeout(() => routeSettled(), WAIT_MS);
        settle = () => {
          clearTimeout(timer);
          resolve();
        };
        push(href);
      }),
  );
  const tidy = () => {
    arrivingByMorph = false;
    from.style.viewTransitionName = "";
    root.classList.remove("vt-leaving");
  };
  t.ready.catch(tidy);
  t.finished.then(tidy, tidy);
  return true;
}
