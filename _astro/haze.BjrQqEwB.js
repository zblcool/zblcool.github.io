var at=/^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i;function B(e){return typeof e=="string"&&at.test(e)}function ut(e){if(!B(e))return null;let n=e.slice(1),t=n.length===3?n.replace(/./g,"$&$&"):n,r=Number.parseInt(t,16);return[(r>>16&255)/255,(r>>8&255)/255,(r&255)/255]}function j(e){return e<=.04045?e/12.92:((e+.055)/1.055)**2.4}function G([e,n,t]){let r=Math.cbrt(.4122214708*e+.5363325363*n+.0514459929*t),o=Math.cbrt(.2119034982*e+.6806995451*n+.1073969566*t),l=Math.cbrt(.0883024619*e+.2817188376*n+.6299787005*t);return[.2104542553*r+.793617785*o-.0040720468*l,1.9779984951*r-2.428592205*o+.4505937099*l,.0259040371*r+.7827717662*o-.808675766*l]}function Z(e){let n=ut(e)??[0,0,0];return G([j(n[0]),j(n[1]),j(n[2])])}var se=/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?$/i,ct=/(deg|grad|rad|turn)$/i,ft=/^--[A-Za-z0-9_-]+$/,he=/[ \t\n\r\f]+/,st=/^#(?:[0-9a-f]{4}|[0-9a-f]{8})$/i,ge=/^none$/i,Oe=/[^\t\n\f\r\x20-\x7e]/,pt=8,mt=[[3.2409699419045213,-1.5373831775700935,-.4986107602930033],[-.9692436362808798,1.8759675015077206,.04155505740717561],[.05563007969699361,-.20397695888897657,1.0569715142428786]],dt=[[.48657094864821626,.26566769316909294,.1982172852343625],[.22897456406974884,.6917385218365062,.079286914093745],[0,.045113381858902575,1.0439443689009757]],ht=[[.5766690429101308,.18555823790654627,.18822864623499472],[.29734497525053616,.627363566255466,.07529145849399789],[.027031361386412378,.07068885253582714,.9913375368376389]],gt=[[.6369580483012913,.14461690358620838,.16888097516417205],[.26270021201126703,.677998071518871,.059301716469861945],[0,.028072693049087508,1.0609850577107909]],_t=[[.7977666449006423,.13518129740053308,.0313477341283922],[.2880748288194013,.711835234241873,8993693872564e-17],[0,0,.8251046025104602]],xt=[[.955473421488075,-.02309845494876471,.06325924320057072],[-.0283697093338637,1.0099953980813041,.021041441191917323],[.012314014864481998,-.020507649298898964,1.330365926242124]],Fe=[.9642956764295677,1,.8251046025104602],Y=903.2962962962963,ae=.008856451679035631;function E(e,n){if(ge.test(e))return 0;if(e.endsWith("%")){let r=e.slice(0,-1);if(!se.test(r))return null;let o=Number(r)/100*n;return Number.isFinite(o)?o:null}if(!se.test(e))return null;let t=Number(e);return Number.isFinite(t)?t:null}function De(e){if(ge.test(e))return 0;let n=ct.exec(e),t=n?e.slice(0,-n[0].length):e;if(!se.test(t))return null;let r=Number(t);if(!Number.isFinite(r))return null;let o=n?n[0].toLowerCase():"deg",l=r;return o==="deg"?l=r*Math.PI/180:o==="grad"?l=r*Math.PI/200:o==="turn"&&(l=r*2*Math.PI),Number.isFinite(l)?l:null}function He(e){if(Oe.test(e))return null;let n=e.indexOf("(");return n<0||!e.endsWith(")")?null:{name:e.slice(0,n).toLowerCase(),inner:e.slice(n+1,-1)}}function vt(e){return!he.test(e)&&E(e,1)!==null}function D(e){let n=e.split("/");if(n.length>2)return null;let t=n[0].trim().split(he);return n.length===2&&!vt(n[1].trim())?null:t}function $(e,n,t){return Math.min(t,Math.max(n,e))}function ke(e,n){let t=Math.max(0,e);return[t*Math.cos(n),t*Math.sin(n)]}function Ue(e){let n=D(e);if(!n||n.length!==3)return null;let t=E(n[0],1),r=E(n[1],.4),o=De(n[2]);if(t===null||r===null||o===null)return null;let[l,i]=ke(r,o);return[$(t,0,1),l,i]}function J(e){let n=He(e);return n&&n.name==="oklch"?Ue(n.inner):null}function Q(e){if(Oe.test(e)||e.slice(0,4).toLowerCase()!=="var("||!e.endsWith(")"))return null;let n=e.slice(4,-1),t=n.indexOf(","),r=(t<0?n:n.slice(0,t)).trim();return ft.test(r)?{name:r,fallback:t<0?null:n.slice(t+1).trim()}:null}function Be(e,n){if(B(e)||J(e))return!0;let t=Q(e);return!t||n>=pt?!1:t.fallback===null||Be(t.fallback,n+1)}function ne(e){return typeof e=="string"&&Be(e,0)}function z(e,n){return e.map(t=>t.reduce((r,o,l)=>r+o*n[l],0))}function Et(e,n){return e<0?-n(-e):n(e)}function Pe(e){return e<=.04045?e/12.92:((e+.055)/1.055)**2.4}function bt(e){return e**2.19921875}function St(e){return e<=.03125?e/16:e**1.8}function Tt(e){return e<.08124285829863151?e/4.5:((e+.09929682680944008)/1.09929682680944)**2.2222222222222223}function U(e){return G(z(mt,e))}function pe(e){return U(z(xt,e))}function Ge(e,n,t){let r=(e+16)/116,o=n/500+r,l=r-t/200,i=o**3,u=l**3,p=i>ae?i:(116*o-16)/Y,v=e>Y*ae?r**3:e/Y,f=u>ae?u:(116*l-16)/Y;return pe([p*Fe[0],v,f*Fe[2]])}function At(e){let n=D(e);if(!n||n.length!==3)return null;let t=E(n[0],100),r=E(n[1],125),o=E(n[2],125);return t===null||r===null||o===null?null:Ge($(t,0,100),r,o)}function yt(e){let n=D(e);if(!n||n.length!==3)return null;let t=E(n[0],100),r=E(n[1],150),o=De(n[2]);if(t===null||r===null||o===null)return null;let[l,i]=ke(r,o);return Ge($(t,0,100),l,i)}function wt(e){let n=D(e);if(!n||n.length!==3)return null;let t=E(n[0],1),r=E(n[1],.4),o=E(n[2],.4);return t===null||r===null||o===null?null:[$(t,0,1),r,o]}function Ft(e){let n=D(e);if(!n||n.length!==4)return null;let t=n[0].toLowerCase(),r=[1,2,3].map(i=>E(n[i],1));if(r.some(i=>i===null))return null;let o=r,l=i=>o.map(u=>Et(u,i));return t==="srgb"?G(l(Pe)):t==="srgb-linear"?G(o):t==="display-p3"?U(z(dt,l(Pe))):t==="a98-rgb"?U(z(ht,l(bt))):t==="rec2020"?U(z(gt,l(Tt))):t==="prophoto-rgb"?pe(z(_t,l(St))):t==="xyz"||t==="xyz-d65"?U(o):t==="xyz-d50"?pe(o):null}function We(e){let n=E(e,255);return n===null?null:$(n,0,255)}function Xe(e){let[n,t,r]=e.map(o=>j(o/255));return G([n,t,r])}function Pt(e){let n=e.split(",").map(l=>l.trim());if(n.length!==3&&n.length!==4||n.some(l=>l===""||he.test(l)||ge.test(l)))return null;let t=n.slice(0,3),r=t.filter(l=>l.endsWith("%")).length;if(r!==0&&r!==3||n.length===4&&E(n[3],1)===null)return null;let o=t.map(We);return o.some(l=>l===null)?null:Xe(o)}function Mt(e){if(e.includes(","))return Pt(e);let n=D(e);if(!n||n.length!==3)return null;let t=n.map(We);return t.some(r=>r===null)?null:Xe(t)}function Rt(e){return st.test(e)?Z(e.slice(0,e.length===5?4:7)):B(e)?Z(e):null}function Me(e){if(e.startsWith("#"))return Rt(e);let n=He(e);if(!n)return null;let{name:t,inner:r}=n;return t==="rgb"||t==="rgba"?Mt(r):t==="oklch"?Ue(r):t==="oklab"?wt(r):t==="lab"?At(r):t==="lch"?yt(r):t==="color"?Ft(r):null}function ue(e,n){return String(Number(e.toFixed(n)))}function Ct(e){let[n,t,r]=e,o=Number(Math.hypot(t,r).toFixed(4)),l=Math.atan2(r,t)*180/Math.PI;l<0&&(l+=360);let i=Number(l.toFixed(2)),u=o===0||i>=360?0:i;return`oklch(${ue(n,4)} ${ue(o,4)} ${ue(u,2)})`}var _e=["pill","band","blob","ring","mesh"],xe=["none","drift","breathe","flow"],ve=["none","dither","ascii","halftone","pixelate","glass"],Nt=["pull","push"],It=2,W=10,P=16,g={center:[0,1],size:[0,1.5],roundness:[0,1],softness:[0,1],rotation:[0,360],rampDirection:[0,1],angle:[0,360],warp:[0,1],warpScale:[.5,4],grain:[0,1],speed:[0,2],loop:[0,30],hover:[0,1],effectSize:[2,64],effectAmount:[0,1]},re={version:1,seed:1,shape:"pill",center:[.5,.42],size:[.86,.6],roundness:.7,softness:.5,rotation:0,rampDirection:.9,angle:90,warp:.06,warpScale:1,palette:["#6a3df5","#35aef2","#c9a0e8","#f59a22","#3a5cf5","#5a28e8"],background:"#000000",mesh:[],grain:.3,motion:"drift",speed:1,loop:0,hover:0,hoverMode:"pull",effect:"none",effectSize:8,effectAmount:.5};function X(e,[n,t]){return Math.min(t,Math.max(n,e))}function O(e){return typeof e=="number"&&Number.isFinite(e)}function b(e,n,t){return O(e)?X(e,t):n}function Re(e,n,t){if(!Array.isArray(e)||e.length!==2)return[n[0],n[1]];let[r,o]=e;return!O(r)||!O(o)?[n[0],n[1]]:[X(r,t),X(o,t)]}function K(e,n,t){return n.includes(e)?e:t}function Ce(e){let n=re.palette;return n[Math.min(e,n.length-1)]}function Lt(e){if(!Array.isArray(e))return[...re.palette];let n=e.slice(0,W).map((t,r)=>ne(t)?t:Ce(r));for(;n.length<It;)n.push(Ce(n.length));return n}function zt(e){if(!Array.isArray(e))return[];let n=[];for(let t of e){if(n.length===P)break;if(!Array.isArray(t)||t.length!==3)continue;let[r,o,l]=t;!O(r)||!O(o)||!ne(l)||n.push([X(r,g.center),X(o,g.center),l])}return n}function Ot(e){let n=typeof e=="object"&&e!==null?e:{},t=re;return{version:1,seed:O(n.seed)?Math.floor(n.seed)>>>0:t.seed,shape:K(n.shape,_e,t.shape),center:Re(n.center,t.center,g.center),size:Re(n.size,t.size,g.size),roundness:b(n.roundness,t.roundness,g.roundness),softness:b(n.softness,t.softness,g.softness),rotation:b(n.rotation,t.rotation,g.rotation),rampDirection:b(n.rampDirection,t.rampDirection,g.rampDirection),angle:b(n.angle,t.angle,g.angle),warp:b(n.warp,t.warp,g.warp),warpScale:b(n.warpScale,t.warpScale,g.warpScale),palette:Lt(n.palette),background:ne(n.background)?n.background:t.background,mesh:zt(n.mesh),grain:b(n.grain,t.grain,g.grain),motion:K(n.motion,xe,t.motion),speed:b(n.speed,t.speed,g.speed),loop:b(n.loop,t.loop,g.loop),hover:b(n.hover,t.hover,g.hover),hoverMode:K(n.hoverMode,Nt,t.hoverMode),effect:K(n.effect,ve,t.effect),effectSize:b(n.effectSize,t.effectSize,g.effectSize),effectAmount:b(n.effectAmount,t.effectAmount,g.effectAmount)}}function Dt(e){let n=e>>>0;return()=>{n=n+1831565813>>>0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var $e={dusk:{colors:["#6a3df5","#35aef2","#c9a0e8","#f59a22","#3a5cf5","#5a28e8"],backgrounds:["#05030f","#0a0828"]},pearl:{colors:["#b3c4f2","#c2c4ee","#d2c0e6","#eda424","#ee9cc4","#2f4de0"],backgrounds:["#02030c","#0b1030"]},ember:{colors:["#1d2c44","#5b6f8a","#a9a39c","#f58220","#ea4f08"],backgrounds:["#0a0402","#120a08"]},horizon:{colors:["#050e7a","#1232e0","#2a52f0","#8f9cf4","#f07a2a","#e59cf4"],backgrounds:["#01020a","#04061c"]},ultraviolet:{colors:["#ff9a2a","#ff4fc4","#f23fe2","#7a2be0","#2a0f6a"],backgrounds:["#07020f","#12052a"]},candy:{colors:["#4fc4f0","#a8e0f0","#f0d9a0","#f2a13a","#f0603c","#e83fd0"],backgrounds:["#3b2fd9","#b02fd0"]}};Object.values($e);function L(e,n){return{...re,palette:[...$e[e].colors],...n}}L("dusk",{seed:1,center:[.5,.42],size:[.86,.6],roundness:.7,softness:.5,rampDirection:.9}),L("pearl",{seed:22,shape:"pill",center:[.2,.9],size:[1.5,1.3],roundness:1,softness:.4,rampDirection:.15,angle:315,warp:.6,warpScale:1.1}),L("ember",{seed:3,shape:"pill",center:[.5,.3],size:[.9,1],roundness:.45,softness:.22,rampDirection:.55,angle:90,warp:.03}),L("horizon",{seed:4,shape:"band",center:[.5,.64],size:[1,.86],softness:.62,rampDirection:1,angle:90,warp:.02}),L("ultraviolet",{seed:11,shape:"blob",center:[.6,.5],size:[1.5,1.05],roundness:.62,softness:.4,rampDirection:.15,angle:90,warp:.85,warpScale:1.2}),L("candy",{seed:6,shape:"pill",center:[.5,.47],size:[.62,.56],roundness:.6,softness:.5,rampDirection:.92,angle:90,warp:.04,background:"#3b2fd9"});var Ht=/\s+/,qe=8,Ne=64,Ye="(prefers-color-scheme: dark)",ce="light-dark(";function oe(e){try{return e?.ownerDocument?.defaultView??null}catch{return null}}function kt(e,n){try{let t=oe(e);return!t||!e?"":String(t.getComputedStyle(e).getPropertyValue(n)??"").trim()}catch{return""}}function Ke(e,n){try{let t=oe(e);if(!t||!e)return"";let r=t.getComputedStyle(e)[n];return typeof r=="string"?r.trim():""}catch{return""}}function Ut(e){return e.ownerDocument.querySelector('meta[name="color-scheme"]')?.content??""}function Bt(e){try{let n=oe(e);if(!n||!e)return!1;let t=Ke(e,"colorScheme").toLowerCase();(t===""||t==="normal")&&(t=Ut(e).toLowerCase());let r=t.split(Ht),o=r.includes("dark"),l=r.includes("light");return o&&!l?!0:o&&l?n.matchMedia(Ye).matches===!0:!1}catch{return!1}}function Gt(e){if(e.context!==void 0)return e.context;let n=null;try{let t=e.element;if(t){let r=t.ownerDocument.createElement("canvas");r.width=1,r.height=1,n=r.getContext("2d")}}catch{n=null}return e.context=n,n}function Wt(e,n){try{let t=Gt(n);if(!t)return null;t.fillStyle="#010203",t.fillStyle=e;let r=String(t.fillStyle);t.fillStyle="#040506",t.fillStyle=e;let o=String(t.fillStyle);return r===o?r:null}catch{return null}}function Xt(e){let n=0;for(let t=0;t<e.length;t++){let r=e[t];if(r==="(")n++;else if(r===")")n--;else if(r===","&&n===0)return[e.slice(0,t).trim(),e.slice(t+1).trim()]}return null}function Ve(e,n,t,r){if(t>qe)return null;let o=e;if(o.toLowerCase()==="currentcolor"){if(o=Ke(n,"color"),o==="")return null}else if(o.slice(0,ce.length).toLowerCase()===ce&&o.endsWith(")")){let u=Xt(o.slice(ce.length,-1));return u?Ve(Bt(n)?u[1]:u[0],n,t+1,r):null}let l=Me(o);if(l)return l;let i=Wt(o,r);return i===null?null:Me(i)}function me(e,n,t,r){let o=Q(e);if(!o||t>qe)return null;let l=n?kt(n,o.name):"";if(l!==""){let u=Ve(l,n,t,r);if(u){let p=B(l)?u:[Math.min(1,Math.max(0,u[0])),u[1],u[2]];return{text:B(l)||J(l)?l:Ct(p),lab:p}}}let i=o.fallback;return i===null||i===""?null:Q(i)?me(i,n,t+1,r):{text:i,lab:J(i)??Z(i)}}function $t(e,n){return e[0]===n[0]&&e[1]===n[1]&&e[2]===n[2]}function qt(e,n){let t=new Map,r=new Set,o={element:e,context:void 0},l=null,i=null,u=!1;function p(){try{return e===null||e.isConnected}catch{return!1}}function v(){try{if(r.size===0)return;if(!e||!e.isConnected){for(let d of r)t.delete(d);r.clear(),S();return}let s=!1;for(let d of r){let _=me(d,e,0,o)?.lab??[0,0,0],y=t.get(d);(!y||!$t(y,_))&&(t.set(d,_),s=!0)}s&&n()}catch{return}}function f(){if(u)return;let s=oe(e);if(!(!s||!e)){if(l===null)try{l=new s.MutationObserver(v),l.observe(e.ownerDocument.documentElement,{attributes:!0,attributeFilter:["class","style","data-theme"]})}catch{l=null}if(i===null)try{i=s.matchMedia(Ye),i.addEventListener("change",v)}catch{i=null}}}function S(){try{l?.disconnect()}catch{l=null}try{i?.removeEventListener("change",v)}catch{i=null}l=null,i=null}function m(s){let d=t.get(s);if(d)return d;let _=ne(s)&&Q(s)!==null,y=_?me(s,e,0,o)?.lab??[0,0,0]:(typeof s=="string"?J(s):null)??Z(s);if(!_||p()){if(t.size>=Ne){for(let R of[...t.keys()])r.has(R)||t.delete(R);t.size>=Ne&&(t.clear(),r.clear(),S())}t.set(s,y),_&&e!==null&&(r.add(s),f())}return y}function T(){u=!0,S(),t.clear(),r.clear(),o.context=void 0,o.element=null}return{get:m,dispose:T}}function Yt(e,n,t,r){if(!(n>=g.effectSize[0]&&n<=g.effectSize[1]))return null;let o=n*Math.min(t,r)/1080,l=e==="ascii"?Math.max(7,o)*.999:e==="dither"||e==="pixelate"?Math.ceil(o-.501):0;return l>=2?{width:Math.floor(t/l)+2,height:Math.floor(r/l)+2}:null}var Kt={x:.5,y:.5,force:0},je=`#version 300 es
void main() {
  vec2 corner = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(corner * 2.0 - 1.0, 0.0, 1.0);
}
`,Vt=[[".....",".....",".....",".....","..#.."],[".....","..#..",".....","..#..","....."],[".....",".....",".###.",".....","....."],[".....","..#..",".###.","..#..","....."],[".....",".###.",".....",".###.","....."],["#...#",".#.#.","..#..",".#.#.","#...#"],[".###.","#...#","#...#","#...#",".###."],[".###.","#...#",".###.","#...#",".###."],[".###.","#.#.#","#.###","#....",".####"],[".#.#.","#####",".#.#.","#####",".#.#."]];function jt(e){let n=0;return e.forEach((t,r)=>{for(let o=0;o<5;o++)t[o]==="#"&&(n|=1<<o+5*r)}),n}function Ie(e){return e.toString(2).replace(/0/g,"").length}function Ee(){return`#version 300 es
precision highp float;
precision highp int;

