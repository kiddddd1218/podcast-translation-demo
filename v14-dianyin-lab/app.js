(function () {
  const D = window.LAB_DATA;
  if (!D) return;
  let curSpk = D.speakers[0].id;
  let curEp = D.episodes[0].id;
  let rate = 1.0;
  let mixMode = "music";

  const esc = (s) => String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const bindAudio = (root) => {
    const all = Array.from(document.querySelectorAll("audio"));
    root.querySelectorAll("audio").forEach((a) => {
      a.playbackRate = rate;
      a.addEventListener("play", () => all.forEach((o) => { if (o !== a && !o.paused) o.pause(); }));
    });
    root.querySelectorAll("[data-seek]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const el = document.getElementById(btn.dataset.target);
        if (!el) return;
        el.currentTime = Number(btn.dataset.seek);
        el.playbackRate = rate;
        el.play();
      });
    });
  };

  document.getElementById("hero-kpis").innerHTML = D.hero_kpis.map((k) => `<div class="kpi">${k}</div>`).join("");
  document.getElementById("verdict-grid").innerHTML = D.verdicts.map((v) => `
    <div class="vcard ${esc(v.cls || "")}">
      <div class="ahead"><h3>${esc(v.title)}</h3><span class="badge ${esc(v.bcls || "")}">${esc(v.badge)}</span></div>
      <p class="note">${v.body}</p>
    </div>`).join("");

  function renderSpkTabs() {
    const el = document.getElementById("spk-tabs");
    el.innerHTML = D.speakers.map((s) => `
      <button class="tab ${s.id === curSpk ? "active" : ""}" data-spk="${esc(s.id)}" type="button">
        <strong>${esc(s.name)}</strong><small>${esc(s.role)}</small>
      </button>`).join("");
    el.querySelectorAll(".tab").forEach((b) => b.addEventListener("click", () => { curSpk = b.dataset.spk; renderSpkTabs(); renderSpk(); }));
  }

  function renderSpk() {
    const s = D.speakers.find((x) => x.id === curSpk);
    const el = document.getElementById("spk-view");
    el.innerHTML = `
      <div class="ref-strip">
        <div class="ahead"><strong>Original English Voice Reference &middot; ${esc(s.name)}</strong><span class="badge">${esc(s.ref_meta)}</span></div>
        <audio controls preload="metadata" style="margin-top:8px"><source src="${esc(s.ref_mp3)}" type="audio/mpeg" /></audio>
        <p class="ref-text"><strong>Chinese Test Script:</strong> ${esc(s.text)}</p>
      </div>
      <div class="cards">
        ${s.clips.map((c) => `
          <div class="acard ${esc(c.cls || "")}">
            <div class="ahead"><span class="atitle">${esc(c.label)}</span><span class="badge ${esc(c.bcls || "")}">${esc(c.badge)}</span></div>
            <audio controls preload="metadata"><source src="${esc(c.mp3)}" type="audio/mpeg" /></audio>
            <div class="meta">${c.metrics.map((m) => `<span>${esc(m)}</span>`).join("")}</div>
            <p class="note">${esc(c.note)}</p>
          </div>`).join("")}
      </div>`;
    bindAudio(el);
  }

  function renderEpTabs() {
    const el = document.getElementById("ep-tabs");
    el.innerHTML = D.episodes.map((e) => `
      <button class="tab ${e.id === curEp ? "active" : ""}" data-ep="${esc(e.id)}" type="button">
        <strong>${esc(e.title)}</strong><small>${esc(e.sub)}</small>
      </button>`).join("");
    el.querySelectorAll(".tab").forEach((b) => b.addEventListener("click", () => { curEp = b.dataset.ep; renderEpTabs(); renderEp(); }));
  }

  function renderEp() {
    const e = D.episodes.find((x) => x.id === curEp);
    const el = document.getElementById("ep-view");
    el.innerHTML = `
      <div class="ref-strip">
        <div class="ahead"><strong>Original English Excerpt &middot; ${esc(e.title)}</strong><span class="badge">${esc(e.en_meta)}</span></div>
        <audio controls preload="metadata" style="margin-top:8px"><source src="${esc(e.en_mp3)}" type="${e.en_mp3.endsWith(".wav") ? "audio/wav" : "audio/mpeg"}" /></audio>
      </div>
      <div class="cards">
        ${e.variants.map((v, idx) => {
          const pid = `ep-${e.id}-${idx}`;
          const src = (mixMode === "music" && v.music_mp3) ? v.music_mp3 : v.dry_mp3;
          const mTag = (mixMode === "music" && v.music_mp3) ? "With Music (HTDemucs)" : "Dry Voice";
          return `
          <div class="acard ${esc(v.cls || "")}">
            <div class="ahead"><span class="atitle">${esc(v.label)}</span><span class="badge ${esc(v.bcls || "")}">${esc(v.badge)}</span></div>
            <audio id="${pid}" controls preload="metadata"><source src="${esc(src)}" type="audio/mpeg" /></audio>
            <div class="meta"><span>Mix: ${mTag}</span>${v.metrics.map((m) => `<span>${esc(m)}</span>`).join("")}</div>
            <p class="note">${esc(v.note)}</p>
            ${v.jumps && v.jumps.length ? `<div class="jumps">${v.jumps.map((j) => `<button class="jump" type="button" data-target="${pid}" data-seek="${j.t}">&#9654; ${esc(j.label)}</button>`).join("")}</div>` : ""}
          </div>`;
        }).join("")}
      </div>`;
    bindAudio(el);
  }

  document.getElementById("cores-view").innerHTML = D.coresidency.map((c) => `
    <div class="vcard ${esc(c.cls || "")}" style="margin-bottom:12px">
      <div class="ahead"><h3>${esc(c.title)}</h3><span class="badge ${esc(c.bcls || "")}">${esc(c.badge)}</span></div>
      <table><thead><tr><th>Stage</th><th>Load / Run Time</th><th>Host RAM (cgroup v2)</th><th>Anon RAM</th><th>GPU VRAM</th><th>OOM</th></tr></thead>
      <tbody>${c.stages.map((s) => `<tr><td><code>${esc(s.stage)}</code></td><td>${s.dt_s}s</td><td>${s.ram_mb} MiB</td><td>${s.anon_mb} MiB</td><td>${s.vram_gb} GB</td><td>${s.oom}</td></tr>`).join("")}</tbody></table>
    </div>`).join("");

  document.getElementById("tracks-view").innerHTML = `
    <table><thead><tr><th>Track / Candidate</th><th>Deep-Voice 电音</th><th>Voice Identity (CAM++)</th><th>ASR CER</th><th>8 GiB Pod Fit</th><th>Verdict</th></tr></thead>
    <tbody>${D.track_table.map((r) => `<tr><td><strong>${esc(r.name)}</strong></td><td>${esc(r.dianyin)}</td><td>${esc(r.sim)}</td><td>${esc(r.cer)}</td><td>${esc(r.fit)}</td><td><span class="badge ${esc(r.bcls)}">${esc(r.verdict)}</span></td></tr>`).join("")}</tbody></table>
    <div class="vcard win" style="margin-top:14px"><h3>Recommended Morning Decision</h3><p class="note">${D.morning_rec}</p></div>`;

  document.querySelectorAll("[data-rate]").forEach((b) => b.addEventListener("click", () => {
    rate = Number(b.dataset.rate);
    document.querySelectorAll("[data-rate]").forEach((x) => x.classList.toggle("active", x === b));
    document.querySelectorAll("audio").forEach((a) => { a.playbackRate = rate; });
  }));
  document.querySelectorAll("[data-mix]").forEach((b) => b.addEventListener("click", () => {
    mixMode = b.dataset.mix;
    document.querySelectorAll("[data-mix]").forEach((x) => x.classList.toggle("active", x === b));
    renderEp();
  }));
  renderSpkTabs(); renderSpk(); renderEpTabs(); renderEp();
})();
