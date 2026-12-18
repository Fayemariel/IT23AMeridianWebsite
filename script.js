/* ==========================================================
   meridian — script.js (all pages)
   1 Site basics (menu, year, colorways, contact validation)
   2 Shopping bag + checkout
   3 3D tumbler viewer
   4 Product page extras (printed designs, photo zoom)
   5 Home page photo zoom
   6 Gallery (filters + lightbox)
   7 Contact page extras
   Each section checks that its page exists, so it is safe to load everywhere.
   ========================================================== */

/* Meridian logo outline, shared by the 3D viewer and the tile pictures */
const MERIDIAN_LOGO_D = 'M500 333 496 335 493 338 492 341 492 351 493 352 493 452 497 458 501 460 508 460 514 455 515 452 515 356 516 355 516 345 515 344 515 340 511 335 506 333ZM724 332 717 337 715 342 715 396 716 397 716 407 715 408 715 450 717 456 720 459 730 460 735 456 737 449 737 418 736 417 737 340 733 334 728 332ZM464 334 457 331 445 331 444 332 440 332 434 334 421 342 416 342 408 335 404 335 403 334 402 335 398 335 393 339 392 341 392 396 391 397 391 401 392 402 392 421 391 422 391 450 393 455 396 458 401 460 406 460 410 458 413 452 413 403 414 402 414 398 413 397 413 384 414 383 414 379 417 373 425 363 436 355 439 355 440 354 460 354 463 353 466 350 468 345 467 338ZM283 332 282 333 272 335 258 343 247 354 237 372 236 380 235 381 235 386 234 387 233 406 238 424 247 438 259 450 269 457 271 457 274 459 282 460 283 461 288 461 289 462 311 462 312 461 320 460 330 457 344 449 349 444 351 440 351 435 347 429 343 427 335 427 327 433 309 441 286 440 272 433 263 424 259 416 259 409 263 405 266 404 287 404 288 403 294 403 295 404 298 403 307 403 308 404 352 404 356 402 361 395 360 380 357 370 351 358 346 351 330 338 320 334 312 333 311 332 304 332 303 331ZM260 374 263 369 275 357 280 355 282 353 293 349 304 349 318 354 324 358 337 373 338 379 334 384 329 386 266 386 260 381ZM790 344 778 356 775 363 773 365 773 367 770 373 770 376 768 381 768 386 767 387 767 403 768 404 769 416 780 437 792 449 804 457 822 462 840 462 841 461 848 460 859 455 863 451 870 448 874 449 883 459 892 459 895 457 898 449 898 390 899 389 899 386 898 385 898 341 896 337 891 334 884 334 882 335 876 342 870 343 860 336 852 333 844 332 843 331 837 331 836 330 827 330 826 331 819 331 818 332 810 333 797 339ZM823 351 839 350 846 352 858 358 869 369 875 382 875 392 876 393 875 405 870 420 867 424 857 433 846 438 841 438 840 439 825 439 824 438 820 438 809 433 796 421 790 406 790 403 789 402 789 392 791 387 792 379 795 373 800 366 808 358 817 353ZM7 338 5 344 5 351 6 352 6 452 10 458 12 459 20 459 26 456 29 449 29 383 30 382 30 377 32 371 34 368 46 357 56 353 61 353 62 352 64 353 71 353 80 356 90 365 94 373 94 376 95 377 95 401 96 402 96 446 95 447 96 448 96 453 101 459 110 459 115 455 116 447 117 446 117 380 119 373 123 368 124 365 133 356 141 352 148 351 149 350 158 351 169 356 177 364 180 369 184 379 183 451 185 456 190 460 198 460 204 455 206 450 206 431 205 430 205 390 204 389 203 368 202 367 202 363 200 356 197 351 187 341 175 334 169 332 165 332 164 331 145 331 144 332 139 332 132 334 124 338 113 347 106 347 91 335 80 331 75 331 74 330 58 330 57 331 53 331 47 334 45 334 37 339 34 339 33 340 28 339 19 334 11 334ZM1035 341 1028 336 1021 333 1012 332 1006 330 999 330 998 329 997 330 989 330 988 331 980 332 964 340 956 339 947 334 940 335 936 339 934 345 934 376 935 377 935 436 934 437 934 448 936 454 939 457 945 459 946 458 950 458 954 455 956 450 956 382 960 371 962 368 974 357 985 352 992 351 993 350 1005 351 1018 357 1022 361 1028 370 1031 378 1031 436 1030 437 1030 450 1031 451 1031 454 1035 459 1038 460 1046 460 1051 457 1054 448 1054 439 1053 438 1053 423 1054 422 1054 412 1053 411 1053 375 1049 361 1045 353ZM671 284 661 283 657 285 653 293 653 328 652 329 652 335 648 340 646 341 640 340 634 336 620 332 599 332 598 333 592 333 580 337 570 343 560 353 552 364 549 371 548 379 545 387 544 404 545 405 546 415 548 419 548 422 553 432 559 440 569 450 576 455 597 463 612 463 613 462 624 461 628 459 631 459 644 450 647 450 648 449 654 451 660 457 665 459 669 459 674 455 676 450 676 422 677 421 677 299 676 298 675 289ZM606 352 620 353 633 358 638 362 645 370 651 381 651 385 652 386 652 393 653 394 652 407 648 418 643 425 636 432 625 438 618 440 602 440 595 438 587 434 573 419 568 404 568 386 575 370 583 361 589 357 591 357 596 354 600 354ZM501 283 497 285 492 290 491 300 496 307 499 309 505 310 514 305 517 298 517 295 514 288 510 284ZM725 282 719 285 715 289 713 294 713 299 715 304 721 310 723 311 730 311 735 307 739 300 739 292 737 288 733 284 728 282ZM664 52 656 41 637 23 618 13 612 12 602 8 592 8 591 7 583 7 582 6 567 7 566 8 561 8 560 9 555 9 554 10 546 11 540 13 532 18 525 20 518 19 504 12 492 10 491 9 480 8 479 7 458 7 451 9 444 9 435 12 430 15 428 15 426 17 422 18 412 24 407 28 390 47 382 60 376 77 376 82 375 83 375 138 374 139 374 154 375 155 375 169 380 186 388 200 400 213 412 222 423 228 436 232 442 232 447 228 449 209 450 208 450 199 449 196 445 192 434 188 423 177 418 168 416 162 416 157 415 156 415 151 416 150 416 99 415 98 415 92 416 91 417 83 421 73 429 63 437 56 444 52 458 49 459 48 475 48 478 49 483 54 484 58 473 77 473 80 468 93 467 147 468 148 468 168 472 181 483 200 491 210 501 219 512 226 519 229 531 229 546 221 557 212 565 203 572 192 579 172 578 89 572 73 560 55 560 51 566 46 590 46 600 49 614 57 625 69 632 83 632 157 631 158 631 163 626 174 619 183 612 189 608 191 602 192 599 194 595 200 595 204 594 205 594 226 597 230 599 231 606 231 610 229 614 229 615 228 619 228 625 226 641 217 659 199 667 187 674 168 674 163 675 162 675 117 676 116 675 90 676 89 676 82 672 69ZM521 67 528 67 532 71 540 86 541 94 542 95 542 116 543 117 543 150 542 151 542 159 539 169 532 183 528 186 522 186 517 181 507 163 506 156 505 155 505 105 506 104 506 91 516 71Z';

