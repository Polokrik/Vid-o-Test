// Moteur « mosaïque » : des tesselles instanciées en WebGL2, avec biseau, ombres portées et face arrière.
// Aucune bibliothèque, aucun appel réseau, aucune horloge : l'image ne dépend que de t.
'use strict';
const W = 1920, H = 1080, DIST = 2300;
// ---------- maths
const clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x;
const lerp = (a, b, p) => a + (b - a) * p;
const prog = (t, a, d) => clamp((t - a) / d);
const io = p => p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
const ios = p => p * p * (3 - 2 * p);
const outC = p => 1 - Math.pow(1 - p, 3);
const inC = p => p * p * p;
const outB = (p, s = 1.6) => 1 + (s + 1) * Math.pow(p - 1, 3) + s * Math.pow(p - 1, 2);
const hash = (a, b = 0) => { let h = Math.imul(a | 0, 374761393) ^ Math.imul(b | 0, 668265263) ^ 0x5bd1e995; h = Math.imul(h ^ (h >>> 13), 1274126177); h ^= h >>> 16; h = Math.imul(h, 2246822519); h ^= h >>> 13; return (h >>> 0) / 4294967296; };
const hex = s => { const n = parseInt(s.slice(1), 16); return [(n >> 16) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; };
const mixc = (a, b, p) => [lerp(a[0], b[0], p), lerp(a[1], b[1], p), lerp(a[2], b[2], p)];
const qmul = (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]];
const qrot = (q, v) => { const [x, y, z, w] = q, [a, b, c] = v, tx = 2 * (y * c - z * b), ty = 2 * (z * a - x * c), tz = 2 * (x * b - y * a); return [a + w * tx + y * tz - z * ty, b + w * ty + z * tx - x * tz, c + w * tz + x * ty - y * tx]; };
const qz = a => [0, 0, Math.sin(a / 2), Math.cos(a / 2)];
const qy = a => [0, Math.sin(a / 2), 0, Math.cos(a / 2)];
const qx = a => [Math.sin(a / 2), 0, 0, Math.cos(a / 2)];
const qa = (x, y, a) => { const s = Math.sin(a / 2); return [x * s, y * s, 0, Math.cos(a / 2)]; };   // axe dans le plan du mur
const Q0 = [0, 0, 0, 1];

// ---------- atlas de textes (imprimés sur les plaques)
const AT = 4096, atlas = document.createElement('canvas'); atlas.width = atlas.height = AT;
const ax = atlas.getContext('2d'); let apx = 4, apy = 4, aph = 0; const NOUV = [0, 0, 0, 0];
function label(w, h, draw, scale = 2) {
  const pw = Math.ceil(w * scale), ph = Math.ceil(h * scale);
  if (apx + pw + 4 > AT) { apx = 4; apy += aph + 6; aph = 0; }
  if (apy + ph > AT) throw new Error('atlas plein');
  ax.save(); ax.translate(apx, apy); ax.beginPath(); ax.rect(0, 0, pw, ph); ax.clip(); ax.scale(scale, scale); draw(ax, w, h); ax.restore();
  const uv = [apx / AT, apy / AT, pw / AT, ph / AT]; apx += pw + 6; aph = Math.max(aph, ph); return uv;
}
const FT = (px, wt = 700, wd = 100) => `${wt} ${px}px Brico`, FM = (px, wt = 600) => `${wt} ${px}px Mono`;
function txt(s, w, h, font, color, align = 'left', pad = 16, scale = 2) {
  return label(w, h, (c) => { c.font = font; c.fillStyle = color; c.textBaseline = 'middle'; c.textAlign = align; c.fillText(s, align === 'left' ? pad : align === 'right' ? w - pad : w / 2, h / 2 + 1); }, scale);
}

