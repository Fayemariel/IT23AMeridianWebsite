// Product page extras: click a photo to see it large, and show printed designs on the 3D tumbler.
document.addEventListener("DOMContentLoaded", function () {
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

  // Names like "Pink Bloom" use the "flower" design
  const normalize = (text) => (text || "").toLowerCase().replace("bloom", "flower");

  // Cutout photo shown in the popup, matched by a word in the product name
  const cutouts = {
    cloud: "clouds", moon: "moon", leaf: "leaf", flower: "flower",
    polka: "polka", leopard: "leopard", checker: "checkerboard",
  };
  const popupSrc = (photo) => {
    const title = normalize(photo.closest("article")?.querySelector("h3")?.textContent);
    const word = Object.keys(cutouts).find((w) => title.includes(w));
    return word ? `../image/popup/${cutouts[word]}.png` : photo.currentSrc || photo.src;
  };

  // ---------- Printed designs on the 3D tumbler ----------
  // key: [body color, print color, logo color, lid/handle/straw color]
  const prints = {
    cloud: ["#cfe3f3", "#6687a8", "#3f648a"], moon: ["#ded3f0", "#8b76b8", "#5f4b94"],
    leaf: ["#d3e5cf", "#7d9b78", "#4d6e4b"], flower: ["#f4cdd9", "#c47a94", "#96405f"],
    polka: ["#f8cdb4", "#fff6ea", "#9a4a35"], wave: ["#cfe6e4", "#6f9f9c", "#3f6f6c"],
    leopard: ["#f7efdc", "#e3bd7f", "#1f1712", "#2a2422"], checker: ["#f1e3c8", "#74503a", "#5b3a29"],
  };

  // Draws one design as a flat label that wraps all the way around the body
  function drawPrint(key) {
    const [base, ink] = prints[key];
    const c = document.createElement("canvas");
    c.width = 2048; c.height = 1760;
    const g = c.getContext("2d");
    g.fillStyle = base; g.fillRect(0, 0, c.width, c.height);
    g.fillStyle = g.strokeStyle = ink;
    const Y = (height) => c.height * (1 - height / 5.15);
    // Draw at x, and again on the other side of the seam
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
    }
    // Keep the space behind the logo clear
    if (["polka", "wave", "checker", "leopard"].includes(key)) {
      g.fillStyle = base;
      wrap(0, (x) => { g.beginPath(); g.roundRect(x - 165, Y(4.27), 330, Y(3.62) - Y(4.27), 40); g.fill(); });
    }
    return c;
  }

  let handle, currentTexture;
  function showPrint(key) {
    const t = window.tumbler3d;
    const [base, , logoColor, trim = base] = prints[key];
    const texture = new t.THREE.CanvasTexture(drawPrint(key));
    texture.colorSpace = t.THREE.SRGBColorSpace;
    texture.anisotropy = 8;
    // Measure the print by height so it isn't stretched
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
    if (currentTexture) currentTexture.dispose(); // free the previous print
    currentTexture = texture;
  }

  // Shows the clicked product where the 3D tumbler is
  const viewer = document.createElement("div");
  viewer.className = "viewer-photo";
  viewer.hidden = true;
  viewer.innerHTML = `<img alt=""><button type="button">Back to 3D view</button>`;
  const viewerImage = viewer.querySelector("img");
  let title, originalTitle;

  const resetTitle = () => { if (title && originalTitle) title.textContent = originalTitle; };

  viewer.querySelector("button").addEventListener("click", () => {
    viewer.hidden = true;
    resetTitle();
  });

  // Choosing a solid color removes the print
  document.addEventListener("click", (e) => {
    const t = window.tumbler3d;
    if (!t || !(e.target instanceof Element) || !e.target.closest(".v3d-sw, .cw")) return;
    [t.upper, t.lower].forEach((m) => { m.map = null; m.needsUpdate = true; });
    if (handle) handle.material = t.upper;
    viewer.hidden = true;
    resetTitle();
  }, true);

  const showInViewer = (photo) => {
    const canvas = document.querySelector("main canvas");
    if (!canvas) return false;
    const stage = canvas.parentElement;
    if (getComputedStyle(stage).position === "static") stage.style.position = "relative";
    stage.appendChild(viewer);

    title = title || document.querySelector("main h1");
    originalTitle = originalTitle || title?.textContent;
    const name = photo.closest("article")?.querySelector("h3")?.textContent;
    if (title && name) title.textContent = name;

    const key = Object.keys(prints).find((w) => normalize(name).includes(w));
    if (key && window.tumbler3d) {
      showPrint(key);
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

  // The popup (for when the 3D viewer is not available)
  const box = document.createElement("dialog");
  box.className = "zoom-box";
  box.setAttribute("aria-label", "Enlarged photo");
  box.innerHTML = `<img alt=""><p></p><button type="button">Close</button>`;
  document.body.appendChild(box);
  const bigImage = box.querySelector("img");
  const caption = box.querySelector("p");

  box.querySelector("button").addEventListener("click", () => box.close());
  box.addEventListener("click", (e) => { if (e.target === box) box.close(); });

  // Finds the photo at the click position, even if it is covered or ignores the mouse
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
  }, true); // runs before other click code can block it
});