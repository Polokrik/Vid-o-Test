// Cathédrale : ni modèle ni texture, une seule formule. Des tunnels en ogive traversent la pierre, puis d'autres plus petits, cinq fois de suite.
// L'espace se répète : après deux travées et un quart de tour, la caméra est revenue au départ. Le plafond est devenu un mur, puis le sol.
var FILM = (() => {
  const D = 14, L = 1080, HA = 1920;
  const FS = `#version 300 es
precision highp float; out vec4 o; uniform vec2 R; uniform float T;
#define TAU 6.2831853
#define PI 3.14159265
vec4 G;                                     // distance signée aux tunnels de chaque échelle, pour poser l'or et le lapis
float ogive(vec2 a){ a = abs(a); return pow(pow(a.x, 1.5) + pow(a.y, 1.5), .66667); }
float croix(vec3 p){ return min(min(ogive(p.xy), ogive(p.yz)), ogive(p.zx)); }
float carte(vec3 p){ float d = -1e3, s = 1.; for (int i = 0; i < 4; i++) { vec3 a = mod(p * s + 1., 2.) - 1.; float c = (croix(a) - (i == 0 ? .54 : i == 1 ? .47 : i == 2 ? .34 : .17)) / s; G[i] = c; d = max(d, -c); s *= i == 0 ? 4. : 3.; } return d * .82; }
vec3 norm(vec3 p, float e){ vec2 h = vec2(e, 0); return normalize(vec3(carte(p + h.xyy) - carte(p - h.xyy), carte(p + h.yxy) - carte(p - h.yxy), carte(p + h.yyx) - carte(p - h.yyx)) + 1e-9); }   // centrées : un quart de tour ne change rien
vec3 chemin(float z){ float a = z * PI - (z - .35) / 4. * TAU / 4.; return vec3(.13 * sin(a), .13 * cos(a), z); }          // le détour pivote avec la caméra
vec3 ciel(vec3 r){ return vec3(.03, .035, .12); }
float trait(float x, float a, float e){ return smoothstep(e, e * .4, abs(x - a)); }
vec3 eclaire(vec3 ro, vec3 rd, float t, vec3 lum, float px, out vec3 N, out float met){
  vec3 p = ro + rd * t; carte(p); vec4 g = G; N = norm(p, max(px * t * .7, 3e-4));
  float w = max(px * t, .0012), or_ = max(max(trait(g.y, .017, max(.011, w)), trait(g.y, .046, max(.0035, w))), trait(g.z, .0062, max(.0036, w))), la = trait(g.w, .003, max(.0022, w)); float fond = smoothstep(.0, -.05, g.y), fin = smoothstep(.0, -.010, g.z);
  vec3 pierre = mix(vec3(.022, .085, .36), vec3(.13, .035, .20), .5 + .5 * sin(p.z * PI)); vec3 m = mix(pierre, vec3(.02, .26, .36), fond); m = mix(m, vec3(.55, .42, .30), la * .35); met = or_; m = mix(m, vec3(.95, .52, .12), or_);
  float ao = 1., k = .012; for (int i = 0; i < 5; i++) { ao -= max(0., k - carte(p + N * k)) * (1.9 / (1. + float(i) * 1.1)) / k * .42; k *= 2.1; } ao = clamp(ao, .04, 1.);
  vec3 l = lum - p; float dl = length(l); l /= dl; float sh = 1., s = .012; for (int i = 0; i < 28; i++) { float h = carte(p + N * .003 + l * s); sh = min(sh, 11. * h / s); s += clamp(h, .008, .12); if (sh < .02 || s > dl) break; } sh = clamp(sh, 0., 1.);
  vec3 la_ = vec3(1., .74, .46) * 1.5 / (.12 + 2.2 * dl * dl); float dif = max(dot(N, l), 0.), sp = pow(max(dot(reflect(rd, N), l), 0.), mix(14., 46., or_));
  vec3 c = m * la_ * (dif * sh + .07 * ao) * (1. - .45 * or_) + mix(vec3(.25), vec3(1., .72, .32), or_) * la_ * sp * sh * mix(.30, 1.5, or_);
  // lumière du jour bleutée venue des croisées, et braises au fond des petites niches
  vec3 a = mod(p + 1., 2.) - 1.; c += m * ao * (vec3(.26, .46, .90) * .62 * exp(-1.6 * dot(a, a)) * (.6 + .4 * dot(N, -normalize(a + 1e-3))) + vec3(.10, .10, .20)); c += vec3(1., .40, .08) * fin * .85 * (.75 + .25 * sin(T * TAU / 14. * 9. + (abs(a.x) + abs(a.y)) * 17. + abs(a.z) * 11.)); c += vec3(1., .62, .22) * or_ * ao * .20; return c; }
float marche(vec3 ro, vec3 rd, float px, float tm, int n, vec3 lum, inout float g){ float t = .004; for (int i = 0; i < n; i++) { vec3 p = ro + rd * t; float d = carte(p); vec3 l = p - lum; g += min(d, .06) / (1. + 700. * dot(l, l)); if (d < px * t * .55) break; t += d; if (t > tm) break; } return t; }
void main(){
  float u = T / 14., z0 = u * 4. + .35; vec2 q = (2. * gl_FragCoord.xy - R) / R.x; float px = 1.5 / R.x;
  vec3 ro = chemin(z0), ta = chemin(z0 + .9) * vec3(.3, .3, 1.), w = normalize(ta - ro); float a = u * TAU / 4. + .10 * sin(u * TAU * 2.); vec3 up = vec3(-sin(a), cos(a), 0.), x = normalize(cross(w, up)), y = cross(x, w); vec3 rd = normalize(q.x * x + q.y * y + .92 * w);
  vec2 m2 = .24 * vec2(sin(u * TAU * 3.), cos(u * TAU * 3. + 1.)); float b = u * TAU / 4.; vec3 lum = vec3(m2.x * cos(b) - m2.y * sin(b), m2.x * sin(b) + m2.y * cos(b), z0 + .95 + .15 * sin(u * TAU * 2.)); float g = 0., t = marche(ro, rd, px, 14., 130, lum, g); vec3 col = ciel(rd) * .6;
  if (t < 14.) { vec3 N; float met; col = eclaire(ro, rd, t, lum, px, N, met); float fr = pow(clamp(1. + dot(rd, N), 0., 1.), 4.); float k = max(met * .55, .05 + .5 * fr); if (k > .06 && t < 5.) { vec3 p = ro + rd * t + N * .004, r = reflect(rd, N); float g2 = 0., t2 = marche(p, r, px * 5., 3., 34, lum, g2); vec3 N2; float m2; vec3 c2 = t2 < 3. ? eclaire(p, r, t2, lum, px * 5., N2, m2) : ciel(r); col += mix(vec3(.8), vec3(1., .66, .26), met) * c2 * k; } }
  col = mix(vec3(.030, .035, .12), col, exp(-.045 * t * t)); col += vec3(1., .60, .24) * g * 1.7;
  vec3 v = lum - ro; float s = dot(v, rd), fl = length(v - rd * s); if (s > 0. && length(v) < t) { col += vec3(1., .9, .7) * smoothstep(.020, .008, fl) * 3.; col += vec3(1., .62, .25) * .0011 / (fl * fl + .0014); }
  col *= 1.15; col = (col * (2.51 * col + .03)) / (col * (2.43 * col + .59) + .14); col = pow(clamp(col, 0., 1.), vec3(1. / 2.2)); col *= 1. - .055 * dot(q, q); o = vec4(col, 1);
}`;
  let gl, U; function init() { const k = document.createElement('canvas'); k.width = L; k.height = HA; gl = k.getContext('webgl2', { preserveDrawingBuffer: true }); const P = gl.createProgram(); for (const [g, s] of [[gl.VERTEX_SHADER, '#version 300 es\nin vec2 p; void main(){ gl_Position = vec4(p, 0, 1); }'], [gl.FRAGMENT_SHADER, FS]]) { const x = gl.createShader(g); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(x)); gl.attachShader(P, x); } gl.linkProgram(P); gl.useProgram(P); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); U = n => gl.getUniformLocation(P, n); }
  return { D, draw(c, t) { if (!gl) init(); const e = window.ECHELLE || .75; if (gl.canvas.width !== Math.round(L * e)) { gl.canvas.width = Math.round(L * e); gl.canvas.height = Math.round(HA * e); } gl.viewport(0, 0, gl.canvas.width, gl.canvas.height); gl.uniform2f(U('R'), gl.canvas.width, gl.canvas.height); gl.uniform1f(U('T'), t); gl.drawArrays(gl.TRIANGLES, 0, 3); c.imageSmoothingQuality = 'high'; c.drawImage(gl.canvas, 0, 0, W, H); } };
})();