// ---------- mosaïquer un dessin vectoriel : draw(ctx) en px, centré ; renvoie des tesselles {x,y,c,s}
function mosaic(w, h, pitch, draw, { jitter = .1, min = .42 } = {}) {
  const k = 4 / pitch * 2, cw = Math.ceil(w * k), ch = Math.ceil(h * k), cv = document.createElement('canvas'); cv.width = cw; cv.height = ch;
  const c = cv.getContext('2d', { willReadFrequently: true }); c.scale(k, k); c.translate(w / 2, h / 2); draw(c);
  const d = c.getImageData(0, 0, cw, ch).data, out = [], nx = Math.floor(w / pitch), ny = Math.floor(h / pitch), S = 8;
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    let a = 0, r = 0, g = 0, b = 0, mx = 0, my = 0; const cnt = {};
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      const o = ((j * S + y) * cw + i * S + x) * 4, al = d[o + 3] / 255; if (al < .5) continue;
      a++; mx += x; my += y; const key = (d[o] >> 4) << 8 | (d[o + 1] >> 4) << 4 | d[o + 2] >> 4; const e = cnt[key] || (cnt[key] = [0, 0, 0, 0]); e[0]++; e[1] += d[o]; e[2] += d[o + 1]; e[3] += d[o + 2];
    }
    const cov = a / (S * S); if (cov < min) continue;
    let best = null; for (const q in cnt) if (!best || cnt[q][0] > best[0]) best = cnt[q];
    r = best[1] / best[0] / 255; g = best[2] / best[0] / 255; b = best[3] / best[0] / 255;
    const n = out.length, s = Math.min(1, .62 + cov * .42), v = 1 + (hash(n, 7) - .5) * .16;
    out.push({ x: (i + .5) * pitch - w / 2 + (cov < 1 ? (mx / a - 3.5) / S * pitch * .5 : 0), y: (j + .5) * pitch - h / 2 + (cov < 1 ? (my / a - 3.5) / S * pitch * .5 : 0), c: [r * v, g * v, b * v], s: s * (.93 + hash(n, 3) * .07), r: (hash(n, 5) - .5) * jitter * 2, h: hash(n, 11) });
  }
  out.pitch = pitch; return out;
}

