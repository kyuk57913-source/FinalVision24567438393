/* Extra fonts: fetched once from Google Fonts, kept on the phone, inlined so screenshots and share cards can use them */
(async () => {
  const URL_ = 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Chakra+Petch:wght@400;500;600;700&family=Jura:wght@400;500;600;700&display=swap';
  const add = css => { const s = document.createElement('style'); s.id = 'extra-fonts'; s.textContent = css; document.head.appendChild(s); };
  const data = async u => { const r = await fetch(u); if (!r.ok) throw new Error('font'); const b = await r.blob(); return new Promise(res => { const f = new FileReader(); f.onload = () => res(f.result); f.readAsDataURL(b); }); };
  try {
    const store = window.caches ? await caches.open('extra-fonts') : null;
    const hit = store && await store.match('fonts-v1.css');
    if (hit) return add(await hit.text());
    const res = await fetch(URL_); if (!res.ok) return;
    let css = ((await res.text()).match(/\/\* latin \*\/\s*@font-face\s*\{[^}]*\}/g) || []).join('\n');
    if (!css) return;
    const done = new Map();
    for (const m of css.matchAll(/url\((https:[^)]+)\)/g)) if (!done.has(m[1])) done.set(m[1], await data(m[1]));
    done.forEach((d, u) => { css = css.split(u).join(d); });
    add(css);
    if (store) await store.put('fonts-v1.css', new Response(css, { headers: { 'Content-Type': 'text/css' } }));
  } catch (e) { console.warn('extra fonts not loaded yet', e); }
})();
