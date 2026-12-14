(() => {
  const DATA = window.CANDIDATES_DATA;
  const STORE_KEY = "v15_candidates_selection_v1";
  const GENRE_MAP = Object.fromEntries(DATA.genres.map((g) => [g.genre_id, g]));

  let state = { picked: {}, notes: {} }; // picked: { code: true }
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
    if (saved) state = { ...state, ...saved };
  } catch (_) {}

  let ui = { genre: DATA.genres[0].genre_id, onlyPicked: false, query: "", rate: 1.0 };

  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));

  function save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (_) {} updateKpis(); renderTabs(); }
  function toast(msg) { const t = $("toast"); t.textContent = msg; setTimeout(() => { if (t.textContent === msg) t.textContent = ""; }, 3000); }

  function genrePickCount(gid) {
    return DATA.shows.filter((s) => s.genre_id === gid && state.picked[s.code]).length;
  }

  function updateKpis() {
    const total = DATA.shows.filter((s) => state.picked[s.code]).length;
    $("kpi-total").innerHTML = `Selected: <strong>${total} / 16</strong>`;
    $("kpi-breakdown").innerHTML = DATA.genres
      .map((g) => `${esc(g.zh_name)} <strong>${genrePickCount(g.genre_id)}/${g.target_picks}</strong>`)
      .join(" &middot; ");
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
    const allTotal = DATA.shows.filter((s) => state.picked[s.code]).length;
    const btns = [
      `<button class="tab ${ui.genre === "all" ? "active" : ""}" data-g="all" type="button">全部 32<span class="cnt ${allTotal === 16 ? "done" : ""}">${allTotal}/16</span></button>`,
      ...DATA.genres.map((g) => {
        const n = genrePickCount(g.genre_id);
        const cls = n === g.target_picks ? "done" : (n > g.target_picks ? "over" : "");
        return `<button class="tab ${ui.genre === g.genre_id ? "active" : ""}" data-g="${esc(g.genre_id)}" type="button">${esc(g.zh_name)} (${esc(g.en_name)})<span class="cnt ${cls}">${n}/${g.target_picks}</span></button>`;
      }),
    ];
    $("genre-tabs").innerHTML = btns.join("");
    $("genre-tabs").querySelectorAll(".tab").forEach((b) => b.addEventListener("click", () => {
      ui.genre = b.dataset.g; renderTabs(); renderBanner(); renderCards();
    }));
  }

  function renderBanner() {
    if (ui.genre === "all") {
      $("genre-banner").innerHTML = `<strong>All 4 Genres (32 Verified Shows):</strong> Pick 4 shows per genre (16 total). Inline players stream the latest official MP3 directly; use Apple Podcasts / YouTube / Spotify buttons if you prefer native apps.`;
      return;
    }
    const g = GENRE_MAP[ui.genre];
    const n = genrePickCount(g.genre_id);
    $("genre-banner").innerHTML = `<strong>${esc(g.zh_name)} (${esc(g.en_name)})</strong> &middot; Picked <strong>${n} / ${g.target_picks}</strong> &middot; Planned Arch B Donors: <code>${esc(g.donor_plan)}</code>`;
  }

  function epHtml(ep, idx) {
    const meta = [ep.pub_date, ep.duration].filter(Boolean).join(" · ");
    return `
      <div class="ep-box">
        <div class="ep-head">
          <span class="ep-title">${idx === 0 ? "Latest: " : ""}${esc(ep.title)}</span>
          <span class="ep-sub">${esc(meta)} <a href="${esc(ep.audio_url)}" target="_blank" rel="noopener">MP3 &#8599;</a></span>
        </div>
        <audio controls preload="none" src="${esc(ep.audio_url)}"></audio>
      </div>`;
  }

  function cardHtml(sh) {
    const isPicked = Boolean(state.picked[sh.code]);
    const g = GENRE_MAP[sh.genre_id];
    const eps = sh.episodes || [];
    const firstEp = eps[0] ? epHtml(eps[0], 0) : `<div class="ep-box"><span class="ep-sub">No direct MP3 enclosure found — open via Apple Podcasts / YouTube below.</span></div>`;
    const moreEps = eps.length > 1
      ? `<details><summary>More recent episodes (${eps.length - 1})</summary><div class="more-eps">${eps.slice(1).map((e, i) => epHtml(e, i + 1)).join("")}</div></details>`
      : "";
    const links = [
      sh.apple_url ? `<a href="${esc(sh.apple_url)}" target="_blank" rel="noopener">Apple Podcasts &#8599;</a>` : "",
      sh.youtube_url ? `<a href="${esc(sh.youtube_url)}" target="_blank" rel="noopener">YouTube &#8599;</a>` : "",
      sh.spotify_url ? `<a href="${esc(sh.spotify_url)}" target="_blank" rel="noopener">Spotify &#8599;</a>` : "",
      sh.feed_url ? `<a href="${esc(sh.feed_url)}" target="_blank" rel="noopener">RSS &#8599;</a>` : "",
    ].filter(Boolean).join("");
    return `
      <article class="card ${isPicked ? "picked" : ""}" data-code="${esc(sh.code)}">
        <div class="chead">
          <img class="art" src="${esc(sh.artwork_url)}" alt="${esc(sh.name)}" loading="lazy" />
          <div class="cmeta">
            <div class="ctitle-row">
              <div class="ctitle">${esc(sh.name)}</div>
              <button class="pick-btn ${isPicked ? "on" : ""}" data-pick="${esc(sh.code)}" type="button">${isPicked ? "&#9733; Picked" : "&#9734; Pick"}</button>
            </div>
            <div class="chosts">${esc(sh.hosts)}</div>
            <div class="badges" style="margin-top:6px">
              <span class="badge code">${esc(sh.code)}</span>
              <span class="badge">${esc(g.zh_name)}</span>
              <span class="badge">${esc(sh.speakers)}</span>
              ${sh.episode_count ? `<span class="badge ok">${sh.episode_count} eps</span>` : ""}
              ${sh.suggested ? `<span class="badge sug">Suggested</span>` : ""}
            </div>
          </div>
        </div>
        <div class="vibe">${esc(sh.vibe)}</div>
        <div class="note-arch"><strong>Arch B note:</strong> ${esc(sh.arch_b_note)}</div>
        <div class="ext-links">${links}</div>
        ${firstEp}
        ${moreEps}
        <input class="note-in" data-nk="${esc(sh.code)}" placeholder="Your listening notes / host voice impressions..." value="${esc(state.notes[sh.code] || "")}" />
      </article>`;
  }

  function renderCards() {
    const q = ui.query.trim().toLowerCase();
    const list = DATA.shows.filter((sh) => {
      if (ui.genre !== "all" && sh.genre_id !== ui.genre) return false;
      if (ui.onlyPicked && !state.picked[sh.code]) return false;
      if (q && !`${sh.code} ${sh.name} ${sh.hosts} ${sh.vibe}`.toLowerCase().includes(q)) return false;
      return true;
    });
    const el = $("cards");
    el.innerHTML = list.length ? list.map(cardHtml).join("") : `<div class="genre-banner">No shows match the current filter.</div>`;
    bindAudio(el);
    el.querySelectorAll("[data-pick]").forEach((btn) => btn.addEventListener("click", () => {
      const code = btn.dataset.pick;
      if (state.picked[code]) delete state.picked[code];
      else state.picked[code] = true;
      save(); renderBanner(); renderCards();
    }));
    el.querySelectorAll(".note-in").forEach((inp) => inp.addEventListener("input", () => {
      state.notes[inp.dataset.nk] = inp.value; save();
    }));
  }

  $("only-picked").addEventListener("change", (e) => { ui.onlyPicked = e.target.checked; renderCards(); });
  $("search-in").addEventListener("input", (e) => { ui.query = e.target.value; renderCards(); });
  document.querySelectorAll("[data-rate]").forEach((b) => b.addEventListener("click", () => {
    ui.rate = parseFloat(b.dataset.rate);
    document.querySelectorAll("[data-rate]").forEach((x) => x.classList.toggle("active", x === b));
    document.querySelectorAll("audio").forEach((a) => { a.playbackRate = ui.rate; });
  }));
  $("btn-suggested").addEventListener("click", () => {
    state.picked = {};
    DATA.shows.forEach((s) => { if (s.suggested) state.picked[s.code] = true; });
    save(); renderBanner(); renderCards();
    toast("Loaded suggested balanced 4×4 slate (16 shows).");
  });
  $("btn-export").addEventListener("click", () => {
    const byGenre = Object.fromEntries(DATA.genres.map((g) => [
      g.genre_id,
      DATA.shows.filter((s) => s.genre_id === g.genre_id && state.picked[s.code]).map((s) => ({
        code: s.code, name: s.name, hosts: s.hosts, feed_url: s.feed_url, apple_url: s.apple_url, note: state.notes[s.code] || "",
      })),
    ]));
    const payload = JSON.stringify({ version: "v1.5_series_selection", exported_at: new Date().toISOString(), selected_by_genre: byGenre, notes: state.notes }, null, 2);
    navigator.clipboard?.writeText(payload).catch(() => {});
    const blob = new Blob([payload], { type: "application/json" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "v15_series_selection.json"; a.click();
    toast("Copied & downloaded v15_series_selection.json!");
  });
  $("btn-reset").addEventListener("click", () => {
    if (!confirm("Reset all picked series & notes?")) return;
    state = { picked: {}, notes: {} };
    save(); renderBanner(); renderCards();
  });

  updateKpis(); renderTabs(); renderBanner(); renderCards();
})();