// ---------- WebGL
const cv = document.getElementById('c'); cv.width = W; cv.height = H;
const gl = cv.getContext('webgl2', { antialias: false, preserveDrawingBuffer: true, alpha: false, powerPreference: 'high-performance' });
if (!gl) throw new Error('WebGL2 indisponible');
gl.getExtension('EXT_color_buffer_float'); gl.getExtension('EXT_color_buffer_half_float');
const CULL = gl.FRONT, NMAX = 24000, STR = 28, buf = new Float32Array(NMAX * STR); let cnt = 0;
function put(x, y, z, w, h, d, q, cf, cb, uf, ub, gloss, em, seed) {
  if (cnt >= NMAX) return; let o = cnt++ * STR; const b = buf;
  b[o] = x; b[o + 1] = y; b[o + 2] = z; b[o + 3] = d; b[o + 4] = q[0]; b[o + 5] = q[1]; b[o + 6] = q[2]; b[o + 7] = q[3];
  b[o + 8] = cf[0]; b[o + 9] = cf[1]; b[o + 10] = cf[2]; b[o + 11] = w; b[o + 12] = cb[0]; b[o + 13] = cb[1]; b[o + 14] = cb[2]; b[o + 15] = h;
  b[o + 16] = uf[0]; b[o + 17] = uf[1]; b[o + 18] = uf[2]; b[o + 19] = uf[3]; b[o + 20] = ub[0]; b[o + 21] = ub[1]; b[o + 22] = ub[2]; b[o + 23] = ub[3];
  b[o + 24] = gloss; b[o + 25] = em; b[o + 26] = seed; b[o + 27] = 0;
}
function prg(vs, fs) {
  const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const h = gl.createShader(t); gl.shaderSource(h, '#version 300 es\nprecision highp float;precision highp int;\n' + s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(h) + s.split('\n').map((l, i) => i + 3 + ' ' + l).join('\n')); gl.attachShader(p, h); }
  gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
  const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); for (let i = 0; i < n; i++) { const a = gl.getActiveUniform(p, i).name.replace('[0]', ''); u[a] = gl.getUniformLocation(p, a); } p.u = u; return p;
}
// maillage : rectangle arrondi biseauté. attribut : signe du coin (2), direction (2), anneau (1), normale (3)
const mesh = (() => {
  const v = [], ix = [], ring = [], per = []; const SEG = 2;
  for (const [sx, sy, a0] of [[1, 1, 0], [-1, 1, Math.PI / 2], [-1, -1, Math.PI], [1, -1, Math.PI * 1.5]]) for (let i = 0; i <= SEG; i++) { const a = a0 + i / SEG * Math.PI / 2; per.push([sx, sy, Math.cos(a), Math.sin(a)]); }
  // anneaux : 0 intérieur face, 1 bord face, 2 bord dos, 3 intérieur dos
  const nz = [[.16, .987], [.86, .51], [.86, -.51], [.16, -.987]];
  for (let r = 0; r < 4; r++) for (const p of per) v.push(p[0], p[1], p[2], p[3], r, p[2] * nz[r][0], p[3] * nz[r][0], nz[r][1]);
  const n = per.length, c0 = 4 * n; v.push(0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 3, 0, 0, -1);
  for (let i = 0; i < n; i++) { const j = (i + 1) % n; ix.push(c0, i, j); for (let r = 0; r < 3; r++) ix.push(r * n + i, (r + 1) * n + i, (r + 1) * n + j, r * n + i, (r + 1) * n + j, r * n + j); ix.push(c0 + 1, 3 * n + j, 3 * n + i); }
  const nb = ix.length; for (let i = 0; i < n; i++) ix.push(c0, n + i, n + (i + 1) % n);   // silhouette seule pour les ombres
  return { v: new Float32Array(v), i: new Uint16Array(ix), n: nb, s: n * 3 };
})();
const vao = gl.createVertexArray(); gl.bindVertexArray(vao);
gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, mesh.v, gl.STATIC_DRAW);
gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 32, 0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 32, 16);
gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.i, gl.STATIC_DRAW);
const ibuf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, ibuf); gl.bufferData(gl.ARRAY_BUFFER, buf.byteLength, gl.DYNAMIC_DRAW);
for (let i = 0; i < 7; i++) { gl.enableVertexAttribArray(2 + i); gl.vertexAttribPointer(2 + i, 4, gl.FLOAT, false, STR * 4, i * 16); gl.vertexAttribDivisor(2 + i, 1); }
const VCOM = `layout(location=0) in vec4 aC;layout(location=1) in vec4 aN;layout(location=2) in vec4 iP;layout(location=3) in vec4 iQ;layout(location=4) in vec4 iF;layout(location=5) in vec4 iB;layout(location=6) in vec4 iUF;layout(location=7) in vec4 iUB;layout(location=8) in vec4 iM;
vec3 qr(vec4 q,vec3 v){vec3 t=2.*cross(q.xyz,v);return v+q.w*t+cross(q.xyz,t);}
vec3 local(out vec2 uv){vec2 hs=vec2(iF.w,iB.w)*.5;float m=min(hs.x,hs.y);float r=min(m*.34,9.);float bv=min(m*.2,min(4.5,iP.w*.45));
 float rg=aN.x;float ins=(rg<.5||rg>2.5)?bv:0.;vec2 p=aC.xy*(hs-r)+aC.zw*(r-ins);float z=(rg<.5?.5:rg<1.5?.5-bv/iP.w:rg<2.5?-.5+bv/iP.w:-.5)*iP.w;
 uv=p/(hs*2.)+.5;return vec3(p,z);}
`;
const pT = prg(VCOM + `uniform mat4 uVP;uniform mat4 uSM;out vec3 vN;out vec3 vP;out vec2 vUV;out vec4 vS;flat out vec4 vF;flat out vec4 vB;flat out vec4 vUF;flat out vec4 vUB;flat out vec4 vM;out float vLz;
void main(){vec2 uv;vec3 l=local(uv);vec3 p=qr(iQ,l)+iP.xyz;vP=p;vec3 n0=aN.yzw;if(aN.x<.5||aN.x>2.5)n0.xy*=clamp(26./min(iF.w,iB.w),0.,1.)*step(max(iF.w,iB.w)/min(iF.w,iB.w),1.6)+.0;vN=qr(iQ,normalize(n0));vLz=aN.w;vUV=uv;vF=iF;vB=iB;vUF=iUF;vUB=iUB;vM=iM;vS=uSM*vec4(p,1.);gl_Position=uVP*vec4(p,1.);}`,
`in vec3 vN;in vec3 vP;in vec2 vUV;in vec4 vS;flat in vec4 vF;flat in vec4 vB;flat in vec4 vUF;flat in vec4 vUB;flat in vec4 vM;in float vLz;
uniform sampler2D uAt,uNz;uniform highp sampler2DShadow uSh;uniform vec3 uEye,uL;uniform vec4 uSweep;uniform vec3 uAmbN;uniform float uSunK;out vec4 o;
void main(){vec3 N=normalize(vN);bool fr=vLz>0.;vec3 a=fr?vF.rgb:vB.rgb;vec4 u=fr?vUF:vUB;vec2 q=fr?vUV:vec2(vUV.x,1.-vUV.y);
 vec2 sz=vec2(vF.w,vB.w);vec2 lp=vUV*sz;float se=vM.z*97.;
 vec4 nz=texture(uNz,(lp+se*vec2(37.,71.))*.0052);a*=.93+.14*(nz.r*.62+nz.g*.38);
 if(u.z>0.&&abs(vLz)>.2){vec4 t=texture(uAt,u.xy+clamp(q,.002,.998)*u.zw);a=a*(1.-t.a)+t.rgb;}
 N=normalize(N+vec3(nz.b-.5,nz.a-.5,0.)*mix(.10,.035,smoothstep(40.,120.,max(sz.x,sz.y))));
 vec3 V=normalize(uEye-vP);vec3 s=vS.xyz/vS.w*.5+.5;float sh=0.;vec2 tx=1./vec2(textureSize(uSh,0));
 for(int i=0;i<4;i++){vec2 of=(vec2(i&1,i>>1)-.5)*1.6;sh+=texture(uSh,vec3(s.xy+of*tx,s.z-.0011));}sh*=.25;
 float nl=max(dot(N,uL),0.);vec3 Hh=normalize(uL+V);float sp=pow(max(dot(N,Hh),0.),70.)*vM.x*.9;
 vec3 R=reflect(-V,N);float env=smoothstep(-.1,.9,R.y*-.55+R.x*-.35+R.z*.25);
 float f0=.04+.5*pow(1.-max(dot(N,V),0.),4.);
 vec3 c=a*(uAmbN+uSunK*nl*sh)+vec3(1.,.98,.95)*sp*sh+vec3(.86,.94,1.)*env*f0*vM.x*.55;
 float d=abs((vP.x*uSweep.x+vP.y*uSweep.y)-uSweep.z);float sw=exp(-d*d/(2.*170.*170.))*uSweep.w;c+=(a*.35+vec3(.45))*sw*(.25+.75*pow(max(dot(N,normalize(vec3(-.25,-.35,1.))),0.),18.))*.6;
 c+=a*vM.y;o=vec4(c,1.);}`);
