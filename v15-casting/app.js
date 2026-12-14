(() => {
  const DATA = window.CASTING_DATA;
  const STORE_KEY = "v15_casting_4x2_v1";

  let state = { picked: {}, notes: {} }; // picked: { code: opt_id }
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
    if (saved) state = { ...state, ...saved };
  } catch (_) {}

  const hashCode = (location.hash || "").replace(/^#/, "").trim().toUpperCase();
  let ui = { code: (DATA.shows.find((s) => s.code === hashCode) || DATA.shows[0]).code, rate: 1.0 };

  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  const fmt = (v, d = 2) => (v == null ? "-" : Number(v).toFixed(d));

  function save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (_) {} updateKpi(); renderTabs(); }
  function toast(msg) { const t = $("toast"); t.textContent = msg; setTimeout(() => { if (t.textContent === msg) t.textContent = ""; }, 3000); }

  function updateKpi() {
    const n = DATA.shows.filter((s) => state.picked[s.code]).length;
    $("kpi-picked").innerHTML = `Picked: <strong>${n} / ${DATA.shows.length}</strong>`;
  }

  function bindAudio(root) {
    root.querySelectorAll("audio").forEach((el) => {
      el.playbackRate = ui.rate;
      el.addEventListener("play", () => {
        document.querySelectorAll("audio").forEach((o) => { if (o !== el && !o.paused) o.pause(); });
      });
    });
  }

  function renderTabs() {
    $("show-tabs").innerHTML = DATA.shows.map((sh) => {
      const p = state.picked[sh.code];
      return `<button class="tab ${ui.code === sh.code ? "active" : ""} ${p ? "done" : ""}" data-code="${esc(sh.code)}" type="button">
        <strong>${esc(sh.code)} · ${esc(sh.series)}</strong>
        <small>${esc(sh.genre_zh)} · ${Object.keys(sh.speakers).length} spk${p ? ` · ★ ${esc(p)}` : ""}</small>
      </button>`;
    }).join("");
    $("show-tabs").querySelectorAll(".tab").forEach((b) => b.addEventListener("click", () => {
      ui.code = b.dataset.code; renderTabs(); renderStage();
    }));
  }

  function renderStage() {
    const sh = DATA.shows.find((s) => s.code === ui.code);
    const spkLine = Object.entries(sh.speakers).map(([k, v]) => `<code>${esc(k)}</code> (${esc(v.gender)}, ${fmt(v.f0_hz, 0)} Hz)`).join(" &middot; ");
    const turnsHtml = sh.turns.map((t) => `<div class="turn"><strong>${esc(t.speaker)}</strong>: ${esc(t.zh)}<br/><small style="color:var(--muted)">${esc(t.en)}</small></div>`).join("");
    const cards = sh.casts.map((c) => {
      const m = c.metrics || {};
      const isP = state.picked[sh.code] === c.opt_id;
      const dLines = Object.entries(c.donors).map(([spk, d]) => `${esc(spk)} &rarr; <code>${esc(d.donor_id)}</code> (${fmt(d.f0_hz, 0)} Hz)`).join("<br/>");
      const fwOk = m.fw_ok !== false;
      const nk = `${sh.code}::${c.opt_id}`;
      return `
        <article class="vcard ${isP ? "picked" : ""}" data-oid="${esc(c.opt_id)}">
          <div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start">
            <div><div class="vtitle">${esc(c.label)}</div><div class="vsub">Tier: <code>${esc(c.tier_id)}</code> &middot; &alpha;=${fmt(c.alpha, 2)}${m.nudges ? ` (+${m.nudges} FW nudge)` : ""}</div></div>
            <span class="badge ${fwOk ? "good" : "bad"}">${fwOk ? "FW OK" : "FW >0.78"}</span>
          </div>
          <audio controls preload="none" src="${esc(c.audio_rel)}"></audio>
          <div class="metrics">
            <span class="badge ${(m.pesq ?? 0) >= 3.8 ? "good" : ""}">PESQ ${fmt(m.pesq, 2)}</span>
            <span class="badge ${(m.sisdr ?? 0) >= 25 ? "good" : "warn"}">SDR ${fmt(m.sisdr, 1)}</span>
            <span class="badge purple">cos(EN) ${fmt(m.cos_en, 3)}</span>
            <span class="badge ${fwOk ? "good" : "bad"}">maxDon ${fmt(m.max_cos_donor, 3)}</span>
            ${m.bgm_laughs_preserved != null ? `<span class="badge good">BGM+Laugh (${m.bgm_laughs_preserved})</span>` : ""}
          </div>
          <details><summary>Assigned Donors</summary><div style="margin-top:4px;line-height:1.45">${dLines}</div></details>
          <button class="pick-btn ${isP ? "on" : ""}" data-pick="${esc(c.opt_id)}" type="button">${isP ? "&#9733; Selected for Tonight" : "&#9734; Pick This Voice Identity"}</button>
          <input class="note-in" data-nk="${esc(nk)}" placeholder="Listening notes..." value="${esc(state.notes[nk] || "")}" />
        </article>`;
    }).join("");

    $("stage").innerHTML = `
      <div class="ref-box">
        <div><div class="vtitle">${esc(sh.code)} · ${esc(sh.series)} — ${esc(sh.cn_title || sh.ep_title)}</div>
        <div class="vsub">${sh.cn_title ? `${esc(sh.ep_title)} &middot; ` : ""}Genre: <code>${esc(sh.genre_zh)} (${esc(sh.genre_id)})</code> &middot; MT: <code>${esc(sh.mt_engine || "api")}</code> &middot; Speakers: ${spkLine}</div></div>
        <audio controls preload="none" src="${esc(sh.en_audio)}"></audio>
        <details><summary>Show Dialogue Script (${sh.turns.length} turns, ${fmt(sh.excerpt_dur_s, 1)}s)</summary><div class="turns">${turnsHtml}</div></details>
      </div>
      <div class="grid">${cards}</div>`;
    bindAudio($("stage"));
    $("stage").querySelectorAll("[data-pick]").forEach((b) => b.addEventListener("click", () => {
      state.picked[sh.code] = state.picked[sh.code] === b.dataset.pick ? undefined : b.dataset.pick;
      if (!state.picked[sh.code]) delete state.picked[sh.code];
      save(); renderStage();
    }));
    $("stage").querySelectorAll(".note-in").forEach((inp) => inp.addEventListener("input", () => {
      state.notes[inp.dataset.nk] = inp.value; save();
    }));
  }

  document.querySelectorAll("[data-rate]").forEach((b) => b.addEventListener("click", () => {
    ui.rate = parseFloat(b.dataset.rate);
    document.querySelectorAll("[data-rate]").forEach((x) => x.classList.toggle("active", x === b));
    document.querySelectorAll("audio").forEach((a) => { a.playbackRate = ui.rate; });
  }));
  $("btn-hybrid").addEventListener("click", () => {
    DATA.shows.forEach((sh) => {
      state.picked[sh.code] = sh.genre_id === "finance_biz" || sh.genre_id === "tech_ai" ? "a2_a60" : "c_a65";
    });
    save(); renderStage();
    toast("Loaded Hybrid defaults (A2 α=0.60 for 商业/科技, Tier C α=0.65 for 体育/搞笑).");
  });
  $("btn-export").addEventListener("click", () => {
    const castMap = Object.fromEntries(DATA.shows.map((sh) => {
      const oid = state.picked[sh.code] || (sh.genre_id === "finance_biz" || sh.genre_id === "tech_ai" ? "a2_a60" : "c_a65");
      const c = sh.casts.find((x) => x.opt_id === oid) || sh.casts[0];
      return [sh.code, { slug: sh.slug, opt_id: c.opt_id, tier_id: c.tier_id, alpha: c.alpha, donors: c.donors }];
    }));
    const payload = JSON.stringify({ version: "v1.5_casting_decision", exported_at: new Date().toISOString(), casts: castMap, notes: state.notes }, null, 2);
    navigator.clipboard?.writeText(payload).catch(() => {});
    const blob = new Blob([payload], { type: "application/json" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "v15_casting_decision.json"; a.click();
    toast("Copied & downloaded v15_casting_decision.json!");
  });
  $("btn-reset").addEventListener("click", () => {
    if (!confirm("Reset saved casting picks?")) return;
    state = { picked: {}, notes: {} };
    save(); renderStage();
  });

  updateKpi(); renderTabs(); renderStage();
})();
