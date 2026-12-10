(() => {
  const STORE_KEY = "v14_final_gate_ratings_v1";
  const DIMS = [
    { id: "dianyin", label: "No 电音" },
    { id: "natural", label: "Natural" },
    { id: "identity", label: "Identity" },
    { id: "overall", label: "Overall" },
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

  function f(v, d = 2) {
    return typeof v === "number" && Number.isFinite(v) ? v.toFixed(d) : "-";
  }

  function mean(arr) {
    return arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : null;
  }

  function renderProgress() {
    const keys = allKeys();
    const done = keys.filter(clipDone).length;
    document.getElementById("progress-pill").innerHTML = `Scored: <strong>${done} / ${keys.length}</strong>`;
    const btn = document.getElementById("btn-reveal");
    btn.classList.toggle("ready", done === keys.length && !state.revealed);
    btn.textContent = state.revealed ? "Refresh Reveal" : (done === keys.length ? "Reveal & Compare (Ready!)" : `Reveal & Compare (${done}/${keys.length})`);
  }

  function renderTabs() {
    const el = document.getElementById("show-tabs");
    el.innerHTML = window.BLIND_DATA.shows.map((s) => {
      const tot = s.candidates.length;
      const done = s.candidates.filter((c) => clipDone(c.key)).length;
      const act = s.id === state.activeShow ? "active" : "";
      return `<button class="tab ${act}" data-show="${s.id}" type="button">
        <strong>${esc(s.title)}</strong> <span class="badge ${done === tot ? "good" : ""}">${done}/${tot}</span>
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
            <span>PESQ ${f(info.squim_pesq, 2)}</span>
            <span>SI-SDR ${f(info.squim_sisdr, 1)}</span>
            <span>CPP_r ${f(info.cpp_ratio, 2)}</span>
            <span>CAM ${f(info.cam_sim, 3)}</span>
            <span>Intra ${f(info.same_spk_turn_sim, 3)}</span>
            <span>TurnDB ${f(info.same_spk_turn_db_range, 2)}</span>
            <span>CER ${typeof info.cer === "number" ? (info.cer * 100).toFixed(1) + "%" : "-"}</span>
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
        <input class="note-in" data-key="${c.key}" type="text" placeholder="Optional note (e.g. 电音/音色/音量/咬字)..." value="${esc(r.note || "")}" />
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
      renderProgress(); renderTabs();
      if (state.revealed) renderReveal();
    }));
    stage.querySelectorAll(".note-in").forEach((inp) => inp.addEventListener("input", () => {
      const k = inp.dataset.key;
      state.ratings[k] = { ...(state.ratings[k] || {}), note: inp.value };
      save();
    }));
  }
  function renderReveal() {
    const rev = getSealed().reveal;
    const byEng = {};
    for (const k of allKeys()) {
      const info = rev[k];
      const e = info.engine;
      if (!byEng[e]) byEng[e] = { label: info.engine_label, items: [] };
      byEng[e].items.push({ key: k, info, r: state.ratings[k] || {} });
    }
    const engNames = Object.keys(byEng);
    const wins = Object.fromEntries(engNames.map((e) => [e, 0]));
    let ties = 0, paired = 0;
    for (const s of window.BLIND_DATA.shows) {
      if (s.candidates.length === 2) {
        const [c0, c1] = s.candidates;
        const o0 = state.ratings[c0.key]?.overall, o1 = state.ratings[c1.key]?.overall;
        if (typeof o0 === "number" && typeof o1 === "number") {
          paired++;
          const e0 = rev[c0.key].engine, e1 = rev[c1.key].engine;
          if (o0 > o1) wins[e0]++;
          else if (o1 > o0) wins[e1]++;
          else ties++;
        }
      }
    }
    const h2h = document.getElementById("h2h-banner");
    h2h.innerHTML = paired > 0
      ? `<div class="kpi">Head-to-Head Overall (${paired}/${window.BLIND_DATA.shows.length} shows scored): `
        + engNames.map((e) => `<strong>${esc(byEng[e].label)}: ${wins[e]} wins</strong>`).join(" &middot; ")
        + ` &middot; Ties: ${ties}</div>`
      : `<div class="kpi">Score both candidates on any show to see live Head-to-Head wins.</div>`;

    const engRows = Object.values(byEng).map((g) => {
      const m = (dim) => mean(g.items.map((x) => x.r[dim]).filter((v) => typeof v === "number"));
      const mo = (k) => mean(g.items.map((x) => x.info[k]).filter((v) => typeof v === "number"));
      const cerM = mo("cer");
      return `<tr>
        <td><strong>${esc(g.label)}</strong></td>
        <td><strong>${f(m("dianyin"), 2)}</strong></td><td>${f(m("natural"), 2)}</td>
        <td>${f(m("identity"), 2)}</td><td><strong>${f(m("overall"), 2)}</strong></td>
        <td>${f(mo("squim_pesq"), 2)}</td><td>${f(mo("squim_sisdr"), 1)}</td>
        <td>${f(mo("cpp_ratio"), 2)}</td><td>${f(mo("cam_sim"), 3)}</td>
        <td>${f(mo("same_spk_turn_sim"), 3)}</td><td>${f(mo("same_spk_turn_db_range"), 2)}</td>
        <td>${cerM === null ? "-" : (cerM * 100).toFixed(1) + "%"}</td>
      </tr>`;
    }).join("");
    document.getElementById("engine-summary").innerHTML = `<div class="tscroll"><table>
      <thead><tr><th>Engine</th><th>No 电音</th><th>Natural</th><th>Identity</th><th>Overall</th>
      <th>PESQ</th><th>SI-SDR</th><th>CPP_r</th><th>CAM++</th><th>IntraSim</th><th>TurnDB</th><th>CER</th></tr></thead>
      <tbody>${engRows}</tbody></table></div>`;

    const clipRows = window.BLIND_DATA.shows.flatMap((s) => s.candidates.map((c) => {
      const info = rev[c.key], r = state.ratings[c.key] || {};
      return `<tr><td>${esc(s.id.toUpperCase())} ${esc(c.label.slice(-1))}</td><td><strong>${esc(info.engine_label)}</strong></td>
        <td>${r.dianyin ?? "-"}</td><td>${r.natural ?? "-"}</td><td>${r.identity ?? "-"}</td><td>${r.overall ?? "-"}</td>
        <td>${f(info.squim_pesq, 2)}</td><td>${f(info.squim_sisdr, 1)}</td><td>${f(info.cpp_ratio, 2)}</td>
        <td>${f(info.cam_sim, 3)}</td><td>${f(info.same_spk_turn_sim, 3)}</td><td>${f(info.same_spk_turn_db_range, 2)}</td>
        <td>${typeof info.cer === "number" ? (info.cer * 100).toFixed(1) + "%" : "-"}</td><td>${esc(r.note || "")}</td></tr>`;
    })).join("");
    document.getElementById("clip-table").innerHTML = `<div class="tscroll"><table>
      <thead><tr><th>Blind</th><th>Engine</th><th>No 电音</th><th>Nat</th><th>ID</th><th>Ovr</th>
      <th>PESQ</th><th>SI-SDR</th><th>CPP_r</th><th>CAM++</th><th>Intra</th><th>TurnDB</th><th>CER</th><th>Your Note</th></tr></thead>
      <tbody>${clipRows}</tbody></table></div>`;
  }

  function buildExport() {
    const rev = getSealed().reveal;
    return {
      exported_at: new Date().toISOString(),
      scored_clips: allKeys().filter(clipDone).length,
      ratings: allKeys().map((k) => ({ key: k, engine: rev[k].engine, ...(state.ratings[k] || {}) })),
    };
  }

  document.querySelectorAll(".rate-bar .pill").forEach((b) => b.addEventListener("click", () => {
    state.rate = Number(b.dataset.rate);
    document.querySelectorAll(".rate-bar .pill").forEach((x) => x.classList.toggle("active", x === b));
    document.querySelectorAll("audio").forEach((a) => { a.playbackRate = state.rate; });
  }));
  document.getElementById("btn-reveal").addEventListener("click", () => {
    const keys = allKeys(), done = keys.filter(clipDone).length;
    if (!state.revealed && done < keys.length && !confirm(`You have scored ${done}/${keys.length} clips. Reveal engines early?`)) return;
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
    try { await navigator.clipboard.writeText(txt); toast("Copied blind gate JSON to clipboard!"); } catch (_) {}
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([txt], { type: "application/json" }));
    a.download = "v14_final_gate_scores.json"; a.click();
  });
  document.getElementById("btn-reset").addEventListener("click", () => {
    if (!confirm("Clear all your local v1.4 blind gate ratings?")) return;
    state.ratings = {}; state.revealed = false; save();
    document.getElementById("reveal-panel").classList.add("hidden");
    renderProgress(); renderTabs(); renderShow();
    toast("Ratings cleared.");
  });

  renderProgress(); renderTabs(); renderShow();
})();
