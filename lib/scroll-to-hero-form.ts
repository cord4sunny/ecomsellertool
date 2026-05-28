const HERO_FORM_ID = "hero-form";

function getHeaderOffset() {
  return window.matchMedia("(min-width: 640px)").matches ? 74 : 72;
}

export function scrollToHeroForm(event?: { preventDefault: () => void }) {
  event?.preventDefault();

  const target = document.getElementById(HERO_FORM_ID);
  if (!target) return;

  const top =
    target.getBoundingClientRect().top + window.scrollY - getHeaderOffset();

  window.scrollTo({
    top: Math.max(0, top),
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth",
  });
}
