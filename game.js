(function () {
  "use strict";

  var codex = window.ZELDA_CODEX || { games: [] };
  var storyArchive = window.ZELDA_STORY_CHAPTERS || {};
  var storySourceArchive = window.ZELDA_STORY_SOURCES || {};
  var games = Array.isArray(codex.games) ? codex.games : [];
  var params = new URL(window.location.href).searchParams;
  var requestedSlug = params.get("id") || "skyward-sword";
  var game = games.find(function (entry) { return entry.slug === requestedSlug; }) || games[0];

  var $ = function (selector, root) { return (root || document).querySelector(selector); };
  var $$ = function (selector, root) { return Array.prototype.slice.call((root || document).querySelectorAll(selector)); };
  var roman = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];
  function countStoryWords(paragraphs) {
    return paragraphs.join(" ").split(" ").filter(function (word) {
      return word.trim().length > 0;
    }).length;
  }

  var authoredChapters = Array.isArray(storyArchive[game.slug]) ? storyArchive[game.slug] : [];
  var hasAuthoredStory = authoredChapters.length === 8 && authoredChapters.every(function (chapter) {
    return chapter && typeof chapter.title === "string" && chapter.title.trim().length > 0 &&
      Array.isArray(chapter.paragraphs) && chapter.paragraphs.length >= 5 &&
      chapter.paragraphs.every(function (paragraph) {
        return typeof paragraph === "string" && paragraph.trim().length > 0;
      }) && countStoryWords(chapter.paragraphs) >= 300;
  });
  var chapterNames = hasAuthoredStory
    ? authoredChapters.map(function (chapter) { return chapter.title.trim(); })
    : roman.map(function (value, index) { return "Pagina " + (index + 1) + " non disponibile"; });
  document.documentElement.dataset.storyEdition = hasAuthoredStory ? "integrale" : "non-disponibile";
  var branchLabels = {
    shared: "Linea comune",
    defeat: "Eroe sconfitto",
    child: "Era dell’infanzia",
    adult: "Era dell’adulto",
    modern: "Futuro remoto",
    alternate: "Storia alternativa",
    parallel: "Altro mondo",
    noncanon: "Non canonico"
  };
  var statusLabels = {
    official: "Ufficiale",
    unplaced: "Ramo non dichiarato",
    alternate: "Linea alternativa",
    parallel: "Universo parallelo",
    noncanon: "Non canonico"
  };
  var categoryLabels = {
    mainline: "Serie principale",
    warriors: "Hyrule Warriors",
    spinoff: "Spin-off",
    licensed: "Titolo licenziato"
  };
  var imageCycle = [
    "assets/images/era-origini.png",
    "assets/images/hero-kingdom.png",
    "assets/images/era-mare.png",
    "assets/images/era-selvaggia.png"
  ];

  function escapeHTML(value) {
    return String(value == null ? "" : value).replace(/[&<>'"]/g, function (character) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[character];
    });
  }

  var storage = {
    get: function (key, fallback) {
      try {
        var value = window.localStorage.getItem(key);
        return value == null ? fallback : value;
      } catch (error) {
        return fallback;
      }
    },
    set: function (key, value) {
      try { window.localStorage.setItem(key, value); } catch (error) { /* optional */ }
    }
  };

  function showToast(message) {
    var toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(function () { toast.classList.remove("is-visible"); }, 2200);
  }

  function setupShell() {
    var header = $(".site-header");
    var pageProgress = $("#pageProgress");
    var menu = $("#menuToggle");
    var nav = $("#mainNav");
    var theme = $("#themeToggle");
    if (storage.get("hyrule-theme", "") === "night") document.body.classList.add("theme-night");

    function onScroll() {
      if (header) header.classList.toggle("is-stuck", window.scrollY > 90);
      if (pageProgress) {
        var max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        pageProgress.style.width = Math.min(100, window.scrollY / max * 100) + "%";
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (menu && nav) {
      menu.addEventListener("click", function () {
        var open = !nav.classList.contains("is-open");
        nav.classList.toggle("is-open", open);
        menu.setAttribute("aria-expanded", String(open));
      });
      $$("a", nav).forEach(function (link) {
        link.addEventListener("click", function () {
          nav.classList.remove("is-open");
          menu.setAttribute("aria-expanded", "false");
        });
      });
    }
    if (theme) {
      theme.addEventListener("click", function () {
        document.body.classList.toggle("theme-night");
        storage.set("hyrule-theme", document.body.classList.contains("theme-night") ? "night" : "light");
      });
    }
  }

  if (!game) {
    var missingTitle = $("#gameTitle");
    if (missingTitle) missingTitle.textContent = "Archivio non disponibile";
    setupShell();
    return;
  }


  var storyChapterCount = 8;
  var mapPageIndex = storyChapterCount;
  var pageCount = storyChapterCount + 1;
  var pageNames = chapterNames.concat(["Mappa"]);
  var gameMaps = Array.isArray((window.ZELDA_GAME_MAPS || {})[game.slug]) ? window.ZELDA_GAME_MAPS[game.slug] : [];
  var requestedCap = params.get("cap");
  var requestedIndex = requestedCap === "mappa" ? mapPageIndex : (Number(requestedCap) || 1) - 1;
  var current = Math.max(0, Math.min(pageCount - 1, requestedIndex));
  var readKey = "hyrule-read-" + game.slug;
  var readChapters;
  try {
    readChapters = new Set(JSON.parse(storage.get(readKey, "[]")).filter(function (index) {
      return Number.isInteger(index) && index >= 0 && index < storyChapterCount;
    }));
  } catch (error) {
    readChapters = new Set();
  }
  var protectSpoilers = storage.get("hyrule-spoilers", "on") !== "off";
  var revealed = new Set();
  var mapState = { index: 0, zoom: 1 };

  function chapterParagraphs(index) {
    if (hasAuthoredStory) {
      return authoredChapters[index].paragraphs.map(function (paragraph) {
        return paragraph.trim();
      });
    }
    return ["Il volume narrativo non è stato caricato correttamente. Ricarica la pagina per riprovare."];
  }

  function setupHero() {
    document.title = game.title + " — Storia e mappa | Hyrule";
    $("#gameHero").src = game.image || imageCycle[1];
    $("#gameTitle").textContent = game.title;
    $("#gameCrumb").textContent = game.title;
    $("#gameSubtitle").textContent = game.subtitle || game.summary;
    $("#gameSummary").textContent = game.summary;
    $("#gameYear").textContent = game.year || "—";
    $("#gameEra").textContent = game.era || "—";
    $("#gamePlatforms").textContent = (game.platforms || []).join(", ") || "—";
    $("#gameCategory").textContent = categoryLabels[game.category] || game.category || "Opera collegata";
    $("#gameStatus").textContent = statusLabels[game.status] || game.status || "Archivio";
    $("#gameStatus").className = "status-badge " + (game.status || "official");
    $("#gameBranch").textContent = branchLabels[game.branch] || "Cronologia collegata";
    $("#gameBranch").className = "status-badge " + (game.branch === "shared" ? "official" : "unplaced");
  }

  function setupToc() {
    var toc = $("#gameToc");
    var chapters = chapterNames.map(function (title, index) {
      return '<li><a data-chapter="' + (index + 1) + '" href="gioco.html?id=' + encodeURIComponent(game.slug) + "&cap=" + (index + 1) + '"><span>' + escapeHTML(title) + "</span></a></li>";
    }).join("");
    var mapEntry = '<li class="map-toc-item"><a class="toc-map-link" data-chapter="mappa" href="gioco.html?id=' + encodeURIComponent(game.slug) + '&cap=mappa"><span>Mappa</span></a></li>';
    toc.innerHTML = chapters + mapEntry;
    toc.addEventListener("click", function (event) {
      var link = event.target.closest("[data-chapter]");
      if (!link) return;
      event.preventDefault();
      var index = link.dataset.chapter === "mappa" ? mapPageIndex : Number(link.dataset.chapter) - 1;
      renderChapter(index, true);
    });
  }

  function updateReadProgress() {
    $("#readProgressText").textContent = readChapters.size + " " + (readChapters.size === 1 ? "capitolo" : "capitoli") + " su 8";
    storage.set(readKey, JSON.stringify(Array.from(readChapters).sort()));
  }

  function updateSpoilerControls() {
    var button = $("#spoilerToggle");
    button.classList.toggle("is-active", protectSpoilers);
    button.setAttribute("aria-pressed", String(protectSpoilers));
    button.textContent = protectSpoilers ? "Spoiler protetti" : "Spoiler visibili";
  }

  function renderLore() {
    var groups = [
      { label: "Personaggi", title: (game.characters || []).slice(0, 4).join(" · "), copy: "Figure decisive della cronaca" },
      { label: "Luoghi", title: (game.locations || []).slice(0, 4).join(" · "), copy: "Tappe che definiscono il viaggio" },
      { label: "Reliquie", title: (game.artifacts || []).slice(0, 4).join(" · "), copy: "Oggetti, simboli e poteri" },
      { label: "Temi", title: (game.themes || []).slice(0, 4).join(" · "), copy: "Idee che sostengono il racconto" }
    ];
    var sourceEntries = Array.isArray(storySourceArchive[game.slug]) ? storySourceArchive[game.slug] : [];
    var sourceLinks = sourceEntries.map(function (entry, index) {
      var href = typeof entry === "string" ? entry : entry && entry.url;
      if (!href || (href.indexOf("https://") !== 0 && href.indexOf("http://") !== 0)) return "";
      var label = typeof entry === "object" && entry.label ? entry.label : "";
      if (!label) {
        try { label = new URL(href).hostname.replace("www.", ""); }
        catch (error) { label = "Fonte " + (index + 1); }
      }
      return '<a href="' + escapeHTML(href) + '" target="_blank" rel="noreferrer">' + escapeHTML(label) + ' ↗</a>';
    }).filter(Boolean).join("");
    var sourcesCard = sourceLinks
      ? '<article class="lore-card lore-sources-card"><span>Fonti narrative</span><strong>Trama verificata</strong><small class="story-source-links">' + sourceLinks + "</small></article>"
      : "";
    $("#loreGrid").innerHTML = groups.map(function (group) {
      return '<article class="lore-card"><span>' + escapeHTML(group.label) + "</span><strong>" + escapeHTML(group.title || "—") + "</strong><small>" + escapeHTML(group.copy) + "</small></article>";
    }).join("") + sourcesCard;
  }

  function navHref(index) {
    var cap = index === mapPageIndex ? "mappa" : String(index + 1);
    return "gioco.html?id=" + encodeURIComponent(game.slug) + "&cap=" + cap;
  }

  function renderMapPage(body) {
    if (!gameMaps.length) {
      body.innerHTML = '<div class="map-empty"><span aria-hidden="true">◇</span><h3>Mappa non disponibile</h3><p>La ricerca delle fonti per questo titolo è ancora in corso.</p></div>';
      return;
    }

    mapState.index = Math.max(0, Math.min(gameMaps.length - 1, mapState.index));
    var tabs = gameMaps.length > 1 ? '<div class="map-tabs" id="mapTabs" role="tablist" aria-label="Livelli della mappa">' + gameMaps.map(function (item, index) {
      return '<button type="button" role="tab" data-map-index="' + index + '"><span>' + String(index + 1).padStart(2, "0") + '</span>' + escapeHTML(item.title) + '</button>';
    }).join("") + "</div>" : "";

    body.innerHTML =
      '<div class="game-map-view">' +
        '<div class="map-lead"><p>Esplora la geografia autentica di <strong>' + escapeHTML(game.title) + '</strong>. Usa lo zoom o apri la carta a schermo intero.</p><span id="mapStatus"></span></div>' +
        tabs +
        '<figure class="map-figure">' +
          '<div class="map-stage" id="mapStage" tabindex="0" aria-label="Mappa ingrandibile e scorrevole"><img id="mapImage" alt="" decoding="async"></div>' +
          '<figcaption><div><strong id="mapAssetTitle"></strong><p id="mapAssetNote"></p></div><a id="mapSource" href="#" target="_blank" rel="noreferrer">Apri la fonte ↗</a></figcaption>' +
        '</figure>' +
        '<div class="map-toolbar" aria-label="Controlli della mappa">' +
          '<div><button type="button" id="mapZoomOut" aria-label="Riduci la mappa">−</button><button type="button" id="mapZoomReset" aria-label="Ripristina lo zoom"><span id="mapZoomValue">100%</span></button><button type="button" id="mapZoomIn" aria-label="Ingrandisci la mappa">+</button></div>' +
          '<button type="button" id="mapFullscreen">Schermo intero <span aria-hidden="true">⛶</span></button>' +
        '</div>' +
        '<p class="map-help">Suggerimento: dopo aver ingrandito, scorri dentro la carta per esplorarne ogni zona.</p>' +
      '</div>';

    var image = $("#mapImage", body);
    var stage = $("#mapStage", body);
    var zoomOut = $("#mapZoomOut", body);
    var zoomIn = $("#mapZoomIn", body);

    function applyZoom(value) {
      mapState.zoom = Math.max(1, Math.min(3, value));
      image.style.width = (mapState.zoom * 100) + "%";
      image.style.maxWidth = "none";
      $("#mapZoomValue", body).textContent = Math.round(mapState.zoom * 100) + "%";
      zoomOut.disabled = mapState.zoom <= 1;
      zoomIn.disabled = mapState.zoom >= 3;
    }

    function selectMap(index) {
      mapState.index = Math.max(0, Math.min(gameMaps.length - 1, index));
      var item = gameMaps[mapState.index];
      image.onload = function () {
        image.classList.toggle("is-pixel-map", image.naturalWidth < 800);
      };
      image.src = item.image;
      image.alt = item.alt || ("Mappa di " + game.title);
      $("#mapAssetTitle", body).textContent = item.title;
      $("#mapAssetNote", body).textContent = item.note || "";
      $("#mapStatus", body).textContent = item.clean ? "Senza etichette editoriali" : "Mappa originale";
      var source = $("#mapSource", body);
      source.href = item.sourceUrl || "#";
      source.textContent = "Fonte: " + (item.sourceLabel || "immagine originale") + " ↗";
      source.hidden = !item.sourceUrl;
      $$("[data-map-index]", body).forEach(function (tab, tabIndex) {
        var active = tabIndex === mapState.index;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-selected", String(active));
        tab.setAttribute("tabindex", active ? "0" : "-1");
      });
      applyZoom(1);
      stage.scrollTo({ top: 0, left: 0, behavior: "auto" });
    }

    var mapTabs = $("#mapTabs", body);
    if (mapTabs) {
      mapTabs.addEventListener("click", function (event) {
        var tab = event.target.closest("[data-map-index]");
        if (!tab) return;
        selectMap(Number(tab.dataset.mapIndex));
      });
      mapTabs.addEventListener("keydown", function (event) {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        var direction = event.key === "ArrowRight" ? 1 : -1;
        var index = (mapState.index + direction + gameMaps.length) % gameMaps.length;
        selectMap(index);
        var activeTab = $('[data-map-index="' + index + '"]', body);
        if (activeTab) activeTab.focus();
      });
    }

    zoomOut.addEventListener("click", function () { applyZoom(mapState.zoom - 0.25); });
    zoomIn.addEventListener("click", function () { applyZoom(mapState.zoom + 0.25); });
    $("#mapZoomReset", body).addEventListener("click", function () {
      applyZoom(1);
      stage.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    });
    $("#mapFullscreen", body).addEventListener("click", function () {
      if (stage.requestFullscreen) {
        var request = stage.requestFullscreen();
        if (request && request.catch) request.catch(function () { showToast("Schermo intero non disponibile"); });
      } else {
        window.open(gameMaps[mapState.index].image, "_blank", "noopener");
      }
    });

    selectMap(mapState.index);
  }

  function renderChapter(nextIndex, focus) {
    current = Math.max(0, Math.min(pageCount - 1, nextIndex));
    var body = $("#chapterBody");
    var curtain = $("#spoilerCurtain");
    var isMapPage = current === mapPageIndex;
    var isProtected = !isMapPage && protectSpoilers && current >= 5 && !revealed.has(current);
    document.title = (isMapPage ? "Mappa" : chapterNames[current]) + " — " + game.title + " | Hyrule";

    $("#gameChapter").classList.toggle("is-map-page", isMapPage);
    body.classList.toggle("game-map-body", isMapPage);
    $("#loreSection").hidden = isMapPage;
    $("#spoilerToggle").hidden = isMapPage;
    $("#markRead").hidden = isMapPage;

    if (isMapPage) {
      body.removeAttribute("data-word-count");
      $("#chapterEyebrow").textContent = "Atlante · " + (game.era || "La leggenda");
      $("#chapterTitle").textContent = "Mappa";
      body.hidden = false;
      curtain.hidden = true;
      renderMapPage(body);
      $("#chapterCounter").textContent = "MAPPA";
      $("#chapterProgress").style.width = "100%";
    } else {
      var paragraphs = chapterParagraphs(current);
      var wordCount = countStoryWords(paragraphs);
      var readingMinutes = Math.max(1, Math.ceil(wordCount / 180));
      $("#chapterEyebrow").textContent = "Capitolo " + roman[current] + " · " + (game.era || "La leggenda") + " · " + wordCount + " parole · " + readingMinutes + " min";
      $("#chapterTitle").textContent = chapterNames[current];
      body.dataset.wordCount = String(wordCount);
      body.innerHTML = paragraphs.map(function (paragraph) { return "<p>" + escapeHTML(paragraph) + "</p>"; }).join("");
      body.hidden = isProtected;
      curtain.hidden = !isProtected;
      $("#chapterCounter").textContent = String(current + 1).padStart(2, "0") + " / 08";
      $("#chapterProgress").style.width = ((current + 1) / storyChapterCount * 100) + "%";
    }

    $$("[data-chapter]").forEach(function (link, index) {
      link.classList.toggle("is-active", index === current);
      link.classList.toggle("is-read", index < storyChapterCount && readChapters.has(index));
      if (index === current) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });

    var previous = $("#prevChapter");
    var next = $("#nextChapter");
    previous.href = current > 0 ? navHref(current - 1) : "#";
    next.href = current < pageCount - 1 ? navHref(current + 1) : "#";
    previous.classList.toggle("is-disabled", current === 0);
    next.classList.toggle("is-disabled", current === pageCount - 1);
    previous.setAttribute("aria-disabled", String(current === 0));
    next.setAttribute("aria-disabled", String(current === pageCount - 1));
    if (current === 0) previous.setAttribute("tabindex", "-1");
    else previous.removeAttribute("tabindex");
    if (current === pageCount - 1) next.setAttribute("tabindex", "-1");
    else next.removeAttribute("tabindex");
    $("#prevChapterTitle").textContent = current > 0 ? pageNames[current - 1] : "Inizio";
    $("#nextChapterTitle").textContent = current < pageCount - 1 ? pageNames[current + 1] : "Fine";
    if (!isMapPage) {
      $("#markRead").textContent = readChapters.has(current) ? "Capitolo letto ✓" : "Segna come letto";
      $("#markRead").classList.toggle("is-active", readChapters.has(current));
    }

    var capValue = isMapPage ? "mappa" : String(current + 1);
    var url = new URL(window.location.href);
    url.searchParams.set("id", game.slug);
    url.searchParams.set("cap", capValue);
    window.history.replaceState({}, "", url.pathname + url.search + window.location.hash);
    storage.set("hyrule-last-game", game.slug + ":" + capValue);
    document.documentElement.dataset.currentGame = game.slug;
    document.documentElement.dataset.currentChapter = capValue;
    document.dispatchEvent(new CustomEvent("hyrule:pagechange", {
      detail: {
        gameSlug: game.slug,
        chapter: isMapPage ? null : current + 1,
        isMap: isMapPage
      }
    }));

    if (focus) {
      $("#chapterTitle").setAttribute("tabindex", "-1");
      $("#reader").scrollIntoView({ behavior: "smooth", block: "start" });
      window.setTimeout(function () { $("#chapterTitle").focus({ preventScroll: true }); }, 360);
    }
  }

  function setupReaderActions() {
    $("#markRead").addEventListener("click", function () {
      if (current >= storyChapterCount) return;
      if (readChapters.has(current)) readChapters.delete(current);
      else readChapters.add(current);
      updateReadProgress();
      renderChapter(current, false);
      showToast(readChapters.has(current) ? "Capitolo segnato come letto" : "Segno di lettura rimosso");
    });
    $("#spoilerToggle").addEventListener("click", function () {
      if (current >= storyChapterCount) return;
      protectSpoilers = !protectSpoilers;
      storage.set("hyrule-spoilers", protectSpoilers ? "on" : "off");
      updateSpoilerControls();
      renderChapter(current, false);
    });
    $("#revealSpoiler").addEventListener("click", function () {
      if (current >= storyChapterCount) return;
      revealed.add(current);
      renderChapter(current, false);
      $("#chapterTitle").focus();
    });
    [$("#prevChapter"), $("#nextChapter")].forEach(function (link, linkIndex) {
      link.addEventListener("click", function (event) {
        event.preventDefault();
        if (link.classList.contains("is-disabled")) return;
        renderChapter(current + (linkIndex === 0 ? -1 : 1), true);
      });
    });
    document.addEventListener("keydown", function (event) {
      if (event.target.closest("input, textarea, select, button, a, [role='tab'], .map-stage")) return;
      if (event.key === "ArrowLeft" && current > 0) renderChapter(current - 1, true);
      if (event.key === "ArrowRight" && current < pageCount - 1) renderChapter(current + 1, true);
    });
  }

  function renderRelated() {
    var slugs = Array.isArray(game.connections) ? game.connections.slice() : [];
    games.forEach(function (candidate) {
      if (candidate.slug !== game.slug && candidate.branch === game.branch && slugs.indexOf(candidate.slug) === -1) slugs.push(candidate.slug);
    });
    var related = slugs.map(function (slug) { return games.find(function (entry) { return entry.slug === slug; }); }).filter(Boolean).slice(0, 3);
    $("#relatedGrid").innerHTML = related.map(function (entry) {
      return '<a class="related-card" href="gioco.html?id=' + encodeURIComponent(entry.slug) + '&cap=1"><img src="' + escapeHTML(entry.image || imageCycle[1]) + '" alt="" loading="lazy"><span><small>' + escapeHTML(branchLabels[entry.branch] || categoryLabels[entry.category] || "Opera collegata") + "</small><h3>" + escapeHTML(entry.title) + "</h3></span></a>";
    }).join("");
  }

  setupShell();
  setupHero();
  setupToc();
  renderLore();
  renderRelated();
  updateReadProgress();
  updateSpoilerControls();
  setupReaderActions();
  renderChapter(current, false);
})();
