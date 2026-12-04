/* Ger District 3D — terrain shape, textures, materials, building geometry
   1 unit = 1 m. +x = east, +z = south. y = height above the Tuul at normal level. */
(function () {
  'use strict';
  if (!window.THREE) return;
  const T = THREE;
  const G = (window.GER = {});
  const box = (w, h, d) => new T.BoxGeometry(w, h, d);
  const cyl = (a, b, h, s, open) => new T.CylinderGeometry(a, b, h, s, 1, !!open);
  G.box = box; G.cyl = cyl;

  G.rng = function (seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };
  G.pick = (r, a) => a[Math.floor(r() * a.length)];
  G.range = (r, a, b) => a + r() * (b - a);
  const smooth = (G.smooth = (e0, e1, x) => { const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0))); return t * t * (3 - 2 * t); });
  const lerp = (G.lerp = (a, b, t) => a + (b - a) * t);

  /* Value noise */
  function hash(ix, iz) {
    let h = (Math.imul(ix | 0, 374761393) + Math.imul(iz | 0, 668265263)) | 0;
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  }
  function vnoise(x, z, P) {
    let ix = Math.floor(x), iz = Math.floor(z);
    const fx = x - ix, fz = z - iz, ux = fx * fx * (3 - 2 * fx), uz = fz * fz * (3 - 2 * fz);
    let ix1 = ix + 1, iz1 = iz + 1;
    if (P) { ix = ((ix % P) + P) % P; iz = ((iz % P) + P) % P; ix1 = (ix + 1) % P; iz1 = (iz + 1) % P; }
    const a = hash(ix, iz), b = hash(ix1, iz), c = hash(ix, iz1), d = hash(ix1, iz1);
    return a + (b - a) * ux + (c - a) * uz + (a - b - c + d) * ux * uz;
  }
  const fbm = (G.fbm = function (x, z) {
    let s = 0, a = 0.5;
    for (let i = 0; i < 4; i++) { s += a * vnoise(x, z); x *= 2.03; z *= 2.03; a *= 0.5; }
    return s / 0.9375;
  });
  G.vnoise = vnoise;
  G.hash01 = (x, z) => { const s = Math.sin(x * 12.9898 + z * 78.233) * 43758.5453; return s - Math.floor(s); };

  /* ---------- Terrain shape ----------
     North to south: braided Tuul channel → floodplain → terrace (ger district) → main road → apartments → Bogd Khan Mountain.
     The land slopes from the mountain to the river, so rainwater comes down the gullies and runs through the streets to the river. */
  G.zR = (x) => -190 + 14 * Math.sin(x * 0.009 + 0.4) + 6 * Math.sin(x * 0.023 + 1.3); // centre of the Tuul channel belt
  G.hwR = (x) => 42 + 10 * Math.sin(x * 0.013 + 2);                                    // half-width of the braided belt
  G.zB = (x) => -88 + 2.5 * Math.sin(x * 0.03 + 0.5);                                  // foot of the terrace
  G.zM = (x) => 125 + 10 * Math.sin(x * 0.009 + 1);                                    // foot of the mountain
  G.ROAD_Y = 10.9;
  G.GULLIES = [-2, -1, 0, 1, 2];
  G.gullyX = (k, z) => -5 + k * 105 + 10 * Math.sin(z * 0.012 + k * 1.7);             // centreline of a mountain gully
  G.gullyK = (x) => Math.round((x + 5) / 105);

  const terraceBase = (x, z) => 2.6 + (z - (G.zB(x) + 7)) * 0.06;
  const oldChannel = (x, z) => smooth(0.05, 0, Math.abs(fbm(x * 0.008 + 4, z * 0.03) - 0.5));
  function mountain(x, d, z) {
    const H0 = 170 + 35 * Math.sin(x * 0.0045 + 0.7) + 20 * Math.sin(x * 0.012 + 2);
    const H = H0 * (1 - Math.exp(-d / 150));
    const k = G.gullyK(x);
    let v = 0;
    for (let j = k - 1; j <= k + 1; j++) {
      const dx = x - G.gullyX(j, z), s = 20 + d * 0.09;
      v = Math.max(v, Math.exp(-(dx * dx) / (2 * s * s)));
    }
    let h = H * (1 - 0.42 * v * smooth(0, 60, d));
    h += (fbm(x * 0.012, d * 0.012) - 0.5) * 45 * smooth(0, 150, d);
    h += (fbm(x * 0.05 + 3, d * 0.05) - 0.5) * 8 * smooth(0, 40, d);
    const dx0 = x - G.gullyX(k, z);
    h -= 3 * Math.exp(-(dx0 * dx0) / 12.5) * smooth(0, 15, d);
    return Math.max(0, h);
  }

  G.height = function (x, z) {
    const zb = G.zB(x);
    let h;
    if (z >= zb) {
      if (z < zb + 7) h = lerp(1.9, 2.6, smooth(zb, zb + 7, z));
      else if (z < 56) {
        h = terraceBase(x, z);
        h += (Math.sin(x * 0.045 + 1.3) * Math.cos(z * 0.05 + 0.4) * 0.3 + Math.sin(x * 0.11 + z * 0.07) * 0.1) *
          smooth(zb + 7, zb + 20, z) * (1 - smooth(48, 56, z));
      } else if (z < 58.2) h = lerp(terraceBase(x, 56), G.ROAD_Y, smooth(56, 58.2, z));
      else if (z <= 66.8) h = G.ROAD_Y;
      else {
        h = G.ROAD_Y + (z - 66.8) * 0.04;
        const k = G.gullyK(x), dx = Math.abs(x - G.gullyX(k, z));
        if (dx < 6) h -= 1.4 * (1 - smooth(1.6, 3.6, dx)) * smooth(68, 72, z);
        const zm = G.zM(x);
        if (z > zm) h += mountain(x, z - zm, z);
      }
    } else {
      const zr = G.zR(x), hw = G.hwR(x), bS = zr + hw, bN = zr - hw;
      if (z > bS) {
        h = lerp(1.3, 1.9, smooth(bS, zb, z));
        const fade = smooth(bS, bS + 6, z) * (1 - smooth(zb - 6, zb, z));
        h += ((vnoise(x * 0.06, z * 0.06) - 0.5) * 0.35 - oldChannel(x, z) * 0.6) * fade;
      } else if (z >= bN) {
        const inside = Math.min(z - bN, bS - z);
        const bed = Math.max(-1.4, Math.min(0.8, (fbm(x * 0.009, z * 0.06) - 0.5) * 9));
        h = lerp(1.3, bed, smooth(0, 2.6, inside));
      } else {
        const d = bN - z;
        h = lerp(1.3, 3.5, smooth(0, 160, d)) - oldChannel(x, z) * 0.5 * smooth(0, 6, d);
        if (d > 200) h += 45 * (1 - Math.exp(-(d - 200) / 160)) + (fbm(x * 0.01, z * 0.01) - 0.5) * 20 * smooth(200, 300, d);
      }
    }
    return h;
  };
  G.oldChannel = oldChannel;

  G.forestMask = function (x, z, h) {
    const d = z - G.zM(x);
    if (d < 4) return 0;
    return smooth(4, 45, d) * smooth(0.36, 0.52, fbm(x * 0.007 + 5, z * 0.007 - 3)) * (1 - smooth(170, 225, h));
  };

  /* ---------- Canvas textures ---------- */
  function canvasTex(w, h, draw, wrap) {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    draw(c.getContext('2d'), w, h);
    const t = new T.CanvasTexture(c);
    if (wrap !== false) t.wrapS = t.wrapT = T.RepeatWrapping;
    t.anisotropy = 8;
    return t;
  }
  const gray = (v) => `rgb(${v},${v},${v})`;

  const plank = canvasTex(128, 64, (g, w, h) => {
    g.fillStyle = '#3c3c3c'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 8; i++) {
      g.fillStyle = gray(180 + Math.floor(Math.random() * 75)); g.fillRect(i * 16 + 1, 0, 14, h);
      g.fillStyle = 'rgba(0,0,0,.08)'; g.fillRect(i * 16 + 5, 0, 1, h); g.fillRect(i * 16 + 10, 0, 1, h);
      if (Math.random() < 0.4) { g.fillStyle = 'rgba(0,0,0,.18)'; g.beginPath(); g.arc(i * 16 + 8, Math.random() * h, 1.6, 0, 7); g.fill(); }
    }
  });
  const tin = canvasTex(64, 16, (g, w, h) => {
    for (let i = 0; i < 8; i++) {
      const gr = g.createLinearGradient(i * 8, 0, i * 8 + 8, 0);
      gr.addColorStop(0, '#8e8e8e'); gr.addColorStop(0.5, '#ffffff'); gr.addColorStop(1, '#8a8a8a');
      g.fillStyle = gr; g.fillRect(i * 8, 0, 8, h);
    }
  });
  const siding = canvasTex(32, 128, (g, w, h) => {
    for (let i = 0; i < 12; i++) {
      const y0 = Math.round((i * h) / 12), y1 = Math.round(((i + 1) * h) / 12);
      const gr = g.createLinearGradient(0, y0, 0, y1);
      gr.addColorStop(0, '#f6f6f6'); gr.addColorStop(0.8, '#e2e2e2'); gr.addColorStop(1, '#b4b4b4');
      g.fillStyle = gr; g.fillRect(0, y0, w, y1 - y0);
    }
  });
  const brick = canvasTex(128, 128, (g, w, h) => {
    g.fillStyle = '#e4ded4'; g.fillRect(0, 0, w, h);
    const rows = 16, bw = 32, bh = h / rows;
    for (let r = 0; r < rows; r++) for (let c = -1; c <= w / bw; c++) {
      g.fillStyle = gray(150 + Math.floor(Math.random() * 65));
      g.fillRect(c * bw + (r % 2 ? bw / 2 : 0) + 1, r * bh + 1, bw - 2, bh - 1.6);
    }
  });
  function bandTex(bg) {
    return canvasTex(128, 32, (g, w, h) => {
      g.fillStyle = bg; g.fillRect(0, 0, w, h);
      g.fillStyle = '#f3efe4'; g.fillRect(0, 2, w, 2); g.fillRect(0, h - 4, w, 2);
      g.strokeStyle = '#f3efe4'; g.lineWidth = 2.5; g.lineJoin = 'miter';
      for (let u = 0; u < 4; u++) {
        const x = u * 32;
        g.beginPath();
        g.moveTo(x, 25); g.lineTo(x + 5, 25); g.lineTo(x + 5, 9); g.lineTo(x + 25, 9); g.lineTo(x + 25, 21);
        g.lineTo(x + 12, 21); g.lineTo(x + 12, 15); g.lineTo(x + 19, 15); g.moveTo(x + 25, 25); g.lineTo(x + 32, 25);
        g.stroke();
      }
    });
  }
  const doorTex = canvasTex(64, 112, (g, w, h) => {
    g.fillStyle = '#cf532b'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#f2c14e'; g.lineWidth = 2;
    g.strokeRect(5, 5, w - 10, h - 10);
    g.strokeRect(11, 12, w - 22, h / 2 - 16);
    g.strokeRect(11, h / 2 + 4, w - 22, h / 2 - 16);
    for (const cy of [0.27, 0.73]) { g.beginPath(); g.arc(w / 2, h * cy, 7, 0, Math.PI * 2); g.stroke(); }
  }, false);
  function signTex(text, bg) {
    return canvasTex(512, 128, (g, w, h) => {
      g.fillStyle = bg; g.fillRect(0, 0, w, h);
      g.fillStyle = '#ffffff'; g.font = '700 58px "Golos Text", system-ui, sans-serif';
      g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText(text, w / 2, h / 2 + 3);
    }, false);
  }
  const lattice = canvasTex(64, 64, (g, w, h) => {
    g.clearRect(0, 0, w, h); g.strokeStyle = '#ffffff';
    g.lineWidth = 6; g.strokeRect(3, 3, w - 6, h - 6);
    g.lineWidth = 4; g.beginPath(); g.moveTo(2, h - 2); g.lineTo(w - 2, 2); g.stroke();
  });
  function facade(floors, lit) {
    const BAYS = 12;
    return canvasTex(BAYS * 32, floors * 32, (g, w, h) => {
      g.fillStyle = lit ? '#000000' : '#ffffff'; g.fillRect(0, 0, w, h);
      for (let f = 0; f < floors; f++) for (let b = 0; b < BAYS; b++) {
        const X = b * 32 + 7, Y = f * 32 + 8, bal = b % 3 === 1;
        if (lit) {
          if (Math.random() < 0.42) { g.fillStyle = Math.random() < 0.75 ? '#ffcf86' : '#cfe0ff'; g.fillRect(X, Y, 18, 16); }
        } else {
          if (bal) { g.fillStyle = '#e2ded6'; g.fillRect(X - 4, Y - 3, 26, 23); }
          g.fillStyle = '#34404c'; g.fillRect(X, Y, 18, 16);
          if (bal) { g.fillStyle = '#b9bdc0'; g.fillRect(X - 4, Y + 11, 26, 9); }
          g.fillStyle = '#d8d4cb'; g.fillRect(X - 1, Y + 16, 20, 2);
        }
      }
      if (!lit) { g.fillStyle = 'rgba(0,0,0,.06)'; for (let f = 1; f < floors; f++) g.fillRect(0, f * 32 - 1, w, 2); }
    });
  }
  const facadeCache = {};
  const facadePair = (f) => facadeCache[f] || (facadeCache[f] = { day: facade(f, false), night: facade(f, true) });

  G.detailTex = canvasTex(256, 256, (g, w, h) => {
    const img = g.createImageData(w, h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const n = 0.55 * vnoise(x / 8, y / 8, 32) + 0.3 * vnoise(x / 4, y / 4, 64) + 0.15 * Math.random();
      const v = Math.round(206 + n * 49), i = (y * w + x) * 4;
      img.data[i] = img.data[i + 1] = img.data[i + 2] = v; img.data[i + 3] = 255;
    }
    g.putImageData(img, 0, 0);
  });
  G.flowTex = canvasTex(32, 128, (g, w, h) => {
    for (let x = 0; x < w; x++) { g.fillStyle = gray(150 + Math.floor(Math.random() * 55)); g.fillRect(x, 0, 1, h); }
    for (let i = 0; i < 70; i++) { g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(Math.random() * w, Math.random() * h, 1 + Math.random() * 3, 4 + Math.random() * 16); }
  });
  const boards = canvasTex(64, 128, (g, w, h) => {
    for (let i = 0; i < 10; i++) {
      const y0 = Math.round((i * h) / 10), y1 = Math.round(((i + 1) * h) / 10);
      g.fillStyle = gray(170 + Math.floor(Math.random() * 70)); g.fillRect(0, y0, w, y1 - y0);
      g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, y1 - 2, w, 2);
      g.fillStyle = 'rgba(0,0,0,.08)'; g.fillRect(Math.random() * w, y0, 1, y1 - y0);
    }
  });
  G.glowWhite = canvasTex(64, 64, (g, w, h) => {
    const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
  }, false);
  G.glowTex = canvasTex(64, 64, (g, w, h) => {
    const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(255,214,150,1)'); gr.addColorStop(0.4, 'rgba(255,190,110,.45)'); gr.addColorStop(1, 'rgba(255,170,90,0)');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
  }, false);

  const gardenTex = canvasTex(64, 64, (g, w, h) => {
    g.fillStyle = '#8a7a62'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#c9d6a0' : '#ffffff'; g.fillRect(i * 8 + 1, 0, 5, h); }
  });
  const courtTex = canvasTex(256, 160, (g, w, h) => {
    g.fillStyle = '#2f7d55'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#b8503a'; g.fillRect(14, 14, w - 28, h - 28);
    g.strokeStyle = '#ffffff'; g.lineWidth = 3;
    g.strokeRect(14, 14, w - 28, h - 28);
    g.beginPath(); g.moveTo(w / 2, 14); g.lineTo(w / 2, h - 14); g.stroke();
    g.beginPath(); g.arc(w / 2, h / 2, 20, 0, Math.PI * 2); g.stroke();
    for (const x of [14, w - 14]) { g.beginPath(); g.arc(x, h / 2, 46, -Math.PI / 2, Math.PI / 2, x !== 14); g.stroke(); }
  }, false);

  /* ---------- Materials ---------- */
  const M = (G.mats = {});
  const lam = (key, color, extra) => (M[key] = new T.MeshLambertMaterial(Object.assign({ color }, extra || {})));
  lam('felt', 0xf3eee4); lam('feltOld', 0xe2dac8); lam('tarp', 0xb2b5a2); lam('rope', 0x5e4730);
  lam('band', 0xffffff, { map: bandTex('#2a5ea6') }); lam('bandRed', 0xffffff, { map: bandTex('#a8382c') });
  lam('trim', 0x2a5ea6); lam('trimRed', 0xa8382c); lam('door', 0xffffff, { map: doorTex });
  lam('toono', 0x7a5634); lam('toonoGlass', 0x3d4650, { emissive: 0xffc06a, emissiveIntensity: 0 });
  lam('wood', 0x8c6c4b); lam('woodDark', 0x5c4734); lam('pipe', 0x3b3b3b); lam('base', 0x6b5844); lam('concrete', 0x9f9a90);
  lam('sidingCream', 0xf0e4c6, { map: siding }); lam('sidingMint', 0xd2e6d3, { map: siding });
  lam('sidingSky', 0xcadcee, { map: siding }); lam('sidingYellow', 0xf2d98e, { map: siding });
  lam('brick', 0xb4644a, { map: brick }); lam('brickYellow', 0xd8b77a, { map: brick });
  lam('plasterSand', 0xdcc59c); lam('plasterPink', 0xe8cabc); lam('plasterWhite', 0xece9e2);
  lam('roofGreen', 0x3f8f55, { map: tin }); lam('roofBlue', 0x2f6fb8, { map: tin }); lam('roofRed', 0xb53b2e, { map: tin });
  lam('roofTeal', 0x25898a, { map: tin }); lam('roofGrey', 0x8c9298, { map: tin }); lam('roofBrown', 0x7b4a32, { map: tin });
  lam('win', 0x26303b); lam('winLit', 0x26303b, { emissive: 0xffc46a, emissiveIntensity: 0 });
  lam('frame', 0xf1f1ec); lam('chimney', 0x9a5a44, { map: brick }); lam('dish', 0xeeeeee);
  lam('fenceRaw', 0xa08f78, { map: plank }); lam('fenceDark', 0x75664f, { map: plank }); lam('fenceGreen', 0x5f9168, { map: plank });
  lam('fenceBlue', 0x5a7fb0, { map: plank }); lam('fenceOrange', 0xcf8c48, { map: plank });
  lam('fenceTin', 0xb0b5ba, { map: tin }); lam('fenceRust', 0x9c6b4a, { map: tin });
  lam('fenceRed', 0xb8562f, { map: tin }); lam('fenceTeal', 0x3f8f8a, { map: tin });
  lam('woodWall', 0xa88760, { map: boards }); lam('woodWallDark', 0x7a6248, { map: boards });
  lam('pole', 0x5e4934); lam('steelLattice', 0x8d949a); lam('scrap', 0x6e6258);
  lam('gateBlue', 0x2b60a8); lam('gateGreen', 0x2e7849); lam('gateRed', 0xa4372c);
  lam('coal', 0x1c1b1a); lam('carSilver', 0xb8bdc3); lam('carWhite', 0xe9ebee); lam('carDark', 0x3b4148); lam('carRed', 0x9e2c27);
  lam('porterBlue', 0x2d5fa8); lam('glass', 0x25313c); lam('tire', 0x1e1e1e);
  lam('headlight', 0xdedede, { emissive: 0xfff2d0, emissiveIntensity: 0 }); lam('taillight', 0x6a1a14, { emissive: 0xff2a1a, emissiveIntensity: 0 });
  lam('concPole', 0xb8b4ab); lam('steel', 0x7b8086); lam('insul', 0xe8e6df); lam('lamp', 0xd9d6cc, { emissive: 0xffd08a, emissiveIntensity: 0 });
  lam('trunk', 0x6a533e); lam('leaf', 0x5f8c45);
  lam('kiosk', 0x2b67ad); lam('kioskWhite', 0xeef1f4); lam('shopRed', 0xb3322a); lam('paint', 0xe9e6dc);
  const sw = signTex('WATER KIOSK', '#1f5ca6'), ss = signTex('SHOP', '#b3322a');
  lam('signWater', 0xffffff, { map: sw, emissive: 0xffffff, emissiveMap: sw, emissiveIntensity: 0 });
  lam('signShop', 0xffffff, { map: ss, emissive: 0xffffff, emissiveMap: ss, emissiveIntensity: 0 });
  lam('barrel', 0x2a62b8); lam('barrelGreen', 0x3f7a4c);
  lam('bridge', 0xaaa69d); lam('rail', 0x6f7377); lam('deck', 0x55585c);
  lam('crane', 0xe2b42b, { map: lattice, alphaTest: 0.5, side: T.DoubleSide }); lam('craneSolid', 0xe2b42b);
  lam('glassPanel', 0xa8c4d6, { transparent: true, opacity: 0.45 });
  lam('greenhouse', 0xf2f5f2, { transparent: true, opacity: 0.72, side: T.DoubleSide });
  lam('garden', 0x6d8f3f, { map: gardenTex }); lam('court', 0xffffff, { map: courtTex });
  const sm = signTex('SUPERMARKET', '#1d6b3a');
  lam('signMarket', 0xffffff, { map: sm, emissive: 0xffffff, emissiveMap: sm, emissiveIntensity: 0 });
  lam('marketGreen', 0x1d6b3a);

  G.WALLS = ['sidingCream', 'sidingCream', 'sidingMint', 'sidingSky', 'sidingYellow', 'brick', 'brick', 'brickYellow', 'plasterSand', 'plasterPink', 'plasterWhite', 'woodWall', 'woodWall', 'woodWallDark'];
  G.ROOFS = ['roofGreen', 'roofGreen', 'roofBlue', 'roofBlue', 'roofRed', 'roofTeal', 'roofGrey', 'roofBrown'];
  G.FENCES = ['fenceRaw', 'fenceRaw', 'fenceDark', 'fenceDark', 'fenceGreen', 'fenceBlue', 'fenceOrange', 'fenceTin', 'fenceRust', 'fenceRust', 'fenceRed', 'fenceRed', 'fenceTeal'];
  G.GATES = ['gateBlue', 'gateBlue', 'gateGreen', 'gateRed', 'woodDark'];
  G.CARS = ['carSilver', 'carSilver', 'carSilver', 'carWhite', 'carWhite', 'carDark', 'carRed'];
  G.tile = (k) => (k.startsWith('siding') || k.startsWith('woodWall') ? 2.4 : k.startsWith('brick') || k === 'chimney' ? 1.2 : 3);
  G.seasonal = { leaf: [new T.Color(0x5f8c45), new T.Color(0x7c6a58)], garden: [new T.Color(0x6d8f3f), new T.Color(0x8d7d68)] };

  /* Box with UVs scaled to its size (textures do not stretch) */
  G.tbox = function (w, h, d, tile) {
    const g = box(w, h, d), uv = g.attributes.uv, dims = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
    for (let f = 0; f < 6; f++) for (let k = 0; k < 4; k++) {
      const i = f * 4 + k;
      uv.setXY(i, (uv.getX(i) * dims[f][0]) / tile, (uv.getY(i) * dims[f][1]) / tile);
    }
    return g;
  };
  function scaleUV(g, su, sv) {
    const uv = g.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * su, uv.getY(i) * sv);
    return g;
  }
  function hipRoof(W, D, h) {
    const a = W / 2, b = D / 2, rr = Math.max(0, a - b);
    const P = [[-a, 0, -b], [a, 0, -b], [a, 0, b], [-a, 0, b], [-rr, h, 0], [rr, h, 0]];
    const tris = [[3, 2, 5, 'x'], [3, 5, 4, 'x'], [1, 0, 4, 'x'], [1, 4, 5, 'x'], [2, 1, 5, 'z'], [0, 3, 4, 'z']];
    const pos = [], uv = [];
    tris.forEach((t) => {
      for (let i = 0; i < 3; i++) {
        const p = P[t[i]];
        pos.push(p[0], p[1], p[2]);
        uv.push((t[3] === 'x' ? p[0] : p[2]) / 2, p[1] / 2);
      }
    });
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
    g.computeVertexNormals();
    return g;
  }

  /* ---------- Merge geometry by material ---------- */
  G.Q = G.Q || { step: 1.6, trees: 14000, willows: 2400, shadow: 4096 };
  G.merge = function (geos) {
    if (!geos.length) return null;
    const names = Object.keys(geos[0].attributes).filter((n) => geos.every((g) => g.attributes[n]));
    const out = new T.BufferGeometry();
    let total = 0;
    geos.forEach((g) => { total += g.attributes.position.count; });
    names.forEach((n) => {
      const a0 = geos[0].attributes[n], arr = new Float32Array(total * a0.itemSize);
      let o = 0;
      geos.forEach((g) => { const a = g.attributes[n]; arr.set(a.array.subarray(0, a.count * a.itemSize), o); o += a.count * a.itemSize; });
      out.setAttribute(n, new T.BufferAttribute(arr, a0.itemSize));
    });
    if (geos.every((g) => g.index)) {
      const idx = [];
      let off = 0;
      geos.forEach((g) => { const ia = g.index.array; for (let i = 0; i < g.index.count; i++) idx.push(ia[i] + off); off += g.attributes.position.count; });
      out.setIndex(idx);
    }
    return out;
  };
  const _q = new T.Quaternion(), _e = new T.Euler(), _p = new T.Vector3(), _s = new T.Vector3(1, 1, 1);
  G.mtx = function (x, y, z, rx, ry, rz, order) {
    _e.set(rx || 0, ry || 0, rz || 0, order || 'XYZ'); _q.setFromEuler(_e); _p.set(x, y, z);
    return new T.Matrix4().compose(_p, _q, _s);
  };
  G.Batch = function () { this.parts = {}; };
  G.Batch.prototype.add = function (key, geo, x, y, z, rx, ry, rz, order) {
    const g = geo.index ? geo.toNonIndexed() : geo.clone();
    g.applyMatrix4(G.mtx(x, y, z, rx, ry, rz, order));
    (this.parts[key] || (this.parts[key] = [])).push(g);
  };
  G.Batch.prototype.addM = function (key, geo, m) {
    const g = geo.index ? geo.toNonIndexed() : geo.clone();
    g.applyMatrix4(m);
    (this.parts[key] || (this.parts[key] = [])).push(g);
  };
  G.Batch.prototype.build = function (group, noShadow) {
    for (const key in this.parts) {
      const list = this.parts[key];
      const geo = G.merge(list);
      list.forEach((g) => g.dispose());
      if (!geo) continue;
      const mesh = new T.Mesh(geo, M[key]);
      mesh.castShadow = !noShadow; mesh.receiveShadow = true;
      group.add(mesh);
    }
    this.parts = {};
  };
  function placer(B, x, y, z, ry) {
    const s = Math.sin(ry), c = Math.cos(ry);
    return (key, g, lx, ly, lz, wheel) => B.add(key, g, x + lx * c + lz * s, y + ly, z - lx * s + lz * c, 0, ry, wheel ? Math.PI / 2 : 0);
  }
  G.placer = placer;

  /* ---------- Ger: door faces south (+z), stovepipe through the crown ---------- */
  const ROPE = {};
  G.ger = function (B, r, x, z, R) {
    const y = G.height(x, z), f = y + 0.3, wallH = 1.6;
    const cover = r() < 0.66 ? 'felt' : r() < 0.6 ? 'feltOld' : 'tarp';
    const band = r() < 0.7 ? 'band' : 'bandRed';
    B.add('base', cyl(R + 0.22, R + 0.32, 1.6, 30), x, f - 0.8, z);
    B.add(cover, cyl(R, R + 0.05, wallH, 40), x, f + wallH / 2, z);
    const rk = R.toFixed(2), rope = ROPE[rk] || (ROPE[rk] = new T.TorusGeometry(R + 0.035, 0.035, 4, 48));
    for (const t of [0.2, 0.52, 0.85]) B.add('rope', rope, x, f + wallH * t, z, Math.PI / 2);
    const top = f + wallH, rb = R + 0.32, tr = 0.62, rh = 1.05, base = top - 0.08;
    B.add(cover, cyl(tr, rb, rh, 40, true), x, base + rh / 2, z);
    const bg = scaleUV(cyl(rb + 0.01, rb + 0.015, 0.34, 40, true), (2 * Math.PI * rb) / 1.1, 1);
    B.add(band, bg, x, base - 0.13, z);
    if (r() < 0.55) {
      const slope = Math.atan2(rh, rb - tr), L = Math.hypot(rh, rb - tr), rm = (tr + rb) / 2, a0 = r() * Math.PI;
      const strip = box(0.16, 0.03, L), key = band === 'band' ? 'trim' : 'trimRed';
      for (let k = 0; k < 4; k++) {
        const a = a0 + (k * Math.PI) / 2;
        B.add(key, strip, x + Math.sin(a) * rm, base + rh / 2 + 0.03, z + Math.cos(a) * rm, slope, a, 0, 'YXZ');
      }
    }
    const ty = base + rh;
    B.add('toono', new T.TorusGeometry(tr, 0.07, 5, 24), x, ty, z, Math.PI / 2);
    B.add('toonoGlass', cyl(tr - 0.02, tr - 0.02, 0.06, 20), x, ty - 0.02, z);
    B.add(cover, box(1.25, 0.05, 1.05), x, ty + 0.1, z - 0.5, -0.2);
    const px = x + 0.08, pz = z + 0.32;
    B.add('pipe', cyl(0.085, 0.085, 1.9, 8), px, ty + 0.75, pz);
    B.add('pipe', new T.ConeGeometry(0.2, 0.16, 8), px, ty + 1.78, pz);
    if (r() < 0.4) {
      const vz = z + R + 0.5;
      B.add('fenceRaw', G.tbox(1.7, 2.3, 1.4, 1.2), x, f + 0.95, vz);
      B.add('roofGrey', G.tbox(2.0, 0.08, 1.75, 2), x, f + 2.15, vz + 0.1, 0.12);
      B.add('door', box(0.85, 1.6, 0.08), x, f + 0.85, vz + 0.72);
      B.add('wood', box(1.3, 0.18, 0.7), x, f - 0.05, vz + 1.05);
    } else {
      B.add('wood', box(1.15, 1.7, 0.14), x, f + 0.85, z + R - 0.02);
      B.add('door', box(0.86, 1.5, 0.1), x, f + 0.8, z + R + 0.06);
      B.add('wood', box(1.2, 0.18, 0.6), x, f - 0.05, z + R + 0.38);
    }
    if (r() < 0.55) {
      const a = r() < 0.5 ? 0.75 : -0.75;
      B.add(r() < 0.75 ? 'barrel' : 'barrelGreen', cyl(0.3, 0.3, 0.9, 12), x + Math.sin(a) * (R + 0.5), y + 0.42, z + Math.cos(a) * (R + 0.5));
    }
    return { smoke: { x: px, y: ty + 1.8, z: pz }, wire: new T.Vector3(x - 0.9, top - 0.1, z + R + 0.05), ground: y };
  };

  function windowAt(B, r, x, y, z, side, size) {
    const s0 = size || 1.1, lit = r() < 0.62 ? 'winLit' : 'win';
    if (side === 'z') {
      B.add('frame', box(s0 + 0.22, s0 + 0.22, 0.06), x, y, z + 0.03);
      B.add(lit, box(s0, s0, 0.08), x, y, z + 0.05);
      B.add('frame', box(s0 + 0.35, 0.06, 0.2), x, y - s0 / 2 - 0.13, z + 0.1);
    } else {
      const s = side === 'x+' ? 1 : -1;
      B.add('frame', box(0.06, s0 + 0.22, s0 + 0.22), x + s * 0.03, y, z);
      B.add(lit, box(0.08, s0, s0), x + s * 0.05, y, z);
      B.add('frame', box(0.2, 0.06, s0 + 0.35), x + s * 0.1, y - s0 / 2 - 0.13, z);
    }
  }

  /* ---------- House: windows face south, coloured metal roof ---------- */
  G.house = function (B, r, x, z, w, d) {
    const cs = [G.height(x - w / 2, z - d / 2), G.height(x + w / 2, z - d / 2), G.height(x - w / 2, z + d / 2), G.height(x + w / 2, z + d / 2)];
    const hi = Math.max.apply(null, cs), lo = Math.min.apply(null, cs);
    const floor = hi + 0.4, baseH = floor - lo + 0.7;
    B.add('concrete', box(w + 0.3, baseH, d + 0.3), x, floor - baseH / 2, z);
    const wall = G.pick(r, G.WALLS), roof = G.pick(r, G.ROOFS), tile = G.tile(wall);
    const storeys = r() < 0.14 ? 2 : 1, H = 2.7 * storeys, top = floor + H, fz = z + d / 2;
    B.add(wall, G.tbox(w, H, d, tile), x, floor + H / 2, z);
    const gh = G.range(r, 1.1, 1.6);
    let chY;
    if (r() < 0.4) {
      B.add(roof, hipRoof(w + 0.7, d + 0.7, gh), x, top - 0.05, z);
      chY = top + gh * 0.5;
    } else {
      const sh = new T.Shape();
      sh.moveTo(-d / 2, 0); sh.lineTo(d / 2, 0); sh.lineTo(0, gh); sh.lineTo(-d / 2, 0);
      const pr = new T.ExtrudeGeometry(sh, { depth: w, bevelEnabled: false });
      pr.translate(0, 0, -w / 2); pr.rotateY(Math.PI / 2); scaleUV(pr, 1 / tile, 1 / tile);
      B.add(wall, pr, x, top, z);
      const a = Math.atan2(gh, d / 2), ls = Math.hypot(d / 2, gh) + 0.55, slab = G.tbox(w + 0.7, 0.09, ls, 2);
      for (const s of [1, -1]) {
        B.add(roof, slab, x, top + gh / 2 - 0.25 * Math.sin(a) + 0.05 * Math.cos(a), z + s * (d / 4 + 0.25 * Math.cos(a) + 0.05 * Math.sin(a)), s * a);
      }
      B.add(roof, box(w + 0.7, 0.12, 0.3), x, top + gh + 0.06, z);
      chY = top + gh * 0.6;
    }
    const left = r() < 0.5, sgn = left ? -1 : 1, dx = x + sgn * (w / 2 - 1.3);
    if (r() < 0.45) {
      const pw = 2.4, pd = 1.9, ph = 2.45, pz = fz + pd / 2;
      B.add(wall, G.tbox(pw, ph, pd, tile), dx, floor + ph / 2, pz);
      B.add(roof, G.tbox(pw + 0.4, 0.08, pd + 0.45, 2), dx, floor + ph + 0.12, pz + 0.05, 0.12);
      B.add('woodDark', box(0.9, 1.95, 0.08), dx - 0.55, floor + 0.98, pz + pd / 2 + 0.03);
      windowAt(B, r, dx + 0.6, floor + 1.45, pz + pd / 2, 'z', 0.7);
      B.add('concrete', box(1.3, 0.4, 0.9), dx - 0.55, floor - 0.15, pz + pd / 2 + 0.45);
    } else {
      B.add('woodDark', box(0.95, 2.0, 0.1), dx, floor + 1.0, fz + 0.04);
      B.add('concrete', box(1.5, 0.4, 1.0), dx, floor - 0.15, fz + 0.5);
    }
    const a0 = left ? x - w / 2 + 2.8 : x - w / 2 + 0.6, a1 = left ? x + w / 2 - 0.6 : x + w / 2 - 2.8;
    const n = Math.max(1, Math.floor((a1 - a0) / 2.1));
    for (let f = 0; f < storeys; f++) {
      const wy = floor + 1.5 + f * 2.7;
      for (let i = 0; i < n; i++) windowAt(B, r, a0 + ((i + 0.5) * (a1 - a0)) / n, wy, fz, 'z');
      windowAt(B, r, x + w / 2, wy, z, 'x+');
      windowAt(B, r, x - w / 2, wy, z, 'x-');
    }
    if (r() < 0.4) {
      const sx = x - sgn * (w / 2 - 0.8);
      B.add('dish', cyl(0.42, 0.34, 0.06, 14), sx, top - 0.35, fz + 0.45, 1.05);
      B.add('pipe', box(0.05, 0.05, 0.45), sx, top - 0.45, fz + 0.22);
    }
    const chx = x + (r() < 0.5 ? -1 : 1) * w * 0.22, chz = z - d * 0.2;
    B.add('chimney', G.tbox(0.55, 2.0, 0.55, 1.2), chx, chY + 0.25, chz);
    let sy = chY + 1.3;
    if (r() < 0.45) { B.add('pipe', cyl(0.11, 0.11, 0.8, 8), chx, chY + 1.6, chz); sy = chY + 2.05; }
    return { smoke: { x: chx, y: sy, z: chz }, wire: new T.Vector3(x + sgn * (w / 2 - 0.3), top - 0.25, fz + 0.1), ground: lo };
  };

  /* ---------- Fence: 3 m panels stepping with the slope ---------- */
  const POST = box(0.13, 2.9, 0.13);
  G.fence = function (B, key, x1, z1, x2, z2) {
    const len = Math.hypot(x2 - x1, z2 - z1);
    if (len < 0.4) return;
    const n = Math.max(1, Math.round(len / 3)), ang = Math.atan2(z2 - z1, x2 - x1), sl = len / n;
    const rep = /Tin|Rust|Red|Teal/.test(key) ? 1.0 : 1.2;
    for (let i = 0; i <= n; i++) {
      const px = x1 + ((x2 - x1) * i) / n, pz = z1 + ((z2 - z1) * i) / n;
      B.add('woodDark', POST, px, G.height(px, pz) + 0.75, pz);
      if (i === n) break;
      const t = (i + 0.5) / n, mx = x1 + (x2 - x1) * t, mz = z1 + (z2 - z1) * t;
      const fh = 2.45 + G.hash01(mx * 1.3, mz * 0.7) * 0.45;
      const g = box(sl + 0.05, fh, 0.08), uv = g.attributes.uv;
      for (let k = 0; k < uv.count; k++) uv.setX(k, (uv.getX(k) * sl) / rep);
      B.add(key, g, mx, G.height(mx, mz) - 0.6 + fh / 2, mz, 0, -ang, (G.hash01(mz, mx) - 0.5) * 0.03);
    }
  };
  G.gate = function (B, key, x, z, w) {
    const y = G.height(x, z);
    B.add(key, box(w, 2.4, 0.14), x, y + 1.0, z);
    B.add('frame', box(w, 0.08, 0.16), x, y + 1.6, z);
    B.add('woodDark', box(0.26, 2.9, 0.26), x - w / 2, y + 0.95, z);
    B.add('woodDark', box(0.26, 2.9, 0.26), x + w / 2, y + 0.95, z);
  };

  /* ---------- Things inside the yard ---------- */
  G.outhouse = function (B, r, x, z) {
    const y = G.height(x, z), lean = (r() - 0.5) * 0.08, wall = G.pick(r, ['fenceRaw', 'fenceRaw', 'fenceDark', 'fenceRust', 'fenceRed']);
    B.add('concrete', box(1.6, 0.25, 1.6), x, y + 0.02, z);
    B.add(wall, G.tbox(1.15, 2.2, 1.15, 1.2), x, y + 1.2, z, 0, 0, lean);
    B.add(r() < 0.5 ? 'roofGrey' : 'fenceRust', G.tbox(1.45, 0.07, 1.5, 2), x, y + 2.36, z, -0.16, 0, lean);
    B.add('woodDark', box(0.66, 1.75, 0.05), x, y + 1.0, z + 0.6, 0, 0, lean);
    B.add('coal', box(0.12, 0.2, 0.06), x, y + 1.65, z + 0.63);
    B.add('pipe', cyl(0.06, 0.06, 2.4, 6), x + 0.42, y + 1.5, z - 0.68);
    return { x, y, z };
  };
  G.tires = function (B, x, z) {
    const y = G.height(x, z), t = new T.TorusGeometry(0.33, 0.12, 6, 14);
    for (let i = 0; i < 3; i++) B.add('tire', t, x + (i % 2) * 0.05, y + 0.12 + i * 0.24, z, Math.PI / 2);
  };
  G.scrap = function (B, r, x, z) {
    const y = G.height(x, z);
    for (let i = 0; i < 4; i++) B.add(G.pick(r, ['scrap', 'woodDark', 'rail', 'fenceRust']), box(G.range(r, 0.6, 2.2), 0.12, G.range(r, 0.3, 1.1)), x + G.range(r, -0.8, 0.8), y + 0.08 + i * 0.1, z + G.range(r, -0.6, 0.6), 0, r() * 3, (r() - 0.5) * 0.3);
  };
  G.coal = function (B, x, z) { B.add('coal', new T.ConeGeometry(1.0, 0.85, 8), x, G.height(x, z) + 0.3, z); };
  G.woodpile = function (B, x, z) {
    const y = G.height(x, z);
    B.add('woodDark', box(1.8, 0.9, 0.8), x, y + 0.35, z);
    B.add('wood', box(1.5, 0.4, 0.7), x, y + 0.95, z);
  };
  G.doghouse = function (B, x, z) {
    const y = G.height(x, z);
    B.add('wood', box(0.9, 0.75, 1.0), x, y + 0.35, z);
    B.add('woodDark', box(1.05, 0.06, 1.15), x, y + 0.78, z, 0.15);
  };
  G.shed = function (B, r, x, z) {
    const y = G.height(x, z);
    B.add(G.pick(r, ['fenceRaw', 'fenceDark', 'fenceTin']), G.tbox(3.0, 2.3, 2.2, 1.2), x, y + 0.95, z);
    B.add(G.pick(r, G.ROOFS), G.tbox(3.4, 0.08, 2.6, 2), x, y + 2.2, z, -0.12);
  };
  G.foundation = function (B, x, z) {
    const y = G.height(x, z);
    B.add('concrete', box(7, 0.9, 6), x, y + 0.1, z);
    B.add('brick', G.tbox(2.2, 0.8, 1.2, 1.2), x + 4.6, y + 0.3, z + 1);
  };
  const WHEEL = cyl(0.32, 0.32, 0.24, 10);
  G.carParts = function (P, c, lights) {
    P(c, box(1.76, 0.62, 4.45), 0, 0.62, 0);
    P('glass', box(1.56, 0.5, 2.3), 0, 1.16, -0.15);
    P(c, box(1.5, 0.06, 1.9), 0, 1.43, -0.25);
    for (const [lx, lz] of [[0.8, 1.42], [-0.8, 1.42], [0.8, -1.42], [-0.8, -1.42]]) P('tire', WHEEL, lx, 0.32, lz, true);
    if (lights) for (const s of [-0.6, 0.6]) {
      P('headlight', box(0.38, 0.14, 0.05), s, 0.74, 2.24);
      P('taillight', box(0.38, 0.12, 0.05), s, 0.78, -2.24);
    }
  };
  G.porterParts = function (P, c, lights, load) {
    P(c, box(1.72, 1.5, 1.45), 0, 1.25, 1.6);
    P('glass', box(1.6, 0.62, 0.06), 0, 1.6, 2.33);
    P('carDark', box(1.76, 0.18, 3.0), 0, 0.72, -0.65);
    for (const s of [-0.86, 0.86]) P(c, box(0.06, 0.42, 3.0), s, 1.0, -0.65);
    P(c, box(1.76, 0.42, 0.06), 0, 1.0, -2.13);
    if (load) P('coal', box(1.4, 0.5, 1.6), 0, 1.06, -0.6);
    for (const [lx, lz] of [[0.8, 1.55], [-0.8, 1.55], [0.8, -1.3], [-0.8, -1.3]]) P('tire', WHEEL, lx, 0.32, lz, true);
    if (lights) for (const s of [-0.62, 0.62]) {
      P('headlight', box(0.32, 0.16, 0.05), s, 0.9, 2.35);
      P('taillight', box(0.25, 0.14, 0.05), s, 0.85, -2.17);
    }
  };
  G.car = function (B, r, x, z, ry) { G.carParts(placer(B, x, G.height(x, z), z, ry), G.pick(r, G.CARS), false); };
  G.porter = function (B, r, x, z, ry) { G.porterParts(placer(B, x, G.height(x, z), z, ry), r() < 0.65 ? 'porterBlue' : 'carWhite', false, r() < 0.5); };

  /* ---------- Poles, lights, trees ---------- */
  const INSUL = cyl(0.05, 0.07, 0.2, 6);
  G.pole = function (B, x, z, lamp, wood, lean) {
    const y = G.height(x, z), key = wood ? 'pole' : 'concPole', a = lean || 0, tx = x - Math.sin(a) * 8.2;
    B.add(key, wood ? cyl(0.12, 0.14, 9.2, 7) : cyl(0.1, 0.16, 9.2, 7), x - Math.sin(a) * 4.1, y + 4.1, z, 0, 0, a);
    B.add(key, box(0.14, 0.14, 1.8), tx, y + 8.2, z);
    for (const o of [-0.75, 0.75]) B.add('insul', INSUL, tx, y + 8.37, z + o);
    if (lamp) {
      B.add('steel', box(0.07, 0.07, 1.3), tx, y + 7.3, z + 0.65);
      B.add('lamp', box(0.3, 0.12, 0.55), tx, y + 7.22, z + 1.25);
    }
    return new T.Vector3(tx, y + 8.47, z);
  };

  /* High-voltage lattice pylon: 4 legs, bracing, insulator strings, crossarms */
  const _a = new T.Vector3(), _b = new T.Vector3(), _d = new T.Vector3(), _up = new T.Vector3(0, 1, 0), _qq = new T.Quaternion();
  function strut(B, key, a, b, th) {
    _d.subVectors(b, a); const len = _d.length(); _d.normalize();
    _qq.setFromUnitVectors(_up, _d);
    const m = new T.Matrix4().compose(_a.addVectors(a, b).multiplyScalar(0.5), _qq, new T.Vector3(1, 1, 1));
    B.addM(key, box(th, len, th), m);
  }
  G.pylon = function (B, x, z, H) {
    const y = G.height(x, z) - 0.3, V = (px, py, pz) => new T.Vector3(x + px, y + py, z + pz);
    const half = (hh) => lerp(3.2, 0.7, Math.pow(hh / H, 0.8));
    const L = 8, lv = [];
    for (let i = 0; i <= L; i++) { const hh = (H * i) / L; lv.push({ hh, s: half(hh) }); }
    const C = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    for (let i = 0; i < L; i++) {
      const a = lv[i], b = lv[i + 1];
      for (let c = 0; c < 4; c++) {
        const [cx, cz] = C[c], [nx, nz] = C[(c + 1) % 4];
        strut(B, 'steelLattice', V(cx * a.s, a.hh, cz * a.s), V(cx * b.s, b.hh, cz * b.s), 0.22);
        strut(B, 'steelLattice', V(cx * a.s, a.hh, cz * a.s), V(nx * b.s, b.hh, nz * b.s), 0.08);
        strut(B, 'steelLattice', V(nx * a.s, a.hh, nz * a.s), V(cx * b.s, b.hh, cz * b.s), 0.08);
        strut(B, 'steelLattice', V(cx * b.s, b.hh, cz * b.s), V(nx * b.s, b.hh, nz * b.s), 0.1);
      }
    }
    const tips = [];
    for (const [hh, span] of [[H * 0.78, 6.5], [H * 0.92, 4.5]]) {
      const s = half(hh);
      for (const sz of [-1, 1]) {
        strut(B, 'steelLattice', V(0, hh, sz * s), V(0, hh, sz * span), 0.18);
        strut(B, 'steelLattice', V(0, hh + 1.6, sz * s), V(0, hh, sz * span), 0.08);
        B.add('insul', cyl(0.09, 0.09, 1.6, 6), x, y + hh - 0.8, z + sz * span);
        tips.push(V(0, hh - 1.6, sz * span));
      }
    }
    strut(B, 'steelLattice', V(0, H, -0.7), V(0, H + 2.5, 0), 0.12);
    tips.push(V(0, H + 2.5, 0));
    return tips;
  };
  G.streetLamp = function (B, x, z, dir) {
    const y = G.height(x, z);
    B.add('steel', cyl(0.07, 0.12, 9, 8), x, y + 4.5, z);
    B.add('steel', box(0.08, 0.08, 2.4), x, y + 8.9, z + dir * 1.15);
    B.add('lamp', box(0.32, 0.14, 0.7), x, y + 8.82, z + dir * 2.3);
    return { x, z: z + dir * 2.3, r: 7 };
  };
  G.tree = function (B, r, x, z) {
    const y = G.height(x, z), h = 4 + r() * 3;
    B.add('trunk', cyl(0.12, 0.2, h * 0.5, 6), x, y + h * 0.25, z);
    B.add('leaf', new T.ConeGeometry(h * 0.27, h * 0.8, 7), x, y + h * 0.58, z);
  };
  G.poplar = function (B, r, x, z) {
    const y = G.height(x, z), h = G.range(r, 9, 14), g = new T.SphereGeometry(1, 7, 6);
    g.scale(h * 0.13, h * 0.42, h * 0.13);
    B.add('trunk', cyl(0.12, 0.22, h * 0.45, 6), x, y + h * 0.22, z);
    B.add('leaf', g, x, y + h * 0.58, z);
  };

  /* ---------- Service buildings ---------- */
  G.kiosk = function (B, x, z) {
    const y = G.height(x, z);
    B.add('concrete', box(4.4, 1.2, 3.6), x, y - 0.3, z);
    B.add('kioskWhite', box(4.0, 2.7, 3.2), x, y + 1.65, z);
    B.add('kiosk', box(4.04, 1.0, 3.24), x, y + 0.8, z);
    B.add('kiosk', box(4.4, 0.18, 3.6), x, y + 3.09, z);
    B.add('signWater', box(3.0, 0.75, 0.06), x, y + 2.45, z + 1.64);
    B.add('frame', box(0.7, 0.55, 0.06), x + 1.2, y + 1.45, z + 1.63);
    B.add('pipe', cyl(0.06, 0.06, 1.2, 8), x - 1.4, y + 0.9, z + 1.72);
  };
  G.shop = function (B, x, z) {
    const y = G.height(x, z);
    B.add('concrete', box(7.4, 1.4, 5.4), x, y - 0.3, z);
    B.add('plasterWhite', box(7, 3.0, 5), x, y + 1.9, z);
    B.add('shopRed', box(7.04, 0.9, 5.04), x, y + 0.85, z);
    B.add('shopRed', box(7.4, 0.2, 5.4), x, y + 3.5, z);
    B.add('signShop', box(4.2, 0.8, 0.06), x, y + 2.85, z + 2.54);
    B.add('woodDark', box(1.0, 2.0, 0.06), x - 1.9, y + 1.4, z + 2.53);
    B.add('frame', box(2.0, 1.3, 0.05), x + 1.3, y + 1.9, z + 2.52);
    B.add('winLit', box(1.8, 1.1, 0.06), x + 1.3, y + 1.9, z + 2.53);
  };

  /* Apartment block (36 × 14 m, 3 m per floor) */
  G.block = function (x, z, floors, color) {
    const w = 36, d = 14, h = floors * 3;
    const gy = Math.min(G.height(x - w / 2, z - d / 2), G.height(x + w / 2, z - d / 2), G.height(x - w / 2, z + d / 2), G.height(x + w / 2, z + d / 2), G.height(x, z));
    const tx = facadePair(floors);
    const face = new T.MeshLambertMaterial({ color, map: tx.day, emissive: 0xffffff, emissiveMap: tx.night, emissiveIntensity: 0 });
    const side = new T.MeshLambertMaterial({ color }), roof = new T.MeshLambertMaterial({ color: 0x7d7a74 });
    const m = new T.Mesh(box(w, h, d), [side, side, roof, roof, face, face]);
    m.position.set(x, gy - 0.3 + h / 2, z);
    m.castShadow = m.receiveShadow = true;
    m.userData = { night: face, mats: [face, side, roof], ground: gy };
    return m;
  };
  G.frame = function (B, x, z, floors, w, d) {
    const gy = Math.min(G.height(x - w / 2, z), G.height(x + w / 2, z), G.height(x, z + d / 2)) - 0.3;
    for (let f = 0; f <= floors; f++) B.add('concrete', box(w, 0.3, d), x, gy + f * 3, z);
    for (let i = 0; i <= 6; i++) for (let j = 0; j <= 2; j++) {
      B.add('concrete', box(0.5, floors * 3, 0.5), x - w / 2 + 0.3 + (i * (w - 0.6)) / 6, gy + (floors * 3) / 2, z - d / 2 + 0.3 + (j * (d - 0.6)) / 2);
    }
    B.add('plasterWhite', box(w, 9, 0.3), x, gy + 4.5, z + d / 2 - 0.15);
  };
  G.crane = function (B, x, z, H) {
    const y = G.height(x, z);
    B.add('concrete', box(5, 1, 5), x, y + 0.2, z);
    B.add('crane', G.tbox(1.7, H, 1.7, 1.7), x, y + H / 2, z);
    B.add('crane', G.tbox(44, 1.3, 1.3, 1.3), x - 22, y + H + 0.65, z);
    B.add('crane', G.tbox(14, 1.1, 1.1, 1.1), x + 7.5, y + H + 0.55, z);
    B.add('concrete', box(3, 2.2, 2), x + 13, y + H - 0.3, z);
    B.add('craneSolid', box(0.5, 6, 0.5), x, y + H + 3, z);
    B.add('craneSolid', box(2, 2, 2), x + 1.9, y + H - 1, z);
    B.add('pipe', box(0.06, 16, 0.06), x - 30, y + H - 7.5, z);
  };

  /* ---------- Flood channels, culverts, bus stops ---------- */
  G.culvert = function (B, x) {
    for (const z of [57.3, 68.2]) {
      const y = G.height(x, z);
      B.add('concrete', box(3.4, 2.2, 0.6), x, y + 0.1, z);
      B.add('pipe', cyl(0.75, 0.75, 0.64, 16), x, y + 0.15, z, Math.PI / 2);
    }
  };
  G.channel = function (B, k) {
    const zm = G.zM(G.gullyX(k, 110));
    for (let z = 70; z < zm - 1.5; z += 3) {
      const x = G.gullyX(k, z + 1.5), x2 = G.gullyX(k, z + 3), ang = Math.atan2(x2 - G.gullyX(k, z), 3), y = G.height(x, z + 1.5);
      for (const s of [-2.3, 2.3]) B.add('concrete', box(0.35, 1.9, 3.1), x + s, y + 0.55, z + 1.5, 0, ang, 0);
    }
  };
  G.busStop = function (B, x, z, back) {
    const y = G.height(x, z);
    for (const [ox, oz] of [[-1.9, -0.7], [1.9, -0.7], [-1.9, 0.7], [1.9, 0.7]]) B.add('steel', box(0.1, 2.5, 0.1), x + ox, y + 1.25, z + oz);
    B.add('roofBlue', G.tbox(4.4, 0.12, 2.0, 2), x, y + 2.55, z);
    B.add('glassPanel', box(4.0, 1.8, 0.05), x, y + 1.35, z + back * 0.75);
    B.add('wood', box(3.0, 0.08, 0.45), x, y + 0.5, z + back * 0.45);
    B.add('steel', box(0.08, 2.6, 0.08), x + 2.6, y + 1.3, z - back * 0.6);
    B.add('kiosk', box(0.6, 0.6, 0.05), x + 2.6, y + 2.5, z - back * 0.6);
  };

  /* ---------- Supermarket, sports court, greenhouse, vegetable patch ---------- */
  G.market = function (B, r, p) {
    const cx = (p.x0 + p.x1) / 2, w = Math.min(28, p.x1 - p.x0 - 3), d = Math.min(13, (p.z1 - p.z0) * 0.55), zc = p.z0 + 1.6 + d / 2;
    const cs = [G.height(cx - w / 2, zc - d / 2), G.height(cx + w / 2, zc - d / 2), G.height(cx - w / 2, zc + d / 2), G.height(cx + w / 2, zc + d / 2)];
    const hi = Math.max.apply(null, cs), lo = Math.min.apply(null, cs), base = hi + 0.3, bh = base - lo + 0.6;
    B.add('concrete', box(w + 0.6, bh, d + 0.6), cx, base - bh / 2, zc);
    B.add('plasterWhite', box(w, 6, d), cx, base + 3, zc);
    B.add('marketGreen', box(w + 0.1, 1.1, d + 0.1), cx, base + 5.6, zc);
    B.add('signMarket', box(11, 1.5, 0.08), cx, base + 5.4, zc + d / 2 + 0.1);
    B.add('frame', box(w * 0.55 + 0.2, 2.8, 0.05), cx, base + 1.6, zc + d / 2 + 0.02);
    B.add('winLit', box(w * 0.55, 2.6, 0.06), cx, base + 1.6, zc + d / 2 + 0.04);
    B.add('steel', box(w * 0.6, 0.12, 2.2), cx, base + 3.2, zc + d / 2 + 1.1);
    for (let i = 0; i < 6; i++) {
      const x = cx - 13 + i * 5.2, z = p.z1 - 4.2;
      B.add('paint', box(0.12, 0.03, 4.8), x - 1.3, G.height(x - 1.3, z) + 0.03, z);
      if (r() < 0.55) G.car(B, r, x + 1.3, z, Math.PI);
    }
  };
  G.court = function (B, p) {
    const cx = (p.x0 + p.x1) / 2, cz = (p.z0 + p.z1) / 2, w = Math.min(18, p.x1 - p.x0 - 3), d = Math.min(11, p.z1 - p.z0 - 4);
    const hi = Math.max(G.height(cx - w / 2, cz + d / 2), G.height(cx + w / 2, cz + d / 2)), lo = Math.min(G.height(cx - w / 2, cz - d / 2), G.height(cx + w / 2, cz - d / 2));
    const th = hi - lo + 0.5;
    B.add('concrete', box(w + 1, th, d + 1), cx, hi + 0.15 - th / 2, cz);
    B.add('court', box(w, 0.06, d), cx, hi + 0.18, cz);
    for (const s of [-1, 1]) {
      B.add('steel', cyl(0.08, 0.08, 3.4, 8), cx + s * (w / 2 + 0.3), hi + 1.85, cz);
      B.add('frame', box(0.06, 1.0, 1.6), cx + s * (w / 2 - 0.1), hi + 3.2, cz);
      B.add('shopRed', new T.TorusGeometry(0.23, 0.025, 4, 16), cx + s * (w / 2 - 0.45), hi + 2.95, cz, Math.PI / 2);
    }
  };
  G.greenhouse = function (B, x, z) {
    const y = G.height(x, z), g = new T.CylinderGeometry(1.6, 1.6, 6, 12, 1, true, 0, Math.PI);
    g.rotateZ(Math.PI / 2);
    B.add('greenhouse', g, x, y + 0.05, z);
  };
  G.garden = function (B, x, z) { B.add('garden', box(4, 0.14, 6), x, G.height(x, z) + 0.05, z); };
})();