`}function be(){return`uniform vec2 u_resolution;
uniform float u_time;
uniform float u_loop;
uniform vec2 u_seed;
uniform uint u_grainSeed;
uniform int u_shape;
uniform int u_motion;
uniform vec2 u_center;
uniform vec2 u_size;
uniform float u_roundness;
uniform float u_softness;
uniform float u_rotation;
uniform float u_rampDirection;
uniform float u_angle;
uniform float u_warp;
uniform float u_warpScale;
uniform float u_grain;
uniform vec3 u_palette[${W}];
uniform int u_paletteCount;
uniform vec3 u_background;
uniform vec2 u_meshPoints[${P}];
uniform vec3 u_meshColors[${P}];
uniform int u_meshCount;
uniform int u_effect;
uniform float u_effectSize;
uniform float u_effectAmount;
uniform vec2 u_pointer;
uniform float u_pointerForce;

`}function Se(e){return`const int SHAPE_BAND = 1;
const int SHAPE_BLOB = 2;
const int SHAPE_RING = 3;
const int SHAPE_MESH = 4;
const float RING_RADIUS = 0.68;
const float RING_HALF_WIDTH = 0.32;
const float POINTER_REACH = 0.1;
const float POINTER_PULL = 1.6;
const float POINTER_PUSH = 0.8;
const float POINTER_PUSH_REACH = 0.25;
const int MOTION_DRIFT = 1;
const int MOTION_BREATHE = 2;
const int MOTION_FLOW = 3;
const int EFFECT_DITHER = 1;
const int EFFECT_ASCII = 2;
const int EFFECT_HALFTONE = 3;
const int EFFECT_PIXELATE = 4;
const int EFFECT_GLASS = 5;
const int GLYPH_COUNT = ${e.length};
const int GLYPHS[GLYPH_COUNT] = int[GLYPH_COUNT](${e.join(", ")});
const float TAU = 6.28318530718;
const vec3 LUMA = vec3(0.299, 0.587, 0.114);
const mat2 HALFTONE_ROTATION = mat2(0.70710678, -0.70710678, 0.70710678, 0.70710678);

