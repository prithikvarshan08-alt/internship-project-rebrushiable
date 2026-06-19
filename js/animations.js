/* =========================================================
   RefurbHub - Animations
   Lightweight reveal-on-scroll for sections & cards
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const targets = document.querySelectorAll(".product-card, .feature-tile, section h2");
  if (!("IntersectionObserver" in window) || targets.length === 0) return;

  targets.forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(16px)";
    el.style.transition = "opacity .6s ease, transform .6s ease";
  });

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  // Re-observe products that get rendered after DOMContentLoaded
  const reobserve = () => {
    document.querySelectorAll(".product-card:not([data-revealed])").forEach(el => {
      el.dataset.revealed = "1";
      el.style.opacity = "0";
      el.style.transform = "translateY(16px)";
      el.style.transition = "opacity .6s ease, transform .6s ease";
      io.observe(el);
    });
  };
  targets.forEach(el => io.observe(el));
  // After product grid renders
  setTimeout(reobserve, 300);
  // Watch for further re-renders (cart/sort)
  new MutationObserver(reobserve).observe(document.body, { childList: true, subtree: true });
});