/* ---------- 1. Site basics ---------- */
document.addEventListener("DOMContentLoaded", () => {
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

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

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
      if (!rules[field.name]) return true; // optional fields (order number)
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

/* ---------- 2. Shopping bag + checkout ---------- */
(function () {
  if (window.__meridianBag) return;
  window.__meridianBag = true;

  /* ===================== SETTINGS: edit these ===================== */
  var DEFAULT_PRICE = 19.99;
  // Fill in a line to turn a payment method on. Leave "" to keep it off.
  // If all are empty, checkout runs in DEMO mode (nothing is charged or sent).
  var PAYMENT = {
    paypalMe: "yourpaypalname",
    stripeLink: "",
    orderEmail: "you@email.com",
    gcash: { number: "0917 123 4567", name: "Your Name" },
    maya: { number: "", name: "" },
    bank: { bank: "BDO", accountName: "Your Name", accountNumber: "0012 3456 7890" }
  };
  /* ================================================================ */

  var KEY = "meridianCart3";
  var MAX_QTY = 99;

  function money(n) { return "$" + (Math.round(n * 100) / 100).toFixed(2); }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function clear(n) { while (n.firstChild) n.removeChild(n.firstChild); }

  var LOGO_FRAME = '<rect x="0.5" y="0.5" width="47" height="30" rx="5" fill="#fff" stroke="#d6cdd3"/>';
  var LOGOS = {
    paypal: '<text x="24" y="20" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="13" font-weight="700" font-style="italic"><tspan fill="#003087">Pay</tspan><tspan fill="#009cde">Pal</tspan></text>',
    visa: '<text x="24" y="21" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="14" font-weight="800" font-style="italic" fill="#1a1f71">VISA</text>',
    mastercard: '<circle cx="19" cy="15.5" r="8" fill="#eb001b"/><circle cx="29" cy="15.5" r="8" fill="#f79e1b"/><path d="M24 9.2a8 8 0 0 1 0 12.6a8 8 0 0 1 0-12.6z" fill="#ff5f00"/>',
    cash: '<rect x="9" y="9" width="30" height="14" rx="2" fill="#3aa76d"/><circle cx="24" cy="16" r="4" fill="none" stroke="#fff" stroke-width="1.6"/><circle cx="13.5" cy="16" r="1.2" fill="#fff"/><circle cx="34.5" cy="16" r="1.2" fill="#fff"/>',
    bag: '<path d="M16 12h16l1.5 12h-19z" fill="#deadc0"/><path d="M19.5 12v-1.5a4.5 4.5 0 0 1 9 0V12" fill="none" stroke="#3a2b35" stroke-width="1.6"/>'
  };
  var METHOD_LOGOS = { card: ["visa", "mastercard"], paypal: ["paypal"], cod: ["cash"], demo: ["bag"] };
  function logo(key) {
    var s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    s.setAttribute("viewBox", "0 0 48 31");
    s.setAttribute("class", "mb-logo");
    s.setAttribute("aria-hidden", "true");
    s.setAttribute("focusable", "false");
    s.innerHTML = LOGO_FRAME + LOGOS[key]; // static strings only
    return s;
  }
  function logoRow(id) {
    var wrap = el("span", "mb-logos");
    (METHOD_LOGOS[id] || []).forEach(function (k) { wrap.appendChild(logo(k)); });
    return wrap;
  }

  var cart = [];
  function load() {
    try {
      var saved = JSON.parse(localStorage.getItem(KEY) || "[]");
      if (Array.isArray(saved)) {
        cart = saved.filter(function (i) { return i && typeof i.name === "string" && Number(i.price) >= 0 && Number(i.qty) > 0; })
          .map(function (i) { return { name: i.name, price: Number(i.price), qty: Math.min(MAX_QTY, Number(i.qty)) }; });
      }
    } catch (e) {}
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {} }
  function totals() {
    var count = 0, subtotal = 0;
    cart.forEach(function (i) { count += i.qty; subtotal += i.qty * i.price; });
    return { count: count, subtotal: subtotal };
  }
  function priceOf(root) {
    var p = root && root.querySelector(".price");
    var n = parseFloat(((p && p.textContent) || "").replace(/[^0-9.]/g, ""));
    return isFinite(n) ? n : NaN;
  }
  function methods() {
    var m = [];
    if (PAYMENT.stripeLink) m.push({ id: "card", label: "Credit or debit card (secure checkout by Stripe)" });
    if (PAYMENT.paypalMe) m.push({ id: "paypal", label: "PayPal" });
    if (PAYMENT.orderEmail) m.push({ id: "cod", label: "Cash on delivery (we confirm your order by email)" });
    if (!m.length) m.push({ id: "demo", label: "Pay on delivery (demo: nothing is charged)" });
    return m;
  }

  function init() {
    load();
    document.querySelectorAll(".price").forEach(function (p) {
      var n = parseFloat(p.textContent.replace(/[^0-9.]/g, ""));
      if (!(n > 0)) p.textContent = money(DEFAULT_PRICE);
    });

    var bagBtn = document.getElementById("bagBtn");
    var bagCount = document.getElementById("bagCount");

    document.querySelectorAll(".padd").forEach(function (b) {
      var nm = b.getAttribute("data-name"), pr = priceOf(b.closest("article"));
      if (nm && isFinite(pr)) cart.forEach(function (i) { if (i.name === nm) i.price = pr; });
    });
    var mainAdd = document.getElementById("addBtn");
    if (mainAdd) {
      var mp = priceOf(mainAdd.closest("article"));
      if (isFinite(mp)) cart.forEach(function (i) { if (i.name.indexOf("Classic Straw, ") === 0) i.price = mp; });
    }
    save();

    var style = document.createElement("style");
    style.textContent =
      ".mb { position: fixed !important; inset: 0 0 0 auto !important; margin: 0 !important; height: 100% !important; max-height: 100% !important; width: min(420px, 100%) !important; max-width: 100% !important; padding: 0; border: 0; background: #fbf7fa; color: #3a2b35; font: inherit; box-shadow: -12px 0 40px rgba(40,25,35,.25); z-index: 2147483647; transform: none !important; opacity: 1 !important; visibility: visible !important; }" +
      ".mb[open] { display: flex !important; flex-direction: column; }" +
      ".mb::backdrop { background: rgba(40,25,35,.55); }" +
      ".mb button { font: inherit; color: inherit; cursor: pointer; }" +
      ".mb-head { display: flex; align-items: center; justify-content: space-between; padding: 18px 20px; border-bottom: 1px solid rgba(58,43,53,.12); }" +
      ".mb-title { margin: 0; font-weight: 700; font-size: 1.2rem; }" +
      ".mb-x { width: 36px; height: 36px; border: 0; border-radius: 50%; background: transparent; font-size: 1.6rem; line-height: 1; }" +
      ".mb-body { flex: 1; overflow-y: auto; padding: 4px 20px; }" +
      ".mb-empty { padding: 40px 0; text-align: center; opacity: .7; }" +
      ".mb-item { padding: 14px 0; border-bottom: 1px solid rgba(58,43,53,.1); }" +
      ".mb-top { display: flex; justify-content: space-between; gap: 12px; font-weight: 600; }" +
      ".mb-unit { margin: 2px 0 8px; font-size: .9rem; opacity: .7; }" +
      ".mb-ctl { display: flex; align-items: center; gap: 10px; }" +
      ".mb-ctl .mb-step { width: 30px; height: 30px; border: 1px solid rgba(58,43,53,.25); border-radius: 50%; background: #fff; }" +
      ".mb-ctl .mb-rm, .mb-link { border: 0; background: none; text-decoration: underline; opacity: .7; padding: 4px; }" +
      ".mb-ctl .mb-rm { margin-left: auto; }" +
      ".mb-foot { padding: 16px 20px 20px; border-top: 1px solid rgba(58,43,53,.12); }" +
      ".mb-foot[hidden] { display: none; }" +
      ".mb-row { display: flex; justify-content: space-between; margin: 4px 0; }" +
      ".mb-row.total { font-weight: 700; font-size: 1.1rem; margin-top: 10px; }" +
      ".mb-go { width: 100%; margin-top: 14px; padding: 12px; border: 0; border-radius: 999px; background: #deadc0; font-weight: 600; }" +
      ".mb-link { display: block; margin: 8px auto 0; }" +
      ".mb-note { margin: 10px 0 0; font-size: .85rem; }" +
      ".mb-form { display: grid; gap: 12px; padding: 12px 0; }" +
      ".mb-field { display: grid; gap: 4px; font-size: .9rem; }" +
      ".mb-field input, .mb-field textarea { font: inherit; padding: 10px 12px; border: 1px solid rgba(58,43,53,.3); border-radius: 10px; background: #fff; color: inherit; }" +
      ".mb-pay { border: 0; padding: 0; margin: 4px 0 0; display: grid; gap: 8px; }" +
      ".mb-pay legend { font-weight: 600; margin-bottom: 6px; padding: 0; }" +
      ".mb-opt { display: flex; gap: 10px; align-items: center; padding: 10px 12px; border: 1px solid rgba(58,43,53,.25); border-radius: 10px; background: #fff; cursor: pointer; }" +
      ".mb-opt > span:not(.mb-logos) { flex: 1; min-width: 0; }" +
      ".mb-logos { display: flex; gap: 4px; margin-left: auto; flex-shrink: 0; }" +
      ".mb-logo { display: block; width: 40px; height: 26px; }" +
      ".mb-sum { margin: 12px 0; padding: 12px; border-radius: 10px; background: rgba(58,43,53,.06); font-size: .9rem; white-space: pre-wrap; }";
    document.head.appendChild(style);

    var drawer = document.createElement("dialog");
    drawer.className = "mb";
    drawer.setAttribute("aria-label", "Your bag");
    var head = el("div", "mb-head");
    var title = el("p", "mb-title", "Your bag");
    head.appendChild(title);
    var x = el("button", "mb-x", "\u00d7");
    x.type = "button"; x.setAttribute("aria-label", "Close bag"); x.setAttribute("data-act", "close");
    head.appendChild(x);
    var body = el("div", "mb-body");
    var foot = el("div", "mb-foot");
    drawer.appendChild(head); drawer.appendChild(body); drawer.appendChild(foot);
    document.body.appendChild(drawer);

    var view = "bag"; // "bag" | "checkout" | "done"
    var info = { name: "", email: "", phone: "", address: "", method: "" };
    var order = null;

    function btn(cls, label, act, i, aria) {
      var b = el("button", cls, label);
      b.type = "button"; b.setAttribute("data-act", act); b.setAttribute("data-i", i == null ? 0 : i);
      if (aria) b.setAttribute("aria-label", aria);
      return b;
    }
    function row(label, value, cls) {
      var r = el("div", "mb-row" + (cls ? " " + cls : ""));
      r.appendChild(el("span", "", label)); r.appendChild(el("span", "", value));
      return r;
    }

    function renderBag() {
      title.textContent = "Your bag";
      var t = totals();
      if (!cart.length) { body.appendChild(el("p", "mb-empty", "Your bag is empty.")); foot.hidden = true; return; }
      cart.forEach(function (item, i) {
        var r = el("div", "mb-item");
        var top = el("div", "mb-top");
        top.appendChild(el("span", "", item.name));
        top.appendChild(el("span", "", money(item.price * item.qty)));
        var ctl = el("div", "mb-ctl");
        ctl.appendChild(btn("mb-step", "\u2212", "dec", i, "Decrease quantity of " + item.name));
        ctl.appendChild(el("output", "", String(item.qty)));
        ctl.appendChild(btn("mb-step", "+", "inc", i, "Increase quantity of " + item.name));
        ctl.appendChild(btn("mb-rm", "Remove", "rm", i));
        r.appendChild(top); r.appendChild(el("p", "mb-unit", money(item.price) + " each")); r.appendChild(ctl);
        body.appendChild(r);
      });
      foot.appendChild(row("Subtotal", money(t.subtotal)));
      foot.appendChild(row("Shipping", "Free"));
      foot.appendChild(row("Total", money(t.subtotal), "total"));
      foot.appendChild(btn("mb-go", "Checkout", "checkout"));
    }

    function field(name, label, type, ac) {
      var w = el("label", "mb-field");
      w.appendChild(el("span", "", label));
      var inp = type === "textarea" ? el("textarea") : el("input");
      if (type === "textarea") inp.rows = 3; else inp.type = type;
      inp.name = name; inp.required = name !== "phone";
      if (ac) inp.autocomplete = ac;
      inp.value = info[name] || "";
      inp.addEventListener("input", function () { info[name] = inp.value; });
      w.appendChild(inp);
      return w;
    }

    function renderCheckout() {
      title.textContent = "Checkout";
      var t = totals();
      var form = el("form", "mb-form");
      form.id = "mbForm";
      form.appendChild(field("name", "Full name", "text", "name"));
      form.appendChild(field("email", "Email", "email", "email"));
      form.appendChild(field("phone", "Phone (optional)", "tel", "tel"));
      form.appendChild(field("address", "Delivery address", "textarea", "street-address"));
      var set = el("fieldset", "mb-pay");
      set.appendChild(el("legend", "", "Payment method"));
      var list = methods();
      if (!info.method || !list.some(function (m) { return m.id === info.method; })) info.method = list[0].id;
      list.forEach(function (m) {
        var lab = el("label", "mb-opt");
        var r = el("input"); r.type = "radio"; r.name = "method"; r.value = m.id; r.checked = info.method === m.id;
        r.addEventListener("change", function () { info.method = m.id; });
        lab.appendChild(r); lab.appendChild(el("span", "", m.label));
        lab.appendChild(logoRow(m.id));
        set.appendChild(lab);
      });
      form.appendChild(set);
      form.addEventListener("submit", function (e) { e.preventDefault(); placeOrder(); });
      body.appendChild(form);

      foot.appendChild(row("Total", money(t.subtotal) + " (free shipping)", "total"));
      var go = el("button", "mb-go", "Place order \u00b7 " + money(t.subtotal));
      go.type = "submit"; go.setAttribute("form", "mbForm");
      foot.appendChild(go);
      foot.appendChild(btn("mb-link", "Back to bag", "back"));
    }

    function renderDone() {
      title.textContent = "Order " + order.ref;
      body.appendChild(el("p", "mb-note", order.msg));
      body.appendChild(el("div", "mb-sum", order.summary));
      foot.appendChild(btn("mb-go", "Done", "finish"));
    }

    function render() {
      var t = totals();
      if (bagCount) bagCount.textContent = t.count;
      if (bagBtn) bagBtn.setAttribute("aria-label", "Open bag, " + t.count + (t.count === 1 ? " item" : " items"));
      if (view === "checkout" && !cart.length) view = "bag";
      clear(body); clear(foot);
      foot.hidden = false;
      if (view === "checkout") renderCheckout();
      else if (view === "done" && order) renderDone();
      else { view = "bag"; renderBag(); }
    }

    function placeOrder() {
      var t = totals();
      var ref = "MER-" + Date.now().toString(36).toUpperCase().slice(-6);
      var lines = cart.map(function (i) { return i.qty + " x " + i.name + " - " + money(i.price * i.qty); }).join("\n");
      var summary = lines + "\nShipping: Free\nTotal: " + money(t.subtotal) +
        "\n\n" + info.name + "\n" + info.email + (info.phone ? "\n" + info.phone : "") + "\n" + info.address;
      var msg = "";
      if (info.method === "paypal") {
        window.open("https://www.paypal.me/" + encodeURIComponent(PAYMENT.paypalMe) + "/" + t.subtotal.toFixed(2) + "USD", "_blank", "noopener");
        msg = "PayPal opened in a new tab for " + money(t.subtotal) + ". Your order is confirmed once the payment goes through.";
      } else if (info.method === "card") {
        var u = PAYMENT.stripeLink + (PAYMENT.stripeLink.indexOf("?") < 0 ? "?" : "&") + "prefilled_email=" + encodeURIComponent(info.email);
        window.open(u, "_blank", "noopener");
        msg = "Secure card checkout opened in a new tab. Choose quantity " + t.count + " there. Your order is confirmed once the payment goes through.";
      } else if (info.method === "cod") {
        window.location.href = "mailto:" + PAYMENT.orderEmail + "?subject=" + encodeURIComponent("Order " + ref) +
          "&body=" + encodeURIComponent("Order " + ref + "\nPayment: cash on delivery\n\n" + summary);
        msg = "Your email app should open with your order. Press send to place it. You pay " + money(t.subtotal) + " on delivery.";
      } else {
        msg = "Demo mode: no payment service is connected, so nothing was charged or sent.";
      }
      order = { ref: ref, msg: msg, summary: summary };
      view = "done";
      render();
    }

    function add(name, price, qty) {
      if (!name || !isFinite(price) || price < 0) return false;
      var found = cart.filter(function (i) { return i.name === name; })[0];
      if (found) found.qty = Math.min(MAX_QTY, found.qty + qty);
      else cart.push({ name: name, price: price, qty: Math.min(MAX_QTY, qty) });
      save(); render();
      return true;
    }

    function openBag() {
      if (drawer.open) return;
      if (view === "checkout" || view === "done") view = "bag";
      render();
      if (drawer.showModal) drawer.showModal(); else drawer.setAttribute("open", "");
    }

    drawer.addEventListener("click", function (e) {
      if (e.target === drawer) { drawer.close(); return; }
      var b = e.target.closest ? e.target.closest("[data-act]") : null;
      if (!b) return;
      var i = Number(b.getAttribute("data-i")), item = cart[i];
      switch (b.getAttribute("data-act")) {
        case "close": drawer.close(); return;
        case "checkout": view = "checkout"; render(); return;
        case "back": view = "bag"; render(); return;
        case "finish": cart = []; save(); order = null; view = "bag"; render(); drawer.close(); return;
        case "inc": if (item) item.qty = Math.min(MAX_QTY, item.qty + 1); break;
        case "dec": if (item) { item.qty -= 1; if (item.qty < 1) cart.splice(i, 1); } break;
        case "rm": if (item) cart.splice(i, 1); break;
      }
      save(); render();
    });

    window.addEventListener("storage", function (e) { if (e.key === KEY && view !== "done") { load(); render(); } });

    // Finds the clicked control; falls back to click position if something invisible sits on top.
    function hit(sel, e) {
      var t = e.target, found = t && t.closest ? t.closest(sel) : null;
      if (found) return found;
      var list = document.querySelectorAll(sel);
      for (var k = 0; k < list.length; k++) {
        var r = list[k].getBoundingClientRect();
        if (r.width > 0 && r.height > 0 && e.clientX >= r.left && e.clientX <= r.right &&
            e.clientY >= r.top && e.clientY <= r.bottom) return list[k];
      }
      return null;
    }

    function handleClick(e) {
      var t = e.target;
      if (t && t.closest && (t.closest(".mb") || t.closest("dialog"))) return;
      var toast = document.getElementById("toast");

      if (hit("#bagBtn", e)) { e.stopImmediatePropagation(); e.preventDefault(); openBag(); return; }

      var card = hit(".padd", e);
      if (card) {
        e.stopImmediatePropagation(); e.preventDefault();
        var tile = card.closest("article");
        var h3 = tile && tile.querySelector("h3");
        var name = card.getAttribute("data-name") || (h3 && h3.textContent.trim());
        if (add(name, priceOf(tile), 1)) {
          if (!card._label) card._label = card.textContent;
          card.textContent = "Added \u2713";
          clearTimeout(card._t);
          card._t = setTimeout(function () { card.textContent = card._label; }, 1400);
          if (toast) toast.textContent = name + " added to your bag.";
          openBag();
        }
        return;
      }

      var out = document.getElementById("qtyVal");
      if (out) {
        var plus = hit("#qtyPlus", e), minus = hit("#qtyMinus", e);
        if (plus || minus) {
          e.stopImmediatePropagation(); e.preventDefault();
          var n = (Number(out.textContent) || 1) + (plus ? 1 : -1);
          out.textContent = Math.min(10, Math.max(1, n));
          return;
        }
      }

      var main = hit("#addBtn", e);
      if (main) {
        e.stopImmediatePropagation(); e.preventDefault();
        var qty = Number(out && out.textContent) || 1;
        var h1 = document.querySelector("main h1");
        var ttl = h1 ? h1.textContent.trim() : "";
        var printTile = Array.prototype.filter.call(document.querySelectorAll(".tile"), function (c) {
          var h = c.querySelector("h3"); return h && h.textContent.trim() === ttl;
        })[0];
        var nm, pr;
        if (printTile && ttl !== "Classic Straw") {
          var pb = printTile.querySelector(".padd");
          var shade = document.querySelector(".v3d-name"); shade = shade && shade.textContent.trim();
          nm = ttl + (shade ? ", " + shade : "") + " (Limited)"; pr = priceOf(printTile);
        } else {
          var cn = document.querySelector(".v3d-name");
          nm = "Classic Straw, " + ((cn && cn.textContent.trim()) || "Oat"); pr = priceOf(main.closest("article"));
        }
        if (add(nm, pr, qty)) {
          if (toast) toast.textContent = qty + " \u00d7 " + nm + " added to your bag.";
          openBag();
        }
      }
    }

    // Window + capture phase: runs before every other click handler on the page
    window.addEventListener("click", function (e) {
      try { handleClick(e); } catch (err) { console.error("bag.js error:", err); }
    }, true);

    render();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();

/* ---------- 3. 3D tumbler viewer (home + product pages) ---------- */
(() => {
  const stage = document.querySelector('.stage, .hero-art');
  if (!stage) return;
  const flat = stage.querySelector('.tumbler, .photo-frame');

  const CREAM = '#DBC8AF'; // oat, the default color
  const LOGO_INK = '#8E3B2A';
  const CDN = 'https://cdn.jsdelivr.net/npm/three@0.170.0';

  // Load three.js only when the stage is close to the screen
  const near = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    near.disconnect();
    start().catch(err => console.warn('3D viewer unavailable', err));
  }, { rootMargin: '300px' });
  near.observe(stage);

  async function start() {
    const [THREE, { OrbitControls }, { RoomEnvironment }] = await Promise.all([
      import(`${CDN}/+esm`),
      import(`${CDN}/examples/jsm/controls/OrbitControls.js/+esm`),
      import(`${CDN}/examples/jsm/environments/RoomEnvironment.js/+esm`)
    ]);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });

    const style = document.createElement('style');
    style.textContent = `
      .v3d{position:relative;height:clamp(360px,65vh,540px)}
      .v3d canvas{display:block;width:100%;height:100%;cursor:grab}
      .v3d canvas:active{cursor:grabbing}
      .v3d-hint{text-align:center;font-size:.9rem;color:var(--muted);margin:.4rem auto .8rem}
      .v3d-bar{display:flex;gap:.6rem;justify-content:center;flex-wrap:wrap}
      .v3d-bar .btn{font-size:.9rem;padding:.6rem 1.2rem}
      .hero-art.has-3d{max-width:440px}
      .has-3d .v3d{height:clamp(460px,82vh,700px)}
      .has-3d .float{animation:none}
      .v3d-colors{display:flex;gap:.7rem;justify-content:center;margin-bottom:.4rem}
      .v3d-sw{width:40px;height:40px;border-radius:50%;border:2px solid transparent;padding:3px;background:none;cursor:pointer}
      .v3d-sw span{display:block;width:100%;height:100%;border-radius:50%;box-shadow:0 0 0 1px rgba(59,42,55,.25)}
      .v3d-sw[aria-pressed="true"]{border-color:var(--ink)}
      .v3d-name{display:block;text-align:center;font-size:.95rem;font-weight:500;margin-bottom:.8rem}`;
    document.head.append(style);

    const root = document.createElement('div');
    root.innerHTML = `<div class="v3d"></div>
      <p class="v3d-hint">Drag to rotate. Pinch or Ctrl + scroll to zoom.</p>
      <div class="v3d-colors" role="group" aria-label="Tumbler color"></div>
      <output class="v3d-name" aria-live="polite">Oat</output>
      <div class="v3d-bar">
        <button type="button" class="btn" data-lid>Remove Lid</button>
        <button type="button" class="btn ghost" data-reset>Reset View</button>
      </div>`;
    stage.prepend(root);
    stage.classList.add('has-3d');
    const box = root.firstElementChild;

    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.NeutralToneMapping;
    renderer.domElement.setAttribute('aria-label', '3D model of the Meridian tumbler');
    box.append(renderer.domElement);

    const scene = new THREE.Scene();
    scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environmentIntensity = 0.7;
    const sun = new THREE.DirectionalLight(0xfff4e8, 1.6);
    sun.position.set(2, 12, 4);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    Object.assign(sun.shadow.camera, { left: -4, right: 4, top: 9, bottom: -4 });
    sun.shadow.bias = -0.0005;
    sun.shadow.normalBias = 0.02;
    scene.add(sun);

    // Fine grain for the matte powder coat
    const grain = document.createElement('canvas');
    grain.width = grain.height = 128;
    const g = grain.getContext('2d');
    for (let x = 0; x < 128; x++) for (let y = 0; y < 128; y++) {
      const v = 100 + Math.random() * 80;
      g.fillStyle = `rgb(${v},${v},${v})`;
      g.fillRect(x, y, 1, 1);
    }
    const bump = new THREE.CanvasTexture(grain);
    bump.wrapS = bump.wrapT = THREE.RepeatWrapping;
    bump.repeat.set(8, 4);

    const matte = color => new THREE.MeshStandardMaterial({ color, roughness: 0.78, bumpMap: bump, bumpScale: 0.6 });
    const upper = matte(CREAM), lower = matte(CREAM), lidMat = matte(CREAM);
    const steel = new THREE.MeshStandardMaterial({ color: '#c9cbcc', metalness: 1, roughness: 0.34, side: THREE.DoubleSide });

    const tumbler = new THREE.Group();
    scene.add(tumbler);
    const add = (geo, mat, parent = tumbler) => {
      const m = new THREE.Mesh(geo, mat);
      m.castShadow = m.receiveShadow = true;
      parent.add(m);
      return m;
    };
    const lathe = (pts, mat) => add(new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(...p)), 96), mat);

    // Hollow body: tapered base, stepped shoulder, rim, inner wall and floor
    lathe([[0,0],[.63,0],[.69,.02],[.72,.09],[.78,2.0],[.80,2.08]], lower);
    lathe([[.80,2.08],[.90,2.27],[.94,2.38],[.955,2.52],[.955,5.15]], upper);
    lathe([[.955,5.15],[.945,5.195],[.915,5.215],[.885,5.195],[.875,5.15]], steel);
    lathe([[.875,5.15],[.875,2.52],[.86,2.40],[.82,2.29],[.72,2.10],[.70,2.0],[.65,.24],[.62,.17],[.56,.15],[0,.15]], steel);

    // Squared-off handle with rounded corners, on the left
    const V = (x, y) => new THREE.Vector3(x, y, 0);
    const path = new THREE.CurvePath();
    path.add(new THREE.LineCurve3(V(-.9,4.85), V(-1.25,4.85)));
    path.add(new THREE.QuadraticBezierCurve3(V(-1.25,4.85), V(-1.63,4.85), V(-1.63,4.47)));
    path.add(new THREE.LineCurve3(V(-1.63,4.47), V(-1.63,3.32)));
    path.add(new THREE.QuadraticBezierCurve3(V(-1.63,3.32), V(-1.63,2.96), V(-1.25,2.93)));
    path.add(new THREE.LineCurve3(V(-1.25,2.93), V(-.9,2.86)));
    const handle = new THREE.TubeGeometry(path, 160, .175, 24);
    handle.scale(1, 1, .85);
    add(handle, upper);

    // Flat lid, dark seal line and straw lift off together
    const lid = new THREE.Group();
    tumbler.add(lid);
    lathe([[0,5.235],[.93,5.235],[.955,5.255],[.955,5.43],[.945,5.455],[.92,5.465],[0,5.465]], lidMat);
    lid.add(tumbler.children[tumbler.children.length - 1]);
    add(new THREE.CylinderGeometry(.915, .915, .03, 96), new THREE.MeshStandardMaterial({ color: '#6b5432', roughness: .7 }), lid).position.y = 5.222;
    const strawMat = new THREE.MeshStandardMaterial({ color: CREAM, roughness: .7, side: THREE.DoubleSide });
    add(new THREE.CylinderGeometry(.107, .107, 6.4, 32, 1, true), strawMat, lid).position.y = 3.53;
    const tip = add(new THREE.TorusGeometry(.092, .015, 12, 32), strawMat, lid);
    tip.rotation.x = Math.PI / 2;
    tip.position.y = 6.73;

    // Meridian logo (vector path) printed on the front of the body
    const label = document.createElement('canvas');
    label.width = 1024; label.height = 454;
    const l = label.getContext('2d');
    const logoTex = new THREE.CanvasTexture(label);
    logoTex.colorSpace = THREE.SRGBColorSpace;
    logoTex.anisotropy = 8;
    const LOGO_PATH = new Path2D(MERIDIAN_LOGO_D);
    let logoInk = LOGO_INK;
    const paintLogo = () => {
      l.setTransform(1, 0, 0, 1, 0, 0);
      l.clearRect(0, 0, label.width, label.height);
      l.setTransform(label.width / 1061, 0, 0, label.height / 470, 0, 0);
      l.fillStyle = logoInk;
      l.fill(LOGO_PATH, 'evenodd');
      logoTex.needsUpdate = true;
    };
    paintLogo();
    const logoMesh = add(new THREE.CylinderGeometry(.962, .962, .456, 64, 1, true, -.54, 1.08),
      new THREE.MeshStandardMaterial({ map: logoTex, transparent: true, roughness: .7, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
    logoMesh.position.y = 3.95;
    logoMesh.castShadow = false;

    // Soft floor shadow
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(12, 12), new THREE.ShadowMaterial({ opacity: .09 }));
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.01;
    floor.receiveShadow = true;
    scene.add(floor);

    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
    const target = new THREE.Vector3(-0.3, 3.35, 0);

    // Plain wheel scrolls the page; Ctrl/Cmd + wheel (or pinch) zooms.
    renderer.domElement.addEventListener('wheel', e => {
      if (!e.ctrlKey && !e.metaKey) e.stopImmediatePropagation();
    }, { capture: true });

    const controls = new OrbitControls(camera, renderer.domElement);
    Object.assign(controls, { enableDamping: true, dampingFactor: 0.08, enablePan: false, minDistance: 4.5, maxDistance: 22 });
    controls.target.copy(target);
    renderer.domElement.style.touchAction = 'pan-y';
    const home = new THREE.Vector3();

    let dirty = true, resetRaf = 0, lidT = 0, lidGoal = 0, last = 0;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

    const resize = () => {
      const w = box.clientWidth, h = box.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      const dist = Math.max(12.4, 6.6 / camera.aspect);
      home.set(target.x, target.y + dist * .08, dist * .997);
      dirty = true;
    };
    resize();
    camera.position.copy(home);
    controls.update();
    new ResizeObserver(resize).observe(box);

    const lidBtn = root.querySelector('[data-lid]');
    lidBtn.onclick = () => {
      lidGoal = lidGoal ? 0 : 1;
      lidBtn.textContent = lidGoal ? 'Replace Lid' : 'Remove Lid';
    };

    // Reset View: runs on its own animation loop so nothing can interrupt it, and puts the lid back
    root.querySelector('[data-reset]').onclick = () => {
      cancelAnimationFrame(resetRaf);
      controls.enableDamping = false; controls.update(); controls.enableDamping = true;
      lidGoal = 0; lidBtn.textContent = 'Remove Lid';
      const from = new THREE.Spherical().setFromVector3(camera.position.clone().sub(target));
      const to = new THREE.Spherical().setFromVector3(home.clone().sub(target));
      const turn = Math.atan2(Math.sin(to.theta - from.theta), Math.cos(to.theta - from.theta));
      const finish = () => {
        camera.position.copy(home); controls.target.copy(target); camera.lookAt(target);
        controls.update(); renderer.render(scene, camera); dirty = true;
      };
      if (calm) return finish();
      const t0 = performance.now();
      const step = (now) => {
        const t = Math.min(1, (now - t0) / 700), k = 1 - Math.pow(1 - t, 3), mix = THREE.MathUtils.lerp;
        camera.position.setFromSphericalCoords(mix(from.radius, to.radius, k), mix(from.phi, to.phi, k), from.theta + turn * k).add(target);
        camera.lookAt(target); renderer.render(scene, camera);
        if (t < 1) resetRaf = requestAnimationFrame(step); else finish();
      };
      resetRaf = requestAnimationFrame(step);
    };
    controls.addEventListener('start', () => cancelAnimationFrame(resetRaf));

    // Color picker. Solid colors by default; the product page swaps in shades of a chosen print.
    const swatchBox = root.querySelector('.v3d-colors');
    const colorName = root.querySelector('.v3d-name');
    const press = active => swatchBox.childNodes.forEach(b => b.setAttribute('aria-pressed', b === active));
    // items: [{ name, bg (swatch background), halo (optional), pick() }]
    const setSwatches = (items, activeIndex = 0) => {
      swatchBox.replaceChildren();
      items.forEach((it, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'v3d-sw';
        b.title = it.name;
        b.setAttribute('aria-label', it.name);
        b.setAttribute('aria-pressed', i === activeIndex);
        b.innerHTML = `<span style="background:${it.bg}"></span>`;
        b.onclick = () => {
          it.pick();
          press(b);
          colorName.textContent = it.name;
          if (it.halo) stage.style.setProperty('--halo', it.halo);
          dirty = true;
        };
        swatchBox.append(b);
      });
      colorName.textContent = items[activeIndex].name;
    };
    const solidItems = [['Oat', CREAM, LOGO_INK], ['Terracotta', '#BC6A48', '#F7ECDD'], ['Olive', '#7B8256', '#F3EBD5'], ['Mocha', '#6E4C3B', '#EBD6B8']]
      .map(([name, color, ink]) => ({
        name, bg: color, halo: color,
        pick: () => {
          window.meridianClearPrint?.(); // remove any print first
          [upper, lower, lidMat, strawMat].forEach(m => m.color.set(color));
          logoInk = ink; paintLogo();
        }
      }));
    const showSolids = () => { setSwatches(solidItems, 0); solidItems[0].pick(); stage.style.setProperty('--halo', CREAM); dirty = true; };
    setSwatches(solidItems, 0);
    // Used by the solid-color tiles on the product page: show that color on the 3D tumbler
    const pickSolid = name => {
      const i = solidItems.findIndex(s => s.name === name);
      if (i < 0) return false;
      setSwatches(solidItems, i);
      solidItems[i].pick();
      stage.style.setProperty('--halo', solidItems[i].halo);
      dirty = true;
      return true;
    };

    // Keep the site's colorway buttons working (script.js writes colors on <html>)
    const syncColors = () => {
      [[upper, '--top'], [lower, '--bottom'], [lidMat, '--lid']].forEach(([m, v]) => {
        const c = document.documentElement.style.getPropertyValue(v).trim();
        if (!c) return;
        m.color.set(c);
        if (m === upper) strawMat.color.set(c);
        press(null);
        colorName.textContent = '';
      });
      dirty = true;
    };
    syncColors();
    document.querySelectorAll('.cw').forEach(b =>
      b.addEventListener('click', () => requestAnimationFrame(syncColors)));

    const frame = now => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (lidT !== lidGoal) {
        lidT = calm ? lidGoal : THREE.MathUtils.clamp(lidT + (lidGoal ? dt : -dt) / 0.9, 0, 1);
        const up = Math.min(1, lidT * 1.6), away = Math.max(0, (lidT - .5) * 2);
        lid.position.set(-away * 2.5, up * up * (3 - 2 * up) * 3, 0);
        lid.visible = lidT < 1;
        dirty = true;
      }
      if (controls.update() || dirty) {
        renderer.render(scene, camera);
        dirty = false;
      }
    };

    // Lets the product page section (4) put printed designs on this tumbler
    window.tumbler3d = { THREE, tumbler, upper, lower, lidMat, strawMat, setSwatches, showSolids, pickSolid, logo: ink => { logoInk = ink; paintLogo(); dirty = true; } };

    flat?.setAttribute('hidden', '');
    new IntersectionObserver(([e]) => {
      dirty = true;
      renderer.setAnimationLoop(e.isIntersecting ? frame : null);
    }).observe(box);
  }
})();

