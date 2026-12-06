/**
 * Toggle light/dark with a circular wave that spreads from the clicked button to the
 * corners of the screen. Uses the View Transitions API: the browser snapshots the old
 * theme, we switch the class, then reveal the new snapshot through a growing circle.
 * Browsers without support, and reduced-motion users, get an instant switch.
 */
export function toggleThemeFrom(origin: HTMLElement) {
  const root = document.documentElement;
  const nextDark = !root.classList.contains("dark");

  const apply = () => {
    root.classList.toggle("dark", nextDark);
    try {
      localStorage.setItem("theme", nextDark ? "dark" : "light");
    } catch {
      /* storage unavailable: theme still applies for this visit */
    }
  };

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!document.startViewTransition || reduce) {
    apply();
    return;
  }

  const rect = origin.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;
  const radius = Math.hypot(
    Math.max(x, innerWidth - x),
    Math.max(y, innerHeight - y),
  );

  const transition = document.startViewTransition(apply);
  transition.ready
    .then(() => {
      root.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${radius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 650,
          easing: "cubic-bezier(0.65, 0, 0.35, 1)",
          pseudoElement: "::view-transition-new(root)",
        },
      );
    })
    // Skipped transitions (hidden tab, rapid double toggle) reject; the theme still applies.
    .catch(() => {});
}