`}function Te(){return`uint hash(uint x) {
  x ^= x >> 16;
  x *= 0x7feb352du;
  x ^= x >> 15;
  x *= 0x846ca68bu;
  x ^= x >> 16;
  return x;
}

`}function Ze(){return`uint hash3(ivec3 p) {
  return hash(uint(p.x) + hash(uint(p.y) + hash(uint(p.z))));
}

vec3 gradientAt(ivec3 p) {
  uint h = hash3(p);
  vec3 g = vec3(float(h & 1023u), float((h >> 10) & 1023u), float((h >> 20) & 1023u)) / 511.5 - 1.0;
  return normalize(g + 1e-4);
}

float gradientNoise(vec3 p) {
  vec3 cell = floor(p);
  ivec3 i = ivec3(cell);
  vec3 f = p - cell;
  vec3 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float n000 = dot(gradientAt(i), f);
  float n100 = dot(gradientAt(i + ivec3(1, 0, 0)), f - vec3(1.0, 0.0, 0.0));
  float n010 = dot(gradientAt(i + ivec3(0, 1, 0)), f - vec3(0.0, 1.0, 0.0));
  float n110 = dot(gradientAt(i + ivec3(1, 1, 0)), f - vec3(1.0, 1.0, 0.0));
  float n001 = dot(gradientAt(i + ivec3(0, 0, 1)), f - vec3(0.0, 0.0, 1.0));
  float n101 = dot(gradientAt(i + ivec3(1, 0, 1)), f - vec3(1.0, 0.0, 1.0));
  float n011 = dot(gradientAt(i + ivec3(0, 1, 1)), f - vec3(0.0, 1.0, 1.0));
  float n111 = dot(gradientAt(i + ivec3(1, 1, 1)), f - vec3(1.0, 1.0, 1.0));
  float front = mix(mix(n000, n100, u.x), mix(n010, n110, u.x), u.y);
  float back = mix(mix(n001, n101, u.x), mix(n011, n111, u.x), u.y);
  return mix(front, back, u.z) * 1.6;
}

