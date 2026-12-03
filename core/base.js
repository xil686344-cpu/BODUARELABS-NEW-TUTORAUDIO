/* ★ BoduareLabs Core/base — storage, i18n, export, ricerca. MIT 2026. Offline, zero dipendenze. */
const BL = window.BL || (window.BL = {});
BL.uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
BL.esc = s => String(s ?? "").replace(/[&<>"']/g, m => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]));
BL.today = (d = new Date()) => d.toISOString().slice(0, 10);
BL.now = () => new Date().toISOString().slice(0, 16).replace("T", " ");
BL.Store = class {
  constructor(ns){ this.ns = "bl-" + ns; this.items = this._load(); }
  _load(){ try { return JSON.parse(localStorage.getItem(this.ns)) || []; } catch(e){ return []; } }
  _save(){ try { localStorage.setItem(this.ns, JSON.stringify(this.items)); } catch(e){} }
  all(){ return this.items; }
  add(o){ o.id = o.id || BL.uid(); this.items.unshift(o); this._save(); return o; }
  put(o){ const i = this.items.findIndex(x => x.id === o.id); if (i >= 0) this.items[i] = o; else this.items.unshift(o); this._save(); }
  del(id){ this.items = this.items.filter(x => x.id !== id); this._save(); }
  get(id){ return this.items.find(x => x.id === id); }
};
BL.download = (name, text, mime = "text/plain;charset=utf-8") => {
  const b = new Blob([text], {type: mime}); const a = document.createElement("a");
  a.href = URL.createObjectURL(b); a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
};
BL.toCSV = rows => rows.map(r => r.map(v => { v = String(v ?? ""); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }).join(",")).join("\n");
BL.parseCSV = t => { const rows = []; let r = [], v = "", q = false;
  for (let i = 0; i < t.length; i++){ const c = t[i];
    if (q){ if (c === '"'){ if (t[i+1] === '"'){ v += '"'; i++; } else q = false; } else v += c; }
    else if (c === '"') q = true; else if (c === ","){ r.push(v); v = ""; }
    else if (c === "\n" || c === "\r"){ if (v !== "" || r.length){ r.push(v); rows.push(r); r = []; v = ""; } if (c === "\r" && t[i+1] === "\n") i++; }
    else v += c; }
  if (v !== "" || r.length){ r.push(v); rows.push(r); } return rows; };
BL.tok = s => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").split(/[^a-z0-9]+/).filter(w => w.length > 1);
BL.search = (docs, q, fields) => { const qs = BL.tok(q); if (!qs.length) return docs;
  return docs.map(d => { const hay = fields.map(f => String(d[f] || "")).join(" "); const low = hay.toLowerCase(); const ht = new Set(BL.tok(hay));
    let s = 0; qs.forEach(x => { if (low.includes(x)) s += 2; if (ht.has(x)) s += 3; }); return {d, s}; })
    .filter(r => r.s > 0).sort((a, b) => b.s - a.s).map(r => r.d); };
BL.I18n = { lang: "it", STR: {},
  detect(){ const n = (navigator.language || "it").slice(0, 2); return this.STR[n] ? n : "it"; },
  t(k){ const L = this.STR[this.lang] || {}; return L[k] ?? (this.STR.it || {})[k] ?? k; } };
BL.initLang = () => { let l = "it"; try{ l = localStorage.getItem("bl-lang") || BL.I18n.detect(); }catch(e){ l = BL.I18n.detect(); } BL.I18n.lang = l; };
