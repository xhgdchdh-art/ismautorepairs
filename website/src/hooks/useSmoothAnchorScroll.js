import { useEffect } from "react";

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function prefersReducedMotion() {
  if (typeof window === "undefined") return true;
  return window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
}

function getHeaderOffsetPx() {
  const header =
    document.querySelector("[data-fixed-header]") ??
    document.querySelector("header");
  if (!header) return 0;
  const rect = header.getBoundingClientRect();
  return Math.max(0, Math.round(rect.height));
}

function isSamePathHashAnchor(anchorEl) {
  try {
    const url = new URL(anchorEl.href, window.location.href);
    return url.origin === window.location.origin && url.pathname === window.location.pathname && url.hash;
  } catch {
    return false;
  }
}

function scrollToTargetHash(hash, { updateUrl = true, durationMs = 900 } = {}) {
  const id = hash.replace(/^#/, "");
  if (!id) return;

  const target = document.getElementById(id);
  if (!target) return;

  const startY = window.scrollY || window.pageYOffset || 0;
  const headerOffset = getHeaderOffsetPx();
  const targetTop = target.getBoundingClientRect().top + startY;
  const endY = Math.max(0, Math.round(targetTop - headerOffset));

  if (prefersReducedMotion() || Math.abs(endY - startY) < 2) {
    window.scrollTo(0, endY);
    if (updateUrl) window.history.pushState(null, "", `#${id}`);
    return;
  }

  const start = performance.now();
  const delta = endY - startY;
  const duration = Math.max(250, Math.min(durationMs, 1400));

  let raf = 0;
  const tick = (now) => {
    const t = Math.min(1, (now - start) / duration);
    const eased = easeInOutCubic(t);
    window.scrollTo(0, Math.round(startY + delta * eased));
    if (t < 1) {
      raf = window.requestAnimationFrame(tick);
    } else if (updateUrl) {
      window.history.pushState(null, "", `#${id}`);
    }
  };
  raf = window.requestAnimationFrame(tick);
  return () => window.cancelAnimationFrame(raf);
}

export default function useSmoothAnchorScroll({ durationMs = 900 } = {}) {
  useEffect(() => {
    let cancelActive = null;

    // Always start at the top on load. If a hash is present (e.g. #footer from a previous session),
    // remove it so the browser / our own handler cannot jump to it during initial paint.
    if (window.location.hash) {
      try {
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
      } catch {
        // ignore
      }
    }

    const onClick = (e) => {
      if (e.defaultPrevented) return;
      if (e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      const a = e.target?.closest?.("a[href]");
      if (!a) return;
      if (a.hasAttribute("download")) return;
      if (a.target && a.target !== "_self") return;

      const hash = isSamePathHashAnchor(a);
      if (!hash) return;

      e.preventDefault();
      if (typeof cancelActive === "function") cancelActive();
      cancelActive = scrollToTargetHash(hash, { updateUrl: true, durationMs });
    };

    document.addEventListener("click", onClick, { capture: true });

    const onHashChange = () => {
      // If hash changes via back/forward, scroll smoothly too.
      if (!window.location.hash) return;
      if (typeof cancelActive === "function") cancelActive();
      cancelActive = scrollToTargetHash(window.location.hash, {
        updateUrl: false,
        durationMs,
      });
    };
    window.addEventListener("hashchange", onHashChange);

    return () => {
      document.removeEventListener("click", onClick, { capture: true });
      window.removeEventListener("hashchange", onHashChange);
      if (typeof cancelActive === "function") cancelActive();
    };
  }, [durationMs]);
}