/* ---------- 4. Product page extras: photo zoom + printed designs on the 3D tumbler ---------- */
document.addEventListener("DOMContentLoaded", function () {
  if (!document.querySelector(".stage")) return; // product page only

  const style = document.createElement("style");
  style.textContent = `
    main img { cursor: zoom-in; }
    .zoom-box { border: 0; border-radius: 24px; padding: 20px; background: #e8dfe6; color: #3a2b35; text-align: center; max-width: 92vw; }
    .zoom-box::backdrop { background: rgba(40, 25, 35, 0.75); }
    .zoom-box img { display: block; height: 75vh; max-width: 100%; margin: 0 auto; object-fit: contain; border-radius: 16px; }
    .zoom-box p { margin: 12px 0; }
    .zoom-box button { font: inherit; border: 0; border-radius: 999px; padding: 10px 28px; background: #deadc0; color: #3a2b35; cursor: pointer; }
    .viewer-photo { position: absolute; inset: 0; z-index: 5; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 16px; padding: 24px; box-sizing: border-box; background: #cdcbd2; border-radius: inherit; }
    .viewer-photo[hidden] { display: none; }
    .viewer-photo img { flex: 1; min-height: 0; width: 100%; object-fit: contain; cursor: default; }
    .viewer-photo button { font: inherit; border: 0; border-radius: 999px; padding: 10px 28px; background: #deadc0; color: #3a2b35; cursor: pointer; }
  `;
  document.head.appendChild(style);

  // Names like "Pink Bloom" use the "flower" design, "Argyle" uses "diamond"
  const normalize = (text) => (text || "").toLowerCase().replace("bloom", "flower").replace("argyle", "diamond");

  // Keeps the price next to the 3D tumbler in step with the print that is showing
  const priceEl = document.querySelector(".product-grid .price");
  const basePrice = priceEl ? priceEl.textContent : "";
  const setPrice = (name) => {
    if (!priceEl) return;
    const tile = [...document.querySelectorAll(".tile")].find((c) => c.querySelector("h3")?.textContent.trim() === name);
    priceEl.textContent = tile?.querySelector(".price")?.textContent || basePrice;
  };

  const cutouts = { cloud: "clouds", moon: "moon", leaf: "leaf", flower: "flower", polka: "polka", leopard: "leopard", checker: "checkerboard" };
  const popupSrc = (photo) => {
    const title = normalize(photo.closest("article")?.querySelector("h3")?.textContent);
    const word = Object.keys(cutouts).find((w) => title.includes(w));
    return word ? `image/popup/${cutouts[word]}.png` : photo.currentSrc || photo.src;
  };

  // key: [body color, print color, logo color, lid/handle/straw color]
  const prints = {
    cloud: ["#cfe3f3", "#6687a8", "#3f648a"], moon: ["#ded3f0", "#8b76b8", "#5f4b94"],
    leaf: ["#d3e5cf", "#7d9b78", "#4d6e4b"], flower: ["#f4cdd9", "#c47a94", "#96405f"],
    polka: ["#f8cdb4", "#fff6ea", "#9a4a35"], wave: ["#cfe6e4", "#6f9f9c", "#3f6f6c"],
    leopard: ["#f7efdc", "#e3bd7f", "#1f1712", "#2a2422"], checker: ["#f1e3c8", "#74503a", "#5b3a29"],
    stripe: ["#fde8ea", "#e5acc1", "#96405f"], heart: ["#fde1e1", "#d9627f", "#96405f"],
    daisy: ["#d8e8f5", "#ffffff", "#3f648a"], gingham: ["#fdf6f0", "#c47a94", "#96405f"],
    rainbow: ["#f6ecdf", "#e08aa8", "#7a4a5e"], zigzag: ["#dbe8d6", "#4d6e4b", "#2f4a2d"],
    strawberry: ["#fff1e0", "#d9505f", "#8a2a3a"], diamond: ["#e4daf3", "#8b76b8", "#5f4b94"],
  };

  // Draws one design as a flat label that wraps all the way around the body.
  // clearLogo: keep a plain patch behind the logo (the 3D viewer needs it; the tile pictures do not)
  function drawPrint(key, colors, clearLogo = true) {
    const [base, ink] = colors || prints[key];
    const c = document.createElement("canvas");
    c.width = 2048; c.height = 1760;
    const g = c.getContext("2d");
    g.fillStyle = base; g.fillRect(0, 0, c.width, c.height);
    g.fillStyle = g.strokeStyle = ink;
    const Y = (height) => c.height * (1 - height / 5.15);
    const wrap = (x, draw) => [x - c.width, x, x + c.width].forEach(draw);
    const circle = (x, y, r) => { g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); };
    const row = (height, count, shift, draw) => {
      for (let i = 0; i < count; i++) wrap(((i + shift) * c.width) / count, (x) => draw(x, Y(height), i));
    };
    const cloud = (x, y) => { circle(x - 30, y + 8, 24); circle(x, y - 8, 34); circle(x + 32, y + 8, 24); g.fillRect(x - 32, y + 8, 66, 24); };
    const star = (x, y) => {
      g.beginPath(); g.moveTo(x, y - 34); g.quadraticCurveTo(x, y, x + 34, y); g.quadraticCurveTo(x, y, x, y + 34);
      g.quadraticCurveTo(x, y, x - 34, y); g.quadraticCurveTo(x, y, x, y - 34); g.fill();
    };
    const crescent = (x, y) => { circle(x, y, 32); g.fillStyle = base; circle(x + 16, y - 6, 28); g.fillStyle = ink; };
    const leaf = (x, y) => {
      g.fillRect(x - 3, y - 30, 6, 80);
      for (const [dx, dy] of [[0, -40], [-16, -18], [16, -18], [-18, 8], [18, 8]]) {
        g.beginPath(); g.ellipse(x + dx, y + dy, 11, 19, dx / 30, 0, Math.PI * 2); g.fill();
      }
    };
    const flower = (x, y) => {
      for (let a = 0; a < 6; a++) circle(x + 22 * Math.cos((a * Math.PI) / 3), y + 22 * Math.sin((a * Math.PI) / 3), 17);
      circle(x, y, 22); g.fillStyle = base; circle(x, y, 11); g.fillStyle = ink; circle(x, y, 5);
    };

    if (key === "cloud") {
      row(4.65, 10, 0.5, cloud); row(4.4, 10, 0, (x, y) => circle(x, y, 7));
      row(3.15, 10, 0, cloud); row(2.7, 14, 0.5, star);
    } else if (key === "moon") {
      const mix = (x, y, i) => (i % 2 ? star : crescent)(x, y);
      row(4.65, 12, 0.5, mix); row(3.15, 12, 0, mix); row(2.7, 14, 0.5, (x, y) => circle(x, y, 8));
    } else if (key === "leaf") {
      row(4.6, 12, 0.5, leaf); row(3.15, 12, 0, leaf); row(2.65, 12, 0.5, (x, y) => circle(x, y, 8));
    } else if (key === "flower") {
      row(4.65, 12, 0.5, flower); row(3.15, 12, 0, flower); row(2.7, 12, 0.5, flower);
    } else if (key === "polka") {
      for (let r = 0; r < 19; r++) row(0.15 + r * 0.28, 22, r % 2 ? 0.5 : 0, (x, y) => circle(x, y, 24));
    } else if (key === "wave") {
      g.lineWidth = 22;
      for (let r = 0; r < 14; r++) {
        g.beginPath();
        for (let x = 0; x <= c.width; x += 8) g.lineTo(x, Y(0.25 + r * 0.38) + 24 * Math.sin((x / c.width) * Math.PI * 32));
        g.stroke();
      }
    } else if (key === "checker") {
      const size = c.width / 24;
      for (let x = 0; x < 24; x++) for (let y = 0; y * size < c.height; y++)
        if ((x + y) % 2) g.fillRect(x * size, y * size, size + 1, size + 1);
    } else if (key === "leopard") {
      let seed = 7;
      const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      for (let r = 0; r < 12; r++) row(0.2 + r * 0.43, 13, r % 2 ? 0.5 : 0, (x, y, i) => {
        seed = r * 100 + i + 7;
        const px = x + (random() - 0.5) * 60, py = y + (random() - 0.5) * 60, size = 28 + random() * 18, turn = random() * 6;
        g.fillStyle = ink; circle(px, py, size * 0.8);
        g.strokeStyle = "#1f1712"; g.lineWidth = 17;
        for (const start of [turn, turn + 3.1]) { g.beginPath(); g.arc(px, py, size, start, start + 2.1); g.stroke(); }
        g.fillStyle = "#1f1712"; circle(px + 70, py + 42, 7);
      });
    } else if (key === "stripe") {
      const w = c.width / 24;
      for (let i = 0; i < 24; i += 2) g.fillRect(i * w, 0, w, c.height);
    } else if (key === "heart") {
      const heart = (x, y) => {
        g.beginPath(); g.moveTo(x, y + 30);
        g.bezierCurveTo(x - 50, y - 5, x - 28, y - 40, x, y - 16);
        g.bezierCurveTo(x + 28, y - 40, x + 50, y - 5, x, y + 30); g.fill();
      };
      row(4.65, 12, 0.5, heart); row(3.15, 12, 0, heart); row(2.3, 12, 0.5, heart); row(1.5, 12, 0, heart); row(0.7, 12, 0.5, heart);
    } else if (key === "daisy") {
      const daisy = (x, y) => {
        for (let a = 0; a < 8; a++) {
          g.beginPath(); g.ellipse(x + 24 * Math.cos(a * Math.PI / 4), y + 24 * Math.sin(a * Math.PI / 4), 14, 7, a * Math.PI / 4, 0, Math.PI * 2); g.fill();
        }
        g.fillStyle = "#f0b84a"; circle(x, y, 10); g.fillStyle = ink;
      };
      row(4.65, 11, 0.5, daisy); row(3.15, 11, 0, daisy); row(2.2, 11, 0.5, daisy); row(1.2, 11, 0, daisy); row(0.5, 11, 0.5, daisy);
    } else if (key === "gingham") {
      const n = 16, w = c.width / n;
      g.globalAlpha = 0.45;
      for (let i = 0; i < n; i += 2) g.fillRect(i * w, 0, w, c.height);
      for (let j = 0; j * w < c.height; j += 2) g.fillRect(0, j * w, c.width, w);
      g.globalAlpha = 1;
    } else if (key === "rainbow") {
      const rainbow = (x, y) => {
        g.lineWidth = 11;
        [[44, 1], [30, 0.62], [16, 0.32]].forEach(([r, a]) => { g.globalAlpha = a; g.beginPath(); g.arc(x, y + 20, r, Math.PI, 0); g.stroke(); });
        g.globalAlpha = 1;
      };
      row(4.6, 10, 0.5, rainbow); row(3.15, 10, 0, rainbow); row(2.2, 10, 0.5, rainbow); row(1.3, 10, 0, rainbow); row(0.5, 10, 0.5, rainbow);
    } else if (key === "zigzag") {
      g.lineWidth = 16; g.lineJoin = "round";
      const step = c.width / 48;
      for (let r = 0; r < 12; r++) {
        g.beginPath();
        for (let i = 0; i <= 48; i++) g.lineTo(i * step, Y(0.3 + r * 0.42) + (i % 2 ? -22 : 22));
        g.stroke();
      }
    } else if (key === "strawberry") {
      const berry = (x, y) => {
        g.beginPath(); g.moveTo(x - 30, y - 22); g.quadraticCurveTo(x, y - 34, x + 30, y - 22);
        g.quadraticCurveTo(x + 34, y + 14, x, y + 40); g.quadraticCurveTo(x - 34, y + 14, x - 30, y - 22); g.fill();
        g.fillStyle = base; [[-12, -6], [12, -6], [0, 8], [-10, 22], [10, 22]].forEach(([dx, dy]) => circle(x + dx, y + dy, 3.5));
        g.fillStyle = "#7d9b78"; g.beginPath(); g.ellipse(x, y - 27, 20, 7, 0, 0, Math.PI * 2); g.fill(); g.fillStyle = ink;
      };
      row(4.65, 11, 0.5, berry); row(3.15, 11, 0, berry); row(2.2, 11, 0.5, berry); row(1.3, 11, 0, berry); row(0.5, 11, 0.5, berry);
    } else if (key === "diamond") {
      const s = c.width / 16, r = s * 0.28;
      for (let j = 0; j < 28; j++) for (let i = 0; i < 16; i++) {
        const x = (i + (j % 2 ? 0.5 : 0)) * s, y = j * s * 0.5;
        g.beginPath(); g.moveTo(x, y - r); g.lineTo(x + r, y); g.lineTo(x, y + r); g.lineTo(x - r, y); g.closePath(); g.fill();
      }
    }
    // Keep the space behind the logo clear (3D viewer only)
    if (clearLogo && ["polka", "wave", "checker", "leopard", "stripe", "gingham", "zigzag", "diamond"].includes(key)) {
      g.fillStyle = base;
      wrap(0, (x) => { g.beginPath(); g.roundRect(x - 165, Y(4.27), 330, Y(3.62) - Y(4.27), 40); g.fill(); });
    }
    return c;
  }

  let handle, currentTexture;
  function showPrint(key, colors = prints[key]) {
    const t = window.tumbler3d;
    const [base, , logoColor, trim = base] = colors;
    const texture = new t.THREE.CanvasTexture(drawPrint(key, colors));
    texture.colorSpace = t.THREE.SRGBColorSpace;
    texture.anisotropy = 8;
    t.tumbler.children.forEach((mesh) => {
      if (mesh.material !== t.upper && mesh.material !== t.lower) return;
      if (mesh.geometry.type === "TubeGeometry") { handle = mesh; return; }
      const at = mesh.geometry.attributes.position, uv = mesh.geometry.attributes.uv;
      for (let i = 0; i < at.count; i++) uv.setY(i, at.getY(i) / 5.15);
      uv.needsUpdate = true;
    });
    if (!handle) return;
    if (handle.material === t.upper) handle.material = t.upper.clone();
    [t.upper, t.lower].forEach((m) => { m.color.set("#ffffff"); m.map = texture; m.needsUpdate = true; });
    [handle.material, t.lidMat, t.strawMat].forEach((m) => m.color.set(trim));
    t.logo(logoColor);
    if (currentTexture) currentTexture.dispose();
    currentTexture = texture;
  }

  // Mixes two #rrggbb colors; t = 0 gives a, t = 1 gives b
  const mixHex = (a, b, t) => {
    const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
    const [r1, g1, b1] = p(a), [r2, g2, b2] = p(b);
    return `rgb(${Math.round(r1 + (r2 - r1) * t)},${Math.round(g1 + (g2 - g1) * t)},${Math.round(b1 + (b2 - b1) * t)})`;
  };

  // Wall colors behind each print (same family as the photo tiles: sage, peach, cream, blush)
  const WALLS = { stripe: "#d6e2cc", heart: "#f2e8c8", daisy: "#f4d9cc", gingham: "#d3dfc9", rainbow: "#d3e0de", zigzag: "#f0d3cb", strawberry: "#f1d3d1", diamond: "#f1e7cb" };
  // Body radius by height (same profile as the 3D model) -> [radius, slope]
  const PROFILE = [[0, .63], [.02, .69], [.09, .72], [2.0, .78], [2.08, .80], [2.27, .90], [2.38, .94], [2.52, .955], [5.15, .955]];
  const radiusAt = (h) => {
    for (let i = 1; i < PROFILE.length; i++) {
      if (h <= PROFILE[i][0]) {
        const [h0, r0] = PROFILE[i - 1], [h1, r1] = PROFILE[i];
        return [r0 + (r1 - r0) * ((h - h0) / (h1 - h0)), (r1 - r0) / (h1 - h0)];
      }
    }
    return [.955, 0];
  };

  /* ----- Tile pictures for prints that have no photo -----
     previewOf() renders the real 3D tumbler (same model as the viewer) with soft studio light
     in front of the same arch, wall and floor as the photo tiles. If WebGL or the three.js
     download is not available, it falls back to the flat 2D drawing (previewOf2D). */

  // Backdrop shared by the 3D tile pictures: wall, arch, floor and a soft contact shadow
  const paintBackdrop = (g, W, H, key, cx, k, floorY) => {
    const wall = WALLS[key] || "#ead6d0", dark = "#6b4a56";
    const wg = g.createLinearGradient(0, 0, W, H);
    wg.addColorStop(0, mixHex(wall, "#ffffff", 0.22)); wg.addColorStop(1, mixHex(wall, dark, 0.1));
    g.fillStyle = wg; g.fillRect(0, 0, W, H);
    const archL = 88, archR = 312, archTop = 70, floorTop = 498, ar = (archR - archL) / 2;
    const ag = g.createLinearGradient(0, archTop, 0, floorTop);
    ag.addColorStop(0, "rgba(255,255,255,.55)"); ag.addColorStop(1, "rgba(255,255,255,.3)");
    g.fillStyle = ag;
    g.beginPath(); g.moveTo(archL, floorTop); g.lineTo(archL, archTop + ar);
    g.arc((archL + archR) / 2, archTop + ar, ar, Math.PI, 0); g.lineTo(archR, floorTop); g.closePath(); g.fill();
    const fl = g.createLinearGradient(0, floorTop, 0, H);
    fl.addColorStop(0, mixHex(wall, dark, 0.22)); fl.addColorStop(1, mixHex(wall, dark, 0.36));
    g.fillStyle = fl; g.fillRect(0, floorTop, W, H - floorTop);

    // darker, centred contact shadow under the base (like the photo tiles)
    g.save(); g.translate(cx + 0.06 * k, floorY + 3); g.scale(1, 0.14);
    const sh = g.createRadialGradient(0, 0, 0, 0, 0, 1.3 * k);
    sh.addColorStop(0, "rgba(30,20,28,.7)"); sh.addColorStop(0.5, "rgba(30,20,28,.38)"); sh.addColorStop(1, "rgba(30,20,28,0)");
    g.fillStyle = sh; g.beginPath(); g.arc(0, 0, 1.3 * k, 0, Math.PI * 2); g.fill(); g.restore();
  };

  // One shared off-screen 3D scene, built on first use
  const THREE_CDN = "https://cdn.jsdelivr.net/npm/three@0.170.0";
  const PW = 800, PH = 1200;
  let previewKit;
  const getPreviewKit = () => previewKit || (previewKit = (async () => {
    const [THREE, { RoomEnvironment }] = await Promise.all([
      import(`${THREE_CDN}/+esm`),
      import(`${THREE_CDN}/examples/jsm/environments/RoomEnvironment.js/+esm`),
    ]);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
    renderer.setPixelRatio(1);
    renderer.setSize(PW, PH, false);
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.NeutralToneMapping;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const scene = new THREE.Scene();
    scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environmentIntensity = 0.85;

    // Soft key light from upper left: the handle and shoulder cast real shadows
    const keyLight = new THREE.DirectionalLight(0xfff4e8, 1.35);
    keyLight.position.set(-4, 10, 6);
    keyLight.target.position.set(0, 3, 0);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(2048, 2048);
    Object.assign(keyLight.shadow.camera, { left: -5, right: 5, top: 8, bottom: -3, near: 1, far: 30 });
    keyLight.shadow.radius = 5;
    keyLight.shadow.bias = -0.0004;
    keyLight.shadow.normalBias = 0.03;
    scene.add(keyLight, keyLight.target);
    const fillLight = new THREE.DirectionalLight(0xe9eeff, 0.3);
    fillLight.position.set(6, 3, 5);
    scene.add(fillLight);

    const grain = document.createElement("canvas");
    grain.width = grain.height = 128;
    const gg = grain.getContext("2d");
    for (let x = 0; x < 128; x++) for (let y = 0; y < 128; y++) {
      const v = 100 + Math.random() * 80;
      gg.fillStyle = `rgb(${v},${v},${v})`;
      gg.fillRect(x, y, 1, 1);
    }
    const bump = new THREE.CanvasTexture(grain);
    bump.wrapS = bump.wrapT = THREE.RepeatWrapping;
    bump.repeat.set(8, 4);

    const matte = (color) => new THREE.MeshStandardMaterial({ color, roughness: 0.8, bumpMap: bump, bumpScale: 0.5 });
    const upper = matte("#ffffff"), lower = matte("#ffffff"), lidMat = matte("#ffffff"), handleMat = matte("#ffffff");
    const strawMat = new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.7, side: THREE.DoubleSide });

    const group = new THREE.Group();
    scene.add(group);
    const put = (geo, mat, shadowOut = true) => {
      const m = new THREE.Mesh(geo, mat);
      m.castShadow = shadowOut; m.receiveShadow = true;
      group.add(m);
      return m;
    };
    const lathe = (pts, mat) => put(new THREE.LatheGeometry(pts.map((p) => new THREE.Vector2(...p)), 128), mat);

    // Body: tapered base, then a smooth S-curve shoulder up to the wider upper body
    const lowerMesh = lathe([[0,0],[.63,0],[.69,.02],[.72,.09],[.78,2.0],[.80,2.08]], lower);
    const upperMesh = lathe([[.80,2.08],[.84,2.15],[.89,2.25],[.93,2.36],[.95,2.46],[.955,2.58],[.955,5.2]], upper);
    [lowerMesh, upperMesh].forEach((m) => {
      const at = m.geometry.attributes.position, uv = m.geometry.attributes.uv;
      for (let i = 0; i < at.count; i++) uv.setY(i, at.getY(i) / 5.15);
      uv.needsUpdate = true;
    });

    // Thicker rounded handle
    const V = (x, y) => new THREE.Vector3(x, y, 0);
    const hp = new THREE.CurvePath();
    hp.add(new THREE.LineCurve3(V(-.9,4.85), V(-1.25,4.85)));
    hp.add(new THREE.QuadraticBezierCurve3(V(-1.25,4.85), V(-1.63,4.85), V(-1.63,4.47)));
    hp.add(new THREE.LineCurve3(V(-1.63,4.47), V(-1.63,3.32)));
    hp.add(new THREE.QuadraticBezierCurve3(V(-1.63,3.32), V(-1.63,2.96), V(-1.25,2.93)));
    hp.add(new THREE.LineCurve3(V(-1.25,2.93), V(-.9,2.86)));
    const handleGeo = new THREE.TubeGeometry(hp, 160, .2, 24);
    handleGeo.scale(1, 1, .9);
    put(handleGeo, handleMat);

    // Flat lid that sits over the rim (no silver ring), slightly wider than the body
    lathe([[0,5.19],[.968,5.19],[.978,5.215],[.978,5.42],[.962,5.465],[.93,5.475],[0,5.475]], lidMat);
    const straw = put(new THREE.CylinderGeometry(.107, .107, 6.4, 32, 1, true), strawMat);
    straw.position.y = 3.53;
    const tip = put(new THREE.TorusGeometry(.092, .015, 12, 32), strawMat, false);
    tip.rotation.x = Math.PI / 2; tip.position.y = 6.73;

    // Logo
    const label = document.createElement("canvas");
    label.width = 1024; label.height = 454;
    const lg = label.getContext("2d");
    const logoTex = new THREE.CanvasTexture(label);
    logoTex.colorSpace = THREE.SRGBColorSpace;
    logoTex.anisotropy = 8;
    const LOGO_PATH = new Path2D(MERIDIAN_LOGO_D);
    const paintLogo = (ink) => {
      lg.setTransform(1, 0, 0, 1, 0, 0);
      lg.clearRect(0, 0, label.width, label.height);
      lg.setTransform(label.width / 1061, 0, 0, label.height / 470, 0, 0);
      lg.globalAlpha = 0.95; lg.fillStyle = ink; lg.fill(LOGO_PATH, "evenodd");
      logoTex.needsUpdate = true;
    };
    const logoMesh = put(
      new THREE.CylinderGeometry(.962, .962, .456, 64, 1, true, -.54, 1.08),
      new THREE.MeshStandardMaterial({ map: logoTex, transparent: true, roughness: .8, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }),
      false
    );
    logoMesh.position.y = 3.95;

    // Camera slightly above, so the print rows curve like in the photo
    const camera = new THREE.PerspectiveCamera(32, PW / PH, 0.1, 50);
    const target = new THREE.Vector3(-0.42, 3.2, 0), dist = 14.3;
    camera.position.set(target.x, target.y + dist * 0.12, dist);
    camera.lookAt(target);
    camera.updateMatrixWorld();
    const proj = (x, y, z) => { const v = new THREE.Vector3(x, y, z).project(camera); return [(v.x * .5 + .5) * 400, (1 - (v.y * .5 + .5)) * 600]; };
    const [baseX, baseY] = proj(0, 0, 0);
    const frame = { cx: baseX, floorY: baseY, k: proj(1, 0, 0)[0] - baseX };

    return {
      render(key) {
        const [base, , logoInk, trim = base] = prints[key];
        const tex = new THREE.CanvasTexture(drawPrint(key, undefined, false));
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 8;
        upper.color.set("#ffffff");
        lower.color.set("#ececec"); // lower body a little deeper, like the photo
        [upper, lower].forEach((m) => { m.map = tex; m.needsUpdate = true; });
        [handleMat, lidMat, strawMat].forEach((m) => m.color.set(trim));
        paintLogo(logoInk);
        renderer.render(scene, camera);
        tex.dispose();
        return { canvas: renderer.domElement, ...frame };
      },
    };
  })());

  // Flat 2D fallback (used only if the 3D version cannot run)
  const previewOf2D = (key) => {
    const [base, , logo, trim = base] = prints[key];
    const S = 3, W = 400, H = 600, k = 73, floorY = 544, cx = 231;
    const Y = (h) => floorY - h * k;
    const wall = WALLS[key] || "#ead6d0", dark = "#6b4a56";
    const c = document.createElement("canvas");
    c.width = W * S; c.height = H * S;
    const g = c.getContext("2d");
    g.scale(S, S);
    const hgrad = (x0, x1, col) => {
      const gr = g.createLinearGradient(x0, 0, x1, 0);
      gr.addColorStop(0, mixHex(col, "#ffffff", 0.28)); gr.addColorStop(0.45, col); gr.addColorStop(1, mixHex(col, "#1a1015", 0.38));
      return gr;
    };

    // wall, arch and floor
    const wg = g.createLinearGradient(0, 0, W, H);
    wg.addColorStop(0, mixHex(wall, "#ffffff", 0.22)); wg.addColorStop(1, mixHex(wall, dark, 0.1));
    g.fillStyle = wg; g.fillRect(0, 0, W, H);
    const archL = 77, archR = 324, archTop = 60, floorTop = 498, ar = (archR - archL) / 2;
    const ag = g.createLinearGradient(0, archTop, 0, floorTop);
    ag.addColorStop(0, "rgba(255,255,255,.5)"); ag.addColorStop(1, "rgba(255,255,255,.28)");
    g.fillStyle = ag;
    g.beginPath(); g.moveTo(archL, floorTop); g.lineTo(archL, archTop + ar);
    g.arc((archL + archR) / 2, archTop + ar, ar, Math.PI, 0); g.lineTo(archR, floorTop); g.closePath(); g.fill();
    const fl = g.createLinearGradient(0, floorTop, 0, H);
    fl.addColorStop(0, mixHex(wall, dark, 0.2)); fl.addColorStop(1, mixHex(wall, dark, 0.34));
    g.fillStyle = fl; g.fillRect(0, floorTop, W, H - floorTop);

    // soft contact shadow, pushed right because the light comes from the left
    g.save(); g.translate(cx + 0.2 * k, floorY + 2); g.scale(1, 0.12);
    const sh = g.createRadialGradient(0, 0, 0, 0, 0, 1.25 * k);
    sh.addColorStop(0, "rgba(40,25,35,.5)"); sh.addColorStop(1, "rgba(40,25,35,0)");
    g.fillStyle = sh; g.beginPath(); g.arc(0, 0, 1.25 * k, 0, Math.PI * 2); g.fill(); g.restore();

    // handle (drawn first so the body covers its ends)
    const handlePath = () => {
      g.beginPath(); g.moveTo(cx - 0.9 * k, Y(4.85)); g.lineTo(cx - 1.25 * k, Y(4.85));
      g.quadraticCurveTo(cx - 1.63 * k, Y(4.85), cx - 1.63 * k, Y(4.47)); g.lineTo(cx - 1.63 * k, Y(3.32));
      g.quadraticCurveTo(cx - 1.63 * k, Y(2.96), cx - 1.25 * k, Y(2.93)); g.lineTo(cx - 0.9 * k, Y(2.86));
    };
    g.save(); g.lineCap = g.lineJoin = "round";
    handlePath(); g.lineWidth = 0.35 * k + 3; g.strokeStyle = mixHex(trim, "#1a1015", 0.22); g.stroke();
    handlePath(); g.lineWidth = 0.35 * k; g.strokeStyle = hgrad(cx - 1.8 * k, cx - 0.9 * k, trim); g.stroke();
    g.translate(-0.05 * k, -0.03 * k); handlePath(); g.lineWidth = 0.1 * k; g.strokeStyle = "rgba(255,255,255,.3)"; g.stroke();
    g.restore();

    // body: wrap the print around a cylinder and light it, pixel by pixel.
    // Uses the full-resolution print (no shrinking) and no clear patch behind the logo.
    const aw = 2048, ah = 1760;
    const src = drawPrint(key, undefined, false);
    const art = src.getContext("2d").getImageData(0, 0, aw, ah).data;
    const bw = Math.ceil(0.955 * k * 2) + 2, bh = Math.ceil(5.15 * k), pw = bw * S, ph = bh * S;
    const img = new ImageData(pw, ph), out = img.data;
    const ll = Math.hypot(-0.55, 0.55, 0.7), lx = -0.55 / ll, ly = 0.55 / ll, lz = 0.7 / ll;
    const hl = Math.hypot(lx, ly, lz + 1), hx = lx / hl, hy = ly / hl, hz = (lz + 1) / hl;
    for (let py = 0; py < ph; py++) {
      const h = Math.min(5.15, Math.max(0, 5.15 - (py + 0.5) / S / k));
      const [r, slope] = radiusAt(h), rpx = r * k * S;
      const sy = Math.min(ah - 1, ((1 - h / 5.15) * ah) | 0);
      const ny = (-slope / Math.hypot(1, slope)) * 0.5, rad = 1 / Math.hypot(1, slope);
      for (let px = 0; px < pw; px++) {
        const dx = px + 0.5 - pw / 2;
        const cov = Math.min(1, Math.max(0, rpx - Math.abs(dx) + 0.5));
        if (!cov) continue;
        const sn = Math.max(-1, Math.min(1, dx / rpx)), th = Math.asin(sn), cs = Math.cos(th);
        const si = (sy * aw + Math.min(aw - 1, (((th / (2 * Math.PI) + 1) % 1) * aw) | 0)) * 4;
        const nx = sn * rad, nz = cs * rad;
        const lam = Math.max(0, nx * lx + ny * ly + nz * lz);
        const sp = Math.pow(Math.max(0, nx * hx + ny * hy + nz * hz), 16) * 0.13;
        const shade = (0.64 + 0.5 * lam) * (0.82 + 0.18 * cs) * (0.92 + 0.08 * Math.min(1, h / 0.6));
        const o = (py * pw + px) * 4;
        out[o] = Math.min(255, art[si] * shade + 255 * sp);
        out[o + 1] = Math.min(255, art[si + 1] * shade + 255 * sp);
        out[o + 2] = Math.min(255, art[si + 2] * shade + 255 * sp);
        out[o + 3] = 255 * cov;
      }
    }
    const bodyC = document.createElement("canvas"); bodyC.width = pw; bodyC.height = ph;
    bodyC.getContext("2d").putImageData(img, 0, 0);
    g.drawImage(bodyC, cx - bw / 2, Y(5.15), bw, 5.15 * k);

    // logo
    g.save(); g.translate(cx - 0.52 * k, Y(3.95) - 0.228 * k); g.scale((1.04 * k) / 1061, (0.456 * k) / 470);
    g.globalAlpha = 0.95; g.fillStyle = logo; g.fill(new Path2D(MERIDIAN_LOGO_D), "evenodd"); g.restore();

    // steel rim and seal line
    const rg = g.createLinearGradient(cx - 0.93 * k, 0, cx + 0.93 * k, 0);
    rg.addColorStop(0, "#e4e6e7"); rg.addColorStop(0.5, "#c4c6c8"); rg.addColorStop(1, "#85878a");
    g.fillStyle = rg; g.fillRect(cx - 0.93 * k, Y(5.235), 1.86 * k, 0.09 * k);
    g.fillStyle = "rgba(107,84,50,.9)"; g.fillRect(cx - 0.915 * k, Y(5.235), 1.83 * k, 2);

    // lid: side band plus a flat top face
    g.fillStyle = hgrad(cx - 0.955 * k, cx + 0.955 * k, trim);
    g.beginPath(); g.roundRect(cx - 0.955 * k, Y(5.465), 1.91 * k, 0.23 * k, [0, 0, 6, 6]); g.fill();
    g.fillStyle = hgrad(cx - 0.945 * k, cx + 0.945 * k, mixHex(trim, "#ffffff", 0.12).replace(/rgb\((\d+),(\d+),(\d+)\)/, (m0, r1, g1, b1) => "#" + [r1, g1, b1].map((n) => (+n).toString(16).padStart(2, "0")).join("")));
    g.beginPath(); g.ellipse(cx, Y(5.465), 0.945 * k, 0.1 * k, 0, 0, Math.PI * 2); g.fill();
    g.strokeStyle = "rgba(255,255,255,.28)"; g.lineWidth = 1.5;
    g.beginPath(); g.ellipse(cx, Y(5.465), 0.88 * k, 0.075 * k, 0, 0, Math.PI * 2); g.stroke();

    // straw
    g.fillStyle = hgrad(cx - 0.107 * k, cx + 0.107 * k, trim);
    g.fillRect(cx - 0.107 * k, Y(6.73), 0.214 * k, 1.265 * k);
    g.beginPath(); g.ellipse(cx, Y(5.465), 0.107 * k, 0.03 * k, 0, 0, Math.PI); g.fill();
    g.fillStyle = mixHex(trim, "#1a1015", 0.35); g.beginPath(); g.ellipse(cx, Y(6.73), 0.107 * k, 0.032 * k, 0, 0, Math.PI * 2); g.fill();
    g.strokeStyle = "rgba(255,255,255,.4)"; g.lineWidth = 1; g.stroke();
    return c.toDataURL("image/png");
  };
  // The picture used on the tiles: 3D render on the shared backdrop (async)
  const previewOf = async (key) => {
    try {
      const kit = await getPreviewKit();
      const { canvas: gl, cx, floorY, k } = kit.render(key);
      const S = 2, W = 400, H = 600;
      const c = document.createElement("canvas");
      c.width = W * S; c.height = H * S;
      const g = c.getContext("2d");
      g.scale(S, S);
      paintBackdrop(g, W, H, key, cx, k, floorY);
      g.drawImage(gl, 0, 0, W, H);
      return c.toDataURL("image/png");
    } catch (err) {
      console.warn("3D tile picture unavailable, using flat drawing", err);
      return previewOf2D(key);
    }
  };

  const fillTile = (img) => previewOf(img.dataset.print).then((url) => { img.src = url; });
  if ("IntersectionObserver" in window) {
    const seen = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      seen.unobserve(en.target);
      fillTile(en.target);
    }), { rootMargin: "300px" });
    document.querySelectorAll("img[data-print]").forEach((img) => seen.observe(img));
  } else {
    document.querySelectorAll("img[data-print]").forEach(fillTile);
  }

  // Shows the clicked product where the 3D tumbler is
  const viewer = document.createElement("div");
  viewer.className = "viewer-photo";
  viewer.hidden = true;
  viewer.innerHTML = `<img alt=""><button type="button">Back to 3D view</button>`;
  const viewerImage = viewer.querySelector("img");
  let title, originalTitle;
  const resetTitle = () => { if (title && originalTitle) title.textContent = originalTitle; };

  viewer.querySelector("button").addEventListener("click", () => { viewer.hidden = true; resetTitle(); });

  // Removes the print (used when the person goes back to the solid colors)
  const clearPrint = () => {
    const t = window.tumbler3d;
    if (!t) return;
    [t.upper, t.lower].forEach((m) => { m.map = null; m.needsUpdate = true; });
    if (handle) handle.material = t.upper;
    viewer.hidden = true;
    resetTitle();
    setPrice();
    if (backBtn) backBtn.hidden = true;
  };
  window.meridianClearPrint = clearPrint;
  document.addEventListener("click", (e) => {
    if (e.target instanceof Element && e.target.closest(".cw")) clearPrint();
  }, true);

  // More colors for every print: the same design in other shades
  const PALETTE = [ // [name, background, pattern, logo]
    ["Blush", "#f9dde4", "#c47a94", "#96405f"],
    ["Sky", "#d8e8f5", "#6687a8", "#3f648a"],
    ["Lavender", "#e4daf3", "#8b76b8", "#5f4b94"],
    ["Black", "#26232b", "#f5f2ee", "#ffffff"],
    ["Peach", "#f8d5bf", "#d9825f", "#9a4a35"],
    ["Cocoa", "#f1e3c8", "#74503a", "#5b3a29"],
    ["Butter", "#fbf0c9", "#d6a94a", "#8a6420"],
    ["Midnight", "#d9dde8", "#34425f", "#222d45"],
  ];
  const variantsFor = (key) => [
    { name: "Classic", c: prints[key] },
    ...PALETTE.map(([name, bg, ink, logo]) => ({ name, c: [bg, ink, logo, key === "leopard" ? "#2a2422" : bg] })),
  ];

  let backBtn;
  // Shows a print on the 3D tumbler and swaps the color dots for that print's shades
  const usePrint = (key) => {
    const t = window.tumbler3d;
    const list = variantsFor(key);
    t.setSwatches(list.map((v) => ({
      name: v.name,
      bg: `linear-gradient(135deg, ${v.c[0]} 50%, ${v.c[1]} 50%)`,
      pick: () => showPrint(key, v.c),
    })), 0);
    showPrint(key, list[0].c);
    const bar = document.querySelector(".v3d-bar");
    if (bar && !backBtn) {
      backBtn = document.createElement("button");
      backBtn.type = "button";
      backBtn.className = "btn ghost";
      backBtn.textContent = "Solid colors";
      backBtn.addEventListener("click", () => window.tumbler3d.showSolids());
      bar.append(backBtn);
    }
    if (backBtn) backBtn.hidden = false;
  };

  const showInViewer = (photo) => {
    const canvas = document.querySelector("main canvas");
    if (!canvas) return false;
    const stage = canvas.parentElement;
    if (getComputedStyle(stage).position === "static") stage.style.position = "relative";
    stage.appendChild(viewer);

    title = title || document.querySelector("main h1");
    originalTitle = originalTitle || title?.textContent;
    const name = photo.closest("article")?.querySelector("h3")?.textContent;

    // Solid-color tiles (Oat, Olive, Terracotta, Mocha): switch the 3D tumbler to that color
    if (photo.closest(".tiles.solids") && window.tumbler3d?.pickSolid?.(name)) {
      viewer.hidden = true;
      stage.scrollIntoView({ behavior: "smooth", block: "center" });
      return true;
    }
    if (title && name) title.textContent = name;
    setPrice(name);

    const key = Object.keys(prints).find((w) => normalize(name).includes(w));
    if (key && window.tumbler3d) {
      usePrint(key);
      viewer.hidden = true;
      stage.scrollIntoView({ behavior: "smooth", block: "center" });
      return true;
    }

    viewerImage.onerror = () => { viewerImage.onerror = null; viewerImage.src = photo.src; };
    viewerImage.src = popupSrc(photo);
    viewerImage.alt = photo.alt;
    viewer.hidden = false;
    stage.scrollIntoView({ behavior: "smooth", block: "center" });
    return true;
  };

  // Popup (used when the 3D viewer is not available)
  const box = document.createElement("dialog");
  box.className = "zoom-box";
  box.setAttribute("aria-label", "Enlarged photo");
  box.innerHTML = `<img alt=""><p></p><button type="button">Close</button>`;
  document.body.appendChild(box);
  const bigImage = box.querySelector("img");
  const caption = box.querySelector("p");
  box.querySelector("button").addEventListener("click", () => box.close());
  box.addEventListener("click", (e) => { if (e.target === box) box.close(); });

  const photoAt = (e) => {
    if (!(e.target instanceof Element) || e.target.closest("header, nav, button, a, dialog, .viewer-photo")) return null;
    return [...document.querySelectorAll("main img")].find((img) => {
      const r = img.getBoundingClientRect();
      return !img.closest(".viewer-photo") && r.width > 100 && e.clientX >= r.left && e.clientX <= r.right &&
        e.clientY >= r.top && e.clientY <= r.bottom;
    });
  };

  document.addEventListener("click", (e) => {
    const photo = photoAt(e);
    if (!photo) return;
    e.preventDefault();
    if (showInViewer(photo)) return;
    bigImage.onerror = () => { bigImage.onerror = null; bigImage.src = photo.src; };
    bigImage.src = popupSrc(photo);
    bigImage.alt = caption.textContent = photo.alt;
    box.showModal();
  }, true);
});