vec2 warpField(vec2 p, float z) {
  vec3 q = vec3(p, z);
  return vec2(gradientNoise(q), gradientNoise(q + vec3(19.1, 7.3, 3.7)));
}

float cycle(float rate) {
  if (u_loop <= 0.0) return u_time * rate;
  return TAU * max(1.0, floor(u_loop * rate / TAU + 0.5)) * u_time / u_loop;
}

float evolvingNoise(vec3 p, float rate) {
  if (u_motion != MOTION_DRIFT) return gradientNoise(p);
  if (u_loop <= 0.0) return gradientNoise(p + vec3(0.0, 0.0, u_time * rate));
  float phase = fract(u_time / u_loop);
  float blend = phase * phase * (3.0 - 2.0 * phase);
  float travel = u_loop * rate;
  float correlation = exp(-5.0 * travel * travel);
  float level = inversesqrt(1.0 - 2.0 * blend * (1.0 - blend) * (1.0 - correlation));
  float ahead = gradientNoise(p + vec3(0.0, 0.0, phase * travel));
  float behind = gradientNoise(p + vec3(0.0, 0.0, (phase - 1.0) * travel));
  return mix(ahead, behind, blend) * level;
}

vec2 evolvingField(vec2 p, float depth, float rate) {
  vec3 q = vec3(p, depth);
  return vec2(evolvingNoise(q, rate), evolvingNoise(q + vec3(19.1, 7.3, 3.7), rate));
}

vec3 stopAt(int index) {
  return u_palette[clamp(index, 0, u_paletteCount - 1)];
}

vec3 ramp(float t) {
  float x = clamp(t, 0.0, 1.0) * float(u_paletteCount - 1);
  int i = int(floor(x));
  float f = x - float(i);
  vec3 p0 = stopAt(i - 1);
  vec3 p1 = stopAt(i);
  vec3 p2 = stopAt(i + 1);
  vec3 p3 = stopAt(i + 2);
  return 0.5 * (2.0 * p1
    + (p2 - p0) * f
    + (2.0 * p0 - 5.0 * p1 + 4.0 * p2 - p3) * f * f
    + (3.0 * p1 - p0 - 3.0 * p2 + p3) * f * f * f);
}

vec3 oklabToLinear(vec3 c) {
  float l = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  float m = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  float s = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;
  l = l * l * l;
  m = m * m * m;
  s = s * s * s;
  return vec3(
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s);
}

vec3 linearToSrgb(vec3 c) {
  c = clamp(c, 0.0, 1.0);
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}

