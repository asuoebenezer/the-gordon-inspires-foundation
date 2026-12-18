/* ==========================================================
   The Gordon Inspires Foundation — Site Script
   ========================================================== */

/* ---------------------------------------------------------
   1. WHATSAPP SETTINGS  →  EDIT THIS ONE BLOCK
   ---------------------------------------------------------
   Put the official WhatsApp number below.
   Format: country code + number, digits only
   (no spaces, no "+", no dashes). Ghana example: 233241234567
--------------------------------------------------------- */
const WHATSAPP_NUMBER = "233248018963";

const WHATSAPP_MESSAGES = {
  general:   "Hello, I would like to make an enquiry about The Gordon Inspires Foundation.",
  portfolio: "Hello, I would like to enquire about the professional portfolio and consultancy services.",
  charity:   "Hello, I would like to know how I can get involved in or support the foundation's charity work.",
  study:     "Hello, I would like guidance on studying abroad (course, university and admission steps).",
  donate:    "Hello, I would like to donate to The Gordon Inspires Foundation. Please share the next steps."
};

/* Build every WhatsApp link from the settings above */
function buildWhatsAppLinks() {
  document.querySelectorAll("[data-wa]").forEach(function (el) {
    const topic = el.getAttribute("data-wa") || "general";
    const text = WHATSAPP_MESSAGES[topic] || WHATSAPP_MESSAGES.general;
    el.setAttribute("href", "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text));
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  });
  document.querySelectorAll("[data-wa-number]").forEach(function (el) {
    el.textContent = WHATSAPP_NUMBER.indexOf("X") > -1 ? "Add official WhatsApp number" : "+" + WHATSAPP_NUMBER;
  });
}

document.addEventListener("DOMContentLoaded", function () {
  document.documentElement.classList.remove("no-js");
  buildWhatsAppLinks();

  /* ---------- Navbar: shadow on scroll ---------- */
  const nav = document.querySelector(".site-nav");
  const toTop = document.querySelector(".to-top");
  function onScroll() {
    const y = window.scrollY || document.documentElement.scrollTop;
    if (nav) nav.classList.toggle("scrolled", y > 30);
    if (toTop) toTop.classList.toggle("show", y > 600);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (toTop) toTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ---------- Close mobile menu after a link is tapped ---------- */
  const menu = document.getElementById("mainNav");
  if (menu && window.bootstrap) {
    menu.querySelectorAll(".nav-link").forEach(function (link) {
      link.addEventListener("click", function () {
        if (menu.classList.contains("show")) bootstrap.Collapse.getOrCreateInstance(menu).hide();
      });
    });
  }

  /* ---------- Reveal on scroll ---------- */
  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("visible"); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("visible"); });
  }

  /* ---------- Footer year ---------- */
  document.querySelectorAll(".js-year").forEach(function (el) { el.textContent = new Date().getFullYear(); });
});
