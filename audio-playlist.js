(function () {
  "use strict";

  var archive = window.ZELDA_AUDIO_ARCHIVE;
  if (!archive || archive.total !== 264 || !Array.isArray(archive.tracks)) return;

  var audio = document.getElementById("storyAudio");
  var dock = document.getElementById("audioDock");
  var chapterPanel = document.getElementById("chapterAudioPanel");
  var chapterButton = document.getElementById("chapterAudioToggle");
  var fullButton = document.getElementById("fullAudioToggle");
  if (!audio || !dock || !chapterPanel || !chapterButton || !fullButton) return;

  var chapterIcon = document.getElementById("chapterAudioIcon");
  var chapterLabel = document.getElementById("chapterAudioLabel");
  var fullIcon = document.getElementById("fullAudioIcon");
  var fullLabel = document.getElementById("fullAudioLabel");
  var fullStatus = document.getElementById("fullAudioStatus");
  var fullProgress = document.getElementById("fullAudioProgress");
  var nowPlaying = document.getElementById("audioNowPlaying");
  var modeLabel = document.getElementById("audioModeLabel");
  var pageLink = document.getElementById("audioPageLink");
  var previousButton = document.getElementById("audioPrevious");
  var nextButton = document.getElementById("audioNext");
  var restartButton = document.getElementById("audioRestart");
  var closeButton = document.getElementById("audioClose");
  var mode = null;
  var activeTrack = null;
  var pageTrack = null;
  var fullIndex = 0;

  function formatClock(value) {
    var seconds = Math.max(0, Math.floor(Number(value) || 0));
    var minutes = Math.floor(seconds / 60);
    var remainder = seconds % 60;
    return minutes + ":" + String(remainder).padStart(2, "0");
  }

  function trackForPage(detail) {
    var url = new URL(window.location.href);
    var slug = detail && detail.gameSlug
      ? detail.gameSlug
      : (document.documentElement.dataset.currentGame || url.searchParams.get("id"));
    var chapterValue = detail && detail.chapter
      ? detail.chapter
      : (document.documentElement.dataset.currentChapter || url.searchParams.get("cap"));
    var chapter = Number(chapterValue);
    var gameTracks = archive.byGame[slug];
    if (!Array.isArray(gameTracks) || !Number.isInteger(chapter) || chapter < 1 || chapter > 8) return null;
    return gameTracks[chapter - 1] || null;
  }

  function sameTrack(left, right) {
    return Boolean(left && right && left.number === right.number);
  }

  function isPlaying() {
    return !audio.paused && !audio.ended;
  }

  function openDock() {
    dock.hidden = false;
    document.body.classList.add("has-audio-dock");
  }

  function updateButtons() {
    var playing = isPlaying();
    var chapterActive = mode === "chapter" && sameTrack(activeTrack, pageTrack);
    var fullActive = mode === "full";

    chapterButton.setAttribute("aria-pressed", String(chapterActive && playing));
    chapterIcon.textContent = chapterActive && playing ? "Ⅱ" : "▶";
    chapterLabel.textContent = chapterActive
      ? (playing ? "Metti in pausa" : (audio.ended ? "Riascolta questo capitolo" : "Riprendi questo capitolo"))
      : "Avvia questo capitolo";

    fullButton.setAttribute("aria-pressed", String(fullActive && playing));
    fullIcon.textContent = fullActive && playing ? "Ⅱ" : "▶";
    fullLabel.textContent = fullActive
      ? (playing ? "Metti in pausa" : (audio.ended ? "Riascolta tutti i 264 audio" : "Riprendi tutti i 264 audio"))
      : "Avvia tutti i 264 audio";

    var activeIndex = activeTrack ? activeTrack.number - 1 : -1;
    previousButton.disabled = activeIndex <= 0;
    nextButton.disabled = activeIndex < 0 || activeIndex >= archive.total - 1;
    previousButton.setAttribute("aria-disabled", String(previousButton.disabled));
    nextButton.setAttribute("aria-disabled", String(nextButton.disabled));
  }

  function setPageLink(track) {
    pageLink.href = "gioco.html?id=" + encodeURIComponent(track.gameSlug) + "&cap=" + track.chapter;
    pageLink.hidden = false;
  }

  function announceChapter(track) {
    modeLabel.textContent = "CAPITOLO AUDIO · TRACCIA " + track.id + " / 264";
    nowPlaying.textContent = track.gameTitle + " — " + track.chapterTitle;
    setPageLink(track);
  }

  function announceFull(track) {
    modeLabel.textContent = "ASCOLTO COMPLETO · TRACCIA " + track.id + " / 264";
    nowPlaying.textContent = track.gameTitle + " — " + track.chapterTitle;
    setPageLink(track);
  }

  function playAudio() {
    var attempt = audio.play();
    if (attempt && typeof attempt.catch === "function") {
      attempt.catch(function () {
        if (mode === "full" && activeTrack) {
          fullStatus.textContent = "Traccia " + activeTrack.id + " pronta · premi Play nel lettore";
        } else {
          modeLabel.textContent = "CAPITOLO AUDIO · PRONTO";
        }
        updateButtons();
      });
    }
  }

  function loadChapter(track) {
    mode = "chapter";
    activeTrack = track;
    openDock();
    announceChapter(track);
    audio.src = track.src;
    audio.load();
    updateButtons();
    playAudio();
  }

  function loadFullTrack(index) {
    fullIndex = Math.max(0, Math.min(archive.total - 1, index));
    var track = archive.tracks[fullIndex];
    if (!track) return;
    mode = "full";
    activeTrack = track;
    openDock();
    announceFull(track);
    audio.src = track.src;
    audio.load();
    fullStatus.textContent = "Caricamento traccia " + track.id + " di 264…";
    updateButtons();
    playAudio();
  }

  function resetPlayer(hideDock) {
    mode = null;
    activeTrack = null;
    fullIndex = 0;
    audio.pause();
    audio.removeAttribute("src");
    audio.load();
    fullProgress.style.width = "0%";
    fullStatus.textContent = "Playlist automatica pronta · tracce 001–264";
    if (hideDock) {
      dock.hidden = true;
      document.body.classList.remove("has-audio-dock");
    }
    updateButtons();
  }

  function renderPageTrack(detail) {
    var nextTrack = trackForPage(detail);
    if (mode === "chapter" && activeTrack && !sameTrack(activeTrack, nextTrack)) resetPlayer(true);
    pageTrack = nextTrack;
    chapterPanel.hidden = !pageTrack;
    if (!pageTrack) {
      updateButtons();
      return;
    }

    document.getElementById("chapterAudioNumber").textContent = "TRACCIA " + pageTrack.id + " / 264";
    document.getElementById("chapterAudioName").textContent = pageTrack.chapterTitle;
    chapterButton.setAttribute("aria-label", "Ascolta " + pageTrack.chapterTitle + " di " + pageTrack.gameTitle);
    updateButtons();
  }

  chapterButton.addEventListener("click", function () {
    if (!pageTrack) return;
    if (mode === "chapter" && sameTrack(activeTrack, pageTrack)) {
      if (audio.ended) audio.currentTime = 0;
      if (audio.paused) playAudio();
      else audio.pause();
      return;
    }
    loadChapter(pageTrack);
  });

  fullButton.addEventListener("click", function () {
    if (mode === "full") {
      if (audio.ended && fullIndex === archive.total - 1) {
        loadFullTrack(0);
        return;
      }
      if (audio.paused) playAudio();
      else audio.pause();
      return;
    }
    loadFullTrack(0);
  });

  function loadAdjacentTrack(direction) {
    if (!mode || !activeTrack) return;
    var targetIndex = activeTrack.number - 1 + direction;
    if (targetIndex < 0 || targetIndex >= archive.total) return;
    if (mode === "full") loadFullTrack(targetIndex);
    else loadChapter(archive.tracks[targetIndex]);
  }

  previousButton.addEventListener("click", function () {
    loadAdjacentTrack(-1);
  });

  nextButton.addEventListener("click", function () {
    loadAdjacentTrack(1);
  });
  restartButton.addEventListener("click", function () {
    if (!mode) return;
    if (mode === "full") {
      loadFullTrack(0);
      return;
    }
    audio.currentTime = 0;
    playAudio();
  });

  closeButton.addEventListener("click", function () {
    resetPlayer(true);
  });

  audio.addEventListener("play", updateButtons);
  audio.addEventListener("pause", updateButtons);
  audio.addEventListener("ended", function () {
    if (mode === "full") {
      if (fullIndex < archive.total - 1) {
        fullStatus.textContent = "Traccia " + activeTrack.id + " terminata · avvio automatico della successiva";
        loadFullTrack(fullIndex + 1);
        return;
      }
      fullProgress.style.width = "100%";
      fullStatus.textContent = "Ascolto completo terminato · 264 capitoli riprodotti";
    }
    updateButtons();
  });
  audio.addEventListener("timeupdate", function () {
    if (mode !== "full" || !activeTrack) return;
    var duration = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 0;
    var trackProgress = duration ? Math.max(0, Math.min(1, audio.currentTime / duration)) : 0;
    var percent = Math.max(0, Math.min(100, (fullIndex + trackProgress) / archive.total * 100));
    fullProgress.style.width = percent + "%";
    fullStatus.textContent = "Traccia " + activeTrack.id + " di 264 · " + formatClock(audio.currentTime) + " / " + (duration ? formatClock(duration) : "–:––");
  });
  audio.addEventListener("error", function () {
    if (!mode) return;
    if (mode === "full" && fullIndex < archive.total - 1) {
      fullStatus.textContent = "Traccia " + activeTrack.id + " non disponibile · passo alla successiva";
      window.setTimeout(function () {
        if (mode === "full") loadFullTrack(fullIndex + 1);
      }, 450);
      return;
    }
    nowPlaying.textContent = "Il file audio non è disponibile. Riprova tra poco.";
    if (mode === "full") fullStatus.textContent = "Riproduzione completa interrotta";
    updateButtons();
  });

  document.addEventListener("hyrule:pagechange", function (event) {
    renderPageTrack(event.detail || null);
  });

  renderPageTrack(null);
})();
