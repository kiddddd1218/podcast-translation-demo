(() => {
  const STORE_KEY = "v14_blind_eval_ratings_v1";
  const DIMS = [
    { id: "dianyin", label: "No 电音" },
    { id: "natural", label: "Natural" },
    { id: "identity", label: "Identity" },
    { id: "overall", label: "Overall" },
  ];
  const METRICS = [
    { key: "ab_pq", name: "Audiobox PQ", dir: 1, fmt: 2 },
    { key: "ab_ce", name: "Audiobox CE", dir: 1, fmt: 2 },
    { key: "ab_cu", name: "Audiobox CU", dir: 1, fmt: 2 },
    { key: "sig_col", name: "SIGMOS Coloration", dir: 1, fmt: 2 },
    { key: "sig_disc", name: "SIGMOS Discontinuity", dir: 1, fmt: 2 },
    { key: "sig_sig", name: "SIGMOS Signal", dir: 1, fmt: 2 },
    { key: "sig_ovrl", name: "SIGMOS Overall", dir: 1, fmt: 2 },
    { key: "nisqa_mos", name: "NISQA v2 MOS", dir: 1, fmt: 2 },
    { key: "nisqa_col", name: "NISQA v2 Coloration", dir: 1, fmt: 2 },
    { key: "nisqa_dis", name: "NISQA v2 Discontinuity", dir: 1, fmt: 2 },
    { key: "nisqa_tts", name: "NISQA-TTS MOS", dir: 1, fmt: 2 },
    { key: "dns_ovr", name: "DNSMOS P.835 OVR", dir: 1, fmt: 2 },
    { key: "dns_sig", name: "DNSMOS P.835 SIG", dir: 1, fmt: 2 },
    { key: "squim_pesq", name: "SQUIM PESQ", dir: 1, fmt: 2 },
    { key: "squim_stoi", name: "SQUIM STOI", dir: 1, fmt: 3 },
    { key: "dsp_cpp", name: "DSP CPP (Harmonicity)", dir: 1, fmt: 3 },
    { key: "dsp_hf_flat", name: "DSP HF Flatness ↓", dir: -1, fmt: 4 },
    { key: "cam_sim", name: "CAM++ Speaker Sim", dir: 1, fmt: 3 },
    { key: "cer", name: "Whisper ASR CER ↓", dir: -1, fmt: 3 },
  ];

  const state = {
    activeShow: window.BLIND_DATA.shows[0].id,
    rate: 1.0,
    revealed: false,
    ratings: JSON.parse(localStorage.getItem(STORE_KEY) || "{}"),
    sealed: null,
  };

  function getSealed() {
    if (!state.sealed) {
      const bin = atob(window.BLIND_DATA.sealed_b64);
      const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
      state.sealed = JSON.parse(new TextDecoder().decode(bytes));
    }
    return state.sealed;
  }

  function save() {
    localStorage.setItem(STORE_KEY, JSON.stringify(state.ratings));
  }

  function clipDone(key) {
    const r = state.ratings[key] || {};
    return DIMS.every((d) => typeof r[d.id] === "number");
  }

  function allKeys() {
    return window.BLIND_DATA.shows.flatMap((s) => s.candidates.map((c) => c.key));
  }

  function toast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    clearTimeout(toast._t);
    toast._t = setTimeout(() => { el.textContent = ""; }, 3500);
  }

  function esc(s) {
    return String(s ?? "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  }

  function pearson(xs, ys) {
    const n = xs.length;
    if (n < 3) return null;
    const mx = xs.reduce((a, b) => a + b, 0) / n;
    const my = ys.reduce((a, b) => a + b, 0) / n;
    let num = 0, dx = 0, dy = 0;
    for (let i = 0; i < n; i++) {
      const a = xs[i] - mx, b = ys[i] - my;
      num += a * b; dx += a * a; dy += b * b;
    }
    return dx > 1e-12 && dy > 1e-12 ? num / Math.sqrt(dx * dy) : null;
  }

  function avgRanks(arr) {
    const idx = arr.map((v, i) => [v, i]).sort((a, b) => a[0] - b[0]);
    const out = new Array(arr.length);
    for (let i = 0; i < idx.length; ) {
      let j = i;
      while (j + 1 < idx.length && idx[j + 1][0] === idx[i][0]) j++;
      const r = (i + j) / 2 + 1;
      for (let k = i; k <= j; k++) out[idx[k][1]] = r;
      i = j + 1;
    }
    return out;
  }

  function spearman(xs, ys) {
    return xs.length < 3 ? null : pearson(avgRanks(xs), avgRanks(ys));
  }

  function renderProgress() {
    const keys = allKeys();
    const done = keys.filter(clipDone).length;
    document.getElementById("progress-pill").innerHTML = `Scored: <strong>${done} / ${keys.length}</strong>`;
    const btn = document.getElementById("btn-reveal");
    btn.classList.toggle("ready", done === keys.length && !state.revealed);
    btn.textContent = state.revealed ? "Refresh Correlations" : (done === keys.length ? "Reveal & Correlate (Ready!)" : `Reveal & Correlate (${done}/${keys.length})`);
  }

  function renderTabs() {
    const el = document.getElementById("show-tabs");
    el.innerHTML = window.BLIND_DATA.shows.map((s) => {
      const done = s.candidates.filter((c) => clipDone(c.key)).length;
      const act = s.id === state.activeShow ? "active" : "";
      return `<button class="tab ${act}" data-show="${s.id}" type="button">
        <strong>${esc(s.title)}</strong> <span class="badge ${done === 4 ? "good" : ""}">${done}/4</span>
        <small>${esc(s.category)}</small>
      </button>`;
    }).join("");
    el.querySelectorAll(".tab").forEach((b) => b.addEventListener("click", () => {
      state.activeShow = b.dataset.show;
      renderTabs();
      renderShow();
    }));
  }

  function bindAudioGuards(root) {
    root.querySelectorAll("audio").forEach((a) => {
      a.playbackRate = state.rate;
      a.addEventListener("play", () => {
        document.querySelectorAll("audio").forEach((o) => { if (o !== a && !o.paused) o.pause(); });
      });
    });
  }

  function renderShow() {
    const show = window.BLIND_DATA.shows.find((s) => s.id === state.activeShow);
    const rev = state.revealed ? getSealed().reveal : null;
    const stage = document.getElementById("show-stage");
    const turnsHtml = show.turns.map((t) => `<div class="turn">
      <div class="spk">#${t.idx} ${esc(t.speaker)}</div>
      <div class="en">${esc(t.en)}</div>
      <div class="zh">${esc(t.zh)}</div>
    </div>`).join("");

    const cardsHtml = show.candidates.map((c) => {
      const r = state.ratings[c.key] || {};
      const done = clipDone(c.key);
      const info = rev ? rev[c.key] : null;
      const badge = info
        ? `<span class="badge good">${esc(info.engine_label)}</span>`
        : `<span class="badge ${done ? "good" : ""}">${done ? "Scored" : "Blind"}</span>`;
      const mini = info
        ? `<div class="reveal-mini">
            <span>PQ ${info.ab_pq.toFixed(2)}</span>
            <span>SIG_COL ${info.sig_col.toFixed(2)}</span>
            <span>NISQA ${info.nisqa_mos.toFixed(2)} / TTS ${info.nisqa_tts.toFixed(2)}</span>
            <span>CAM ${info.cam_sim.toFixed(3)}</span>
            <span>CER ${(info.cer * 100).toFixed(1)}%</span>
          </div>` : "";
      const rows = DIMS.map((d) => `<div class="qrow">
        <span class="qlabel">${esc(d.label)}</span>
        <div class="stars">${[1, 2, 3, 4, 5].map((v) =>
          `<button class="sbtn ${r[d.id] === v ? "on" : ""}" data-key="${c.key}" data-dim="${d.id}" data-val="${v}" type="button">${v}</button>`
        ).join("")}</div>
      </div>`).join("");
      return `<div class="acard ${done ? "scored" : ""}">
        <div class="ahead"><span class="atitle">${esc(c.label)}</span>${badge}</div>
        <audio controls preload="none" src="${c.audio}"></audio>
        ${rows}
        <input class="note-in" data-key="${c.key}" type="text" placeholder="Optional note (e.g. 电音位置/语调/咬字)..." value="${esc(r.note || "")}" />
        ${mini}
      </div>`;
    }).join("");

    stage.innerHTML = `<div class="ref-strip">
      <div class="ahead">
        <div><strong>Original English Reference:</strong> ${esc(show.en_title)}</div>
        <span class="badge">Chinese: ${esc(show.zh_title)}</span>
      </div>
      <audio controls preload="none" src="${show.en_audio}" style="margin-top:8px;"></audio>
      <details><summary>Show 1-to-1 EN / ZH Transcript (${show.turns.length} turns)</summary><div class="turns">${turnsHtml}</div></details>
    </div>
    <div class="cards">${cardsHtml}</div>`;

    bindAudioGuards(stage);
    stage.querySelectorAll(".sbtn").forEach((b) => b.addEventListener("click", () => {
      const k = b.dataset.key, d = b.dataset.dim, v = Number(b.dataset.val);
      state.ratings[k] = { ...(state.ratings[k] || {}), [d]: v };
      save();
      b.parentElement.querySelectorAll(".sbtn").forEach((x) => x.classList.toggle("on", x === b));
      const card = b.closest(".acard");
      const ok = clipDone(k);
      card.classList.toggle("scored", ok);
      if (!state.revealed) {
        const bg = card.querySelector(".ahead .badge");
        if (bg) { bg.textContent = ok ? "Scored" : "Blind"; bg.classList.toggle("good", ok); }
      }
      renderProgress();
      renderTabs();
      if (state.revealed) renderReveal();
    }));
    stage.querySelectorAll(".note-in").forEach((inp) => inp.addEventListener("input", () => {
      const k = inp.dataset.key;
      state.ratings[k] = { ...(state.ratings[k] || {}), note: inp.value };
      save();
    }));
  }

  function fmtCorr(v) {
    if (v === null || Number.isNaN(v)) return `<td class="sub">n/a</td>`;
    const cls = v >= 0.7 ? "c-hi" : v >= 0.45 ? "c-md" : "c-lo";
    return `<td class="${cls}">${v >= 0 ? "+" : ""}${v.toFixed(3)}</td>`;
  }

  function computeCorrRows() {
    const rev = getSealed().reveal;
    const keys = allKeys();
    return METRICS.map((m) => {
      const res = { key: m.key, name: m.name, dir: m.dir };
      for (const d of DIMS) {
        const xs = [], ys = [];
        for (const k of keys) {
          const h = state.ratings[k]?.[d.id];
          const mv = rev[k]?.[m.key];
          if (typeof h === "number" && typeof mv === "number") {
            xs.push(m.dir * mv);
            ys.push(h);
          }
        }
        res[`s_${d.id}`] = spearman(xs, ys);
        res[`p_${d.id}`] = pearson(xs, ys);
        res.n = xs.length;
      }
      return res;
    }).sort((a, b) => Math.abs(b.s_dianyin ?? -2) - Math.abs(a.s_dianyin ?? -2));
  }

  function renderReveal() {
    const sealed = getSealed();
    const rev = sealed.reveal;
    const byEng = {};
    for (const k of allKeys()) {
      const info = rev[k];
      const e = info.engine;
      if (!byEng[e]) byEng[e] = { label: info.engine_label, items: [] };
      byEng[e].items.push({ key: k, info, r: state.ratings[k] || {} });
    }
    const mean = (arr) => arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : null;
    const f = (v, d = 2) => (v === null || v === undefined ? "-" : v.toFixed(d));

    const engRows = Object.values(byEng).map((g) => {
      const m = (dim) => mean(g.items.map((x) => x.r[dim]).filter((v) => typeof v === "number"));
      const mo = (k) => mean(g.items.map((x) => x.info[k]).filter((v) => typeof v === "number"));
      return `<tr>
        <td><strong>${esc(g.label)}</strong></td>
        <td><strong>${f(m("dianyin"), 2)}</strong></td><td>${f(m("natural"), 2)}</td>
        <td>${f(m("identity"), 2)}</td><td><strong>${f(m("overall"), 2)}</strong></td>
        <td>${f(mo("ab_pq"), 2)}</td><td>${f(mo("sig_col"), 2)}</td><td>${f(mo("sig_ovrl"), 2)}</td>
        <td>${f(mo("nisqa_mos"), 2)}</td><td>${f(mo("nisqa_tts"), 2)}</td><td>${f(mo("dns_ovr"), 2)}</td>
        <td>${f(mo("cam_sim"), 3)}</td><td>${f(mo("cer") * 100, 1)}%</td>
      </tr>`;
    }).join("");
    document.getElementById("engine-summary").innerHTML = `<div class="tscroll"><table>
      <thead><tr><th>Engine</th><th>Human No 电音</th><th>Natural</th><th>Identity</th><th>Overall</th>
      <th>AB PQ</th><th>SIG COL</th><th>SIG OVR</th><th>NISQA MOS</th><th>NISQA TTS</th><th>DNS OVR</th><th>CAM++</th><th>CER</th></tr></thead>
      <tbody>${engRows}</tbody></table></div>`;

    const cRows = computeCorrRows();
    document.getElementById("corr-table").innerHTML = `<div class="tscroll"><table>
      <thead><tr><th>Scorer (sign-aligned: +1 = agrees with human)</th><th>N</th>
      <th>SRCC No 电音</th><th>LCC No 电音</th><th>SRCC Natural</th><th>SRCC Identity</th><th>SRCC Overall</th><th>LCC Overall</th></tr></thead>
      <tbody>${cRows.map((c) => `<tr><td><strong>${esc(c.name)}</strong></td><td>${c.n}</td>
        ${fmtCorr(c.s_dianyin)}${fmtCorr(c.p_dianyin)}${fmtCorr(c.s_natural)}${fmtCorr(c.s_identity)}${fmtCorr(c.s_overall)}${fmtCorr(c.p_overall)}
      </tr>`).join("")}</tbody></table></div>`;

    const clipRows = window.BLIND_DATA.shows.flatMap((s) => s.candidates.map((c) => {
      const info = rev[c.key], r = state.ratings[c.key] || {};
      return `<tr><td>${esc(s.id.toUpperCase())} ${esc(c.label.slice(-1))}</td><td><strong>${esc(info.engine_label)}</strong></td>
        <td>${r.dianyin ?? "-"}</td><td>${r.natural ?? "-"}</td><td>${r.identity ?? "-"}</td><td>${r.overall ?? "-"}</td>
        <td>${f(info.ab_pq, 2)}</td><td>${f(info.sig_col, 2)}</td><td>${f(info.nisqa_mos, 2)}</td><td>${f(info.nisqa_tts, 2)}</td>
        <td>${f(info.squim_pesq, 2)}</td><td>${f(info.cam_sim, 3)}</td><td>${f(info.cer * 100, 1)}%</td><td>${esc(r.note || "")}</td></tr>`;
    })).join("");
    document.getElementById("clip-table").innerHTML = `<div class="tscroll"><table>
      <thead><tr><th>Blind</th><th>Engine</th><th>No 电音</th><th>Nat</th><th>ID</th><th>Ovr</th>
      <th>AB PQ</th><th>SIG COL</th><th>NISQA</th><th>N-TTS</th><th>PESQ</th><th>CAM++</th><th>CER</th><th>Your Note</th></tr></thead>
      <tbody>${clipRows}</tbody></table></div>`;

    const dlRows = (sealed.deep_lab_summary || []).map((d) => `<tr>
      <td><strong>${esc(d.label)}</strong></td><td>${d.n}</td>
      <td>${f(d.ab_pq, 2)}</td><td>${f(d.ab_ce, 2)}</td><td>${f(d.sig_col, 2)}</td><td>${f(d.sig_disc, 2)}</td><td>${f(d.sig_ovrl, 2)}</td>
      <td>${f(d.nisqa_mos, 2)}</td><td>${f(d.nisqa_col, 2)}</td><td>${f(d.nisqa_tts, 2)}</td><td>${f(d.dns_ovr, 2)}</td><td>${f(d.squim_pesq, 2)}</td>
    </tr>`).join("");
    document.getElementById("deeplab-table").innerHTML = `<div class="tscroll"><table>
      <thead><tr><th>Engine (Deep Baritone Lab)</th><th>Clips</th><th>AB PQ</th><th>AB CE</th><th>SIG COL</th><th>SIG DISC</th><th>SIG OVR</th>
      <th>NISQA MOS</th><th>NISQA COL</th><th>NISQA TTS</th><th>DNS OVR</th><th>PESQ</th></tr></thead>
      <tbody>${dlRows}</tbody></table></div>`;
  }

  function buildExport() {
    const rev = getSealed().reveal;
    return {
      exported_at: new Date().toISOString(),
      scored_clips: allKeys().filter(clipDone).length,
      ratings: allKeys().map((k) => ({ key: k, engine: rev[k].engine, ...(state.ratings[k] || {}) })),
      correlations: computeCorrRows(),
    };
  }

  document.querySelectorAll(".rate-bar .pill").forEach((b) => b.addEventListener("click", () => {
    state.rate = Number(b.dataset.rate);
    document.querySelectorAll(".rate-bar .pill").forEach((x) => x.classList.toggle("active", x === b));
    document.querySelectorAll("audio").forEach((a) => { a.playbackRate = state.rate; });
  }));
  document.getElementById("btn-reveal").addEventListener("click", () => {
    const done = allKeys().filter(clipDone).length;
    if (!state.revealed && done < 12 && !confirm(`You have scored ${done}/12 clips. Reveal engines and compute correlations early?`)) return;
    state.revealed = true;
    document.getElementById("reveal-panel").classList.remove("hidden");
    renderProgress(); renderShow(); renderReveal();
    document.getElementById("reveal-panel").scrollIntoView({ behavior: "smooth" });
  });
  document.getElementById("btn-hide").addEventListener("click", () => {
    state.revealed = false;
    document.getElementById("reveal-panel").classList.add("hidden");
    renderProgress(); renderShow();
  });
  document.getElementById("btn-export").addEventListener("click", async () => {
    const txt = JSON.stringify(buildExport(), null, 2);
    try { await navigator.clipboard.writeText(txt); toast("Copied blind scores + correlations JSON to clipboard!"); } catch (_) {}
    const blob = new Blob([txt], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = "v14_blind_eval_scores.json"; a.click();
  });
  document.getElementById("btn-reset").addEventListener("click", () => {
    if (!confirm("Clear all your local blind ratings?")) return;
    state.ratings = {}; state.revealed = false; save();
    document.getElementById("reveal-panel").classList.add("hidden");
    renderProgress(); renderTabs(); renderShow();
    toast("Ratings cleared.");
  });

  renderProgress(); renderTabs(); renderShow();
})();
