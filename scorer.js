(function () {
  const STORAGE_KEY = "podcast_eval_v2";
  const AUDIO_DIMS = [
    { key: "voice", label: "Voice Identity 音色还原", pts: 30, w: 6, hint: "1=wrong/switches, 5=matches EN speaker & steady" },
    { key: "natural", label: "Naturalness 语音自然度", pts: 20, w: 4, hint: "1=robotic/EN leak, 5=native Mandarin prosody" },
    { key: "flow", label: "Turn Flow 换人节奏氛围", pts: 10, w: 2, hint: "1=weird halts/cuts, 5=smooth podcast dialogue" },
  ];
  const EP_DIMS = [
    { key: "translation", label: "Translation 翻译口播质量", pts: 30, w: 6, hint: "1=wrong/stiff 翻译腔, 5=accurate & idiomatic" },
    { key: "cover", label: "Cover Art 封面图", pts: 10, w: 2, hint: "1=bad/off-topic, 5=clean & matches episode" },
  ];
  const AUDIO_TAGS = [
    "Robotic / flat", "Foreign accent", "EN leak / gibberish", "Weird halt / pause",
    "Sudden speaker cut", "Background noise", "Voice drift / switches", "Mispronunciation", "Natural Chinese+",
  ];
  const EP_TAGS = ["Stiff 翻译腔", "Mistranslation", "Awkward mixed EN", "Natural spoken+"];

  function esc(s) {
    return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function fmtSec(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  }
  function loadState() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      return { audio: raw.audio || {}, ep: raw.ep || {}, rater: raw.rater || "" };
    } catch (_) {
      return { audio: {}, ep: {}, rater: "" };
    }
  }
  function saveState(st) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(st)); } catch (_) {}
  }
  function getAudioRec(st, id) {
    return st.audio[id] || { gate: "pass", scores: {}, tags: [], note: "" };
  }
  function getEpRec(st, id) {
    return st.ep[id] || { scores: {}, tags: [], note: "" };
  }
  function calcAudioPts(rec) {
    if (!rec) return null;
    if (rec.gate === "fail") return 0;
    let sum = 0, got = 0;
    AUDIO_DIMS.forEach((d) => {
      const v = Number((rec.scores || {})[d.key] || 0);
      if (v >= 1 && v <= 5) { sum += v * d.w; got += 1; }
    });
    return got === AUDIO_DIMS.length ? sum : null;
  }
  function calcEpPts(rec) {
    if (!rec) return null;
    let sum = 0, got = 0;
    EP_DIMS.forEach((d) => {
      const v = Number((rec.scores || {})[d.key] || 0);
      if (v >= 1 && v <= 5) { sum += v * d.w; got += 1; }
    });
    return got === EP_DIMS.length ? sum : null;
  }
  function isScoredAudio(rec) {
    return rec && (rec.gate === "fail" || Object.keys(rec.scores || {}).length > 0 || (rec.tags || []).length > 0 || (rec.note || "").trim().length > 0);
  }
  function pillsHtml(scope, id, dim, curVal) {
    return [1, 2, 3, 4, 5].map((n) =>
      `<button class="r-btn ${Number(curVal) === n ? "active" : ""}" data-sc-scope="${scope}" data-sc-id="${esc(id)}" data-sc-dim="${dim.key}" data-sc-val="${n}" type="button" title="${esc(dim.hint)}">${n}</button>`
    ).join("");
  }
  function renderAudioBox(sampleId, audioDomId) {
    const st = loadState();
    const rec = getAudioRec(st, sampleId);
    const pts = calcAudioPts(rec);
    const totTxt = rec.gate === "fail" ? "0 / 60 (Hard Fail)" : (pts !== null ? `${pts} / 60 pts` : "Rate all 3 dims for /60");
    return `
      <div class="score-box" data-box-scope="audio" data-box-id="${esc(sampleId)}" data-box-audio="${esc(audioDomId)}">
        <div class="score-top">
          <span class="btn-row">
            <button class="r-btn gate-pass ${rec.gate !== "fail" ? "active" : ""}" data-sc-scope="audio" data-sc-id="${esc(sampleId)}" data-sc-gate="pass" type="button">Pass</button>
            <button class="r-btn gate-fail ${rec.gate === "fail" ? "active" : ""}" data-sc-scope="audio" data-sc-id="${esc(sampleId)}" data-sc-gate="fail" type="button">Hard Fail (0 pt)</button>
          </span>
          <span class="score-total ${rec.gate === "fail" ? "fail" : ""}">${esc(totTxt)}</span>
        </div>
        ${AUDIO_DIMS.map((d) => `
          <div class="dim-row">
            <span class="dim-lbl" title="${esc(d.hint)}">${esc(d.label)} <small>(${d.pts} pts)</small></span>
            <span class="rate-pills">${pillsHtml("audio", sampleId, d, (rec.scores || {})[d.key])}</span>
          </div>`).join("")}
        <div class="tag-row">
          ${AUDIO_TAGS.map((tg) => {
            const pos = tg.endsWith("+");
            const on = (rec.tags || []).includes(tg);
            return `<button class="issue-tag ${pos ? "pos" : ""} ${on ? "active" : ""}" data-sc-scope="audio" data-sc-id="${esc(sampleId)}" data-sc-tag="${esc(tg)}" type="button">${esc(tg.replace(/\+$/, ""))}</button>`;
          }).join("")}
        </div>
        <div class="note-row">
          <button class="mark-btn" data-mark-audio="${esc(audioDomId)}" data-sc-scope="audio" data-sc-id="${esc(sampleId)}" type="button" title="Insert current playback timestamp into note">+ Mark time</button>
          <input class="note-input" data-sc-scope="audio" data-sc-id="${esc(sampleId)}" data-sc-note="1" type="text" placeholder="Notes (e.g. [0:18] weird pause, [1:08] sudden switch)..." value="${esc(rec.note || "")}" />
        </div>
      </div>`;
  }
  function renderEpisodeBox(epId) {
    const st = loadState();
    const rec = getEpRec(st, epId);
    const pts = calcEpPts(rec);
    const totTxt = pts !== null ? `${pts} / 40 pts` : "Rate script & cover (/40)";
    return `
      <div class="score-box ep-score" data-box-scope="ep" data-box-id="${esc(epId)}">
        <div class="score-top">
          <span class="audio-title">Script &amp; Cover Rating (Darvin 40 pts)</span>
          <span class="score-total">${esc(totTxt)}</span>
        </div>
        ${EP_DIMS.map((d) => `
          <div class="dim-row">
            <span class="dim-lbl" title="${esc(d.hint)}">${esc(d.label)} <small>(${d.pts} pts)</small></span>
            <span class="rate-pills">${pillsHtml("ep", epId, d, (rec.scores || {})[d.key])}</span>
          </div>`).join("")}
        <div class="tag-row">
          ${EP_TAGS.map((tg) => {
            const pos = tg.endsWith("+");
            const on = (rec.tags || []).includes(tg);
            return `<button class="issue-tag ${pos ? "pos" : ""} ${on ? "active" : ""}" data-sc-scope="ep" data-sc-id="${esc(epId)}" data-sc-tag="${esc(tg)}" type="button">${esc(tg.replace(/\+$/, ""))}</button>`;
          }).join("")}
        </div>
        <div class="note-row">
          <input class="note-input" data-sc-scope="ep" data-sc-id="${esc(epId)}" data-sc-note="1" type="text" placeholder="Translation / cover feedback (e.g. unnatural phrase in Turn 1)..." value="${esc(rec.note || "")}" />
        </div>
      </div>`;
  }

  function mutate(scope, id, fn) {
    const st = loadState();
    const bucket = scope === "ep" ? st.ep : st.audio;
    const rec = scope === "ep" ? getEpRec(st, id) : getAudioRec(st, id);
    fn(rec);
    bucket[id] = rec;
    saveState(st);
  }

  function rerenderSingleBox(boxEl, onCountUpdate) {
    const scope = boxEl.dataset.boxScope;
    const id = boxEl.dataset.boxId;
    const audioDomId = boxEl.dataset.boxAudio || "";
    const tmp = document.createElement("div");
    tmp.innerHTML = scope === "ep" ? renderEpisodeBox(id) : renderAudioBox(id, audioDomId);
    const fresh = tmp.firstElementChild;
    boxEl.replaceWith(fresh);
    bindScoreControls(fresh, onCountUpdate);
    if (onCountUpdate) onCountUpdate();
  }

  function bindScoreControls(rootEl, onCountUpdate) {
    rootEl.querySelectorAll("[data-sc-dim]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const { scScope, scId, scDim, scVal } = btn.dataset;
        mutate(scScope, scId, (r) => { r.scores = r.scores || {}; r.scores[scDim] = Number(scVal); });
        rerenderSingleBox(btn.closest(".score-box"), onCountUpdate);
      });
    });
    rootEl.querySelectorAll("[data-sc-gate]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const { scScope, scId, scGate } = btn.dataset;
        mutate(scScope, scId, (r) => { r.gate = scGate; });
        rerenderSingleBox(btn.closest(".score-box"), onCountUpdate);
      });
    });
    rootEl.querySelectorAll("[data-sc-tag]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const { scScope, scId, scTag } = btn.dataset;
        mutate(scScope, scId, (r) => {
          r.tags = Array.isArray(r.tags) ? r.tags : [];
          const i = r.tags.indexOf(scTag);
          if (i >= 0) r.tags.splice(i, 1); else r.tags.push(scTag);
        });
        rerenderSingleBox(btn.closest(".score-box"), onCountUpdate);
      });
    });
    rootEl.querySelectorAll("[data-sc-note]").forEach((inp) => {
      inp.addEventListener("input", () => {
        const { scScope, scId } = inp.dataset;
        mutate(scScope, scId, (r) => { r.note = inp.value; });
        if (onCountUpdate) onCountUpdate();
      });
    });
    rootEl.querySelectorAll("[data-mark-audio]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const player = document.getElementById(btn.dataset.markAudio);
        const ts = `[${fmtSec(player ? player.currentTime : 0)}] `;
        const box = btn.closest(".score-box");
        const inp = box ? box.querySelector("[data-sc-note]") : null;
        if (inp) {
          inp.value = inp.value ? `${inp.value.trimEnd()} ${ts}` : ts;
          inp.focus();
          mutate(btn.dataset.scScope, btn.dataset.scId, (r) => { r.note = inp.value; });
          if (onCountUpdate) onCountUpdate();
        }
      });
    });
  }
  function catalogSamples(episodes) {
    const out = [];
    episodes.forEach((ep) => {
      if (ep.variants && ep.variants.length) {
        ep.variants.forEach((v, idx) => {
          out.push({ id: `${ep.id}::v${idx}`, epId: ep.id, epTitle: ep.en_title, name: v.name, stats: v.stats || "" });
        });
      } else {
        out.push({ id: `${ep.id}::main`, epId: ep.id, epTitle: ep.en_title, name: `${ep.en_title} (v1.0)`, stats: ep.metrics ? ep.metrics.notes : "" });
      }
    });
    return out;
  }

  function countScored(episodes) {
    const st = loadState();
    const list = catalogSamples(episodes);
    const done = list.filter((s) => isScoredAudio(st.audio[s.id])).length;
    return { done, total: list.length };
  }

  function buildAgentMarkdown(episodes) {
    const st = loadState();
    const samples = catalogSamples(episodes);
    const lines = ["## Human TTS & Translation Evaluation Feedback", ""];
    if (st.rater) lines.push(`- Rater: ${st.rater}`, "");
    const rows = samples.map((s) => {
      const r = st.audio[s.id];
      return { s, r, pts: calcAudioPts(r) };
    }).filter((x) => isScoredAudio(x.r));
    rows.sort((a, b) => (b.pts ?? -1) - (a.pts ?? -1));
    if (rows.length) {
      lines.push("| Sample | Gate | Voice(30) | Nat(20) | Flow(10) | Audio/60 | Issues | Notes |");
      lines.push("|---|---|---:|---:|---:|---:|---|---|");
      rows.forEach(({ s, r, pts }) => {
        const sc = r.scores || {};
        const tags = (r.tags || []).map((t) => t.replace(/\+$/, "")).join(", ") || "-";
        const note = (r.note || "").replace(/\|/g, "/").trim() || "-";
        lines.push(`| ${s.name} | ${r.gate || "pass"} | ${sc.voice || "-"} | ${sc.natural || "-"} | ${sc.flow || "-"} | ${pts !== null ? pts : "-"} | ${tags} | ${note} |`);
      });
      lines.push("");
    }
    const epLines = [];
    episodes.forEach((ep) => {
      const r = st.ep[ep.id];
      if (!r || (!Object.keys(r.scores || {}).length && !(r.tags || []).length && !(r.note || "").trim())) return;
      const sc = r.scores || {};
      const pts = calcEpPts(r);
      epLines.push(`- **${ep.en_title}**: Translation=${sc.translation || "-"}/5, Cover=${sc.cover || "-"}/5 (Ep ${pts !== null ? pts : "-"}/40) | Tags: ${(r.tags || []).map((t) => t.replace(/\+$/, "")).join(", ") || "-"} | Note: ${(r.note || "").trim() || "-"}`);
    });
    if (epLines.length) lines.push("### Script & Cover Feedback", ...epLines, "");
    if (!rows.length && !epLines.length) lines.push("(No samples scored yet — click 1-5 ratings on any audio card first.)");
    return lines.join("\n");
  }

  function renderScoreboard(modalBodyEl, episodes, onAfterReset) {
    const st = loadState();
    const samples = catalogSamples(episodes);
    const rows = samples.map((s) => ({ s, r: st.audio[s.id], pts: calcAudioPts(st.audio[s.id]) }))
      .filter((x) => isScoredAudio(x.r))
      .sort((a, b) => (b.pts ?? -1) - (a.pts ?? -1));
    const md = buildAgentMarkdown(episodes);
    const jsonStr = JSON.stringify({ exported_at: new Date().toISOString(), rubric: "Darvin-326-100pt", state: st, samples: rows.map((x) => ({ id: x.s.id, name: x.s.name, audio_pts_60: x.pts, ...x.r })) }, null, 2);

    modalBodyEl.innerHTML = `
      <div class="note-row" style="margin-bottom:12px;">
        <label style="font-size:12.5px;font-weight:700;">Rater name (optional):</label>
        <input id="rater-name" class="note-input" type="text" placeholder="e.g. Xinghong / Supervisor" value="${esc(st.rater || "")}" />
      </div>
      ${rows.length ? `
        <table class="board-tbl">
          <thead><tr><th>Rank &amp; Sample</th><th>Gate</th><th>Voice /5</th><th>Natural /5</th><th>Flow /5</th><th>Audio /60</th><th>Tags &amp; Timestamp Notes</th></tr></thead>
          <tbody>
            ${rows.map(({ s, r, pts }, idx) => {
              const sc = r.scores || {};
              return `<tr>
                <td><strong>#${idx + 1}</strong> ${esc(s.name)}</td>
                <td>${r.gate === "fail" ? '<span class="badge warn">FAIL</span>' : '<span class="badge teal">PASS</span>'}</td>
                <td>${sc.voice || "-"}</td><td>${sc.natural || "-"}</td><td>${sc.flow || "-"}</td>
                <td><strong>${pts !== null ? `${pts}/60` : "-"}</strong></td>
                <td>${esc((r.tags || []).map((t) => t.replace(/\+$/, "")).join(", "))}${r.note ? `<br/><em>${esc(r.note)}</em>` : ""}</td>
              </tr>`;
            }).join("")}
          </tbody>
        </table>` : `<p style="color:#64748b;font-size:13px;">No audio samples scored yet. Rate 1–5 on any sample card to populate the live scoreboard.</p>`}
      <div class="export-actions">
        <button id="btn-copy-md" class="tool-btn primary" type="button">Copy Feedback for Agent (Markdown)</button>
        <button id="btn-dl-json" class="tool-btn" type="button">Download JSON</button>
        <button id="btn-reset-scores" class="tool-btn" type="button">Reset All Scores</button>
        <span id="copy-toast" class="copy-toast"></span>
      </div>
      <textarea id="export-md-box" class="export-area" readonly>${esc(md)}</textarea>
    `;
    const raterInp = modalBodyEl.querySelector("#rater-name");
    raterInp.addEventListener("input", () => {
      const cur = loadState(); cur.rater = raterInp.value; saveState(cur);
      modalBodyEl.querySelector("#export-md-box").value = buildAgentMarkdown(episodes);
    });
    modalBodyEl.querySelector("#btn-copy-md").addEventListener("click", async () => {
      const text = modalBodyEl.querySelector("#export-md-box").value;
      try { await navigator.clipboard.writeText(text); } catch (_) {
        const ta = modalBodyEl.querySelector("#export-md-box"); ta.select(); document.execCommand("copy");
      }
      modalBodyEl.querySelector("#copy-toast").textContent = "Copied! Paste directly into chat.";
    });
    modalBodyEl.querySelector("#btn-dl-json").addEventListener("click", () => {
      const blob = new Blob([jsonStr], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `podcast_eval_scores_${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
    });
    modalBodyEl.querySelector("#btn-reset-scores").addEventListener("click", () => {
      if (confirm("Clear all saved local scores and notes?")) {
        localStorage.removeItem(STORAGE_KEY);
        onAfterReset();
      }
    });
  }

  window.PodcastScorer = { renderAudioBox, renderEpisodeBox, bindScoreControls, countScored, renderScoreboard, buildAgentMarkdown };
})();
