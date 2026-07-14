(() => {
  "use strict";

  const codex = window.ZELDA_CODEX || { games: [], generalChapters: [] };
  const games = Array.isArray(codex.games) ? codex.games : [];
  const chapters = Array.isArray(codex.generalChapters) ? codex.generalChapters : [];

  const branchLabels = {
    shared: "Linea comune", defeat: "Eroe sconfitto", child: "Era dell’infanzia",
    adult: "Era dell’adulto", modern: "Futuro remoto", alternate: "Storia alternativa",
    parallel: "Altro mondo", noncanon: "Non canonico"
  };
  const statusLabels = {
    official: "Ufficiale", unplaced: "Ramo non dichiarato", alternate: "Linea alternativa",
    parallel: "Universo parallelo", noncanon: "Non canonico"
  };
  const categoryLabels = { mainline: "Serie principale", warriors: "Hyrule Warriors", spinoff: "Spin-off", licensed: "Titolo licenziato" };
  const roman = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV"];

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const escapeHTML = (value = "") => String(value).replace(/[&<>'"]/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[char]));
  const normalize = (value = "") => String(value).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const safeStorage = {
    get(key, fallback = null) { try { return localStorage.getItem(key) ?? fallback; } catch { return fallback; } },
    set(key, value) { try { localStorage.setItem(key, value); } catch { /* storage can be unavailable */ } }
  };

  function setupShell() {
    const header = $(".site-header");
    const progress = $("#pageProgress");
    const menu = $("#menuToggle");
    const nav = $("#mainNav");
    const theme = $("#themeToggle");
    const savedTheme = safeStorage.get("hyrule-theme");
    if (savedTheme === "night") document.body.classList.add("theme-night");

    const onScroll = () => {
      const top = window.scrollY;
      if (header) header.classList.toggle("is-stuck", top > 90);
      if (progress) {
        const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
        progress.style.width = `${Math.min(100, top / max * 100)}%`;
      }
    };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    menu?.addEventListener("click", () => {
      const open = !nav.classList.contains("is-open");
      nav.classList.toggle("is-open", open);
      menu.setAttribute("aria-expanded", String(open));
    });
    $$("a", nav).forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("is-open"); menu?.setAttribute("aria-expanded", "false");
    }));
    theme?.addEventListener("click", () => {
      document.body.classList.toggle("theme-night");
      safeStorage.set("hyrule-theme", document.body.classList.contains("theme-night") ? "night" : "light");
    });
  }

  function setupStoryReader() {
    const toc = $("#storyToc");
    if (!toc || !chapters.length) return;
    const saved = Number(safeStorage.get("hyrule-general-chapter", "0"));
    const urlValue = Number(new URL(location.href).searchParams.get("storia"));
    let current = Number.isFinite(urlValue) && urlValue > 0 ? urlValue - 1 : saved;
    current = Math.max(0, Math.min(chapters.length - 1, current || 0));

    toc.innerHTML = chapters.map((chapter, index) => `<li><button type="button" data-story-index="${index}"><span>${escapeHTML(chapter.title)}</span></button></li>`).join("");
    $("#storyReadTime").textContent = `${chapters.length} capitoli · circa ${Math.max(18, chapters.length * 4)} min`;

    const render = (index, shouldFocus = false) => {
      current = Math.max(0, Math.min(chapters.length - 1, index));
      const chapter = chapters[current];
      $("#storyEyebrow").textContent = `Capitolo ${roman[current] || current + 1} · ${chapter.eyebrow || "La leggenda"}`;
      $("#storyTitle").textContent = chapter.title;
      $("#storyBody").innerHTML = (chapter.paragraphs || []).map(text => `<p>${escapeHTML(text)}</p>`).join("");
      const quote = $("#storyQuote");
      quote.textContent = chapter.quote || "";
      quote.hidden = !chapter.quote;
      $("#storyCounter").textContent = `${String(current + 1).padStart(2, "0")} / ${String(chapters.length).padStart(2, "0")}`;
      $("#storyProgress").style.width = `${(current + 1) / chapters.length * 100}%`;
      $("#storyPrev").disabled = current === 0;
      $("#storyNext").disabled = current === chapters.length - 1;
      $$('[data-story-index]').forEach((button, i) => {
        button.classList.toggle("is-active", i === current);
        button.classList.toggle("is-read", i <= Number(safeStorage.get("hyrule-general-max", "0")));
        button.setAttribute("aria-current", i === current ? "step" : "false");
      });
      safeStorage.set("hyrule-general-chapter", String(current));
      safeStorage.set("hyrule-general-max", String(Math.max(current, Number(safeStorage.get("hyrule-general-max", "0")))));
      const url = new URL(location.href);
      url.searchParams.set("storia", String(current + 1));
      history.replaceState({}, "", `${url.pathname}${url.search}${location.hash}`);
      if (shouldFocus) {
        $("#storyArticle").scrollIntoView({ behavior: "smooth", block: "start" });
        $("#storyTitle").setAttribute("tabindex", "-1");
        setTimeout(() => $("#storyTitle").focus({ preventScroll: true }), 450);
      }
    };

    toc.addEventListener("click", event => {
      const button = event.target.closest("[data-story-index]");
      if (button) render(Number(button.dataset.storyIndex), true);
    });
    $("#storyPrev").addEventListener("click", () => render(current - 1, true));
    $("#storyNext").addEventListener("click", () => render(current + 1, true));
    render(current);
  }

  const storyOrder = {
    shared: ["skyward-sword", "the-minish-cap", "four-swords", "ocarina-of-time"],
    defeat: ["a-link-to-the-past", "links-awakening", "oracle-of-ages", "oracle-of-seasons", "a-link-between-worlds", "tri-force-heroes", "echoes-of-wisdom", "the-legend-of-zelda", "zelda-ii-the-adventure-of-link"],
    child: ["majoras-mask", "twilight-princess", "four-swords-adventures"],
    adult: ["the-wind-waker", "phantom-hourglass", "spirit-tracks"],
    modern: ["age-of-imprisonment", "breath-of-the-wild", "tears-of-the-kingdom", "age-of-calamity"]
  };

  function gameBySlug(slug) { return games.find(game => game.slug === slug); }
  function orderedGames(slugs) { return slugs.map(gameBySlug).filter(Boolean); }
  function statusClass(status) { return status === "official" ? "official" : status === "unplaced" ? "unplaced" : status === "alternate" ? "alternate" : status === "noncanon" ? "noncanon" : "parallel"; }

  function timelineNode(game, index) {
    const branch = game.branch || "parallel";
    return `<a class="timeline-node branch-${escapeHTML(branch)}" data-node-branch="${escapeHTML(branch)}" href="gioco.html?id=${encodeURIComponent(game.slug)}&cap=1" aria-label="Apri la storia completa di ${escapeHTML(game.title)}">
      <span class="node-top"><span class="node-index">${String(index + 1).padStart(2, "0")}</span><span class="node-year">${escapeHTML(game.year || "—")}</span></span>
      <strong>${escapeHTML(game.title)}</strong><small>${escapeHTML(branchLabels[branch] || categoryLabels[game.category] || "Opera collegata")}</small>
    </a>`;
  }

  function setupTimeline() {
    const root = $("#timelineRoot");
    if (!root) return;
    let view = "story";
    let branchFilter = "all";
    let zoom = 1;

    const renderStory = () => {
      const shared = orderedGames(storyOrder.shared);
      const branches = ["defeat", "child", "adult"];
      const modern = orderedGames(storyOrder.modern);
      const known = new Set(Object.values(storyOrder).flat());
      const parallel = games.filter(game => !known.has(game.slug) && !["shared", "defeat", "child", "adult"].includes(game.branch));
      root.innerHTML = `<div class="timeline-story">
        <section><div class="timeline-group-label">01 · La storia condivisa</div><div class="timeline-trunk">${shared.map(timelineNode).join("")}</div><div class="split-marker"><span>Il destino dell’Eroe del Tempo</span></div></section>
        <section class="branch-grid">${branches.map(branch => `<div class="branch-column branch-${branch}"><h3><i class="dot ${branch}"></i>${escapeHTML(branchLabels[branch])}<small>ramo ufficiale</small></h3>${orderedGames(storyOrder[branch]).map(timelineNode).join("")}</div>`).join("")}</section>
        <section class="modern-block"><div class="timeline-group-label">02 · Continuità delle Terre Selvagge</div><p class="modern-caption">Connessioni narrative esplicite, ma nessun raccordo ufficiale con uno dei tre rami classici. La linea tratteggiata indica una deviazione o un rapporto non lineare.</p><div class="timeline-row">${modern.map(timelineNode).join("")}</div></section>
        ${parallel.length ? `<section class="parallel-block"><div class="timeline-group-label">03 · Altri mondi, spin-off e opere licenziate</div><div class="timeline-row">${parallel.map(timelineNode).join("")}</div></section>` : ""}
      </div>`;
      applyBranchFilter();
    };

    const renderRelease = () => {
      const sorted = [...games].sort((a, b) => Number(a.year) - Number(b.year) || a.title.localeCompare(b.title, "it"));
      let lastDecade = "";
      root.innerHTML = `<div class="release-timeline">${sorted.map((game, index) => {
        const year = Number(game.year) || 0;
        const decade = year ? `${Math.floor(year / 10) * 10}–${Math.floor(year / 10) * 10 + 9}` : "Senza data";
        const label = decade !== lastDecade ? `<div class="release-year">${lastDecade = decade}</div>` : "";
        return label + timelineNode(game, index);
      }).join("")}</div>`;
      applyBranchFilter();
    };

    const applyBranchFilter = () => {
      $$(".timeline-node", root).forEach(node => {
        const branch = node.dataset.nodeBranch;
        const related = branchFilter === "all" || branch === branchFilter || (branchFilter === "parallel" && ["parallel", "alternate", "noncanon"].includes(branch)) || (branch === "shared" && ["defeat", "child", "adult"].includes(branchFilter));
        node.classList.toggle("is-muted", !related);
      });
    };
    const render = () => view === "story" ? renderStory() : renderRelease();

    $$('[data-timeline-view]').forEach(button => button.addEventListener("click", () => {
      view = button.dataset.timelineView;
      $$('[data-timeline-view]').forEach(item => { item.classList.toggle("is-active", item === button); item.setAttribute("aria-pressed", String(item === button)); });
      render();
    }));
    $$("[data-branch]", $("#timelineFilters")).forEach(button => button.addEventListener("click", () => {
      branchFilter = button.dataset.branch;
      $$("[data-branch]", $("#timelineFilters")).forEach(item => item.classList.toggle("is-active", item === button));
      applyBranchFilter();
    }));

    const setZoom = value => {
      zoom = Math.max(.75, Math.min(1.25, value));
      root.style.setProperty("--timeline-scale", zoom);
      $("#zoomLabel").textContent = `${Math.round(zoom * 100)}%`;
    };
    $("#zoomOut")?.addEventListener("click", () => setZoom(zoom - .1));
    $("#zoomIn")?.addEventListener("click", () => setZoom(zoom + .1));
    $("#zoomReset")?.addEventListener("click", () => setZoom(1));
    $("#timelineScroll")?.addEventListener("wheel", event => {
      if (event.shiftKey && Math.abs(event.deltaY) > Math.abs(event.deltaX)) { event.preventDefault(); event.currentTarget.scrollLeft += event.deltaY; }
    }, { passive: false });
    render();
  }

  function setupArchive() {
    const grid = $("#gameGrid");
    if (!grid) return;
    const search = $("#gameSearch");
    const category = $("#categoryFilter");
    const branch = $("#branchFilter");
    const pagination = $("#archivePagination");
    const pageSize = 9;
    let page = 1;

    const searchableText = game => normalize([game.title, game.subtitle, game.summary, ...(game.characters || []), ...(game.locations || []), ...(game.artifacts || []), ...(game.themes || [])].join(" "));
    const filtered = () => {
      const query = normalize(search.value.trim());
      return games.filter(game => (!query || searchableText(game).includes(query)) && (category.value === "all" || game.category === category.value) && (branch.value === "all" || game.branch === branch.value));
    };

    const card = (game, index) => `<article class="game-card">
      <div class="game-card-media"><img src="${escapeHTML(game.image || "assets/images/hero-kingdom.png")}" alt="" loading="lazy"><span class="game-card-index">${String(index + 1).padStart(2, "0")}</span><span class="status-badge ${statusClass(game.status)}">${escapeHTML(statusLabels[game.status] || game.status || "Archivio")}</span></div>
      <div class="game-card-copy"><div class="game-card-meta"><span>${escapeHTML(game.year || "—")}</span><span>${escapeHTML(branchLabels[game.branch] || categoryLabels[game.category] || "Opera")}</span></div><h3>${escapeHTML(game.title)}</h3><p>${escapeHTML(game.summary || "Apri la scheda per leggere la storia completa.")}</p><a class="game-card-link" href="gioco.html?id=${encodeURIComponent(game.slug)}&cap=1" aria-label="Leggi la storia di ${escapeHTML(game.title)}">8 capitoli · storia completa <span>→</span></a></div>
    </article>`;

    const render = () => {
      const result = filtered();
      const pages = Math.max(1, Math.ceil(result.length / pageSize));
      page = Math.min(page, pages);
      const start = (page - 1) * pageSize;
      $("#archiveCount").textContent = `${result.length} ${result.length === 1 ? "opera trovata" : "opere trovate"} · pagina ${page} di ${pages}`;
      grid.innerHTML = result.length ? result.slice(start, start + pageSize).map((game, index) => card(game, start + index)).join("") : `<div class="empty-state"><strong>Nessuna leggenda trovata</strong><span>Prova un titolo diverso oppure azzera i filtri.</span></div>`;
      pagination.innerHTML = pages <= 1 ? "" : `<button type="button" data-page="${page - 1}" ${page === 1 ? "disabled" : ""} aria-label="Pagina precedente">←</button>${Array.from({ length: pages }, (_, i) => `<button type="button" data-page="${i + 1}" class="${i + 1 === page ? "is-active" : ""}" aria-label="Pagina ${i + 1}" ${i + 1 === page ? 'aria-current="page"' : ""}>${i + 1}</button>`).join("")}<button type="button" data-page="${page + 1}" ${page === pages ? "disabled" : ""} aria-label="Pagina successiva">→</button>`;
    };

    [search, category, branch].forEach(control => control?.addEventListener(control === search ? "input" : "change", () => { page = 1; render(); }));
    $("#resetFilters")?.addEventListener("click", () => { search.value = ""; category.value = "all"; branch.value = "all"; page = 1; render(); search.focus(); });
    pagination.addEventListener("click", event => { const button = event.target.closest("[data-page]"); if (!button || button.disabled) return; page = Number(button.dataset.page); render(); $("#giochi").scrollIntoView({ behavior: "smooth", block: "start" }); });
    $("#viewToggle")?.addEventListener("click", () => grid.classList.toggle("is-list"));
    $("#gameCount").textContent = String(games.length);
    render();
  }

  function setupGlobalSearch() {
    const dialog = $("#searchDialog");
    const trigger = $("#globalSearchButton");
    const input = $("#globalSearch");
    const results = $("#globalSearchResults");
    if (!dialog || !trigger || !input) return;
    const open = () => { dialog.showModal(); setTimeout(() => input.focus(), 50); };
    trigger.addEventListener("click", open);
    addEventListener("keydown", event => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") { event.preventDefault(); open(); }
    });
    input.addEventListener("input", () => {
      const query = normalize(input.value.trim());
      if (query.length < 2) { results.innerHTML = "<p>Digita almeno due lettere per cercare giochi, personaggi e luoghi.</p>"; return; }
      const found = games.filter(game => normalize([game.title, game.summary, ...(game.characters || []), ...(game.locations || [])].join(" ")).includes(query)).slice(0, 8);
      results.innerHTML = found.length ? found.map(game => `<a class="global-result" href="gioco.html?id=${encodeURIComponent(game.slug)}&cap=1"><img src="${escapeHTML(game.image || "assets/images/hero-kingdom.png")}" alt=""><span><strong>${escapeHTML(game.title)}</strong><small>${escapeHTML(game.year)} · ${escapeHTML(branchLabels[game.branch] || "Opera collegata")}</small></span><span>→</span></a>`).join("") : "<p>Nessuna corrispondenza. Prova un personaggio o un luogo diverso.</p>";
    });
  }

  function setupSectionTracking() {
    if (!("IntersectionObserver" in window)) return;
    const links = $$(".main-nav a[href^='#']");
    const sections = links.map(link => $(link.getAttribute("href"))).filter(Boolean);
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) links.forEach(link => link.toggleAttribute("aria-current", link.getAttribute("href") === `#${entry.target.id}`));
    }), { rootMargin: "-30% 0px -60%", threshold: 0 });
    sections.forEach(section => observer.observe(section));
  }

  setupShell();
  setupStoryReader();
  setupTimeline();
  setupArchive();
  setupGlobalSearch();
  setupSectionTracking();
})();


