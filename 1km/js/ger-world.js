/* Ger District 3D — fixed surroundings (land, Tuul, mountain, forest, road, apartments), the district, mountain runoff */
(function () {
  'use strict';
  if (!window.GER || !window.GER.height) return;
  const T = THREE, G = window.GER, smooth = G.smooth, lerp = G.lerp;
  const X0 = -112, X1 = 112, ROAD = 6, ALLEY = 4.5;

  /* ---------- Plot rows: from the road (south) toward the river (north) ---------- */
  function layout(rnd) {
    const plots = [], roads = [], alleys = [];
    let zS = 52, row = 0;
    for (;;) {
      let zN = zS - G.range(rnd, 19, 25), last = false;
      if (zN < -78) { if (zS + 78 < 13) break; zN = -78; last = true; }
      roads.push({ z0: zS, z1: zS + ROAD, x0: X0 - 6, x1: X1 + 6, row });
      let x = X0 + rnd() * 8, since = 0;
      const xEnd = X1 - rnd() * 8;
      while (x < xEnd - 13) {
        if ((since >= 3 && rnd() < 0.45) || since >= 5) {
          alleys.push({ x0: x, x1: x + ALLEY, z0: zN - ROAD, z1: zS, row });
          x += ALLEY; since = 0; continue;
        }
        const w = Math.min(G.range(rnd, 15, 27), xEnd - x);
        if (w < 13) break;
        if (rnd() > 0.05) plots.push({ x0: x, x1: x + w, z0: zN + rnd() * 1.6, z1: zS - rnd() * 1.6, row });
        x += w; since++;
      }
      zS = zN - ROAD; row++;
      if (last) break;
    }
    const pickPlot = (f) => { const i = plots.findIndex((p) => !p.kind && f(p)); if (i >= 0) plots[i].kind = 'x'; return i; };
    const cxOf = (p) => (p.x0 + p.x1) / 2;
    const market = pickPlot((p) => p.row === 0 && p.x1 - p.x0 > 22 && Math.abs(cxOf(p) + 20) < 50);
    const court = pickPlot((p) => p.row === 2 && p.x1 - p.x0 > 19);
    const kiosk = pickPlot((p) => p.row === 1 && p.x1 - p.x0 > 16 && Math.abs(cxOf(p)) < 60);
    const shop = pickPlot((p) => p.row === 3 && p.x1 - p.x0 > 15);
    [[market, 'market'], [court, 'court'], [kiosk, 'kiosk'], [shop, 'shop']].forEach(([i, k]) => { if (i >= 0) plots[i].kind = k; });
    return { plots, roads, alleys };
  }

  /* ---------- Ground colours ---------- */
  const CZ = {};
  const cz = (k, s, w) => { CZ[k] = [new T.Color(s), new T.Color(w)]; };
  cz('asphalt', 0x56595d, 0x6a6c6e); cz('road', 0xa8916e, 0x928370); cz('yard', 0x9e8766, 0xc0b8aa);
  cz('site', 0x8f9358, 0xe0ddd6); cz('channel', 0x9a968c, 0xb8b4ac); cz('bluff', 0x9c8f66, 0xd8d4cc);
  cz('land', 0x929a5c, 0xe4e1da); cz('meadow', 0x86a04e, 0xe0ded7); cz('gravel', 0xb6ad9a, 0xd4d0c8); cz('sand', 0xc2b089, 0xdbd6cc);
  cz('mountain', 0x88994f, 0xeeeff0); cz('alpine', 0xa6a564, 0xf6f7f7); cz('forest', 0x2b4526, 0x6c6e66); cz('rock', 0x8d877b, 0x96938c);
  cz('thicket', 0x4f6b33, 0x8a6a58); cz('scar', 0x6f8a45, 0xd2cfc6);
  const DRY = new T.Color(0xaca06e), MUD = new T.Color(0x94846e);
  const DEEP = new T.Color(0x2b4744), DEEP_W = new T.Color(0x8fa3a8), BANK = new T.Color(0x7b6447);

  function zoneAt(L, x, z) {
    const zb = G.zB(x);
    if (z >= zb) {
      if (z < zb + 7) return 'bluff';
      if (z >= 58.5 && z <= 66.5) return 'asphalt';
      if (z > 66.8) {
        if (z > G.zM(x)) return 'mountain';
        if (Math.abs(x - G.gullyX(G.gullyK(x), z)) < 2.6 && z > 68.5) return 'channel';
        return 'site';
      }
      if (L && Math.abs(x) < 125) {
        for (const p of L.plots) if (x >= p.x0 && x <= p.x1 && z >= p.z0 && z <= p.z1) return p.kind === 'market' ? 'asphalt' : 'yard';
        for (const r of L.roads) if (z >= r.z0 && z <= r.z1 && x >= r.x0 && x <= r.x1) return 'road';
        for (const a of L.alleys) if (x >= a.x0 && x <= a.x1 && z >= a.z0 && z <= a.z1) return 'road';
      }
      return 'land';
    }
    const zr = G.zR(x), hw = G.hwR(x);
    if (z > zr - hw && z < zr + hw) return 'gravel';
    if (Math.abs(z - (zr + hw)) < 4 || Math.abs(z - (zr - hw)) < 4) return 'sand';
    return 'meadow';
  }
  const thicketMask = (x, z) => smooth(0.5, 0.62, G.fbm(x * 0.02 + 11, z * 0.025));
  function paint(L, x, z, h, ny, s, w) {
    const zone = zoneAt(L, x, z), j = G.hash01(x, z);
    if (zone === 'mountain') {
      const fm = G.forestMask(x, z, h), al = smooth(150, 220, h), rk = smooth(0.86, 0.64, ny);
      s.copy(CZ.mountain[0]).lerp(CZ.alpine[0], al).lerp(CZ.forest[0], fm).lerp(CZ.rock[0], rk * 0.85);
      w.copy(CZ.mountain[1]).lerp(CZ.forest[1], fm * 0.85).lerp(CZ.rock[1], rk * 0.6);
    } else {
      s.copy(CZ[zone][0]); w.copy(CZ[zone][1]);
      if (zone === 'land' || zone === 'meadow' || zone === 'site') {
        const lf = 0.5 + 0.5 * Math.sin(x * 0.07 + Math.sin(z * 0.05) * 2) * Math.cos(z * 0.06 - x * 0.02);
        s.lerp(DRY, lf * (zone === 'meadow' ? 0.45 : 0.7));
        w.lerp(MUD, Math.max(0, lf - 0.55) * 1.2);
        s.lerp(CZ.rock[0], smooth(0.92, 0.78, ny) * 0.6);
      }
      if (zone === 'meadow') {
        const sc = G.oldChannel(x, z), th = thicketMask(x, z);
        s.lerp(CZ.scar[0], sc * 0.7).lerp(CZ.thicket[0], th * 0.8);
        w.lerp(CZ.scar[1], sc * 0.5).lerp(CZ.thicket[1], th * 0.6);
      }
      if (zone === 'yard') w.lerp(MUD, j * 0.35);
      if (zone === 'gravel' || zone === 'sand') {
        if (h < 0) { const dp = smooth(0, 1.3, -h); s.lerp(DEEP, dp); w.lerp(DEEP_W, dp * 0.5); }
        else if (h < 0.35) s.multiplyScalar(0.8);
        const cut = smooth(0.85, 0.55, ny); s.lerp(BANK, cut); w.lerp(BANK, cut * 0.6);
      }
    }
    const v = 1.0 + j * 0.1;
    s.multiplyScalar(v); w.multiplyScalar(v);
  }

  /* ---------- Terrain mesh: dense grid in the middle, sparser at the edges ---------- */
  function axis(f0, f1, lo, hi, step, grow, cap) {
    const mid = [];
    for (let v = f0; v < f1 + 1e-6; v += step) mid.push(v);
    const hiA = [], loA = [];
    let s = step, v = mid[mid.length - 1];
    while (v < hi) { s = Math.min(cap, s * grow); v = Math.min(hi, v + s); hiA.push(v); }
    s = step; v = f0;
    while (v > lo) { s = Math.min(cap, s * grow); v = Math.max(lo, v - s); loA.push(v); }
    return loA.reverse().concat(mid, hiA);
  }
  const _s = new T.Color(), _w = new T.Color();
  function terrain() {
    const xs = axis(-250, 250, -1200, 1200, G.Q.step, 1.06, 26);
    const zs = axis(-260, 140, -900, 1000, G.Q.step, 1.06, 16);
    const nx = xs.length, nz = zs.length, n = nx * nz;
    const pos = new Float32Array(n * 3), uv = new Float32Array(n * 2);
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
      const k = j * nx + i, x = xs[i], z = zs[j];
      pos[k * 3] = x; pos[k * 3 + 1] = G.height(x, z); pos[k * 3 + 2] = z;
      uv[k * 2] = x / 7; uv[k * 2 + 1] = -z / 7;
    }
    const idx = new Uint32Array((nx - 1) * (nz - 1) * 6);
    let t = 0;
    for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) {
      const a = j * nx + i, b = a + 1, c = a + nx, d = c + 1;
      idx[t++] = a; idx[t++] = c; idx[t++] = b; idx[t++] = b; idx[t++] = c; idx[t++] = d;
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.BufferAttribute(pos, 3));
    geo.setAttribute('uv', new T.BufferAttribute(uv, 2));
    geo.setIndex(new T.BufferAttribute(idx, 1));
    geo.computeVertexNormals();
    const nrm = geo.attributes.normal.array, sum = new Float32Array(n * 3), win = new Float32Array(n * 3), ger = [];
    for (let k = 0; k < n; k++) {
      const x = pos[k * 3], h = pos[k * 3 + 1], z = pos[k * 3 + 2];
      if (Math.abs(x) < 126 && z > -92 && z < 58.6) ger.push(k);
      paint(null, x, z, h, nrm[k * 3 + 1], _s, _w);
      sum[k * 3] = _s.r; sum[k * 3 + 1] = _s.g; sum[k * 3 + 2] = _s.b;
      win[k * 3] = _w.r; win[k * 3 + 1] = _w.g; win[k * 3 + 2] = _w.b;
    }
    geo.setAttribute('color', new T.BufferAttribute(new Float32Array(sum), 3));
    const mesh = new T.Mesh(geo, new T.MeshLambertMaterial({ vertexColors: true, map: G.detailTex }));
    mesh.receiveShadow = true;
    mesh.userData = { sum, win, ger: Int32Array.from(ger) };
    return mesh;
  }
  G.recolor = function (mesh, L) {
    const u = mesh.userData, pos = mesh.geometry.attributes.position.array, nrm = mesh.geometry.attributes.normal.array;
    for (let i = 0; i < u.ger.length; i++) {
      const k = u.ger[i];
      paint(L, pos[k * 3], pos[k * 3 + 2], pos[k * 3 + 1], nrm[k * 3 + 1], _s, _w);
      u.sum[k * 3] = _s.r; u.sum[k * 3 + 1] = _s.g; u.sum[k * 3 + 2] = _s.b;
      u.win[k * 3] = _w.r; u.win[k * 3 + 1] = _w.g; u.win[k * 3 + 2] = _w.b;
    }
  };

  /* ---------- Forest (larch, pine) and willows ---------- */
  function instanced(list, geo, mat, sx, sy, shadow) {
    const mesh = new T.InstancedMesh(geo, mat, Math.max(1, list.length)), o = new T.Object3D(), c = new T.Color();
    list.forEach((p, i) => {
      const s = 0.75 + p[3] * 0.6;
      o.position.set(p[0], p[1] + (p[4] || 0), p[2]);
      o.scale.set(sx * s, sy * s, sx * s);
      o.rotation.set(0, p[3] * 6.28, 0);
      o.updateMatrix();
      mesh.setMatrixAt(i, o.matrix);
      c.setScalar(0.8 + p[3] * 0.35);
      mesh.setColorAt(i, c);
    });
    mesh.count = list.length;
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.castShadow = !!shadow; mesh.receiveShadow = !!shadow;
    return mesh;
  }
  function forest() {
    const rnd = G.rng(9137), larch = [], pine = [];
    for (let i = 0; i < 70000 && larch.length + pine.length < G.Q.trees; i++) {
      const x = G.range(rnd, -800, 800), z = G.zM(x) + 4 + rnd() * 450;
      const h = G.height(x, z);
      if (rnd() > G.forestMask(x, z, h)) continue;
      (rnd() < 0.25 ? pine : larch).push([x, h - 0.5, z, rnd()]);
    }
    const lg = new T.ConeGeometry(1, 1, 6, 1); lg.translate(0, 0.5, 0);
    const pg = new T.ConeGeometry(1, 1, 7, 1); pg.translate(0, 0.5, 0);
    const larchMat = new T.MeshLambertMaterial({ color: 0x5c7f3e }), pineMat = new T.MeshLambertMaterial({ color: 0x2c4a30 });
    return { larch: instanced(larch, lg, larchMat, 2.9, 17), pine: instanced(pine, pg, pineMat, 3.7, 14), larchMat, pineMat };
  }
  function willows() {
    const rnd = G.rng(4242), pts = [];
    for (let i = 0; i < 60000 && pts.length < G.Q.willows; i++) {
      const x = G.range(rnd, -700, 700), z = G.range(rnd, G.zR(x) - G.hwR(x) - 60, G.zB(x) - 3);
      const h = G.height(x, z);
      if (h < 0.3) continue;
      const inBelt = Math.abs(z - G.zR(x)) < G.hwR(x);
      const p = inBelt ? 0.12 : thicketMask(x, z) * 0.9 + 0.02;
      if (rnd() > p) continue;
      pts.push([x, h, z, rnd(), 0.5]);
    }
    const geo = new T.SphereGeometry(1, 7, 5);
    geo.scale(1, 0.75, 1);
    const mat = new T.MeshLambertMaterial({ color: 0x7a9448 });
    return { mesh: instanced(pts, geo, mat, 2.0, 2.0, true), mat };
  }

  /* ---------- Tuul water (channel and flood level share one plane) ---------- */
  const NOISE_GLSL = [
    'float hh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }',
    'float nn(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);',
    '  return mix(mix(hh(i), hh(i + vec2(1.0, 0.0)), u.x), mix(hh(i + vec2(0.0, 1.0)), hh(i + vec2(1.0, 1.0)), u.x), u.y); }',
  ].join('\n');
  const WATER_FS = [
    'uniform float uTime; uniform float uFlow; uniform float uAmp;',
    'uniform vec3 uDeep; uniform vec3 uSky; uniform vec3 uSkyTop; uniform vec3 uSunDir; uniform vec3 uSunCol;',
    'uniform float uLight; uniform float uMud; uniform float uIce; uniform float uOpacity;',
    'uniform vec3 uFogColor; uniform float uFogDensity; uniform vec3 uOut[5]; uniform float uPlume;',
    'varying vec3 vW;',
    NOISE_GLSL,
    'float wave(vec2 q){ float t = uTime;',
    '  return nn(q * vec2(0.09, 0.16) + vec2(t * 0.05 * uFlow, 0.0)) * 0.55',
    '       + nn(q * vec2(0.3, 0.45) + vec2(t * 0.16 * uFlow, t * 0.03)) * 0.3',
    '       + nn(q * vec2(0.9, 1.1) + vec2(t * 0.35 * uFlow, -t * 0.05)) * 0.15; }',
    'void main(){',
    '  vec2 q = vW.xz; float e = 0.35;',
    '  float dist = length(vW - cameraPosition), fade = 1.0 / (1.0 + dist / 110.0);',
    '  float h0 = wave(q), hx = wave(q + vec2(e, 0.0)), hz = wave(q + vec2(0.0, e));',
    '  float a = uAmp * fade;',
    '  vec3 n = normalize(vec3(-(hx - h0) / e * a, 1.0, -(hz - h0) / e * a));',
    '  vec3 v = normalize(cameraPosition - vW);',
    '  float fr = 0.03 + 0.97 * pow(1.0 - max(dot(n, v), 0.0), 5.0);',
    '  vec3 r = reflect(-v, n);',
    '  vec3 sky = mix(uSky, uSkyTop, smoothstep(0.0, 0.5, r.y));',
    '  vec3 base = mix(uDeep, vec3(0.53, 0.42, 0.29), uMud) * uLight;',
    '  vec3 col = mix(base, sky, fr * mix(0.85, 0.6, uMud));',
    '  float sp = pow(max(dot(r, normalize(uSunDir)), 0.0), mix(180.0, 70.0, uMud));',
    '  col += uSunCol * sp * 0.8 * (1.0 - uIce);',
    '  float fo = smoothstep(0.62, 0.88, nn(vec2((q.x + uTime * 2.2) * 0.12, q.y * 0.7))) * smoothstep(0.5, 0.72, h0) * fade * 1.6;',
    '  col = mix(col, vec3(0.8, 0.72, 0.6) * uLight, clamp(fo, 0.0, 1.0) * uMud * 0.35);',
    '  float crack = smoothstep(0.025, 0.0, abs(nn(q * 0.08) - 0.5));',
    '  vec3 ice = mix(vec3(0.8, 0.86, 0.9), vec3(0.94, 0.96, 0.97), nn(q * 0.03)) * uLight * (1.0 - crack * 0.12);',
    '  float rf = smoothstep(0.72, 0.95, nn(vec2(q.x * 0.035 + uTime * 0.35 * uFlow, q.y * 0.8))) * fade * (1.0 - uMud);',
    '  col = mix(col, vec3(0.86, 0.92, 0.94) * uLight, rf * 0.3);',
    '  col = mix(col, mix(ice, sky, fr * 0.3), uIce);',
    '  float pl = 0.0;',
    '  for (int i = 0; i < 5; i++) {',
    '    float dx = uOut[i].x - vW.x, dz = vW.z - uOut[i].y, wd = 5.0 + max(dx, 0.0) * 0.12;',
    '    pl += uOut[i].z * smoothstep(-6.0, 8.0, dx) * exp(-max(dx, 0.0) / 260.0) * exp(-dz * dz / (2.0 * wd * wd));',
    '  }',
    '  float swl = 0.55 + 0.45 * nn(vec2(vW.x * 0.05 + uTime * 0.6, vW.z * 0.2));',
    '  col += vec3(0.2, 1.0, 0.55) * min(pl, 1.2) * swl * uPlume * 0.8 * (1.0 - uIce);',
    '  float f = 1.0 - exp(-pow(uFogDensity * dist, 2.0));',
    '  gl_FragColor = vec4(mix(col, uFogColor, f), uOpacity);',
    '}',
  ].join('\n');
  function water() {
    const geo = new T.PlaneGeometry(2400, 470, 1, 1);
    geo.rotateX(-Math.PI / 2); geo.translate(0, 0, -215);
    const mat = new T.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 }, uFlow: { value: 1 }, uAmp: { value: 0.35 },
        uDeep: { value: new T.Color(0x2f5a63) }, uSky: { value: new T.Color() }, uSkyTop: { value: new T.Color() },
        uSunDir: { value: new T.Vector3(0.4, 0.7, 0.5) }, uSunCol: { value: new T.Color() },
        uLight: { value: 1 }, uMud: { value: 0 }, uIce: { value: 0 }, uOpacity: { value: 0.88 },
        uFogColor: { value: new T.Color() }, uFogDensity: { value: 0.0012 },
        uOut: { value: [0, 1, 2, 3, 4].map(() => new T.Vector3()) }, uPlume: { value: 0 },
      },
      vertexShader: 'varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
      fragmentShader: WATER_FS,
      transparent: true,
    });
    const m = new T.Mesh(geo, mat);
    m.renderOrder = 1;
    return m;
  }

  /* ---------- Rain ---------- */
  function rain() {
    const N = 8000, pos = new Float32Array(N * 6), end = new Float32Array(N * 2);
    for (let i = 0; i < N; i++) {
      const x = Math.random() * 2 - 1, y = Math.random() * 2 - 1, z = Math.random() * 2 - 1;
      pos.set([x, y, z, x, y, z], i * 6);
      end[i * 2 + 1] = 1;
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.BufferAttribute(pos, 3));
    geo.setAttribute('aEnd', new T.BufferAttribute(end, 1));
    const mat = new T.ShaderMaterial({
      uniforms: { uTime: { value: 0 }, uCenter: { value: new T.Vector3() }, uSize: { value: new T.Vector3(240, 130, 240) }, uAmt: { value: 0 }, uColor: { value: new T.Color(0xd8dde2) } },
      vertexShader: [
        'attribute float aEnd; uniform float uTime; uniform vec3 uCenter; uniform vec3 uSize; uniform float uAmt; varying float vA;',
        'void main(){',
        '  vec3 h = uSize * 0.5; vec3 b = position * h; vec3 p;',
        '  p.xz = uCenter.xz + mod(b.xz - uCenter.xz + h.xz, uSize.xz) - h.xz;',
        '  p.y = uCenter.y + mod(b.y - uTime * 34.0 + h.y, uSize.y) - h.y;',
        '  p.y += aEnd * 1.7; p.x += aEnd * 0.35;',
        '  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);',
        '  vA = uAmt * mix(0.04, 0.3, aEnd) * step(fract(position.x * 37.0 + position.z * 11.0), uAmt * 0.85 + 0.15);',
        '}',
      ].join('\n'),
      fragmentShader: 'uniform vec3 uColor; varying float vA; void main(){ gl_FragColor = vec4(uColor, vA); }',
      transparent: true, depthWrite: false,
    });
    const m = new T.LineSegments(geo, mat);
    m.frustumCulled = false; m.renderOrder = 3; m.visible = false;
    return m;
  }

  /* ---------- Night light pools ---------- */
  function glowMesh(list) {
    const geos = list.map((p) => { const g = new T.PlaneGeometry(p.r * 2, p.r * 2); g.rotateX(-Math.PI / 2); g.translate(p.x, p.y, p.z); return g; });
    const geo = G.merge(geos);
    geos.forEach((g) => g.dispose());
    const mat = new T.MeshBasicMaterial({ map: G.glowTex, transparent: true, blending: T.AdditiveBlending, depthWrite: false, opacity: 0 });
    const m = new T.Mesh(geo, mat);
    m.renderOrder = 0.5;
    return m;
  }

  /* ---------- Main road traffic ---------- */
  function traffic() {
    const rnd = G.rng(555), group = new T.Group(), cars = [];
    const keys = ['carSilver', 'carSilver', 'carWhite', 'carWhite', 'carDark', 'carRed', 'porter'];
    for (let lane = 0; lane < 2; lane++) {
      const dir = lane ? 1 : -1, speed = lane ? 13 : 11.5;
      for (let i = 0; i < 8; i++) {
        const B = new G.Batch(), g = new T.Group(), c = G.pick(rnd, keys), P = G.placer(B, 0, 0, 0, 0);
        if (c === 'porter') G.porterParts(P, rnd() < 0.6 ? 'porterBlue' : 'carWhite', true, rnd() < 0.5);
        else G.carParts(P, c, true);
        B.build(g);
        g.userData = { dir, speed };
        g.position.set(-420 + i * 105 + rnd() * 40, G.ROAD_Y + 0.02, dir > 0 ? 64.6 : 60.4);
        g.rotation.y = (dir * Math.PI) / 2;
        group.add(g); cars.push(g);
      }
    }
    return { group, cars };
  }

  /* ---------- Fixed surroundings ---------- */
  const nearGully = (x, z, m) => Math.abs(x - G.gullyX(G.gullyK(x), z)) < m;
  G.buildStatic = function () {
    const rnd = G.rng(77031), B = new G.Batch(), root = new T.Group(), own = [], night = [], glows = [];
    const RY = G.ROAD_Y + 0.025;

    for (let x = -900; x <= 900; x += 9) B.add('paint', G.box(3.6, 0.03, 0.16), x, RY, 62.5);
    for (const z of [58.95, 66.05]) B.add('paint', G.box(1800, 0.03, 0.14), 0, RY, z);
    for (let x = -396; x <= 396; x += 33) {
      if (nearGully(x, 67.6, 5)) continue;
      const g = G.streetLamp(B, x, 67.6, -1);
      glows.push({ x: g.x, y: RY + 0.03, z: g.z, r: g.r });
    }
    for (let x = -420; x <= 420; x += G.range(rnd, 9, 14)) {
      if (rnd() < 0.35 || nearGully(x, 70.5, 8)) continue;
      G.poplar(B, rnd, x, 70.4 + rnd());
    }
    G.GULLIES.forEach((k) => { G.culvert(B, G.gullyX(k, 62)); G.channel(B, k); });
    G.busStop(B, 22, 69.4, 1); G.busStop(B, -150, 56.6, -1); G.busStop(B, 125, 56.6, -1);

    [[-162, 86, 9, 0xe8dcc0], [-57, 84, 12, 0xe6d6c6], [47, 86, 16, 0xd3dce4], [152, 84, 12, 0xe3d6cf]].forEach(([x, z, f, c]) => {
      const m = G.block(x, z, f, c);
      night.push(m.userData.night); own.push.apply(own, m.userData.mats);
      root.add(m);
    });
    G.crane(B, 182, 104, 50);

    /* High-voltage line over the district */
    const hv = [];
    const towers = [-420, -140, 140, 420].map((x) => G.pylon(B, x, -22, 36));
    for (let i = 1; i < towers.length; i++) towers[i].forEach((b, j) => {
      const a = towers[i - 1][j];
      for (let q = 0; q < 24; q++) for (const t of [q / 24, (q + 1) / 24]) hv.push(lerp(a.x, b.x, t), lerp(a.y, b.y, t) - 9 * 4 * t * (1 - t), lerp(a.z, b.z, t));
    });
    const hvGeo = new T.BufferGeometry();
    hvGeo.setAttribute('position', new T.Float32BufferAttribute(hv, 3));
    const hvMat = new T.LineBasicMaterial({ color: 0x3a3c3e });
    own.push(hvMat);
    root.add(new T.LineSegments(hvGeo, hvMat));

    /* Concrete wall on the north side of the main road (gaps for channels and access) */
    for (let x = -200; x < 200; x += 4) {
      const cx = x + 2;
      if (G.GULLIES.some((k) => Math.abs(cx - G.gullyX(k, 58)) < 4.5) || Math.abs(cx + 59) < 4 || Math.abs(cx - 51) < 4) continue;
      B.add('concrete', G.box(4.05, 1.1, 0.35), cx, G.height(cx, 57.6) + 0.35, 57.9);
    }

    /* Driftwood on the gravel bars */
    for (let i = 0, n = 0; i < 4000 && n < 70; i++) {
      const x = G.range(rnd, -600, 600), z = G.zR(x) + (rnd() * 2 - 1) * G.hwR(x), h = G.height(x, z);
      if (h < 0.08 || h > 0.7) continue;
      const r = G.range(rnd, 0.12, 0.26);
      B.add('woodDark', G.cyl(r * 0.8, r, G.range(rnd, 2.5, 6.5), 6), x, h + r * 0.8, z, 0, rnd() * 3.14, Math.PI / 2);
      n++;
    }
    B.build(root);

    const ter = terrain();
    own.push(ter.material);
    root.add(ter);

    const fo = forest(), wi = willows();
    root.add(fo.larch, fo.pine, wi.mesh);
    own.push(fo.larchMat, fo.pineMat, wi.mat);

    const wa = water(), ra = rain(), gl = glowMesh(glows), tr = traffic();
    own.push(wa.material, ra.material, gl.material);
    root.add(wa, ra, gl, tr.group);

    const labels = [
      { text: 'Bogd Khan Mountain', x: -60, z: G.zM(-60) + 260, dy: 26 },
      { text: 'Tuul River', x: -160, z: G.zR(-160), dy: 6 },
      { text: 'Ger district', x: -30, z: -10, dy: 14 },
      { text: 'Main road', x: -230, z: 62.5, dy: 7 },
      { text: 'Apartments', x: 47, z: 86, dy: 54 },
    ].map((l) => ({ text: l.text, pos: new T.Vector3(l.x, G.height(l.x, l.z) + l.dy, l.z) }));

    return { root, terrain: ter, water: wa, rain: ra, glow: gl, traffic: tr.cars, night, own, labels, larchMat: fo.larchMat, willowMat: wi.mat };
  };

  /* ---------- Chimney smoke ---------- */
  const SMOKE_VS = [
    'attribute float aPhase; attribute float aSeed; attribute float aSummer;',
    'uniform float uTime; uniform float uWinter; uniform float uOn; uniform float uScale; uniform vec2 uWind;',
    'varying float vA; varying float vT;',
    'void main(){',
    '  float t = fract(uTime * (0.11 + aSeed * 0.04) + aPhase);',
    '  float on = uOn * max(uWinter, aSummer);',
    '  vec3 p = position;',
    '  float rise = mix(9.0, 4.5, uWinter);',
    '  float drift = mix(7.0, 20.0, uWinter);',
    '  p.y += rise * (1.0 - (1.0 - t) * (1.0 - t));',
    '  p.x += uWind.x * drift * t * t + sin(t * 7.0 + aSeed * 30.0) * 0.5 * t;',
    '  p.z += uWind.y * drift * t * t + cos(t * 6.0 + aSeed * 17.0) * 0.5 * t;',
    '  vec4 mv = modelViewMatrix * vec4(p, 1.0);',
    '  gl_Position = projectionMatrix * mv;',
    '  float size = mix(0.7, mix(4.0, 8.5, uWinter), t);',
    '  gl_PointSize = on > 0.001 ? size * uScale / -mv.z : 0.0;',
    '  vA = on * smoothstep(0.0, 0.07, t) * (1.0 - t) * mix(0.32, 0.5, uWinter);',
    '  vT = t;',
    '}',
  ].join('\n');
  const SMOKE_FS = [
    'uniform vec3 uColA; uniform vec3 uColB; varying float vA; varying float vT;',
    'void main(){',
    '  float d = length(gl_PointCoord - 0.5);',
    '  float a = (1.0 - smoothstep(0.05, 0.5, d)) * vA;',
    '  if (a < 0.004) discard;',
    '  gl_FragColor = vec4(mix(uColA, uColB, vT), a);',
    '}',
  ].join('\n');
  function smoke(chimneys) {
    const PER = 16, n = Math.max(1, chimneys.length * PER);
    const pos = new Float32Array(n * 3), ph = new Float32Array(n), sd = new Float32Array(n), su = new Float32Array(n);
    let k = 0;
    chimneys.forEach((c) => {
      const base = Math.random();
      for (let i = 0; i < PER; i++, k++) {
        pos[k * 3] = c.x; pos[k * 3 + 1] = c.y; pos[k * 3 + 2] = c.z;
        ph[k] = (base + i / PER) % 1; sd[k] = Math.random(); su[k] = c.summer ? 1 : 0;
      }
    });
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.BufferAttribute(pos, 3));
    geo.setAttribute('aPhase', new T.BufferAttribute(ph, 1));
    geo.setAttribute('aSeed', new T.BufferAttribute(sd, 1));
    geo.setAttribute('aSummer', new T.BufferAttribute(su, 1));
    const mat = new T.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 }, uWinter: { value: 0 }, uOn: { value: 1 }, uScale: { value: 500 },
        uWind: { value: new T.Vector2(0.85, -0.35) }, uColA: { value: new T.Color() }, uColB: { value: new T.Color() },
      },
      vertexShader: SMOKE_VS, fragmentShader: SMOKE_FS, transparent: true, depthWrite: false,
    });
    const pts = new T.Points(geo, mat);
    pts.frustumCulled = false; pts.renderOrder = 2;
    return pts;
  }

  /* ---------- Mountain runoff: gully → channel → road culvert → streets → Tuul ---------- */
  function streamPaths(L) {
    const paths = [];
    G.GULLIES.forEach((k) => {
      const pts = [];
      const top = G.zM(G.gullyX(k, 300)) + 230;
      for (let z = top; z > 70; z -= 3) {
        const x = G.gullyX(k, z);
        pts.push([x, z, z > G.zM(x) ? lerp(4.6, 2.2, smooth(G.zM(x), top, z)) : 3.4]);
      }
      let x = G.gullyX(k, 70);
      pts.push([x, 66.6, 3.8]);
      const marks = { road: pts.length };
      pts.push([x, 55, 3.4]);
      if (x > X0 - 6 && x < X1 + 6) {
        L.roads.forEach((road, i) => {
          const zr = road.z0 + 3;
          const al = L.alleys.filter((a) => a.row === road.row);
          let ax, zEnd;
          if (al.length) {
            const best = al.reduce((b, a) => (Math.abs((a.x0 + a.x1) / 2 - x) < Math.abs((b.x0 + b.x1) / 2 - x) ? a : b));
            ax = (best.x0 + best.x1) / 2; zEnd = best.z0 + 3;
          } else {
            ax = x < 0 ? X0 - 4 : X1 + 4;
            zEnd = L.roads[i + 1] ? L.roads[i + 1].z0 + 3 : zr - 22;
          }
          pts.push([x, zr, 3.3], [ax, zr, 3.3], [ax, zEnd, 3.0]);
          x = ax;
        });
      }
      marks.bluff = pts.length;
      const zb = G.zB(x), zr = G.zR(x) + G.hwR(x) * 0.55;
      pts.push([x, zb + 2, 2.8], [x + 4, zb - 8, 3.1], [x + 8, (zb + zr) / 2, 3.5], [x + 10, zr, 4.0]);
      paths.push({ pts, marks });
    });
    return paths;
  }
  const STREAM_VS = [
    'attribute float aSide; attribute vec2 aPerp; attribute float aW; attribute float aS; attribute float aV; attribute float aC;',
    'uniform float uAmt;',
    'varying float vS; varying float vV; varying float vSide; varying vec3 vW; varying float vC;',
    'void main(){',
    '  vC = aC;',
    '  float w = aW * (0.3 + 0.7 * uAmt);',
    '  vec3 p = position; p.xz += aPerp * aSide * w; p.y += 0.08 + 0.22 * uAmt;',
    '  vec4 wp = modelMatrix * vec4(p, 1.0); vW = wp.xyz;',
    '  vS = aS; vV = aV; vSide = aSide;',
    '  gl_Position = projectionMatrix * viewMatrix * wp;',
    '}',
  ].join('\n');
  const STREAM_FS = [
    'uniform float uTime; uniform float uAmt; uniform float uFront; uniform float uLight; uniform vec3 uSky;',
    'uniform vec3 uFogColor; uniform float uFogDensity; uniform float uGlow;',
    'varying float vS; varying float vV; varying float vSide; varying vec3 vW; varying float vC;',
    NOISE_GLSL,
    'void main(){',
    '  float front = smoothstep(uFront, uFront - 0.015, vS);',
    '  float a = front * min(1.0, uAmt * 1.6) * (1.0 - smoothstep(0.55, 1.0, abs(vSide)));',
    '  if (a < 0.01) discard;',
    '  float fl = nn(vec2(vSide * 2.0, vV * 0.35 - uTime * 2.6)) * 0.6 + nn(vec2(vSide * 5.0 + 3.0, vV * 1.1 - uTime * 4.5)) * 0.4;',
    '  vec3 col = mix(vec3(0.62, 0.49, 0.32), vec3(0.92, 0.87, 0.78), smoothstep(0.58, 0.88, fl) * 0.75) * uLight;',
    '  vec3 v = normalize(cameraPosition - vW);',
    '  col = mix(col, uSky, pow(1.0 - max(v.y, 0.0), 4.0) * 0.3);',
    '  float f = 1.0 - exp(-pow(uFogDensity * length(vW - cameraPosition), 2.0));',
    '  col = mix(col, uFogColor, f);',
    '  col += vec3(0.22, 1.0, 0.5) * uGlow * vC * (0.45 + 0.55 * fl) * 0.9;',
    '  gl_FragColor = vec4(col, a * 0.93);',
    '}',
  ].join('\n');
  function streams(paths, latrines) {
    const P = [], side = [], perp = [], wv = [], sv = [], vv = [], cv = [], idx = [], marks = { road: 0, bluff: 0 };
    const dense = [], carry = [], outlets = [];
    paths.forEach((path) => {
      const pts = [], src = path.pts;
      let markRoad = 0, markBluff = 0;
      for (let i = 0; i < src.length - 1; i++) {
        const a = src[i], b = src[i + 1], len = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.ceil(len / 1.5));
        if (i === path.marks.road) markRoad = pts.length;
        if (i === path.marks.bluff) markBluff = pts.length;
        for (let j = 0; j < n; j++) { const t = j / n; pts.push([lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)]); }
      }
      pts.push(src[src.length - 1]);
      const dist = [0];
      for (let i = 1; i < pts.length; i++) dist.push(dist[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
      const total = dist[dist.length - 1], base = P.length / 3;
      marks.road += dist[markRoad] / total / paths.length;
      marks.bluff += dist[markBluff] / total / paths.length;

      /* Street water picks up contamination from every latrine it passes */
      const seen = new Set(), cont = [], px = [], pz = [], ys = [];
      let cum = 0;
      pts.forEach((p, i) => {
        if (i >= markRoad && i < markBluff) {
          latrines.forEach((l, li) => { if (!seen.has(li) && Math.abs(l.x - p[0]) < 9 && Math.abs(l.z - p[1]) < 9) { seen.add(li); cum++; } });
        }
        cont.push(1 - Math.exp(-0.3 * cum));
      });
      pts.forEach((p, i) => {
        const q0 = pts[Math.max(0, i - 1)], q1 = pts[Math.min(pts.length - 1, i + 1)];
        let tx = q1[0] - q0[0], tz = q1[1] - q0[1];
        const l = Math.hypot(tx, tz) || 1; tx /= l; tz /= l;
        const y = G.height(p[0], p[1]), s = dist[i] / total;
        px.push(-tz); pz.push(tx); ys.push(y);
        for (const sd of [-1, 1]) { P.push(p[0], y, p[1]); side.push(sd); perp.push(-tz, tx); wv.push(p[2]); sv.push(s); vv.push(dist[i]); cv.push(cont[i]); }
        if (i) { const k = base + (i - 1) * 2; idx.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); }
        if (i >= markRoad && i < markBluff) dense.push([p[0], p[1], s]);
      });

      /* Contamination path: from the first latrine to the Tuul, then 140 m downstream */
      const last = pts[pts.length - 1], c0 = cont.findIndex((c) => c > 0.05);
      outlets.push([last[0], last[1], cont[cont.length - 1]]);
      if (c0 < 0) return;
      const cp = { x: [], z: [], y: [], s: [], d: [], px: [], pz: [], w: [], riv: 0 };
      let dd = 0;
      for (let i = c0; i < pts.length; i++) {
        if (i > c0) dd += dist[i] - dist[i - 1];
        cp.x.push(pts[i][0]); cp.z.push(pts[i][1]); cp.y.push(ys[i]); cp.s.push(dist[i] / total); cp.d.push(dd);
        cp.px.push(px[i]); cp.pz.push(pz[i]); cp.w.push(pts[i][2]);
      }
      cp.riv = cp.x.length;
      let ox = last[0], oz = last[1];
      for (let j = 1; j <= 16; j++) {
        const x = last[0] - j * 9, z = lerp(last[1], G.zR(x), j / 16);
        dd += Math.hypot(x - ox, z - oz); ox = x; oz = z;
        cp.x.push(x); cp.z.push(z); cp.y.push(0); cp.s.push(1); cp.d.push(dd); cp.px.push(0); cp.pz.push(1); cp.w.push(3 + j * 0.7);
      }
      carry.push(cp);
    });
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.Float32BufferAttribute(P, 3));
    geo.setAttribute('aSide', new T.Float32BufferAttribute(side, 1));
    geo.setAttribute('aPerp', new T.Float32BufferAttribute(perp, 2));
    geo.setAttribute('aW', new T.Float32BufferAttribute(wv, 1));
    geo.setAttribute('aS', new T.Float32BufferAttribute(sv, 1));
    geo.setAttribute('aV', new T.Float32BufferAttribute(vv, 1));
    geo.setAttribute('aC', new T.Float32BufferAttribute(cv, 1));
    geo.setIndex(idx);
    const mat = new T.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 }, uAmt: { value: 0 }, uFront: { value: 0 }, uLight: { value: 1 }, uSky: { value: new T.Color() },
        uFogColor: { value: new T.Color() }, uFogDensity: { value: 0.0012 }, uGlow: { value: 0 },
      },
      vertexShader: STREAM_VS, fragmentShader: STREAM_FS,
      transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, side: T.DoubleSide,
    });
    const m = new T.Mesh(geo, mat);
    m.frustumCulled = false; m.renderOrder = 1.5; m.visible = false;
    return { mesh: m, marks, dense, carry, outlets };
  }

  /* ---------- Pit latrine pollution: neon at night (visualization) ---------- */
  const NEON_FS = [
    'varying float vA; varying float vSeed;',
    'void main(){',
    '  float d = length(gl_PointCoord - 0.5);',
    '  float a = (1.0 - smoothstep(0.0, 0.5, d)) * vA;',
    '  if (a < 0.003) discard;',
    '  vec3 c = mix(vec3(0.3, 1.0, 0.45), vec3(0.25, 0.95, 1.0), step(0.72, vSeed));',
    '  gl_FragColor = vec4(c * 1.5, a);',
    '}',
  ].join('\n');
  const SEEP_VS = [
    'attribute vec3 aEnd; attribute float aSeed; attribute vec2 aLat;',
    'uniform float uTime; uniform float uGlow; uniform float uScale; uniform float uFlood;',
    'varying float vA; varying float vSeed;',
    'void main(){',
    '  float t = fract(uTime * (0.035 + aSeed * 0.03) + aSeed * 7.0);',
    '  float tt = pow(t, 0.7);',
    '  vec3 p = mix(position, aEnd, tt);',
    '  p.xz += aLat * (0.4 + 2.2 * tt) * sin(t * 9.0 + aSeed * 40.0);',
    '  p.y += 0.2;',
    '  float under = step(position.y + 0.1, uFlood);',
    '  p.y = mix(p.y, max(p.y, uFlood + 0.06), under);',
    '  p.xz += under * aLat * 6.0 * tt * sin(aSeed * 13.0);',
    '  vec4 mv = modelViewMatrix * vec4(p, 1.0);',
    '  gl_Position = projectionMatrix * mv;',
    '  gl_PointSize = uGlow > 0.001 ? (0.5 + 0.9 * (1.0 - t)) * uScale / -mv.z : 0.0;',
    '  vA = uGlow * smoothstep(0.0, 0.08, t) * (1.0 - t) * (0.6 + 0.4 * sin(uTime * 3.0 + aSeed * 20.0));',
    '  vSeed = aSeed;',
    '}',
  ].join('\n');
  const CARRY_VS = [
    'attribute float aA; attribute float aSeed;',
    'uniform float uGlow; uniform float uScale; uniform float uTime;',
    'varying float vA; varying float vSeed;',
    'void main(){',
    '  vec4 mv = modelViewMatrix * vec4(position, 1.0);',
    '  gl_Position = projectionMatrix * mv;',
    '  gl_PointSize = aA * uGlow > 0.001 ? (0.8 + 0.6 * aSeed) * uScale / -mv.z : 0.0;',
    '  vA = aA * uGlow * (0.65 + 0.35 * sin(uTime * 4.0 + aSeed * 30.0));',
    '  vSeed = aSeed;',
    '}',
  ].join('\n');
  const neonMat = (vs, extra) => new T.ShaderMaterial({
    uniforms: Object.assign({ uTime: { value: 0 }, uGlow: { value: 0 }, uScale: { value: 500 } }, extra || {}),
    vertexShader: vs, fragmentShader: NEON_FS, transparent: true, depthWrite: false, blending: T.AdditiveBlending,
  });
  function bacteria(latrines, carry) {
    const PER = 70, n = Math.max(1, latrines.length * PER);
    const pos = new Float32Array(n * 3), end = new Float32Array(n * 3), lat = new Float32Array(n * 2), sd = new Float32Array(n);
    const decals = [];
    latrines.forEach((l, li) => {
      const a0 = (G.hash01(l.x, l.z) - 0.5) * 0.6;
      for (let i = 0; i < PER; i++) {
        const k = li * PER + i, a = a0 + (Math.random() - 0.5) * 0.9, len = 4 + Math.sqrt(Math.random()) * 10;
        const ex = l.x - Math.sin(a) * len, ez = l.z - Math.cos(a) * len;
        pos.set([l.x, l.y, l.z], k * 3); end.set([ex, G.height(ex, ez), ez], k * 3);
        lat.set([Math.cos(a), -Math.sin(a)], k * 2); sd[k] = Math.random();
      }
      for (const [len, wd, off] of [[14, 5, 6.5], [3.4, 3.4, 0]]) {
        const ex = l.x - Math.sin(a0) * off * 2, ez = l.z - Math.cos(a0) * off * 2, y1 = off ? G.height(ex, ez) : l.y;
        const g = new T.PlaneGeometry(wd, len);
        g.rotateX(-Math.PI / 2);
        g.rotateX(Math.asin(Math.max(-0.3, Math.min(0.3, off ? (y1 - l.y) / (off * 2) : 0))));
        g.rotateY(a0);
        g.translate((l.x + ex) / 2, (l.y + y1) / 2 + 0.14, (l.z + ez) / 2);
        decals.push(g);
      }
    });
    const sg = new T.BufferGeometry();
    sg.setAttribute('position', new T.BufferAttribute(pos, 3));
    sg.setAttribute('aEnd', new T.BufferAttribute(end, 3));
    sg.setAttribute('aLat', new T.BufferAttribute(lat, 2));
    sg.setAttribute('aSeed', new T.BufferAttribute(sd, 1));
    const seep = new T.Points(sg, neonMat(SEEP_VS, { uFlood: { value: 0 } }));
    seep.frustumCulled = false; seep.renderOrder = 4; seep.visible = false;

    const dg = decals.length ? G.merge(decals) : new T.PlaneGeometry(0.01, 0.01);
    decals.forEach((g) => g.dispose());
    const stain = new T.Mesh(dg, new T.MeshBasicMaterial({
      map: G.glowWhite, color: 0x3dff8c, transparent: true, opacity: 0, blending: T.AdditiveBlending,
      depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4,
    }));
    stain.renderOrder = 0.6; stain.visible = false;

    const N = carry.length ? 1600 : 1, cpos = new Float32Array(N * 3), ca = new Float32Array(N), cs = new Float32Array(N), parts = [];
    const lens = carry.map((c) => c.d[c.d.length - 1]), tot = lens.reduce((a, b) => a + b, 0) || 1;
    for (let i = 0; i < N && carry.length; i++) {
      let r = Math.random() * tot, pi = 0;
      while (pi < carry.length - 1 && r > lens[pi]) { r -= lens[pi]; pi++; }
      parts.push({ pi, u: Math.random() * lens[pi], k: 0, lat: Math.random() * 2 - 1, sp: 0.7 + Math.random() * 0.6 });
      cs[i] = Math.random();
    }
    const cg = new T.BufferGeometry();
    cg.setAttribute('position', new T.BufferAttribute(cpos, 3).setUsage(T.DynamicDrawUsage));
    cg.setAttribute('aA', new T.BufferAttribute(ca, 1).setUsage(T.DynamicDrawUsage));
    cg.setAttribute('aSeed', new T.BufferAttribute(cs, 1));
    const carrier = new T.Points(cg, neonMat(CARRY_VS));
    carrier.frustumCulled = false; carrier.renderOrder = 4; carrier.visible = false;
    carrier.userData = { parts, carry };
    return { seep, stain, carrier };
  }
  G.updateCarriers = function (pts, dt, rain, front, flood, glow) {
    const { parts, carry } = pts.userData;
    pts.visible = parts.length > 0 && glow > 0.01 && rain > 0.03;
    if (!pts.visible) return;
    const pos = pts.geometry.attributes.position.array, al = pts.geometry.attributes.aA.array;
    parts.forEach((q, i) => {
      const c = carry[q.pi], D = c.d, n = D.length;
      q.u += dt * (4 + 9 * rain) * q.sp;
      if (q.u >= D[n - 1]) { q.u = Math.random() * 6; q.k = 0; }
      while (q.k < n - 2 && D[q.k + 1] < q.u) q.k++;
      const k = q.k, t = Math.min(1, (q.u - D[k]) / Math.max(1e-6, D[k + 1] - D[k]));
      const x = lerp(c.x[k], c.x[k + 1], t), z = lerp(c.z[k], c.z[k + 1], t);
      const w = lerp(c.w[k], c.w[k + 1], t) * (0.3 + 0.7 * rain) * q.lat * 0.85, riv = k >= c.riv - 1;
      let y = riv ? flood + 0.15 : lerp(c.y[k], c.y[k + 1], t) + 0.35 + 0.22 * rain;
      if (flood + 0.15 > y) y = flood + 0.15;
      pos[i * 3] = x + c.px[k] * w; pos[i * 3 + 1] = y; pos[i * 3 + 2] = z + c.pz[k] * w;
      al[i] = (lerp(c.s[k], c.s[k + 1], t) < front ? 1 : 0) * Math.min(1, rain * 2) * (riv ? Math.max(0, 1 - (k - c.riv) / 16) : 1);
    });
    pts.geometry.attributes.position.needsUpdate = true;
    pts.geometry.attributes.aA.needsUpdate = true;
  };

  /* ---------- District (generated from a seed number) ---------- */
  G.buildDistrict = function (seed, S) {
    const rnd = G.rng(seed), L = layout(rnd), B = new G.Batch(), root = new T.Group();
    const chimneys = [], drops = [], plotInfo = [], gers = [], houses = [], latrines = [];
    const stats = { plots: 0, gers: 0, houses: 0, area: 0 };

    L.plots.forEach((p, i) => {
      const w = p.x1 - p.x0, d = p.z1 - p.z0, cx = (p.x0 + p.x1) / 2;
      const nb = L.plots[i + 1];
      const ownsEast = !(nb && nb.row === p.row && Math.abs(nb.x0 - p.x1) < 0.01);
      const fk = G.pick(rnd, G.FENCES);
      if (p.kind) {
        if (p.kind !== 'market') G.fence(B, fk, p.x0, p.z0, p.x1, p.z0);
        if (p.kind === 'kiosk' || p.kind === 'shop') {
          G.fence(B, fk, p.x0, p.z0, p.x0, p.z1);
          if (ownsEast) G.fence(B, fk, p.x1, p.z0, p.x1, p.z1);
        }
        if (p.kind === 'kiosk') G.kiosk(B, cx, p.z1 - 3);
        else if (p.kind === 'shop') G.shop(B, cx, p.z1 - 3.4);
        else if (p.kind === 'market') G.market(B, rnd, p);
        else if (p.kind === 'court') G.court(B, p);
        return;
      }
      stats.plots++; stats.area += w * d;
      const info = { minH: Math.min(G.height(p.x0, p.z0), G.height(cx, p.z0), G.height(p.x1, p.z0)), street: Infinity, p };
      plotInfo.push(info);
      const gw = 3.6, gx = p.x0 + 2 + rnd() * (w - 4 - gw);
      G.fence(B, fk, p.x0, p.z1, gx, p.z1);
      G.fence(B, fk, gx + gw, p.z1, p.x1, p.z1);
      G.gate(B, G.pick(rnd, G.GATES), gx + gw / 2, p.z1, gw);
      G.fence(B, fk, p.x0, p.z0, p.x1, p.z0);
      G.fence(B, fk, p.x0, p.z0, p.x0, p.z1);
      if (ownsEast) G.fence(B, fk, p.x1, p.z0, p.x1, p.z1);

      const occ = [];
      const fits = (rc) => rc.x0 > p.x0 + 0.8 && rc.x1 < p.x1 - 0.8 && rc.z0 > p.z0 + 0.8 && rc.z1 < p.z1 - 0.8 &&
        !occ.some((o) => rc.x0 < o.x1 && rc.x1 > o.x0 && rc.z0 < o.z1 && rc.z1 > o.z0);
      const place = (hw, hd, cands) => {
        for (const c of cands) {
          const rc = { x0: c[0] - hw, x1: c[0] + hw, z0: c[1] - hd, z1: c[1] + hd };
          if (fits(rc)) { occ.push(rc); return c; }
        }
        return null;
      };
      const rc = (n) => Array.from({ length: n }, () => [G.range(rnd, p.x0 + 2, p.x1 - 2), G.range(rnd, p.z0 + 2, p.z1 - 2)]);

      if (rnd() < 0.45) {
        const c = place(1.0, 2.6, [[gx + gw / 2, p.z1 - 3.5]]);
        if (c) (rnd() < 0.3 ? G.porter : G.car)(B, rnd, c[0], c[1], 0);
      } else occ.push({ x0: gx, x1: gx + gw, z0: p.z1 - 2.6, z1: p.z1 });

      const k = rnd(), kind = k < 0.36 ? 'ger' : k < 0.6 ? 'house' : k < 0.94 ? 'both' : 'lot';
      if (kind === 'house' || kind === 'both') {
        const nH = kind === 'both' || w < 22 ? 1 : rnd() < 0.35 ? 2 : 1;
        for (let hN = 0; hN < nH; hN++) {
          const hw = G.range(rnd, 6, 9), hd = G.range(rnd, 5, 6.2), hz = p.z0 + 2 + hd / 2;
          const cands = [[p.x0 + 1.5 + hw / 2, hz + 0.8], [p.x1 - 1.5 - hw / 2, hz + 0.8], [G.range(rnd, p.x0 + 1.5 + hw / 2, p.x1 - 1.5 - hw / 2), hz + 0.8]];
          if (rnd() < 0.5) cands.reverse();
          const at = place(hw / 2 + 0.6, hd / 2 + 1.4, cands);
          if (at) {
            const c = G.house(B, rnd, at[0], at[1] - 0.8, hw, hd);
            chimneys.push({ x: c.smoke.x, y: c.smoke.y, z: c.smoke.z, summer: rnd() < 0.3 });
            drops.push({ row: p.row, at: c.wire });
            houses.push(c.ground);
            stats.houses++;
          }
        }
      }
      if (kind === 'ger' || kind === 'both') {
        const R = G.range(rnd, 2.7, 3.3), m = R + 0.9;
        const cands = kind === 'ger'
          ? [[cx + G.range(rnd, -2, 2), p.z0 + d * 0.45]]
          : [[p.x1 - 2 - R, p.z1 - R - 3.2], [p.x0 + 2 + R, p.z1 - R - 3.2], [cx, p.z1 - R - 3.2]];
        const at = place(m, m, cands.concat(rc(8)));
        if (at) {
          const c = G.ger(B, rnd, at[0], at[1], R);
          chimneys.push({ x: c.smoke.x, y: c.smoke.y, z: c.smoke.z, summer: rnd() < 0.25 });
          drops.push({ row: p.row, at: c.wire });
          gers.push(c.ground);
          stats.gers++;
        }
      }
      if (kind === 'lot') { const at = place(4.2, 3.4, [[cx - 1, p.z0 + 5]]); if (at) G.foundation(B, at[0], at[1]); }

      const oh = place(0.85, 0.95, [[p.x1 - 1.8, p.z0 + 1.9], [p.x0 + 1.8, p.z0 + 1.9], [p.x1 - 1.8, p.z1 - 3.4], [p.x0 + 1.8, p.z1 - 3.4]].concat(rc(12)));
      if (oh) latrines.push(G.outhouse(B, rnd, oh[0], oh[1]));
      if (rnd() < 0.22) { const c = place(0.5, 0.5, rc(6)); if (c) G.tires(B, c[0], c[1]); }
      if (rnd() < 0.22) { const c = place(1.2, 0.9, rc(6)); if (c) G.scrap(B, rnd, c[0], c[1]); }
      if (rnd() < 0.55) { const c = place(1.0, 1.0, rc(8)); if (c) G.coal(B, c[0], c[1]); }
      if (rnd() < 0.3) { const c = place(1.0, 0.5, rc(8)); if (c) G.woodpile(B, c[0], c[1]); }
      if (rnd() < 0.3) { const c = place(1.6, 1.2, rc(8)); if (c) G.shed(B, rnd, c[0], c[1]); }
      if (rnd() < 0.22) { const c = place(3.1, 1.7, rc(8)); if (c) G.greenhouse(B, c[0], c[1]); }
      if (rnd() < 0.3) { const c = place(2.1, 3.1, rc(8)); if (c) G.garden(B, c[0], c[1]); }
      if (rnd() < 0.25) { const c = place(0.6, 0.6, rc(6)); if (c) G.doghouse(B, c[0], c[1]); }
      if (rnd() < 0.14) { const c = place(1.0, 1.0, rc(6)); if (c) G.tree(B, rnd, c[0], c[1]); }
    });

    /* Power poles and wires */
    const poleRows = L.roads.map((r) => {
      const list = [];
      let x = X0 - 2 + rnd() * 6;
      while (x < X1 + 2) { list.push(G.pole(B, x, r.z0 + 0.8, rnd() < 0.4, rnd() < 0.5, (rnd() - 0.5) * 0.08)); x += G.range(rnd, 26, 34); }
      return list;
    });
    const wire = [], off = [new T.Vector3(0, 0, -0.75), new T.Vector3(0, 0, 0.75)];
    const sag = (a, b, s) => {
      for (let i = 0; i < 10; i++) for (const t of [i / 10, (i + 1) / 10]) {
        wire.push(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t - s * 4 * t * (1 - t), a.z + (b.z - a.z) * t);
      }
    };
    poleRows.forEach((list) => {
      for (let i = 1; i < list.length; i++) for (const o of off) sag(list[i - 1].clone().add(o), list[i].clone().add(o), 0.7);
    });
    drops.forEach((h) => {
      const list = poleRows[h.row];
      if (!list || !list.length) return;
      let best = list[0];
      list.forEach((q) => { if (Math.abs(q.x - h.at.x) < Math.abs(best.x - h.at.x)) best = q; });
      sag(best, h.at, 0.45);
    });
    const lineGeo = new T.BufferGeometry();
    lineGeo.setAttribute('position', new T.Float32BufferAttribute(wire, 3));
    const lineMat = new T.LineBasicMaterial({ color: 0x2b2a28 });
    root.add(new T.LineSegments(lineGeo, lineMat));

    B.build(root);
    G.recolor(S.terrain, L);

    /* Mountain runoff and the plots it reaches */
    const st = streams(streamPaths(L), latrines);
    plotInfo.forEach((info) => {
      const p = info.p;
      st.dense.forEach((q) => {
        if (q[0] > p.x0 - 3.2 && q[0] < p.x1 + 3.2 && q[1] > p.z0 - 3.2 && q[1] < p.z1 + 3.2) info.street = Math.min(info.street, q[2]);
      });
      delete info.p;
    });
    const sm = smoke(chimneys);
    const bac = bacteria(latrines, st.carry);
    root.add(sm, st.mesh, bac.seep, bac.stain, bac.carrier);
    stats.latrines = latrines.length;

    stats.chimneys = chimneys.length;
    stats.summerSmoke = chimneys.filter((c) => c.summer).length;
    stats.avgArea = stats.plots ? Math.round(stats.area / stats.plots / 10) * 10 : 0;
    return {
      root, smoke: sm, stream: st.mesh, marks: st.marks, stats, plots: plotInfo, gers, houses,
      seep: bac.seep, stain: bac.stain, carrier: bac.carrier, outlets: st.outlets,
      own: [lineMat, sm.material, st.mesh.material, bac.seep.material, bac.stain.material, bac.carrier.material],
    };
  };
})();