/* ---------- 5. Home page photo zoom ---------- */
(function () {
  if (!document.getElementById("tumblerPhoto")) return; // home page only

  const style = document.createElement("style");
  style.textContent = `
    main img { cursor: zoom-in; }
    .zoom-box { border: 0; border-radius: 24px; padding: 20px; background: #e8dfe6; color: #3a2b35; text-align: center; max-width: 92vw; }
    .zoom-box::backdrop { background: rgba(40, 25, 35, 0.75); }
    .zoom-box img { display: block; height: 75vh; max-width: 100%; margin: 0 auto; object-fit: contain; border-radius: 16px; }
    .zoom-box p { margin: 12px 0; }
    .zoom-box button { font: inherit; border: 0; border-radius: 999px; padding: 10px 28px; background: #deadc0; color: inherit; cursor: pointer; }
  `;
  document.head.appendChild(style);

  const box = document.createElement("dialog");
  box.className = "zoom-box";
  box.setAttribute("aria-label", "Enlarged photo");
  box.innerHTML = `<img alt=""><p></p><button type="button">Close</button>`;
  document.body.appendChild(box);
  const bigImage = box.querySelector("img");
  const caption = box.querySelector("p");
  box.querySelector("button").addEventListener("click", () => box.close());
  box.addEventListener("click", (e) => { if (e.target === box) box.close(); });

  const photoAt = (e) => {
    if (!(e.target instanceof Element) || e.target.closest("header, nav, button, a, dialog")) return null;
    return [...document.querySelectorAll("main img")].find((img) => {
      const r = img.getBoundingClientRect();
      return r.width > 100 && e.clientX >= r.left && e.clientX <= r.right &&
        e.clientY >= r.top && e.clientY <= r.bottom;
    });
  };

  document.addEventListener("click", (e) => {
    const photo = photoAt(e);
    if (!photo) return;
    e.preventDefault();
    bigImage.src = photo.currentSrc || photo.src;
    bigImage.alt = caption.textContent = photo.alt;
    box.showModal();
  }, true);
})();

