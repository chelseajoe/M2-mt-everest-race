// Everest Race – code shared by the board (index.html) and the phones (phone.html)
"use strict";

const TEAMS = [
  {name:"Red team",    color:"#E5484D", skin:"#F7CFA8", keys:["Digit1","Digit2","Digit3","Digit4"], caps:["1","2","3","4"]},
  {name:"Blue team",   color:"#3F6FE8", skin:"#9A6440", keys:["Digit7","Digit8","Digit9","Digit0"], caps:["7","8","9","0"]},
  {name:"Green team",  color:"#22A06B", skin:"#EDBB91", keys:["KeyZ","KeyX","KeyC","KeyV"],         caps:["Z","X","C","V"]},
  {name:"Orange team", color:"#F08A24", skin:"#C98C5E", keys:["KeyH","KeyJ","KeyK","KeyL"],         caps:["H","J","K","L"]},
];
const BTN_COLORS = ["#E0457B","#E8822E","#3B9E94","#7B5CF0"];
const INK = "#1F2340";

const $ = s => document.querySelector(s);
const el = (tag, attrs={}, ...kids) => {
  const n=document.createElement(tag);
  for (const [k,v] of Object.entries(attrs)) {
    if (k==="class") n.className=v; else if (k==="style") n.style.cssText=v;
    else if (k.startsWith("on")) n.addEventListener(k.slice(2),v);
    else if (v!==false && v!=null) n.setAttribute(k, v===true?"":v);
  }
  kids.flat().forEach(c=>{ if (c==null||c===false) return; n.append(c.nodeType?c:document.createTextNode(String(c))); });
  return n;
};
const SVGNS="http://www.w3.org/2000/svg";
const S=(tag,attrs={},text)=>{ const n=document.createElementNS(SVGNS,tag); for (const [k,v] of Object.entries(attrs)) n.setAttribute(k,v); if (text!=null) n.textContent=text; return n; };
const shuffle = a => { a=a.slice(); for (let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };

// ---------- one clean character style ----------
function person(c, opts={}){
  const g=S("g");
  if (!opts.headOnly){
    g.append(S("path",{d:"M-42 52 Q-42 16 0 13 Q42 16 42 52 Z",fill:c.color,stroke:INK,"stroke-width":4,"stroke-linejoin":"round"}));
    g.append(S("path",{d:"M-11 14 L0 27 L11 14 Z",fill:"#fff",stroke:INK,"stroke-width":3.2,"stroke-linejoin":"round"}));
    g.append(S("rect",{x:-8,y:2,width:16,height:14,fill:c.skin,stroke:INK,"stroke-width":3.2}));
  }
  g.append(S("circle",{cx:-25,cy:-14,r:6.5,fill:c.skin,stroke:INK,"stroke-width":3.2}));
  g.append(S("circle",{cx:25,cy:-14,r:6.5,fill:c.skin,stroke:INK,"stroke-width":3.2}));
  g.append(S("circle",{cx:0,cy:-16,r:25,fill:c.skin,stroke:INK,"stroke-width":4}));
  if (c.beard) g.append(S("path",{d:"M-20 -6 Q-18 14 0 15 Q18 14 20 -6 Q12 2 0 2 Q-12 2 -20 -6 Z",fill:"#2A211C",stroke:INK,"stroke-width":3,"stroke-linejoin":"round"}));
  g.append(S("path",{d:"M-25 -22 Q-25 -50 0 -50 Q25 -50 25 -22 Z",fill:c.hat||c.color,stroke:INK,"stroke-width":4,"stroke-linejoin":"round"}));
  g.append(S("rect",{x:-27,y:-28,width:54,height:11,rx:5.5,fill:"#fff",stroke:INK,"stroke-width":3.2}));
  g.append(S("circle",{cx:0,cy:-53,r:6,fill:"#fff",stroke:INK,"stroke-width":3.2}));
  g.append(S("path",{d:"M-14 -12 Q-10 -15 -6 -12",fill:"none",stroke:INK,"stroke-width":3,"stroke-linecap":"round"}));
  g.append(S("path",{d:"M6 -12 Q10 -15 14 -12",fill:"none",stroke:INK,"stroke-width":3,"stroke-linecap":"round"}));
  g.append(S("ellipse",{cx:-10,cy:-6,rx:2.6,ry:3.2,fill:INK}));
  g.append(S("ellipse",{cx:10,cy:-6,rx:2.6,ry:3.2,fill:INK}));
  g.append(S("circle",{cx:-16,cy:1,r:4.4,fill:"#F29AA3",opacity:.75}));
  g.append(S("circle",{cx:16,cy:1,r:4.4,fill:"#F29AA3",opacity:.75}));
  g.append(S("path",{d: c.beard ? "M-6 5 Q0 9 6 5" : "M-6.5 6 Q0 11.5 6.5 6",fill:"none",stroke: c.beard?"#fff":INK,"stroke-width":3.4,"stroke-linecap":"round"}));
  return g;
}
function personSVG(c, opts={}){ const s=S("svg",{viewBox: opts.headOnly ? "-34 -62 68 68" : "-50 -62 100 114","aria-hidden":"true"}); s.append(person(c,opts)); return s; }

// ---------- Firebase (optional: only needed for phones) ----------
// All data lives under  <EVEREST_ROOT>/games/<4-digit code>  so it never mixes with other projects.
const FB_VER = "10.12.2";
const ROOT = String(window.EVEREST_ROOT || "everestRace").replace(/[^A-Za-z0-9_-]/g,"") || "everestRace";
const gamePath = (code, sub) => `${ROOT}/games/${code}` + (sub ? `/${sub}` : "");
function firebaseConfigured(){
  const c = window.EVEREST_FIREBASE_CONFIG;
  return !!(c && c.apiKey && !/PASTE/i.test(c.apiKey) && c.databaseURL && !/your-project/.test(c.databaseURL));
}
async function initFirebase(){
  if (!firebaseConfigured()) return null;
  try {
    const base = `https://www.gstatic.com/firebasejs/${FB_VER}/`;
    const [appM, authM, dbM] = await Promise.all([import(base+"firebase-app.js"), import(base+"firebase-auth.js"), import(base+"firebase-database.js")]);
    const app = appM.getApps().find(a=>a.name==="everest-race") || appM.initializeApp(window.EVEREST_FIREBASE_CONFIG, "everest-race");
    // sign in if Anonymous sign-in is on; if it is off, carry on anyway
    // (databases with open rules still work without signing in)
    let authErr=null;
    try { await authM.signInAnonymously(authM.getAuth(app)); }
    catch (e) { authErr=e; console.warn("Everest Race: anonymous sign-in failed, trying without it.", e); }
    return { api: dbM, db: dbM.getDatabase(app), authErr };
  } catch (e) {
    console.warn("Everest Race: Firebase could not start.", e);
    return { error: e };
  }
}
