(function () {
  const episodes = window.DEMO_EPISODES || [];
  const Scorer = window.PodcastScorer;
  const tabsEl = document.getElementById("episode-tabs");
  const viewEl = document.getElementById("episode-view");
  const progressEl = document.getElementById("score-progress");
  const evalToggleBtn = document.getElementById("btn-eval-toggle");
  const boardBtn = document.getElementById("btn-board");
  const boardModal = document.getElementById("board-modal");
  const boardBody = document.getElementById("board-body");
  const closeBoardBtn = document.getElementById("btn-close-board");

  const SPK_COLORS = ["#2563eb", "#0d9488", "#7c3aed", "#d97706", "#e11d48", "#0284c7"];
  let currentId = episodes[0] ? episodes[0].id : null;
  let zhFormat = "mp3"; // fast instant playback for live meetings; WAV toggle right beside it
  let zhMix = "music"; // music | dry
  let playbackRate = 1.0;
  let transcriptLayout = "side"; // side | stacked
  let evalMode = false;
  let blindMode = false;

  function updateProgress() {
    if (!progressEl) return;
    if (!evalMode || !Scorer) {
      progressEl.textContent = `${episodes.length} podcasts ready · v1.4 (VoxCPM2)`;
      return;
    }
    const { done, total } = Scorer.countScored(episodes);
    progressEl.textContent = `${done} / ${total} samples scored`;
  }

  function fmtDur(sec) {
    const s = Math.round(sec || 0);
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${m}:${String(r).padStart(2, "0")}`;
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderTabs() {
    tabsEl.innerHTML = episodes.map((ep, idx) => `
      <button class="tab ${ep.id === currentId ? "active" : ""}" data-id="${esc(ep.id)}" type="button">
        <img src="${esc(ep.cover)}" alt="${esc(ep.zh_title)}" loading="lazy" />
        <div>
          <div class="tab-title">${idx + 1}. ${esc(ep.zh_title)}${ep.is_new ? ' <span class="badge new-tag">NEW</span>' : ""}</div>
          <div class="tab-sub">${esc(ep.badge)} &middot; ${esc(ep.en_title)}</div>
          <div class="tab-sub">${esc(ep.speakers.length)} ${ep.speakers.length === 1 ? "speaker" : "speakers"} &middot; ${ep.turns.length} turns &middot; ${fmtDur(ep.zh_mp3_dur)}</div>
        </div>
      </button>
    `).join("");

    tabsEl.querySelectorAll(".tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentId = btn.dataset.id;
        renderTabs();
        renderEpisode();
      });
    });
  }

  function bindAudioExclusivity() {
    const players = Array.from(viewEl.querySelectorAll("audio"));
    players.forEach((p) => {
      p.playbackRate = playbackRate;
      p.addEventListener("play", () => {
        players.forEach((other) => {
          if (other !== p && !other.paused) other.pause();
        });
      });
    });
  }

  function renderKeypointBar(ep, kind, playerId, totalDur, spkColorMap, spkNumMap) {
    const sKey = `${kind}_start`, eKey = `${kind}_end`;
    const timed = (ep.turns || []).filter((t) => typeof t[sKey] === "number" && typeof t[eKey] === "number");
    if (!timed.length || !totalDur) return "";
    const dur = Math.max(totalDur, timed[timed.length - 1][eKey] || 1);
    const spkTotals = {};
    const spkCounts = {};
    timed.forEach((t) => {
      spkTotals[t.speaker] = (spkTotals[t.speaker] || 0) + Math.max(0, t[eKey] - t[sKey]);
      spkCounts[t.speaker] = (spkCounts[t.speaker] || 0) + 1;
    });
    const segs = timed.map((t) => {
      const col = spkColorMap[t.speaker] || "#2563eb";
      const sNum = spkNumMap[t.speaker] || 1;
      const shortName = t.speaker.split(" ")[0];
      const left = Math.max(0, Math.min(100, (t[sKey] / dur) * 100));
      const width = Math.max(1.0, Math.min(100 - left, ((t[eKey] - t[sKey]) / dur) * 100));
      const lbl = width >= 17 ? `S${sNum} · ${esc(shortName)}` : (width >= 6.5 ? `S${sNum}` : "");
      const tip = `Turn ${t.idx} · S${sNum} ${t.speaker} · ${fmtDur(t[sKey])}–${fmtDur(t[eKey])}`;
      return `<div class="kp-seg" data-kp-turn="${t.idx}" style="left:${left.toFixed(2)}%;width:${width.toFixed(2)}%;background:${col};" title="${esc(tip)}">${lbl}</div>`;
    }).join("");
    const pins = timed.map((t) => {
      const col = spkColorMap[t.speaker] || "#2563eb";
      const sNum = spkNumMap[t.speaker] || 1;
      const left = Math.max(0.6, Math.min(99.4, (t[sKey] / dur) * 100));
      const tip = `Jump to Turn ${t.idx}: S${sNum} ${t.speaker} @ ${fmtDur(t[sKey])}`;
      return `<button class="kp-pin" type="button" data-seek-player="${esc(playerId)}" data-seek="${t[sKey]}" style="left:${left.toFixed(2)}%;background:${col};" title="${esc(tip)}" aria-label="${esc(tip)}"></button>`;
    }).join("");
    const firstTurn = timed[0];
    const initCol = spkColorMap[firstTurn.speaker] || "#2563eb";
    const initNum = spkNumMap[firstTurn.speaker] || 1;
    const legend = ep.speakers.map((s) => {
      const col = spkColorMap[s] || "#2563eb";
      const sNum = spkNumMap[s] || 1;
      const cnt = spkCounts[s] || 0;
      const pct = Math.round(((spkTotals[s] || 0) / Math.max(0.1, dur)) * 100);
      const firstOfSpk = timed.find((t) => t.speaker === s);
      const seekT = firstOfSpk ? firstOfSpk[sKey] : 0;
      return `<button class="kp-leg-btn" type="button" data-spk-cycle="${esc(s)}" data-seek-player="${esc(playerId)}" data-seek="${seekT}" style="background:${col}18;color:${col};border-color:${col}55;" title="Click to jump to ${esc(s)}"><span class="dot" style="background:${col};"></span>S${sNum} ${esc(s)} <span class="share">(${cnt}t · ${pct}%)</span></button>`;
    }).join("");
    const chips = timed.map((t) => {
      const col = spkColorMap[t.speaker] || "#2563eb";
      const sNum = spkNumMap[t.speaker] || 1;
      return `<button class="kp-chip" type="button" data-kp-turn="${t.idx}" data-seek-player="${esc(playerId)}" data-seek="${t[sKey]}" title="${esc(`Turn ${t.idx} · ${t.speaker} @ ${fmtDur(t[sKey])}`)}"><span class="dot" style="background:${col};"></span>T${t.idx} S${sNum} ${fmtDur(t[sKey])}</button>`;
    }).join("");
    return `
      <div class="kp-wrap" data-kp-wrap="${esc(playerId)}" data-kp-kind="${esc(kind)}" data-kp-dur="${dur}">
        <div class="kp-head">
          <span class="kp-now" data-kp-now="${esc(playerId)}" style="background:${initCol}16;color:${initCol};border-color:${initCol}55;">
            <span class="dot" style="background:${initCol};"></span>S${initNum} · ${esc(firstTurn.speaker)} (Turn 1/${timed.length})
          </span>
          <span class="kp-time" data-kp-time="${esc(playerId)}">0:00 / ${fmtDur(dur)}</span>
        </div>
        <div class="kp-track" data-kp-track="${esc(playerId)}" data-kp-kind="${esc(kind)}" data-kp-dur="${dur}">
          <div class="kp-segs">${segs}</div>
          <div class="kp-progress" data-kp-prog="${esc(playerId)}"></div>
          ${pins}
          <div class="kp-playhead" data-kp-head="${esc(playerId)}"></div>
          <div class="kp-hover-tip" data-kp-tip="${esc(playerId)}"></div>
        </div>
        <div class="kp-legend">${legend}</div>
        <div class="kp-chips">${chips}</div>
      </div>`;
  }

  function renderEpisode() {
    const ep = episodes.find((e) => e.id === currentId);
    if (!ep) return;
    const spkColorMap = {};
    const spkNumMap = {};
    ep.speakers.forEach((s, i) => { spkColorMap[s] = SPK_COLORS[i % SPK_COLORS.length]; spkNumMap[s] = i + 1; });

    const hasMusicToggle = Boolean(ep.zh_dry_wav);
    const activeMix = hasMusicToggle ? zhMix : "dry";
    const curZhWav = (hasMusicToggle && activeMix === "dry") ? ep.zh_dry_wav : ep.zh_wav;
    const curZhMp3 = (hasMusicToggle && activeMix === "dry") ? ep.zh_dry_mp3 : ep.zh_mp3;
    const useWav = zhFormat === "wav" && Boolean(curZhWav);
    const zhSrc = useWav ? curZhWav : curZhMp3;
    const zhMime = useWav ? "audio/wav" : "audio/mpeg";
    const zhDur = useWav ? ep.zh_wav_dur : ep.zh_mp3_dur;
    const mixLabel = hasMusicToggle
      ? (activeMix === "music" ? "With Original Music (Demucs v4 + WSOLA)" : "Clean Dry Voice (No Music)")
      : "VoxCPM2 Hardened (CAM++ & SQUIM Gated)";

    const fullBlock = ep.full_mp3 ? `
      <div class="audio-card">
        <div class="audio-head">
          <span class="audio-title">Full 16.3-min Continuous Chinese Episode (34 Turns)</span>
          <span class="badge teal">0.9296 Voice Consistency</span>
        </div>
        <audio controls preload="metadata">
          <source src="${esc(ep.full_mp3)}" type="audio/mpeg" />
        </audio>
        <div class="audio-meta">
          <span>Scrub 0:30 / 8:00 / 15:30 to verify zero voice drift &amp; 1.15% CER</span>
          <a class="dl-link" href="${esc(ep.full_mp3)}" download>Download MP3</a>
        </div>
      </div>` : "";

    const turnsHtml = ep.turns.map((t) => {
      const col = spkColorMap[t.speaker] || "#2563eb";
      const sNum = spkNumMap[t.speaker] || 1;
      const jumps = (typeof t.en_start === "number" || typeof t.zh_start === "number") ? `
        <span class="turn-jumps">
          ${typeof t.en_start === "number" ? `<button class="jump-btn" type="button" data-seek-player="en-player" data-seek="${t.en_start}">&#9654; EN ${fmtDur(t.en_start)}</button>` : ""}
          ${typeof t.zh_start === "number" ? `<button class="jump-btn" type="button" data-seek-player="zh-player" data-seek="${t.zh_start}">&#9654; ZH ${fmtDur(t.zh_start)}</button>` : ""}
        </span>` : "";
      return `
        <div class="turn-row ${transcriptLayout}" data-turn-row="${t.idx}">
          <div class="turn-head">
            <span class="spk-pill" style="background:${col}18;color:${col};border-color:${col}44;">
              <span class="dot" style="background:${col};"></span>
              Turn ${t.idx} &middot; S${sNum} ${esc(t.speaker)}
            </span>
            ${jumps}
          </div>
          <div class="turn-cols ${transcriptLayout}">
            <div class="col-en"><div class="col-lbl">Initial English</div><p>${esc(t.en)}</p></div>
            <div class="col-zh"><div class="col-lbl">Translated Chinese</div><p>${esc(t.zh)}</p></div>
          </div>
        </div>`;
    }).join("");

    const refBlock = (ep.ref_clips && ep.ref_clips.length) ? `
      <details class="ref-box">
        <summary>Extracted Speaker Voice References (${ep.ref_clips.length} clean EN clips)</summary>
        ${ep.ref_clips.map((rc) => `
          <div class="ref-item">
            <div class="ref-lbl">${esc(rc.speaker)} &middot; ${esc(rc.meta)}</div>
            <audio controls preload="metadata"><source src="${esc(rc.wav)}" type="audio/wav" /></audio>
          </div>
        `).join("")}
      </details>` : "";

    const zhBlock = (ep.variants && ep.variants.length) ? `
      <div class="audio-card zh">
        <div class="audio-head">
          <span class="audio-title">2. Chinese TTS Engine Bake-Off (Same DeepSeek Script)</span>
          <span class="btn-row">
            ${[1.0, 1.25, 1.5].map((r) => `<button class="pill-btn ${playbackRate === r ? "active" : ""}" data-rate="${r}" type="button">${r}&times;</button>`).join("")}
          </span>
        </div>
        <div class="variants-wrap">
          ${ep.variants.map((v, vIdx) => {
            const sampleId = `${ep.id}::v${vIdx}`;
            const pId = `player-${ep.id}-v${vIdx}`;
            const titleTxt = blindMode ? `Blind Candidate #${vIdx + 1}` : v.name;
            const badgeTxt = blindMode ? "Blind A/B" : v.badge;
            const badgeCls = blindMode ? "" : (v.badge_cls || "");
            const cardCls = blindMode ? "" : (v.style || "");
            const statsTxt = blindMode ? "Model identity & metrics hidden in Blind Mode" : v.stats;
            return `
            <div class="variant-card ${esc(cardCls)}">
              <div class="variant-head">
                <span class="variant-name">${esc(titleTxt)}</span>
                <span class="badge ${esc(badgeCls)}">${esc(badgeTxt)}</span>
              </div>
              <audio id="${esc(pId)}" controls preload="metadata">
                <source src="${esc(v.audio)}" type="${esc(v.mime || "audio/mpeg")}" />
              </audio>
              <div class="variant-stats">
                <span>${esc(statsTxt)}</span>
                ${blindMode ? "" : `<span>${v.wav ? `<a class="dl-link" href="${esc(v.wav)}" download>WAV</a> &middot; ` : ""}<a class="dl-link" href="${esc(v.audio)}" download>MP3</a></span>`}
              </div>
              ${Scorer ? Scorer.renderAudioBox(sampleId, pId) : ""}
            </div>`;
          }).join("")}
        </div>
      </div>` : `
      <div class="audio-card zh">
        <div class="audio-head">
          <span class="audio-title">2. Translated Chinese Podcast</span>
          <div class="btn-row">
            ${hasMusicToggle ? `
              <button class="pill-btn ${activeMix === "music" ? "active" : ""}" data-mix="music" type="button">With Music</button>
              <button class="pill-btn ${activeMix === "dry" ? "active" : ""}" data-mix="dry" type="button">No Music (Dry)</button>
            ` : `<span class="badge teal">v1.4 VoxCPM2</span>`}
            <button class="pill-btn ${zhFormat === "mp3" ? "active" : ""}" data-fmt="mp3" type="button">MP3 (${fmtDur(ep.zh_mp3_dur)})</button>
            ${curZhWav ? `<button class="pill-btn ${zhFormat === "wav" ? "active" : ""}" data-fmt="wav" type="button">WAV (${fmtDur(ep.zh_wav_dur)})</button>` : ""}
          </div>
        </div>
        <audio id="zh-player" controls preload="metadata">
          <source src="${esc(zhSrc)}" type="${zhMime}" />
        </audio>
        <div class="audio-meta">
          <span>${esc(mixLabel)} &middot; ${esc(zhFormat === "wav" ? "24 kHz WAV" : "128k MP3")}</span>
          <span class="btn-row">
            ${[1.0, 1.25, 1.5].map((r) => `<button class="pill-btn ${playbackRate === r ? "active" : ""}" data-rate="${r}" type="button">${r}&times;</button>`).join("")}
            ${curZhWav ? `<a class="dl-link" href="${esc(curZhWav)}" download>WAV</a>` : ""}
            <a class="dl-link" href="${esc(curZhMp3)}" download>MP3</a>
          </span>
        </div>
        ${renderKeypointBar(ep, "zh", "zh-player", zhDur, spkColorMap, spkNumMap)}
        ${(evalMode && Scorer) ? Scorer.renderAudioBox(`${ep.id}::main`, "zh-player") : ""}
      </div>`;

    const enSrc = ep.en_mp3 || ep.en_wav;
    const enMime = ep.en_mp3 ? "audio/mpeg" : "audio/wav";
    const enExt = ep.en_mp3 ? "128k MP3" : "24 kHz WAV";

    viewEl.innerHTML = `
      <aside class="card">
        <div class="cover-box"><img src="${esc(ep.cover)}" alt="${esc(ep.zh_title)}" /></div>

        <div class="audio-card">
          <div class="audio-head">
            <span class="audio-title">1. Initial English Audio</span>
            <span class="badge">${fmtDur(ep.en_wav_dur)} &middot; ${enExt}</span>
          </div>
          <audio id="en-player" controls preload="metadata">
            <source src="${esc(enSrc)}" type="${enMime}" />
          </audio>
          <div class="audio-meta">
            <span>Original English speakers (click any speaker block to A/B)</span>
            <a class="dl-link" href="${esc(enSrc)}" download>Download ${ep.en_mp3 ? "MP3" : "WAV"}</a>
          </div>
          ${renderKeypointBar(ep, "en", "en-player", ep.en_wav_dur, spkColorMap, spkNumMap)}
        </div>

        ${refBlock}
        ${zhBlock}
        ${fullBlock}

        <div class="metrics-box">
          <div><strong>Domain:</strong> ${esc(ep.domain)}</div>
          <div><strong>TTFA:</strong> ${esc(ep.metrics.ttfa)} &middot; <strong>Mode:</strong> ${esc(ep.metrics.mode)}</div>
          <div><strong>Structure:</strong> ${esc(ep.metrics.turns)}</div>
          <div><strong>Highlights:</strong> ${esc(ep.metrics.notes)}</div>
        </div>
      </aside>

      <section class="card">
        <div class="tr-header">
          <div>
            <div class="btn-row" style="margin-bottom:6px;">
              <span class="badge">${esc(ep.badge)}</span>
              ${ep.speakers.map((s) => `<span class="spk-pill" style="background:${spkColorMap[s]}15;color:${spkColorMap[s]};border-color:${spkColorMap[s]}40;"><span class="dot" style="background:${spkColorMap[s]};"></span>${esc(s)}</span>`).join("")}
            </div>
            <h2 class="ep-zh">${esc(ep.zh_title)}</h2>
            <div class="ep-en">${esc(ep.en_title)}</div>
          </div>
          <div class="btn-row">
            <button class="pill-btn ${transcriptLayout === "side" ? "active" : ""}" data-layout="side" type="button">Side-by-Side</button>
            <button class="pill-btn ${transcriptLayout === "stacked" ? "active" : ""}" data-layout="stacked" type="button">Stacked</button>
          </div>
        </div>
        ${(evalMode && Scorer) ? Scorer.renderEpisodeBox(ep.id) : ""}
        <div class="turns">${turnsHtml}</div>
      </section>
    `;

    function reRenderPreservingZhTime(mutateFn) {
      const oldP = document.getElementById("zh-player");
      const savedT = oldP ? (oldP.currentTime || 0) : 0;
      const wasPlaying = Boolean(oldP && !oldP.paused);
      mutateFn();
      renderEpisode();
      const newP = document.getElementById("zh-player");
      if (newP && savedT > 0) {
        const restore = () => { newP.currentTime = savedT; if (wasPlaying) newP.play().catch(() => {}); };
        if (newP.readyState >= 1) restore();
        else { newP.addEventListener("loadedmetadata", restore, { once: true }); newP.load(); }
      }
    }
    viewEl.querySelectorAll("[data-mix]").forEach((b) => {
      b.addEventListener("click", () => reRenderPreservingZhTime(() => { zhMix = b.dataset.mix; }));
    });
    viewEl.querySelectorAll("[data-fmt]").forEach((b) => {
      b.addEventListener("click", () => reRenderPreservingZhTime(() => { zhFormat = b.dataset.fmt; }));
    });
    viewEl.querySelectorAll("[data-rate]").forEach((b) => {
      b.addEventListener("click", () => {
        playbackRate = parseFloat(b.dataset.rate);
        viewEl.querySelectorAll("audio").forEach((p) => { p.playbackRate = playbackRate; });
        viewEl.querySelectorAll("[data-rate]").forEach((x) => x.classList.toggle("active", parseFloat(x.dataset.rate) === playbackRate));
      });
    });
    viewEl.querySelectorAll("[data-layout]").forEach((b) => {
      b.addEventListener("click", () => { transcriptLayout = b.dataset.layout; renderEpisode(); });
    });
    bindAudioExclusivity();
    bindKeypointTimelines(ep, spkColorMap, spkNumMap);
    if (Scorer) Scorer.bindScoreControls(viewEl, updateProgress);
    updateProgress();
  }

  function bindKeypointTimelines(ep, spkColorMap, spkNumMap) {
    function seekAndPlay(playerId, sec) {
      const p = document.getElementById(playerId);
      if (!p) return;
      const go = () => { p.currentTime = Math.max(0, sec); p.play().catch(() => {}); };
      if (p.readyState >= 1) go();
      else { p.addEventListener("loadedmetadata", go, { once: true }); p.load(); }
    }
    function findTurnAt(kind, sec) {
      const sKey = `${kind}_start`, eKey = `${kind}_end`;
      const timed = (ep.turns || []).filter((t) => typeof t[sKey] === "number" && typeof t[eKey] === "number");
      if (!timed.length) return null;
      let hit = timed[0];
      for (const t of timed) {
        if (sec >= t[sKey] - 0.12) hit = t;
      }
      return hit;
    }
    viewEl.querySelectorAll("[data-seek-player]").forEach((btn) => {
      btn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        const pId = btn.dataset.seekPlayer;
        const spkName = btn.dataset.spkCycle;
        if (spkName) {
          const wrap = btn.closest("[data-kp-wrap]");
          const kind = wrap ? wrap.dataset.kpKind : "zh";
          const sKey = `${kind}_start`;
          const p = document.getElementById(pId);
          const cur = p ? (p.currentTime || 0) : 0;
          const spkTurns = (ep.turns || []).filter((t) => t.speaker === spkName && typeof t[sKey] === "number");
          if (spkTurns.length) {
            const nextT = spkTurns.find((t) => t[sKey] > cur + 0.6) || spkTurns[0];
            seekAndPlay(pId, nextT[sKey]);
            return;
          }
        }
        seekAndPlay(pId, parseFloat(btn.dataset.seek) || 0);
      });
    });
    viewEl.querySelectorAll("[data-kp-track]").forEach((track) => {
      const pId = track.dataset.kpTrack;
      const kind = track.dataset.kpKind || "zh";
      const tipEl = track.querySelector(`[data-kp-tip="${pId}"]`);
      const getFrac = (ev) => {
        const rect = track.getBoundingClientRect();
        return Math.max(0, Math.min(1, (ev.clientX - rect.left) / Math.max(1, rect.width)));
      };
      track.addEventListener("click", (ev) => {
        if (ev.target.closest(".kp-pin")) return;
        const frac = getFrac(ev);
        const p = document.getElementById(pId);
        const dur = (p && isFinite(p.duration) && p.duration > 0) ? p.duration : parseFloat(track.dataset.kpDur) || 1;
        seekAndPlay(pId, frac * dur);
      });
      if (tipEl) {
        track.addEventListener("mousemove", (ev) => {
          const frac = getFrac(ev);
          const p = document.getElementById(pId);
          const dur = (p && isFinite(p.duration) && p.duration > 0) ? p.duration : parseFloat(track.dataset.kpDur) || 1;
          const sec = frac * dur;
          const t = findTurnAt(kind, sec);
          if (!t) return;
          const col = spkColorMap[t.speaker] || "#2563eb";
          const sNum = spkNumMap[t.speaker] || 1;
          tipEl.style.left = `${Math.max(12, Math.min(88, frac * 100)).toFixed(1)}%`;
          tipEl.innerHTML = `<span class="dot" style="background:${col};"></span>S${sNum} ${esc(t.speaker)} · T${t.idx} · ${fmtDur(sec)}`;
          tipEl.classList.add("show");
        });
        track.addEventListener("mouseleave", () => tipEl.classList.remove("show"));
      }
    });
    viewEl.querySelectorAll("[data-kp-wrap]").forEach((wrap) => {
      const pId = wrap.dataset.kpWrap;
      const kind = wrap.dataset.kpKind;
      const p = document.getElementById(pId);
      const head = wrap.querySelector(`[data-kp-head="${pId}"]`);
      const prog = wrap.querySelector(`[data-kp-prog="${pId}"]`);
      const nowLbl = wrap.querySelector(`[data-kp-now="${pId}"]`);
      const timeLbl = wrap.querySelector(`[data-kp-time="${pId}"]`);
      if (!p) return;
      const totalTurns = (ep.turns || []).length;
      const sync = () => {
        const dur = (isFinite(p.duration) && p.duration > 0) ? p.duration : parseFloat(wrap.dataset.kpDur) || 1;
        const cur = p.currentTime || 0;
        const pct = Math.max(0, Math.min(100, (cur / dur) * 100));
        if (head) head.style.left = `${pct.toFixed(2)}%`;
        if (prog) prog.style.width = `${pct.toFixed(2)}%`;
        if (timeLbl) timeLbl.textContent = `${fmtDur(cur)} / ${fmtDur(dur)}`;
        const active = findTurnAt(kind, cur);
        wrap.querySelectorAll("[data-kp-turn]").forEach((el) => {
          el.classList.toggle("active", Boolean(active && parseInt(el.dataset.kpTurn, 10) === active.idx));
        });
        if (!p.paused) {
          viewEl.querySelectorAll("[data-turn-row]").forEach((row) => {
            row.classList.toggle("playing", Boolean(active && parseInt(row.dataset.turnRow, 10) === active.idx));
          });
        }
        if (nowLbl && active) {
          const col = spkColorMap[active.speaker] || "#2563eb";
          const sNum = spkNumMap[active.speaker] || 1;
          nowLbl.style.background = `${col}18`;
          nowLbl.style.color = col;
          nowLbl.style.borderColor = `${col}66`;
          nowLbl.innerHTML = `<span class="dot" style="background:${col};"></span>S${sNum} · ${esc(active.speaker)} (Turn ${active.idx}/${totalTurns})`;
        }
      };
      p.addEventListener("timeupdate", sync);
      p.addEventListener("seeked", sync);
      p.addEventListener("play", sync);
      p.addEventListener("loadedmetadata", sync);
    });
  }

  if (evalToggleBtn) {
    evalToggleBtn.addEventListener("click", () => {
      evalMode = !evalMode;
      evalToggleBtn.textContent = evalMode ? "Evaluation Mode: ON" : "Evaluation Mode: OFF";
      evalToggleBtn.classList.toggle("active", evalMode);
      renderEpisode();
    });
  }
  function openBoard() {
    if (!Scorer || !boardModal || !boardBody) return;
    Scorer.renderScoreboard(boardBody, episodes, () => { openBoard(); renderEpisode(); });
    boardModal.classList.remove("hidden");
  }
  if (boardBtn) boardBtn.addEventListener("click", openBoard);
  if (closeBoardBtn) closeBoardBtn.addEventListener("click", () => boardModal.classList.add("hidden"));
  if (boardModal) boardModal.addEventListener("click", (e) => { if (e.target === boardModal) boardModal.classList.add("hidden"); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && boardModal) boardModal.classList.add("hidden"); });

  renderTabs();
  renderEpisode();
})();
