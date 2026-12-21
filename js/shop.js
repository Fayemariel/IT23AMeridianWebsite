document.addEventListener('DOMContentLoaded', () => {
  const count = document.getElementById('bagCount');
  const qtyOut = document.getElementById('qtyVal');
  let qty = 1;
  const setQty = n => { qty = Math.min(10, Math.max(1, n)); qtyOut.textContent = qty; };
  const addToBag = n => {
    const total = (Number(count.textContent) || 0) + n;
    count.textContent = total;
    try { localStorage.setItem('meridianBag', String(total)); } catch (e) {}
  };

  document.getElementById('qtyMinus').addEventListener('click', () => setQty(qty - 1));
  document.getElementById('qtyPlus').addEventListener('click', () => setQty(qty + 1));
  document.getElementById('addBtn').addEventListener('click', () => {
    const color = document.querySelector('.v3d-name')?.textContent || 'Oat';
    addToBag(qty);
    document.getElementById('toast').textContent = `${qty} × Classic Straw, ${color} added to your bag.`;
  });

  document.querySelectorAll('.padd').forEach(btn => btn.addEventListener('click', () => {
    addToBag(1);
    btn.textContent = 'Added ✓';
    setTimeout(() => { btn.textContent = 'Add to bag'; }, 1400);
  }));
});
