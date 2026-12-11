(() => {
  const DATA = window.MIX_LAB_DATA;
  const STORE_KEY = "v15_m2_mix_lab_v1";
  const TIER_SHORT = {
    tier_a_voxcpm2: "Tier A1 · VoxCPM2 Synth",
    tier_a_aishell3: "Tier A2 · AISHELL-3 Studio",
    tier_b_research: "Tier B · MagicData-RAMC (NC)",
    tier_c_podcast: "Tier C · Real Podcasts (FW<=0.78)",
  };
  const ARCH_LABEL = {
    arch_a: "Arch A · Qwen3-TTS SLERP",
    arch_b: "Arch B · Anchor -> VoxCPM2",
    v14_baseline: "v1.4 Direct Clone (Baseline)",
  };

  let state = { preferredConfig: "", showWinner: {}, notes: {} };
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
    if (saved) state = { ...state, ...saved };
  } catch (_) {}

  let ui = {
    tblArch: "all", tblTier: "all",
    view: "tiers", // "tiers" | "alphas"
    slug: DATA.shows[0].slug,
    arch: "arch_b",
    alpha: 0.35,
    tier: "tier_a_voxcpm2",
    rate: 1.0,
  };

  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  const fmt = (v, d = 3) => (v == null ? "-" : Number(v).toFixed(d));
  const aTag = (a) => `a${Math.round(a * 100)}`;
  const cfgId = (arch, tier, a) => `${arch}__${tier}__${aTag(a)}`;
  const cfgMap = Object.fromEntries(DATA.configs.map((c) => [c.config_id, c]));

  function save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (_) {} updateKpis(); }
  function toast(msg) { const t = $("toast"); t.textContent = msg; setTimeout(() => { if (t.textContent === msg) t.textContent = ""; }, 3000); }

  function bindAudio(root) {
    root.querySelectorAll("audio").forEach((el) => {
      el.playbackRate = ui.rate;
      el.addEventListener("play", () => {
        document.querySelectorAll("audio").forEach((o) => { if (o !== el && !o.paused) o.pause(); });
      });
    });
  }

  function updateKpis() {
    $("kpi-configs").innerHTML = `Configs: <strong>${DATA.configs.length}</strong> (32 mixed + v1.4)`;
    $("kpi-picked").innerHTML = `Show Winners: <strong>${Object.keys(state.showWinner).length} / ${DATA.shows.length}</strong>`;
    $("kpi-choice").innerHTML = `Preferred: <strong>${esc(state.preferredConfig || "Undecided")}</strong>`;
  }

  function renderTblFilters() {
    const el = $("tbl-filters");
    const archs = [["all", "All Arches"], ["arch_b", "Arch B (VoxCPM2)"], ["arch_a", "Arch A (Qwen3)"]];
    const tiers = [["all", "All Tiers"], ["tier_a_voxcpm2", "A1"], ["tier_a_aishell3", "A2"], ["tier_b_research", "B"], ["tier_c_podcast", "C"]];
    el.innerHTML =
      archs.map(([k, l]) => `<button class="pill ${ui.tblArch === k ? "active" : ""}" data-ta="${k}" type="button">${l}</button>`).join("") +
      `<span style="margin:0 4px;color:var(--border)">|</span>` +
      tiers.map(([k, l]) => `<button class="pill ${ui.tblTier === k ? "active" : ""}" data-tt="${k}" type="button">${l}</button>`).join("");
    el.querySelectorAll("[data-ta]").forEach((b) => b.addEventListener("click", () => { ui.tblArch = b.dataset.ta; renderTblFilters(); renderSummaryTable(); }));
    el.querySelectorAll("[data-tt]").forEach((b) => b.addEventListener("click", () => { ui.tblTier = b.dataset.tt; renderTblFilters(); renderSummaryTable(); }));
  }

  function renderSummaryTable() {
    const rows = DATA.configs.filter((c) => {
      if (c.arch === "v14_baseline") return true;
      if (ui.tblArch !== "all" && c.arch !== ui.tblArch) return false;
      if (ui.tblTier !== "all" && c.tier_id !== ui.tblTier) return false;
      return true;
    });
    const head = `<thead><tr><th>Config</th><th>Arch</th><th>Tier</th><th>&alpha;</th><th>PESQ</th><th>SI-SDR</th><th>CPP</th><th>CER</th><th>cos(EN)</th><th>cos(Donor)</th><th>MaxDonor</th><th>IntraSim</th><th>SpkSep</th><th>FW &le;0.78</th></tr></thead>`;
    const body = rows.map((c) => {
      const s = c.summary || {};
      const isBase = c.arch === "v14_baseline";
      const isSel = !isBase && c.arch === ui.arch && c.tier_id === ui.tier && Math.abs(c.alpha - ui.alpha) < 0.01;
      const pCls = (s.mean_pesq ?? 0) >= 3.85 ? "c-hi" : ((s.mean_pesq ?? 0) >= 3.60 ? "c-md" : "c-lo");
      const dCls = (s.mean_sisdr ?? 0) >= 24.5 ? "c-hi" : ((s.mean_sisdr ?? 0) >= 21 ? "c-md" : "c-lo");
      const cerCls = (s.mean_cer ?? 1) <= 0.04 ? "c-hi" : ((s.mean_cer ?? 1) <= 0.07 ? "c-md" : "c-lo");
      const fwOk = s.max_cos_donor != null && s.max_cos_donor <= 0.78;
      const fwTxt = s.fw_total_spks ? `${s.fw_pass_spks}/${s.fw_total_spks}` : "baseline";
      return `<tr class="${isBase ? "base-row" : ""} ${isSel ? "sel-row" : ""}" data-cid="${esc(c.config_id)}">
        <td><code>${esc(c.config_id)}</code></td>
        <td>${isBase ? "v1.4 Direct" : (c.arch === "arch_b" ? "Arch B" : "Arch A")}</td>
        <td>${esc(c.tier_id)}</td>
        <td>${fmt(c.alpha, 2)}</td>
        <td class="${pCls}">${fmt(s.mean_pesq, 3)}</td>
        <td class="${dCls}">${fmt(s.mean_sisdr, 1)}</td>
        <td>${fmt(s.mean_cpp, 3)}</td>
        <td class="${cerCls}">${s.mean_cer != null ? (s.mean_cer * 100).toFixed(1) + "%" : "-"}</td>
        <td>${fmt(s.mean_cos_en, 3)}</td>
        <td>${fmt(s.mean_cos_donor, 3)}</td>
        <td class="${isBase ? "" : (fwOk ? "c-hi" : "c-lo")}">${fmt(s.max_cos_donor, 3)}</td>
        <td>${fmt(s.mean_intra_sim, 3)}</td>
        <td>${fmt(s.mean_spk_sep, 3)}</td>
        <td class="${isBase ? "" : (s.fw_pass_spks === s.fw_total_spks ? "c-hi" : "c-md")}">${fwTxt}</td>
      </tr>`;
    }).join("");
    $("summary-table").innerHTML = head + `<tbody>${body}</tbody>`;
    $("summary-table").querySelectorAll("tbody tr").forEach((tr) => {
      tr.addEventListener("click", () => {
        const c = cfgMap[tr.dataset.cid];
        if (!c || c.arch === "v14_baseline") return;
        ui.arch = c.arch; ui.tier = c.tier_id; ui.alpha = c.alpha;
        renderSummaryTable(); renderCtrlBar(); renderStage();
        toast(`Loaded ${c.config_id} in audition stage`);
      });
    });
  }

  function renderShowTabs() {
    $("show-tabs").innerHTML = DATA.shows.map((sh, i) => {
      const win = state.showWinner[sh.slug];
      return `<button class="tab ${ui.slug === sh.slug ? "active" : ""}" data-slug="${esc(sh.slug)}" type="button">
        <strong>${i + 1}. ${esc(sh.show_name)}</strong>
        <small>${esc(sh.category_id)} &middot; ${Object.keys(sh.speakers).length} spk${win ? " &middot; ★" : ""}</small>
      </button>`;
    }).join("");
    $("show-tabs").querySelectorAll(".tab").forEach((b) => b.addEventListener("click", () => {
      ui.slug = b.dataset.slug; renderShowTabs(); renderRefStrip(); renderStage();
    }));
  }

  function renderCtrlBar() {
    const el = $("ctrl-bar");
    const archBtns = [["arch_b", "Arch B · Anchor -> VoxCPM2"], ["arch_a", "Arch A · Qwen3-TTS SLERP"]].map(([k, l]) =>
      `<button class="pill ${ui.arch === k ? "active" : ""}" data-a="${k}" type="button">${l}</button>`
    ).join("");
    let second = "";
    if (ui.view === "tiers") {
      second = `<span>&nbsp;|&nbsp; &alpha; weight (EN):</span>` + DATA.alphas.map((a) =>
        `<button class="pill ${Math.abs(ui.alpha - a) < 0.01 ? "active" : ""}" data-al="${a}" type="button">&alpha; = ${a.toFixed(2)}</button>`
      ).join("");
    } else {
      second = `<span>&nbsp;|&nbsp; Donor Tier:</span>` + DATA.tiers.map((t) =>
        `<button class="pill ${ui.tier === t ? "active" : ""}" data-tr="${t}" type="button">${esc(TIER_SHORT[t] || t)}</button>`
      ).join("");
    }
    el.innerHTML = `<span>Architecture:</span>${archBtns}${second}`;
    el.querySelectorAll("[data-a]").forEach((b) => b.addEventListener("click", () => { ui.arch = b.dataset.a; renderCtrlBar(); renderSummaryTable(); renderStage(); }));
    el.querySelectorAll("[data-al]").forEach((b) => b.addEventListener("click", () => { ui.alpha = parseFloat(b.dataset.al); renderCtrlBar(); renderSummaryTable(); renderStage(); }));
    el.querySelectorAll("[data-tr]").forEach((b) => b.addEventListener("click", () => { ui.tier = b.dataset.tr; renderCtrlBar(); renderSummaryTable(); renderStage(); }));
  }

  function renderRefStrip() {
    const sh = DATA.shows.find((x) => x.slug === ui.slug);
    const v14c = (cfgMap["v14_direct_clone"]?.clips || []).find((x) => x.slug === sh.slug) || {};
    const spkLine = Object.entries(sh.speakers || {}).map(([k, v]) => `<code>${esc(k)}</code> (${esc(v.gender)}, ${fmt(v.f0_hz, 0)} Hz)`).join(" &middot; ");
    const turnsHtml = `<div class="turn" style="color:var(--muted)">Speakers: ${spkLine}</div>` + sh.turns.map((t) => `<div class="turn"><strong>${esc(t.speaker)}</strong>: ${esc(t.zh)}</div>`).join("");
    $("ref-strip").innerHTML = `
      <div class="ref-box">
        <div class="ref-card">
          <div class="vtitle">Original English · ${esc(sh.show_name)}</div>
          <div class="vsub">${esc(sh.en_title)} &middot; Routed: <code>${esc(sh.category_id)}</code></div>
          <audio controls preload="none" src="${esc(sh.en_audio)}" style="margin-top:6px"></audio>
        </div>
        <div class="ref-card">
          <div class="vtitle">v1.4 Direct Clone Baseline (No Mixing, &alpha;=1.0)</div>
          <div class="metrics" style="margin:4px 0 6px">
            <span class="badge">PESQ ${fmt(v14c.pesq, 2)}</span>
            <span class="badge">SDR ${fmt(v14c.sisdr, 1)} dB</span>
            <span class="badge">CER ${v14c.cer != null ? (v14c.cer * 100).toFixed(1) + "%" : "-"}</span>
            <span class="badge purple">cos(EN) ${fmt(v14c.cos_en, 3)}</span>
          </div>
          <audio controls preload="none" src="${esc(sh.v14_audio)}"></audio>
        </div>
        <details style="grid-column: 1 / -1"><summary>Show Chinese Script (${sh.turns.length} turns) &amp; Speaker Profiles</summary><div class="turns">${turnsHtml}</div></details>
      </div>`;
    bindAudio($("ref-strip"));
  }

  function cardHtml(sh, arch, tid, alpha) {
    const cid = cfgId(arch, tid, alpha);
    const cfg = cfgMap[cid];
    const clip = (cfg?.clips || []).find((x) => x.slug === sh.slug);
    if (!clip) return `<div class="vcard"><div class="vtitle">${esc(cid)}</div><div class="vsub">Not generated</div></div>`;
    const isWin = state.showWinner[sh.slug] === cid;
    const isPref = state.preferredConfig === cid;
    const noteKey = `${sh.slug}::${cid}`;
    const asgLines = Object.entries(sh.assignments[tid] || {}).map(([spk, a]) => `${spk} &rarr; ${a.donor_id} (${a.donor_f0_hz}Hz)`).join("<br/>");
    const fwOk = clip.max_cos_donor == null || clip.max_cos_donor <= 0.78;
    return `
      <div class="vcard ${isWin ? "winner" : ""}" data-cid="${esc(cid)}">
        <div class="vhead">
          <div>
            <div class="vtitle">${ui.view === "tiers" ? esc(TIER_SHORT[tid] || tid) : `&alpha; = ${alpha.toFixed(2)} &middot; ${esc(TIER_SHORT[tid] || tid)}`}</div>
            <div class="vsub">${esc(ARCH_LABEL[arch])} &middot; &alpha;=${alpha.toFixed(2)}${clip.nudges ? ` (+${clip.nudges} FW nudge)` : ""}</div>
          </div>
          <span class="badge ${fwOk ? "good" : "bad"}">${fwOk ? "FW OK" : "FW >0.78"}</span>
        </div>
        <audio controls preload="none" src="${esc(clip.audio_rel)}"></audio>
        <div class="metrics">
          <span class="badge ${(clip.pesq ?? 0) >= 3.8 ? "good" : ((clip.pesq ?? 0) >= 3.55 ? "" : "warn")}">PESQ ${fmt(clip.pesq, 2)}</span>
          <span class="badge ${(clip.sisdr ?? 0) >= 24 ? "good" : "warn"}">SDR ${fmt(clip.sisdr, 1)}</span>
          <span class="badge ${(clip.cer ?? 1) <= 0.04 ? "good" : "warn"}">CER ${clip.cer != null ? (clip.cer * 100).toFixed(1) + "%" : "-"}</span>
          <span class="badge purple">cos(EN) ${fmt(clip.cos_en, 3)}</span>
          <span class="badge ${fwOk ? "good" : "bad"}">cos(Don) ${fmt(clip.cos_donor, 3)}</span>
          ${clip.spk_sep != null ? `<span class="badge">Sep ${fmt(clip.spk_sep, 2)}</span>` : ""}
        </div>
        <details><summary>Assigned Donors</summary><div style="margin-top:4px;line-height:1.45">${asgLines}</div></details>
        <div class="vacts">
          <button class="vbtn ${isWin ? "win-on" : ""}" data-act="win" type="button">${isWin ? "★ Show Winner" : "☆ Pick for Show"}</button>
          <button class="vbtn ${isPref ? "win-on" : ""}" data-act="pref" type="button">${isPref ? "✓ Overall Winner" : "Set Overall Winner"}</button>
        </div>
        <input class="note-in" data-nk="${esc(noteKey)}" placeholder="Listening notes..." value="${esc(state.notes[noteKey] || "")}" />
      </div>`;
  }

  function renderStage() {
    const sh = DATA.shows.find((x) => x.slug === ui.slug);
    const items = ui.view === "tiers"
      ? DATA.tiers.map((tid) => cardHtml(sh, ui.arch, tid, ui.alpha))
      : DATA.alphas.map((a) => cardHtml(sh, ui.arch, ui.tier, a));
    const st = $("stage");
    st.innerHTML = `<div class="grid">${items.join("")}</div>`;
    bindAudio(st);
    st.querySelectorAll(".vcard").forEach((card) => {
      const cid = card.dataset.cid;
      card.querySelectorAll("[data-act]").forEach((b) => b.addEventListener("click", () => {
        if (b.dataset.act === "win") state.showWinner[sh.slug] = state.showWinner[sh.slug] === cid ? undefined : cid;
        else state.preferredConfig = state.preferredConfig === cid ? "" : cid;
        if (!state.showWinner[sh.slug]) delete state.showWinner[sh.slug];
        save(); renderShowTabs(); renderStage();
      }));
      const inp = card.querySelector(".note-in");
      if (inp) inp.addEventListener("input", () => { state.notes[inp.dataset.nk] = inp.value; save(); });
    });
  }

  $("view-tiers").addEventListener("click", () => { ui.view = "tiers"; $("view-tiers").classList.add("active"); $("view-alphas").classList.remove("active"); renderCtrlBar(); renderStage(); });
  $("view-alphas").addEventListener("click", () => { ui.view = "alphas"; $("view-alphas").classList.add("active"); $("view-tiers").classList.remove("active"); renderCtrlBar(); renderStage(); });
  document.querySelectorAll("[data-rate]").forEach((b) => b.addEventListener("click", () => {
    ui.rate = parseFloat(b.dataset.rate);
    document.querySelectorAll("[data-rate]").forEach((x) => x.classList.toggle("active", x === b));
    document.querySelectorAll("audio").forEach((a) => { a.playbackRate = ui.rate; });
  }));
  $("btn-export").addEventListener("click", () => {
    const payload = JSON.stringify({ version: "v1.5_m2_mix_decision", exported_at: new Date().toISOString(), ...state }, null, 2);
    navigator.clipboard?.writeText(payload).catch(() => {});
    const blob = new Blob([payload], { type: "application/json" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "v15_m2_mix_decision.json"; a.click();
    toast("Copied & downloaded v15_m2_mix_decision.json!");
  });
  $("btn-reset").addEventListener("click", () => {
    if (!confirm("Reset saved Milestone 2 listening decisions?")) return;
    state = { preferredConfig: "", showWinner: {}, notes: {} };
    save(); renderShowTabs(); renderStage();
  });

  updateKpis(); renderTblFilters(); renderSummaryTable(); renderShowTabs(); renderCtrlBar(); renderRefStrip(); renderStage();
})();
