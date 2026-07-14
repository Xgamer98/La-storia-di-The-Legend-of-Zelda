(function () {
  "use strict";

  var codex = window.ZELDA_CODEX || { games: [] };
  var games = Array.isArray(codex.games) ? codex.games : [];
  var params = new URL(window.location.href).searchParams;
  var requestedSlug = params.get("id") || "skyward-sword";
  var game = games.find(function (entry) { return entry.slug === requestedSlug; }) || games[0];

  var $ = function (selector, root) { return (root || document).querySelector(selector); };
  var $$ = function (selector, root) { return Array.prototype.slice.call((root || document).querySelectorAll(selector)); };
  var roman = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];
  function chapterTitleFromBeat(beat, index) {
    var text = String(beat || "").toLocaleLowerCase("it");
    var mentioned = function (values) {
      return (values || []).map(function (value) {
        return { label: String(value), at: text.indexOf(String(value).toLocaleLowerCase("it")) };
      }).filter(function (item) { return item.at >= 0; }).sort(function (a, b) { return a.at - b.at; }).map(function (item) {
        return item.label.charAt(0).toLocaleUpperCase("it") + item.label.slice(1);
      });
    };
    var characters = mentioned(game.characters);
    var places = mentioned(game.locations);
    var artifacts = mentioned(game.artifacts);
    var themes = mentioned(game.themes);
    var subject = characters[0] || (game.characters || [])[0] || game.title || "la leggenda";
    var isVillain = function (name) {
      return /(ganon|ganondorf|vaati|ghirahim|mortiphera|majora|zanto|bellum|malladus|veran|onox|yuga|astor|cia|octavo|agahnim|incubo|lady)/i.test(name);
    };
    var villain = characters.find(isVillain);
    var ally = characters.find(function (name) { return !/^(link|zelda)$/i.test(name) && !isVillain(name); });
    var place = places[0];
    var artifact = artifacts[0];
    var theme = themes[0];
    var di = function (label) {
      var value = String(label); var lower = value.toLocaleLowerCase("it");
      if (lower.indexOf("il ") === 0) return "del " + value.slice(3);
      if (lower.indexOf("lo ") === 0) return "dello " + value.slice(3);
      if (lower.indexOf("la ") === 0) return "della " + value.slice(3);
      if (lower.indexOf("i ") === 0) return "dei " + value.slice(2);
      if (lower.indexOf("gli ") === 0) return "degli " + value.slice(4);
      if (lower.indexOf("le ") === 0) return "delle " + value.slice(3);
      if (/^l['’]/.test(lower)) return "dell'" + value.slice(2);
      return "di " + value;
    };
    var a = function (label) {
      var value = String(label); var lower = value.toLocaleLowerCase("it");
      if (lower.indexOf("il ") === 0) return "al " + value.slice(3);
      if (lower.indexOf("lo ") === 0) return "allo " + value.slice(3);
      if (lower.indexOf("la ") === 0) return "alla " + value.slice(3);
      if (/^l['’]/.test(lower)) return "all'" + value.slice(2);
      return "a " + value;
    };
    var titles = [
      villain ? "La minaccia " + di(villain) : place ? "L'inizio: " + place : "Il richiamo " + di(subject),
      artifact ? "La scoperta: " + artifact : ally ? "L'incontro con " + ally : place ? "Verso " + place : "La scelta " + di(subject),
      artifact ? "La ricerca: " + artifact : place ? "Il viaggio verso " + place : ally ? "L'alleanza con " + ally : "La missione " + di(subject),
      villain ? "L'ombra " + di(villain) : artifact ? "Il potere: " + artifact : place ? "La crisi: " + place : "La crisi " + di(subject),
      artifact ? "La verit\u00E0: " + artifact : villain ? "Il piano " + di(villain) : ally ? "Il patto con " + ally : theme ? "Il nodo: " + theme : "La svolta " + di(subject),
      place ? "La prova: " + place : artifact ? "La forza: " + artifact : ally ? "Il segreto " + di(ally) : theme ? "Il prezzo: " + theme : "La prova decisiva",
      villain ? "Lo scontro con " + villain : place ? "La battaglia: " + place : artifact ? "La prova finale: " + artifact : "La resa dei conti",
      artifact ? "L'eredit\u00E0: " + artifact : place ? "Il destino: " + place : "Il futuro " + di(subject)
    ];
    return titles[index] || titles[0];
  }

  var chapterNames = (Array.isArray(game.beats) ? game.beats : []).slice(0, 8).map(chapterTitleFromBeat);  while (chapterNames.length < 8) chapterNames.push((game.title || "La leggenda") + " - " + (chapterNames.length + 1));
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

  var beats = Array.isArray(game.beats) ? game.beats.slice(0, 8) : [];
  while (beats.length < 8) beats.push(game.summary || "La leggenda prosegue attraverso una nuova prova.");
  var chapterCount = 8;
  var current = Math.max(0, Math.min(chapterCount - 1, (Number(params.get("cap")) || 1) - 1));
  var readKey = "hyrule-read-" + game.slug;
  var readChapters;
  try {
    readChapters = new Set(JSON.parse(storage.get(readKey, "[]")));
  } catch (error) {
    readChapters = new Set();
  }
  var protectSpoilers = storage.get("hyrule-spoilers", "on") !== "off";
  var revealed = new Set();

  function chapterParagraphs(index) {
    var beat = beats[index];
    var previous = index > 0 ? beats[index - 1] : game.summary;
    var next = index < beats.length - 1 ? beats[index + 1] : "le conseguenze di questa vittoria attraversano le epoche successive";
    var characters = (game.characters || []).slice(0, 5).join(", ") || "i protagonisti della vicenda";
    var locations = (game.locations || []).slice(0, 4).join(", ") || game.era;
    var artifacts = (game.artifacts || []).slice(0, 4).join(", ") || "gli strumenti raccolti lungo il viaggio";
    var themes = (game.themes || []).slice(0, 4).join(", ") || "coraggio, memoria e responsabilità";
    return [
      beat,
      "Questo snodo acquista significato dentro " + game.era + ". Il passaggio precedente — " + previous + " — non resta un episodio isolato: modifica le priorità dell’eroe e prepara una scelta che coinvolge l’intero equilibrio del racconto.",
      "La vicenda mette in relazione " + characters + ". Gli spostamenti fra " + locations + " trasformano il viaggio in una mappa di alleanze, perdite e scoperte; ogni luogo conserva una parte della memoria necessaria per comprendere ciò che sta realmente accadendo.",
      "Anche " + artifacts + " non sono semplici ricompense. Il loro uso rende visibili i temi di " + themes + ". Da qui la narrazione conduce verso il passaggio successivo — " + next + " — e mostra come una singola decisione possa diventare leggenda, cronaca politica o ricordo personale."
    ];
  }

  function setupHero() {
    document.title = game.title + " — Storia completa | Hyrule";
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
    toc.innerHTML = chapterNames.map(function (title, index) {
      return '<li><a data-chapter="' + (index + 1) + '" href="gioco.html?id=' + encodeURIComponent(game.slug) + "&cap=" + (index + 1) + '"><span>' + escapeHTML(title) + "</span></a></li>";
    }).join("");
    toc.addEventListener("click", function (event) {
      var link = event.target.closest("[data-chapter]");
      if (!link) return;
      event.preventDefault();
      renderChapter(Number(link.dataset.chapter) - 1, true);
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
    $("#loreGrid").innerHTML = groups.map(function (group) {
      return '<article class="lore-card"><span>' + escapeHTML(group.label) + "</span><strong>" + escapeHTML(group.title || "—") + "</strong><small>" + escapeHTML(group.copy) + "</small></article>";
    }).join("");
  }

  function navHref(index) {
    return "gioco.html?id=" + encodeURIComponent(game.slug) + "&cap=" + (index + 1);
  }

  function renderChapter(nextIndex, focus) {
    current = Math.max(0, Math.min(chapterCount - 1, nextIndex));
    var body = $("#chapterBody");
    var curtain = $("#spoilerCurtain");
    var isProtected = protectSpoilers && current >= 5 && !revealed.has(current);
    var paragraphs = chapterParagraphs(current);

    $("#chapterEyebrow").textContent = "Capitolo " + roman[current] + " · " + (game.era || "La leggenda");
    $("#chapterTitle").textContent = chapterNames[current];
    body.innerHTML = paragraphs.map(function (paragraph) { return "<p>" + escapeHTML(paragraph) + "</p>"; }).join("");
    body.hidden = isProtected;
    curtain.hidden = !isProtected;
    $("#chapterCounter").textContent = String(current + 1).padStart(2, "0") + " / 08";
    $("#chapterProgress").style.width = ((current + 1) / chapterCount * 100) + "%";

    $$("[data-chapter]").forEach(function (link, index) {
      link.classList.toggle("is-active", index === current);
      link.classList.toggle("is-read", readChapters.has(index));
      if (index === current) link.setAttribute("aria-current", "step");
      else link.removeAttribute("aria-current");
    });

    var previous = $("#prevChapter");
    var next = $("#nextChapter");
    previous.href = current > 0 ? navHref(current - 1) : "#";
    next.href = current < chapterCount - 1 ? navHref(current + 1) : "#";
    previous.classList.toggle("is-disabled", current === 0);
    next.classList.toggle("is-disabled", current === chapterCount - 1);
    $("#prevChapterTitle").textContent = current > 0 ? chapterNames[current - 1] : "Inizio";
    $("#nextChapterTitle").textContent = current < chapterCount - 1 ? chapterNames[current + 1] : "Fine";
    $("#markRead").textContent = readChapters.has(current) ? "Capitolo letto ✓" : "Segna come letto";
    $("#markRead").classList.toggle("is-active", readChapters.has(current));

    var url = new URL(window.location.href);
    url.searchParams.set("id", game.slug);
    url.searchParams.set("cap", String(current + 1));
    window.history.replaceState({}, "", url.pathname + url.search + window.location.hash);
    storage.set("hyrule-last-game", game.slug + ":" + (current + 1));

    if (focus) {
      $("#chapterTitle").setAttribute("tabindex", "-1");
      $("#reader").scrollIntoView({ behavior: "smooth", block: "start" });
      window.setTimeout(function () { $("#chapterTitle").focus({ preventScroll: true }); }, 360);
    }
  }

  function setupReaderActions() {
    $("#markRead").addEventListener("click", function () {
      if (readChapters.has(current)) readChapters.delete(current);
      else readChapters.add(current);
      updateReadProgress();
      renderChapter(current, false);
      showToast(readChapters.has(current) ? "Capitolo segnato come letto" : "Segno di lettura rimosso");
    });
    $("#spoilerToggle").addEventListener("click", function () {
      protectSpoilers = !protectSpoilers;
      storage.set("hyrule-spoilers", protectSpoilers ? "on" : "off");
      updateSpoilerControls();
      renderChapter(current, false);
    });
    $("#revealSpoiler").addEventListener("click", function () {
      revealed.add(current);
      renderChapter(current, false);
      $("#chapterTitle").focus();
    });
    [$("#prevChapter"), $("#nextChapter")].forEach(function (link, linkIndex) {
      link.addEventListener("click", function (event) {
        if (link.classList.contains("is-disabled")) return;
        event.preventDefault();
        renderChapter(current + (linkIndex === 0 ? -1 : 1), true);
      });
    });
    document.addEventListener("keydown", function (event) {
      if (event.target.matches("input, textarea, select, button")) return;
      if (event.key === "ArrowLeft" && current > 0) renderChapter(current - 1, true);
      if (event.key === "ArrowRight" && current < chapterCount - 1) renderChapter(current + 1, true);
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
