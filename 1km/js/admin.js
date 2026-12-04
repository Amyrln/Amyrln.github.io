/* 1KM admin: sign in with the admin email and read the sign-ups (protected by row-level security). */
(function () {
  'use strict';
  const { html, render, Component } = window.htmPreact;
  const KM = window.KM, db = KM.db;
  const TEAMS = ['Natural Science', 'Social Science', 'Computer Science', 'Data', 'Architecture', 'Media'];
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const fmtDate = (iso) => { const d = new Date(iso); return d.getDate() + ' ' + MONTHS[d.getMonth()] + ' ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };

  function viewTable(v) {
    return html`<div style="min-height: 1040px; position: relative; overflow: hidden; background: #1E294A; font-family: 'Public Sans', system-ui, sans-serif; color: #FFFFFF">
<svg width="520" height="520" viewBox="0 0 520 520" aria-hidden="true" style="position: absolute; top: -170px; right: -150px">
<circle cx="260" cy="260" r="250" fill="none" stroke="#11C3D8" stroke-width="2" stroke-dasharray="16 11"></circle>
<g fill="none" stroke="#13647F" stroke-opacity="0.7" stroke-width="1.2"><circle cx="260" cy="260" r="226"></circle><circle cx="260" cy="260" r="204"></circle><circle cx="260" cy="260" r="186"></circle></g>
<circle cx="260" cy="260" r="170" fill="#010F32" stroke="#13647F" stroke-width="8"></circle>
</svg>
<header style="position: relative; padding: 18px max(4vw, 16px) 0">
<div style="max-width: 1200px; margin: 0 auto; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; padding-bottom: 14px; border-bottom: 1px solid #11C3D8">
<div style="display: flex; align-items: center; gap: 14px">
<img src="img/logo-1km.png" alt="1 KM" style="height: 34px; width: 56px; object-fit: contain" />
<span style="font-size: 13px; font-weight: 700; letter-spacing: 1.2px">SIGN-UPS</span>
</div>
<div style="display: flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 600; color: #0FEEFF; border: 1px solid #13647F; background: #010F32; border-radius: 999px; padding: 7px 14px">
<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"></rect><path d="M8 11V7a4 4 0 0 1 8 0v4"></path></svg>
Only visible to you
</div>
<button type="button" onClick=${v.signOut} style="height: 36px; padding: 0 14px; border-radius: 999px; border: 1px solid #13647F; background: transparent; color: #FFFFFF; font: 600 13px 'Public Sans', sans-serif; cursor: pointer">Sign out</button>
</div>
</header>
<main style="position: relative; max-width: 1200px; margin: 0 auto; padding: 36px max(4vw, 16px) 110px; display: flex; flex-direction: column; gap: 24px">
<div style="display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 16px">
<div style="display: flex; flex-direction: column; gap: 8px">
<span style="font-size: 12px; font-weight: 700; letter-spacing: 1.2px; color: #0FEEFF">2026 – 2027 · MEMBERS</span>
<h1 style="margin: 0; font-family: 'Public Sans', sans-serif; font-weight: 700; font-size: 28px; line-height: 1.12">${v.countTitle}</h1>
<span style="font-size: 14px; color: #A9B8D6">${v.subtitle}</span>
</div>
<div style="display: flex; flex-wrap: wrap; gap: 10px">
<button type="button" onClick=${v.copyLink} style="height: 44px; padding: 0 16px; border-radius: 10px; border: 1.5px solid #13647F; background: #010F32; color: #FFFFFF; font: 600 14px 'Public Sans', sans-serif; cursor: pointer; display: flex; align-items: center; gap: 8px">
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0FEEFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"></rect><path d="M5 15V5a2 2 0 0 1 2-2h8"></path></svg>
${v.copyLabel}</button>
<button type="button" onClick=${v.downloadCsv} style="height: 44px; padding: 0 16px; border-radius: 10px; border: 0; background: #0FEEFF; color: #010F32; font: 700 14px 'Public Sans', sans-serif; cursor: pointer; display: flex; align-items: center; gap: 8px">
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"></path></svg>
Download Excel (CSV)</button>
</div>
</div>
<section style="background: #010F32; border-radius: 14px; border: 1px solid #13647F; padding: 20px 22px; display: flex; flex-direction: column; gap: 14px">
<h2 style="margin: 0; font-size: 12px; font-weight: 700; letter-spacing: 1.2px; color: #0FEEFF">BY TEAM</h2>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 12px 32px">
${(v.bars || []).map((b, $index) => html`
<div style="display: grid; grid-template-columns: 150px minmax(0, 1fr) 24px; align-items: center; gap: 12px; font-size: 14px">
<span>${b.name}</span>
<div style="height: 10px; border-radius: 99px; background: #14284D; overflow: hidden"><div style="height: 10px; border-radius: 99px; background: #0FEEFF; width: ${b.pct}"></div></div>
<span style="text-align: right; font-weight: 700">${b.n}</span>
</div>
`)}
</div>
</section>
<section style="background: #010F32; border-radius: 14px; border: 1px solid #13647F; overflow: hidden">
<div style="padding: 16px 18px; display: flex; flex-wrap: wrap; gap: 8px; border-bottom: 1px solid #1C3A5E">
${(v.filters || []).map((f, $index) => html`
<button type="button" onClick=${f.pick} style="height: 36px; padding: 0 14px; border-radius: 999px; border: 1.5px solid ${f.bd}; background: ${f.bg}; color: ${f.fg}; font: 600 13px 'Public Sans', sans-serif; cursor: pointer">${f.label}</button>
`)}
</div>
<div style="overflow-x: auto">
<table style="width: 100%; min-width: 760px; border-collapse: collapse; font-size: 14px">
<thead><tr><th>DATE</th><th>NAME</th><th>CLASS</th><th>TEAM</th><th>HOURS / WEEK</th><th>CONTACT</th><th><span style="position: absolute; left: -9999px">Details</span></th></tr></thead>
<tbody>
${(v.rows || []).map((r, $index) => html`
<tr onClick=${r.open} style="cursor: pointer">
<td style="white-space: nowrap; color: #A9B8D6">${r.date}</td>
<td style="white-space: nowrap; font-weight: 600">${r.name}</td>
<td>${r.cls}</td>
<td><span style="display: inline-block; white-space: nowrap; border: 1px solid #13647F; color: #0FEEFF; border-radius: 999px; padding: 3px 10px; font-size: 13px; font-weight: 600">${r.track}</span></td>
<td style="white-space: nowrap">${r.hours}</td>
<td style="white-space: nowrap; line-height: 1.5">${r.phone}<div style="color: #0FEEFF">${r.insta}</div></td>
<td style="text-align: right"><button type="button" onClick=${r.open} aria-label=${r.viewLabel} style="height: 36px; padding: 0 10px 0 14px; border-radius: 8px; border: 1px solid #13647F; background: transparent; color: #0FEEFF; font: 600 13px 'Public Sans', sans-serif; cursor: pointer; display: inline-flex; align-items: center; gap: 4px">View<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"></path></svg></button></td>
</tr>
`)}
</tbody>
</table>
</div>
${v.empty ? html`
<p style="margin: 0; padding: 28px 22px; font-size: 15px; color: #A9B8D6">${v.emptyText}</p>
` : null}
</section>
</main>
<div aria-hidden="true" style="position: absolute; left: 0; right: 0; bottom: 0; height: 64px; background: repeating-linear-gradient(#13647F 0 3px, transparent 3px 13px)"></div>
</div>`;
  }

  const LBL = 'font-size: 12px; font-weight: 700; letter-spacing: 1.2px; color: #0FEEFF';
  function viewDetail(r, self, list) {
    const i = list.findIndex((x) => x.id === r.id), prev = list[i - 1], next = list[i + 1];
    const close = () => self.setState({ openId: null });
    const block = (label, body) => html`<div style="display: flex; flex-direction: column; gap: 8px; padding: 18px 0; border-bottom: 1px solid #1C3A5E"><span style=${LBL}>${label}</span>${body}</div>`;
    const none = html`<span style="font-size: 14px; color: #7F93B5">Not answered</span>`;
    const text = (t) => (t ? html`<p style="margin: 0; font-size: 15px; line-height: 1.6; color: #E6EEFA; white-space: pre-wrap; overflow-wrap: anywhere">${t}</p>` : none);
    const link = (href, label) => html`<a href=${href} target="_blank" rel="noopener" style="color: #0FEEFF; font-size: 15px; line-height: 1.5; text-decoration: none; overflow-wrap: anywhere">${label}</a>`;
    const phone = (r.phone || '').replace(/[^0-9+]/g, ''), insta = (r.instagram || '').replace(/[^A-Za-z0-9._]/g, '');
    const contact = [
      r.phone ? link('tel:' + phone, r.phone) : null,
      r.email ? link('mailto:' + encodeURIComponent(r.email).replace('%40', '@'), r.email) : null,
      insta ? link('https://www.instagram.com/' + insta + '/', '@' + insta) : null,
    ].filter(Boolean);
    const nav = (row, label, arrow) => html`<button type="button" disabled=${!row} onClick=${() => row && self.setState({ openId: row.id })} style="height: 44px; padding: 0 14px; border-radius: 10px; border: 1px solid #13647F; background: transparent; color: #FFFFFF; font: 600 14px 'Public Sans', sans-serif; cursor: pointer; opacity: ${row ? 1 : 0.4}">${arrow === 'l' ? '‹ ' + label : label + ' ›'}</button>`;
    return html`<div role="dialog" aria-modal="true" aria-labelledby="d-title" style="position: fixed; inset: 0; z-index: 50; display: flex; justify-content: flex-end; font-family: 'Public Sans', system-ui, sans-serif; color: #FFFFFF">
<div onClick=${close} style="position: absolute; inset: 0; background: rgba(1, 15, 50, 0.72)"></div>
<aside style="position: relative; width: min(560px, 100%); height: 100%; overflow-y: auto; background: #0A1A40; border-left: 1px solid #13647F; padding: 22px clamp(18px, 4vw, 32px) 32px; display: flex; flex-direction: column">
<div style="display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; padding-bottom: 18px; border-bottom: 1px solid #11C3D8">
<div style="display: flex; flex-direction: column; gap: 8px; min-width: 0">
<span style=${LBL}>SIGNED UP ${fmtDate(r.created_at).toUpperCase()}</span>
<h2 id="d-title" style="margin: 0; font-size: 26px; line-height: 1.15; font-weight: 700; overflow-wrap: anywhere">${r.full_name}</h2>
<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px; font-size: 14px; color: #C9D4EA">Class ${r.class}<span style="display: inline-block; border: 1px solid #13647F; color: #0FEEFF; border-radius: 999px; padding: 3px 10px; font-size: 13px; font-weight: 600">${r.team}</span></div>
</div>
<button id="d-close" type="button" onClick=${close} aria-label="Close" style="flex: none; width: 44px; height: 44px; border-radius: 10px; border: 1px solid #13647F; background: #010F32; color: #FFFFFF; cursor: pointer; display: flex; align-items: center; justify-content: center"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"></path></svg></button>
</div>
${block('CONTACT', contact.length ? html`<div style="display: flex; flex-direction: column; gap: 4px">${contact}</div>` : none)}
${block('INTERESTS IN THIS TEAM', (r.interests || []).length ? html`<div style="display: flex; flex-wrap: wrap; gap: 8px">${r.interests.map((x) => html`<span style="border: 1px solid #13647F; border-radius: 999px; padding: 5px 12px; font-size: 13px; font-weight: 600">${x}</span>`)}</div>` : none)}
${block('HOURS PER WEEK', text(r.hours))}
${block('EXPERIENCE IN THIS FIELD', text(r.experience))}
${block('WHY THEY WANT TO JOIN 1KM', text(r.why))}
<div style="flex: 1; min-height: 24px"></div>
<div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; padding-top: 18px">
<div style="display: flex; gap: 8px">${nav(prev, 'Previous', 'l')}${nav(next, 'Next', 'r')}</div>
<button type="button" onClick=${() => self.remove(r.id, r.full_name)} style="height: 44px; padding: 0 16px; border-radius: 10px; border: 1px solid #E5677A; background: transparent; color: #FFB3BE; font: 600 14px 'Public Sans', sans-serif; cursor: pointer">Delete sign-up</button>
</div>
</aside>
</div>`;
  }

  const field = 'height: 50px; width: 100%;border: 1.5px solid #13647F; border-radius: 10px; padding: 0 14px; font: 16px \'Public Sans\', sans-serif; background: #010F32; color: #FFFFFF; box-sizing: border-box';
  const label = 'font-size: 12px; font-weight: 700; letter-spacing: 1.2px; color: #0FEEFF';

  function viewLogin(s, self) {
    const signup = s.mode === 'signup';
    return html`<div style="min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 24px; background: radial-gradient(circle at 50% 40%, #26386A 0%, #1E294A 60%); font-family: 'Public Sans', system-ui, sans-serif; color: #FFFFFF">
<form onSubmit=${(e) => { e.preventDefault(); self.submit(); }} style="width: 100%; max-width: 400px; background: #010F32; border: 1px solid #13647F; border-radius: 16px; padding: 32px 28px; display: flex; flex-direction: column; gap: 18px">
<img src="img/logo-1km.png" alt="1KM" style="width: 76px; height: 47px; object-fit: contain" />
<div style="display: flex; flex-direction: column; gap: 6px">
<span style=${label}>ADMIN</span>
<h1 style="margin: 0; font-size: 24px; line-height: 1.15; font-weight: 700">${signup ? 'Create your admin password' : 'Sign in to see sign-ups'}</h1>
<p style="margin: 0; font-size: 14px; line-height: 1.5; color: #A9B8D6">Only ${KM.adminEmail} can see the answers members send.</p>
</div>
<div style="display: flex; flex-direction: column; gap: 8px"><label for="a-email" style=${label}>EMAIL</label><input id="a-email" type="email" autocomplete="username" required style=${field} /></div>
<div style="display: flex; flex-direction: column; gap: 8px"><label for="a-pass" style=${label}>PASSWORD</label><input id="a-pass" type="password" autocomplete=${signup ? 'new-password' : 'current-password'} minlength="8" required style=${field} /></div>
${s.msg ? html`<p role="status" style="margin: 0; padding: 12px 14px; border-radius: 10px; background: ${s.msgBad ? '#3A1420' : '#0A3A44'}; border: 1px solid ${s.msgBad ? '#E5677A' : '#11C3D8'}; font-size: 14px; line-height: 1.45">${s.msg}</p>` : null}
<button type="submit" disabled=${s.busy} style="height: 54px; border: 0; border-radius: 10px; background: #0FEEFF; color: #010F32; font: 700 15px 'Public Sans', sans-serif; letter-spacing: 0.8px; cursor: pointer">${s.busy ? 'PLEASE WAIT…' : signup ? 'CREATE PASSWORD' : 'SIGN IN'}</button>
<button type="button" onClick=${() => self.setState({ mode: signup ? 'signin' : 'signup', msg: '' })} style="min-height: 44px; border: 0; background: transparent; color: #0FEEFF; font: 600 14px 'Public Sans', sans-serif; cursor: pointer">${signup ? 'I already have a password' : 'First time here? Create your password'}</button>
</form>
</div>`;
  }

  class Admin extends Component {
    constructor(p) {
      super(p);
      this.state = { session: null, checked: false, mode: 'signin', busy: false, msg: '', msgBad: false, rows: [], loaded: false, loadError: '', filter: 'All', copied: false, openId: null };
    }
    componentDidMount() {
      db.auth.getSession().then(({ data }) => { this.setState({ session: data.session, checked: true }); if (data.session) this.load(); });
      this.sub = db.auth.onAuthStateChange((_e, session) => { this.setState({ session }); if (session) this.load(); });
      this.onKey = (e) => { if (e.key === 'Escape' && this.state.openId) this.setState({ openId: null }); };
      document.addEventListener('keydown', this.onKey);
    }
    componentDidUpdate(_pp, ps) {
      if (this.state.openId === ps.openId) return;
      document.body.style.overflow = this.state.openId ? 'hidden' : '';
      if (this.state.openId && !ps.openId) { const b = document.getElementById('d-close'); if (b) b.focus(); }
    }
    componentWillUnmount() {
      if (this.sub && this.sub.data) this.sub.data.subscription.unsubscribe();
      document.removeEventListener('keydown', this.onKey);
    }
    async submit() {
      const email = document.getElementById('a-email').value.trim(), password = document.getElementById('a-pass').value;
      this.setState({ busy: true, msg: '' });
      try {
        if (this.state.mode === 'signup') {
          const { data, error } = await db.auth.signUp({ email, password, options: { emailRedirectTo: location.href.split('#')[0] } });
          if (error) throw error;
          this.setState({ busy: false, mode: 'signin', msgBad: false, msg: data.session ? 'Password created.' : 'Check your inbox and click the confirmation link, then come back and sign in.' });
        } else {
          const { error } = await db.auth.signInWithPassword({ email, password });
          if (error) throw error;
          this.setState({ busy: false });
        }
      } catch (err) {
        this.setState({ busy: false, msgBad: true, msg: (err && err.message) || 'Something went wrong. Try again.' });
      }
    }
    async load() {
      const { data, error } = await db.from('signups').select('*').order('created_at', { ascending: false });
      if (error) this.setState({ loaded: true, loadError: error.message, rows: [] });
      else this.setState({ loaded: true, loadError: '', rows: data || [] });
    }
    async remove(id, name) {
      if (!window.confirm('Delete the sign-up from ' + name + '? This can’t be undone.')) return;
      const { error } = await db.from('signups').delete().eq('id', id);
      if (error) window.alert('Couldn’t delete: ' + error.message); else { this.setState({ openId: null }); this.load(); }
    }
    csv() {
      const cols = ['created_at', 'full_name', 'class', 'team', 'interests', 'experience', 'hours', 'phone', 'email', 'instagram', 'why'];
      const esc = (x) => { const t = Array.isArray(x) ? x.join('; ') : x == null ? '' : String(x); return /[",\n\r]/.test(t) || /^[=+\-@]/.test(t) ? '"' + t.replace(/^([=+\-@])/, "'$1").replace(/"/g, '""') + '"' : t; };
      const lines = [cols.join(',')].concat(this.state.rows.map((r) => cols.map((c) => esc(r[c])).join(',')));
      const blob = new Blob(['\ufeff' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = '1km-signups.csv';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    }
    renderVals() {
      const s = this.state, rows = s.rows;
      const count = (t) => rows.filter((r) => r.team === t).length;
      const max = Math.max(1, ...TEAMS.map(count));
      const paint = (on) => ({ bg: on ? '#0FEEFF' : 'transparent', fg: on ? '#010F32' : '#FFFFFF', bd: on ? '#0FEEFF' : '#13647F' });
      const f = s.filter;
      const shown = rows.filter((r) => f === 'All' || r.team === f);
      return {
        countTitle: rows.length === 1 ? '1 person signed up' : rows.length + ' people signed up',
        subtitle: s.loadError ? 'Couldn’t load sign-ups: ' + s.loadError : s.loaded ? 'Newest first. Click a person to see everything they wrote.' : 'Loading…',
        copyLabel: s.copied ? 'Link copied' : 'Copy form link',
        copyLink: () => { const done = () => { this.setState({ copied: true }); setTimeout(() => this.setState({ copied: false }), 1800); }; if (navigator.clipboard) navigator.clipboard.writeText(KM.formUrl).then(done, () => window.prompt('Copy this link:', KM.formUrl)); else window.prompt('Copy this link:', KM.formUrl); },
        downloadCsv: () => this.csv(),
        signOut: () => db.auth.signOut(),
        bars: TEAMS.map((name) => ({ name, n: count(name), pct: Math.round(count(name) / max * 100) + '%' })),
        filters: ['All'].concat(TEAMS).map((label) => ({ label, ...paint(f === label), pick: () => this.setState({ filter: label }) })),
        rows: shown.map((r) => ({
          date: fmtDate(r.created_at), name: r.full_name, cls: r.class, track: r.team, focus: (r.interests || []).join(', '),
          exp: r.experience, hours: r.hours || '', phone: r.phone || '', insta: r.instagram ? '@' + r.instagram : '', why: r.why || '',
          open: () => this.setState({ openId: r.id }), viewLabel: 'View the answers from ' + r.full_name,
        })),
        empty: s.loaded && !s.loadError && shown.length === 0,
        emptyText: rows.length ? 'No sign-ups for this team yet.' : 'No sign-ups yet. Copy the form link and share it with members.',
      };
    }
    render() {
      const s = this.state;
      if (!s.checked) return html`<div class="km-boot">Loading…</div>`;
      if (!s.session) return viewLogin(s, this);
      const email = (s.session.user && s.session.user.email || '').toLowerCase();
      if (email !== KM.adminEmail.toLowerCase()) {
        return html`<div class="km-boot" style="flex-direction: column; gap: 16px; text-align: center; padding: 24px">This account (${email}) can’t see the 1KM sign-ups.<button type="button" onClick=${() => db.auth.signOut()} style="height: 44px; padding: 0 18px; border-radius: 10px; border: 1px solid #0FEEFF; background: transparent; color: #0FEEFF; font: 600 14px 'Public Sans', sans-serif; cursor: pointer">Sign out</button></div>`;
      }
      const cur = s.openId && s.rows.find((r) => r.id === s.openId);
      const list = s.rows.filter((r) => s.filter === 'All' || r.team === s.filter);
      return [viewTable(this.renderVals()), cur ? viewDetail(cur, this, list) : null];
    }
  }

  render(html`<${Admin} />`, document.getElementById('app'));
})();