`}function Je(){return`float grainHash(ivec2 p, uint salt) {
  return float(hash(uint(p.x) + hash(uint(p.y) + hash(u_grainSeed + salt)))) / 4294967295.0;
}

float grainNoise(vec2 p, uint salt) {
  vec2 cell = floor(p);
  ivec2 i = ivec2(cell);
  vec2 f = p - cell;
  float top = mix(grainHash(i, salt), grainHash(i + ivec2(1, 0), salt), f.x);
  float bottom = mix(grainHash(i + ivec2(0, 1), salt), grainHash(i + ivec2(1, 1), salt), f.x);
  return mix(top, bottom, f.y);
}

float bayer(ivec2 p) {
  int x = p.x & 7;
  int y = p.y & 7;
  int value = 0;
  for (int bit = 0; bit < 3; bit++) {
    int xBit = (x >> bit) & 1;
    int yBit = (y >> bit) & 1;
    value = (value << 2) | ((xBit ^ yBit) << 1) | yBit;
  }
  return (float(value) + 0.5) / 64.0;
}

float glyphBit(int glyph, ivec2 texel) {
  if (texel.x < 0 || texel.x > 4 || texel.y < 0 || texel.y > 4) return 0.0;
  return float((glyph >> (texel.x + 5 * texel.y)) & 1);
}

`}function Qe(){return`vec3 meshColor(vec2 position, vec2 aspect, float breathe, float orbit) {
  if (u_meshCount == 0) return u_background;
  float sharpness = mix(3.0, 1.0, u_softness);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int index = 0; index < ${P}; index++) {
    if (index >= u_meshCount) break;
    float phase = float(index) * 2.399;
    vec2 point = 0.5 + (u_meshPoints[index] - 0.5) * (1.0 + 0.12 * breathe);
    point += 0.07 * (vec2(sin(orbit + phase), cos(orbit + phase * 1.3)) - vec2(sin(phase), cos(phase * 1.3)));
    vec2 delta = position - point * aspect;
    float weight = pow(dot(delta, delta) + 0.002, -sharpness);
    sum += weight * u_meshColors[index];
    total += weight;
  }
  return sum / total;
}

vec3 gradientAt(vec2 pixel) {
  float shortSide = min(u_resolution.x, u_resolution.y);
  vec2 aspect = u_resolution / shortSide;
  vec2 position = pixel / u_resolution * aspect;

  float breathe = u_motion == MOTION_BREATHE ? sin(cycle(1.0)) : 0.0;
  float flow = u_motion == MOTION_FLOW ? sin(cycle(0.6)) : 0.0;

  vec2 centered = position - 0.5 * aspect;
  vec2 warpPosition = centered * u_warpScale + u_seed;
  vec2 coarse = evolvingField(warpPosition, 0.0, 0.07);
  vec2 fine = evolvingField(warpPosition * 1.9 + coarse * 1.2 + 5.2, 4.0, 0.091);
  vec2 wobble = vec2(0.0);
  vec2 sway = vec2(0.0);
  if (u_motion == MOTION_DRIFT) {
    vec2 wobblePosition = centered * 0.9 + u_seed.yx;
    wobble = 0.1 * (evolvingField(wobblePosition, 20.0, 0.22) - warpField(wobblePosition, 20.0));
    sway = 0.04 * vec2(sin(cycle(0.5)), sin(cycle(0.37) + 1.3) - sin(1.3));
  }
  vec2 fromPointer = position - u_pointer * aspect;
  bool pulling = u_pointerForce > 0.0;
  float pointerGain = pulling ? POINTER_PULL : POINTER_PUSH;
  float pointerReach = pulling ? POINTER_REACH : POINTER_PUSH_REACH;
  vec2 pull = fromPointer * exp(-dot(fromPointer, fromPointer) / pointerReach) * u_pointerForce * pointerGain;
  vec2 displaced = position + (coarse + 0.3 * fine) * u_warp * 0.9 + wobble + sway + pull;
  if (u_shape == SHAPE_MESH) {
    float orbit = u_motion == MOTION_FLOW ? cycle(0.6) : 0.0;
    return linearToSrgb(oklabToLinear(meshColor(displaced, aspect, breathe, orbit)));
  }
  vec2 offset = displaced - u_center * aspect;
  float turnX = cos(u_rotation);
  float turnY = sin(u_rotation);
  vec2 p = vec2(turnX * offset.x + turnY * offset.y, turnX * offset.y - turnY * offset.x);

  vec2 halfExtent = max(u_size * aspect * 0.5, vec2(1e-3)) * (1.0 + 0.1 * breathe);
  float falloff = (0.006 + 0.5 * u_softness * u_softness) * (1.0 + 0.3 * breathe);
  vec2 axis = vec2(cos(u_angle), sin(u_angle));
  float along = dot(p, axis);

  float radial;
  float slope;
  float depth;
  float axisExtent;
  if (u_shape == SHAPE_BAND) {
    depth = halfExtent.y;
    radial = abs(along) / depth;
    slope = 1.0 / depth;
    axisExtent = depth;
  } else {
    float power = u_shape == SHAPE_BLOB ? 2.0 : mix(8.0, 2.0, u_roundness);
    vec2 scaled = abs(p) / halfExtent;
    radial = pow(pow(scaled.x, power) + pow(scaled.y, power), 1.0 / power);
    vec2 direction = scaled / max(radial, 1e-4);
    slope = max(length(pow(direction, vec2(power - 1.0)) / halfExtent), 1e-4);
    depth = min(halfExtent.x, halfExtent.y);
    axisExtent = abs(axis.x) * halfExtent.x + abs(axis.y) * halfExtent.y;
    if (u_shape == SHAPE_BLOB) {
      radial += mix(0.45, 0.08, u_roundness) * evolvingNoise(vec3(p / depth * 0.9 + u_seed.yx, 9.0), 0.07);
    }
    if (u_shape == SHAPE_RING) {
      radial = abs(radial - RING_RADIUS) / RING_HALF_WIDTH;
      slope /= RING_HALF_WIDTH;
    }
  }

  float edgeDistance = (radial - 1.0) / slope;
  float mask = 0.5 - 0.5 * tanh(1.6 * edgeDistance / falloff);

  float radialT = clamp(radial, 0.0, 1.0);
  radialT = radialT * radialT * (3.0 - 2.0 * radialT);
  float axisT = clamp(0.5 + 0.5 * along / axisExtent, 0.0, 1.0);
  float t = mix(radialT, axisT, u_rampDirection) + 0.15 * flow;

  vec3 lab = mix(u_background, ramp(t), mask);
  return linearToSrgb(oklabToLinear(lab));
}

