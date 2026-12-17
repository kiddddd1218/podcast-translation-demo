(() => {
  const DATA = window.ALL28_DATA;
  const STORE_KEY = "podcast_optc_28_comments_v1";
  const TAGS = [["OK", "ok"], ["Voice", "voice"], ["Script", "script"], ["Drop", "drop"]];
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  const fmtTime = (sec) => { const s = Math.max(0, Math.floor(sec || 0)); return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`; };
  let ui = { genre: "ALL", rate: 1.0 };
  let notes = {};
  try { notes = JSON.parse(localStorage.getItem(STORE_KEY) || "{}"); } catch (_) { notes = {}; }

  const hasNote = (c) => Boolean(notes[c] && ((notes[c].text || "").trim() || notes[c].tag));
  const saveNotes = () => { try { localStorage.setItem(STORE_KEY, JSON.stringify(notes)); } catch (_) {} updateCommentTabLabel(); };
  const flash = (msg) => { $("export-msg").textContent = msg; setTimeout(() => { if ($("export-msg").textContent === msg) $("export-msg").textContent = ""; }, 2600); };

  function updateCommentTabLabel() {
    const el = document.querySelector('.tab[data-g="COMMENTED"]');
    if (el) el.textContent = `Commented (${DATA.episodes.filter((e) => hasNote(e.code)).length})`;
  }

  function renderKpi() {
    const eps = DATA.episodes;
    const totHr = (eps.reduce((a, e) => a + (e.dur_zh_min || 0), 0) / 60).toFixed(1);
    const avgP = (eps.reduce((a, e) => a + (e.mean_pesq || 0), 0) / Math.max(eps.length, 1)).toFixed(2);
    $("kpi-bar").innerHTML = `<div class="kpi">Episodes: <strong>${eps.length} / 28</strong></div><div class="kpi">Total ZH: <strong>${totHr} hr</strong></div><div class="kpi">Mean PESQ: <strong>${avgP}</strong></div>`;
  }

  function renderTabs() {
    const cnt = (id) => DATA.episodes.filter((e) => e.genre_id === id).length;
    const tabs = [
      ["ALL", `All (${DATA.episodes.length})`], ["finance_biz", `商业 (${cnt("finance_biz")})`],
      ["tech_ai", `科技 (${cnt("tech_ai")})`], ["sports_lifestyle", `体育 (${cnt("sports_lifestyle")})`],
      ["comedy_ent", `搞笑 (${cnt("comedy_ent")})`], ["COMMENTED", `Commented (${DATA.episodes.filter((e) => hasNote(e.code)).length})`],
    ];
    $("genre-tabs").innerHTML = tabs.map(([id, lb]) => `<button class="tab ${ui.genre === id ? "active" : ""}" data-g="${id}" type="button">${esc(lb)}</button>`).join("");
    $("genre-tabs").querySelectorAll(".tab").forEach((b) => b.addEventListener("click", () => { ui.genre = b.dataset.g; renderTabs(); renderGrid(); }));
  }

  function renderGrid() {
    const list = ui.genre === "ALL" ? DATA.episodes : ui.genre === "COMMENTED" ? DATA.episodes.filter((e) => hasNote(e.code)) : DATA.episodes.filter((e) => e.genre_id === ui.genre);
    $("grid").innerHTML = list.length ? list.map((ep) => {
      const n = notes[ep.code] || { tag: "", text: "" };
      const durS = Math.round((ep.dur_zh_min || 0) * 60);
      const jumps = [0, 300, 900, 1800].filter((t) => t < durS);
      return `<article class="card" id="ep-${esc(ep.code)}">
        <div class="card-head">
          <div>
            <div class="title">#${ep.order} &middot; ${esc(ep.code)} &middot; ${esc(ep.zh_title)}</div>
            <div class="sub">${esc(ep.series)} &middot; <code>${esc(ep.genre_zh)}</code> &middot; ${ep.dur_zh_min}m ZH / ${ep.dur_en_min}m EN</div>
          </div>
          <span class="badge good">Option C</span>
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
          <span class="badge good">stab ${ep.intra_stab}</span>
          <span class="badge">maxDon ${ep.max_cos_donor}</span>
          <span class="badge">lock ${esc(ep.merges_locked)}</span>
          <span class="badge">${ep.turn_count} turns</span>
        </div>
        <div class="comment-box">
          <div class="comment-head">
            <div class="status-row">
              ${TAGS.map(([lb, cls]) => `<button class="sbtn ${n.tag === lb ? "active " + cls : ""}" data-tag-code="${esc(ep.code)}" data-tag="${lb}" data-cls="${cls}" type="button">${lb}</button>`).join("")}
              <button class="jbtn" data-stamp="${esc(ep.code)}" type="button">+ Stamp Time</button>
            </div>
            <span class="saved-tag" id="sv-${esc(ep.code)}">${hasNote(ep.code) ? "Saved" : ""}</span>
          </div>
          <textarea class="comment-input" id="txt-${esc(ep.code)}" data-note-code="${esc(ep.code)}" rows="2" placeholder="Add review comment for ${esc(ep.code)} (auto-saved)...">${esc(n.text || "")}</textarea>
        </div>
        <details data-turns-url="${esc(ep.turns_json_rel)}" data-code="${esc(ep.code)}"><summary>Bilingual Transcript (${ep.turn_count} turns)</summary><div class="tbox">Loading...</div></details>
      </article>`;
    }).join("") : `<div class="kpi">No commented episodes yet. Switch to <strong>All</strong> to add notes.</div>`;

    document.querySelectorAll("audio").forEach((el) => {
      el.playbackRate = ui.rate;
      el.addEventListener("play", () => document.querySelectorAll("audio").forEach((o) => { if (o !== el && !o.paused) o.pause(); }));
    });
    $("grid").querySelectorAll(".jbtn[data-t]").forEach((b) => b.addEventListener("click", () => {
      const a = $(`aud-${b.dataset.code}`); if (a) { a.currentTime = Number(b.dataset.t); a.play().catch(() => {}); }
    }));
    $("grid").querySelectorAll("button[data-tag-code]").forEach((b) => b.addEventListener("click", () => {
      const c = b.dataset.tagCode, cur = notes[c] || { tag: "", text: "" };
      cur.tag = cur.tag === b.dataset.tag ? "" : b.dataset.tag; cur.updatedAt = new Date().toISOString();
      notes[c] = cur; saveNotes();
      document.querySelectorAll(`button[data-tag-code="${c}"]`).forEach((x) => { x.className = "sbtn" + (cur.tag === x.dataset.tag ? " active " + x.dataset.cls : ""); });
      const sv = $(`sv-${c}`); if (sv) sv.textContent = hasNote(c) ? "Saved" : "";
    }));
    $("grid").querySelectorAll("button[data-stamp]").forEach((b) => b.addEventListener("click", () => {
      const c = b.dataset.stamp, a = $(`aud-${c}`), ta = $(`txt-${c}`);
      if (!ta) return;
      const stamp = `[${fmtTime(a ? a.currentTime : 0)}] `;
      ta.value = ta.value && !ta.value.endsWith("\n") && !ta.value.endsWith(" ") ? `${ta.value} ${stamp}` : `${ta.value}${stamp}`;
      ta.dispatchEvent(new Event("input")); ta.focus();
    }));
    $("grid").querySelectorAll("textarea[data-note-code]").forEach((ta) => ta.addEventListener("input", () => {
      const c = ta.dataset.noteCode, cur = notes[c] || { tag: "", text: "" };
      cur.text = ta.value; cur.updatedAt = new Date().toISOString(); notes[c] = cur; saveNotes();
      const sv = $(`sv-${c}`); if (sv) sv.textContent = hasNote(c) ? "Saved" : "";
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

  const buildSummaryText = () => DATA.episodes.filter((e) => hasNote(e.code)).map((e) => {
    const n = notes[e.code]; return `${e.code} (${e.zh_title})${n.tag ? ` [${n.tag}]` : ""}: ${(n.text || "").trim()}`;
  }).join("\n");

  $("btn-copy").addEventListener("click", async () => {
    const txt = buildSummaryText();
    if (!txt) return flash("No comments yet.");
    try { await navigator.clipboard.writeText(txt); flash("Copied all comments!"); }
    catch (_) { window.prompt("Copy your comments:", txt); }
  });
  $("btn-json").addEventListener("click", () => {
    const out = {}; DATA.episodes.forEach((e) => { if (hasNote(e.code)) out[e.code] = { title: e.zh_title, ...notes[e.code] }; });
    const blob = new Blob([JSON.stringify({ exported_at: new Date().toISOString(), comments: out }, null, 2)], { type: "application/json" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "podcast-28-comments.json"; a.click(); URL.revokeObjectURL(a.href);
    flash("Downloaded podcast-28-comments.json");
  });
  $("btn-clear").addEventListener("click", () => { if (!confirm("Clear all saved comments in this browser?")) return; notes = {}; saveNotes(); renderGrid(); flash("Cleared."); });
  document.querySelectorAll("[data-rate]").forEach((b) => b.addEventListener("click", () => {
    ui.rate = parseFloat(b.dataset.rate);
    document.querySelectorAll("[data-rate]").forEach((x) => x.classList.toggle("active", x === b));
    document.querySelectorAll("audio").forEach((a) => { a.playbackRate = ui.rate; });
  }));
  renderKpi(); renderTabs(); renderGrid();
})();