/* ---------- 6. Gallery: filters + lightbox ---------- */
(() => {
  const box = document.getElementById('lightbox');
  const shots = [...document.querySelectorAll('.shot')];
  if (!box || !shots.length) return; // gallery page only
  const tabs = [...document.querySelectorAll('.filter')];
  const count = document.getElementById('count');
  const big = box.querySelector('.lb-img');
  const cap = box.querySelector('.lb-cap');
  let list = [], index = 0;

  const names = { all: 'All photos', lifestyle: 'Lifestyle', prints: 'Limited prints', solid: 'Solid colors' };
  const apply = (name) => {
    if (!names[name]) name = 'all';
    shots.forEach((s) => { s.hidden = name !== 'all' && s.dataset.group !== name; });
    tabs.forEach((t) => t.setAttribute('aria-pressed', String(t.dataset.filter === name)));
    count.textContent = `${names[name]}: ${shots.filter((s) => !s.hidden).length} photos`;
    return name;
  };
  tabs.forEach((t) => t.addEventListener('click', () => {
    const n = apply(t.dataset.filter);
    history.replaceState(null, '', n === 'all' ? location.pathname : '#' + n);
  }));
  apply(location.hash.slice(1) || 'all');

  const show = (n) => {
    index = (n + list.length) % list.length;
    const s = list[index], im = s.querySelector('img');
    big.src = im.currentSrc || im.src;
    big.alt = im.alt;
    cap.textContent = `${s.dataset.title}, ${index + 1} of ${list.length}`;
  };
  shots.forEach((s) => s.addEventListener('click', () => {
    list = shots.filter((x) => !x.hidden);
    show(list.indexOf(s));
    box.showModal();
    document.body.classList.add('no-scroll');
  }));
  box.querySelector('.lb-prev').addEventListener('click', () => show(index - 1));
  box.querySelector('.lb-next').addEventListener('click', () => show(index + 1));
  box.querySelector('.lb-close').addEventListener('click', () => box.close());
  box.addEventListener('click', (e) => { if (e.target === box) box.close(); });
  box.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(index - 1);
    if (e.key === 'ArrowRight') show(index + 1);
  });
  let sx = null;
  box.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', (e) => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1));
    sx = null;
  });
  box.addEventListener('close', () => {
    document.body.classList.remove('no-scroll');
    list[index]?.focus();
  });
})();

/* ---------- 7. Contact page extras ---------- */
(function () {
  var form = document.getElementById('contactForm');
  if (!form) return; // contact page only
  var topic = document.getElementById('topic');
  var message = document.getElementById('message');
  var count = document.getElementById('message-hint');
  var card = document.querySelector('.c-form-card');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.querySelectorAll('.c-topic').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (topic) {
        topic.value = btn.getAttribute('data-topic');
        topic.dispatchEvent(new Event('change', { bubbles: true }));
      }
      var target = document.getElementById('write');
      if (target) target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      var first = document.getElementById('name');
      setTimeout(function () { if (first) first.focus({ preventScroll: true }); }, reduceMotion ? 0 : 450);
      if (card && !reduceMotion) {
        card.classList.remove('is-highlight');
        void card.offsetWidth;
        card.classList.add('is-highlight');
      }
    });
  });

  function updateCount() {
    if (!message || !count) return;
    var n = message.value.length;
    count.textContent = n >= 10 ? n + ' characters' : n + ' characters \u00b7 10 minimum';
    count.classList.toggle('is-ok', n >= 10);
  }
  if (message) { message.addEventListener('input', updateCount); updateCount(); }
  form.addEventListener('reset', function () { setTimeout(updateCount, 0); });
})();