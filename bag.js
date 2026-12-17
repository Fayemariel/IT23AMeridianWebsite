/* meridian — bag.js
   A self-contained shopping bag + checkout. Add  <script src="bag.js"></script>  just before </body>
   on EVERY page (after script.js). It does not depend on any other file.
   Prices come from the visible ".price" text. Any "$00.00" placeholder becomes DEFAULT_PRICE.
   The bag is saved in this browser and shared by all pages. */
(function () {
  if (window.__meridianBag) return;
  window.__meridianBag = true;

  /* ===================== SETTINGS: edit these ===================== */
  var DEFAULT_PRICE = 19.99;   // your real price

  // Turn on a payment method by filling in its line. Leave "" to keep it off.
  var PAYMENT = {
    paypalMe: "yourpaypalname",
    stripeLink: "",
    orderEmail: "you@email.com",
    gcash: { number: "0917 123 4567", name: "Your Name" },
    maya: { number: "", name: "" },
    bank: { bank: "BDO", accountName: "Your Name", accountNumber: "0012 3456 7890" }
  };
  // If all three are empty, checkout runs in DEMO mode (nothing is charged or sent).
  /* ================================================================ */

  var KEY = "meridianCart3";   // new key: clears old bags that saved outdated prices
  var MAX_QTY = 99;

  function money(n) { return "$" + (Math.round(n * 100) / 100).toFixed(2); }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function clear(n) { while (n.firstChild) n.removeChild(n.firstChild); }

  /* ---------- Payment logos (inline SVG, no image files needed) ---------- */
  var LOGO_FRAME = '<rect x="0.5" y="0.5" width="47" height="30" rx="5" fill="#fff" stroke="#d6cdd3"/>';
  var LOGOS = {
    paypal:
      '<text x="24" y="20" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="13" font-weight="700" font-style="italic">' +
      '<tspan fill="#003087">Pay</tspan><tspan fill="#009cde">Pal</tspan></text>',
    visa:
      '<text x="24" y="21" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="14" font-weight="800" font-style="italic" fill="#1a1f71">VISA</text>',
    mastercard:
      '<circle cx="19" cy="15.5" r="8" fill="#eb001b"/><circle cx="29" cy="15.5" r="8" fill="#f79e1b"/>' +
      '<path d="M24 9.2a8 8 0 0 1 0 12.6a8 8 0 0 1 0-12.6z" fill="#ff5f00"/>',
    cash:
      '<rect x="9" y="9" width="30" height="14" rx="2" fill="#3aa76d"/>' +
      '<circle cx="24" cy="16" r="4" fill="none" stroke="#fff" stroke-width="1.6"/>' +
      '<circle cx="13.5" cy="16" r="1.2" fill="#fff"/><circle cx="34.5" cy="16" r="1.2" fill="#fff"/>',
    bag:
      '<path d="M16 12h16l1.5 12h-19z" fill="#deadc0"/>' +
      '<path d="M19.5 12v-1.5a4.5 4.5 0 0 1 9 0V12" fill="none" stroke="#3a2b35" stroke-width="1.6"/>'
  };
  var METHOD_LOGOS = {
    card: ["visa", "mastercard"],
    paypal: ["paypal"],
    cod: ["cash"],
    demo: ["bag"]
  };
  function logo(key) {
    var s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    s.setAttribute("viewBox", "0 0 48 31");
    s.setAttribute("class", "mb-logo");
    s.setAttribute("aria-hidden", "true");
    s.setAttribute("focusable", "false");
    s.innerHTML = LOGO_FRAME + LOGOS[key];   // static strings only, no user input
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

    // Keep saved prices in step with the prices shown on this page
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

    var view = "bag";                 // "bag" | "checkout" | "done"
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
      // Reopening after closing mid-checkout or after an order screen starts at the bag again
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

    // Finds the control that was clicked. Checks the clicked element first, then falls back to the
    // click position, so it still works if something invisible sits on top of the button.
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

      if (hit("#bagBtn", e)) {
        e.stopImmediatePropagation(); e.preventDefault(); openBag(); return;
      }

      var card = hit(".padd", e);
      if (card) {
        e.stopImmediatePropagation(); e.preventDefault();
        var tile = card.closest("article");
        var h3 = tile && tile.querySelector("h3");
        var name = card.getAttribute("data-name") || (h3 && h3.textContent.trim());
        if (add(name, priceOf(tile), 1)) {
          // Brief "Added" confirmation on the button itself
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
          nm = (pb && pb.getAttribute("data-name")) || ttl; pr = priceOf(printTile);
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