(() => {
  const DATA = window.ALL28_DATA;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  const fmtTime = (sec) => { const s = Math.max(0, Math.floor(sec || 0)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };
  let ui = { genre: "ALL", rate: 1.0 };

  const countG = (id) => DATA.episodes.filter((e) => e.genre_id === id).length;
  const GENRES = [
    { id: "ALL", label: `All (${DATA.episodes.length})` },
    { id: "finance_biz", label: `商业 (${countG("finance_biz")})` },
    { id: "tech_ai", label: `科技 (${countG("tech_ai")})` },
    { id: "sports_lifestyle", label: `体育 (${countG("sports_lifestyle")})` },
    { id: "comedy_ent", label: `搞笑 (${countG("comedy_ent")})` },
  ];

  function renderKpi() {
    const eps = DATA.episodes;
    const totHr = (eps.reduce((a, e) => a + (e.dur_zh_min || 0), 0) / 60).toFixed(1);
    const avgP = (eps.reduce((a, e) => a + (e.mean_pesq || 0), 0) / Math.max(eps.length, 1)).toFixed(2);
    $("kpi-bar").innerHTML = `
      <div class="kpi">Ready: <strong>${eps.length} / 28</strong></div>
      <div class="kpi">Total ZH: <strong>${totHr} hr</strong></div>
      <div class="kpi">Mean PESQ: <strong>${avgP}</strong></div>
      <div class="kpi">Rendering: <strong>${(DATA.pending || []).length}</strong></div>`;
  }

  function renderTabs() {
    $("genre-tabs").innerHTML = GENRES.map((g) => `<button class="tab ${ui.genre === g.id ? "active" : ""}" data-g="${g.id}" type="button">${esc(g.label)}</button>`).join("");
    $("genre-tabs").querySelectorAll(".tab").forEach((b) => b.addEventListener("click", () => { ui.genre = b.dataset.g; renderTabs(); renderGrid(); }));
  }

  function renderGrid() {
    const list = ui.genre === "ALL" ? DATA.episodes : DATA.episodes.filter((e) => e.genre_id === ui.genre);
    $("grid").innerHTML = list.map((ep) => {
      const durS = Math.round((ep.dur_zh_min || 0) * 60);
      const jumps = [0, 300, 900, 1800].filter((t) => t < durS);
      return `
        <article class="card" id="ep-${esc(ep.code)}">
          <div class="card-head">
            <div>
              <div class="title">${esc(ep.code)} &middot; ${esc(ep.zh_title)}</div>
              <div class="sub">${esc(ep.series)} &middot; <code>${esc(ep.genre_zh)}</code> &middot; ${ep.dur_zh_min}m ZH / ${ep.dur_en_min}m EN</div>
            </div>
            <span class="badge ${ep.in_ms_batch1 ? "good" : "purple"}">${ep.in_ms_batch1 ? "MS Batch-1" : "New Ready"}</span>
          </div>
          <div class="player-box">
            <div class="player-label">
              <span><strong>Chinese Full Episode</strong> (${ep.web_mp3_mb} MB, ${esc(ep.bitrate)} MP3)</span>
              ${ep.en_rss_url ? `<a class="en-link" href="${esc(ep.en_rss_url)}" target="_blank" rel="noopener">Original EN &#8599;</a>` : ""}
            </div>
            <audio id="aud-${esc(ep.code)}" controls preload="none" src="${esc(ep.zh_audio_rel)}"></audio>
            <div class="jumps">${jumps.map((t) => `<button class="jbtn" data-code="${esc(ep.code)}" data-t="${t}" type="button">&#9654; ${fmtTime(t)}</button>`).join("")}</div>
          </div>
          <div class="metrics">
            <span class="badge good">PESQ ${ep.mean_pesq}</span>
            <span class="badge good">maxDon ${ep.max_cos_donor}</span>
            <span class="badge">${ep.turn_count} turns</span>
          </div>
          <details data-turns-url="${esc(ep.turns_json_rel)}" data-code="${esc(ep.code)}"><summary>Bilingual Transcript (${ep.turn_count} turns)</summary><div class="tbox">Loading...</div></details>
        </article>`;
    }).join("");

    document.querySelectorAll("audio").forEach((el) => {
      el.playbackRate = ui.rate;
      el.addEventListener("play", () => document.querySelectorAll("audio").forEach((o) => { if (o !== el && !o.paused) o.pause(); }));
    });
    $("grid").querySelectorAll(".jbtn").forEach((b) => b.addEventListener("click", () => {
      const a = $(`aud-${b.dataset.code}`); if (a) { a.currentTime = Number(b.dataset.t); a.play().catch(() => {}); }
    }));
    $("grid").querySelectorAll("details[data-turns-url]").forEach((det) => det.addEventListener("toggle", async () => {
      if (!det.open || det.dataset.loaded) return;
      det.dataset.loaded = "1";
      const box = det.querySelector(".tbox");
      try {
        const turns = await (await fetch(det.dataset.turnsUrl)).json();
        box.innerHTML = turns.map((t) => `<div class="trow"><strong>${esc(t.speaker)}</strong><span class="ts" data-code="${esc(det.dataset.code)}" data-t="${Math.floor(t.start || 0)}">${fmtTime(t.start)}</span><div>${esc(t.zh)}</div><div class="en">${esc(t.en)}</div></div>`).join("");
        box.querySelectorAll(".ts").forEach((sp) => sp.addEventListener("click", () => { const a = $(`aud-${sp.dataset.code}`); if (a) { a.currentTime = Number(sp.dataset.t); a.play().catch(() => {}); } }));
      } catch (e) { box.textContent = "Failed: " + e; }
    }));
  }

  if ((DATA.pending || []).length) {
    $("pending-box").innerHTML = `<strong>Currently rendering (6 remaining):</strong> ` + DATA.pending.map((p) => `<code>${esc(p.code)}</code> ${esc(p.zh_title)}`).join(" &middot; ");
  }
  document.querySelectorAll("[data-rate]").forEach((b) => b.addEventListener("click", () => {
    ui.rate = parseFloat(b.dataset.rate);
    document.querySelectorAll("[data-rate]").forEach((x) => x.classList.toggle("active", x === b));
    document.querySelectorAll("audio").forEach((a) => { a.playbackRate = ui.rate; });
  }));
  renderKpi(); renderTabs(); renderGrid();
})();