const pS = prg(VCOM + `uniform mat4 uSM;void main(){vec2 uv;vec3 p=qr(iQ,local(uv))+iP.xyz;gl_Position=uSM*vec4(p,1.);}`, `void main(){}`);
// mortier (fond)
const pG = prg(`uniform mat4 uVP;uniform mat4 uSM;uniform vec4 uR;out vec3 vP;out vec4 vS;void main(){vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1);vec3 p=vec3(mix(uR.xy,uR.zw,q),-7.);vP=p;vS=uSM*vec4(p,1.);gl_Position=uVP*vec4(p,1.);}`,
`in vec3 vP;in vec4 vS;uniform sampler2D uNz;uniform highp sampler2DShadow uSh;uniform vec4 uWv[6];uniform vec3 uGd,uGn;uniform vec3 uAmbN;uniform float uSunK;out vec4 o;
void main(){float n=0.;for(int i=0;i<6;i++){if(uWv[i].w<-.5)continue;float d=distance(vP.xy,uWv[i].xy);n=mix(n,uWv[i].w,smoothstep(0.,260.,uWv[i].z-d));}
 vec3 a=mix(uGd,uGn,n)*(.9+.2*texture(uNz,vP.xy*.004).g);vec3 s=vS.xyz/vS.w*.5+.5;float sh=0.;vec2 tx=1./vec2(textureSize(uSh,0));
 for(int i=0;i<4;i++){vec2 of=(vec2(i&1,i>>1)-.5)*2.;sh+=texture(uSh,vec3(s.xy+of*tx,s.z-.0011));}sh*=.25;o=vec4(a*(uAmbN*.86+uSunK*.62*sh),1.);}`);
