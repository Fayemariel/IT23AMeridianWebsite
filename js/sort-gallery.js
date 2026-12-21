// Shows your tumbler images sorted by category, with filter tabs.
const gallery = {
  Solid: ["mocha", "oat", "olive", "terracotta"],
  Prints: ["checkerboard", "clouds", "flower", "leaf", "moon", "polka", "waves"],
  Lifestyle: ["blush", "lavender", "sky"],
};

(function () {
  const root = document.getElementById("sorted-gallery");
  if (!root) return;

  const style = document.createElement("style");
  style.textContent = `
    #sorted-gallery { max-width: 1100px; margin: 40px auto; padding: 0 16px; }
    .sg-tabs { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; margin-bottom: 24px; }
    .sg-tabs button { font: inherit; padding: 8px 20px; border: 1px solid #8b4a38; border-radius: 999px; background: transparent; color: #8b4a38; cursor: pointer; }
    .sg-tabs button[aria-pressed="true"] { background: #8b4a38; color: #fff; }
    .sg-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); gap: 16px; }
    .sg-grid figure { margin: 0; text-align: center; }
    .sg-grid figure[hidden] { display: none; }
    .sg-grid img { width: 100%; aspect-ratio: 2 / 3; object-fit: cover; border-radius: 12px; }
    .sg-grid figcaption { margin-top: 6px; text-transform: capitalize; }
  `;
  document.head.appendChild(style);

  const tabs = document.createElement("div");
  tabs.className = "sg-tabs";
  const grid = document.createElement("div");
  grid.className = "sg-grid";

  // Build the images, A to Z inside each category
  Object.entries(gallery).forEach(([category, names]) => {
    [...names].sort().forEach((name) => {
      const figure = document.createElement("figure");
      figure.dataset.category = category;
      figure.innerHTML = `
        <img src="../image/${category.toLowerCase()}/${name}.webp" alt="${name} tumbler" loading="lazy">
        <figcaption>${name}</figcaption>`;
      grid.appendChild(figure);
    });
  });

  // Build the filter tabs
  ["All", ...Object.keys(gallery)].forEach((label) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.setAttribute("aria-pressed", label === "All");
    button.addEventListener("click", () => {
      tabs.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b === button));
      grid.querySelectorAll("figure").forEach((f) => {
        f.hidden = label !== "All" && f.dataset.category !== label;
      });
    });
    tabs.appendChild(button);
  });

  root.append(tabs, grid);
})();