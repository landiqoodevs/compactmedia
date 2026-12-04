/* Image viewer: click an image to enlarge. Zoom with +/- buttons, mouse wheel, pinch or tap; drag to pan; arrows / swipe for next and previous. */
(() => {
  const $ = id => document.getElementById(id), dlg = $("lightbox"); if (!dlg) return;
  const img = $("lbi"), stage = $("lbs"); let list = [], idx = 0, sc = 1, tx = 0, ty = 0, moved = false, sx = 0, pd = 0; const ptr = new Map();
  const apply = () => { img.style.transform = `translate(${tx}px,${ty}px) scale(${sc})`; img.style.cursor = sc > 1 ? "grab" : "zoom-in" };
  const reset = () => { sc = 1; tx = ty = 0; apply() };
  const zoom = f => { sc = Math.min(6, Math.max(1, sc * f)); if (sc == 1) tx = ty = 0; apply() };
  const show = i => { idx = (i + list.length) % list.length; img.src = list[idx]; img.alt = `Image ${idx + 1} of ${list.length}`; $("lbc").textContent = list.length > 1 ? `${idx + 1} / ${list.length}` : ""; $("lbp").hidden = $("lbq").hidden = list.length < 2; reset() };
  window.CMLightbox = { open(urls, i = 0) { list = urls.filter(Boolean); if (!list.length) return; show(i); dlg.showModal() } };
  $("lbx").onclick = () => dlg.close(); $("lz1").onclick = () => zoom(1.5); $("lz0").onclick = () => zoom(1 / 1.5); $("lzr").onclick = reset; $("lbp").onclick = () => show(idx - 1); $("lbq").onclick = () => show(idx + 1);
  dlg.addEventListener("keydown", e => { if (e.key == "ArrowLeft") show(idx - 1); else if (e.key == "ArrowRight") show(idx + 1); else if (e.key == "+" || e.key == "=") zoom(1.5); else if (e.key == "-") zoom(1 / 1.5); else if (e.key == "0") reset() });
  stage.addEventListener("wheel", e => { e.preventDefault(); zoom(e.deltaY < 0 ? 1.2 : 1 / 1.2) }, { passive: false });
  stage.addEventListener("pointerdown", e => { stage.setPointerCapture(e.pointerId); ptr.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (ptr.size == 1) { moved = false; sx = e.clientX } if (ptr.size == 2) { const [a, b] = [...ptr.values()]; pd = Math.hypot(a.x - b.x, a.y - b.y) } });
  stage.addEventListener("pointermove", e => {
    const p = ptr.get(e.pointerId); if (!p) return; const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
    if (ptr.size == 2) { const [a, b] = [...ptr.values()], d = Math.hypot(a.x - b.x, a.y - b.y); if (pd) zoom(d / pd); pd = d; moved = true }
    else if (sc > 1) { tx += dx; ty += dy; apply(); if (Math.abs(dx) + Math.abs(dy) > 2) moved = true }
    else if (Math.abs(e.clientX - sx) > 6) moved = true;
  });
  const up = e => {
    if (!ptr.has(e.pointerId)) return; const wasOne = ptr.size == 1; ptr.delete(e.pointerId); pd = 0; if (!wasOne) return;
    const dx = e.clientX - sx;
    if (sc == 1 && Math.abs(dx) > 60 && list.length > 1) return show(dx > 0 ? idx - 1 : idx + 1);
    if (!moved) { if (e.target === stage) dlg.close(); else if (sc > 1) reset(); else { sc = 2.5; apply() } }
  };
  stage.addEventListener("pointerup", up); stage.addEventListener("pointercancel", e => { ptr.delete(e.pointerId) });
})();
