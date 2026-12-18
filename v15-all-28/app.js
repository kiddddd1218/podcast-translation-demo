(() => {
  const DATA = window.ALL28_DATA;
  const STORE_KEY = "podcast_optc_28_comments_v1";
  const TAGS = [["OK", "ok"], ["Voice", "voice"], ["Script", "script"], ["Drop", "drop"]];
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  const fmt = (sec) => { const s = Math.max(0, Math.floor(sec || 0)); return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`; };
  let ui = { genre: "ALL", rate: 1.0 }, notes = {}, rollPos = {}, activeSpk = {};
  try { notes = JSON.parse(localStorage.getItem(STORE_KEY) || "{}"); } catch (_) { notes = {}; }

  const hasNote = (c) => Boolean(notes[c] && ((notes[c].text || "").trim() || notes[c].tag));
  const saveNotes = () => { try { localStorage.setItem(STORE_KEY, JSON.stringify(notes)); } catch (_) {} const el = document.querySelector('.tab[data-g="COMMENTED"]'); if (el) el.textContent = `Commented (${DATA.episodes.filter((e) => hasNote(e.code)).length})`; };
  const flash = (m) => { $("export-msg").textContent = m; setTimeout(() => { if ($("export-msg").textContent === m) $("export-msg").textContent = ""; }, 2400); };

  function renderTabs() {
    const cnt = (id) => DATA.episodes.filter((e) => e.genre_id === id).length;
    const tabs = [["ALL", `All (${DATA.episodes.length})`], ["finance_biz", `商业 (${cnt("finance_biz")})`], ["tech_ai", `科技 (${cnt("tech_ai")})`], ["sports_lifestyle", `体育 (${cnt("sports_lifestyle")})`], ["comedy_ent", `搞笑 (${cnt("comedy_ent")})`], ["COMMENTED", `Commented (${DATA.episodes.filter((e) => hasNote(e.code)).length})`]];
    $("genre-tabs").innerHTML = tabs.map(([id, lb]) => `<button class="tab ${ui.genre === id ? "active" : ""}" data-g="${id}" type="button">${esc(lb)}</button>`).join("");
    $("genre-tabs").querySelectorAll(".tab").forEach((b) => b.addEventListener("click", () => { ui.genre = b.dataset.g; renderTabs(); renderGrid(); }));
  }

  function renderGrid() {
    const list = ui.genre === "ALL" ? DATA.episodes : ui.genre === "COMMENTED" ? DATA.episodes.filter((e) => hasNote(e.code)) : DATA.episodes.filter((e) => e.genre_id === ui.genre);
    $("grid").innerHTML = list.length ? list.map((ep) => {
      const n = notes[ep.code] || { tag: "", text: "" };
      const spkBtns = (ep.speakers || []).map((s, si) => {
        const key = `${ep.code}:${si}`, pos = rollPos[key] || 0, tot = (s.clips || []).length;
        const isAct = activeSpk[ep.code] === s.label;
        return `<button class="spk-btn spk-${si % 4} ${isAct ? "active" : ""}" data-roll-code="${esc(ep.code)}" data-si="${si}" type="button"><span class="dot"></span>${esc(s.label)} (${s.pct}%) <span id="rp-${esc(ep.code)}-${si}">${Math.min(pos + 1, tot)}/${tot}</span> &#9654;</button>`;
      }).join("");
      return `<article class="card" id="ep-${esc(ep.code)}">
        <div class="card-head"><div class="title">#${ep.order} &middot; ${esc(ep.code)} &middot; ${esc(ep.zh_title)}</div><span class="dur">${ep.dur_zh_min}m</span></div>
        <audio id="aud-${esc(ep.code)}" controls preload="none" src="${esc(ep.zh_audio_rel)}"></audio>
        <div class="spk-bar">${spkBtns}</div>
        <div class="now-line" id="now-${esc(ep.code)}">Click any speaker pill above to jump &amp; roll across their turns</div>
        <div class="comment-head">
          ${TAGS.map(([lb, cls]) => `<button class="sbtn ${n.tag === lb ? "active " + cls : ""}" data-tag-code="${esc(ep.code)}" data-tag="${lb}" data-cls="${cls}" type="button">${lb}</button>`).join("")}
          <button class="sbtn" data-stamp="${esc(ep.code)}" type="button">+ Time</button>
          <span class="saved-tag" id="sv-${esc(ep.code)}">${hasNote(ep.code) ? "Saved" : ""}</span>
        </div>
        <textarea class="comment-input" id="txt-${esc(ep.code)}" data-note-code="${esc(ep.code)}" rows="2" placeholder="Comment on ${esc(ep.code)} (auto-saved)...">${esc(n.text || "")}</textarea>
        <details data-turns-url="${esc(ep.turns_json_rel)}" data-code="${esc(ep.code)}"><summary>Transcript (${ep.turn_count})</summary><div class="tbox">Loading...</div></details>
      </article>`;
    }).join("") : `<div class="dur">No commented episodes yet.</div>`;

    document.querySelectorAll("audio").forEach((el) => {
      el.playbackRate = ui.rate;
      el.addEventListener("play", () => document.querySelectorAll("audio").forEach((o) => { if (o !== el && !o.paused) o.pause(); }));
    });
    $("grid").querySelectorAll("button[data-roll-code]").forEach((b) => b.addEventListener("click", () => {
      const c = b.dataset.rollCode, si = Number(b.dataset.si);
      const ep = DATA.episodes.find((e) => e.code === c), spk = ep && ep.speakers[si];
      if (!spk || !spk.clips.length) return;
      const key = `${c}:${si}`, idx = (rollPos[key] || 0) % spk.clips.length, clip = spk.clips[idx];
      rollPos[key] = (idx + 1) % spk.clips.length;
      activeSpk[c] = spk.label;
      document.querySelectorAll(`button[data-roll-code="${c}"]`).forEach((x) => x.classList.toggle("active", x === b));
      const rp = $(`rp-${c}-${si}`); if (rp) rp.textContent = `${idx + 1}/${spk.clips.length}`;
      const nw = $(`now-${c}`); if (nw) nw.innerHTML = `<strong class="c${si % 4}">${esc(spk.label)} (${esc(spk.id)}) @ ${fmt(clip.t)}</strong> &mdash; ${esc(clip.zh)}`;
      const a = $(`aud-${c}`);
      if (a) { a.currentTime = clip.t; a.play().catch(() => {}); }
    }));
    $("grid").querySelectorAll("button[data-tag-code]").forEach((b) => b.addEventListener("click", () => {
      const c = b.dataset.tagCode, cur = notes[c] || { tag: "", text: "" };
      cur.tag = cur.tag === b.dataset.tag ? "" : b.dataset.tag; cur.updatedAt = new Date().toISOString(); notes[c] = cur; saveNotes();
      document.querySelectorAll(`button[data-tag-code="${c}"]`).forEach((x) => { x.className = "sbtn" + (cur.tag === x.dataset.tag ? " active " + x.dataset.cls : ""); });
      const sv = $(`sv-${c}`); if (sv) sv.textContent = hasNote(c) ? "Saved" : "";
    }));
    $("grid").querySelectorAll("button[data-stamp]").forEach((b) => b.addEventListener("click", () => {
      const c = b.dataset.stamp, a = $(`aud-${c}`), ta = $(`txt-${c}`); if (!ta) return;
      const sp = activeSpk[c] ? ` ${activeSpk[c]}` : "", stamp = `[${fmt(a ? a.currentTime : 0)}${sp}] `;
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
      const c = det.dataset.code, ep = DATA.episodes.find((e) => e.code === c), box = det.querySelector(".tbox");
      const spkIdx = {}; (ep.speakers || []).forEach((s, i) => { spkIdx[s.id] = i; });
      try {
        const turns = await (await fetch(det.dataset.turnsUrl)).json();
        box.innerHTML = turns.map((t) => {
          const si = spkIdx[t.speaker] || 0;
          return `<div class="trow"><strong class="c${si % 4}">S${si}</strong><span class="ts" data-c="${esc(c)}" data-t="${t.t}">${fmt(t.t)}</span> ${esc(t.zh)}<div class="en">${esc(t.en)}</div></div>`;
        }).join("");
        box.querySelectorAll(".ts").forEach((sp) => sp.addEventListener("click", () => { const a = $(`aud-${sp.dataset.c}`); if (a) { a.currentTime = Number(sp.dataset.t); a.play().catch(() => {}); } }));
      } catch (e) { box.textContent = "Failed: " + e; }
    }));
  }

  const buildSummary = () => DATA.episodes.filter((e) => hasNote(e.code)).map((e) => {
    const n = notes[e.code]; return `${e.code} (${e.zh_title})${n.tag ? ` [${n.tag}]` : ""}: ${(n.text || "").trim()}`;
  }).join("\n");
  $("btn-copy").addEventListener("click", async () => { const t = buildSummary(); if (!t) return flash("No comments yet."); try { await navigator.clipboard.writeText(t); flash("Copied!"); } catch (_) { window.prompt("Copy comments:", t); } });
  $("btn-json").addEventListener("click", () => { const out = {}; DATA.episodes.forEach((e) => { if (hasNote(e.code)) out[e.code] = { title: e.zh_title, ...notes[e.code] }; }); const b = new Blob([JSON.stringify({ exported_at: new Date().toISOString(), comments: out }, null, 2)], { type: "application/json" }); const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = "podcast-28-comments.json"; a.click(); URL.revokeObjectURL(a.href); flash("Saved JSON"); });
  $("btn-clear").addEventListener("click", () => { if (!confirm("Clear all saved comments?")) return; notes = {}; saveNotes(); renderGrid(); flash("Cleared."); });
  document.querySelectorAll("[data-rate]").forEach((b) => b.addEventListener("click", () => { ui.rate = parseFloat(b.dataset.rate); document.querySelectorAll("[data-rate]").forEach((x) => x.classList.toggle("active", x === b)); document.querySelectorAll("audio").forEach((a) => { a.playbackRate = ui.rate; }); }));
  renderTabs(); renderGrid();
})();
