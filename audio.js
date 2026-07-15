(function () {
  "use strict";

  var codex = window.ZELDA_CODEX || { games: [] };
  var stories = window.ZELDA_STORY_CHAPTERS || {};
  var games = Array.isArray(codex.games) ? codex.games : [];
  var tracks = [];
  var byGame = {};

  games.forEach(function (game, gameIndex) {
    var chapters = Array.isArray(stories[game.slug]) ? stories[game.slug] : [];
    byGame[game.slug] = [];

    for (var chapterIndex = 0; chapterIndex < 8; chapterIndex += 1) {
      var number = gameIndex * 8 + chapterIndex + 1;
      var chapter = chapters[chapterIndex] || {};
      var track = Object.freeze({
        number: number,
        id: String(number).padStart(3, "0"),
        gameSlug: game.slug,
        gameTitle: game.title,
        chapter: chapterIndex + 1,
        chapterTitle: typeof chapter.title === "string" && chapter.title.trim()
          ? chapter.title.trim()
          : "Capitolo " + (chapterIndex + 1),
        src: "assets/audio/" + String(number).padStart(3, "0") + ".mp3"
      });

      tracks.push(track);
      byGame[game.slug].push(track);
    }
  });

  Object.keys(byGame).forEach(function (slug) {
    byGame[slug] = Object.freeze(byGame[slug]);
  });

  window.ZELDA_AUDIO_ARCHIVE = Object.freeze({
    voice: "Elsa",
    total: tracks.length,
    completePlayback: Object.freeze({
      title: "La storia completa di The Legend of Zelda",
      durationLabel: "11 ore 14 minuti",
      firstTrack: 1,
      lastTrack: 264
    }),
    tracks: Object.freeze(tracks),
    byGame: Object.freeze(byGame)
  });
})();
