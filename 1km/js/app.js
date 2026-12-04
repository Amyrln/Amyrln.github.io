/* 1KM public site: welcome, about, map, 3D ger district, member sign-up.
   Built from the 1KM design canvas (phone and desktop layouts). */
(function () {
  'use strict';
  const { html, render, Component: PComponent } = window.htmPreact;
  const isPhone = () => window.innerWidth < 900;

  function phoneWrap(child) {
    const W = window.innerWidth, H = window.innerHeight, s = Math.min(W / 390, 1.25);
    const left = Math.max(0, (W - 390 * s) / 2);
    return html`<div style="position: fixed; inset: 0; overflow: hidden; background: #1E294A"><div style=${'position: absolute; top: 0; left: ' + left + 'px; width: 390px; height: ' + (H / s) + 'px; transform: scale(' + s + '); transform-origin: 0 0'}>${child}</div></div>`;
  }

  function viewPhone(v) {
    return html`<div id="ph-root" style="width: 390px; height: 100%; position: relative; overflow: hidden; background: #1E294A; font-family: 'Public Sans', system-ui, sans-serif; color: #FFFFFF">

${v.isWelcome ? html`
<section style="position: absolute; inset: 0; background: radial-gradient(circle at 50% 47%, #26386A 0%, #1E294A 62%)">
<svg width="390" height="844" viewBox="0 0 390 844" aria-hidden="true" style="position: absolute; inset: 0">
<g class="km-spin"><circle cx="195" cy="400" r="232" fill="none" stroke="#11C3D8" stroke-width="2.5" stroke-dasharray="16 11"></circle></g>
<g fill="none" stroke="#13647F" stroke-opacity="0.7" stroke-width="1.2"><circle cx="195" cy="400" r="212"></circle><circle cx="195" cy="400" r="190"></circle><circle cx="195" cy="400" r="170"></circle></g>
<circle cx="195" cy="400" r="150" fill="#010F32" stroke="#13647F" stroke-width="8"></circle>
<circle class="km-rip" cx="195" cy="400" r="200" fill="none" stroke="#0FEEFF" stroke-width="1.5"></circle>
<circle class="km-rip" cx="195" cy="400" r="200" fill="none" stroke="#0FEEFF" stroke-width="1.5" style="animation-delay: 1.2s"></circle>
<circle class="km-rip" cx="195" cy="400" r="200" fill="none" stroke="#0FEEFF" stroke-width="1.5" style="animation-delay: 2.4s"></circle>
<line x1="306" y1="289" x2="361" y2="234" stroke="#11C3D8" stroke-width="1.2"></line>
<g fill="#11C3D8" font-family="Public Sans, sans-serif" font-weight="700" font-size="10"><text x="322" y="290">250 m</text><text x="341" y="270">500 m</text></g>
<text x="361" y="224" text-anchor="middle" fill="#0FEEFF" font-family="Public Sans, sans-serif" font-weight="700" font-size="13">1 KM</text>
</svg>
<div class="km-up" style="position: absolute; top: 18px; left: 24px; right: 24px; display: flex; justify-content: space-between; font-size: 12px; font-weight: 700; letter-spacing: 0.5px; padding-bottom: 10px; border-bottom: 1px solid #11C3D8">
<span>TOMYO SCHOOL</span><span>ULAANBAATAR, MONGOLIA</span>
</div>
<div style="position: absolute; left: 12px; top: 318px; writing-mode: vertical-rl; transform: rotate(180deg); font-size: 11px; font-weight: 700; letter-spacing: 1px; color: #11C3D8">SDG 11 · SUSTAINABLE CITIES</div>
<div style="position: absolute; top: 314px; left: 45px; width: 300px; display: flex; flex-direction: column; align-items: center; text-align: center">
<div class="km-up" style="animation-delay: 0.2s; font-size: 13px; font-weight: 700; letter-spacing: 3px; color: #0FEEFF">WELCOME TO</div>
<img class="km-pop" src="img/logo-1km.png" alt="1KM" style="animation-delay: 0.5s; margin-top: 14px; width: 170px; height: 104px; object-fit: contain" />
<div class="km-up" style="animation-delay: 1.2s; margin-top: 16px; font-family: 'Public Sans', sans-serif; font-style: italic; font-weight: 500; letter-spacing: 0; font-size: 16px">A better city, one KM at a time.</div>
</div>
<div style="position: absolute; left: 24px; right: 24px; bottom: 112px; height: 3px; border-radius: 3px; background: #13647F; overflow: hidden"><div class="km-bar" style="height: 3px; width: 100%; background: #0FEEFF"></div></div>
<div style="position: absolute; left: 24px; right: 24px; bottom: 58px; height: 44px; display: flex; align-items: center; justify-content: space-between">
<span style="font-size: 12px; font-weight: 700; color: #0FEEFF">1KM · TomYo School</span>
<button type="button" onClick=${v.skip} style="height: 44px; padding: 0 4px 0 12px; border: 0; background: transparent; color: #FFFFFF; font: 600 14px 'Public Sans', sans-serif; cursor: pointer; display: flex; align-items: center; gap: 6px">Skip<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0FEEFF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"></path></svg></button>
</div>
<div aria-hidden="true" style="position: absolute; left: 0; right: 0; bottom: 0; height: 44px; background: repeating-linear-gradient(#13647F 0 3px, transparent 3px 12px)"></div>
</section>
` : null}

${v.isIntro ? html`
<section class="km-in" style="position: absolute; inset: 0; display: flex; flex-direction: column">
<div style="margin: 0 24px; height: 64px; flex: none; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid #11C3D8">
<img src="img/logo-1km.png" alt="1KM" style="width: 48px; height: 30px; object-fit: contain" />
<span style="font-size: 12px; font-weight: 700; letter-spacing: 1.2px; color: #A9B8D6">${v.stepLabel}</span>
</div>
<div style="flex: 1; min-height: 0; overflow-y: auto">
<div style="position: relative; width: 390px; height: 300px; margin-top: 6px">
<svg width="390" height="300" viewBox="0 0 390 300" role="img" aria-label="Every year, one cycle: pick a problem, research it, build a solution, act. This year: flooding." style="position: absolute; inset: 0">
<g class="cy-in"><g class="cy-rot"><circle cx="195" cy="160" r="104" fill="none" stroke="#13647F" stroke-width="1.5" stroke-dasharray="10 9"></circle></g></g>
<circle class="cy-draw" cx="195" cy="160" r="82" fill="none" stroke="#11C3D8" stroke-width="2" pathLength="100" transform="rotate(-90 195 160)"></circle>
<g class="cy-fade"><path d="M-5 -5L6 0L-5 5Z" fill="#11C3D8" transform="translate(253 102) rotate(45)"></path><path d="M-5 -5L6 0L-5 5Z" fill="#11C3D8" transform="translate(253 218) rotate(135)"></path><path d="M-5 -5L6 0L-5 5Z" fill="#11C3D8" transform="translate(137 218) rotate(225)"></path><path d="M-5 -5L6 0L-5 5Z" fill="#11C3D8" transform="translate(137 102) rotate(315)"></path></g>
<g class="cy-mid" fill="#FFFFFF" font-family="Public Sans, sans-serif" font-weight="700" font-size="16" text-anchor="middle"><text x="195" y="155">1 YEAR</text><text x="195" y="176">1 PROBLEM</text></g>
<circle class="cy-burst" cx="195" cy="160" r="96" fill="none" stroke="#0FEEFF" stroke-width="2.5"></circle>
<circle class="cy-burst" cx="195" cy="160" r="96" fill="none" stroke="#0FEEFF" stroke-width="1.5" style="animation-delay: 3.85s"></circle>
<circle class="cy-ping" cx="195" cy="78" r="18" fill="none" stroke="#0FEEFF" stroke-width="2"></circle>
<g class="cy-node" style="animation-delay: 0.5s"><circle cx="195" cy="78" r="22" fill="#13647F" fill-opacity="0.6"></circle><circle cx="195" cy="78" r="16" fill="#0FEEFF"></circle><text x="195" y="82.5" text-anchor="middle" fill="#010F32" font-family="Public Sans, sans-serif" font-weight="700" font-size="12">01</text></g>
<g class="cy-node" style="animation-delay: 0.75s"><circle cx="277" cy="160" r="22" fill="#13647F" fill-opacity="0.6"></circle><circle cx="277" cy="160" r="16" fill="#0FEEFF"></circle><text x="277" y="164.5" text-anchor="middle" fill="#010F32" font-family="Public Sans, sans-serif" font-weight="700" font-size="12">02</text></g>
<g class="cy-node" style="animation-delay: 1.0s"><circle cx="195" cy="242" r="22" fill="#13647F" fill-opacity="0.6"></circle><circle cx="195" cy="242" r="16" fill="#0FEEFF"></circle><text x="195" y="246.5" text-anchor="middle" fill="#010F32" font-family="Public Sans, sans-serif" font-weight="700" font-size="12">03</text></g>
<g class="cy-node" style="animation-delay: 1.25s"><circle cx="113" cy="160" r="22" fill="#13647F" fill-opacity="0.6"></circle><circle cx="113" cy="160" r="16" fill="#0FEEFF"></circle><text x="113" y="164.5" text-anchor="middle" fill="#010F32" font-family="Public Sans, sans-serif" font-weight="700" font-size="12">04</text></g>
<g class="cy-fade" fill="#FFFFFF" font-family="Public Sans, sans-serif" font-weight="700" font-size="11.5" letter-spacing="1.2">
<text x="195" y="38" text-anchor="middle">PICK</text>
<text x="307" y="164" text-anchor="start">RESEARCH</text>
<text x="195" y="290" text-anchor="middle">BUILD</text>
<text x="83" y="164" text-anchor="end">ACT</text>
</g>
</svg>
<div class="cy-card" style="position: absolute; left: 107px; top: 118px; width: 176px; height: 84px; box-sizing: border-box; padding: 8px 12px; border-radius: 12px; background: #10607A; border: 1.5px solid #0FEEFF; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; text-align: center">
<span style="font-size: 10.5px; font-weight: 700; letter-spacing: 1.6px; color: #0FEEFF">THIS YEAR</span>
<span style="font-family: 'Public Sans', sans-serif; font-weight: 700; font-size: 24px; line-height: 1.1; color: #FFFFFF">FLOODING</span>
<span style="font-size: 11.5px; color: #E2F3F8">Khoroo 4 & 5</span>
</div>
</div>
<div style="padding: 32px 24px 16px; display: flex; flex-direction: column; gap: 22px">
<div class="cy-after" style="animation-delay: 4.1s; display: flex; flex-direction: column; gap: 14px">
<h1 style="margin: 0; text-align: center; font-family: 'Public Sans', sans-serif; font-style: italic; font-weight: 500; letter-spacing: 0; font-size: 19px; line-height: 1.25; color: #FFFFFF">A better city, one KM at a time.</h1>
<p style="margin: 0; font-size: 14px; line-height: 1.6; color: #C9D4EA">1KM is a student-led urban research project at TomYo School. We choose real problems within a 1 km radius of our school and investigate their root causes through observation, interviews, surveys, mapping and data analysis. We then develop practical solutions and present evidence-based recommendations to professionals, local officials and the community.</p>
</div>
<div class="cy-after" style="animation-delay: 4.35s; display: flex; flex-direction: column; gap: 10px">
<span style="font-size: 12px; font-weight: 700; letter-spacing: 1.2px; color: #0FEEFF">TOPICS</span>
<div class="km-topics" style="display: flex; gap: 8px; overflow-x: auto; margin: 0 -24px; padding: 0 24px; scroll-snap-type: x mandatory; scrollbar-width: none">
${(v.topics || []).map((t, $index) => html`
<div style="flex: none; width: 122px; box-sizing: border-box; padding: 11px 12px 12px; border-radius: 4px; background: ${t.bg}; border-top: 3px solid ${t.bar}; display: flex; flex-direction: column; gap: 4px; scroll-snap-align: start">
<span style="font-size: 11px; font-weight: 700; color: ${t.yearColor}">${t.year}</span>
<span style="font-family: 'Public Sans', sans-serif; font-weight: 700; font-size: 16px; line-height: 1.2">${t.name}</span>
</div>
`)}
</div>
<span style="font-size: 12.5px; color: #A9B8D6">Future topics are ideas. Members choose each year.</span>
</div>
<div class="cy-after" style="animation-delay: 4.6s; display: flex; flex-direction: column; gap: 12px">
<span style="font-size: 12px; font-weight: 700; letter-spacing: 1.2px; color: #0FEEFF">THIS YEAR</span>
<div style="position: relative; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 4px">
<div aria-hidden="true" style="position: absolute; left: 4px; right: 20%; top: 4px; height: 1px; background: #13647F"></div>
${(v.plan || []).map((p, $index) => html`
<div style="position: relative; display: flex; flex-direction: column; gap: 6px; min-width: 0">
<span style="width: 9px; height: 9px; border-radius: 50%; background: #0FEEFF"></span>
<span style="font-size: 11px; font-weight: 700; color: #0FEEFF; white-space: nowrap">${p.when}</span>
<span style="font-size: 12.5px; line-height: 1.3">${p.what}</span>
</div>
`)}
</div>
</div>
</div>
</div>
<button class="cy-after" type="button" onClick=${v.goMap} style="animation-delay: 4.8s; flex: none; margin: 8px 24px 24px; height: 56px; border: 0; border-radius: 10px; background: #0FEEFF; color: #010F32; font: 700 14px 'Public Sans', sans-serif; letter-spacing: 0.8px; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 10px">SEE THE GER DISTRICT<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></button>
</section>
` : null}

${v.isMap ? html`
<section class="km-in" style="position: absolute; inset: 0; display: flex; flex-direction: column">
<div style="margin: 0 24px; height: 64px; flex: none; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid #11C3D8">
<div style="display: flex; align-items: center; gap: 6px">
<button type="button" onClick=${v.back} aria-label="Back" style="width: 44px; height: 44px; margin-left: -12px; border: 0; background: transparent; color: #0FEEFF; cursor: pointer; display: flex; align-items: center; justify-content: center"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"></path></svg></button>
<img src="img/logo-1km.png" alt="1KM" style="width: 48px; height: 30px; object-fit: contain" />
</div>
<span style="font-size: 12px; font-weight: 700; letter-spacing: 1.2px; color: #A9B8D6">${v.stepLabel}</span>
</div>
<div style="flex: none; padding: 20px 24px 12px; display: flex; flex-direction: column; gap: 8px">
<span style="font-size: 12px; font-weight: 700; letter-spacing: 1.2px; color: #0FEEFF">WHERE WE WORK</span>
<h1 style="margin: 0; font-family: 'Public Sans', sans-serif; font-weight: 700; font-size: 22px; line-height: 1.15">Khoroo 4, Khan-Uul</h1>
</div>
<div style="position: relative; width: 390px; height: 556px; flex: none; overflow: hidden; background: #010F32">
<img class="mp-img" src="img/khoroo4-map.jpg" alt="Satellite map: the Tuul River at the top, the ger area of Khoroo 4 in the middle, the main road, and TomYo School at the bottom right" style="position: absolute; inset: 0; width: 390px; height: 556px; object-fit: cover; display: block" />
<svg width="390" height="556" viewBox="0 0 390 556" aria-hidden="true" style="position: absolute; inset: 0">
<path class="mp-dim" fill="#010F32" fill-opacity="0.58" fill-rule="evenodd" d="M0 0H390V556H0Z M0 199L100 196.5L200 200L300 202.5L345 205L356 235L364 265L350 274L300 294L200 339L100 382L0 425Z"></path>
<path class="mp-area" d="M0 199L100 196.5L200 200L300 202.5L345 205L356 235L364 265L350 274L300 294L200 339L100 382L0 425Z" pathLength="100" fill="#0FEEFF" fill-opacity="0.12" stroke="#0FEEFF" stroke-width="2.5" stroke-linejoin="round"></path>
<path class="mp-river" d="M0 140L60 122L120 100L180 75L240 52L300 37L350 31L390 29" fill="none" stroke="#0FEEFF" stroke-opacity="0.3" stroke-width="58" stroke-linecap="round" stroke-linejoin="round"></path>
<path class="mp-flow" d="M0 140L60 122L120 100L180 75L240 52L300 37L350 31L390 29" fill="none" stroke="#9AF7FF" stroke-width="2.5" stroke-dasharray="10 14" stroke-linecap="round"></path>
<circle class="mp-ping" cx="324" cy="525" r="16" fill="none" stroke="#0FEEFF" stroke-width="2.5"></circle>
<circle class="mp-ping" cx="324" cy="525" r="16" fill="none" stroke="#0FEEFF" stroke-width="2.5" style="animation-delay: 1.9s"></circle>
<circle class="mp-pin" cx="324" cy="525" r="21" fill="none" stroke="#0FEEFF" stroke-width="3"></circle>
</svg>
<div class="mp-chip" style="animation-delay: 0.9s; position: absolute; height: 28px; box-sizing: border-box; padding: 0 11px; border-radius: 999px; background: #010F32; border: 1.5px solid #0FEEFF; color: #FFFFFF; font: 700 12px 'Public Sans', sans-serif; display: flex; align-items: center; gap: 6px; white-space: nowrap; left: 270px; top: 446px">TomYo School</div>
<div class="mp-chip" style="animation-delay: 3.6s; position: absolute; left: 16px; top: 228px; padding: 8px 12px; border-radius: 10px; background: #010F32; border: 1.5px solid #0FEEFF; display: flex; flex-direction: column; gap: 2px">
<span style="font-family: 'Public Sans', sans-serif; font-weight: 700; font-size: 14px; color: #0FEEFF">KHOROO 4</span>
<span style="font-size: 12px; color: #E6EEFA">Take a close look.</span>
</div>
<div class="mp-chip" style="animation-delay: 5.3s; position: absolute; height: 28px; box-sizing: border-box; padding: 0 11px; border-radius: 999px; background: #010F32; border: 1.5px solid #0FEEFF; color: #FFFFFF; font: 700 12px 'Public Sans', sans-serif; display: flex; align-items: center; gap: 6px; white-space: nowrap; left: 110px; top: 86px">Tuul River</div>
<div class="mp-chip" style="animation-delay: 5.8s; position: absolute; height: 28px; box-sizing: border-box; padding: 0 11px; border-radius: 999px; background: #010F32; border: 1.5px solid #0FEEFF; color: #FFFFFF; font: 700 12px 'Public Sans', sans-serif; display: flex; align-items: center; gap: 6px; white-space: nowrap; left: 12px; top: 518px"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0FEEFF" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6"></path></svg>Bogd Khan Mountain</div>
<div style="position: absolute; right: 8px; top: 8px; padding: 3px 7px; border-radius: 4px; background: rgba(1, 15, 50, 0.75); font-size: 10px; color: #C9D4EA">Map: Google</div>
</div>
<div style="flex: 1"></div>
<button class="cy-after" type="button" onClick=${v.goModel} style="animation-delay: 6s; flex: none; margin: 12px 24px 24px; height: 56px; border: 0; border-radius: 10px; background: #0FEEFF; color: #010F32; font: 700 14px 'Public Sans', sans-serif; letter-spacing: 0.8px; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 10px">SEE IT IN 3D<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></button>
</section>
` : null}

${v.isModel ? html`
<section class="km-in" style="position: absolute; inset: 0; display: flex; flex-direction: column">
<div style="margin: 0 24px; height: 64px; flex: none; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid #11C3D8">
<div style="display: flex; align-items: center; gap: 6px">
<button type="button" onClick=${v.back} aria-label="Back" style="width: 44px; height: 44px; margin-left: -12px; border: 0; background: transparent; color: #0FEEFF; cursor: pointer; display: flex; align-items: center; justify-content: center"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"></path></svg></button>
<img src="img/logo-1km.png" alt="1KM" style="width: 48px; height: 30px; object-fit: contain" />
</div>
<span style="font-size: 12px; font-weight: 700; letter-spacing: 1.2px; color: #A9B8D6">${v.stepLabel}</span>
</div>
<div style="flex: none; padding: 20px 24px 0; display: flex; flex-direction: column; gap: 10px">
<span style="font-size: 12px; font-weight: 700; letter-spacing: 1.2px; color: #0FEEFF">WHERE WE WORK</span>
<h1 style="margin: 0; font-family: 'Public Sans', sans-serif; font-weight: 700; font-size: 22px; line-height: 1.15">The ger district, in 3D</h1>
<p style="margin: 0; font-size: 14px; line-height: 1.5; color: #C9D4EA">The Tuul River, a ger district on its terrace, the main road and Bogd Khan Mountain. Drag to look around, then try rain, a Tuul flood or night.</p>
</div>
<div style="position: relative; height: 480px; flex: none; margin-top: 4px; background: #1E294A">
<canvas data-ger3d="1" ref=${v.setCanvas} onKeyDown=${v.onKey} tabindex="0" role="img" aria-label="3D model of a ger district between the Tuul River and Bogd Khan Mountain. Drag or use the arrow keys to rotate." width="390" height="480" style="position: absolute; inset: 0; width: 390px; height: 480px; display: block; touch-action: none; cursor: grab"></canvas>
${v.loading ? html`
<div style="position: absolute; top: 226px; left: 0; right: 0; text-align: center; font-size: 14px; color: #A9B8D6">Loading 3D model…</div>
` : null}
${v.failed ? html`
<div style="position: absolute; top: 216px; left: 40px; right: 40px; text-align: center; font-size: 14px; line-height: 1.5; color: #A9B8D6">The 3D model can’t open on this device.</div>
` : null}
<div style="position: absolute; top: 12px; left: 16px; right: 16px; display: flex; flex-wrap: wrap; gap: 8px">
<button type="button" onClick=${v.rain.toggle} aria-pressed=${v.rain.on} style="height: 44px; padding: 0 14px 0 11px; border-radius: 999px; border: 1.5px solid ${v.rain.bd}; background: ${v.rain.bg}; color: ${v.rain.fg}; font: 700 13px 'Public Sans', sans-serif; cursor: pointer; display: flex; align-items: center; gap: 7px"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 15.5a4.5 4.5 0 0 1 .9-8.9A6 6 0 0 1 19 9a3.5 3.5 0 0 1-1 6.5"></path><path d="M9 18l-1 3M13 18l-1 3M17 18l-1 3"></path></svg>Rain</button>
<button type="button" onClick=${v.flood.toggle} aria-pressed=${v.flood.on} style="height: 44px; padding: 0 14px 0 11px; border-radius: 999px; border: 1.5px solid ${v.flood.bd}; background: ${v.flood.bg}; color: ${v.flood.fg}; font: 700 13px 'Public Sans', sans-serif; cursor: pointer; display: flex; align-items: center; gap: 7px"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 10c2.5-2 4.5-2 7 0s4.5 2 7 0 4.5-2 6 0"></path><path d="M2 16c2.5-2 4.5-2 7 0s4.5 2 7 0 4.5-2 6 0"></path></svg>Tuul flood</button>
<button type="button" onClick=${v.night.toggle} aria-pressed=${v.night.on} style="height: 44px; padding: 0 14px 0 11px; border-radius: 999px; border: 1.5px solid ${v.night.bd}; background: ${v.night.bg}; color: ${v.night.fg}; font: 700 13px 'Public Sans', sans-serif; cursor: pointer; display: flex; align-items: center; gap: 7px"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"></path></svg>Night</button>
</div>
${v.hasCaption ? html`
<p aria-live="polite" style="position: absolute; top: 66px; left: 16px; right: 16px; margin: 0; padding: 10px 12px; border-radius: 10px; background: rgba(1, 15, 50, 0.86); border: 1px solid #13647F; font-size: 13px; line-height: 1.45; color: #E6EEFA">${v.caption}</p>
` : null}
<div style="position: absolute; left: 16px; right: 16px; bottom: 12px; display: flex; align-items: center; justify-content: space-between; gap: 10px">
<div style="display: flex; align-items: center; gap: 8px; height: 36px; padding: 0 14px 0 10px; border-radius: 999px; background: #010F32; border: 1px solid #13647F; font-size: 13px; font-weight: 600">
<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0FEEFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4"></path></svg>
Drag to rotate
</div>
<div style="display: flex; gap: 8px">
<button type="button" onClick=${v.zoomIn} aria-label="Zoom in" style="width: 44px; height: 44px; border-radius: 10px; border: 1px solid #13647F; background: #010F32; color: #0FEEFF; cursor: pointer; display: flex; align-items: center; justify-content: center"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"></path></svg></button>
<button type="button" onClick=${v.zoomOut} aria-label="Zoom out" style="width: 44px; height: 44px; border-radius: 10px; border: 1px solid #13647F; background: #010F32; color: #0FEEFF; cursor: pointer; display: flex; align-items: center; justify-content: center"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14"></path></svg></button>
</div>
</div>
</div>
<div style="flex: 1"></div>
<button type="button" onClick=${v.goForm} style="flex: none; margin: 0 24px 24px; height: 56px; border: 0; border-radius: 10px; background: #0FEEFF; color: #010F32; font: 700 14px 'Public Sans', sans-serif; letter-spacing: 0.8px; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 10px">JOIN A TEAM<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></button>
</section>
` : null}

${v.isForm ? html`
<section class="km-in" style="position: absolute; inset: 0; overflow-y: auto">
<div style="margin: 0 24px; height: 64px; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid #11C3D8">
<div style="display: flex; align-items: center; gap: 6px">
<button type="button" onClick=${v.back} aria-label="Back" style="width: 44px; height: 44px; margin-left: -12px; border: 0; background: transparent; color: #0FEEFF; cursor: pointer; display: flex; align-items: center; justify-content: center"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"></path></svg></button>
<img src="img/logo-1km.png" alt="1KM" style="width: 48px; height: 30px; object-fit: contain" />
</div>
<span style="font-size: 12px; font-weight: 700; letter-spacing: 1.2px; color: #A9B8D6">${v.stepLabel}</span>
</div>
<div style="padding: 22px 24px 0; display: flex; flex-direction: column; gap: 10px">
<span style="font-size: 12px; font-weight: 700; letter-spacing: 1.2px; color: #0FEEFF">JOIN 1KM · 2026 – 2027</span>
<h1 style="margin: 0; font-family: 'Public Sans', sans-serif; font-weight: 700; font-size: 24px; line-height: 1.15">Member sign-up</h1>
<p style="margin: 0; font-size: 14px; line-height: 1.5; color: #C9D4EA">Tell us about yourself and pick the team that fits you.</p>
</div>
<main style="padding: 28px 24px 32px; display: flex; flex-direction: column; gap: 22px">
<div aria-hidden="true" style="position: absolute; left: -9999px; width: 1px; height: 1px; overflow: hidden"><label for="f-company">Company</label><input id="f-company" type="text" tabindex="-1" autocomplete="off" /></div>
<div style="display: flex; flex-direction: column; gap: 8px">
<label for="f-name" style="font-size: 12px; font-weight: 700; letter-spacing: 1.2px; color: #0FEEFF">FULL NAME</label>
<input id="f-name" type="text" placeholder="e.g. B. Temuulen" style="height: 50px; border: 1.5px solid #13647F; border-radius: 10px; padding: 0 14px; font: 16px 'Public Sans', sans-serif; background: #010F32; color: #FFFFFF; box-sizing: border-box" />
</div>
<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px">
<div style="display: flex; flex-direction: column; gap: 8px">
<label for="f-class" style="font-size: 12px; font-weight: 700; letter-spacing: 1.2px; color: #0FEEFF">CLASS</label>
<input id="f-class" type="text" placeholder="10B" style="height: 50px; border: 1.5px solid #13647F; border-radius: 10px; padding: 0 14px; font: 16px 'Public Sans', sans-serif; background: #010F32; color: #FFFFFF; box-sizing: border-box; width: 100%" />
</div>
<div style="display: flex; flex-direction: column; gap: 8px">
<label for="f-phone" style="font-size: 12px; font-weight: 700; letter-spacing: 1.2px; color: #0FEEFF">PHONE</label>
<input id="f-phone" type="tel" placeholder="9911 2233" style="height: 50px; border: 1.5px solid #13647F; border-radius: 10px; padding: 0 14px; font: 16px 'Public Sans', sans-serif; background: #010F32; color: #FFFFFF; box-sizing: border-box; width: 100%" />
</div>
</div>
<div style="display: flex; flex-direction: column; gap: 8px">
<label for="f-mail" style="font-size: 12px; font-weight: 700; letter-spacing: 1.2px; color: #0FEEFF">EMAIL</label>
<input id="f-mail" type="email" placeholder="name@gmail.com" style="height: 50px; border: 1.5px solid #13647F; border-radius: 10px; padding: 0 14px; font: 16px 'Public Sans', sans-serif; background: #010F32; color: #FFFFFF; box-sizing: border-box" />
</div>
<div style="display: flex; flex-direction: column; gap: 8px">
<label for="f-insta" style="font-size: 12px; font-weight: 700; letter-spacing: 1.2px; color: #0FEEFF">INSTAGRAM</label>
<div style="position: relative">
<span aria-hidden="true" style="position: absolute; left: 14px; top: 14px; font-size: 16px; line-height: 22px; color: #7F93B5">@</span>
<input id="f-insta" type="text" autocomplete="off" placeholder="username" style="height: 50px; width: 100%; border: 1.5px solid #13647F; border-radius: 10px; padding: 0 14px 0 32px; font: 16px 'Public Sans', sans-serif; background: #010F32; color: #FFFFFF; box-sizing: border-box" />
</div>
</div>
<div style="display: flex; flex-direction: column; gap: 12px">
<div style="display: flex; justify-content: space-between; align-items: baseline; gap: 8px">
<span style="font-size: 12px; font-weight: 700; letter-spacing: 1.2px; color: #0FEEFF">WHICH TEAM?</span>
<span style="font-size: 13px; color: #A9B8D6">Tap a team to see more</span>
</div>
<div style="display: flex; flex-direction: column; border-top: 1px solid #13647F">
${(v.tracks || []).map((t, $index) => html`
<div style="border-bottom: 1px solid #13647F; border-left: 3px solid ${t.bar}; background: ${t.bg}">
<button type="button" onClick=${t.pick} aria-expanded=${t.open} style="width: 100%; min-height: 56px; padding: 0 14px 0 13px; border: 0; background: transparent; color: #FFFFFF; font-family: inherit; cursor: pointer; display: flex; align-items: center; gap: 14px; text-align: left">
<span style="font-family: 'Public Sans', sans-serif; font-weight: 700; font-size: 14px; color: #0FEEFF; width: 22px; flex: none">${t.num}</span>
<span style="flex: 1; font-size: 15px; font-weight: 700">${t.name}</span>
<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0FEEFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex: none; transform: rotate(${t.rot}); transition: transform 0.2s"><path d="M6 9l6 6 6-6"></path></svg>
</button>
${t.open ? html`
<div style="padding: 0 14px 16px 49px; display: flex; flex-direction: column; gap: 12px">
<span style="font-size: 13px; line-height: 1.4; color: #A9B8D6">${t.tag} · tap what interests you</span>
<div style="display: flex; flex-wrap: wrap; gap: 8px">
${(t.fields || []).map((f, $index) => html`
<button type="button" onClick=${f.toggle} aria-pressed=${f.on} style="min-height: 44px; padding: 6px 13px; border-radius: 999px; border: 1.5px solid ${f.bd}; background: ${f.bg}; color: ${f.fg}; font: 600 13px 'Public Sans', sans-serif; cursor: pointer">${f.label}</button>
`)}
</div>
<button type="button" onClick=${t.toggleRole} aria-expanded=${t.roleOpen} style="align-self: flex-start; min-height: 44px; padding: 0; border: 0; background: transparent; color: #0FEEFF; font: 700 14px 'Public Sans', sans-serif; cursor: pointer; display: flex; align-items: center; gap: 6px">
What will I do?
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="transform: rotate(${t.roleRot}); transition: transform 0.2s"><path d="M6 9l6 6 6-6"></path></svg>
</button>
${t.roleOpen ? html`
<p style="margin: 0; padding: 12px 14px; border-radius: 10px; background: #0A1A40; border: 1px solid #13647F; font-size: 14px; line-height: 1.5; color: #C9D4EA">${t.role}</p>
` : null}
</div>
` : null}
</div>
`)}
</div>
</div>
<div style="display: flex; flex-direction: column; gap: 8px">
<label for="f-exp" style="font-size: 12px; font-weight: 700; letter-spacing: 1.2px; color: #0FEEFF">YOUR EXPERIENCE IN THIS FIELD</label>
<span style="font-size: 13px; line-height: 1.4; color: #A9B8D6">What have you done before in your team’s field? Projects, clubs, competitions or courses.</span>
<textarea id="f-exp" rows="3" required placeholder=${v.expHint} style="border: 1.5px solid #13647F; border-radius: 10px; padding: 12px 14px; font: 16px/1.45 'Public Sans', sans-serif; background: #010F32; color: #FFFFFF; resize: vertical; box-sizing: border-box; min-height: 96px"></textarea>
</div>
<div style="display: flex; flex-direction: column; gap: 10px">
<span style="font-size: 12px; font-weight: 700; letter-spacing: 1.2px; color: #0FEEFF">HOURS PER WEEK</span>
<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px">
${(v.hours || []).map((h, $index) => html`
<button type="button" onClick=${h.pick} style="height: 48px; border-radius: 10px; border: 1.5px solid ${h.bd}; background: ${h.bg}; color: ${h.fg}; font: 700 14px 'Public Sans', sans-serif; cursor: pointer">${h.label}</button>
`)}
</div>
</div>
<div style="display: flex; flex-direction: column; gap: 8px">
<label for="f-why" style="font-size: 12px; font-weight: 700; letter-spacing: 1.2px; color: #0FEEFF">WHY DO YOU WANT TO JOIN 1KM?</label>
<textarea id="f-why" rows="4" placeholder="The problems you care about and what you’d like to do, in a few lines" style="border: 1.5px solid #13647F; border-radius: 10px; padding: 12px 14px; font: 16px/1.45 'Public Sans', sans-serif; background: #010F32; color: #FFFFFF; resize: vertical; box-sizing: border-box; min-height: 120px"></textarea>
</div>
${v.hasError ? html`
<p role="alert" style="margin: 0; padding: 12px 14px; border-radius: 10px; background: #3A1420; border: 1px solid #E5677A; color: #FFD7DD; font-size: 14px; line-height: 1.45">${v.formError}</p>
` : null}
<button type="button" onClick=${v.submit} disabled=${v.sending} style="height: 56px; border: 0; border-radius: 10px; background: #0FEEFF; color: #010F32; font: 700 15px 'Public Sans', sans-serif; letter-spacing: 1px; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 10px; margin-top: 4px">
${v.submitLabel}
<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"></path></svg>
</button>
<div style="display: flex; gap: 10px; align-items: flex-start; font-size: 13px; line-height: 1.45; color: #A9B8D6">
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0FEEFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex: none; margin-top: 1px"><rect x="5" y="11" width="14" height="10" rx="2"></rect><path d="M8 11V7a4 4 0 0 1 8 0v4"></path></svg>
<span>Only the 1KM organisers see your answers. We never share them.</span>
</div>
</main>
<div aria-hidden="true" style="height: 44px; background: repeating-linear-gradient(#13647F 0 3px, transparent 3px 12px)"></div>
</section>
` : null}

${v.isDone ? html`
<section class="km-in" style="position: absolute; inset: 0; background: radial-gradient(circle at 50% 43%, #26386A 0%, #1E294A 62%)">
<svg width="390" height="844" viewBox="0 0 390 844" aria-hidden="true" style="position: absolute; inset: 0">
<circle cx="195" cy="360" r="214" fill="none" stroke="#11C3D8" stroke-width="2.5" stroke-dasharray="16 11"></circle>
<g fill="none" stroke="#13647F" stroke-opacity="0.7" stroke-width="1.2"><circle cx="195" cy="360" r="194"></circle><circle cx="195" cy="360" r="174"></circle></g>
<circle cx="195" cy="360" r="150" fill="#010F32" stroke="#13647F" stroke-width="8"></circle>
</svg>
<div style="position: absolute; top: 262px; left: 45px; width: 300px; display: flex; flex-direction: column; align-items: center; text-align: center; gap: 12px">
<div style="width: 64px; height: 64px; border-radius: 50%; background: #0FEEFF; display: flex; align-items: center; justify-content: center">
<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#010F32" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"></path></svg>
</div>
<h2 style="margin: 0; font-family: 'Public Sans', sans-serif; font-weight: 700; font-size: 23px; line-height: 1.15">THANK YOU!</h2>
<p style="margin: 0; font-size: 14px; line-height: 1.5; color: #C9D4EA; max-width: 230px">We got your sign-up. Your team leader will be in touch soon.</p>
${v.hasTrack ? html`
<div style="font-size: 13px; font-weight: 700; color: #0FEEFF">${v.trackName}</div>
` : null}
</div>
<div style="position: absolute; left: 24px; right: 24px; bottom: 40px; display: flex; flex-direction: column; gap: 10px">
<button type="button" onClick=${v.backToStart} style="height: 56px; border: 0; border-radius: 10px; background: #0FEEFF; color: #010F32; font: 700 14px 'Public Sans', sans-serif; letter-spacing: 0.8px; cursor: pointer">BACK TO 1KM</button>
<button type="button" onClick=${v.again} style="height: 48px; border-radius: 10px; border: 1.5px solid #0FEEFF; background: transparent; color: #0FEEFF; font: 700 14px 'Public Sans', sans-serif; cursor: pointer">Fill in again</button>
</div>
</section>
` : null}

</div>`;
  }

  function viewDesktop(v) {
    return html`<div style="height: 100vh; min-height: 640px; position: relative; overflow: hidden; background: #1E294A; font-family: 'Public Sans', system-ui, sans-serif; color: #FFFFFF">

${v.isWelcome ? html`
<section style="position: absolute; inset: 0; background: radial-gradient(circle at 50% 50%, #26386A 0%, #1E294A 58%)">
<svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style="position: absolute; inset: 0; width: 100%; height: 100%">
<g class="kd-spin"><circle cx="720" cy="450" r="400" fill="none" stroke="#11C3D8" stroke-width="3" stroke-dasharray="22 15"></circle></g>
<g fill="none" stroke="#13647F" stroke-opacity="0.7" stroke-width="1.3"><circle cx="720" cy="450" r="370"></circle><circle cx="720" cy="450" r="340"></circle><circle cx="720" cy="450" r="310"></circle></g>
<circle cx="720" cy="450" r="286" fill="none" stroke="#177892" stroke-width="3"></circle>
<circle cx="720" cy="450" r="270" fill="#010F32" stroke="#13647F" stroke-width="12"></circle>
<circle class="kd-rip" cx="720" cy="450" r="380" fill="none" stroke="#0FEEFF" stroke-width="1.6"></circle>
<circle class="kd-rip" cx="720" cy="450" r="380" fill="none" stroke="#0FEEFF" stroke-width="1.6" style="animation-delay: 1.2s"></circle>
<circle class="kd-rip" cx="720" cy="450" r="380" fill="none" stroke="#0FEEFF" stroke-width="1.6" style="animation-delay: 2.4s"></circle>
<line x1="911" y1="259" x2="1017" y2="153" stroke="#11C3D8" stroke-width="1.4"></line>
<g fill="#11C3D8" font-family="Public Sans, sans-serif" font-weight="700" font-size="13"><text x="944" y="242">250 m</text><text x="972" y="214">500 m</text><text x="1000" y="186">750 m</text></g>
<text x="1030" y="146" fill="#0FEEFF" font-family="Public Sans, sans-serif" font-weight="700" font-size="18">1 KM</text>
</svg>
<div class="km-up" style="position: absolute; top: 0; left: max(5vw, 24px); right: max(5vw, 24px); height: 72px; display: flex; align-items: center; justify-content: space-between; gap: 16px; font-size: 14px; font-weight: 700; letter-spacing: 0.5px; border-bottom: 1px solid #11C3D8">
<span>TOMYO SCHOOL</span><span>ULAANBAATAR, MONGOLIA</span>
</div>
<div style="position: absolute; left: 22px; top: 50%; transform: translateY(-50%) rotate(180deg); writing-mode: vertical-rl; font-size: 12px; font-weight: 700; letter-spacing: 1px; color: #11C3D8">SDG 11 · SUSTAINABLE CITIES AND COMMUNITIES</div>
<div style="position: absolute; right: 22px; top: 50%; transform: translateY(-50%); writing-mode: vertical-rl; font-size: 12px; font-weight: 700; letter-spacing: 1px; color: #11C3D8">KHAN-UUL DISTRICT · 1 KM RADIUS</div>
<div style="position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 0 24px">
<div class="km-up" style="animation-delay: 0.2s; font-size: 15px; font-weight: 700; letter-spacing: 4px; color: #0FEEFF">WELCOME TO</div>
<img class="km-pop" src="img/logo-1km.png" alt="1KM" style="animation-delay: 0.5s; margin-top: 20px; width: 300px; max-width: 70vw; height: 184px; object-fit: contain" />
<div class="km-up" style="animation-delay: 1.2s; margin-top: 22px; font-family: 'Public Sans', sans-serif; font-style: italic; font-weight: 500; letter-spacing: 0; font-size: 22px">A better city, one KM at a time.</div>
</div>
<div style="position: absolute; left: max(5vw, 24px); right: max(5vw, 24px); bottom: 112px; height: 3px; border-radius: 3px; background: #13647F; overflow: hidden"><div class="km-bar" style="height: 3px; width: 100%; background: #0FEEFF"></div></div>
<div style="position: absolute; left: max(5vw, 24px); right: max(5vw, 24px); bottom: 60px; height: 44px; display: flex; align-items: center; justify-content: space-between">
<span style="font-size: 13px; font-weight: 700; color: #0FEEFF">1KM · TomYo School</span>
<button type="button" onClick=${v.skip} style="height: 44px; padding: 0 4px 0 14px; border: 0; background: transparent; color: #FFFFFF; font: 600 15px 'Public Sans', sans-serif; cursor: pointer; display: flex; align-items: center; gap: 6px">Skip intro<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0FEEFF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"></path></svg></button>
</div>
<div aria-hidden="true" style="position: absolute; left: 0; right: 0; bottom: 0; height: 48px; background: repeating-linear-gradient(#13647F 0 3px, transparent 3px 12px)"></div>
</section>
` : null}

${v.isIntro ? html`
<section class="km-in" style="position: absolute; inset: 0; overflow-y: auto; display: flex; flex-direction: column">
<nav style="flex: none; margin: 0 max(5vw, 24px); min-height: 80px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px 24px; border-bottom: 1px solid #11C3D8">
<button type="button" onClick=${v.home} aria-label="1KM home" style="height: 44px; padding: 0; border: 0; background: transparent; cursor: pointer"><img src="img/logo-1km.png" alt="1KM" style="width: 64px; height: 40px; object-fit: contain" /></button>
<div style="display: flex; flex-wrap: wrap; gap: 4px">
${(v.navItems || []).map((n, $index) => html`
<button type="button" onClick=${n.go} style="height: 44px; padding: 0 14px; border: 0; border-bottom: 2px solid ${n.bd}; background: transparent; color: ${n.fg}; font: 700 13px 'Public Sans', sans-serif; letter-spacing: 1.2px; cursor: pointer; display: flex; align-items: center; gap: 8px"><span style="font-family: 'Public Sans', sans-serif; color: #0FEEFF">${n.num}</span>${n.label}</button>
`)}
</div>
</nav>
<div style="flex: 1; display: flex; align-items: center; padding: 32px max(5vw, 24px) 48px">
<div style="max-width: 1200px; margin: 0 auto; width: 100%; display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 40px 64px">
<div style="flex: none; width: 546px; max-width: 100%; display: flex; flex-direction: column; align-items: center; gap: 34px">
<div style="width: 546px; max-width: 100%; height: 420px; position: relative; overflow: hidden">
<div style="position: absolute; left: 0; top: 0; width: 390px; height: 300px; transform: scale(1.4); transform-origin: 0 0">
<div style="position: relative; width: 390px; height: 300px">
<svg width="390" height="300" viewBox="0 0 390 300" role="img" aria-label="Every year, one cycle: pick a problem, research it, build a solution, act. This year: flooding." style="position: absolute; inset: 0">
<g class="cy-in"><g class="cy-rot"><circle cx="195" cy="160" r="104" fill="none" stroke="#13647F" stroke-width="1.5" stroke-dasharray="10 9"></circle></g></g>
<circle class="cy-draw" cx="195" cy="160" r="82" fill="none" stroke="#11C3D8" stroke-width="2" pathLength="100" transform="rotate(-90 195 160)"></circle>
<g class="cy-fade"><path d="M-5 -5L6 0L-5 5Z" fill="#11C3D8" transform="translate(253 102) rotate(45)"></path><path d="M-5 -5L6 0L-5 5Z" fill="#11C3D8" transform="translate(253 218) rotate(135)"></path><path d="M-5 -5L6 0L-5 5Z" fill="#11C3D8" transform="translate(137 218) rotate(225)"></path><path d="M-5 -5L6 0L-5 5Z" fill="#11C3D8" transform="translate(137 102) rotate(315)"></path></g>
<g class="cy-mid" fill="#FFFFFF" font-family="Public Sans, sans-serif" font-weight="700" font-size="16" text-anchor="middle"><text x="195" y="155">1 YEAR</text><text x="195" y="176">1 PROBLEM</text></g>
<circle class="cy-burst" cx="195" cy="160" r="96" fill="none" stroke="#0FEEFF" stroke-width="2.5"></circle>
<circle class="cy-burst" cx="195" cy="160" r="96" fill="none" stroke="#0FEEFF" stroke-width="1.5" style="animation-delay: 3.85s"></circle>
<circle class="cy-ping" cx="195" cy="78" r="18" fill="none" stroke="#0FEEFF" stroke-width="2"></circle>
<g class="cy-node" style="animation-delay: 0.5s"><circle cx="195" cy="78" r="22" fill="#13647F" fill-opacity="0.6"></circle><circle cx="195" cy="78" r="16" fill="#0FEEFF"></circle><text x="195" y="82.5" text-anchor="middle" fill="#010F32" font-family="Public Sans, sans-serif" font-weight="700" font-size="12">01</text></g>
<g class="cy-node" style="animation-delay: 0.75s"><circle cx="277" cy="160" r="22" fill="#13647F" fill-opacity="0.6"></circle><circle cx="277" cy="160" r="16" fill="#0FEEFF"></circle><text x="277" y="164.5" text-anchor="middle" fill="#010F32" font-family="Public Sans, sans-serif" font-weight="700" font-size="12">02</text></g>
<g class="cy-node" style="animation-delay: 1.0s"><circle cx="195" cy="242" r="22" fill="#13647F" fill-opacity="0.6"></circle><circle cx="195" cy="242" r="16" fill="#0FEEFF"></circle><text x="195" y="246.5" text-anchor="middle" fill="#010F32" font-family="Public Sans, sans-serif" font-weight="700" font-size="12">03</text></g>
<g class="cy-node" style="animation-delay: 1.25s"><circle cx="113" cy="160" r="22" fill="#13647F" fill-opacity="0.6"></circle><circle cx="113" cy="160" r="16" fill="#0FEEFF"></circle><text x="113" y="164.5" text-anchor="middle" fill="#010F32" font-family="Public Sans, sans-serif" font-weight="700" font-size="12">04</text></g>
<g class="cy-fade" fill="#FFFFFF" font-family="Public Sans, sans-serif" font-weight="700" font-size="11.5" letter-spacing="1.2">
<text x="195" y="38" text-anchor="middle">PICK</text>
<text x="307" y="164" text-anchor="start">RESEARCH</text>
<text x="195" y="290" text-anchor="middle">BUILD</text>
<text x="83" y="164" text-anchor="end">ACT</text>
</g>
</svg>
<div class="cy-card" style="position: absolute; left: 107px; top: 118px; width: 176px; height: 84px; box-sizing: border-box; padding: 8px 12px; border-radius: 12px; background: #10607A; border: 1.5px solid #0FEEFF; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; text-align: center">
<span style="font-size: 10.5px; font-weight: 700; letter-spacing: 1.6px; color: #0FEEFF">THIS YEAR</span>
<span style="font-family: 'Public Sans', sans-serif; font-weight: 700; font-size: 24px; line-height: 1.1; color: #FFFFFF">FLOODING</span>
<span style="font-size: 11.5px; color: #E2F3F8">Khoroo 4 & 5</span>
</div>
</div>
</div>
</div>
<h1 class="cy-after" style="animation-delay: 4.1s; margin: 0; text-align: center; font-family: 'Public Sans', sans-serif; font-style: italic; font-weight: 500; letter-spacing: 0; font-size: 24px; line-height: 1.2; color: #FFFFFF">A better city, one KM at a time.</h1>
</div>
<div style="flex: 1 1 420px; min-width: 0; display: flex; flex-direction: column; align-items: flex-start; gap: 24px">
<div class="cy-after" style="animation-delay: 4.3s; display: flex; flex-direction: column; gap: 12px">
<span style="font-size: 13px; font-weight: 700; letter-spacing: 1.4px; color: #0FEEFF">ABOUT 1KM</span>
<p style="margin: 0; font-size: 16px; line-height: 1.65; color: #C9D4EA">1KM is a student-led urban research project at TomYo School. We choose real problems within a 1 km radius of our school and investigate their root causes through observation, interviews, surveys, mapping and data analysis. We then develop practical solutions and present evidence-based recommendations to professionals, local officials and the community.</p>
</div>
<div class="cy-after" style="animation-delay: 4.35s; display: flex; flex-direction: column; gap: 10px; align-self: stretch">
<span style="font-size: 12px; font-weight: 700; letter-spacing: 1.2px; color: #0FEEFF">TOPICS</span>
<div class="km-topics" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(118px, 1fr)); gap: 10px">
${(v.topics || []).map((t, $index) => html`
<div style="box-sizing: border-box; padding: 11px 12px 12px; border-radius: 4px; background: ${t.bg}; border-top: 3px solid ${t.bar}; display: flex; flex-direction: column; gap: 4px; scroll-snap-align: start">
<span style="font-size: 11px; font-weight: 700; color: ${t.yearColor}">${t.year}</span>
<span style="font-family: 'Public Sans', sans-serif; font-weight: 700; font-size: 16px; line-height: 1.2">${t.name}</span>
</div>
`)}
</div>
<span style="font-size: 12.5px; color: #A9B8D6">Future topics are ideas. Members choose each year.</span>
</div>
<div class="cy-after" style="animation-delay: 4.6s; display: flex; flex-direction: column; gap: 12px; align-self: stretch; max-width: 560px">
<span style="font-size: 12px; font-weight: 700; letter-spacing: 1.2px; color: #0FEEFF">THIS YEAR</span>
<div style="position: relative; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 4px">
<div aria-hidden="true" style="position: absolute; left: 4px; right: 20%; top: 4px; height: 1px; background: #13647F"></div>
${(v.plan || []).map((p, $index) => html`
<div style="position: relative; display: flex; flex-direction: column; gap: 6px; min-width: 0">
<span style="width: 9px; height: 9px; border-radius: 50%; background: #0FEEFF"></span>
<span style="font-size: 11px; font-weight: 700; color: #0FEEFF; white-space: nowrap">${p.when}</span>
<span style="font-size: 12.5px; line-height: 1.3">${p.what}</span>
</div>
`)}
</div>
</div>
<button class="cy-after" type="button" onClick=${v.goMap} style="animation-delay: 4.8s; height: 56px; padding: 0 28px; border: 0; border-radius: 10px; background: #0FEEFF; color: #010F32; font: 700 14px 'Public Sans', sans-serif; letter-spacing: 0.8px; cursor: pointer; display: flex; align-items: center; gap: 12px">SEE THE GER DISTRICT<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></button>
</div>
</div>
</div>
</section>
` : null}

${v.isMap ? html`
<section class="km-in" style="position: absolute; inset: 0; overflow-y: auto; display: flex; flex-direction: column">
<nav style="flex: none; margin: 0 max(5vw, 24px); min-height: 80px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px 24px; border-bottom: 1px solid #11C3D8">
<button type="button" onClick=${v.home} aria-label="1KM home" style="height: 44px; padding: 0; border: 0; background: transparent; cursor: pointer"><img src="img/logo-1km.png" alt="1KM" style="width: 64px; height: 40px; object-fit: contain" /></button>
<div style="display: flex; flex-wrap: wrap; gap: 4px">
${(v.navItems || []).map((n, $index) => html`
<button type="button" onClick=${n.go} style="height: 44px; padding: 0 14px; border: 0; border-bottom: 2px solid ${n.bd}; background: transparent; color: ${n.fg}; font: 700 13px 'Public Sans', sans-serif; letter-spacing: 1.2px; cursor: pointer; display: flex; align-items: center; gap: 8px"><span style="font-family: 'Public Sans', sans-serif; color: #0FEEFF">${n.num}</span>${n.label}</button>
`)}
</div>
</nav>
<div style="flex: 1; display: flex; align-items: center; padding: 28px max(5vw, 24px) 32px">
<div style="max-width: 1200px; margin: 0 auto; width: 100%; display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 40px 72px">
<div style="flex: 1 1 360px; max-width: 480px; min-width: 0; display: flex; flex-direction: column; align-items: flex-start; gap: 18px">
<span style="font-size: 13px; font-weight: 700; letter-spacing: 1.4px; color: #0FEEFF">WHERE WE WORK</span>
<h1 style="margin: 0; font-family: 'Public Sans', sans-serif; font-weight: 700; font-size: clamp(28px, 2.8vw, 38px); line-height: 1.06">Khoroo 4, Khan-Uul</h1>
<p style="margin: 0; font-size: 16px; line-height: 1.6; color: #C9D4EA">The Tuul River runs along the top of the map, the ger area of Khoroo 4 sits in the middle, and TomYo School is by the main road. Bogd Khan Mountain rises to the south.</p>
<button class="cy-after" type="button" onClick=${v.goModel} style="animation-delay: 1.2s; margin-top: 8px; height: 56px; padding: 0 28px; border: 0; border-radius: 10px; background: #0FEEFF; color: #010F32; font: 700 14px 'Public Sans', sans-serif; letter-spacing: 0.8px; cursor: pointer; display: flex; align-items: center; gap: 12px">SEE IT IN 3D<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></button>
</div>
<div style="flex: none; width: 530px; height: 756px; max-width: 100%; position: relative; overflow: hidden; border-radius: 16px; border: 1px solid #13647F">
<div style="position: absolute; left: 0; top: 0; width: 390px; height: 556px; transform: scale(1.36); transform-origin: 0 0">
<div style="position: relative; width: 390px; height: 556px; flex: none; overflow: hidden; background: #010F32">
<img class="mp-img" src="img/khoroo4-map.jpg" alt="Satellite map: the Tuul River at the top, the ger area of Khoroo 4 in the middle, the main road, and TomYo School at the bottom right" style="position: absolute; inset: 0; width: 390px; height: 556px; object-fit: cover; display: block" />
<svg width="390" height="556" viewBox="0 0 390 556" aria-hidden="true" style="position: absolute; inset: 0">
<path class="mp-dim" fill="#010F32" fill-opacity="0.58" fill-rule="evenodd" d="M0 0H390V556H0Z M0 199L100 196.5L200 200L300 202.5L345 205L356 235L364 265L350 274L300 294L200 339L100 382L0 425Z"></path>
<path class="mp-area" d="M0 199L100 196.5L200 200L300 202.5L345 205L356 235L364 265L350 274L300 294L200 339L100 382L0 425Z" pathLength="100" fill="#0FEEFF" fill-opacity="0.12" stroke="#0FEEFF" stroke-width="2.5" stroke-linejoin="round"></path>
<path class="mp-river" d="M0 140L60 122L120 100L180 75L240 52L300 37L350 31L390 29" fill="none" stroke="#0FEEFF" stroke-opacity="0.3" stroke-width="58" stroke-linecap="round" stroke-linejoin="round"></path>
<path class="mp-flow" d="M0 140L60 122L120 100L180 75L240 52L300 37L350 31L390 29" fill="none" stroke="#9AF7FF" stroke-width="2.5" stroke-dasharray="10 14" stroke-linecap="round"></path>
<circle class="mp-ping" cx="324" cy="525" r="16" fill="none" stroke="#0FEEFF" stroke-width="2.5"></circle>
<circle class="mp-ping" cx="324" cy="525" r="16" fill="none" stroke="#0FEEFF" stroke-width="2.5" style="animation-delay: 1.9s"></circle>
<circle class="mp-pin" cx="324" cy="525" r="21" fill="none" stroke="#0FEEFF" stroke-width="3"></circle>
</svg>
<div class="mp-chip" style="animation-delay: 0.9s; position: absolute; height: 28px; box-sizing: border-box; padding: 0 11px; border-radius: 999px; background: #010F32; border: 1.5px solid #0FEEFF; color: #FFFFFF; font: 700 12px 'Public Sans', sans-serif; display: flex; align-items: center; gap: 6px; white-space: nowrap; left: 270px; top: 446px">TomYo School</div>
<div class="mp-chip" style="animation-delay: 3.6s; position: absolute; left: 16px; top: 228px; padding: 8px 12px; border-radius: 10px; background: #010F32; border: 1.5px solid #0FEEFF; display: flex; flex-direction: column; gap: 2px">
<span style="font-family: 'Public Sans', sans-serif; font-weight: 700; font-size: 15px; color: #0FEEFF">KHOROO 4</span>
<span style="font-size: 12px; color: #E6EEFA">Take a close look.</span>
</div>
<div class="mp-chip" style="animation-delay: 5.3s; position: absolute; height: 28px; box-sizing: border-box; padding: 0 11px; border-radius: 999px; background: #010F32; border: 1.5px solid #0FEEFF; color: #FFFFFF; font: 700 12px 'Public Sans', sans-serif; display: flex; align-items: center; gap: 6px; white-space: nowrap; left: 110px; top: 86px">Tuul River</div>
<div class="mp-chip" style="animation-delay: 5.8s; position: absolute; height: 28px; box-sizing: border-box; padding: 0 11px; border-radius: 999px; background: #010F32; border: 1.5px solid #0FEEFF; color: #FFFFFF; font: 700 12px 'Public Sans', sans-serif; display: flex; align-items: center; gap: 6px; white-space: nowrap; left: 12px; top: 518px"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0FEEFF" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6"></path></svg>Bogd Khan Mountain</div>
<div style="position: absolute; right: 8px; top: 8px; padding: 3px 7px; border-radius: 4px; background: rgba(1, 15, 50, 0.75); font-size: 10px; color: #C9D4EA">Map: Google</div>
</div>
</div>
</div>
</div>
</div>
</section>
` : null}

${v.isModel ? html`
<section class="km-in" style="position: absolute; inset: 0; display: flex; flex-direction: column; overflow-y: auto">
<nav style="flex: none; margin: 0 max(5vw, 24px); min-height: 80px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px 24px; border-bottom: 1px solid #11C3D8">
<button type="button" onClick=${v.home} aria-label="1KM home" style="height: 44px; padding: 0; border: 0; background: transparent; cursor: pointer"><img src="img/logo-1km.png" alt="1KM" style="width: 64px; height: 40px; object-fit: contain" /></button>
<div style="display: flex; flex-wrap: wrap; gap: 4px">
${(v.navItems || []).map((n, $index) => html`
<button type="button" onClick=${n.go} style="height: 44px; padding: 0 14px; border: 0; border-bottom: 2px solid ${n.bd}; background: transparent; color: ${n.fg}; font: 700 13px 'Public Sans', sans-serif; letter-spacing: 1.2px; cursor: pointer; display: flex; align-items: center; gap: 8px"><span style="font-family: 'Public Sans', sans-serif; color: #0FEEFF">${n.num}</span>${n.label}</button>
`)}
</div>
</nav>
<div style="flex: 1; min-height: 0; display: flex; flex-wrap: wrap">
<div style="flex: 1 1 360px; max-width: 480px; min-width: 0; padding: 32px 36px 32px max(5vw, 24px); display: flex; flex-direction: column; justify-content: center; align-items: flex-start; gap: 18px">
<span style="font-size: 13px; font-weight: 700; letter-spacing: 1.4px; color: #0FEEFF">WHERE WE WORK</span>
<h1 style="margin: 0; font-family: 'Public Sans', sans-serif; font-weight: 700; font-size: clamp(28px, 2.8vw, 38px); line-height: 1.08">The ger district, in 3D</h1>
<p style="margin: 0; font-size: 16px; line-height: 1.6; color: #C9D4EA">The Tuul River, a ger district on its terrace, the main road and Bogd Khan Mountain. Drag to look around, then try rain, a Tuul flood or night.</p>
<div style="display: flex; flex-wrap: wrap; gap: 8px">
<button type="button" onClick=${v.rain.toggle} aria-pressed=${v.rain.on} style="height: 44px; padding: 0 14px 0 11px; border-radius: 999px; border: 1.5px solid ${v.rain.bd}; background: ${v.rain.bg}; color: ${v.rain.fg}; font: 700 13px 'Public Sans', sans-serif; cursor: pointer; display: flex; align-items: center; gap: 7px"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 15.5a4.5 4.5 0 0 1 .9-8.9A6 6 0 0 1 19 9a3.5 3.5 0 0 1-1 6.5"></path><path d="M9 18l-1 3M13 18l-1 3M17 18l-1 3"></path></svg>Rain</button>
<button type="button" onClick=${v.flood.toggle} aria-pressed=${v.flood.on} style="height: 44px; padding: 0 14px 0 11px; border-radius: 999px; border: 1.5px solid ${v.flood.bd}; background: ${v.flood.bg}; color: ${v.flood.fg}; font: 700 13px 'Public Sans', sans-serif; cursor: pointer; display: flex; align-items: center; gap: 7px"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 10c2.5-2 4.5-2 7 0s4.5 2 7 0 4.5-2 6 0"></path><path d="M2 16c2.5-2 4.5-2 7 0s4.5 2 7 0 4.5-2 6 0"></path></svg>Tuul flood</button>
<button type="button" onClick=${v.night.toggle} aria-pressed=${v.night.on} style="height: 44px; padding: 0 14px 0 11px; border-radius: 999px; border: 1.5px solid ${v.night.bd}; background: ${v.night.bg}; color: ${v.night.fg}; font: 700 13px 'Public Sans', sans-serif; cursor: pointer; display: flex; align-items: center; gap: 7px"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"></path></svg>Night</button>
</div>
${v.hasCaption ? html`
<p aria-live="polite" style="margin: 0; padding: 14px 16px; border-radius: 12px; background: #010F32; border: 1px solid #13647F; font-size: 15px; line-height: 1.5; color: #E6EEFA">${v.caption}</p>
` : null}
<button type="button" onClick=${v.goForm} style="margin-top: 6px; height: 56px; padding: 0 28px; border: 0; border-radius: 10px; background: #0FEEFF; color: #010F32; font: 700 14px 'Public Sans', sans-serif; letter-spacing: 0.8px; cursor: pointer; display: flex; align-items: center; gap: 12px">JOIN A TEAM<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></button>
</div>
<div style="flex: 999 1 560px; min-width: 0; min-height: 480px; position: relative; background: #1E294A">
<canvas data-ger3d="1" ref=${v.setCanvas} onKeyDown=${v.onKey} tabindex="0" role="img" aria-label="3D model of a ger district between the Tuul River and Bogd Khan Mountain. Drag or use the arrow keys to rotate." style="position: absolute; inset: 0; width: 100%; height: 100%; display: block; touch-action: none; cursor: grab"></canvas>
${v.loading ? html`
<div style="position: absolute; top: 48%; left: 0; right: 0; text-align: center; font-size: 15px; color: #A9B8D6">Loading 3D model…</div>
` : null}
${v.failed ? html`
<div style="position: absolute; top: 46%; left: 40px; right: 40px; text-align: center; font-size: 15px; line-height: 1.5; color: #A9B8D6">The 3D model can’t open on this device.</div>
` : null}
<div style="position: absolute; right: max(5vw, 24px); bottom: 24px; display: flex; align-items: center; gap: 10px; flex-wrap: wrap; justify-content: flex-end">
<div style="display: flex; align-items: center; gap: 8px; height: 40px; padding: 0 16px 0 12px; border-radius: 999px; background: #010F32; border: 1px solid #13647F; font-size: 14px; font-weight: 600">
<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0FEEFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4"></path></svg>
Drag to rotate
</div>
<button type="button" onClick=${v.zoomIn} aria-label="Zoom in" style="width: 44px; height: 44px; border-radius: 10px; border: 1px solid #13647F; background: #010F32; color: #0FEEFF; cursor: pointer; display: flex; align-items: center; justify-content: center"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"></path></svg></button>
<button type="button" onClick=${v.zoomOut} aria-label="Zoom out" style="width: 44px; height: 44px; border-radius: 10px; border: 1px solid #13647F; background: #010F32; color: #0FEEFF; cursor: pointer; display: flex; align-items: center; justify-content: center"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14"></path></svg></button>
</div>
</div>
</div>
</section>
` : null}

${v.isForm ? html`
<section class="km-in" style="position: absolute; inset: 0; overflow-y: auto">
<nav style="flex: none; margin: 0 max(5vw, 24px); min-height: 80px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px 24px; border-bottom: 1px solid #11C3D8">
<button type="button" onClick=${v.home} aria-label="1KM home" style="height: 44px; padding: 0; border: 0; background: transparent; cursor: pointer"><img src="img/logo-1km.png" alt="1KM" style="width: 64px; height: 40px; object-fit: contain" /></button>
<div style="display: flex; flex-wrap: wrap; gap: 4px">
${(v.navItems || []).map((n, $index) => html`
<button type="button" onClick=${n.go} style="height: 44px; padding: 0 14px; border: 0; border-bottom: 2px solid ${n.bd}; background: transparent; color: ${n.fg}; font: 700 13px 'Public Sans', sans-serif; letter-spacing: 1.2px; cursor: pointer; display: flex; align-items: center; gap: 8px"><span style="font-family: 'Public Sans', sans-serif; color: #0FEEFF">${n.num}</span>${n.label}</button>
`)}
</div>
</nav>
<div style="max-width: 1200px; margin: 0 auto; padding: 44px max(5vw, 24px) 64px; display: flex; flex-wrap: wrap; align-items: flex-start; gap: 40px 72px">
<div style="flex: 1 1 320px; min-width: 0; position: sticky; top: 24px; display: flex; flex-direction: column; gap: 18px">
<span style="font-size: 13px; font-weight: 700; letter-spacing: 1.4px; color: #0FEEFF">JOIN 1KM · 2026 – 2027</span>
<h1 style="margin: 0; font-family: 'Public Sans', sans-serif; font-weight: 700; font-size: clamp(28px, 2.8vw, 38px); line-height: 1.06">Member sign-up</h1>
<p style="margin: 0; font-size: 16px; line-height: 1.6; color: #C9D4EA">Tell us about yourself and pick the team that fits you. Open a team to see its fields and what you’d work on.</p>
<div style="margin-top: 8px; border-top: 1px solid #11C3D8; display: flex; flex-direction: column">
<div style="display: flex; justify-content: space-between; gap: 16px; padding: 14px 0; border-bottom: 1px solid #13647F; font-size: 14px"><span style="color: #A9B8D6">Teams</span><span style="font-weight: 600">6 teams, 1 shared goal</span></div>
<div style="display: flex; justify-content: space-between; gap: 16px; padding: 14px 0; border-bottom: 1px solid #13647F; font-size: 14px"><span style="color: #A9B8D6">Runs</span><span style="font-weight: 600">Dec 2026 – Aug 2027</span></div>
<div style="display: flex; justify-content: space-between; gap: 16px; padding: 14px 0; border-bottom: 1px solid #13647F; font-size: 14px"><span style="color: #A9B8D6">Where</span><span style="font-weight: 600">Khan-Uul district, Ulaanbaatar</span></div>
</div>
</div>
<div style="flex: 1.5 1 520px; min-width: 0; background: #0A1A40; border: 1px solid #13647F; border-radius: 16px">
<main style="padding: 32px clamp(20px, 3vw, 36px) 36px; display: flex; flex-direction: column; gap: 22px">
<div aria-hidden="true" style="position: absolute; left: -9999px; width: 1px; height: 1px; overflow: hidden"><label for="f-company">Company</label><input id="f-company" type="text" tabindex="-1" autocomplete="off" /></div>
<div style="display: flex; flex-direction: column; gap: 8px">
<label for="f-name" style="font-size: 12px; font-weight: 700; letter-spacing: 1.2px; color: #0FEEFF">FULL NAME</label>
<input id="f-name" type="text" placeholder="e.g. B. Temuulen" style="height: 50px; border: 1.5px solid #13647F; border-radius: 10px; padding: 0 14px; font: 16px 'Public Sans', sans-serif; background: #010F32; color: #FFFFFF; box-sizing: border-box" />
</div>
<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px">
<div style="display: flex; flex-direction: column; gap: 8px">
<label for="f-class" style="font-size: 12px; font-weight: 700; letter-spacing: 1.2px; color: #0FEEFF">CLASS</label>
<input id="f-class" type="text" placeholder="10B" style="height: 50px; border: 1.5px solid #13647F; border-radius: 10px; padding: 0 14px; font: 16px 'Public Sans', sans-serif; background: #010F32; color: #FFFFFF; box-sizing: border-box; width: 100%" />
</div>
<div style="display: flex; flex-direction: column; gap: 8px">
<label for="f-phone" style="font-size: 12px; font-weight: 700; letter-spacing: 1.2px; color: #0FEEFF">PHONE</label>
<input id="f-phone" type="tel" placeholder="9911 2233" style="height: 50px; border: 1.5px solid #13647F; border-radius: 10px; padding: 0 14px; font: 16px 'Public Sans', sans-serif; background: #010F32; color: #FFFFFF; box-sizing: border-box; width: 100%" />
</div>
</div>
<div style="display: flex; flex-direction: column; gap: 8px">
<label for="f-mail" style="font-size: 12px; font-weight: 700; letter-spacing: 1.2px; color: #0FEEFF">EMAIL</label>
<input id="f-mail" type="email" placeholder="name@gmail.com" style="height: 50px; border: 1.5px solid #13647F; border-radius: 10px; padding: 0 14px; font: 16px 'Public Sans', sans-serif; background: #010F32; color: #FFFFFF; box-sizing: border-box" />
</div>
<div style="display: flex; flex-direction: column; gap: 8px">
<label for="f-insta" style="font-size: 12px; font-weight: 700; letter-spacing: 1.2px; color: #0FEEFF">INSTAGRAM</label>
<div style="position: relative">
<span aria-hidden="true" style="position: absolute; left: 14px; top: 14px; font-size: 16px; line-height: 22px; color: #7F93B5">@</span>
<input id="f-insta" type="text" autocomplete="off" placeholder="username" style="height: 50px; width: 100%; border: 1.5px solid #13647F; border-radius: 10px; padding: 0 14px 0 32px; font: 16px 'Public Sans', sans-serif; background: #010F32; color: #FFFFFF; box-sizing: border-box" />
</div>
</div>
<div style="display: flex; flex-direction: column; gap: 12px">
<div style="display: flex; justify-content: space-between; align-items: baseline; gap: 8px">
<span style="font-size: 12px; font-weight: 700; letter-spacing: 1.2px; color: #0FEEFF">WHICH TEAM?</span>
<span style="font-size: 13px; color: #A9B8D6">Tap a team to see more</span>
</div>
<div style="display: flex; flex-direction: column; border-top: 1px solid #13647F">
${(v.tracks || []).map((t, $index) => html`
<div style="border-bottom: 1px solid #13647F; border-left: 3px solid ${t.bar}; background: ${t.bg}">
<button type="button" onClick=${t.pick} aria-expanded=${t.open} style="width: 100%; min-height: 56px; padding: 0 14px 0 13px; border: 0; background: transparent; color: #FFFFFF; font-family: inherit; cursor: pointer; display: flex; align-items: center; gap: 14px; text-align: left">
<span style="font-family: 'Public Sans', sans-serif; font-weight: 700; font-size: 15px; color: #0FEEFF; width: 22px; flex: none">${t.num}</span>
<span style="flex: 1; font-size: 15px; font-weight: 700">${t.name}</span>
<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0FEEFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex: none; transform: rotate(${t.rot}); transition: transform 0.2s"><path d="M6 9l6 6 6-6"></path></svg>
</button>
${t.open ? html`
<div style="padding: 0 14px 16px 49px; display: flex; flex-direction: column; gap: 12px">
<span style="font-size: 13px; line-height: 1.4; color: #A9B8D6">${t.tag} · tap what interests you</span>
<div style="display: flex; flex-wrap: wrap; gap: 8px">
${(t.fields || []).map((f, $index) => html`
<button type="button" onClick=${f.toggle} aria-pressed=${f.on} style="min-height: 44px; padding: 6px 13px; border-radius: 999px; border: 1.5px solid ${f.bd}; background: ${f.bg}; color: ${f.fg}; font: 600 13px 'Public Sans', sans-serif; cursor: pointer">${f.label}</button>
`)}
</div>
<button type="button" onClick=${t.toggleRole} aria-expanded=${t.roleOpen} style="align-self: flex-start; min-height: 44px; padding: 0; border: 0; background: transparent; color: #0FEEFF; font: 700 14px 'Public Sans', sans-serif; cursor: pointer; display: flex; align-items: center; gap: 6px">
What will I do?
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="transform: rotate(${t.roleRot}); transition: transform 0.2s"><path d="M6 9l6 6 6-6"></path></svg>
</button>
${t.roleOpen ? html`
<p style="margin: 0; padding: 12px 14px; border-radius: 10px; background: #0A1A40; border: 1px solid #13647F; font-size: 14px; line-height: 1.5; color: #C9D4EA">${t.role}</p>
` : null}
</div>
` : null}
</div>
`)}
</div>
</div>
<div style="display: flex; flex-direction: column; gap: 8px">
<label for="f-exp" style="font-size: 12px; font-weight: 700; letter-spacing: 1.2px; color: #0FEEFF">YOUR EXPERIENCE IN THIS FIELD</label>
<span style="font-size: 13px; line-height: 1.4; color: #A9B8D6">What have you done before in your team’s field? Projects, clubs, competitions or courses.</span>
<textarea id="f-exp" rows="3" required placeholder=${v.expHint} style="border: 1.5px solid #13647F; border-radius: 10px; padding: 12px 14px; font: 16px/1.45 'Public Sans', sans-serif; background: #010F32; color: #FFFFFF; resize: vertical; box-sizing: border-box; min-height: 96px"></textarea>
</div>
<div style="display: flex; flex-direction: column; gap: 10px">
<span style="font-size: 12px; font-weight: 700; letter-spacing: 1.2px; color: #0FEEFF">HOURS PER WEEK</span>
<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px">
${(v.hours || []).map((h, $index) => html`
<button type="button" onClick=${h.pick} style="height: 48px; border-radius: 10px; border: 1.5px solid ${h.bd}; background: ${h.bg}; color: ${h.fg}; font: 700 14px 'Public Sans', sans-serif; cursor: pointer">${h.label}</button>
`)}
</div>
</div>
<div style="display: flex; flex-direction: column; gap: 8px">
<label for="f-why" style="font-size: 12px; font-weight: 700; letter-spacing: 1.2px; color: #0FEEFF">WHY DO YOU WANT TO JOIN 1KM?</label>
<textarea id="f-why" rows="4" placeholder="The problems you care about and what you’d like to do, in a few lines" style="border: 1.5px solid #13647F; border-radius: 10px; padding: 12px 14px; font: 16px/1.45 'Public Sans', sans-serif; background: #010F32; color: #FFFFFF; resize: vertical; box-sizing: border-box; min-height: 120px"></textarea>
</div>
${v.hasError ? html`
<p role="alert" style="margin: 0; padding: 12px 14px; border-radius: 10px; background: #3A1420; border: 1px solid #E5677A; color: #FFD7DD; font-size: 14px; line-height: 1.45">${v.formError}</p>
` : null}
<button type="button" onClick=${v.submit} disabled=${v.sending} style="height: 56px; border: 0; border-radius: 10px; background: #0FEEFF; color: #010F32; font: 700 15px 'Public Sans', sans-serif; letter-spacing: 1px; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 10px; margin-top: 4px">
${v.submitLabel}
<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"></path></svg>
</button>
<div style="display: flex; gap: 10px; align-items: flex-start; font-size: 13px; line-height: 1.45; color: #A9B8D6">
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0FEEFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex: none; margin-top: 1px"><rect x="5" y="11" width="14" height="10" rx="2"></rect><path d="M8 11V7a4 4 0 0 1 8 0v4"></path></svg>
<span>Only the 1KM organisers see your answers. We never share them.</span>
</div>
</main>
</div>
</div>
<div aria-hidden="true" style="height: 48px; background: repeating-linear-gradient(#13647F 0 3px, transparent 3px 12px)"></div>
</section>
` : null}

${v.isDone ? html`
<section class="km-in" style="position: absolute; inset: 0; background: radial-gradient(circle at 50% 50%, #26386A 0%, #1E294A 58%)">
<svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style="position: absolute; inset: 0; width: 100%; height: 100%">
<circle cx="720" cy="450" r="400" fill="none" stroke="#11C3D8" stroke-width="3" stroke-dasharray="22 15"></circle>
<g fill="none" stroke="#13647F" stroke-opacity="0.7" stroke-width="1.3"><circle cx="720" cy="450" r="370"></circle><circle cx="720" cy="450" r="340"></circle></g>
<circle cx="720" cy="450" r="270" fill="#010F32" stroke="#13647F" stroke-width="12"></circle>
</svg>
<div style="position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; gap: 16px; padding: 0 24px">
<div style="width: 76px; height: 76px; border-radius: 50%; background: #0FEEFF; display: flex; align-items: center; justify-content: center">
<svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#010F32" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"></path></svg>
</div>
<h2 style="margin: 0; font-family: 'Public Sans', sans-serif; font-weight: 700; font-size: 30px; line-height: 1.1">THANK YOU!</h2>
<p style="margin: 0; font-size: 16px; line-height: 1.5; color: #C9D4EA; max-width: 340px">We got your sign-up. Your team leader will be in touch soon.</p>
${v.hasTrack ? html`
<div style="font-size: 15px; font-weight: 700; color: #0FEEFF">${v.trackName}</div>
` : null}
<div style="margin-top: 10px; display: flex; flex-wrap: wrap; justify-content: center; gap: 12px">
<button type="button" onClick=${v.backToStart} style="height: 52px; padding: 0 24px; border: 0; border-radius: 10px; background: #0FEEFF; color: #010F32; font: 700 14px 'Public Sans', sans-serif; letter-spacing: 0.8px; cursor: pointer">BACK TO 1KM</button>
<button type="button" onClick=${v.again} style="height: 52px; padding: 0 22px; border-radius: 10px; border: 1.5px solid #0FEEFF; background: transparent; color: #0FEEFF; font: 700 14px 'Public Sans', sans-serif; cursor: pointer">Fill in again</button>
</div>
</div>
</section>
` : null}

</div>`;
  }

  class DCLogic extends PComponent {
    render() {
      const v = this.renderVals();
      return isPhone() ? phoneWrap(viewPhone(v)) : viewDesktop(v);
    }
  }

  class Component extends DCLogic {
    constructor(p) {
      super(p);
      this.state = { step: (p && p.start) || 'welcome', track: null, expanded: false, roleOpen: false, focus: [], hours: null, ready: false, failed: false, rain: false, flood: false, night: false };
      this.el = null; this.v = null; this.bootT = null; this.findT = null; this.welT = null;
      this.setCanvas = (el) => { if (el === this.el) return; this.stop(); this.el = el; if (el) this.boot(0); };
      this.zoomIn = () => this.zoom(0.85);
      this.zoomOut = () => this.zoom(1.18);
      this.onKey = (e) => {
        const v = this.v; if (!v) return;
        const k = e.key;
        if (k === 'ArrowLeft') v.rotate(0.2, 0); else if (k === 'ArrowRight') v.rotate(-0.2, 0);
        else if (k === 'ArrowUp') v.rotate(0, 0.1); else if (k === 'ArrowDown') v.rotate(0, -0.1);
        else if (k === '+' || k === '=') v.zoom(0.85); else if (k === '-') v.zoom(1.18);
        else return;
        e.preventDefault();
      };
    }
    go(step, extra) { clearTimeout(this.welT); this.setState(Object.assign({ step }, extra || {})); if (step === 'welcome') this.welT = setTimeout(() => this.go('intro'), 3000); }
    findCanvas() {
      clearTimeout(this.findT);
      this.findT = setTimeout(() => { if (!this.el) { const c = document.querySelector('canvas[data-ger3d]'); if (c) this.setCanvas(c); } }, 350);
    }
    componentDidMount() {
      if (this.state.step === 'welcome') this.welT = setTimeout(() => this.go('intro'), 3000);
      if (this.state.step === 'model') this.findCanvas();
    }
    componentDidUpdate(pp) {
      const st = this.props.start;
      if (st && st !== (pp && pp.start)) { this.go(st); return; }
      const s = this.state;
      if (s.step === 'model' && !this.el) this.findCanvas();
      if (s.step !== 'model' && this.el && !this.el.isConnected) this.setCanvas(null);
    }
    componentWillUnmount() { clearTimeout(this.findT); clearTimeout(this.welT); this.stop(); this.el = null; }
    boot(n) {
      clearTimeout(this.bootT);
      if (!this.el) return;
      const G = window.GER;
      if (!window.THREE || !G || !G.mount) { if (n < 100) this.bootT = setTimeout(() => this.boot(n + 1), 100); else this.setState({ failed: true }); return; }
      this.bootT = setTimeout(() => {
        if (!this.el) return;
        const s = this.state;
        try { this.v = G.mount(this.el, { state: { rain: s.rain, flood: s.flood, night: s.night } }); this.setState({ ready: true, failed: false }); this.autoPlay(); }
        catch (err) { this.v = null; this.setState({ failed: true }); }
      }, 60);
    }
    zoom(f) { if (this.v) this.v.zoom(f); }
    mode(key) { this.clearSeq(); const on = !this.state[key]; this.setState({ [key]: on }); if (this.v) this.v.set({ [key]: on }); }
    autoPlay() {
      this.clearSeq();
      const s = this.state;
      if (s.rain || s.flood || s.night) return;
      this.seq = [['rain', 1200], ['flood', 9000], ['night', 17000]].map(([key, ms]) => setTimeout(() => {
        if (!this.v || this.state[key]) return;
        this.setState({ [key]: true }); this.v.set({ [key]: true });
      }, ms));
    }
    clearSeq() { (this.seq || []).forEach((t) => clearTimeout(t)); this.seq = []; }
    stop() {
      clearTimeout(this.bootT);
      this.clearSeq();
      const v = this.v; if (!v) return;
      v.dispose(); this.v = null;
    }
    async send() {
      if (this.state.sending) return;
      const val = (id) => { const el = document.getElementById(id); return el ? String(el.value || '').trim() : ''; };
      const s = this.state;
      if (val('f-company')) { this.go('done'); return; }
      const NAMES = { nat: 'Natural Science', soc: 'Social Science', cs: 'Computer Science', data: 'Data', arch: 'Architecture', media: 'Media' };
      const row = {
        full_name: val('f-name'), class: val('f-class'), phone: val('f-phone') || null, email: val('f-mail') || null,
        instagram: val('f-insta').replace(/^@+/, '') || null, team: NAMES[s.track] || null, interests: s.focus || [],
        experience: val('f-exp'), hours: s.hours || null, why: val('f-why') || null
      };
      const miss = [];
      if (!row.full_name) miss.push('your name');
      if (!row.class) miss.push('your class');
      if (!row.phone && !row.email) miss.push('a phone number or email');
      if (row.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(row.email)) miss.push('a valid email');
      if (!row.team) miss.push('a team');
      if (!row.experience) miss.push('your experience in that field');
      if (miss.length) {
        const list = miss.length > 1 ? miss.slice(0, -1).join(', ') + ' and ' + miss[miss.length - 1] : miss[0];
        this.setState({ formError: 'Please add ' + list + '.' });
        return;
      }
      const db = window.KM && window.KM.db;
      if (!db) { this.setState({ formError: 'The form can’t connect right now. Please try again in a minute.' }); return; }
      this.setState({ sending: true, formError: '' });
      try {
        const { error } = await db.from('signups').insert(row);
        if (error) throw error;
        this.go('done', { sending: false });
      } catch (err) {
        this.setState({ sending: false, formError: 'Sorry, your sign-up didn’t go through. Check your connection and try again.' });
      }
    }
    renderVals() {
      const s = this.state || {};
      const T = [
        ['nat', '01', 'Natural Science', 'The physical world',
          ['Physics', 'Chemistry', 'Biology', 'Environmental science', 'Geology & earth science', 'Hydrology'],
          'Find out why the 4th and 5th khoroo flood: how rain runs off the mountains, how the Tuul River rises and how much water the soil can take. You’ll test water and soil on our field days.'],
        ['soc', '02', 'Social Science', 'People & society',
          ['Economics', 'Finance', 'Business', 'Sociology', 'Psychology', 'Political science'],
          'Talk to the families who live with the floods. You’ll run interviews, learn how flooding hits their homes, health and income, and work out what a solution would cost and who could pay for it.'],
        ['cs', '03', 'Computer Science', 'Code & digital models',
          ['Programming', '3D modelling', 'Game design (Minecraft)', 'Web & app development', 'Artificial intelligence', 'Simulation'],
          'Build a website that collects information from residents, and use AI to create the 3D model of our solution.'],
        ['data', '04', 'Data', 'Numbers & evidence',
          ['Statistics', 'Data analysis', 'Data visualisation', 'GIS & mapping', 'Survey design', 'Mathematical modelling'],
          'Turn the flood into evidence. You’ll design surveys, map where water collects with GIS, match your data with the other teams’ findings, and collect the data needed to build the 3D model.'],
        ['arch', '05', 'Architecture', 'Space & design',
          ['Architectural design', 'Urban planning', 'Civil engineering', 'Landscape architecture', 'Sustainable design', 'Model making'],
          'Design the physical fix: drainage channels, raised paths and safer public space. You’ll shape the final 3D model we present to the khoroo.'],
        ['media', '06', 'Media', 'Story & communication',
          ['Photography', 'Film & video', 'Graphic design', 'Journalism', 'Social media marketing', 'Public relations'],
          'Tell 1KM’s story. You’ll photograph and film the field work, run our social media, and help produce the final presentation in July.']
      ];
      const paint = (on) => ({ bg: on ? '#0FEEFF' : '#010F32', fg: on ? '#010F32' : '#FFFFFF', bd: on ? '#0FEEFF' : '#13647F' });
      const focus = s.focus || [];
      const picked = T.find((t) => t[0] === s.track);
      const HINT = {
        nat: 'e.g. a science fair project, lab work, an environmental club',
        soc: 'e.g. a survey you ran, a business project, debate or MUN',
        cs: 'e.g. a website or app you built, Python projects, 3D or Minecraft builds',
        data: 'e.g. research with data, Excel or statistics work, maps you made',
        arch: 'e.g. drawings, a model you made, design or CAD work',
        media: 'e.g. photos or videos you made, a page you run, graphic design'
      };
      const step = s.step || 'welcome';
      const clearForm = { track: null, expanded: false, roleOpen: false, focus: [], hours: null, formError: '', sending: false };
      const chip = (key) => { const on = !!s[key]; return { on, bg: on ? '#0FEEFF' : '#010F32', fg: on ? '#010F32' : '#FFFFFF', bd: on ? '#0FEEFF' : '#13647F', toggle: () => this.mode(key) }; };
      let caption = '';
      if (s.night) caption = 'Neon marks pollution seeping from pit latrines into the soil' + (s.rain ? ', and rain carrying it through the streets to the Tuul.' : '. Turn on rain to see it carried to the river.') + ' A visualization, not a measurement.';
      else if (s.rain && s.flood) caption = 'Mountain runoff pours through the streets while the Tuul spills onto its floodplain and the lowest plots.';
      else if (s.rain) caption = 'Rain on Bogd Khan Mountain runs down the gullies, under the main road and through the streets to the Tuul.';
      else if (s.flood) caption = 'The Tuul rises over its gravel bars, then floods the floodplain and the lowest row of plots.';
      return {
        isWelcome: step === 'welcome', isIntro: step === 'intro', isMap: step === 'map', isModel: step === 'model', isForm: step === 'form', isDone: step === 'done',
        stepLabel: ({ intro: '01 / 04', map: '02 / 04', model: '03 / 04' })[step] || '04 / 04',
        skip: () => this.go('intro'),
        goMap: () => this.go('map'),
        goModel: () => this.go('model', { rain: false, flood: false, night: false }),
        goForm: () => this.go('form'),
        back: () => this.go(step === 'form' ? 'model' : step === 'model' ? 'map' : 'intro'),
        backToStart: () => this.go('intro', clearForm),
        again: () => this.go('form', clearForm),
        submit: () => this.send(),
        formError: s.formError || '', hasError: !!s.formError, sending: !!s.sending, submitLabel: s.sending ? 'SENDING…' : 'JOIN 1KM',
        home: () => this.go('intro'),
        navItems: [['intro', '01', 'ABOUT'], ['map', '02', 'MAP'], ['model', '03', '3D'], ['form', '04', 'JOIN']].map(([id, num, label]) => ({
          num, label, fg: step === id ? '#FFFFFF' : '#A9B8D6', bd: step === id ? '#0FEEFF' : 'transparent',
          go: () => this.go(id, id === 'model' ? { rain: false, flood: false, night: false } : undefined) })),
        topics: [
          { year: '2026 – 27', name: 'Flooding', bg: '#10607A', bar: '#0FEEFF', yearColor: '#0FEEFF' },
          { year: '2027 – 28', name: 'Traffic?', bg: '#010F32', bar: '#13647F', yearColor: '#7FD9E6' },
          { year: '2028 – 29', name: 'Air quality?', bg: '#010F32', bar: '#13647F', yearColor: '#7FD9E6' },
          { year: '2029 – 30', name: 'Waste?', bg: '#010F32', bar: '#13647F', yearColor: '#7FD9E6' }
        ],
        plan: [
          { when: 'Dec–Feb', what: 'Research' },
          { when: 'Mar', what: 'Field work' },
          { when: 'Apr', what: 'Design' },
          { when: 'May–Jun', what: '3D model' },
          { when: 'Jul', what: 'Present' }
        ],
        setCanvas: this.setCanvas, onKey: this.onKey, zoomIn: this.zoomIn, zoomOut: this.zoomOut,
        rain: chip('rain'), flood: chip('flood'), night: chip('night'), hasCaption: !!caption, caption,
        loading: !s.ready && !s.failed, failed: !!s.failed,
        expHint: picked ? HINT[picked[0]] : 'Pick a team above, then tell us what you’ve done in that field',
        hasTrack: !!picked, trackName: picked ? 'Team: ' + picked[2] : '',
        tracks: T.map(([id, num, name, tag, fields, role]) => {
          const sel = s.track === id, open = sel && !!s.expanded, ro = open && !!s.roleOpen;
          return {
            num, name, tag, role, open, roleOpen: ro,
            bar: sel ? '#0FEEFF' : 'transparent', bg: sel ? '#010F32' : 'transparent',
            rot: open ? '180deg' : '0deg', roleRot: ro ? '180deg' : '0deg',
            pick: () => this.setState(sel ? { expanded: !s.expanded } : { track: id, expanded: true, roleOpen: false, focus: [] }),
            toggleRole: () => this.setState({ roleOpen: !s.roleOpen }),
            fields: fields.map((label) => {
              const on = sel && focus.includes(label);
              return { label, on, bg: on ? '#0FEEFF' : 'transparent', fg: on ? '#010F32' : '#FFFFFF', bd: on ? '#0FEEFF' : '#13647F',
                toggle: () => this.setState({ focus: on ? focus.filter((x) => x !== label) : focus.concat(label) }) };
            })
          };
        }),
        hours: ['1–2 hrs', '3–5 hrs', '5+ hrs'].map((label) => ({ label, ...paint(s.hours === label), pick: () => this.setState({ hours: label }) }))
      };
    }
  }

  let app = null;
  render(html`<${Component} ref=${(c) => { app = c; }} />`, document.getElementById('app'));
  let rt = 0;
  window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { if (app) app.forceUpdate(); }, 80); });
})();