const VQ = `out vec2 v;void main(){vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1);v=q;gl_Position=vec4(q*2.-1.,0.,1.);}`;
const pC = prg(VQ, `in vec2 v;uniform sampler2D uT;out vec4 o;void main(){o=texture(uT,v);}`);
const pB = prg(VQ, `in vec2 v;uniform sampler2D uT;uniform vec2 uD;uniform float uTh;out vec4 o;void main(){vec3 c=vec3(0);float w=0.;for(int i=-6;i<=6;i++){float g=exp(-float(i*i)/14.);vec3 s=texture(uT,v+uD*float(i)).rgb;if(uTh>0.){float l=max(s.r,max(s.g,s.b));float wm=max(0.,s.r-s.b*1.15);s*=smoothstep(uTh,uTh+.5,l)*.8+wm*.35;}c+=s*g;w+=g;}o=vec4(c/w,1.);}`);
const pF = prg(VQ, `in vec2 v;uniform sampler2D uT,uBl;uniform float uGlow,uVig,uFade;uniform vec3 uFc;out vec4 o;
vec3 tm(vec3 x){float m=max(x.r,max(x.g,x.b));float k=m>.8?(.8+.2*(1.-exp(-(m-.8)/.42)))/m:1.;return mix(x*k,vec3(1.),smoothstep(1.5,3.2,m)*.6);}
void main(){vec3 c=texture(uT,v).rgb+texture(uBl,v).rgb*uGlow;vec2 p=v-.5;c*=1.-uVig*smoothstep(.25,.85,length(p*vec2(1.1,1.)));c=tm(max(c,0.));c=mix(uFc,c,uFade);o=vec4(c,1.);}`);
const pA = prg(VQ, `in vec2 v;uniform sampler2D uT;uniform float uK;out vec4 o;void main(){o=vec4(texture(uT,v).rgb*uK,1.);}`);
function tex(w, h, int, fmt, type, filt) { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, int, w, h, 0, fmt, type, null); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filt); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filt); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); return t; }
function fbo(t, att = gl.COLOR_ATTACHMENT0) { const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, att, gl.TEXTURE_2D, t, 0); return f; }
const RT = () => { const t = tex(W, H, gl.RGBA16F, gl.RGBA, gl.HALF_FLOAT, gl.LINEAR); return { t, f: fbo(t) }; };
const msF = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, msF);
for (const [a, f] of [[gl.COLOR_ATTACHMENT0, gl.RGBA16F], [gl.DEPTH_ATTACHMENT, gl.DEPTH_COMPONENT24]]) { const r = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, r); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, 4, f, W, H); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, a, gl.RENDERBUFFER, r); }
if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) throw new Error('msaa fbo');
const res = RT(), acc = RT(), BW = W / 4, BH = H / 4, b1 = tex(BW, BH, gl.RGBA16F, gl.RGBA, gl.HALF_FLOAT, gl.LINEAR), fb1 = fbo(b1), b2 = tex(BW, BH, gl.RGBA16F, gl.RGBA, gl.HALF_FLOAT, gl.LINEAR), fb2 = fbo(b2);
const SMW = 2560, SMH = 1600, shT = tex(SMW, SMH, gl.DEPTH_COMPONENT24, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL);
const shF = fbo(shT, gl.DEPTH_ATTACHMENT); gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE);
let atT; function uploadAtlas() { atT = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, atT); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlas); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); const an = gl.getExtension('EXT_texture_filter_anisotropic'); if (an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 4); }
// matrices (colonnes), monde : x droite, y bas, z vers la caméra
const mm = (a, b) => { const r = new Float32Array(16); for (let c = 0; c < 4; c++) for (let l = 0; l < 4; l++) r[c * 4 + l] = a[l] * b[c * 4] + a[4 + l] * b[c * 4 + 1] + a[8 + l] * b[c * 4 + 2] + a[12 + l] * b[c * 4 + 3]; return r; };
const Ldir = (() => { const v = [-.42, -.62, 1], l = Math.hypot(...v); return v.map(x => x / l); })();
function camMat(c) {   // c : x,y,z(oom),rx,ry,rz
  const D = DIST / c.zoom, cx = Math.cos(c.rx), sx = Math.sin(c.rx), cy = Math.cos(c.ry), sy = Math.sin(c.ry), cz = Math.cos(c.rz || 0), sz = Math.sin(c.rz || 0);
  const T = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, -c.x, -c.y, 0, 1], Z = [cz, sz, 0, 0, -sz, cz, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1], Y = [cy, 0, -sy, 0, 0, 1, 0, 0, sy, 0, cy, 0, 0, 0, 0, 1], X = [1, 0, 0, 0, 0, cx, sx, 0, 0, -sx, cx, 0, 0, 0, 0, 1];
  const TD = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, -D, 1], n = 60, f = D + 3500, P = [2 * DIST / W, 0, 0, 0, 0, -2 * DIST / H, 0, 0, 0, 0, -(f + n) / (f - n), -1, 0, 0, -2 * f * n / (f - n), 0];
  const V = mm(X, mm(Y, mm(Z, T))); const e = [0, 0, D]; // oeil = R^T * e + pos
  const eye = [V[2] * D + c.x, V[6] * D + c.y, V[10] * D];
  return { vp: mm(P, mm(TD, V)), eye };
}
function viewRect(c) { const m = 1 / c.zoom, t = 1 + Math.abs(c.ry) * .55 + Math.abs(c.rx) * .35 + Math.abs(c.rz || 0) * .5; return [c.x - W / 2 * m * t - 40, c.y - H / 2 * m * t - 40, c.x + W / 2 * m * t + 40, c.y + H / 2 * m * t + 40]; }
function lightMat(r) { // projection oblique : z déplacé le long de la lumière
  const kx = -Ldir[0] / Ldir[2], ky = -Ldir[1] / Ldir[2], cx = (r[0] + r[2]) / 2, cy = (r[1] + r[3]) / 2, sx = 2 / (r[2] - r[0]) * .94, sy = 2 / (r[3] - r[1]) * .94, zr = 1 / 900;
  return new Float32Array([sx, 0, 0, 0, 0, sy, 0, 0, kx * sx, ky * sy, -zr, 0, -cx * sx, -cy * sy, .45, 1]);
}
const nzT = (() => { const N = 256, d = new Uint8Array(N * N * 4), oct = [[24, 1], [80, 1], [32, 1], [32, 1]]; for (let c = 0; c < 4; c++) { const G = oct[c][0]; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const u = x / N * G, w = y / N * G, i = Math.floor(u), j = Math.floor(w), f = ios(u - i), g = ios(w - j), h = (a, b) => hash((a % G) + c * 1000, b % G); d[(y * N + x) * 4 + c] = 255 * lerp(lerp(h(i, j), h(i + 1, j), f), lerp(h(i, j + 1), h(i + 1, j + 1), f), g); } }
  const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, N, N, 0, gl.RGBA, gl.UNSIGNED_BYTE, d); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_NEAREST); return t; })();
