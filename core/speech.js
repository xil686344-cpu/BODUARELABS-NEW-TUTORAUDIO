/* ★ BoduareLabs Core/speech — registrazione, STT/TTS, SRT/VTT, riassunto, keyword, capitoli. MIT 2026. */
(function(){
const STOP = ("di,a,il,lo,la,i,gli,le,un,uno,una,che,non,si,come,piu,anche,sono,hai,era,tra,suo,suoi,questa,questo,questi,queste,quello,quella,delle,della,degli,alla,allo,dal,dai,dagli,nel,nello,nella,sul,sullo,sulla,con,per,the,and,for,are,but,not,you,all,any,can,had,her,was,one,our,out,has,have,from,they,with,this,that,los,las,uno,que,por,se,les,des,une,par,dans,der,die,das,und,mit,den,von,fur,nicht").split(",");
const STOPSET = {}; STOP.forEach(w=>STOPSET[w]=1);
BL.Rec = { mr: null, chunks: [], t0: 0, stream: null,
  supported(){ return !!(navigator.mediaDevices && window.MediaRecorder); },
  start(){ const self=this; return navigator.mediaDevices.getUserMedia({audio:true}).then(s => {
    self.stream = s; self.chunks = []; self.mr = new MediaRecorder(s); self.t0 = Date.now();
    self.mr.ondataavailable = e => { if (e.data.size) self.chunks.push(e.data); };
    self.mr.start(); }); },
  stop(){ const self=this; return new Promise(res => { if (!self.mr) return res(null);
    self.mr.onstop = () => { const blob = new Blob(self.chunks, {type: (self.mr && self.mr.mimeType) || "audio/webm"});
      const secs = Math.round((Date.now()-self.t0)/1000);
      try{ (self.stream.getTracks()||[]).forEach(t=>t.stop()); }catch(e){}
      res({blob, url: URL.createObjectURL(blob), secs}); };
    try{ self.mr.stop(); }catch(e){ res(null); } }); } };
BL.STT = { supported(){ return !!(window.SpeechRecognition || window.webkitSpeechRecognition); },
  listen(lang, onR, onEnd){ const C = window.SpeechRecognition || window.webkitSpeechRecognition; if (!C) return null;
    const r = new C(); r.lang = lang || "it-IT"; r.interimResults = true; r.continuous = true;
    r.onresult = e => { let fin = "", inter = "";
      for (let i=0;i<e.results.length;i++){ const x=e.results[i]; if (x.isFinal) fin += x[0].transcript + " "; else inter += x[0].transcript; }
      onR((fin + inter).trim(), !!fin); };
    r.onend = () => { if(onEnd) onEnd(); }; r.onerror = () => { if(onEnd) onEnd(); }; r.start(); return r; } };
BL.speak = (text, lang) => { try { speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text); u.lang = lang || "it-IT"; speechSynthesis.speak(u); } catch(e){} };
BL.stopSpeak = () => { try{ speechSynthesis.cancel(); }catch(e){} };
function ts(s){ s = Math.max(0, Math.round(s)); const h = String(Math.floor(s/3600)), m = String(Math.floor(s%3600/60)), x = String(s%60);
  return h.padStart(2,"0")+":"+m.padStart(2,"0")+":"+x.padStart(2,"0"); }
BL.toSRT = segs => segs.map((g,i)=> (i+1)+"\n"+ts(g.t0)+",000 --> "+ts(g.t1)+",000\n"+g.text).join("\n\n")+"\n";
BL.toVTT = segs => "WEBVTT\n\n"+segs.map(g=> ts(g.t0)+".000 --> "+ts(g.t1)+".000\n"+g.text).join("\n\n")+"\n";
BL.sentences = t => String(t||"").replace(/\s+/g," ").split(/(?<=[.!?])\s+/).map(s=>s.trim()).filter(s=>s.length>3);
BL.keywords = (t, n) => { n=n||10; const f = {};
  BL.tok(t).forEach(w=>{ if (w.length>3 && !STOPSET[w]) f[w]=(f[w]||0)+1; });
  return Object.keys(f).map(k=>[k,f[k]]).sort((a,b)=>b[1]-a[1]).slice(0,n).map(e=>e[0]); };
BL.summarize = (t, n) => { n=n||5; const S = BL.sentences(t); if (S.length<=n) return S;
  const f = {}; BL.tok(t).forEach(w=>{ if(!STOPSET[w]) f[w]=(f[w]||0)+1; });
  const scored = S.map((s,i)=>{ const ws=BL.tok(s); return {s, i, v: ws.reduce((a,w)=>a+(f[w]||0),0)/Math.sqrt(ws.length||1)}; });
  return scored.sort((a,b)=>b.v-a.v).slice(0,n).sort((a,b)=>a.i-b.i).map(x=>x.s); };
BL.chapters = (segs, per) => { per=per||6; const out = [];
  for (let i=0;i<segs.length;i+=per){ const g = segs.slice(i,i+per);
    out.push({t0:g[0].t0, title:(BL.keywords(g.map(x=>x.text).join(" "),3).join(" ")||("parte "+(out.length+1))), text:g.map(x=>x.text).join(" ")}); }
  return out; };
})();
