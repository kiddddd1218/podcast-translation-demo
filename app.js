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

  const SPK_COLORS = ["#2563eb", "#0f766e", "#9333ea", "#d97706", "#e11d48", "#0284c7"];
  let currentId = episodes[0] ? episodes[0].id : null;
  let zhFormat = "wav"; // default to WAV per supervisor preference
  let playbackRate = 1.0;
  let transcriptLayout = "side"; // side | stacked
  let evalMode = false;
  let blindMode = false;

  function updateProgress() {
    if (!progressEl) return;
    if (!evalMode || !Scorer) {
      progressEl.textContent = `${episodes.length} categories ready · v1.2 pipeline`;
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
          <div class="tab-title">${idx + 1}. ${esc(ep.zh_title)}</div>
          <div class="tab-sub">${esc(ep.badge)} &middot; ${esc(ep.en_title)}</div>
          <div class="tab-sub">${esc(ep.speakers.length)} speakers &middot; ${fmtDur(ep.zh_mp3_dur)}</div>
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

  function renderEpisode() {
    const ep = episodes.find((e) => e.id === currentId);
    if (!ep) return;
    const spkColorMap = {};
    ep.speakers.forEach((s, i) => { spkColorMap[s] = SPK_COLORS[i % SPK_COLORS.length]; });

    const zhSrc = zhFormat === "wav" ? ep.zh_wav : ep.zh_mp3;
    const zhMime = zhFormat === "wav" ? "audio/wav" : "audio/mpeg";
    const zhDur = zhFormat === "wav" ? ep.zh_wav_dur : ep.zh_mp3_dur;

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
      return `
        <div class="turn-row ${transcriptLayout}">
          <div class="turn-head">
            <span class="spk-pill" style="background:${col}18;color:${col};border-color:${col}44;">
              <span class="dot" style="background:${col};"></span>
              Turn ${t.idx} &middot; ${esc(t.speaker)}
            </span>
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
            <button class="pill-btn ${zhFormat === "wav" ? "active" : ""}" data-fmt="wav" type="button">WAV (${fmtDur(ep.zh_wav_dur)})</button>
            <button class="pill-btn ${zhFormat === "mp3" ? "active" : ""}" data-fmt="mp3" type="button">MP3 (${fmtDur(ep.zh_mp3_dur)})</button>
          </div>
        </div>
        <audio id="zh-player" controls preload="metadata">
          <source src="${esc(zhSrc)}" type="${zhMime}" />
        </audio>
        <div class="audio-meta">
          <span>${esc(zhFormat === "wav" ? ep.wav_note : "Full streamed 128 kb/s CBR MP3")}</span>
          <span class="btn-row">
            ${[1.0, 1.25, 1.5].map((r) => `<button class="pill-btn ${playbackRate === r ? "active" : ""}" data-rate="${r}" type="button">${r}&times;</button>`).join("")}
            <a class="dl-link" href="${esc(ep.zh_wav)}" download>WAV</a>
            <a class="dl-link" href="${esc(ep.zh_mp3)}" download>MP3</a>
          </span>
        </div>
        ${(evalMode && Scorer) ? Scorer.renderAudioBox(`${ep.id}::main`, "zh-player") : ""}
      </div>`;

    viewEl.innerHTML = `
      <aside class="card">
        <div class="cover-box"><img src="${esc(ep.cover)}" alt="${esc(ep.zh_title)}" /></div>

        <div class="audio-card">
          <div class="audio-head">
            <span class="audio-title">1. Initial English Audio (WAV)</span>
            <span class="badge">${fmtDur(ep.en_wav_dur)} &middot; 24 kHz WAV</span>
          </div>
          <audio controls preload="metadata">
            <source src="${esc(ep.en_wav)}" type="audio/wav" />
          </audio>
          <div class="audio-meta">
            <span>Original English podcast speakers (A/B voice reference)</span>
            <a class="dl-link" href="${esc(ep.en_wav)}" download>Download WAV</a>
          </div>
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

    viewEl.querySelectorAll("[data-fmt]").forEach((b) => {
      b.addEventListener("click", () => { zhFormat = b.dataset.fmt; renderEpisode(); });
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
    if (Scorer) Scorer.bindScoreControls(viewEl, updateProgress);
    updateProgress();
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