let ENV = {};
function pass(cam, env) {
  const r = viewRect(cam), { vp, eye } = camMat(cam), sm = lightMat(r);
  gl.bindBuffer(gl.ARRAY_BUFFER, ibuf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, buf, 0, cnt * STR); gl.bindVertexArray(vao);
  gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.disable(gl.BLEND);
  gl.bindFramebuffer(gl.FRAMEBUFFER, shF); gl.viewport(0, 0, SMW, SMH); gl.clear(gl.DEPTH_BUFFER_BIT); gl.useProgram(pS); gl.uniformMatrix4fv(pS.u.uSM, false, sm); gl.drawElementsInstanced(gl.TRIANGLES, mesh.s, gl.UNSIGNED_SHORT, mesh.n * 2, cnt);
  gl.bindFramebuffer(gl.FRAMEBUFFER, msF); gl.viewport(0, 0, W, H); gl.clearColor(.1, .15, .4, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, nzT); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, shT); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, atT);
  gl.useProgram(pT); gl.uniformMatrix4fv(pT.u.uVP, false, vp); gl.uniformMatrix4fv(pT.u.uSM, false, sm); gl.uniform1i(pT.u.uAt, 0); gl.uniform1i(pT.u.uSh, 1); gl.uniform1i(pT.u.uNz, 2); gl.uniform3fv(pT.u.uEye, eye); gl.uniform3fv(pT.u.uL, Ldir); gl.uniform4fv(pT.u.uSweep, env.sweep); gl.uniform3fv(pT.u.uAmbN, env.amb); gl.uniform1f(pT.u.uSunK, env.sun);
  gl.enable(gl.CULL_FACE); gl.cullFace(CULL); gl.drawElementsInstanced(gl.TRIANGLES, mesh.n, gl.UNSIGNED_SHORT, 0, cnt); gl.disable(gl.CULL_FACE);
  gl.useProgram(pG); gl.uniformMatrix4fv(pG.u.uVP, false, vp); gl.uniformMatrix4fv(pG.u.uSM, false, sm); gl.uniform4f(pG.u.uR, r[0] - 900, r[1] - 700, r[2] + 900, r[3] + 700); gl.uniform1i(pG.u.uSh, 1); gl.uniform1i(pG.u.uNz, 2); gl.uniform4fv(pG.u.uWv, env.waves); gl.uniform3fv(pG.u.uGd, env.gd); gl.uniform3fv(pG.u.uGn, env.gn); gl.uniform3fv(pG.u.uAmbN, env.amb); gl.uniform1f(pG.u.uSunK, env.sun); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  gl.bindFramebuffer(gl.READ_FRAMEBUFFER, msF); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, res.f); gl.blitFramebuffer(0, 0, W, H, 0, 0, W, H, gl.COLOR_BUFFER_BIT, gl.NEAREST);
}
function quad(p, t, f, w, h) { gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.viewport(0, 0, w, h); gl.useProgram(p); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(p.u.uT, 0); }
function finish(src, env) {
  gl.disable(gl.DEPTH_TEST);
  quad(pB, src, fb1, BW, BH); gl.uniform2f(pB.u.uD, 1.6 / BW, 0); gl.uniform1f(pB.u.uTh, .95); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  quad(pB, b1, fb2, BW, BH); gl.uniform2f(pB.u.uD, 0, 1.6 / BH); gl.uniform1f(pB.u.uTh, 0); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  quad(pF, src, null, W, H); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, b2); gl.uniform1i(pF.u.uBl, 1); gl.uniform1f(pF.u.uGlow, env.glow); gl.uniform1f(pF.u.uVig, env.vig); gl.uniform1f(pF.u.uFade, env.fade); gl.uniform3fv(pF.u.uFc, env.fc); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.activeTexture(gl.TEXTURE0);
}
// scene(t) remplit les tesselles et renvoie {cam, env} ; K sous-images = flou de mouvement
function renderFrame(t, scene, K = 1, shutter = .5 / 30) {
  let last;
  if (K <= 1) { cnt = 0; last = scene(t); pass(last.cam, last.env); finish(res.t, last.env); return cnt; }
  gl.bindFramebuffer(gl.FRAMEBUFFER, acc.f); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
  for (let k = 0; k < K; k++) { cnt = 0; last = scene(t + (k / K - .5) * shutter); pass(last.cam, last.env); gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); quad(pA, res.t, acc.f, W, H); gl.uniform1f(pA.u.uK, 1 / K); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.disable(gl.BLEND); }
  finish(acc.t, last.env); return cnt;
}
