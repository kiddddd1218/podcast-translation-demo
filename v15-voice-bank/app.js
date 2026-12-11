(() => {
  const DATA = window.VOICE_BANK_DATA;
  const STORE_KEY = "v15_voice_bank_decisions_v1";
  const SLOT_LABELS = {
    host_m: "Host Male (男主播)",
    host_f: "Host Female (女主播)",
    guest_m: "Guest Male (男嘉宾)",
    guest_f: "Guest Female (女嘉宾)",
  };

  let state = {
    primaryTier: "",
    slotWinner: {},   // donor_id -> tier_id
    cardStatus: {},   // `${tier_id}::${donor_id}` -> "keep" | "replace"
    notes: {},        // `${tier_id}::${donor_id}` -> string
  };
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
    if (saved) state = { ...state, ...saved };
  } catch (_) {}

  let ui = { mode: "compare", catId: DATA.taxonomy.categories[0].category_id, slotFilter: "all", singleTier: DATA.tiers[0]?.tier_id || "", rate: 1.0 };

  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  function save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (_) {} updateKpis(); }
  function toast(msg) { const t = $("toast"); t.textContent = msg; setTimeout(() => { if (t.textContent === msg) t.textContent = ""; }, 3200); }

  function bindAudioExclusivity(root) {
    root.querySelectorAll("audio").forEach((el) => {
      el.playbackRate = ui.rate;
      el.addEventListener("play", () => {
        document.querySelectorAll("audio").forEach((o) => { if (o !== el && !o.paused) o.pause(); });
      });
    });
  }

  function updateKpis() {
    const total = DATA.tiers.reduce((acc, t) => acc + Object.keys(t.donors || {}).length, 0);
    $("kpi-total").innerHTML = `Assets: <strong>${total}</strong> (${DATA.tiers.length} tiers)`;
    $("kpi-picked").innerHTML = `Slot Winners Picked: <strong>${Object.keys(state.slotWinner).length} / 40</strong>`;
    const pt = DATA.tiers.find((t) => t.tier_id === state.primaryTier);
    $("kpi-primary").innerHTML = `Primary Tier: <strong>${pt ? esc(pt.tier_id) : "Undecided"}</strong>`;
  }

  function renderTierGrid() {
    const el = $("tier-grid");
    el.innerHTML = DATA.tiers.map((t) => {
      const s = t.summary || {};
      const licBadge = t.commercial_cleared
        ? `<span class="badge good">Commercial-Clean</span>`
        : t.firewall_required
          ? `<span class="badge bad">Firewall cos&le;0.78</span>`
          : `<span class="badge warn">Research NC Only</span>`;
      const vBadge = t.verdict === "PASS" ? `<span class="badge good">GATE PASS</span>` : `<span class="badge warn">${esc(t.verdict)}</span>`;
      const isPick = state.primaryTier === t.tier_id;
      return `
        <div class="tcard ${isPick ? "primary-pick" : ""}" data-tier="${esc(t.tier_id)}">
          <div class="tcard-top">
            <div class="tcard-title">${esc(t.label)}</div>
            ${vBadge}
          </div>
          <div class="tcard-meta">${esc(t.license)}</div>
          <div class="metrics">
            ${licBadge}
            <span class="badge">Donors ${s.donors_count ?? 0}/40</span>
            <span class="badge ${(s.mean_pesq ?? 0) >= 3.75 ? "good" : "warn"}">PESQ ${s.mean_pesq ?? "-"} (min ${s.min_pesq ?? "-"})</span>
            <span class="badge ${(s.mean_sisdr ?? 0) >= 24 ? "good" : "warn"}">SDR ${s.mean_sisdr ?? "-"} dB</span>
            <span class="badge ${(s.max_pair_cos ?? 1) <= 0.70 ? "good" : "bad"}">MaxCos ${s.max_pair_cos ?? "-"}</span>
            <span class="badge purple">CAM++ &middot; Qwen3 &middot; VoxCPM2</span>
          </div>
        </div>`;
    }).join("");
    el.querySelectorAll(".tcard").forEach((card) => {
      card.addEventListener("click", () => {
        const tid = card.dataset.tier;
        state.primaryTier = state.primaryTier === tid ? "" : tid;
        if (ui.mode === "matrix") ui.singleTier = tid;
        save();
        renderTierGrid();
        if (ui.mode === "matrix") renderStage();
        toast(state.primaryTier ? `Primary tier set to ${tid}` : "Cleared primary tier selection");
      });
    });
  }

  function renderCatTabs() {
    const el = $("cat-tabs");
    el.innerHTML = DATA.taxonomy.categories.map((c, idx) => {
      const picked = DATA.taxonomy.slots.filter((sl) => state.slotWinner[`${c.category_id}__${sl}`]).length;
      return `
        <button class="tab ${ui.catId === c.category_id ? "active" : ""}" data-cat="${esc(c.category_id)}" type="button">
          <strong>${idx + 1}. ${esc(c.name_zh)}</strong>
          <small>${esc(c.category_id)} &middot; ${picked}/4 picked</small>
        </button>`;
    }).join("");
    el.querySelectorAll(".tab").forEach((btn) => {
      btn.addEventListener("click", () => { ui.catId = btn.dataset.cat; renderCatTabs(); renderStage(); });
    });
  }

  function renderFilterBar() {
    const el = $("filter-bar");
    if (ui.mode === "compare") {
      const opts = [["all", "All 4 Slots"], ["host_m", "host_m"], ["host_f", "host_f"], ["guest_m", "guest_m"], ["guest_f", "guest_f"]];
      el.innerHTML = `<span>Slot filter:</span>` + opts.map(([k, lbl]) =>
        `<button class="pill ${ui.slotFilter === k ? "active" : ""}" data-slot="${k}" type="button">${lbl}</button>`
      ).join("");
      el.querySelectorAll(".pill").forEach((b) => b.addEventListener("click", () => { ui.slotFilter = b.dataset.slot; renderFilterBar(); renderStage(); }));
    } else {
      el.innerHTML = `<span>Inspect tier:</span>` + DATA.tiers.map((t) =>
        `<button class="pill ${ui.singleTier === t.tier_id ? "active" : ""}" data-st="${esc(t.tier_id)}" type="button">${esc(t.tier_id)}</button>`
      ).join("");
      el.querySelectorAll(".pill").forEach((b) => b.addEventListener("click", () => { ui.singleTier = b.dataset.st; renderFilterBar(); renderStage(); }));
    }
  }

  function donorCardHtml(tier, d, catSpec) {
    const key = `${tier.tier_id}::${d.donor_id}`;
    const isWin = state.slotWinner[d.donor_id] === tier.tier_id;
    const st = state.cardStatus[key] || "";
    const note = state.notes[key] || "";
    const [f0Lo, f0Hi] = d.gender === "M" ? catSpec.f0_m_hz : catSpec.f0_f_hz;
    const f0In = d.f0_median_hz >= f0Lo && d.f0_median_hz <= f0Hi;
    const tx = d.transcript_zh ? `<div class="vtext">${esc(d.transcript_zh)}</div>` : "";
    const cp = d.control_prompt ? `<details><summary>Voice-Design Prompt</summary><div class="vtext" style="margin-top:4px">${esc(d.control_prompt)}</div></details>` : "";
    return `
      <div class="vcard ${isWin ? "winner" : ""} ${st === "replace" ? "rejected" : ""}" data-tier="${esc(tier.tier_id)}" data-donor="${esc(d.donor_id)}">
        <div class="vhead">
          <div>
            <div class="vtitle">${esc(tier.label.split("·")[0].trim())} &middot; ${esc(d.source_name || d.source_id)}</div>
            <div class="vsub">${esc(d.provenance || "")}</div>
          </div>
          <span class="badge ${d.gate_pass ? "good" : "warn"}">${d.gate_pass ? "PASS" : "CHECK"}</span>
        </div>
        <audio controls preload="none" src="${esc(d.audio_rel)}"></audio>
        <div class="metrics">
          <span class="badge ${f0In ? "good" : "warn"}">F0 ${d.f0_median_hz} Hz</span>
          <span class="badge ${(d.squim_pesq ?? 0) >= 3.8 ? "good" : ((d.squim_pesq ?? 0) >= 3.55 ? "" : "warn")}">PESQ ${d.squim_pesq}</span>
          <span class="badge ${(d.squim_sisdr ?? 0) >= 24 ? "good" : ((d.squim_sisdr ?? 0) >= 20 ? "" : "warn")}">SDR ${d.squim_sisdr} dB</span>
          <span class="badge">CPP ${d.cpp}</span>
          <span class="badge">${d.duration_sec}s</span>
        </div>
        ${tx}${cp}
        <div class="vacts">
          <button class="vbtn ${isWin ? "win-on" : ""}" data-act="win" type="button">${isWin ? "★ Slot Winner" : "☆ Pick Winner"}</button>
          <button class="vbtn ${st === "keep" ? "keep-on" : ""}" data-act="keep" type="button">✓ Keep</button>
          <button class="vbtn ${st === "replace" ? "rej-on" : ""}" data-act="replace" type="button">✗ Replace</button>
        </div>
        <input class="note-in" data-note="${esc(key)}" placeholder="Notes (timbre, accent, energy...)" value="${esc(note)}" />
      </div>`;
  }

  function renderStage() {
    const stage = $("stage");
    const cat = DATA.taxonomy.categories.find((c) => c.category_id === ui.catId);
    let html = `
      <div class="cat-banner">
        <strong>${esc(cat.name_zh)} (${esc(cat.name_en)})</strong> &middot;
        Benchmarks: <code>${esc((cat.benchmarks || []).join(" / "))}</code><br/>
        <span style="color:var(--muted)">
          Target M: <code>${cat.f0_m_hz[0]}–${cat.f0_m_hz[1]} Hz</code> (${esc(cat.style_m)}) &nbsp;|&nbsp;
          Target F: <code>${cat.f0_f_hz[0]}–${cat.f0_f_hz[1]} Hz</code> (${esc(cat.style_f)})
        </span>
      </div>`;

    if (ui.mode === "compare") {
      const slots = ui.slotFilter === "all" ? DATA.taxonomy.slots : [ui.slotFilter];
      html += slots.map((sl) => {
        const did = `${cat.category_id}__${sl}`;
        const cards = DATA.tiers.map((t) => t.donors[did] ? donorCardHtml(t, t.donors[did], cat) : "").join("");
        return `<div class="slot-block"><div class="slot-head"><h3>${SLOT_LABELS[sl]} <code>${did}</code></h3></div><div class="slot-grid">${cards}</div></div>`;
      }).join("");
    } else {
      const t = DATA.tiers.find((x) => x.tier_id === ui.singleTier) || DATA.tiers[0];
      const cards = DATA.taxonomy.slots.map((sl) => {
        const did = `${cat.category_id}__${sl}`;
        return t && t.donors[did] ? donorCardHtml(t, t.donors[did], cat) : "";
      }).join("");
      html += `<div class="slot-grid">${cards}</div>`;
    }
    stage.innerHTML = html;
    bindAudioExclusivity(stage);
    stage.querySelectorAll(".vcard").forEach((card) => {
      const tid = card.dataset.tier, did = card.dataset.donor, key = `${tid}::${did}`;
      card.querySelectorAll("[data-act]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const act = btn.dataset.act;
          if (act === "win") state.slotWinner[did] = state.slotWinner[did] === tid ? undefined : tid;
          else state.cardStatus[key] = state.cardStatus[key] === act ? "" : act;
          if (!state.slotWinner[did]) delete state.slotWinner[did];
          save(); renderCatTabs(); renderStage();
        });
      });
      const inp = card.querySelector(".note-in");
      if (inp) inp.addEventListener("input", () => { state.notes[key] = inp.value; save(); });
    });
  }

  $("mode-compare").addEventListener("click", () => { ui.mode = "compare"; $("mode-compare").classList.add("active"); $("mode-matrix").classList.remove("active"); renderFilterBar(); renderStage(); });
  $("mode-matrix").addEventListener("click", () => { ui.mode = "matrix"; $("mode-matrix").classList.add("active"); $("mode-compare").classList.remove("active"); renderFilterBar(); renderStage(); });
  document.querySelectorAll("[data-rate]").forEach((b) => b.addEventListener("click", () => {
    ui.rate = parseFloat(b.dataset.rate);
    document.querySelectorAll("[data-rate]").forEach((x) => x.classList.toggle("active", x === b));
    document.querySelectorAll("audio").forEach((a) => { a.playbackRate = ui.rate; });
  }));
  $("btn-export").addEventListener("click", () => {
    const payload = JSON.stringify({ version: "v1.5_milestone1_decision", exported_at: new Date().toISOString(), ...state }, null, 2);
    navigator.clipboard?.writeText(payload).catch(() => {});
    const blob = new Blob([payload], { type: "application/json" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "v15_voice_bank_decision.json"; a.click();
    toast("Copied & downloaded v15_voice_bank_decision.json!");
  });
  $("btn-reset").addEventListener("click", () => {
    if (!confirm("Reset all saved voice bank decisions?")) return;
    state = { primaryTier: "", slotWinner: {}, cardStatus: {}, notes: {} };
    save(); renderTierGrid(); renderCatTabs(); renderStage();
    toast("Decisions reset.");
  });

  updateKpis(); renderTierGrid(); renderCatTabs(); renderFilterBar(); renderStage();
})();