`}function et(){return`void main() {
  float shortSide = min(u_resolution.x, u_resolution.y);
  vec3 color = applyEffect(vec2(gl_FragCoord.x, u_resolution.y - gl_FragCoord.y));

  float cellSize = max(1.0, shortSide / 1080.0);
  vec2 grainPosition = (gl_FragCoord.xy - 0.5) / cellSize;
  float fineGrain = grainNoise(grainPosition, 0u) + grainNoise(grainPosition, 7u) - 1.0;
  float coarseGrain = grainNoise(grainPosition * 0.5 + 100.0, 13u) - 0.5;
  float luma = dot(color, LUMA);
  float strength = u_grain * 0.14 * mix(0.3, 1.0, smoothstep(0.0, 0.2, luma));
  color += (0.8 * fineGrain + 0.4 * coarseGrain) * strength;

  outColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`}function Ae(){return Vt.map(jt).sort((e,n)=>Ie(e)-Ie(n))}function V(){return Ee()+be()+`out vec4 outColor;

`+Se(Ae())+Te()+Ze()+Je()+Qe()+`vec3 applyEffect(vec2 pixel) {
  float scale = min(u_resolution.x, u_resolution.y) / 1080.0;
  float cell = 1.0;
  vec2 id = vec2(0.0);
  vec2 grid = vec2(0.0);
  float rib = 1.0;
  float across = 0.0;
  vec2 samplePoint = pixel;

  if (u_effect == EFFECT_DITHER) {
    cell = max(1.0, round(u_effectSize * scale));
    id = floor(pixel / cell);
    samplePoint = (id + 0.5) * cell;
  } else if (u_effect == EFFECT_ASCII) {
    cell = max(7.0, u_effectSize * scale);
    id = floor(pixel / cell);
    samplePoint = (id + 0.5) * cell;
  } else if (u_effect == EFFECT_HALFTONE) {
    cell = max(3.0, u_effectSize * scale);
    grid = HALFTONE_ROTATION * pixel / cell;
    id = floor(grid) + 0.5;
    samplePoint = transpose(HALFTONE_ROTATION) * id * cell;
  } else if (u_effect == EFFECT_PIXELATE) {
    cell = max(1.0, round(u_effectSize * scale));
    samplePoint = (floor(pixel / cell) + 0.5) * cell;
  } else if (u_effect == EFFECT_GLASS) {
    rib = max(2.0, u_effectSize * scale);
    across = fract(pixel.x / rib) - 0.5;
    samplePoint = pixel + vec2(across * rib * u_effectAmount * 8.0, 0.0);
  }

  vec3 color = gradientAt(samplePoint);

  if (u_effect == EFFECT_DITHER) {
    float steps = floor(mix(1.0, 7.0, u_effectAmount) + 0.5);
    return floor(color * steps + bayer(ivec2(id))) / steps;
  }

  if (u_effect == EFFECT_ASCII) {
    float peak = max(color.r, max(color.g, color.b));
    float brightness = pow(clamp(mix(dot(color, LUMA), peak, 0.5), 0.0, 0.999), 0.75);
    int index = int(floor(brightness * float(GLYPH_COUNT + 1)));
    if (index == 0) return vec3(0.0);
    int glyph = GLYPHS[index - 1];
    float footprint = 7.0 / cell;
    vec2 low = fract(pixel / cell) * 7.0 - 1.0 - 0.5 * footprint;
    ivec2 texel = ivec2(floor(low));
    vec2 spill = clamp((low + footprint - vec2(texel) - 1.0) / footprint, 0.0, 1.0);
    float lit = mix(
      mix(glyphBit(glyph, texel), glyphBit(glyph, texel + ivec2(1, 0)), spill.x),
      mix(glyphBit(glyph, texel + ivec2(0, 1)), glyphBit(glyph, texel + ivec2(1, 1)), spill.x),
      spill.y);
    return mix(color, color / max(peak, 1e-3), u_effectAmount) * lit;
  }

  if (u_effect == EFFECT_HALFTONE) {
    float peak = max(color.r, max(color.g, color.b));
    float radius = sqrt(peak) * mix(0.4, 0.75, u_effectAmount);
    float edge = 0.75 / cell;
    float coverage = 1.0 - smoothstep(radius - edge, radius + edge, length(grid - id));
    return color / max(peak, 1e-3) * coverage;
  }

  if (u_effect == EFFECT_GLASS) {
    color *= 1.0 + 0.3 * u_effectAmount * across;
    return color * (1.0 - 0.3 * u_effectAmount * smoothstep(0.38, 0.5, abs(across)));
  }

  return color;
}

`+et()}function tt(){return Ee()+be()+`out uvec4 outCell;

`+Se(Ae())+Te()+Ze()+Qe()+`void main() {
  float scale = min(u_resolution.x, u_resolution.y) / 1080.0;
  float cell = u_effect == EFFECT_ASCII ? max(7.0, u_effectSize * scale) : max(1.0, round(u_effectSize * scale));
  vec2 id = floor(gl_FragCoord.xy);
  outCell = uvec4(floatBitsToUint(gradientAt((id + 0.5) * cell)), 0u);
}
`}function nt(){return Ee()+be()+`uniform highp usampler2D u_cells;

out vec4 outColor;

`+Se(Ae())+Te()+Je()+`vec3 cellAt(vec2 id) {
  return uintBitsToFloat(texelFetch(u_cells, ivec2(id), 0).rgb);
}

vec3 applyEffect(vec2 pixel) {
  float scale = min(u_resolution.x, u_resolution.y) / 1080.0;

  if (u_effect == EFFECT_DITHER) {
    float cell = max(1.0, round(u_effectSize * scale));
    vec2 id = floor(pixel / cell);
    vec3 color = cellAt(id);
    float steps = floor(mix(1.0, 7.0, u_effectAmount) + 0.5);
    return floor(color * steps + bayer(ivec2(id))) / steps;
  }

  if (u_effect == EFFECT_ASCII) {
    float cell = max(7.0, u_effectSize * scale);
    vec2 id = floor(pixel / cell);
    vec3 color = cellAt(id);
    float peak = max(color.r, max(color.g, color.b));
    float brightness = pow(clamp(mix(dot(color, LUMA), peak, 0.5), 0.0, 0.999), 0.75);
    int index = int(floor(brightness * float(GLYPH_COUNT + 1)));
    if (index == 0) return vec3(0.0);
    int glyph = GLYPHS[index - 1];
    float footprint = 7.0 / cell;
    vec2 low = fract(pixel / cell) * 7.0 - 1.0 - 0.5 * footprint;
    ivec2 texel = ivec2(floor(low));
    vec2 spill = clamp((low + footprint - vec2(texel) - 1.0) / footprint, 0.0, 1.0);
    float lit = mix(
      mix(glyphBit(glyph, texel), glyphBit(glyph, texel + ivec2(1, 0)), spill.x),
      mix(glyphBit(glyph, texel + ivec2(0, 1)), glyphBit(glyph, texel + ivec2(1, 1)), spill.x),
      spill.y);
    return mix(color, color / max(peak, 1e-3), u_effectAmount) * lit;
  }

  if (u_effect == EFFECT_PIXELATE) {
    float cell = max(1.0, round(u_effectSize * scale));
    return cellAt(floor(pixel / cell));
  }

  return vec3(0.0);
}

`+et()}var Zt=["u_resolution","u_time","u_loop","u_seed","u_grainSeed","u_shape","u_motion","u_center","u_size","u_roundness","u_softness","u_rotation","u_rampDirection","u_angle","u_warp","u_warpScale","u_grain","u_palette","u_paletteCount","u_background","u_meshPoints","u_meshColors","u_meshCount","u_effect","u_effectSize","u_effectAmount","u_pointer","u_pointerForce"],Jt=1,fe=16,Qt=/swiftshader|llvmpipe|softpipe|lavapipe|basic render|software/i,en="WebKit WebGL";function Le(e,n,t){let r=e.createShader(n);return r?(e.shaderSource(r,t),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS)&&!e.isContextLost()?(console.error("[hazeglow] shader compile failed:",e.getShaderInfoLog(r)),e.deleteShader(r),null):r):null}function rt(e,n){let t={};for(let r of Zt)t[r]=e.getUniformLocation(n,r);return t}function ee(e,n){let t=e.createShader(e.VERTEX_SHADER),r=e.createShader(e.FRAGMENT_SHADER),o=e.createProgram();return!t||!r||!o?(t&&e.deleteShader(t),r&&e.deleteShader(r),o&&e.deleteProgram(o),null):(e.shaderSource(t,je),e.compileShader(t),e.shaderSource(r,n),e.compileShader(r),e.attachShader(o,t),e.attachShader(o,r),e.linkProgram(o),e.deleteShader(t),e.deleteShader(r),o)}function de(e,n){return!e.getProgramParameter(n,e.LINK_STATUS)&&!e.isContextLost()?(console.error("[hazeglow] program link failed:",e.getProgramInfoLog(n)),e.deleteProgram(n),null):{program:n,uniforms:rt(e,n)}}function te(e,n){let t=Le(e,e.VERTEX_SHADER,je),r=Le(e,e.FRAGMENT_SHADER,n);if(!t||!r)return t&&e.deleteShader(t),r&&e.deleteShader(r),null;let o=e.createProgram();return e.attachShader(o,t),e.attachShader(o,r),e.linkProgram(o),e.deleteShader(t),e.deleteShader(r),!e.getProgramParameter(o,e.LINK_STATUS)&&!e.isContextLost()?(console.error("[hazeglow] program link failed:",e.getProgramInfoLog(o)),e.deleteProgram(o),null):{program:o,uniforms:rt(e,o)}}function tn(e){let n=te(e,tt());if(!n)return null;let t=te(e,nt());return t?ot(e,n,t):(e.deleteProgram(n.program),null)}function nn(e,n){if(!n)return tn(e);let t=ee(e,tt()),r=ee(e,nt());return t&&r?{pending:!0,cell:t,composite:r}:(t&&e.deleteProgram(t),r&&e.deleteProgram(r),null)}function rn(e,n,t){let r=i=>e.getProgramParameter(i,t.COMPLETION_STATUS_KHR)!==!1;if(!r(n.cell)||!r(n.composite))return n;let o=de(e,n.cell),l=de(e,n.composite);return o&&l?ot(e,o,l):(o&&e.deleteProgram(o.program),l&&e.deleteProgram(l.program),null)}function ot(e,n,t){let r=e.createTexture(),o=e.createFramebuffer();e.bindTexture(e.TEXTURE_2D,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32UI,1,1,0,e.RGBA_INTEGER,e.UNSIGNED_INT,null),e.bindFramebuffer(e.FRAMEBUFFER,o),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,r,0);let l=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;return e.bindFramebuffer(e.FRAMEBUFFER,null),l?{cell:n,composite:t,texture:r,framebuffer:o,limit:e.getParameter(e.MAX_TEXTURE_SIZE),width:1,height:1}:(e.deleteProgram(n.program),e.deleteProgram(t.program),e.deleteTexture(r),e.deleteFramebuffer(o),null)}function ze(e,n){e.deleteProgram(n.cell.program),e.deleteProgram(n.composite.program),e.deleteTexture(n.texture),e.deleteFramebuffer(n.framebuffer)}function on(e){let n=e.getParameter(e.RENDERER);if(typeof n=="string"&&n!==en)return n;let t=e.getExtension("WEBGL_debug_renderer_info"),r=t?e.getParameter(t.UNMASKED_RENDERER_WEBGL):null;return typeof r=="string"?r:""}function ln(e){let n=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:"low-power",failIfMajorPerformanceCaveat:!0});if(!n)return null;let t=n;if(Qt.test(on(t)))return t.getExtension("WEBGL_lose_context")?.loseContext(),null;let r=t.getExtension("KHR_parallel_shader_compile"),o=null,l=null;if(r?l=ee(t,V()):o=te(t,V()),!o&&!l)return null;let i=()=>{},u=new Promise(h=>{i=h});o&&i(!0);let p=null,v=!1,f,S=0,m=null,T=new Float32Array(W*3),s=new Float32Array(P*2),d=new Float32Array(P*3),_=qt("ownerDocument"in e?e:null,()=>{m&&q(m.config,m.time,m.pointer)});function y(){if(o)return!0;if(!l||!r||t.isContextLost()||t.getProgramParameter(l,r.COMPLETION_STATUS_KHR)===!1)return!1;let h=l;return l=null,o=de(t,h),i(o!==null),o!==null}function R(){if(p=null,!v){if(y()){m&&q(m.config,m.time,m.pointer);return}l&&(p=setTimeout(R,fe))}}function q(h,w,A=Kt){if(m={config:h,time:w,pointer:A},t.isContextLost()||!y())return;let c=o;if(!c)return;let C=h.palette.slice(0,W);C.forEach((N,I)=>T.set(_.get(N),I*3));let F=h.mesh.slice(0,P);F.forEach(([N,I,it],ie)=>{s[ie*2]=N,s[ie*2+1]=I,d.set(_.get(it),ie*3)});let H=t.drawingBufferWidth,k=t.drawingBufferHeight,a=Yt(h.effect,h.effectSize,H,k);a&&f===void 0&&(f=nn(t,r)),a&&f&&"pending"in f&&r&&(f=rn(t,f,r));let M=f&&!("pending"in f)?f:null,x=a&&M&&a.width<=M.limit&&a.height<=M.limit?M:null;if(a&&x&&(t.bindTexture(t.TEXTURE_2D,x.texture),a.width>x.width||a.height>x.height)){let N=Math.max(a.width,x.width),I=Math.max(a.height,x.height);t.texImage2D(t.TEXTURE_2D,0,t.RGBA32UI,N,I,0,t.RGBA_INTEGER,t.UNSIGNED_INT,null),t.getError()===t.NO_ERROR?(x.width=N,x.height=I):(ze(t,x),f=null,x=null)}if(a&&x){t.bindFramebuffer(t.FRAMEBUFFER,x.framebuffer),le(x.cell,a.width,a.height,h,w,A,C.length,F.length),t.bindFramebuffer(t.FRAMEBUFFER,null),le(x.composite,H,k,h,w,A,C.length,F.length);return}le(c,H,k,h,w,A,C.length,F.length)}function le(h,w,A,c,C,F,H,k){let a=h.uniforms;t.viewport(0,0,w,A),t.useProgram(h.program),t.uniform2f(a.u_resolution,t.drawingBufferWidth,t.drawingBufferHeight),t.uniform1f(a.u_time,C),t.uniform1f(a.u_loop,c.loop*c.speed);let M=Dt(c.seed);t.uniform2f(a.u_seed,M()*100,M()*100),t.uniform1ui(a.u_grainSeed,c.seed>>>0),t.uniform1i(a.u_shape,_e.indexOf(c.shape)),t.uniform1i(a.u_motion,xe.indexOf(c.motion)),t.uniform2f(a.u_center,c.center[0],c.center[1]),t.uniform2f(a.u_size,c.size[0],c.size[1]),t.uniform1f(a.u_roundness,c.roundness),t.uniform1f(a.u_softness,c.softness),t.uniform1f(a.u_rotation,c.rotation*Math.PI/180),t.uniform1f(a.u_rampDirection,c.rampDirection),t.uniform1f(a.u_angle,c.angle*Math.PI/180),t.uniform1f(a.u_warp,c.warp),t.uniform1f(a.u_warpScale,c.warpScale),t.uniform1f(a.u_grain,c.grain),t.uniform3fv(a.u_palette,T),t.uniform1i(a.u_paletteCount,Math.max(1,H)),t.uniform3fv(a.u_background,_.get(c.background)),t.uniform2fv(a.u_meshPoints,s),t.uniform3fv(a.u_meshColors,d),t.uniform1i(a.u_meshCount,k),t.uniform1i(a.u_effect,ve.indexOf(c.effect)),t.uniform1f(a.u_effectSize,c.effectSize),t.uniform1f(a.u_effectAmount,c.effectAmount),t.uniform2f(a.u_pointer,F.x,F.y);let x=c.hoverMode==="push"?-1:1;t.uniform1f(a.u_pointerForce,F.force*c.hover*x),t.drawArrays(t.TRIANGLES,0,3)}function ye(h){S+=1,S<=Jt&&h.preventDefault(),o=null,l=null,f=void 0}function we(){if(r){l=ee(t,V()),l&&p===null&&(p=setTimeout(R,fe));return}o=te(t,V()),o&&m&&q(m.config,m.time,m.pointer)}return e.addEventListener("webglcontextlost",ye),e.addEventListener("webglcontextrestored",we),l&&(p=setTimeout(R,fe)),{maxSize:Math.min(t.getParameter(t.MAX_RENDERBUFFER_SIZE),...t.getParameter(t.MAX_VIEWPORT_DIMS)),ready:u,render:q,resize(h,w){let A=Math.max(1,Math.round(h)),c=Math.max(1,Math.round(w));e.width!==A&&(e.width=A),e.height!==c&&(e.height=c)},dispose(){v=!0,p!==null&&clearTimeout(p),p=null,l&&t.deleteProgram(l),l=null,i(!1),_.dispose(),e.removeEventListener("webglcontextlost",ye),e.removeEventListener("webglcontextrestored",we),o&&t.deleteProgram(o.program),f&&"pending"in f?(t.deleteProgram(f.cell),t.deleteProgram(f.composite)):f&&ze(t,f),o=null,f=void 0}}}const lt=Ot({seed:3054373361,shape:"mesh",center:[.5,.489],size:[1,.505],roundness:.566,softness:.7,rotation:0,rampDirection:.988,angle:274,warp:.2,warpScale:1,palette:["#090b0e","#000001","#111416","#22262b","#815932","#c0c8d2","#af9177","#383c3f","#1e2428","#121820"],background:"#120a08",mesh:[[.031,.025,"#090b0e"],[.582,.244,"#000001"],[.969,.275,"#111416"],[.597,.321,"#605d5a"],[.338,.437,"#22262b"],[.094,.475,"#815932"],[.531,.575,"#c0c8d2"],[.906,.625,"#af9177"],[.969,.625,"#2a6895"],[.469,.825,"#383c3f"],[.969,.875,"#1e2428"],[.219,.975,"#121820"]],grain:.26,motion:"drift",speed:1,loop:0,hover:0,hoverMode:"pull",effect:"none",effectSize:8,effectAmount:.5});function an(e){const n=lt,t=l=>l.toFixed(6),r={u_shape:String(_e.indexOf(n.shape)),u_motion:String(xe.indexOf(n.motion)),u_effect:String(ve.indexOf(n.effect)),u_meshCount:String(Math.min(n.mesh.length,P)),u_paletteCount:String(Math.max(1,Math.min(n.palette.length,W))),u_loop:t(n.loop*n.speed)};n.hover||(r.u_pointerForce=t(0));const o=e.getContext.bind(e);e.getContext=((l,i)=>{const u=o(l,i);if(u instanceof WebGL2RenderingContext&&!u.specialised){Object.assign(u,{specialised:!0});const p=u.shaderSource.bind(u);u.shaderSource=(v,f)=>p(v,f.replace(/^uniform (int|float) (u_\w+);$/gm,(S,m,T)=>T in r?`const ${m} ${T} = ${r[T]};`:S))}return u})}function un(e,n,t={}){an(e);const r=ln(e);if(!r)return Promise.resolve(!1);const o=t.still||matchMedia("(prefers-reduced-motion: reduce)").matches,l=()=>Math.min(devicePixelRatio||1,matchMedia("(max-width: 720px)").matches?.75:1);let i=!1,u=0,p=0,v=0;const f=()=>r.render(lt,p),S=()=>{const d=l(),_=r.maxSize;r.resize(Math.min(Math.round(e.clientWidth*d),_),Math.min(Math.round(e.clientHeight*d),_)),f()},m=d=>{u=requestAnimationFrame(m),!(d-v<1e3/30-4)&&(p+=Math.min((d-v)/1e3,.1),v=d,f())},T=()=>{u||o||!i||document.hidden||(v=performance.now(),u=requestAnimationFrame(m))},s=()=>{cancelAnimationFrame(u),u=0};return r.ready.then(d=>d?(S(),new ResizeObserver(S).observe(e),new IntersectionObserver(([_])=>{i=_.isIntersecting,i?T():s()}).observe(n),document.addEventListener("visibilitychange",()=>document.hidden?s():T()),!0):!1)}export{un as mountHaze};
