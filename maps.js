(function () {
  "use strict";

  function wikiFile(name) {
    return "https://zeldawiki.wiki/wiki/File:" + encodeURIComponent(String(name).replace(/ /g, "_"));
  }

  var maps = {
    "skyward-sword": [
      { id: "world", title: "Cielo e terre inferiori", image: "assets/maps/skyward-sword/world.png", alt: "Mappa del cielo e delle terre inferiori di Skyward Sword", note: "La carta di gioco collega Oltrenuvola alle tre grandi regioni della superficie.", sourceLabel: "Zelda Wiki · mappa di gioco", sourceUrl: wikiFile("SS Map.png"), clean: false }
    ],
    "the-minish-cap": [
      { id: "world", title: "Hyrule e il regno Minish", image: "assets/maps/the-minish-cap/world.png", alt: "Mappa di Hyrule in The Minish Cap", note: "La mappa completa usata nel gioco, con la disposizione delle regioni attraversate da Link.", sourceLabel: "Zelda Wiki · mappa di gioco", sourceUrl: wikiFile("TMC Map of Hyrule.png"), clean: true }
    ],
    "four-swords": [
      { id: "world", title: "Le quattro aree", image: "assets/maps/four-swords/world.png", alt: "Mappa di selezione delle aree di Four Swords", note: "Four Swords non possiede un unico mondo continuo: questa è la sua autentica mappa di selezione delle aree.", sourceLabel: "Zelda Wiki · schermata di gioco", sourceUrl: wikiFile("FS Overworld.png"), clean: false }
    ],
    "ocarina-of-time": [
      { id: "world", title: "Hyrule nel tempo", image: "assets/maps/ocarina-of-time/world.png", alt: "Mappa di Hyrule in Ocarina of Time 3D", note: "La carta di Hyrule mostra il regno collegato dalla Piana centrale, prima e dopo il salto di sette anni.", sourceLabel: "Zelda Wiki · mappa di gioco", sourceUrl: wikiFile("OOT3D Map of Hyrule.png"), clean: false }
    ],
    "a-link-to-the-past": [
      { id: "light-world", title: "Mondo della Luce", image: "assets/maps/a-link-to-the-past/light-world.png", alt: "Mappa muta del Mondo della Luce in A Link to the Past", note: "La geografia originaria di Hyrule prima del passaggio attraverso lo Specchio Magico.", sourceLabel: "Zelda Wiki · mappa di gioco", sourceUrl: wikiFile("ALttP Light World Map.png"), clean: true },
      { id: "dark-world", title: "Mondo Oscuro", image: "assets/maps/a-link-to-the-past/dark-world.png", alt: "Mappa muta del Mondo Oscuro in A Link to the Past", note: "La trasformazione del Sacro Reame: stessa struttura, luoghi e percorsi profondamente alterati.", sourceLabel: "Zelda Wiki · mappa di gioco", sourceUrl: wikiFile("ALttP Dark World Map.png"), clean: true }
    ],
    "links-awakening": [
      { id: "world", title: "Isola di Koholint", image: "assets/maps/links-awakening/world.png", alt: "Mappa dell'isola di Koholint in Link's Awakening", note: "La mappa completa dell'isola sognata dal Pesce Vento, nell'edizione Nintendo Switch.", sourceLabel: "Zelda Wiki · mappa di gioco", sourceUrl: wikiFile("LANS World Map.png"), clean: false }
    ],
    "oracle-of-ages": [
      { id: "present", title: "Labrynna nel presente", image: "assets/maps/oracle-of-ages/present.png", alt: "Mappa di Labrynna nel presente in Oracle of Ages", note: "La Labrynna contemporanea esplorata da Link attraverso i portali temporali.", sourceLabel: "Zelda Wiki · mappa di gioco", sourceUrl: wikiFile("Labrynna Present Map.png"), clean: true },
      { id: "past", title: "Labrynna nel passato", image: "assets/maps/oracle-of-ages/past.png", alt: "Mappa di Labrynna nel passato in Oracle of Ages", note: "La stessa terra secoli prima, con coste, città e passaggi ancora diversi.", sourceLabel: "Zelda Wiki · mappa di gioco", sourceUrl: wikiFile("Labrynna Past Map.png"), clean: true }
    ],
    "oracle-of-seasons": [
      { id: "holodrum", title: "Holodrum", image: "assets/maps/oracle-of-seasons/holodrum.png", alt: "Mappa muta di Holodrum in Oracle of Seasons", note: "Versione senza griglia editoriale della regione trasformata dal ciclo delle stagioni.", sourceLabel: "Zelda Wiki · mappa di gioco", sourceUrl: wikiFile("Holodrumnogrid.png"), clean: true },
      { id: "subrosia", title: "Subrosia", image: "assets/maps/oracle-of-seasons/subrosia.png", alt: "Mappa di Subrosia in Oracle of Seasons", note: "Il mondo sotterraneo dei Subrosiani, raggiungibile tramite portali disseminati a Holodrum.", sourceLabel: "Zelda Wiki · mappa di gioco", sourceUrl: wikiFile("Subrosia Complete.png"), clean: true }
    ],
    "a-link-between-worlds": [
      { id: "hyrule", title: "Hyrule", image: "assets/maps/a-link-between-worlds/hyrule.png", alt: "Mappa di Hyrule in A Link Between Worlds", note: "La Hyrule attraversata trasformandosi in dipinto sulle pareti.", sourceLabel: "Zelda Wiki · mappa di gioco", sourceUrl: wikiFile("ALBW Hyrule Map.png"), clean: true },
      { id: "lorule", title: "Lorule", image: "assets/maps/a-link-between-worlds/lorule.png", alt: "Mappa di Lorule in A Link Between Worlds", note: "Il regno speculare e frammentato governato dalla principessa Hilda.", sourceLabel: "Zelda Wiki · mappa di gioco", sourceUrl: wikiFile("ALBW Lorule Map.png"), clean: true }
    ],
    "tri-force-heroes": [
      { id: "world", title: "Le Terre Desolate", image: "assets/maps/tri-force-heroes/world.png", alt: "Mappa delle Terre Desolate in Tri Force Heroes", note: "La schermata autentica con cui vengono scelte le aree cooperative; il gioco non usa un overworld continuo.", sourceLabel: "Zelda Wiki · schermata di gioco", sourceUrl: wikiFile("TFH Drablands Map.png"), clean: false }
    ],
    "echoes-of-wisdom": [
      { id: "world", title: "Hyrule degli echi", image: "assets/maps/echoes-of-wisdom/world.png", alt: "Mappa di Hyrule in Echoes of Wisdom", note: "La grande Hyrule esplorata da Zelda, con regioni classiche ricomposte intorno alle fratture.", sourceLabel: "Zelda Wiki · mappa di gioco", sourceUrl: wikiFile("EoW Map of Hyrule.png"), clean: true }
    ],
    "the-legend-of-zelda": [
      { id: "world", title: "L'Hyrule originaria", image: "assets/maps/the-legend-of-zelda/world.png", alt: "Mappa muta dell'overworld del primo The Legend of Zelda", note: "Il mosaico completo dell'overworld NES, senza indicazioni di soluzione sovrapposte.", sourceLabel: "Zelda Wiki · ricostruzione dall'area di gioco", sourceUrl: wikiFile("TLoZ Overworld.png"), clean: true }
    ],
    "zelda-ii-the-adventure-of-link": [
      { id: "world", title: "La grande Hyrule", image: "assets/maps/zelda-ii-the-adventure-of-link/world.png", alt: "Mappa di Hyrule in Zelda II The Adventure of Link", note: "La carta del vasto regno attraversato fra città, palazzi e regioni orientali.", sourceLabel: "Zelda Wiki · mappa di gioco", sourceUrl: wikiFile("TAoL Hyrule Map.png"), clean: true }
    ],
    "majoras-mask": [
      { id: "world", title: "Termina", image: "assets/maps/majoras-mask/world.png", alt: "Mappa di Termina in Majora's Mask 3D", note: "La terra parallela organizzata intorno a Cronopoli e alle quattro regioni cardinali.", sourceLabel: "Zelda Wiki · artwork cartografico", sourceUrl: wikiFile("MM3D Termina Map Artwork.png"), clean: false }
    ],
    "twilight-princess": [
      { id: "world", title: "Hyrule al crepuscolo", image: "assets/maps/twilight-princess/world.png", alt: "Mappa di Hyrule in Twilight Princess", note: "La mappa di gioco del regno diviso fra le province di Ordona, Firone, Eldin e Ranel.", sourceLabel: "Zelda Wiki · mappa di gioco", sourceUrl: wikiFile("TP Hyrule Map.png"), clean: true }
    ],
    "four-swords-adventures": [
      { id: "world", title: "Otto regioni di Hyrule", image: "assets/maps/four-swords-adventures/world.png", alt: "Mappa delle otto regioni di Four Swords Adventures", note: "La schermata di selezione che ordina l'avventura in otto grandi regioni e relativi livelli.", sourceLabel: "Zelda Wiki · schermata di gioco", sourceUrl: wikiFile("FSA Overworld.png"), clean: false }
    ],
    "the-wind-waker": [
      { id: "world", title: "Il Grande Mare", image: "assets/maps/the-wind-waker/world.png", alt: "Carta nautica del Grande Mare in The Wind Waker", note: "La carta nautica a quarantanove quadranti aggiornata dai Pesci Parlanti durante il viaggio.", sourceLabel: "Zelda Wiki · carta nautica di gioco", sourceUrl: wikiFile("TWW Great Sea Map.png"), clean: true }
    ],
    "phantom-hourglass": [
      { id: "world", title: "Il Mare del Re Mar", image: "assets/maps/phantom-hourglass/world.png", alt: "Quattro carte nautiche combinate di Phantom Hourglass", note: "Le quattro carte nautiche riunite in una sola vista, senza annotazioni aggiunte.", sourceLabel: "Zelda Wiki · carte nautiche di gioco", sourceUrl: wikiFile("PH Sea Charts Combined.png"), clean: true }
    ],
    "spirit-tracks": [
      { id: "world", title: "Nuova Hyrule", image: "assets/maps/spirit-tracks/world.png", alt: "Mappa ferroviaria di Nuova Hyrule in Spirit Tracks", note: "La rete completa dei binari sacri che collega i quattro reami e la Torre degli Spiriti.", sourceLabel: "Zelda Wiki · mappa ferroviaria", sourceUrl: wikiFile("ST New Hyrule Map.png"), clean: true }
    ],
    "breath-of-the-wild": [
      { id: "world", title: "Hyrule selvaggia", image: "assets/maps/breath-of-the-wild/world-blank.jpg", alt: "Mappa muta e senza spoiler di Hyrule in Breath of the Wild", note: "Una vista pulita della topografia di Hyrule: nessun nome, indicatore o segreto sovrapposto.", sourceLabel: "GamePro · mappa senza spoiler", sourceUrl: "https://www.gamepro.de/artikel/zelda-breath-of-the-wild-map-karte,3377689.html", clean: true }
    ],
    "tears-of-the-kingdom": [
      { id: "sky", title: "Cielo", image: "assets/maps/tears-of-the-kingdom/sky.jpg", alt: "Mappa completa del cielo in Tears of the Kingdom", note: "Le isole celesti distribuite sopra Hyrule; restano soltanto i simboli appartenenti alla mappa di gioco.", sourceLabel: "PowerPyx · mappa di gioco", sourceUrl: "https://www.powerpyx.com/zelda-tears-of-the-kingdom-full-world-map-revealed/", clean: false },
      { id: "surface", title: "Superficie", image: "assets/maps/tears-of-the-kingdom/surface.jpg", alt: "Mappa completa della superficie in Tears of the Kingdom", note: "La superficie di Hyrule dopo il Cataclisma, mostrata integralmente e senza nomi editoriali.", sourceLabel: "PowerPyx · mappa di gioco", sourceUrl: "https://www.powerpyx.com/zelda-tears-of-the-kingdom-full-world-map-revealed/", clean: false },
      { id: "depths", title: "Sottosuolo", image: "assets/maps/tears-of-the-kingdom/depths.jpg", alt: "Mappa completa del sottosuolo in Tears of the Kingdom", note: "Il Sottosuolo delle Radici della Luce, esteso quanto la superficie e mostrato come livello autonomo.", sourceLabel: "PowerPyx · mappa di gioco", sourceUrl: "https://www.powerpyx.com/zelda-tears-of-the-kingdom-full-world-map-revealed/", clean: false }
    ],
    "hyrule-warriors": [
      { id: "world", title: "Hyrule riunificata", image: "assets/maps/hyrule-warriors/world.png", alt: "Mappa fusa di Hyrule in Hyrule Warriors", note: "La Hyrule risultante dalla fusione di epoche differenti provocata dai portali di Cia.", sourceLabel: "Zelda Wiki · mappa di gioco", sourceUrl: wikiFile("HW Hyrule Merged.png"), clean: true }
    ],
    "age-of-calamity": [
      { id: "before", title: "Prima della Calamità", image: "assets/maps/age-of-calamity/before.png", alt: "Mappa di Hyrule prima della Grande Calamità in Age of Calamity", note: "Il regno ancora integro all'inizio della guerra contro la Calamità Ganon.", sourceLabel: "Zelda Wiki · mappa di gioco", sourceUrl: wikiFile("AoC Hyrule Map.png"), clean: true },
      { id: "after", title: "Dopo l'assalto", image: "assets/maps/age-of-calamity/after.png", alt: "Mappa di Hyrule durante la Grande Calamità in Age of Calamity", note: "La stessa Hyrule trasformata dall'avanzata della Calamità e dalla nuova linea temporale.", sourceLabel: "Zelda Wiki · mappa di gioco", sourceUrl: wikiFile("AoC Calamity Hyrule Map.png"), clean: true }
    ],
    "age-of-imprisonment": [
      { id: "sky", title: "Cielo", image: "assets/maps/age-of-imprisonment/sky.jpg", alt: "Mappa del cielo in Hyrule Warriors L'Era dell'Esilio", note: "La schermata autentica del livello celeste nell'Hyrule dell'epoca di Rauru e Sonia.", sourceLabel: "Dengeki Online · schermata di gioco", sourceUrl: "https://dengekionline.com/article/202511/56552", clean: false },
      { id: "surface", title: "Superficie", image: "assets/maps/age-of-imprisonment/surface.jpg", alt: "Mappa della superficie in Hyrule Warriors L'Era dell'Esilio", note: "La superficie della prima Hyrule, usata per selezionare battaglie e attività della Guerra dell'Esilio.", sourceLabel: "Dengeki Online · schermata di gioco", sourceUrl: "https://dengekionline.com/article/202511/56552", clean: false },
      { id: "depths", title: "Sottosuolo", image: "assets/maps/age-of-imprisonment/depths.jpg", alt: "Mappa del sottosuolo in Hyrule Warriors L'Era dell'Esilio", note: "Il livello sotterraneo dell'antica Hyrule, distinto dalla superficie e dalle isole celesti.", sourceLabel: "Dengeki Online · schermata di gioco", sourceUrl: "https://dengekionline.com/article/202511/56552", clean: false }
    ],
    "cadence-of-hyrule": [
      { id: "world", title: "Hyrule al ritmo", image: "assets/maps/cadence-of-hyrule/world.png", alt: "Mappa di Hyrule in Cadence of Hyrule", note: "La mappa generata per l'avventura ritmica, mostrata dalla sua autentica schermata di gioco.", sourceLabel: "Zelda Wiki · schermata di gioco", sourceUrl: wikiFile("CoH Map.png"), clean: false }
    ],
    "links-crossbow-training": [
      { id: "world", title: "Gli scenari del Crepuscolo", image: "assets/maps/twilight-princess/world.png", alt: "Mappa di Hyrule degli scenari usati in Link's Crossbow Training", note: "Il gioco riutilizza i luoghi di Twilight Princess e non possiede un proprio overworld: questa è la mappa autentica dei suoi scenari di riferimento.", sourceLabel: "Nintendo · descrizione ufficiale degli scenari", sourceUrl: "https://www.nintendo.com/en-gb/Games/Wii/Link-s-Crossbow-Training-281782.html", clean: true }
    ],
    "tingles-rosy-rupeeland": [
      { id: "prairie", title: "Prateria natale", image: "assets/maps/tingles-rosy-rupeeland/prairie.png", alt: "Mappa della Prateria natale in Tingle's Rosy Rupeeland", note: "La prima grande regione cartografata da Tingle nella sua ricerca di rupie.", sourceLabel: "Zelda Wiki · mappa di gioco", sourceUrl: wikiFile("FPTRR Hometown Prairie Map.png"), clean: true },
      { id: "forest", title: "Foresta Deku", image: "assets/maps/tingles-rosy-rupeeland/forest.png", alt: "Mappa della Foresta Deku in Tingle's Rosy Rupeeland", note: "La regione boscosa ricostruita direttamente dagli ambienti del gioco.", sourceLabel: "Zelda Wiki · mappa di gioco", sourceUrl: wikiFile("FPTRR Deku Forest.png"), clean: true },
      { id: "mountain", title: "Monte Desma", image: "assets/maps/tingles-rosy-rupeeland/mountain.png", alt: "Mappa del Monte Desma in Tingle's Rosy Rupeeland", note: "La regione montuosa della spedizione di Tingle.", sourceLabel: "Zelda Wiki · mappa di gioco", sourceUrl: wikiFile("FPTRR Mount Desma.png"), clean: true },
      { id: "ice", title: "Piana ghiacciata", image: "assets/maps/tingles-rosy-rupeeland/ice.png", alt: "Mappa della Piana ghiacciata in Tingle's Rosy Rupeeland", note: "Una delle ultime regioni cartografate nel viaggio verso Rupilandia.", sourceLabel: "Zelda Wiki · mappa di gioco", sourceUrl: wikiFile("FPTRR Icy Plain.png"), clean: true }
    ],
    "bs-the-legend-of-zelda": [
      { id: "world", title: "Hyrule via satellite", image: "assets/maps/bs-the-legend-of-zelda/world.png", alt: "Mappa muta dell'overworld di BS The Legend of Zelda", note: "Ricostruzione completa della prima mappa trasmessa via Satellaview, senza soluzioni o etichette sovrapposte.", sourceLabel: "The Spriters Resource · estrazione di gioco", sourceUrl: "https://www.spriters-resource.com/snes/bszelda/asset/158022/", clean: true }
    ],
    "ancient-stone-tablets": [
      { id: "world", title: "Hyrule delle tavolette", image: "assets/maps/ancient-stone-tablets/world.png", alt: "Mappa di Hyrule in Ancient Stone Tablets", note: "L'overworld usato nei quattro episodi Satellaview, ricomposto in una sola carta.", sourceLabel: "Zelda Wiki · mappa di gioco", sourceUrl: wikiFile("AST Hyrule Map.png"), clean: true }
    ],
    "game-and-watch-zelda": [
      { id: "labyrinth", title: "Il labirinto tascabile", image: "assets/maps/game-and-watch-zelda/labyrinth.jpg", alt: "Schermate e mappa del labirinto del Game and Watch Zelda", note: "Il dispositivo non possiede un overworld: il piccolo tracciato sulla schermata inferiore è la sua autentica mappa di navigazione.", sourceLabel: "Zelda Wiki · dispositivo e schermate originali", sourceUrl: wikiFile("Game-watch-zelda-all.jpg"), clean: false }
    ],
    "link-the-faces-of-evil": [
      { id: "world", title: "Koridai", image: "assets/maps/link-the-faces-of-evil/world-unmarked.png", alt: "Mappa muta di Koridai in Link The Faces of Evil", note: "Versione non contrassegnata della mappa interna di Koridai, senza nomi o indicatori aggiunti.", sourceLabel: "VGMaps · mappa di gioco non contrassegnata", sourceUrl: "https://www.vgmaps.com/atlas/CD-i/index.htm", clean: true }
    ],
    "zelda-the-wand-of-gamelon": [
      { id: "world", title: "Gamelon", image: "assets/maps/zelda-the-wand-of-gamelon/world-unmarked.png", alt: "Mappa muta di Gamelon in Zelda The Wand of Gamelon", note: "Versione non contrassegnata della mappa interna di Gamelon, senza testo sovrapposto.", sourceLabel: "VGMaps · mappa di gioco non contrassegnata", sourceUrl: "https://www.vgmaps.com/atlas/CD-i/index.htm", clean: true }
    ],
    "zeldas-adventure": [
      { id: "world", title: "Tolemac", image: "assets/maps/zeldas-adventure/world.png", alt: "Mappa completa di Tolemac in Zelda's Adventure", note: "La grande carta di Tolemac ricostruita dalle aree esplorabili del gioco CD-i.", sourceLabel: "Zelda Wiki · mappa di gioco", sourceUrl: wikiFile("ZA Tolemac Map.png"), clean: true }
    ]
  };

  window.ZELDA_GAME_MAPS = Object.freeze(maps);
})();