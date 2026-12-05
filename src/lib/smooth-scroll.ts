let activeRafId: number | null = null;

/**
 * Silky 60fps cubic-eased smooth scroll that bypasses Next.js App Router's
 * instant hash-scroll interception and CSS scroll-behavior conflicts.
 */
export function smoothScrollToId(id: string, offsetPx = 84): boolean {
  if (typeof window === "undefined") return false;
  const target = document.getElementById(id);
  if (!target) return false;

  if (activeRafId !== null) {
    cancelAnimationFrame(activeRafId);
    activeRafId = null;
  }

  const startY = window.scrollY;
  const targetY =
    id === "home"
      ? 0
      : Math.max(0, target.getBoundingClientRect().top + window.scrollY - offsetPx);
  const distance = targetY - startY;

  if (Math.abs(distance) < 2) return true;

  const duration = Math.min(900, Math.max(480, Math.abs(distance) * 0.45));
  const startTime = performance.now();

  const easeInOutCubic = (t: number) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  const step = (now: number) => {
    const elapsed = now - startTime;
    const progress = Math.min(1, elapsed / duration);
    const nextY = startY + distance * easeInOutCubic(progress);
    window.scrollTo({ top: nextY, left: 0, behavior: "instant" });

    if (progress < 1) {
      activeRafId = requestAnimationFrame(step);
    } else {
      activeRafId = null;
    }
  };

  activeRafId = requestAnimationFrame(step);
  return true;
}
