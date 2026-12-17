/* ==========================================================
   meridian — script.js  (loaded on every page)
   1. Mobile menu   2. Footer year   3. Product colorways   4. Contact form validation (the bag lives in bag.js)
   ========================================================== */

document.addEventListener("DOMContentLoaded", () => {
  /* ---------- 1. mobile menu ---------- */
  const menuBtn = document.getElementById("menuBtn");
  const nav = document.getElementById("nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        nav.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.focus();
      }
    });
  }

  /* ---------- 2. footer year ---------- */
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- 3. product colorways (only if swatches exist) ---------- */
  const swatches = document.querySelectorAll(".cw");
  if (swatches.length) {
    const root = document.documentElement;
    const nameOut = document.getElementById("cwName");
    const stage = document.getElementById("stage");

    const choose = (btn) => {
      swatches.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      root.style.setProperty("--top", btn.dataset.top);
      root.style.setProperty("--bottom", btn.dataset.bottom);
      root.style.setProperty("--lid", btn.dataset.lid);
      root.style.setProperty("--stage", btn.dataset.stage);
      if (nameOut) nameOut.textContent = btn.dataset.name;
      if (stage) stage.style.background = btn.dataset.stage;
    };

    swatches.forEach((btn) => btn.addEventListener("click", () => {
      choose(btn);
      history.replaceState(null, "", "#" + btn.dataset.id);
    }));

    const fromHash = [...swatches].find((b) => "#" + b.dataset.id === location.hash);
    if (fromHash) choose(fromHash);
  }

  /* ---------- 4. contact form ---------- */
  const form = document.getElementById("contactForm");
  if (form) {
    const success = document.getElementById("formSuccess");
    const rules = {
      name: (v) => (v.trim().length < 2 ? "Enter your name." : ""),
      email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? "" : "Enter a valid email, like name@example.com."),
      topic: (v) => (v ? "" : "Choose a topic."),
      message: (v) => (v.trim().length < 10 ? "Write at least 10 characters." : ""),
    };

    const check = (field) => {
      const msg = rules[field.name](field.value);
      const wrap = field.closest(".field");
      wrap.classList.toggle("invalid", Boolean(msg));
      wrap.querySelector(".error").textContent = msg;
      field.setAttribute("aria-invalid", msg ? "true" : "false");
      return !msg;
    };

    form.querySelectorAll("input, select, textarea").forEach((f) => {
      f.addEventListener("blur", () => check(f));
      f.addEventListener("input", () => { if (f.closest(".field").classList.contains("invalid")) check(f); });
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const fields = [...form.querySelectorAll("input, select, textarea")];
      const results = fields.map(check);
      const firstBad = fields[results.indexOf(false)];
      if (firstBad) { firstBad.focus(); return; }

      // Demo only: no server yet. Connect this to Formspree, Netlify Forms or your own backend.
      form.hidden = true;
      success.hidden = false;
      success.focus?.();
    });
  }
});