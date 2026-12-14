(() => {
  const DATA = window.TONIGHT_DATA;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  const fmt = (v, d = 2) => (v == null ? "-" : Number(v).toFixed(d));
  const fmtTime = (sec) => {
    const s = Math.max(0, Math.floor(sec || 0));
    const m = Math.floor(s / 60), r = s % 60;
    return `${m}:${String(r).padStart(2, "0")}`;
  };

  let ui = { genre: "ALL", rate: 1.0 };
  const GENRES = [
    { id: "ALL", label: `All (${DATA.episodes.length})` },
    { id: "finance_biz", label: "商业" },
    { id: "tech_ai", label: "科技" },
    { id: "sports_lifestyle", label: "体育" },
    { id: "comedy_ent", label: "搞笑" },
  ];

  function renderKpi() {
    const eps = DATA.episodes;
    const totMin = eps.reduce((a, e) => a + (e.dur_zh_min || 0), 0);
    const pesqs = eps.map((e) => e.mean_pesq).filter((x) => x != null);
    const avgPesq = pesqs.length ? pesqs.reduce((a, b) => a + b, 0) / pesqs.length : null;
    const totLaughs = eps.reduce((a, e) => a + ((e.bgm_mix || {}).preserved_laugh_or_sting_gaps || 0), 0);
    $("kpi-bar").innerHTML = `
      <div class="kpi">Episodes: <strong>${eps.length} / 8</strong></div>
      <div class="kpi">Total ZH Audio: <strong>${(totMin / 60).toFixed(2)} hr</strong> (${totMin.toFixed(0)}m)</div>
      <div class="kpi">Mean PESQ: <strong>${fmt(avgPesq, 2)}</strong></div>
      <div class="kpi">Preserved Laugh/Sting Gaps: <strong>${totLaughs}</strong></div>`;
  }

  function renderTabs() {
    $("genre-tabs").innerHTML = GENRES.map((g) => `<button class="tab ${ui.genre === g.id ? "active" : ""}" data-g="${g.id}" type="button">${esc(g.label)}</button>`).join("");
    $("genre-tabs").querySelectorAll(".tab").forEach((b) => b.addEventListener("click", () => {
      ui.genre = b.dataset.g; renderTabs(); renderGrid();
    }));
  }

  function bindPlayers() {
    document.querySelectorAll("audio").forEach((el) => {
      el.playbackRate = ui.rate;
      el.addEventListener("play", () => {
        document.querySelectorAll("audio").forEach((o) => { if (o !== el && !o.paused) o.pause(); });
      });
    });
  }

  function renderGrid() {
    const list = ui.genre === "ALL" ? DATA.episodes : DATA.episodes.filter((e) => e.genre_id === ui.genre);
    $("grid").innerHTML = list.map((ep) => {
      const bm = ep.bgm_mix || {};
      const fwOk = ep.max_cos_donor == null || ep.max_cos_donor <= 0.78;
      const durS = Math.round((ep.dur_zh_min || 0) * 60);
      const jumps = [0, 300, 900, 1800, Math.max(0, durS - 120)].filter((t, i, a) => t < durS && a.indexOf(t) === i);
      const donors = Object.entries(ep.speakers || {}).map(([s, v]) => `<code>${esc(s)}</code> (${esc(v.gender_est)}, ${fmt(v.f0_median_hz, 0)}Hz &rarr; <code>${esc((ep.assignments?.[s] || {}).donor_id || "")}</code>)`).join("<br/>");
      return `
        <article class="card" id="ep-${esc(ep.code)}">
          <div class="card-head">
            <div>
              <div class="title">${esc(ep.code)} &middot; ${esc(ep.series)}</div>
              <div class="sub">${esc(ep.ep_title)}<br/>Genre: <code>${esc(ep.genre_zh)}</code> &middot; Cast: <code>${esc(ep.tier_id)}</code> (&alpha;=${fmt(ep.alpha, 2)}) &middot; ${fmt(ep.dur_zh_min, 1)}m ZH / ${fmt(ep.dur_en_min, 1)}m EN</div>
            </div>
            <span class="badge ${fwOk ? "good" : "warn"}">${fwOk ? "FW &le;0.78 OK" : "Check FW"}</span>
          </div>
          <div class="player-box">
            <div class="player-label">
              <span><strong>Chinese Full Episode</strong> (${fmt(ep.web_mp3_mb, 1)} MB, 48k MP3)</span>
              ${ep.en_rss_url ? `<a class="en-link" href="${esc(ep.en_rss_url)}" target="_blank" rel="noopener">Original EN Audio &#8599;</a>` : ""}
            </div>
            <audio id="aud-${esc(ep.code)}" controls preload="none" src="${esc(ep.zh_audio_rel)}"></audio>
            <div class="jumps">${jumps.map((t) => `<button class="jbtn" data-code="${esc(ep.code)}" data-t="${t}" type="button">&#9654; ${fmtTime(t)}</button>`).join("")}</div>
          </div>
          <div class="metrics">
            <span class="badge ${(ep.mean_pesq ?? 0) >= 3.7 ? "good" : ""}">PESQ ${fmt(ep.mean_pesq, 2)}</span>
            <span class="badge ${(ep.mean_sisdr ?? 0) >= 24 ? "good" : "warn"}">SI-SDR ${fmt(ep.mean_sisdr, 1)} dB</span>
            <span class="badge purple">cos(EN) ${fmt(ep.mean_cos_en, 3)}</span>
            <span class="badge ${fwOk ? "good" : "warn"}">maxDon ${fmt(ep.max_cos_donor, 3)}</span>
            <span class="badge good">BGM+Laugh (${bm.preserved_laugh_or_sting_gaps ?? 0} gaps)</span>
            <span class="badge">RTF ${fmt(ep.tts_rtf, 2)}&times;</span>
          </div>
          <details><summary>Voice Cast &amp; Donors (${Object.keys(ep.speakers || {}).length} speakers)</summary><div style="margin-top:6px;line-height:1.5">${donors}</div></details>
          <details data-turns-url="${esc(ep.turns_json_rel)}" data-code="${esc(ep.code)}"><summary>Bilingual Transcript (${ep.turn_count || 0} turns — click to load)</summary><div class="tbox">Loading...</div></details>
        </article>`;
    }).join("");
    bindPlayers();
    $("grid").querySelectorAll(".jbtn").forEach((b) => b.addEventListener("click", () => {
      const a = $(`aud-${b.dataset.code}`);
      if (!a) return;
      a.currentTime = Number(b.dataset.t);
      a.play().catch(() => {});
    }));
    $("grid").querySelectorAll("details[data-turns-url]").forEach((det) => det.addEventListener("toggle", async () => {
      if (!det.open || det.dataset.loaded) return;
      det.dataset.loaded = "1";
      const box = det.querySelector(".tbox");
      try {
        const res = await fetch(det.dataset.turnsUrl);
        const turns = await res.json();
        box.innerHTML = turns.map((t) => `<div class="trow"><strong>${esc(t.speaker)}</strong><span class="ts" data-code="${esc(det.dataset.code)}" data-t="${Math.floor(t.start || 0)}">${fmtTime(t.start)}</span><div>${esc(t.zh)}</div><div class="en">${esc(t.en)}</div></div>`).join("");
        box.querySelectorAll(".ts").forEach((sp) => sp.addEventListener("click", () => {
          const a = $(`aud-${sp.dataset.code}`);
          if (a) { a.currentTime = Number(sp.dataset.t); a.play().catch(() => {}); }
        }));
      } catch (e) { box.textContent = "Failed to load transcript: " + e; }
    }));
  }

  document.querySelectorAll("[data-rate]").forEach((b) => b.addEventListener("click", () => {
    ui.rate = parseFloat(b.dataset.rate);
    document.querySelectorAll("[data-rate]").forEach((x) => x.classList.toggle("active", x === b));
    document.querySelectorAll("audio").forEach((a) => { a.playbackRate = ui.rate; });
  }));

  renderKpi(); renderTabs(); renderGrid();
})();
