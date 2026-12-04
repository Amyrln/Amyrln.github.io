/* Ger District 3D — embeddable view for the 1KM site.
   GER.mount(canvas) draws the model into an existing <canvas> and returns
   { zoom(f), rotate(dAz, dEl), set({ rain, flood, night }), dispose() }.
   Works with the three.js build the page already loads (window.THREE). */
(function () {
  'use strict';
  const G = window.GER;
  if (!G || !G.buildStatic) return;
  const smooth = G.smooth, lerp = G.lerp;
  const REDUCE = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  let world = null;

  function label(T, text) {
    const c = document.createElement('canvas'), g = c.getContext('2d'), fs = 34, pad = 22;
    g.font = '700 ' + fs + 'px Inter, system-ui, sans-serif';
    const w = Math.ceil(g.measureText(text).width) + pad * 2, h = 64;
    c.width = w; c.height = h;
    g.font = '700 ' + fs + 'px Inter, system-ui, sans-serif';
    g.fillStyle = 'rgba(1,15,50,0.86)'; g.strokeStyle = '#13647F'; g.lineWidth = 3;
    g.beginPath(); g.moveTo(h / 2, 2); g.lineTo(w - h / 2, 2); g.arc(w - h / 2, h / 2, h / 2 - 2, -Math.PI / 2, Math.PI / 2);
    g.lineTo(h / 2, h - 2); g.arc(h / 2, h / 2, h / 2 - 2, Math.PI / 2, Math.PI * 1.5); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#FFFFFF'; g.textBaseline = 'middle'; g.fillText(text, pad, h / 2 + 2);
    const tex = new T.CanvasTexture(c);
    const sp = new T.Sprite(new T.SpriteMaterial({ map: tex, depthTest: false, depthWrite: false, sizeAttenuation: false, transparent: true }));
    sp.userData.aspect = w / h;
    sp.center.set(0.5, 0);
    sp.renderOrder = 10;
    return sp;
  }

  function createWorld(T) {
    G.Q.step = 2.0; G.Q.trees = 9000; G.Q.willows = 1500;
    const scene = new T.Scene();
    scene.fog = new T.FogExp2(0xc8dbe7, 0.00125);

    const skyU = {
      top: { value: new T.Color() }, bottom: { value: new T.Color() }, uCloud: { value: 0.3 },
      uCloudCol: { value: new T.Color() }, uTime: { value: 0 }, uStars: { value: 0 },
    };
    const sky = new T.Mesh(new T.SphereGeometry(3000, 40, 20), new T.ShaderMaterial({
      uniforms: skyU, side: T.BackSide, depthWrite: false, fog: false,
      vertexShader: 'varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: [
        'uniform vec3 top; uniform vec3 bottom; uniform float uCloud; uniform vec3 uCloudCol; uniform float uTime; uniform float uStars;',
        'varying vec3 vDir;',
        'float hh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }',
        'float nn(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);',
        '  return mix(mix(hh(i), hh(i + vec2(1.0, 0.0)), u.x), mix(hh(i + vec2(0.0, 1.0)), hh(i + vec2(1.0, 1.0)), u.x), u.y); }',
        'float fb(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++){ s += a * nn(p); p = p * 2.03 + 17.0; a *= 0.5; } return s / 0.97; }',
        'void main(){',
        '  vec3 d = normalize(vDir);',
        '  vec3 col = mix(bottom, top, smoothstep(-0.02, 0.45, d.y));',
        '  if (d.y > 0.0) {',
        '    vec2 p = d.xz / (d.y + 0.12) * 1.4 + vec2(uTime * 0.006, uTime * 0.002);',
        '    float c = fb(p);',
        '    float cov = smoothstep(1.0 - uCloud - 0.08, 1.0 - uCloud + 0.32, c) * smoothstep(0.0, 0.16, d.y);',
        '    col = mix(col, uCloudCol * (0.82 + 0.3 * c), cov * 0.92);',
        '    vec2 sp = floor(d.xz / (d.y + 0.35) * 260.0);',
        '    col += vec3(step(0.9972, hh(sp)) * uStars * (1.0 - cov) * smoothstep(0.08, 0.35, d.y));',
        '  }',
        '  gl_FragColor = vec4(col, 1.0);',
        '}',
      ].join('\n'),
    }));
    sky.renderOrder = -1;
    scene.add(sky);

    const hemi = new T.HemisphereLight(0xffffff, 0x887755, 0.6);
    const sun = new T.DirectionalLight(0xffffff, 1);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -230, right: 230, top: 230, bottom: -230, near: 20, far: 1200 });
    sun.shadow.camera.updateProjectionMatrix();
    sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.3;
    sun.target.position.set(0, 0, -20);
    scene.add(hemi, sun, sun.target);

    /* Palettes: d/n = day/night, r = rain (summer only here) */
    const RAW = {
      sd: { top: 0x4a8fd6, bottom: 0xcfe1ec, fog: 0xc8dbe7, fogD: 0.00125, sun: 0xfff1dc, sunI: 1.05, hemiS: 0xd6e8ff, hemiG: 0x8a7a5a, hemiI: 0.6, sunPos: [170, 260, 230], cloud: 0xf6f8fa, cov: 0.32, smoke: 0x9a9a98, smoke2: 0xd6d6d4 },
      sn: { top: 0x07101e, bottom: 0x1f2f48, fog: 0x1b273a, fogD: 0.0017, sun: 0x9db2dc, sunI: 0.28, hemiS: 0x3d4c6b, hemiG: 0x1a1c22, hemiI: 0.36, sunPos: [-160, 280, 120], cloud: 0x2a3446, cov: 0.25, smoke: 0x4a4f58, smoke2: 0x6a707a },
      rd: { top: 0x58616a, bottom: 0x939ba1, fog: 0x8c949a, fogD: 0.0013, sun: 0xd8dde2, sunI: 0.28, hemiS: 0xc8cfd5, hemiG: 0x6f6a60, hemiI: 0.85, sunPos: [120, 320, 160], cloud: 0x6e767e, cov: 0.97, smoke: 0x8a8a88, smoke2: 0xb0b0ae },
      rn: { top: 0x0a0d11, bottom: 0x22272d, fog: 0x1d2227, fogD: 0.0016, sun: 0x8090a8, sunI: 0.12, hemiS: 0x343c46, hemiG: 0x16181a, hemiI: 0.34, sunPos: [-120, 320, 120], cloud: 0x1f252c, cov: 0.97, smoke: 0x45484d, smoke2: 0x5d6066 },
    };
    const SCALAR = { fogD: 1, sunI: 1, hemiI: 1, cov: 1 };
    const pal = (p) => { const o = {}; for (const k in p) o[k] = k === 'sunPos' ? new T.Vector3().fromArray(p[k]) : SCALAR[k] ? p[k] : new T.Color(p[k]); return o; };
    const PAL = {};
    for (const k in RAW) PAL[k] = pal(RAW[k]);
    const mixPal = (a, b, t, out) => {
      for (const k in a) { if (a[k].isColor || a[k].isVector3) out[k].copy(a[k]).lerp(b[k], t); else out[k] = a[k] + (b[k] - a[k]) * t; }
      return out;
    };
    const C = pal(RAW.sd), R = pal(RAW.sd);

    const S = G.buildStatic();
    scene.add(S.root);
    const D = G.buildDistrict(20261013, S);
    scene.add(D.root);
    S.water.material.uniforms.uOut.value.forEach((v, i) => { const o = D.outlets[i]; if (o) v.set(o[0], o[1], o[2]); else v.set(0, 0, 0); });

    const labels = S.labels.filter((l) => l.text !== 'Apartments').map((l) => {
      const sp = label(T, l.text);
      sp.position.copy(l.pos);
      scene.add(sp);
      return sp;
    });

    const target = { n: 0, flood: 0, rain: 0 }, cur = { n: 0, flood: 0, rain: 0 }, last = { n: -1, rain: -1 };
    let front = 0, wet = 0;

    function applyLook(force) {
      if (!force && Math.abs(cur.n - last.n) < 1e-4 && Math.abs(cur.rain - last.rain) < 1e-4) return;
      mixPal(PAL.sd, PAL.sn, cur.n, C); mixPal(PAL.rd, PAL.rn, cur.n, R); mixPal(C, R, cur.rain, C);
      skyU.top.value.copy(C.top); skyU.bottom.value.copy(C.bottom);
      skyU.uCloud.value = C.cov; skyU.uCloudCol.value.copy(C.cloud);
      skyU.uStars.value = cur.n * (1 - cur.rain);
      scene.fog.color.copy(C.fog); scene.fog.density = C.fogD;
      sun.color.copy(C.sun); sun.intensity = C.sunI; sun.position.copy(sun.target.position).add(C.sunPos);
      hemi.color.copy(C.hemiS); hemi.groundColor.copy(C.hemiG); hemi.intensity = C.hemiI;
      const n = cur.n, M = G.mats;
      M.winLit.emissiveIntensity = n * 1.1; M.toonoGlass.emissiveIntensity = n * 0.9; M.lamp.emissiveIntensity = n * 1.5;
      M.headlight.emissiveIntensity = 0.15 + n * 1.4; M.taillight.emissiveIntensity = 0.1 + n * 1.1;
      M.signWater.emissiveIntensity = M.signShop.emissiveIntensity = M.signMarket.emissiveIntensity = n * 0.6;
      S.night.forEach((m) => { m.emissiveIntensity = n * 0.95; });
      S.glow.material.opacity = n * 0.8;
      const u = D.smoke.material.uniforms;
      u.uColA.value.copy(C.smoke); u.uColB.value.copy(C.smoke2); u.uWinter.value = 0;
      S.rain.material.uniforms.uColor.value.setScalar(lerp(0.82, 0.35, n));
      labels.forEach((sp) => { sp.material.opacity = lerp(1, 0.85, n); });
      if (force) {
        const ud = S.terrain.userData, arr = S.terrain.geometry.attributes.color;
        arr.array.set(ud.sum); arr.needsUpdate = true;
      }
      last.n = cur.n; last.rain = cur.rain;
    }
    applyLook(true);

    const fwd = new T.Vector3();
    function step(dt, t, camera, scale) {
      const k = Math.min(1, dt * (REDUCE ? 20 : 2.6));
      cur.n += (target.n - cur.n) * k; if (Math.abs(target.n - cur.n) < 1e-3) cur.n = target.n;
      cur.flood += (target.flood - cur.flood) * Math.min(1, dt * (REDUCE ? 20 : 0.9));
      if (Math.abs(target.flood - cur.flood) < 2e-3) cur.flood = target.flood;
      cur.rain += (target.rain - cur.rain) * Math.min(1, dt * (REDUCE ? 20 : 1.4));
      if (Math.abs(target.rain - cur.rain) < 2e-3) cur.rain = target.rain;
      if (cur.rain > 0.03) front = Math.min(1.05, front + dt * (REDUCE ? 1 : 0.02 + 0.065 * cur.rain));
      else if (cur.rain < 0.01) front = 0;
      wet = Math.max(0, Math.min(1, wet + ((cur.rain > 0.05 && front > 0.95) || cur.flood > 2.7 ? dt * 0.25 : -dt * 0.02)));
      applyLook(false);

      const wu = S.water.material.uniforms, muddy = smooth(0.05, 1.2, cur.flood);
      wu.uTime.value = t; wu.uMud.value = muddy; wu.uIce.value = 0;
      wu.uFlow.value = lerp(1, 3.2, muddy); wu.uAmp.value = lerp(0.35, 0.6, muddy); wu.uOpacity.value = lerp(0.66, 0.96, muddy);
      wu.uSky.value.copy(C.bottom); wu.uSkyTop.value.copy(C.top);
      wu.uSunDir.value.copy(C.sunPos).normalize();
      wu.uSunCol.value.copy(C.sun).multiplyScalar(C.sunI * (1 - cur.rain * 0.7));
      wu.uLight.value = Math.min(1.1, Math.max(0.15, C.sunI * 0.55 + C.hemiI * 0.6));
      wu.uFogColor.value.copy(C.fog); wu.uFogDensity.value = C.fogD;
      S.water.position.y = cur.flood;

      const su = D.smoke.material.uniforms;
      su.uTime.value = t; su.uOn.value = 1 - cur.rain * 0.8; su.uScale.value = scale;
      skyU.uTime.value = t;
      sky.position.copy(camera.position);

      const sw = D.stream.material.uniforms;
      D.stream.visible = cur.rain > 0.01;
      sw.uTime.value = t; sw.uAmt.value = cur.rain; sw.uFront.value = front;
      sw.uLight.value = wu.uLight.value; sw.uSky.value.copy(C.bottom); sw.uFogColor.value.copy(C.fog); sw.uFogDensity.value = C.fogD;
      S.terrain.material.color.setScalar(lerp(1, 0.78, cur.rain));

      const glow = smooth(0.35, 0.95, cur.n);
      const pu = D.seep.material.uniforms;
      D.seep.visible = glow > 0.01;
      pu.uTime.value = t; pu.uGlow.value = glow; pu.uFlood.value = cur.flood; pu.uScale.value = scale;
      D.stain.visible = glow > 0.01;
      D.stain.material.opacity = glow * (0.42 + 0.1 * Math.sin(t * 2));
      const cu = D.carrier.material.uniforms;
      cu.uTime.value = t; cu.uGlow.value = glow; cu.uScale.value = scale;
      G.updateCarriers(D.carrier, dt, cur.rain, front, cur.flood, glow);
      sw.uGlow.value = glow * smooth(0.05, 0.4, cur.rain);
      wu.uPlume.value = glow * wet;

      S.traffic.forEach((c) => {
        c.position.x += c.userData.dir * c.userData.speed * dt * (1 - cur.rain * 0.45);
        if (c.position.x > 430) c.position.x = -430;
        if (c.position.x < -430) c.position.x = 430;
      });

      S.rain.visible = cur.rain > 0.01;
      if (S.rain.visible) {
        const ru = S.rain.material.uniforms;
        camera.getWorldDirection(fwd);
        ru.uCenter.value.copy(camera.position).addScaledVector(fwd, 70);
        ru.uTime.value = t; ru.uAmt.value = cur.rain;
      }
    }

    return {
      scene, labels, cur, step,
      set(o) {
        if ('night' in o) target.n = o.night ? 1 : 0;
        if ('rain' in o) target.rain = o.rain ? 1 : 0;
        if ('flood' in o) target.flood = o.flood ? 3.2 : 0;
      },
    };
  }

  G.mount = function (canvas, opts) {
    const T = window.THREE;
    opts = opts || {};
    if (!world) world = createWorld(T);
    if (opts.state) world.set(opts.state);
    const renderer = new T.WebGLRenderer({ canvas, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = T.PCFSoftShadowMap;
    const camera = new T.PerspectiveCamera(48, 1, 1, 6000);
    const tgt = new T.Vector3(0, 20, 5);
    const v = { az: 2.54, el: 0.26, dist: 530, zf: 1, idle: -1e9, raf: 0, pts: new Map(), pinch: 0, scale: 500 };

    const fit = () => {
      const w = canvas.clientWidth || 390, h = canvas.clientHeight || 480;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      v.scale = renderer.domElement.height * 0.5 * camera.projectionMatrix.elements[5];
      world.labels.forEach((sp) => { const hgt = 0.042; sp.scale.set(hgt * sp.userData.aspect, hgt, 1); });
    };
    const down = (e) => {
      v.pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      v.idle = performance.now();
      if (v.pts.size === 2) { const [a, b] = [...v.pts.values()]; v.pinch = Math.hypot(a.x - b.x, a.y - b.y); }
      try { canvas.setPointerCapture(e.pointerId); } catch (_) { /* ignore */ }
    };
    const move = (e) => {
      const p = v.pts.get(e.pointerId);
      if (!p) return;
      const dx = e.clientX - p.x, dy = e.clientY - p.y;
      p.x = e.clientX; p.y = e.clientY;
      if (v.pts.size === 1) {
        v.az -= dx * 0.006;
        v.el = Math.min(1.3, Math.max(0.06, v.el + dy * 0.004));
      } else if (v.pts.size === 2) {
        const [a, b] = [...v.pts.values()], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (v.pinch > 0) v.zf = Math.min(1.6, Math.max(0.3, v.zf * (v.pinch / d)));
        v.pinch = d;
      }
      v.idle = performance.now();
    };
    const up = (e) => { v.pts.delete(e.pointerId); if (v.pts.size < 2) v.pinch = 0; v.idle = performance.now(); };
    const wheel = (e) => {
      if (!e.ctrlKey) return;
      e.preventDefault();
      v.zf = Math.min(1.6, Math.max(0.3, v.zf * (1 + e.deltaY * 0.01)));
      v.idle = performance.now();
    };
    canvas.addEventListener('pointerdown', down);
    canvas.addEventListener('pointermove', move);
    canvas.addEventListener('pointerup', up);
    canvas.addEventListener('pointercancel', up);
    canvas.addEventListener('wheel', wheel, { passive: false });
    const ro = window.ResizeObserver ? new ResizeObserver(fit) : null;
    if (ro) ro.observe(canvas);
    fit();

    let lastT = performance.now(), t = 0;
    const tick = (now) => {
      const dt = Math.min(0.1, (now - lastT) / 1000);
      lastT = now; t += dt;
      if (!REDUCE && v.pts.size === 0 && now - v.idle > 3000) v.az += dt * 0.05;
      const dist = v.dist * v.zf, ce = Math.cos(v.el);
      camera.position.set(tgt.x + dist * ce * Math.sin(v.az), tgt.y + dist * Math.sin(v.el), tgt.z + dist * ce * Math.cos(v.az));
      const floor = Math.max(G.height(camera.position.x, camera.position.z) + 5, world.cur.flood + 3);
      if (camera.position.y < floor) camera.position.y = floor;
      camera.lookAt(tgt);
      world.step(dt, t, camera, v.scale);
      renderer.render(world.scene, camera);
      v.raf = requestAnimationFrame(tick);
    };
    v.raf = requestAnimationFrame(tick);

    return {
      zoom(f) { v.zf = Math.min(1.6, Math.max(0.3, v.zf * f)); v.idle = performance.now(); },
      rotate(da, de) { v.az += da; v.el = Math.min(1.3, Math.max(0.06, v.el + de)); v.idle = performance.now(); },
      set(o) { world.set(o); },
      dispose() {
        cancelAnimationFrame(v.raf);
        canvas.removeEventListener('pointerdown', down);
        canvas.removeEventListener('pointermove', move);
        canvas.removeEventListener('pointerup', up);
        canvas.removeEventListener('pointercancel', up);
        canvas.removeEventListener('wheel', wheel);
        if (ro) ro.disconnect();
        renderer.dispose();
      },
    };
  };
})();
