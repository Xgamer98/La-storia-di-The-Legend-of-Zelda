(function () {
  "use strict";

  const IMG = Object.freeze({
    kingdom: "assets/images/hero-kingdom.png",
    origins: "assets/images/era-origini.png",
    sea: "assets/images/era-mare.png",
    wild: "assets/images/era-selvaggia.png"
  });

  const sources = Object.freeze({
    note: "Fonti ufficiali Nintendo usate per verificare ordine cronologico, relazioni e stato dei titoli. I testi narrativi sono rielaborazioni originali.",
    sourceLinks: Object.freeze([
      Object.freeze({ label: "The Legend of Zelda — cronologia ufficiale", url: "https://zelda.nintendo.com/about/" }),
      Object.freeze({ label: "Nintendo Japan — History of The Legend of Zelda", url: "https://www.nintendo.com/jp/character/zelda/en/history/index.html" }),
      Object.freeze({ label: "Breath of the Wild — sito ufficiale", url: "https://zelda.nintendo.com/breath-of-the-wild/" }),
      Object.freeze({ label: "Tears of the Kingdom — sito ufficiale", url: "https://zelda.nintendo.com/tears-of-the-kingdom/" }),
      Object.freeze({ label: "Nintendo Italia — Hyrule Warriors: L’era della calamità", url: "https://www.nintendo.com/it-it/Giochi/Giochi-per-Nintendo-Switch/Hyrule-Warriors-L-era-della-calamita-1838129.html" }),
      Object.freeze({ label: "Nintendo Italia — Hyrule Warriors: L’era dell’esilio", url: "https://www.nintendo.com/it-it/Giochi/Giochi-per-Nintendo-Switch-2/Hyrule-Warriors-L-era-dell-esilio-2789659.html" }),
      Object.freeze({ label: "Nintendo — Echoes of Wisdom", url: "https://www.nintendo.com/us/gaming-systems/switch/games/the-legend-of-zelda-echoes-of-wisdom/" })
    ])
  });

  const generalChapters = [
    {
      title: "La creazione e il dono delle dee",
      eyebrow: "Prima di Hyrule",
      paragraphs: [
        "La storia di Zelda comincia prima dei castelli, delle dinastie e perfino del nome Hyrule. Secondo il mito tramandato in Ocarina of Time, Din plasmò la terra, Nayru stabilì l’ordine e Farore generò la vita destinata ad abitarla. Al termine della creazione, le tre dee lasciarono nel mondo la Triforza: tre triangoli d’oro legati a Potere, Saggezza e Coraggio. La reliquia non giudica moralmente chi la tocca; amplifica un desiderio e riflette l’equilibrio interiore del suo possessore. Se le tre virtù non sono in armonia, la Triforza si divide e soltanto una parte rimane a chi l’ha reclamata. Nasce così il centro simbolico dell’intera saga: un potere assoluto che nessuno può controllare senza rivelare la propria natura.",
        "La custodia della Triforza fu affidata alla dea Hylia. Quando il demone primordiale Mortiphera guidò le sue orde contro il mondo, Hylia sollevò in cielo una parte della terra e gli esseri umani che vi abitavano, sottraendoli alla guerra. Rimasta sulla superficie, combatté insieme alle tribù sopravvissute e riuscì a sigillare il nemico, ma comprese che il vincolo non sarebbe durato per sempre. Poiché le divinità non potevano usare direttamente la Triforza, preparò un piano destinato a compiersi attraverso esseri mortali: rinunciare alla propria natura divina, rinascere come Zelda e affidare il futuro al coraggio di un eroe capace di scegliere, fallire e rialzarsi.",
        "Questo racconto originario fornisce alla saga un linguaggio comune, ma non trasforma ogni avventura nella ripetizione letterale della precedente. Link e Zelda indicano spesso persone diverse, separate da secoli o millenni; anche Ganondorf non è automaticamente la medesima incarnazione in ogni epoca. Ciò che ritorna è soprattutto una struttura: il potere che tenta di dominare, la saggezza che conserva la memoria e il coraggio che agisce quando ogni certezza è crollata. La cronologia di Zelda è quindi sia storia sia mito. Regni interi possono scomparire, i nomi dei luoghi possono migrare e gli eventi diventare leggende, mentre alcuni simboli continuano a riemergere come tracce di un passato più antico di qualunque archivio."
      ],
      quote: "Prima dei regni, il mondo imparò a custodire un desiderio.",
      image: IMG.origins
    },
    {
      title: "Skyward Sword e la nascita dell’eroe",
      eyebrow: "L’era del cielo",
      paragraphs: [
        "In Skyward Sword gli esseri umani vivono a Oltrenuvola, ignari della vastità della superficie nascosta sotto una coltre di nubi. Link è un giovane cavaliere in addestramento e Zelda è la sua amica d’infanzia, non ancora una principessa nel senso dinastico che il nome assumerà in seguito. Un tornado evocato da Ghirahim trascina Zelda verso il basso e costringe Link ad attraversare il confine tra cielo e terra. Guidato da Faih, lo spirito della Spada della Dea, l’eroe scopre foreste, vulcani e deserti segnati dall’antica guerra. Zelda, accompagnata da Impa, percorre nel frattempo un cammino parallelo e recupera gradualmente la memoria della dea Hylia, comprendendo il sacrificio per il quale è rinata.",
        "Il viaggio trasforma la Spada della Dea attraverso le fiamme sacre e la consacrazione di Zelda, fino a farne la Spada Suprema. Link attraversa porte temporali, riunisce la Triforza e usa il suo desiderio per distruggere l’Avatar del Re Demone nel presente. Ghirahim reagisce portando Zelda nel passato e liberando Mortiphera prima che il sigillo sia completo. Link affronta allora il demone nella sua forma originaria e lo sconfigge; Faih accoglie nella lama ciò che resta della sua essenza. La vittoria non cancella tuttavia ogni minaccia: l’odio del nemico continuerà a perseguitare coloro che incarnano lo spirito dell’eroe e il sangue della dea.",
        "Dopo la battaglia, Zelda sceglie di rimanere sulla superficie e Link decide di restarle accanto. Skyward Sword non mostra ancora la fondazione formale del regno di Hyrule, ma pone tutte le sue premesse: il ritorno dell’umanità sulla terra, la discendenza mortale di Hylia, la custodia della Spada Suprema e il legame tra la famiglia di Zelda e il potere sacro. La storia conosciuta non nasce dunque da una conquista, bensì da un ritorno. Il cielo, che aveva protetto gli esseri umani durante la catastrofe, cessa di essere un rifugio definitivo; la superficie ferita diventa il luogo nel quale costruire una comunità."
      ],
      quote: "La prima discesa fu anche il primo ritorno a casa.",
      image: IMG.kingdom
    },
    {
      title: "Il regno, i Minish e la Quadrispada",
      eyebrow: "Le prime ere di Hyrule",
      paragraphs: [
        "Fra Skyward Sword e The Minish Cap trascorrono generazioni che i giochi descrivono solo in parte. Il Regno di Hyrule viene fondato, il ricordo della Triforza si intreccia alla monarchia e il sapere sacro viene protetto attraverso templi, tradizioni e sigilli. Uno degli episodi conservati dalla leggenda riguarda i Minish, minuscoli esseri visibili soprattutto ai bambini, che in un’epoca remota donarono agli uomini la Spada Minish e la Forza Dorata. Quei doni permisero a un antico eroe di respingere i mostri e divennero il fondamento della Festa dei Minish.",
        "Durante la festa, Vaati spezza la lama sacra e pietrifica Zelda nel tentativo di trovare la Forza Dorata. Link parte con Ezero, un saggio Minish trasformato in copricapo dal suo antico allievo. Attraversando il mondo degli uomini e quello minuscolo dei Picori, l’eroe raccoglie i quattro elementi necessari a riforgiare la spada. La nuova Quadrispada può moltiplicare Link e diventa l’arma con cui affrontare Vaati, ormai corrotto dal desiderio di un potere sempre maggiore. Il gioco amplia la mitologia senza dipendere da Ganon e mostra come la salvezza possa arrivare dalla collaborazione con un popolo che quasi nessuno riesce a vedere.",
        "Four Swords riprende questa eredità in un’epoca successiva. Vaati ritorna, rapisce Zelda e costringe Link a estrarre la Quadrispada, dividendosi in quattro eroi che devono cooperare per sigillarlo nuovamente. L’episodio stabilisce una minaccia ricorrente distinta da Ganondorf e prepara il significato che la lama conserverà in Four Swords Adventures. Dopo questi eventi, Hyrule attraversa conflitti interni ricordati come guerra civile. Quando Ocarina of Time ha inizio, la pace è stata ricostruita solo da poco e le ferite politiche non sono scomparse."
      ],
      quote: "Anche il più piccolo popolo può cambiare un intero regno.",
      image: IMG.origins
    },
    {
      title: "Ocarina of Time e i tre destini",
      eyebrow: "Il grande punto di diramazione",
      paragraphs: [
        "All’inizio di Ocarina of Time, Link cresce nella Foresta Kokiri senza sapere di essere un Hylian affidato al Grande Albero Deku durante la guerra civile. Zelda sospetta che Ganondorf stia cercando le chiavi del Sacro Reame. I due tentano di precederlo raccogliendo le Pietre Spirituali e aprendo la Porta del Tempo, ma il loro piano offre involontariamente al Gerudo l’accesso che desiderava. Quando Link estrae la Spada Suprema, il suo corpo troppo giovane viene custodito per sette anni. Ganondorf tocca la Triforza con un cuore squilibrato: la reliquia si divide, lasciandogli il Potere, mentre Saggezza e Coraggio scelgono rispettivamente Zelda e Link.",
        "Link libera i Saggi, attraversa templi corrotti e ritrova Zelda sotto l’identità di Sheik. Nel confronto finale sconfigge Ganondorf e poi Ganon, permettendo ai Saggi di sigillare il nemico. La principessa usa l’Ocarina del Tempo per restituire all’eroe gli anni perduti, ma questo gesto non ricuce semplicemente il passato: crea destini differenti. Nel futuro che Link lascia, la sua vittoria è avvenuta e il mondo continua senza di lui. Nel passato a cui ritorna, il giovane può invece avvertire la famiglia reale. La cronologia considera inoltre una terza possibilità, quella in cui l’eroe viene sconfitto e Ganon ottiene la Triforza completa.",
        "Da questo punto la storia non procede più lungo una sola linea. Il ramo della sconfitta conduce alla Guerra dell’Esilio, alle ere di luce e oscurità e infine al declino dell’antico regno. Il ramo dell’infanzia segue Link dopo il ritorno nel passato e mostra le conseguenze della denuncia di Ganondorf. Il ramo dell’età adulta appartiene invece al mondo salvato che Link ha abbandonato, dove le generazioni successive attendono invano il suo ritorno. Ciascuna linea sviluppa una risposta particolare alla memoria: una conserva una sconfitta, una conosce una minaccia prevenuta e l’ultima ricorda un salvatore destinato a non ricomparire."
      ],
      quote: "Una vittoria può salvare il mondo e dividerne il futuro.",
      image: IMG.kingdom
    },
    {
      title: "La sconfitta dell’eroe e il Mondo Oscuro",
      eyebrow: "Il ramo della sconfitta · Prima parte",
      paragraphs: [
        "Nel destino in cui l’Eroe del Tempo cade, Ganon riunisce la Triforza e viene rinchiuso nel Sacro Reame insieme al suo potere. Quel luogo si trasforma nel Mondo Oscuro, riflesso deformato del desiderio del Re Demone. La successiva Guerra dell’Esilio termina quando i Saggi sigillano l’accesso, ma il confine viene nuovamente minacciato in A Link to the Past. Il mago Agahnim controlla il re e fa scomparire le discendenti dei Saggi, compresa Zelda. Link raccoglie i tre pendenti, estrae la Spada Suprema e attraversa i due mondi per liberare le fanciulle. Dopo aver sconfitto Ganon, usa la Triforza per riparare i danni causati dal suo desiderio.",
        "La cronologia ufficiale aggiornata pone quindi Link’s Awakening, racconto intimo ambientato lontano dal regno. Dopo un naufragio, Link si risveglia sull’isola di Koholint e cerca gli otto strumenti necessari a destare il Pesce Vento. La scoperta che l’isola esiste nel sogno della creatura trasforma la fuga in una scelta dolorosa: svegliare il sognatore significa salvare se stesso e porre fine al mondo e alle relazioni incontrate. Seguono Oracle of Ages e Oracle of Seasons, due avventure connesse nelle quali la Triforza invia Link a Labrynna e Holodrum.",
        "Questa prima parte del ramo non descrive una caduta continua e senza speranza. Ganon viene sconfitto più volte, Zelda viene salvata e la Triforza può ancora restaurare ciò che il male ha corrotto. Il declino riguarda piuttosto la fragilità delle istituzioni e della memoria: ogni vittoria diventa una leggenda che le generazioni future comprendono solo in parte, mentre antichi sigilli richiedono nuovi custodi. A Link to the Past mette in gioco due interi mondi; Link’s Awakening concentra il dramma in un’isola nata da un sogno; gli Oracle collegano terre e tempi lontani."
      ],
      quote: "Dopo la sconfitta, il coraggio cambia nome ma non scompare.",
      image: IMG.sea
    },
    {
      title: "Lorule, gli echi e il declino di Hyrule",
      eyebrow: "Il ramo della sconfitta · Seconda parte",
      paragraphs: [
        "A Link Between Worlds mostra un Hyrule che ricorda gli eventi antichi attraverso dipinti e racconti ormai semplificati. Yuga imprigiona Zelda e i discendenti dei Saggi nei quadri, quindi raggiunge Lorule e si fonde con Ganon. Lorule è un regno parallelo che ha distrutto la propria Triforza per porre fine alle guerre combattute per possederla, provocando invece il lento disfacimento della realtà. La principessa Hilda tenta di sottrarre la Triforza di Hyrule, ma Link, Zelda e Ravio spezzano il ciclo della rapina. Il loro desiderio finale restituisce a Lorule la reliquia perduta, offrendo salvezza senza condannare un altro mondo.",
        "Tri Force Heroes conduce poi un eroe a Hytopia, dove tre combattenti collaborano per annullare la maledizione della principessa Fronzolina. Dopo questa parentesi, la timeline ufficiale colloca Echoes of Wisdom. Link libera Zelda da Ganon, ma viene inghiottito da una fenditura; poco dopo scompaiono anche il re e vaste porzioni del regno. Affiancata dalla creatura Tri, Zelda usa lo Scettro di Tri per creare e combinare echi di oggetti e mostri. La principessa affronta la crisi attraverso osservazione, invenzione e responsabilità politica, fino a opporsi all’entità che divora il mondo attraverso le fenditure.",
        "Seguono l’età aurea e la tragedia della principessa Zelda I, il cui sonno dà origine alla tradizione di chiamare Zelda le figlie della famiglia reale. Nell’era del declino, il primo The Legend of Zelda presenta un Hyrule frammentato: Ganon sottrae la Triforza del Potere, mentre Zelda divide quella della Saggezza in otto parti. Link ricompone la reliquia e sconfigge il nemico. In Zelda II, lo stesso eroe cerca la Triforza del Coraggio, risveglia l’antica principessa e impedisce che il proprio sangue venga usato per resuscitare Ganon."
      ],
      quote: "Quando il regno si spezza, la saggezza ne raccoglie gli echi.",
      image: IMG.origins
    },
    {
      title: "La luna, il crepuscolo e l’eredità nascosta",
      eyebrow: "Il ramo dell’infanzia",
      paragraphs: [
        "Nel ramo dell’infanzia, Link ritorna a un’epoca precedente all’ascesa di Ganondorf, mette in guardia la famiglia reale e raggiunge poi Termina, una terra parallela minacciata da una luna in caduta. Majora’s Mask concentra la vicenda negli stessi tre giorni, ripetuti grazie all’Ocarina del Tempo. Dietro la catastrofe si trova Skull Kid, consumato dalla solitudine e manipolato dalla Maschera di Majora. Link raccoglie maschere che custodiscono identità, ricordi e dolori. Salvare Termina non significa soltanto fermare la luna: richiede ascoltare vite destinate a dimenticare quasi tutto a ogni riavvolgimento.",
        "Generazioni più tardi, Twilight Princess racconta le conseguenze del complotto impedito. Ganondorf viene condannato all’esecuzione, ma sopravvive e i Saggi lo bandiscono nel Regno del Crepuscolo. L’usurpatore Zant usa il suo potere per deporre Midna e invadere Hyrule. Un nuovo Link, trasformato in lupo dal crepuscolo, combatte accanto a lei per ricomporre lo Specchio Oscuro. Il loro rapporto evolve dalla convenienza alla fiducia, mentre Zelda sacrifica la propria sicurezza per il regno. La sconfitta di Zant e Ganondorf libera entrambi i mondi, ma Midna distrugge lo specchio e interrompe il passaggio.",
        "Four Swords Adventures si svolge ancora più avanti. Quando Link estrae la Quadrispada per affrontare Shadow Link, libera involontariamente Vaati dal suo sigillo e torna a dividersi in quattro. Dietro la crisi emerge un nuovo Ganondorf, un Gerudo che viola le leggi del proprio popolo, ottiene un tridente proibito e alimenta il caos dall’ombra. Vaati viene sconfitto e Ganondorf sigillato nella Quadrispada. Il ramo collega così il trauma personale dell’Eroe del Tempo, una condanna contro il Ganondorf che non conquistò Hyrule e la comparsa di una successiva incarnazione del male."
      ],
      quote: "Il passato salvato continua a proiettare la propria ombra.",
      image: IMG.kingdom
    },
    {
      title: "Il Grande Mare e la nascita di un nuovo regno",
      eyebrow: "Il ramo dell’età adulta",
      paragraphs: [
        "Nel futuro dal quale Zelda ha rimandato indietro l’Eroe del Tempo, la vittoria su Ganon resta reale ma Link non è più presente. Quando il nemico ritorna, il popolo attende inutilmente il salvatore. Le dee ordinano agli abitanti scelti di rifugiarsi sulle montagne e sommergono Hyrule sotto un oceano. Secoli dopo, in The Wind Waker, le cime sono diventate isole e il passato sopravvive in stemmi e canti. Un giovane Link dell’Isola Primula parte per salvare la sorella Aril e incontra la pirata Dazel. Il loro viaggio riapre una storia che il Grande Mare sembrava avere sepolto.",
        "Link ricompone la Triforza del Coraggio, mentre Dazel scopre di essere Zelda e discendente della famiglia reale. Ganondorf riunisce le tre parti della reliquia, ma il re Dafnes Nohansen Hyrule formula per primo il desiderio e affida il futuro ai giovani, lasciando che l’antico regno venga cancellato dalle acque. Link sconfigge Ganondorf e la Spada Suprema rimane nel nemico pietrificato. La conclusione rifiuta la restaurazione nostalgica: il vecchio re sceglie di scomparire con Hyrule, mentre Link e Dazel salpano alla ricerca di una terra che non sia una copia del passato.",
        "Phantom Hourglass segue il viaggio nel mondo del Re Mar, dove Dazel viene rapita dalla nave fantasma e Link affronta Bellum con l’aiuto di Linebeck. I protagonisti proseguono poi la ricerca e fondano un nuovo Hyrule. Spirit Tracks è ambientato circa un secolo dopo in quella terra, attraversata da ferrovie che sono anche il sigillo del Re Demone Mallard. Mirona separa lo spirito di Zelda dal corpo, ma la principessa continua a combattere al fianco di Link e può possedere le armature Spettro. Il ramo termina con una rifondazione concreta: una società nuova, costruita da migranti."
      ],
      quote: "Il mare cancellò un regno, non la possibilità di ricominciare.",
      image: IMG.sea
    },
    {
      title: "Eroi, reliquie e mondi riflessi",
      eyebrow: "I temi che uniscono la leggenda",
      paragraphs: [
        "La cronologia diventa più comprensibile quando si separano i ruoli ricorrenti dalle singole persone. Link non è un unico individuo immortale, ma il nome condiviso da eroi diversi; Zelda indica molte principesse della stessa tradizione dinastica e talvolta figure lontane fra loro per temperamento e poteri. Anche Ganondorf può sopravvivere attraverso lunghissimi sigilli oppure ricomparire in una nuova incarnazione. La Spada Suprema, la Triforza e altri oggetti sacri attraversano invece più epoche, pur cambiando custodi e significato. L’Eroe del Tempo, l’Eroe dei Venti e l’Eroe delle Terre Selvagge condividono un archetipo, non una biografia.",
        "Hyrule non è l’unico spazio della saga. Il Sacro Reame può trasformarsi nel Mondo Oscuro; Termina riflette personaggi familiari in una storia autonoma; Lorule possiede una propria Triforza; il Regno del Crepuscolo custodisce i Twili. Koholint nasce nel sogno del Pesce Vento, mentre il mondo del Re Mar altera la percezione del tempo. Le somiglianze geografiche non provano automaticamente una continuità diretta: foreste, vulcani e laghi possono cambiare posizione perché le mappe privilegiano racconto ed esplorazione, oppure perché millenni di storia hanno trasformato radicalmente il paesaggio.",
        "Esistono infine opere che dialogano con la leggenda senza occupare lo stesso livello cronologico. Il primo Hyrule Warriors costruisce un crossover in una continuità separata; Cadence of Hyrule rielabora il mondo attraverso il ritmo; i titoli CD-i autorizzati non fanno parte del canone narrativo Nintendo. Remake e rimasterizzazioni sono nuove edizioni di una storia già presente, non nodi distinti. L’Era della Calamità sviluppa una linea alternativa, mentre L’Era dell’Esilio amplia il passato raccontato in Tears of the Kingdom. Una mappa onesta può mostrare ogni gioco dichiarando con chiarezza il tipo di relazione."
      ],
      quote: "La leggenda ritorna; le persone che la vivono cambiano.",
      image: IMG.sea
    },
    {
      title: "Breath of the Wild e il regno in rovina",
      eyebrow: "La continuità delle Terre Selvagge",
      paragraphs: [
        "Breath of the Wild è presentato dalla storia ufficiale di Nintendo insieme a Tears of the Kingdom, ma senza assegnare esplicitamente i due giochi a uno dei tre rami nati da Ocarina of Time né dichiarare una loro fusione. La distanza temporale è così vasta che eventi un tempo documentati sono diventati miti e frammenti di tradizioni sovrapposte. In questa Hyrule, Ganon appare come la Calamità Ganon, una forza ciclica di rancore. Il regno tenta di interrompere il ciclo recuperando tecnologia Sheikah costruita in un’epoca antichissima: Guardiani, sacrari e quattro Colossi Sacri affidati a campioni scelti fra i diversi popoli.",
        "Diecimila anni prima, un eroe, una principessa e le macchine Sheikah avevano respinto la Calamità. Quando la profezia annuncia il suo ritorno, il re Rhoam prepara lo stesso sistema, ma Ganon corrompe i Guardiani e i Colossi, uccide i Campioni e devasta Hyrule. Link viene ferito mentre protegge Zelda e portato nel Sacrario della Rinascita. La principessa manifesta infine il proprio potere, affida la Spada Suprema all’Albero Deku e raggiunge il castello, dove trattiene la Calamità per un secolo mentre il regno sopravvive senza una struttura centrale.",
        "Link si risveglia senza memoria e ricostruisce la propria identità esplorando liberamente le rovine. Può liberare gli spiriti di Mipha, Daruk, Revali e Urbosa, riconquistare i Colossi e conoscere comunità che hanno continuato a vivere durante l’assenza della monarchia. I ricordi mostrano il peso delle aspettative imposte a Zelda, il silenzio con cui Link affrontava il proprio ruolo e l’impossibilità di prepararsi perfettamente a una catastrofe. La sconfitta della Calamità apre una ricostruzione, ma non ripristina magicamente il vecchio ordine: Hyrule deve essere ricomposta attraverso persone e legami."
      ],
      quote: "Fra le rovine, ricordare diventa una forma di ricostruzione.",
      image: IMG.wild
    },
    {
      title: "L’Era della Calamità e il futuro alternativo",
      eyebrow: "Una diramazione nel passato recente",
      paragraphs: [
        "Hyrule Warriors: L’Era della Calamità parte dagli avvenimenti di cent’anni prima di Breath of the Wild, ma non è una semplice ricostruzione. Nel momento della distruzione del castello, il piccolo Guardiano Terrako si risveglia grazie al potere di Zelda e attraversa un portale temporale, raggiungendo il periodo precedente alla Calamità. Una parte della malvagità di Ganon lo segue e contribuisce alla nascita dell’Araldo Ganon. Terrako avverte gli eroi e modifica fin dall’inizio le condizioni che avevano condotto alla tragedia. Ogni intervento proveniente dal futuro allontana la vicenda dal risultato già conosciuto.",
        "La divergenza diventa irreversibile quando Sidon, Yunobo, Teba e Riju arrivano dal futuro per soccorrere i Campioni all’interno dei Colossi Sacri. Mipha, Daruk, Revali e Urbosa sopravvivono agli scontri che nella storia di Breath of the Wild ne avevano causato la morte; anche re Rhoam sfugge alla caduta. Zelda risveglia il proprio potere, Terrako viene corrotto e poi restaurato, mentre Astor alimenta una versione anticipata della Calamità. La battaglia termina senza il sonno centenario di Link e senza la lunga prigionia di Zelda nel castello.",
        "Questa struttura permette di vivere ciò che Breath of the Wild conosceva attraverso memorie e rovine, ma concede ai personaggi una seconda possibilità che la linea principale non possiede. La relazione corretta non è «prima e poi», bensì «punto di partenza condiviso e conseguenza divergente». In una timeline il gioco deve staccarsi con una linea alternativa dagli anni precedenti alla Calamità, mostrando sia la causa della deviazione sia il suo differente finale. Così la salvezza dei Campioni non viene confusa con il loro sacrificio nella Hyrule esplorata in Breath of the Wild."
      ],
      quote: "Cambiare il passato salva vite e genera un nuovo domani.",
      image: IMG.wild
    },
    {
      title: "Tears of the Kingdom e la Guerra dell’Esilio",
      eyebrow: "Il presente e il passato più remoto",
      paragraphs: [
        "Anni dopo la sconfitta della Calamità, Link e Zelda esplorano i sotterranei del castello e trovano un corpo mummificato trattenuto dal braccio di Rauru. Il sigillo cede: Ganondorf si risveglia, spezza la Spada Suprema e solleva il castello durante il Cataclisma. Zelda precipita nel vuoto stringendo la pietra occulta di Rauru e viene trasportata nel lontano passato; Link sopravvive grazie al braccio del primo re e si risveglia sulle isole celesti. Tears of the Kingdom costruisce così due viaggi connessi tra cielo, superficie, sottosuolo e l’epoca della fondazione.",
        "Rauru, Zonau e primo sovrano della Hyrule mostrata dal gioco, ha fondato il regno insieme a Sonia. Ganondorf simula obbedienza mentre prepara la conquista; uccide Sonia, le sottrae la pietra occulta e diventa il Re dei demoni. Rauru, Zelda e i primi Saggi lo affrontano nella Guerra dell’Esilio, ma non riescono a distruggerlo. Il re sacrifica la propria vita per imprigionarlo sotto il futuro castello. Zelda comprende che la Spada Suprema può rigenerarsi assorbendo energia sacra e inghiotte la propria pietra, diventando il Drago Bianco e custodendo la lama per millenni.",
        "Con il sostegno dei nuovi Saggi, Link raggiunge Ganondorf nelle profondità e lo sconfigge anche nella forma draconica. Rauru e Sonia restituiscono infine Zelda alla forma umana. Hyrule Warriors: L’Era dell’Esilio amplia questa stessa vicenda: Nintendo lo presenta come il racconto completo della Guerra dell’Esilio accennata in Tears of the Kingdom. È quindi un antefatto interno a questa continuità, mentre la posizione della fondazione di Rauru rispetto alle antiche diramazioni resta non precisata dalla cronologia ufficiale. Per questo il titolo è collegato alla pagina di Tears of the Kingdom, ma non inserito nel diagramma classico generale."
      ],
      quote: "Nel tempo più remoto, il futuro affidò a se stesso una spada.",
      image: IMG.wild
    }
  ];

  const games = [
    {
      slug: "skyward-sword",
      title: "The Legend of Zelda: Skyward Sword",
      subtitle: "La nascita della leggenda",
      year: 2011,
      platforms: ["Wii", "Nintendo Switch"],
      branch: "shared",
      status: "official",
      category: "mainline",
      era: "Era della Dea Hylia",
      image: IMG.origins,
      summary: "Molto prima della fondazione di Hyrule, Link lascia Oltrenuvola per ritrovare Zelda sulla superficie. Il viaggio forgia la Spada Suprema, rivela il sacrificio di Hylia e pone le basi del conflitto ciclico della saga.",
      characters: ["Link", "Zelda", "Faih", "Ghirahim", "Impa", "Mortiphera"],
      locations: ["Oltrenuvola", "Foresta di Firone", "Vulcano di Oldin", "Deserto di Ranel", "Terre del Sigillo"],
      artifacts: ["Spada della Dea", "Spada Suprema", "Triforza", "Arpa della Dea", "Pietre del Tempo"],
      themes: ["origine del mito", "sacrificio", "destino", "reincarnazione", "fiducia"],
      beats: [
        "Durante la cerimonia del volo, Link e Zelda celebrano il loro legame; un tornado evocato da Ghirahim trascina però la ragazza sotto la barriera di nuvole.",
        "Guidato da Faih, Link estrae la Spada della Dea e scende sulla superficie, un mondo antico diviso fra Firone, Oldin e Ranel.",
        "Link segue le tracce di Zelda attraverso templi e regioni ostili, mentre Impa la protegge e Ghirahim tenta di usarla per rianimare il proprio padrone.",
        "Nelle Terre del Sigillo, Link affronta più volte l’Avatar dell’Esilio; ogni ritorno della creatura rende urgente il compimento del piano di Hylia.",
        "Attraverso la Porta del Tempo, Zelda rivela di essere la reincarnazione mortale di Hylia e si sigilla nel passato per sostenere la prigionia del demone.",
        "Link supera le Prove Silenti, tempra la lama nelle Fiamme Sacre e conquista la Triforza nel Torrione Celeste, distruggendo l’Avatar nel presente.",
        "Ghirahim rapisce Zelda nel passato e restituisce a Mortiphera la forma originaria; Link insegue il nemico e vince un duello decisivo.",
        "Faih riposa nella Spada Suprema, mentre Link e Zelda scelgono la superficie come futura casa dell’umanità e primo seme di Hyrule."
      ],
      connections: ["the-minish-cap", "ocarina-of-time"]
    },
    {
      slug: "the-minish-cap",
      title: "The Legend of Zelda: The Minish Cap",
      subtitle: "Il popolo invisibile",
      year: 2004,
      platforms: ["Game Boy Advance"],
      branch: "shared",
      status: "official",
      category: "mainline",
      era: "Era della prosperità",
      image: IMG.origins,
      summary: "Vaati spezza la Spada Minish e pietrifica Zelda cercando la Forza Dorata. Con l’aiuto del cappello parlante Ezero, Link impara a rimpicciolirsi, incontra i Minish e riforgia la lama destinata a diventare la Quadrispada.",
      characters: ["Link", "Zelda", "Ezero", "Vaati", "Re Daltus", "Melari"],
      locations: ["Hyrule Town", "Bosco Minish", "Monte Fez", "Paludi di Tabanta", "Palazzo dei Venti"],
      artifacts: ["Spada Minish", "Quadrispada", "Forza Dorata", "Cappello dei Desideri", "Quattro Elementi"],
      themes: ["meraviglia", "amicizia", "ambizione", "prospettiva", "corruzione"],
      beats: [
        "Durante la Festa dei Minish, Vaati vince il torneo, spezza la lama che sigilla i mostri e trasforma Zelda in pietra.",
        "Link viene inviato dai Minish e nel bosco incontra Ezero, che diventa il suo cappello e gli permette di cambiare dimensione.",
        "Per riparare la spada, Link recupera quattro elementi dispersi fra montagne, paludi, rovine e cieli, scoprendo un mondo nascosto dentro Hyrule.",
        "Il fabbro Melari riforgia la lama, che Link potenzia nel Santuario Elementale fino a creare copie di sé capaci di agire all’unisono.",
        "Ezero confessa che Vaati era il suo apprendista e che rubò il Cappello dei Desideri, lasciandosi deformare dall’ossessione per il potere.",
        "Vaati scopre che la Forza Dorata è tramandata dentro Zelda, prende il controllo del castello e avvia un rituale per assorbirla.",
        "Con la Quadrispada, Link raggiunge Vaati prima che il rito sia completo, ne sconfigge le forme mostruose e libera Zelda.",
        "Ezero torna alla propria forma Minish e Zelda usa il Cappello per risanare Hyrule; la Quadrispada resta come nuova custode del regno."
      ],
      connections: ["skyward-sword", "four-swords"]
    },
    {
      slug: "four-swords",
      title: "The Legend of Zelda: Four Swords",
      subtitle: "Il sigillo di Vaati",
      year: 2002,
      platforms: ["Game Boy Advance", "Nintendo DSi"],
      branch: "shared",
      status: "official",
      category: "mainline",
      era: "Era della Quadrispada",
      image: IMG.origins,
      summary: "Il sigillo di Vaati cede e il mago rapisce Zelda. Estraendo la Quadrispada, Link si divide in quattro eroi che devono cooperare per ottenere le chiavi del palazzo e imprigionare nuovamente il nemico.",
      characters: ["Link", "Zelda", "Vaati", "Grandi Fate"],
      locations: ["Santuario della Quadrispada", "Mare di Alberi", "Grotta Talus", "Monte Morte", "Palazzo di Vaati"],
      artifacts: ["Quadrispada", "Chiavi d’Argento", "Chiavi d’Oro", "Rupie"],
      themes: ["cooperazione", "rivalità", "responsabilità", "prigionia", "unità"],
      beats: [
        "Zelda conduce Link al santuario perché avverte che il sigillo si sta indebolendo; Vaati irrompe e la rapisce.",
        "Per inseguirlo, Link estrae la Quadrispada dal piedistallo e viene diviso in quattro copie dello stesso eroe.",
        "I quattro Link attraversano il Mare di Alberi coordinando leve, piattaforme e combattimenti, mentre le rupie alimentano una giocosa competizione.",
        "Nella Grotta Talus gli eroi superano passaggi sotterranei che richiedono strumenti diversi e conquistano le prime chiavi.",
        "Sul Monte Morte affrontano lava, massi e creature sempre più forti, trasformando le chiavi d’argento in chiavi d’oro.",
        "Le chiavi aprono il Palazzo di Vaati, un ultimo labirinto costruito per separare e confondere i quattro eroi.",
        "Vaati assume forme demoniache e attacca con cicloni ed energia oscura, ma la forza congiunta dei Link spezza le sue difese.",
        "Zelda viene liberata, Vaati è nuovamente sigillato e Link ripone la lama, ricomponendo le quattro copie in un solo eroe."
      ],
      connections: ["the-minish-cap", "four-swords-adventures"]
    },
    {
      slug: "ocarina-of-time",
      title: "The Legend of Zelda: Ocarina of Time",
      subtitle: "L’Eroe del Tempo",
      year: 1998,
      platforms: ["Nintendo 64", "Nintendo GameCube", "Nintendo 3DS"],
      branch: "shared",
      status: "official",
      category: "mainline",
      era: "Era dell’Eroe del Tempo",
      image: IMG.kingdom,
      summary: "Un giovane cresciuto fra i Kokiri tenta di fermare Ganondorf, ma l’apertura del Sacro Reame consegna al nemico sette anni di dominio. Il finale è il punto di diramazione della cronologia ufficiale.",
      characters: ["Link", "Zelda", "Ganondorf", "Navi", "Sheik", "Rauru", "Saria", "Impa"],
      locations: ["Foresta Kokiri", "Castello di Hyrule", "Calbarico", "Monte Morte", "Regno degli Zora", "Sacro Reame"],
      artifacts: ["Ocarina del Tempo", "Spada Suprema", "Triforza", "Pietre Spirituali", "Medaglioni dei Saggi"],
      themes: ["tempo", "perdita dell’innocenza", "destino", "potere", "identità"],
      beats: [
        "Link riceve Navi e viene chiamato dal Grande Albero Deku; spezza una maledizione di Ganondorf, ma assiste alla morte dell’albero.",
        "Al castello, Zelda rivela i propri sospetti e affida a Link il compito di ottenere le Pietre Spirituali prima del re dei Gerudo.",
        "Link aiuta Goron e Zora, ma al ritorno Ganondorf ha già attaccato e Zelda gli affida l’Ocarina durante la fuga.",
        "Nel Tempio del Tempo, Link estrae la Spada Suprema, dorme sette anni e consente involontariamente a Ganondorf di entrare nel Sacro Reame.",
        "Risvegliato da Rauru in una Hyrule devastata, Link incontra Sheik, libera cinque Saggi e purifica i loro templi.",
        "Sheik si rivela essere Zelda, settima saggia e portatrice della Saggezza; Ganondorf la cattura e costringe Link a entrare nel castello.",
        "Link sconfigge Ganondorf, fugge dalle rovine e affronta Ganon; la Spada Suprema e il potere dei Saggi permettono di sigillarlo.",
        "Zelda rimanda Link alla sua infanzia: da questo esito nascono il futuro adulto, la linea infantile e il ramo alternativo della sconfitta."
      ],
      connections: ["a-link-to-the-past", "majoras-mask", "the-wind-waker"]
    },
    {
      slug: "a-link-to-the-past",
      title: "The Legend of Zelda: A Link to the Past",
      subtitle: "Luce e ombra su Hyrule",
      year: 1991,
      platforms: ["Super Nintendo", "Game Boy Advance"],
      branch: "defeat",
      status: "official",
      category: "mainline",
      era: "Era della Luce e dell’Oscurità",
      image: IMG.kingdom,
      summary: "Nel ramo della sconfitta, Ganon è sigillato con la Triforza nel Sacro Reame corrotto. Generazioni dopo, Link attraversa Mondo della Luce e Mondo Oscuro per salvare Zelda, liberare sette fanciulle e strappare la reliquia al Re del Male.",
      characters: ["Link", "Zelda", "Agahnim", "Ganon", "Sahasrahla", "Sette Fanciulle"],
      locations: ["Castello di Hyrule", "Boschi Perduti", "Monte Morte", "Mondo Oscuro", "Piramide del Potere"],
      artifacts: ["Spada Suprema", "Triforza", "Specchio Magico", "Perla della Luna", "Pendenti della Virtù"],
      themes: ["dualità", "corruzione", "eroismo", "speranza", "desiderio"],
      beats: [
        "Link riceve nel sonno la richiesta di Zelda, segue lo zio al castello e ne eredita spada e scudo prima di liberare la principessa.",
        "Sahasrahla spiega che Agahnim sta inviando nel Mondo Oscuro le discendenti dei Saggi e indica i tre pendenti necessari alla Spada Suprema.",
        "Fra palazzo, deserto e Torre di Hera, Link conquista le tre virtù e infine estrae la lama dai Boschi Perduti.",
        "Link torna al castello ma non impedisce ad Agahnim di bandire Zelda; dopo il duello viene trascinato a sua volta nel Mondo Oscuro.",
        "La Perla della Luna conserva la forma umana di Link in un regno che riflette i desideri e l’ambizione di Ganon.",
        "Link attraversa sette labirinti e libera le fanciulle imprigionate nei cristalli, rompendo la barriera della Torre di Ganon.",
        "Agahnim viene sconfitto e rivela il proprio legame con Ganon; Link insegue la bestia fino alla Piramide del Potere.",
        "La Spada Suprema e le Frecce d’Argento abbattono Ganon; il desiderio di Link sulla Triforza restaura Hyrule e le sue vittime."
      ],
      connections: ["ocarina-of-time", "links-awakening"]
    },
    {
      slug: "links-awakening",
      title: "The Legend of Zelda: Link’s Awakening",
      subtitle: "Il sogno dell’Isola Koholint",
      year: 1993,
      platforms: ["Game Boy", "Game Boy Color", "Nintendo Switch"],
      branch: "defeat",
      status: "official",
      category: "mainline",
      era: "Era della Luce e dell’Oscurità",
      image: IMG.kingdom,
      summary: "Naufragato su Koholint, Link deve risvegliare il Pesce Vento per tornare a casa. La scoperta che l’isola è un sogno trasforma la fuga in una scelta dolorosa: salvarsi significa cancellare il mondo e le persone incontrate.",
      characters: ["Link", "Marin", "Tarin", "Gufo", "Pesce Vento", "Incubi"],
      locations: ["Isola Koholint", "Villaggio Mabe", "Villaggio degli Animali", "Catena di Tal Tal", "Uovo del Pesce Vento"],
      artifacts: ["Otto Strumenti delle Sirene", "Ballata del Pesce Vento", "Lente d’Ingrandimento", "Chiavi dell’Incubo"],
      themes: ["sogno", "perdita", "libertà", "memoria", "affetto"],
      beats: [
        "Dopo un viaggio di addestramento, Link viene sorpreso da una tempesta e Marin lo trova sulla spiaggia di Koholint.",
        "Un gufo spiega che nessuno può lasciare l’isola finché il Pesce Vento dorme e indica gli otto Strumenti delle Sirene.",
        "Link attraversa grotte, paludi, rovine e montagne, sconfiggendo in ogni labirinto un Incubo che difende il sonno.",
        "Marin confida il desiderio di volare oltre l’isola e far conoscere a tutti la propria canzone, dando un volto umano alla perdita imminente.",
        "Nel Santuario del Volto, un rilievo rivela che Koholint esiste soltanto nel sogno del Pesce Vento.",
        "Recuperato l’ultimo strumento, Link suona la Ballata davanti al grande uovo e apre un labirinto modellato dalla logica onirica.",
        "Gli Incubi assumono le forme di nemici provenienti dai ricordi di Link, ma l’eroe ne sconfigge l’essenza.",
        "Il risveglio dissolve Koholint e Link torna sul mare; il canto di Marin custodisce la possibilità che qualcosa del sogno sia sopravvissuto."
      ],
      connections: ["a-link-to-the-past", "oracle-of-ages", "oracle-of-seasons"]
    },
    {
      slug: "oracle-of-ages",
      title: "The Legend of Zelda: Oracle of Ages",
      subtitle: "Il tempo nelle mani di Veran",
      year: 2001,
      platforms: ["Game Boy Color"],
      branch: "defeat",
      status: "official",
      category: "mainline",
      era: "Era degli Oracoli",
      image: IMG.origins,
      summary: "La Triforza invia Link a Labrynna, dove la maga Veran possiede Nayru, Oracolo del Tempo, e altera il passato. Per ristabilire il flusso della storia, l’eroe viaggia fra due epoche e raccoglie le otto Essenze del Tempo.",
      characters: ["Link", "Nayru", "Veran", "Regina Ambi", "Ralph", "Albero Maku", "Twinrova"],
      locations: ["Labrynna", "Lynna", "Isola Mezzaluna", "Symmetry City", "Torre Nera"],
      artifacts: ["Arpa delle Ere", "Otto Essenze del Tempo", "Seme del Tempo", "Spada Nobile"],
      themes: ["tempo", "causa ed effetto", "possesso", "memoria", "sacrificio"],
      beats: [
        "Richiamato dalla Triforza, Link arriva a Labrynna e incontra Nayru; Veran possiede l’Oracolo e fugge nel passato.",
        "Il rapimento interrompe il tempo e trasforma il presente; Impa affida a Link il compito di inseguire la maga.",
        "L’Arpa delle Ere permette all’eroe di passare fra passato e presente, modificando in un’epoca ostacoli e comunità dell’altra.",
        "Link salva l’Albero Maku da un attacco nel passato e riceve la missione di riunire le otto Essenze del Tempo.",
        "Regioni come Symmetry City e l’Isola Mezzaluna mostrano le conseguenze concrete di ogni cambiamento storico.",
        "Veran abbandona Nayru e possiede la regina Ambi, accelerando la Torre Nera per alimentare il Dolore necessario al piano di Twinrova.",
        "Link entra nella torre, libera Ambi e sconfigge Veran nelle sue forme fatate e mostruose, restituendo stabilità a Labrynna.",
        "In un’avventura collegata con Seasons, Twinrova rapisce Zelda e tenta di resuscitare Ganon, che ritorna incompleto e viene sconfitto da Link."
      ],
      connections: ["links-awakening", "oracle-of-seasons", "a-link-between-worlds"]
    },
    {
      slug: "oracle-of-seasons",
      title: "The Legend of Zelda: Oracle of Seasons",
      subtitle: "Il caos delle stagioni",
      year: 2001,
      platforms: ["Game Boy Color"],
      branch: "defeat",
      status: "official",
      category: "mainline",
      era: "Era degli Oracoli",
      image: IMG.origins,
      summary: "A Holodrum, il generale Onox rapisce Din, Oracolo delle Stagioni, e fa sprofondare il suo tempio. Link deve dominare primavera, estate, autunno e inverno per riunire le otto Essenze della Natura e fermare il rito della distruzione.",
      characters: ["Link", "Din", "Onox", "Albero Maku", "Ricky", "Dimitri", "Moosh", "Twinrova"],
      locations: ["Holodrum", "Horon Village", "Subrosia", "Tempio delle Stagioni", "Castello di Onox"],
      artifacts: ["Scettro delle Stagioni", "Otto Essenze della Natura", "Magnete", "Spada Nobile"],
      themes: ["natura", "ciclo", "distruzione", "adattamento", "equilibrio"],
      beats: [
        "La Triforza invia Link a Holodrum, dove incontra la danzatrice Din prima che Onox la rapisca dentro un cristallo.",
        "Con l’Oracolo imprigionato, il Tempio delle Stagioni sprofonda a Subrosia e il clima cambia senza ordine.",
        "Link recupera lo Scettro delle Stagioni e conquista progressivamente il potere di primavera, estate, autunno e inverno.",
        "Manipolando il clima, l’eroe apre sentieri, trasforma laghi e vegetazione e collega Holodrum al mondo sotterraneo dei Subrosiani.",
        "L’Albero Maku indica le otto Essenze della Natura, custodite in labirinti che mettono alla prova ogni nuovo potere.",
        "Onox usa la prigionia di Din per accendere la Fiamma della Distruzione, una delle tre energie richieste dal piano di Twinrova.",
        "Link raggiunge il castello, spezza il cristallo e affronta Onox, che rivela una forma di drago oscuro prima di essere sconfitto.",
        "Nel finale collegato con Ages, Link unisce le due avventure, salva Zelda e impedisce a Twinrova di completare la resurrezione di Ganon."
      ],
      connections: ["links-awakening", "oracle-of-ages", "a-link-between-worlds"]
    },
    {
      slug: "a-link-between-worlds",
      title: "The Legend of Zelda: A Link Between Worlds",
      subtitle: "Due regni, una sola speranza",
      year: 2013,
      platforms: ["Nintendo 3DS"],
      branch: "defeat",
      status: "official",
      category: "mainline",
      era: "Era d’Oro",
      image: IMG.kingdom,
      summary: "Yuga trasforma le vittime in dipinti e usa Zelda per risvegliare Ganon, mentre Link acquisisce il potere di muoversi sulle pareti. Oltre le crepe lo attende Lorule, un regno morente la cui principessa vuole la Triforza di Hyrule.",
      characters: ["Link", "Zelda", "Yuga", "Hilda", "Ravio", "Sette Saggi"],
      locations: ["Hyrule", "Lorule", "Castello di Hyrule", "Castello di Lorule", "Casa di Ravio"],
      artifacts: ["Spada Suprema", "Triforza", "Pendenti della Virtù", "Bracciale di Ravio", "Dipinti di Yuga"],
      themes: ["parallelismo", "scarsità", "avidità", "altruismo", "scelta"],
      beats: [
        "Link, apprendista fabbro, assiste all’attacco di Yuga e alla trasformazione del saggio Osfala in un dipinto.",
        "Yuga intrappola Link in una parete, ma il Bracciale di Ravio gli permette di staccarsi e muoversi come un affresco.",
        "Riuniti i pendenti, Link estrae la Spada Suprema; Yuga cattura Zelda, raggiunge Lorule e si fonde con Ganon.",
        "La principessa Hilda racconta che Lorule sta crollando perché i suoi antenati distrussero la propria Triforza.",
        "Grazie agli oggetti noleggiati da Ravio, Link libera i Saggi in un ordine flessibile e scopre le simmetrie fra i due regni.",
        "Riuniti i Saggi, Link raggiunge il castello; Hilda svela di aver guidato gli eventi per sottrarre a Hyrule la reliquia completa.",
        "Ravio rivela di essere il corrispettivo loruliano di Link e ferma Hilda; Yuga si ribella alla principessa e viene sconfitto.",
        "Link e Zelda usano la Triforza non per punire Lorule, ma per ripristinare la sua reliquia e offrirgli un nuovo futuro."
      ],
      connections: ["oracle-of-ages", "oracle-of-seasons", "tri-force-heroes"]
    },
    {
      slug: "tri-force-heroes",
      title: "The Legend of Zelda: Tri Force Heroes",
      subtitle: "Tre eroi per Hytopia",
      year: 2015,
      platforms: ["Nintendo 3DS"],
      branch: "defeat",
      status: "official",
      category: "mainline",
      era: "Era d’Oro",
      image: IMG.origins,
      summary: "Nel regno di Hytopia, una strega maledice la principessa Fronzolina costringendola a indossare un abito umiliante impossibile da togliere. Tre eroi in verde attraversano le Terre Selvagge, combinano costumi e formano totem per spezzare l’incantesimo.",
      characters: ["Link", "Principessa Fronzolina", "Re Tuft", "Madame Couture", "Lady Maud", "Tre Eroi"],
      locations: ["Hytopia", "Terre Selvagge", "Boschi", "Vulcano", "Fortezza Celeste"],
      artifacts: ["Costumi magici", "Materiali", "Spada", "Totem degli eroi"],
      themes: ["cooperazione", "identità", "moda", "leggerezza", "fiducia"],
      beats: [
        "La principessa Fronzolina riceve un pacco maledetto e viene imprigionata in un abito nero che semina vergogna nel regno ossessionato dalla moda.",
        "Una profezia annuncia tre eroi riconoscibili da orecchie appuntite, basette e abiti verdi; Link risponde alla chiamata di Hytopia.",
        "Gli avventurieri entrano nelle Terre Selvagge e imparano a sollevarsi in un totem per superare ostacoli a diverse altezze.",
        "Madame Couture trasforma i materiali raccolti in costumi che modificano armi, resistenza e abilità dei tre compagni.",
        "Boschi, fiumi, vulcani e fortezze richiedono una cooperazione sempre più precisa, sia fra giocatori sia fra duplicati controllati da un solo eroe.",
        "Le prove rivelano che Lady Maud ha lanciato la maledizione per imporre il proprio gusto e sfidare il prestigio sartoriale di Hytopia.",
        "I tre eroi raggiungono il suo dominio, resistono agli attacchi legati ai costumi e sconfiggono la strega in una battaglia coordinata.",
        "La maledizione si spezza, Fronzolina torna libera e il regno celebra i tre eroi; la storia conduce ufficialmente a Echoes of Wisdom."
      ],
      connections: ["a-link-between-worlds", "echoes-of-wisdom"]
    },
    {
      slug: "echoes-of-wisdom",
      title: "The Legend of Zelda: Echoes of Wisdom",
      subtitle: "La principessa e il potere degli echi",
      year: 2024,
      platforms: ["Nintendo Switch"],
      branch: "defeat",
      status: "official",
      category: "mainline",
      era: "Era degli Echi",
      image: IMG.origins,
      summary: "Misteriose fenditure inghiottono Link, il re e intere regioni di Hyrule. Zelda, guidata da Tri, usa uno scettro capace di riprodurre oggetti e creature per ricucire il mondo e affrontare l’entità nascosta nel Vuoto.",
      characters: ["Zelda", "Link", "Tri", "Re di Hyrule", "Null", "Generale Wright", "Lueburry"],
      locations: ["Hyrule", "Mondo Evacuo", "Deserto Gerudo", "Acque Jabu", "Vulcano di Oldin"],
      artifacts: ["Scettro di Tri", "Echi", "Energia Primordiale", "Spada di Link", "Cristalli di Forza"],
      themes: ["saggezza attiva", "creatività", "identità", "vuoto", "cooperazione"],
      beats: [
        "Link sconfigge Ganon e libera Zelda, ma una fenditura lo inghiotte; la principessa fugge mentre nuove lacerazioni si aprono in Hyrule.",
        "Impostori generati dal Vuoto accusano Zelda e la rinchiudono; Tri la libera e le affida uno scettro capace di creare echi.",
        "Zelda impara a riprodurre oggetti e mostri, usando combinazioni creative per esplorare e combattere senza imitare il metodo di Link.",
        "La principessa attraversa le regioni di Gerudo, Zora, Goron e Deku, entrando nei mondi immobili creati dalle fenditure.",
        "Ogni grande frattura risanata libera persone intrappolate, restituisce compagni a Tri e smaschera le copie che controllano il regno.",
        "La crisi rivela Null, entità primordiale trattenuta fin dalla creazione e decisa a riportare ogni cosa al vuoto divorando i Tris.",
        "Zelda ritrova Link e i due uniscono saggezza e coraggio nel cuore del Mondo Evacuo, impedendo a Null di impadronirsi dell’Energia Primordiale.",
        "Le fenditure si chiudono, Hyrule viene restaurata e Zelda torna dal proprio popolo come protagonista riconosciuta della salvezza del regno."
      ],
      connections: ["tri-force-heroes", "the-legend-of-zelda"]
    },
    {
      slug: "the-legend-of-zelda",
      title: "The Legend of Zelda",
      subtitle: "La prima impresa",
      year: 1986,
      platforms: ["Famicom Disk System", "NES"],
      branch: "defeat",
      status: "official",
      category: "mainline",
      era: "Era del declino",
      image: IMG.wild,
      summary: "In un Hyrule frammentato, Ganon conquista la Triforza del Potere e rapisce Zelda. Link esplora liberamente il regno, ricompone gli otto frammenti della Triforza della Saggezza e affronta il nemico nel suo covo.",
      characters: ["Link", "Zelda", "Ganon", "Impa", "Anziani di Hyrule"],
      locations: ["Hyrule", "Monte Morte", "Spectacle Rock", "Boschi Perduti", "Cimitero"],
      artifacts: ["Triforza della Saggezza", "Triforza del Potere", "Freccia d’Argento", "Spada Magica", "Flauto"],
      themes: ["esplorazione", "coraggio", "decadenza", "scoperta", "autonomia"],
      beats: [
        "Ganon invade Hyrule e prende la Triforza del Potere; prima di essere catturata, Zelda divide quella della Saggezza in otto frammenti.",
        "Impa fugge in cerca di un eroe ma viene circondata dai seguaci di Ganon; Link interviene e accetta di salvare la principessa.",
        "Senza un percorso imposto, Link esplora foreste, laghi, montagne e coste cercando ingressi segreti e indizi enigmatici.",
        "Nei primi labirinti conquista oggetti che ampliano il mondo accessibile: zattera, scala, candela e flauto trasformano gli ostacoli in direzioni.",
        "Ogni boss sconfitto restituisce un frammento della Saggezza; la reliquia ricomposta apre il cammino all’ultimo labirinto.",
        "A Spectacle Rock, sul Monte Morte, Link trova il vasto covo di Ganon, difeso da passaggi invisibili e nemici estremi.",
        "Ganon combatte diventando invisibile, ma la Spada Magica lo rende vulnerabile e la Freccia d’Argento lo annienta.",
        "Zelda viene liberata e le reliquie tornano alla famiglia reale; la pace è ristabilita, ma i seguaci di Ganon preparano una resurrezione."
      ],
      connections: ["echoes-of-wisdom", "zelda-ii-the-adventure-of-link"]
    },
    {
      slug: "zelda-ii-the-adventure-of-link",
      title: "Zelda II: The Adventure of Link",
      subtitle: "Il coraggio della Triforza",
      year: 1987,
      platforms: ["Famicom Disk System", "NES"],
      branch: "defeat",
      status: "official",
      category: "mainline",
      era: "Era del declino",
      image: IMG.wild,
      summary: "Al compimento dei sedici anni, sul dorso della mano di Link compare il marchio della Triforza. Per risvegliare un’antica Zelda e impedire la resurrezione di Ganon, deve superare sei palazzi e conquistare la Triforza del Coraggio.",
      characters: ["Link", "Principessa Zelda I", "Impa", "Antico Re di Hyrule", "Thunderbird", "Dark Link"],
      locations: ["Castello del Nord", "Grande Hyrule", "Monte Morte", "Sei Palazzi", "Grande Palazzo"],
      artifacts: ["Triforza del Coraggio", "Sei Cristalli", "Pergamena Reale", "Martello", "Croce"],
      themes: ["maturità", "prova", "eredità", "resurrezione", "disciplina"],
      beats: [
        "Sul sedicesimo compleanno di Link appare il simbolo della Triforza e Impa lo conduce al Castello del Nord, dove un’antica Zelda dorme.",
        "Una pergamena dell’antico re spiega che la Triforza del Coraggio è nascosta nel Grande Palazzo dietro prove destinate a un eroe degno.",
        "Link riceve sei cristalli da collocare in altrettanti palazzi, mentre i seguaci di Ganon cercano il suo sangue per rianimare il padrone.",
        "Il viaggio attraversa villaggi, grotte, deserti e mari, dove Link apprende magie e tecniche di spada.",
        "Ogni palazzo culmina nella sconfitta di un guardiano e nella posa di un cristallo, indebolendo la barriera finale.",
        "Dopo l’ultimo sigillo, la strada verso il Grande Palazzo si apre nella regione più pericolosa di Hyrule.",
        "Link abbatte Thunderbird e affronta la propria ombra; vincere Dark Link significa dominare la parte più oscura di sé.",
        "La Triforza del Coraggio completa la reliquia, spezza l’incantesimo sulla principessa e impedisce la resurrezione di Ganon."
      ],
      connections: ["the-legend-of-zelda"]
    },
    {
      slug: "majoras-mask",
      title: "The Legend of Zelda: Majora’s Mask",
      subtitle: "Tre giorni alla fine del mondo",
      year: 2000,
      platforms: ["Nintendo 64", "Nintendo GameCube", "Nintendo 3DS"],
      branch: "child",
      status: "official",
      category: "mainline",
      era: "Era dell’Eroe del Tempo — infanzia",
      image: IMG.kingdom,
      summary: "Dopo essere tornato bambino, l’Eroe del Tempo raggiunge Termina, minacciata dalla caduta della luna. Intrappolato in tre giorni, Link usa maschere cariche di identità e dolore per guarire quattro regioni e liberare Skull Kid da Majora.",
      characters: ["Link", "Skull Kid", "Tatl", "Tael", "Venditore di Maschere", "Majora", "Quattro Giganti"],
      locations: ["Termina", "Cronopoli", "Palude del Sud", "Monte Nevoso", "Grande Baia", "Ikana"],
      artifacts: ["Maschera di Majora", "Ocarina del Tempo", "Maschera Deku", "Maschera Goron", "Maschera Zora"],
      themes: ["lutto", "tempo", "empatia", "identità", "accettazione"],
      beats: [
        "Durante una ricerca personale, Link viene assalito da Skull Kid, che ruba Epona e l’Ocarina e trasforma l’eroe in un Deku.",
        "A Cronopoli, Tatl resta separata da Skull Kid e aiuta Link; il Venditore di Maschere chiede di recuperare Majora.",
        "Allo scadere del terzo giorno, Link riprende l’Ocarina e torna all’alba iniziale; la Canzone della Guarigione racchiude la forma Deku in una maschera.",
        "Link libera Palude, Monte Nevoso, Grande Baia e Ikana, assumendo le identità di un Deku, del Goron Darmani e dello Zora Mikau.",
        "Ripetendo i tre giorni, interviene anche nelle vite degli abitanti; il Taccuino dei Bombers rende visibili promesse e paure che il tempo cancella.",
        "Ogni tempio risveglia uno dei Quattro Giganti, antichi amici di Skull Kid, che possono essere chiamati insieme per fermare la luna.",
        "I Giganti arrestano la caduta, ma Majora abbandona Skull Kid e tenta di completare la catastrofe; Link entra nella luna.",
        "Sconfitte le incarnazioni della maschera, Link vede Termina raggiungere un nuovo giorno e riprende il viaggio portando con sé ciò che ha imparato."
      ],
      connections: ["ocarina-of-time", "twilight-princess"]
    },
    {
      slug: "twilight-princess",
      title: "The Legend of Zelda: Twilight Princess",
      subtitle: "Il regno del crepuscolo",
      year: 2006,
      platforms: ["Nintendo GameCube", "Wii", "Wii U"],
      branch: "child",
      status: "official",
      category: "mainline",
      era: "Era del Crepuscolo",
      image: IMG.kingdom,
      summary: "Secoli dopo la denuncia di Ganondorf, Hyrule viene invasa dal Crepuscolo di Zant. Trasformato in lupo e alleato con l’esiliata Midna, Link ricompone lo Specchio Oscuro e scopre che dietro l’usurpatore agisce ancora Ganondorf.",
      characters: ["Link", "Midna", "Zelda", "Zant", "Ganondorf", "Rusl", "Saggi Antichi"],
      locations: ["Villaggio Tauro", "Piana di Hyrule", "Patibolo del Deserto", "Regno del Crepuscolo", "Castello di Hyrule"],
      artifacts: ["Spada Suprema", "Ombre Fuse", "Specchio Oscuro", "Scettro del Dominio", "Arco dell’Eroe"],
      themes: ["luce e ombra", "identità", "usurpazione", "fiducia", "commiato"],
      beats: [
        "Link vive come pastore a Tauro finché mostri del Crepuscolo rapiscono i bambini; varcata la barriera, viene trasformato in lupo.",
        "Midna lo libera e lo conduce da Zelda, che racconta la resa di Hyrule; la loro alleanza nasce da necessità diverse.",
        "In forma di lupo, Link raccoglie le Lacrime di Luce e risveglia gli spiriti di Firone, Oldin e Ranel.",
        "Riunite le Ombre Fuse, Zant ferisce Midna; Zelda le dona energia e la Spada Suprema libera Link dalla maledizione permanente.",
        "Al Patibolo del Deserto, i Saggi narrano la fallita esecuzione di Ganondorf e il suo esilio nel Regno del Crepuscolo.",
        "Link recupera i frammenti dello Specchio Oscuro; Midna rivela di essere la vera sovrana dei Twili, spodestata da Zant.",
        "Nel Palazzo del Crepuscolo, la Spada Suprema assorbe la luce dei Sol e abbatte Zant, che confessa di aver ricevuto potere da Ganondorf.",
        "Link sconfigge Ganondorf; Midna recupera la forma autentica, torna al proprio regno e distrugge lo Specchio per chiudere il passaggio."
      ],
      connections: ["ocarina-of-time", "majoras-mask", "four-swords-adventures"]
    },
    {
      slug: "four-swords-adventures",
      title: "The Legend of Zelda: Four Swords Adventures",
      subtitle: "I quattro eroi contro l’oscurità",
      year: 2004,
      platforms: ["Nintendo GameCube"],
      branch: "child",
      status: "official",
      category: "mainline",
      era: "Era dell’Ombra",
      image: IMG.kingdom,
      summary: "Quando Shadow Link rapisce Zelda e le Fanciulle del Santuario, Link estrae la Quadrispada e si divide in quattro. Dietro il ritorno di Vaati emerge un nuovo Ganondorf, divenuto Ganon grazie a un tridente proibito.",
      characters: ["Quattro Link", "Zelda", "Vaati", "Ganon", "Shadow Link", "Fanciulle del Santuario"],
      locations: ["Hyrule", "Lago Hylia", "Monte Morte", "Deserto del Dubbio", "Palazzo dei Venti"],
      artifacts: ["Quadrispada", "Specchio Oscuro", "Tridente", "Gioielli Reali", "Perle Lunari"],
      themes: ["cooperazione", "inganno", "rinascita del male", "unità", "ombra"],
      beats: [
        "Zelda e le Fanciulle indagano su nubi oscure; Shadow Link appare nel santuario e le trascina lontano.",
        "Link estrae la Quadrispada, dividendosi in quattro corpi, ma togliere la lama libera anche Vaati dall’antico sigillo.",
        "I quattro eroi attraversano Hyrule salvando le fanciulle e coordinando formazioni per superare trappole costruite per separarli.",
        "Le Perle Lunari aprono varchi verso il Mondo Oscuro, da cui Shadow Link continua ad apparire e infiltrare il regno.",
        "Link libera gli spiriti dei Cavalieri di Hyrule e raccoglie i Gioielli Reali che aprono la Torre dei Venti.",
        "Nel deserto emerge la verità su un Gerudo chiamato Ganondorf, entrato nella piramide proibita per rubare un tridente.",
        "In cima al Palazzo dei Venti, i Link abbattono Vaati, ma Ganon si manifesta come vero artefice della crisi.",
        "Con Zelda e le fanciulle, Link sconfigge Ganon e lo sigilla nella Quadrispada, poi le quattro copie si ricompongono."
      ],
      connections: ["four-swords", "twilight-princess"]
    },
    {
      slug: "the-wind-waker",
      title: "The Legend of Zelda: The Wind Waker",
      subtitle: "Il vento sopra il Grande Mare",
      year: 2002,
      platforms: ["Nintendo GameCube", "Wii U"],
      branch: "adult",
      status: "official",
      category: "mainline",
      era: "Era del Grande Mare",
      image: IMG.sea,
      summary: "Nel futuro lasciato senza eroe, il ritorno di Ganon induce gli dèi a sommergere Hyrule. Secoli dopo, Link salpa per salvare la sorella Aril, scopre il regno sotto le onde e aiuta Dazel ad affrontare l’eredità di Zelda.",
      characters: ["Link", "Dazel", "Ganondorf", "Re Drakar", "Aril", "Medli", "Makorus"],
      locations: ["Isola Primula", "Grande Mare", "Fortezza dei Demoni", "Torre degli Dei", "Hyrule sommersa"],
      artifacts: ["Bacchetta del Vento", "Spada Suprema", "Triforza", "Perle delle Dee", "Scudo Specchio"],
      themes: ["eredità", "libertà", "fine di un regno", "mare", "futuro"],
      beats: [
        "Quando Ganon tornò, nessun eroe apparve; gli dèi ordinarono agli abitanti di salire sulle montagne e seppellirono Hyrule sotto il mare.",
        "Sull’Isola Primula, Aril viene rapita dall’Uccello Mascherato e Dazel conduce Link alla Fortezza dei Demoni.",
        "Il primo salvataggio fallisce; Re Drakar raccoglie Link e lo guida nella ricerca delle tre Perle delle Dee.",
        "La Torre degli Dei apre la via al castello di Hyrule sotto le onde, dove Link estrae la Spada Suprema.",
        "Link libera Aril, ma la lama non può ancora ferire Ganondorf; Dazel scopre di essere la discendente di Zelda.",
        "Medli e Makorus risvegliano il potere della spada, mentre Link ricompone la Triforza del Coraggio dispersa nel Grande Mare.",
        "Ganondorf riunisce la reliquia, ma il re formula per primo il desiderio: cancellare il vecchio regno e dare un futuro ai giovani.",
        "Link e Dazel sconfiggono Ganondorf mentre Hyrule viene sommersa definitivamente, poi salpano per fondare una nuova patria."
      ],
      connections: ["ocarina-of-time", "phantom-hourglass"]
    },
    {
      slug: "phantom-hourglass",
      title: "The Legend of Zelda: Phantom Hourglass",
      subtitle: "Il segreto della Nave Fantasma",
      year: 2007,
      platforms: ["Nintendo DS"],
      branch: "adult",
      status: "official",
      category: "mainline",
      era: "Era del Grande Mare",
      image: IMG.sea,
      summary: "Dazel scompare su una Nave Fantasma e Link approda nel dominio del Re Mar. Con Sciela e il capitano Linebeck esplora nuove isole, forgia la Spada Illusione e combatte Bellum, parassita che divora la forza vitale.",
      characters: ["Link", "Dazel", "Sciela", "Linebeck", "Oshus", "Bellum"],
      locations: ["Isola Melka", "Tempio del Re Mar", "Nave Fantasma", "Isola Goron", "Mondo del Re Mar"],
      artifacts: ["Clessidra Illusione", "Spada Illusione", "Tre Metalli Puri", "Spiriti di Potere, Saggezza e Coraggio"],
      themes: ["tempo", "coraggio", "avidità", "amicizia", "illusione"],
      beats: [
        "Dazel sale sulla Nave Fantasma e scompare; Link tenta di seguirla, cade in mare e si risveglia sull’Isola Melka.",
        "La fata Sciela lo conduce da Oshus, che indica il Tempio del Re Mar; Link convince Linebeck a offrire la nave.",
        "Il tempio drena la vita, ma la Clessidra Illusione offre un tempo limitato di protezione e ogni carta nautica apre nuove isole.",
        "Link libera gli spiriti di Potere, Saggezza e Coraggio; Sciela recupera i ricordi e riconosce la propria natura.",
        "Sulla Nave Fantasma, Link trova Dazel pietrificata; Oshus rivela di essere il Re Mar e spiega il potere di Bellum.",
        "Link raccoglie tre Metalli Puri e li affida al fabbro Zauz, che forgia la Spada Illusione.",
        "Bellum viene sconfitto ma ritorna possedendo Linebeck; Link prevale ancora, liberando l’amico e spezzando il parassita.",
        "Oshus rimanda gli eroi nel loro mondo: per la ciurma sono trascorsi pochi minuti, ma la nave di Linebeck conferma l’avventura."
      ],
      connections: ["the-wind-waker", "spirit-tracks"]
    },
    {
      slug: "spirit-tracks",
      title: "The Legend of Zelda: Spirit Tracks",
      subtitle: "Le rotaie dello spirito",
      year: 2009,
      platforms: ["Nintendo DS"],
      branch: "adult",
      status: "official",
      category: "mainline",
      era: "Era della rinascita di Hyrule",
      image: IMG.sea,
      summary: "Un secolo dopo la fondazione di Nuova Hyrule, le sacre rotaie che imprigionano Mallard iniziano a scomparire. L’apprendista macchinista Link viaggia con lo spirito di Zelda, separato dal corpo, e restaura il sigillo percorrendo il regno in treno.",
      characters: ["Link", "Zelda", "Doruotea", "Tristalpin", "Mirona", "Mallard"],
      locations: ["Nuova Hyrule", "Torre degli Spiriti", "Castello di Hyrule", "Regno Oscuro", "Villaggi Lokomo"],
      artifacts: ["Flauto delle Terre", "Spada Lokomo", "Arco di Luce", "Bussola di Luce", "Mappe Ferroviarie"],
      themes: ["cooperazione", "modernità", "fondazione", "corpo e spirito", "redenzione"],
      beats: [
        "Dazel e i suoi compagni hanno fondato Nuova Hyrule, dove rotaie sacre e Torre degli Spiriti tengono imprigionato Mallard.",
        "Link completa l’addestramento da macchinista e Zelda gli chiede di accompagnarla alla torre per indagare sulla scomparsa dei binari.",
        "Mirona e Tristalpin assalgono il treno, separano lo spirito di Zelda dal corpo e spezzano la Torre degli Spiriti.",
        "Doruotea affida agli eroi il compito di restaurare le Mappe Ferroviarie; Zelda scopre di poter possedere le armature Spettro.",
        "Link visita i santuari regionali e suona il Flauto delle Terre con i Lokomo, riattivando rotaie e piani della torre.",
        "L’eroe conquista la Spada Lokomo, l’Arco e la Bussola di Luce; Tristalpin comprende di essere stato usato e tenta di ribellarsi.",
        "Mallard entra nel corpo di Zelda e fugge sul Treno Demoniaco; Link distrugge il convoglio e la principessa recupera il corpo.",
        "Mallard si fonde con Mirona, ma Link e Zelda lo annientano insieme, restaurando la torre e la libertà di Nuova Hyrule."
      ],
      connections: ["phantom-hourglass"]
    },
    {
      slug: "breath-of-the-wild",
      title: "The Legend of Zelda: Breath of the Wild",
      subtitle: "Il risveglio dopo la Calamità",
      year: 2017,
      platforms: ["Wii U", "Nintendo Switch"],
      branch: "modern",
      status: "unplaced",
      category: "mainline",
      era: "Era delle Terre Selvagge",
      image: IMG.wild,
      summary: "Link si risveglia dopo cento anni in una Hyrule distrutta dalla Calamità Ganon e privo di memoria. Esplorando il regno, ricostruisce il fallimento dei Campioni, libera i Colossi Sacri e raggiunge Zelda al castello.",
      characters: ["Link", "Zelda", "Re Rhoam", "Impa", "Mipha", "Daruk", "Revali", "Urbosa"],
      locations: ["Grande Altopiano", "Castello di Hyrule", "Calbarico", "Villaggio Finterra", "Quattro Colossi Sacri"],
      artifacts: ["Tavoletta Sheikah", "Spada Suprema", "Arco di Luce", "Guardiani", "Colossi Sacri"],
      themes: ["memoria", "fallimento", "libertà", "resilienza", "ricostruzione"],
      beats: [
        "Link si risveglia nel Sacrario della Rinascita senza memoria e riceve una Tavoletta Sheikah che apre il Grande Altopiano.",
        "Lo spirito di re Rhoam rivela che la Calamità distrusse Hyrule cento anni prima e che Zelda la contiene ancora nel castello.",
        "Link attraversa liberamente il regno, incontra Impa e recupera ricordi che ricostruiscono il rapporto con Zelda e i Campioni.",
        "La storia passata mostra che Ganon corrompe Guardiani e Colossi Sacri, uccide Mipha, Daruk, Revali e Urbosa e annienta l’esercito.",
        "Zelda risveglia il potere nel momento in cui protegge Link, lo affida al Sacrario e trattiene la Calamità per un secolo.",
        "Nel presente, Link può riconquistare i quattro Colossi, liberare gli spiriti dei Campioni e ottenere il sostegno dei loro popoli.",
        "Recuperata la Spada Suprema, l’eroe raggiunge il castello e affronta la Calamità, indebolita dall’attacco congiunto dei Colossi.",
        "Zelda imprigiona definitivamente Ganon e si riunisce a Link; i due osservano un regno da ricostruire, non un passato da ripristinare."
      ],
      connections: ["tears-of-the-kingdom", "age-of-calamity"]
    },
    {
      slug: "tears-of-the-kingdom",
      title: "The Legend of Zelda: Tears of the Kingdom",
      subtitle: "Il regno fra cielo e profondità",
      year: 2023,
      platforms: ["Nintendo Switch", "Nintendo Switch 2"],
      branch: "modern",
      status: "unplaced",
      category: "mainline",
      era: "Era del Cataclisma",
      image: IMG.wild,
      summary: "Ganondorf si risveglia sotto il castello, spezza la Spada Suprema e manda Zelda nel passato remoto. Link attraversa cielo, superficie e sottosuolo per riunire i nuovi Saggi, ritrovare la principessa e porre fine alla Guerra dell’Esilio cominciata millenni prima.",
      characters: ["Link", "Zelda", "Ganondorf", "Rauru", "Sonia", "Mineru", "Tulin", "Yunobo", "Sidon", "Riju"],
      locations: ["Isole Celesti", "Hyrule", "Sottosuolo", "Tempio del Tempo", "Castello di Hyrule"],
      artifacts: ["Braccio di Rauru", "Pietre Occulte", "Spada Suprema", "Lacrime del Drago", "Congegni Zonau"],
      themes: ["sacrificio", "fondazione", "tempo", "comunità", "rinascita"],
      beats: [
        "Link e Zelda scoprono Ganondorf mummificato sotto il castello; il sigillo cede, la lama si spezza e la principessa precipita con una pietra occulta.",
        "Link si risveglia sulle isole con il braccio di Rauru e nuovi poteri, mentre il Cataclisma solleva il castello e apre il sottosuolo.",
        "Nel presente, l’eroe indaga sui fenomeni regionali e risveglia Tulin, Yunobo, Sidon e Riju come nuovi Saggi.",
        "Nel passato, Zelda incontra Rauru e Sonia, fondatori della Hyrule mostrata dal gioco, e assiste alla falsa sottomissione di Ganondorf.",
        "Ganondorf uccide Sonia, ruba la pietra e diventa Re dei Demoni; Rauru lo imprigiona sacrificandosi durante la Guerra dell’Esilio.",
        "Zelda trasforma se stessa nel Drago Bianco per nutrire di energia la Spada Suprema per millenni e restituirla a Link.",
        "Riuniti i Saggi e Mineru, Link scende nelle profondità, sconfigge l’esercito e affronta Ganondorf fino alla sua forma di Drago Nero.",
        "Il Drago Bianco aiuta Link nella battaglia finale; Rauru e Sonia restituiscono Zelda alla forma umana e Hyrule rinnova il proprio patto."
      ],
      connections: ["breath-of-the-wild", "age-of-imprisonment"]
    },
    {
      slug: "hyrule-warriors",
      title: "Hyrule Warriors",
      subtitle: "La guerra attraverso le ere",
      year: 2014,
      platforms: ["Wii U", "Nintendo 3DS", "Nintendo Switch"],
      branch: "parallel",
      status: "parallel",
      category: "warriors",
      era: "Continuità del Portale delle Anime",
      image: IMG.kingdom,
      summary: "La guardiana Cia, corrotta dalla gelosia e manipolata da Ganondorf, apre portali verso diverse ere di Hyrule. Link, Zelda, Impa e Lana uniscono eroi provenienti da mondi incompatibili per richiudere le fratture e fermare Ganon.",
      characters: ["Link", "Zelda", "Impa", "Lana", "Cia", "Ganondorf", "Volga", "Wizzro"],
      locations: ["Hyrule Field", "Valle della Veggenza", "Vulcano di Oldin", "Deserto Gerudo", "Castello di Ganon"],
      artifacts: ["Spada Suprema", "Portale delle Anime", "Triforza", "Bastone di Cia"],
      themes: ["crossover", "gelosia", "identità divisa", "alleanza", "potere"],
      beats: [
        "Cia osserva le ere come guardiana, ma l’ossessione per Link permette a Ganondorf di corromperla e separare da lei la parte luminosa Lana.",
        "Un esercito attacca Hyrule; Link, recluta dell’esercito, manifesta la Triforza del Coraggio e parte con Impa alla ricerca di Zelda.",
        "Cia apre il Portale delle Anime e fonde luoghi di Ocarina of Time, Twilight Princess e Skyward Sword nella stessa guerra.",
        "Eroi provenienti dalle diverse epoche si alleano con Link e Lana, mentre Volga e Wizzro proteggono l’avanzata della maga.",
        "Link estrae la Spada Suprema e la sua sicurezza alimenta un lato oscuro che deve affrontare prima di usare davvero il potere della lama.",
        "Cia viene sconfitta e i portali si chiudono, ma le parti dell’anima di Ganondorf riunite attraverso le ere permettono il suo ritorno.",
        "Ganondorf sottrae la Triforza e assume la forma di Ganon; Zelda, Link e gli alleati convergono in una battaglia finale.",
        "Ganon viene sigillato e gli eroi tornano ai propri mondi; Lana assume il ruolo di guardiana in questa continuità separata."
      ],
      connections: ["ocarina-of-time", "twilight-princess", "skyward-sword"]
    },
    {
      slug: "age-of-calamity",
      title: "Hyrule Warriors: L’Era della Calamità",
      subtitle: "Il futuro che rifiuta la tragedia",
      year: 2020,
      platforms: ["Nintendo Switch"],
      branch: "alternate",
      status: "alternate",
      category: "warriors",
      era: "Grande Calamità alternativa",
      image: IMG.wild,
      summary: "Terrako viaggia indietro di cento anni e avverte Hyrule dell’imminente Calamità, cambiando gli eventi ricordati in Breath of the Wild. L’arrivo di guerrieri dal futuro salva i Campioni e crea un esito alternativo.",
      characters: ["Zelda", "Link", "Impa", "Terrako", "Mipha", "Daruk", "Revali", "Urbosa", "Astor"],
      locations: ["Castello di Hyrule", "Piana di Hyrule", "Foresta dei Korogu", "Quattro Colossi Sacri", "Forte Akkala"],
      artifacts: ["Terrako", "Tavoletta Sheikah", "Spada Suprema", "Colossi Sacri", "Araldo Ganon"],
      themes: ["destino alternativo", "viaggio nel tempo", "seconda possibilità", "amicizia", "resistenza"],
      beats: [
        "Durante la caduta del castello, Terrako si risveglia al richiamo di Zelda e attraversa un portale verso gli anni precedenti.",
        "Link, Impa e Zelda trovano il piccolo Guardiano, le cui immagini del futuro convincono il regno ad accelerare i preparativi.",
        "Mipha, Daruk, Revali e Urbosa vengono reclutati come Campioni e imparano a guidare i quattro Colossi Sacri.",
        "Astor coopera con gli Yiga e con un Terrako corrotto, l’Araldo Ganon, per anticipare il ritorno della Calamità.",
        "Quando Ganon invade i Colossi, Sidon, Yunobo, Teba e Riju arrivano dal futuro e salvano i Campioni destinati a morire.",
        "Anche re Rhoam sopravvive; Zelda risveglia il potere e la coalizione di Hyrule respinge la distruzione che nella linea principale aveva vinto.",
        "L’Araldo assorbe Astor e Terrako, ma il legame con Zelda permette al piccolo Guardiano di resistere e sacrificarsi contro Ganon.",
        "Link e Zelda sconfiggono la Calamità, i Campioni restano vivi e Terrako può essere ricostruito: nasce così una linea alternativa."
      ],
      connections: ["breath-of-the-wild"]
    },
    {
      slug: "age-of-imprisonment",
      title: "Hyrule Warriors: L’Era dell’Esilio",
      subtitle: "La guerra della fondazione",
      year: 2025,
      platforms: ["Nintendo Switch 2"],
      branch: "modern",
      status: "unplaced",
      category: "warriors",
      era: "Fondazione della Hyrule di Rauru",
      image: IMG.wild,
      summary: "Zelda, trasportata nell’epoca di Rauru e Sonia, combatte nella Guerra dell’Esilio raccontata attraverso i ricordi di Tears of the Kingdom. Il gioco amplia quell’antefatto, ma non occupa un nodo del diagramma cronologico classico.",
      characters: ["Zelda", "Rauru", "Sonia", "Mineru", "Ganondorf", "Antichi Saggi"],
      locations: ["Antica Hyrule", "Castello della Fondazione", "Terre Gerudo", "Isole Celesti", "Campo della Guerra dell’Esilio"],
      artifacts: ["Pietre Occulte", "Congegni Zonau", "Spada Suprema del futuro", "Braccio di Rauru"],
      themes: ["fondazione", "guerra", "esilio", "sacrificio", "legame fra epoche"],
      beats: [
        "La pietra occulta porta Zelda dal futuro all’epoca di Rauru e Sonia, dove la principessa comprende di trovarsi all’origine della Hyrule che conosce.",
        "Rauru accoglie Zelda e tenta di unire i popoli del giovane regno, mentre Mineru studia congegni Zonau capaci di sostenere la difesa.",
        "Ganondorf guida i Gerudo contro Hyrule e finge poi sottomissione, osservando la forza delle pietre occulte e preparando il tradimento.",
        "Zelda combatte accanto ai fondatori e agli antenati dei Saggi, creando legami fra popoli che nel suo presente erediteranno quelle promesse.",
        "L’assassinio di Sonia e il furto della pietra trasformano Ganondorf nel Re dei Demoni, moltiplicando il suo esercito sulla superficie.",
        "Rauru, Mineru, Zelda e i Saggi organizzano la Guerra dell’Esilio, affidando ai congegni e alla cooperazione ciò che la sola forza non può ottenere.",
        "Il confronto finale non distrugge Ganondorf; Rauru sacrifica il proprio braccio e la vita per sigillarlo sotto il futuro castello.",
        "Zelda resta nel passato e prepara il percorso che condurrà al Drago Bianco e alla Spada Suprema, collegando la guerra a Tears of the Kingdom."
      ],
      connections: ["tears-of-the-kingdom"]
    },
    {
      slug: "cadence-of-hyrule",
      title: "Cadence of Hyrule",
      subtitle: "Il ritmo della Triforza",
      year: 2019,
      platforms: ["Nintendo Switch"],
      branch: "parallel",
      status: "parallel",
      category: "spinoff",
      era: "Hyrule del ritmo",
      image: IMG.origins,
      summary: "Cadence viene trasportata dal proprio mondo in una Hyrule condannata a muoversi al ritmo della musica di Octavo. Risvegliando Link e Zelda, trasforma combattimento ed esplorazione in una danza contro un futuro dominato da Ganon.",
      characters: ["Cadence", "Link", "Zelda", "Octavo", "Ganon", "Aria"],
      locations: ["Castello di Hyrule", "Boschi Perduti", "Monte Morte", "Deserto Gerudo", "Hyrule del futuro"],
      artifacts: ["Triforza", "Liuto d’Oro", "Strumenti dei Campioni", "Spada e scudo"],
      themes: ["ritmo", "crossover", "destino", "cooperazione", "improvvisazione"],
      beats: [
        "Cadence attraversa un portale e si risveglia a Hyrule, dove ogni creatura è costretta a muoversi seguendo un battito magico.",
        "Octavo ha addormentato Link, Zelda e il re, prendendo il controllo del castello con il potere del Liuto d’Oro.",
        "Cadence risveglia Link o Zelda; l’eroe scelto esplora una mappa mutevole combattendo e avanzando a tempo di musica.",
        "I protagonisti attraversano quattro regioni, sconfiggono campioni musicali e raccolgono strumenti necessari ad aprire il castello.",
        "Octavo rivela di aver agito perché ha visto un futuro nel quale Ganon conquista Hyrule e crede di poterlo prevenire da solo.",
        "La sua sconfitta non elimina la profezia: gli eroi vengono proiettati nel futuro che Octavo temeva.",
        "In una Hyrule dominata dal ritmo oscuro, Link, Zelda e Cadence raggiungono Ganon e spezzano la sua composizione.",
        "La Triforza restaura il regno e Cadence può tornare a casa, mentre le avventure aggiuntive mostrano altri punti di vista."
      ],
      connections: ["the-legend-of-zelda", "a-link-to-the-past"]
    },
    {
      slug: "links-crossbow-training",
      title: "Link’s Crossbow Training",
      subtitle: "Le prove dell’arciere",
      year: 2007,
      platforms: ["Wii"],
      branch: "parallel",
      status: "parallel",
      category: "spinoff",
      era: "Esercitazioni del Crepuscolo",
      image: IMG.kingdom,
      summary: "Una raccolta di prove ambientate negli scenari di Twilight Princess, priva di una trama autonoma strutturata. Link affina il tiro con la balestra attraverso bersagli, difese e assalti contro gruppi di nemici.",
      characters: ["Link", "Nemici di Hyrule", "Cavalieri Bulblin"],
      locations: ["Villaggio Tauro", "Piana di Hyrule", "Deserto Gerudo", "Città Celeste"],
      artifacts: ["Balestra", "Bersagli", "Bonus combo"],
      themes: ["precisione", "addestramento", "rapidità", "padronanza", "punteggio"],
      beats: [
        "L’esperienza introduce il tiro a segno in ambienti di Twilight Princess, usando il puntatore Wii per mirare rapidamente.",
        "Le prime prove chiedono di colpire bersagli consecutivi senza errori, costruendo moltiplicatori e disciplina.",
        "Gli scenari diventano più dinamici e Link deve distinguere obiettivi validi, bonus e bersagli da non colpire.",
        "Le sezioni di difesa collocano Link in posizione fissa mentre mostri attaccano da più direzioni.",
        "Le prove Ranger permettono invece di muoversi liberamente e ripulire aree invase entro il tempo limite.",
        "Nemici corazzati e minacce a distanza impongono priorità, precisione e uso intelligente delle finestre di vulnerabilità.",
        "Le ultime missioni combinano movimento, assedio e grandi bersagli, trasformando luoghi noti in arene di addestramento.",
        "Non esiste un epilogo canonico: la progressione culmina nel perfezionamento dei punteggi e nella padronanza della balestra."
      ],
      connections: ["twilight-princess"]
    },
    {
      slug: "tingles-rosy-rupeeland",
      title: "Freshly-Picked Tingle’s Rosy Rupeeland",
      subtitle: "Il prezzo del paradiso",
      year: 2006,
      platforms: ["Nintendo DS"],
      branch: "parallel",
      status: "parallel",
      category: "spinoff",
      era: "Mondo di Rupilandia",
      image: IMG.origins,
      summary: "Un uomo di trentacinque anni accetta la promessa di un paradiso chiamato Rupilandia e assume il nome Tingle. Le rupie diventano denaro e forza vitale, finché il viaggio rivela la natura predatoria di Zio Rupia.",
      characters: ["Tingle", "Zio Rupia", "Pinkle", "Bodyguard Salon", "Cartografi"],
      locations: ["Torre delle Rupie", "Port Town", "Isola Deku", "Montagna", "Rupilandia"],
      artifacts: ["Rupie", "Mappe", "Pentola", "Bottiglie", "Tuta di Tingle"],
      themes: ["avidità", "valore", "contrattazione", "identità", "illusione"],
      beats: [
        "Un uomo senza prospettive incontra Zio Rupia, che gli promette l’accesso a Rupilandia se alimenterà una torre con abbastanza denaro.",
        "Trasformato in Tingle, scopre che le rupie sono anche la sua energia vitale: spendere, perdere o negoziare diventa un rischio fisico.",
        "Pinkle lo guida dalla torre, mentre l’esplorazione di isole e continenti richiede mappe disegnate e vendute ai cartografi.",
        "Tingle cucina ingredienti, commercia informazioni e assume guardie del corpo, imparando che ogni rapporto del mondo ha un prezzo.",
        "I dungeon nascondono tesori e boss, ma il vero progresso dipende dalla capacità di conservare rupie senza rinunciare ad aiutare gli altri.",
        "La crescita della torre avvicina Tingle al paradiso promesso e al tempo stesso rende sempre più evidente l’avidità di Zio Rupia.",
        "Zio Rupia rivela di nutrirsi della ricchezza raccolta e tenta di assorbire il mondo in un sistema dove tutto esiste soltanto come profitto.",
        "Tingle lo sconfigge e spezza l’inganno di Rupilandia, concludendo una satira nella quale il valore personale non coincide con il denaro."
      ],
      connections: ["majoras-mask", "the-wind-waker"]
    },
    {
      slug: "bs-the-legend-of-zelda",
      title: "BS The Legend of Zelda",
      subtitle: "L’eroe della luce via satellite",
      year: 1995,
      platforms: ["Satellaview"],
      branch: "parallel",
      status: "parallel",
      category: "spinoff",
      era: "Cronaca satellitare di Hyrule",
      image: IMG.kingdom,
      summary: "Una reinterpretazione trasmessa a episodi del primo Zelda, costruita intorno all’Avatar del giocatore e a eventi temporizzati. L’Eroe della Luce arriva in Hyrule, recupera la Triforza della Saggezza e affronta Ganon durante una finestra narrativa limitata.",
      characters: ["Eroe della Luce", "Zelda", "Ganon", "Anziani", "Narratore"],
      locations: ["Hyrule satellitare", "Otto dungeon", "Monte Morte", "Villaggi nascosti"],
      artifacts: ["Triforza della Saggezza", "Spada", "Orologio degli eventi", "Oggetti temporanei"],
      themes: ["evento condiviso", "tempo reale", "reinterpretazione", "esplorazione", "memoria effimera"],
      beats: [
        "L’Avatar del servizio Satellaview viene trasportato in una Hyrule minacciata dal ritorno di Ganon.",
        "La trasmissione radiofonica presenta l’eroe come prescelto della luce e scandisce la missione in episodi settimanali.",
        "Il mondo riprende la struttura del primo Zelda, ma modifica mappa, dungeon e ritmo per una sessione a tempo.",
        "Eventi sonori attivano potenziamenti, pericoli o personaggi in orari precisi, rendendo la trasmissione parte della narrazione.",
        "L’eroe raccoglie frammenti della Triforza della Saggezza mentre gli anziani forniscono indicazioni legate al momento della puntata.",
        "Ogni settimana amplia l’area accessibile e aumenta la pressione per completare i labirinti prima della fine del segnale.",
        "Ricomposta la reliquia, l’Eroe della Luce raggiunge Ganon e lo sconfigge nel confronto finale.",
        "Zelda viene salvata, ma la natura di evento trasmesso rende questa Hyrule una reinterpretazione parallela, non un nodo ufficiale."
      ],
      connections: ["the-legend-of-zelda", "ancient-stone-tablets"]
    },
    {
      slug: "ancient-stone-tablets",
      title: "BS The Legend of Zelda: Ancient Stone Tablets",
      subtitle: "Le tavolette dell’eroe della luce",
      year: 1997,
      platforms: ["Satellaview"],
      branch: "parallel",
      status: "parallel",
      category: "spinoff",
      era: "Hyrule satellitare dopo il Mondo Oscuro",
      image: IMG.kingdom,
      summary: "L’Avatar del Satellaview arriva in una Hyrule ispirata al mondo di A Link to the Past. Seguendo i sogni di Zelda, raccoglie otto tavolette di pietra e contrasta una nuova manifestazione del potere di Ganon.",
      characters: ["Eroe della Luce", "Zelda", "Sahasrahla", "Aginah", "Ganon"],
      locations: ["Hyrule", "Villaggio Calbarico", "Otto dungeon", "Monte Morte", "Tempio finale"],
      artifacts: ["Otto Tavolette di Pietra", "Spada Suprema", "Medaglioni", "Tesori temporizzati"],
      themes: ["profezia", "trasmissione", "eredità", "tempo", "partecipazione"],
      beats: [
        "Dopo una visione di Zelda, l’Eroe della Luce viene trasportato in una Hyrule che ricorda l’epoca di A Link to the Past.",
        "Sahasrahla interpreta il sogno e spiega che otto tavolette antiche devono essere raccolte prima che il male torni a dominare.",
        "La prima settimana apre una parte della mappa e due dungeon, mentre la voce trasmessa orienta il giocatore in tempo reale.",
        "Ogni episodio aggiunge regioni, strumenti e due nuove tavolette, facendo coincidere il calendario reale con l’avanzamento dell’impresa.",
        "Temporali, magie e bonus compaiono a orari stabiliti, trasformando eventi radiofonici in forze attive dentro Hyrule.",
        "L’eroe completa gli otto labirinti e riunisce le tavolette, rivelando l’accesso alla minaccia dietro le perturbazioni.",
        "Ganon riemerge come ultimo avversario e viene sconfitto con l’aiuto dei poteri raccolti durante le quattro trasmissioni.",
        "L’Avatar torna al proprio mondo e Zelda conserva la memoria dell’Eroe della Luce, protagonista di una continuità parallela ed effimera."
      ],
      connections: ["a-link-to-the-past", "bs-the-legend-of-zelda"]
    },
    {
      slug: "game-and-watch-zelda",
      title: "Zelda Game & Watch",
      subtitle: "Otto labirinti tascabili",
      year: 1989,
      platforms: ["Game & Watch"],
      branch: "parallel",
      status: "parallel",
      category: "spinoff",
      era: "Avventura elettronica portatile",
      image: IMG.origins,
      summary: "Una versione autonoma e minimale della leggenda pensata per il dispositivo Game & Watch. Link attraversa otto labirinti, recupera parti della Triforza e affronta draghi per liberare Zelda.",
      characters: ["Link", "Zelda", "Draghi", "Fantasmi", "Stalfos"],
      locations: ["Otto labirinti", "Camera del drago", "Schermata esterna"],
      artifacts: ["Triforza", "Spada", "Tomahawk", "Acqua della Vita"],
      themes: ["perseveranza", "ripetizione", "abilità", "salvataggio", "miniaturizzazione"],
      beats: [
        "La principessa Zelda viene minacciata e Link entra in una sequenza di labirinti condensati nelle due schermate del dispositivo.",
        "Nella schermata inferiore, l’eroe attraversa camere popolate da Stalfos e fantasmi evitando attacchi ritmici.",
        "Ogni sezione richiede di trovare il percorso corretto e conservare la salute in un sistema costruito sulla ripetizione.",
        "Oggetti come l’Acqua della Vita permettono di resistere più a lungo e trasformano il punteggio in progresso.",
        "Raggiunta la schermata superiore, Link affronta un drago e attende il momento giusto per colpirne la testa.",
        "La vittoria consegna un frammento della Triforza e apre il labirinto successivo, più rapido e difficile.",
        "Dopo otto cicli, la reliquia è completa e Link supera l’ultima difesa che separa l’eroe dalla principessa.",
        "Zelda viene salvata e il gioco ricomincia a difficoltà crescente, senza inserirsi nella cronologia narrativa principale."
      ],
      connections: ["the-legend-of-zelda"]
    },
    {
      slug: "link-the-faces-of-evil",
      title: "Link: The Faces of Evil",
      subtitle: "I volti di Koridai",
      year: 1993,
      platforms: ["Philips CD-i"],
      branch: "noncanon",
      status: "noncanon",
      category: "licensed",
      era: "Continuity CD-i",
      image: IMG.kingdom,
      summary: "Nel titolo CD-i concesso in licenza, Link raggiunge l’isola di Koridai per affrontare Ganon e liberare Zelda. L’avventura usa i Volti del Male come portali verso regioni dominate dai suoi seguaci e non appartiene al canone Nintendo.",
      characters: ["Link", "Zelda", "Ganon", "Gwonam", "Re Harkinian", "Morshu"],
      locations: ["Koridai", "Nortinka", "Goronu", "Crater Cove", "Palazzo di Ganon"],
      artifacts: ["Libro di Koridai", "Spada", "Lampada", "Volti del Male"],
      themes: ["profezia", "salvataggio", "licenza", "isola", "potere"],
      beats: [
        "Gwonam arriva a Hyrule e annuncia che Ganon ha conquistato Koridai; una profezia indica Link come unico capace di fermarlo.",
        "Link parte per l’isola con il mago e scopre enormi volti di pietra che fungono da portali verso territori occupati.",
        "Ogni regione è dominata da un luogotenente di Ganon e richiede oggetti specifici per aprire passaggi e sconfiggere nemici.",
        "Gli abitanti di Koridai offrono indizi, scambi e strumenti, componendo una rete di missioni fra i diversi Volti.",
        "Link scopre che Zelda è stata catturata mentre tentava di aiutarlo e che Ganon la tiene nel proprio palazzo.",
        "Il Libro di Koridai rivela il potere necessario a sigillare Ganon, trasformando la conoscenza nell’arma decisiva.",
        "Link raggiunge il palazzo, usa il libro contro il nemico e libera Zelda dalla prigionia.",
        "Koridai viene liberata e gli eroi tornano a Hyrule; il racconto resta una produzione autorizzata ma non canonica."
      ],
      connections: ["zelda-the-wand-of-gamelon"]
    },
    {
      slug: "zelda-the-wand-of-gamelon",
      title: "Zelda: The Wand of Gamelon",
      subtitle: "La principessa di Gamelon",
      year: 1993,
      platforms: ["Philips CD-i"],
      branch: "noncanon",
      status: "noncanon",
      category: "licensed",
      era: "Continuity CD-i",
      image: IMG.kingdom,
      summary: "Re Harkinian parte per aiutare il duca di Gamelon e scompare; anche Link non fa ritorno. Zelda impugna spada e oggetti magici, smaschera un tradimento e affronta Ganon per salvare entrambi.",
      characters: ["Zelda", "Link", "Re Harkinian", "Ganon", "Duca Onkled", "Impa"],
      locations: ["Gamelon", "Sakado", "Arbo", "Dodoma", "Palazzo di Ganon"],
      artifacts: ["Bacchetta di Gamelon", "Spada", "Lanterna", "Mantello magico"],
      themes: ["protagonismo", "tradimento", "salvataggio", "coraggio", "licenza"],
      beats: [
        "Re Harkinian parte per Gamelon promettendo di inviare un segnale se non torna; quando il segnale arriva, Link parte e scompare a sua volta.",
        "Zelda rifiuta di attendere e raggiunge Gamelon con Impa, trovando il regno occupato dalle forze di Ganon.",
        "La principessa attraversa regioni controllate dai seguaci del nemico, raccogliendo oggetti e informazioni dagli abitanti.",
        "Il duca Onkled, che aveva chiesto aiuto, viene smascherato come traditore responsabile di aver consegnato il regno a Ganon.",
        "Zelda libera alleati e ricompone il percorso verso il palazzo, usando la magia insieme al combattimento diretto.",
        "La Bacchetta di Gamelon diventa la chiave per spezzare il potere che protegge Ganon e le sue prigioni.",
        "Zelda affronta il nemico, lo sconfigge e salva prima il padre e poi Link, invertendo il tradizionale ruolo di soccorso.",
        "Onkled viene punito e Gamelon liberata; come gli altri titoli CD-i, la vicenda resta fuori dalla cronologia Nintendo."
      ],
      connections: ["link-the-faces-of-evil", "zeldas-adventure"]
    },
    {
      slug: "zeldas-adventure",
      title: "Zelda’s Adventure",
      subtitle: "I sette santuari di Tolemac",
      year: 1994,
      platforms: ["Philips CD-i"],
      branch: "noncanon",
      status: "noncanon",
      category: "licensed",
      era: "Continuity CD-i di Tolemac",
      image: IMG.origins,
      summary: "Nel regno di Tolemac, Ganon rapisce Link e sottrae i segni celesti che proteggono il territorio. Zelda diventa l’eroina, attraversa sette santuari e riunisce i poteri necessari a liberare il regno.",
      characters: ["Zelda", "Link", "Ganon", "Gaspra", "Shurmak", "Abitanti di Tolemac"],
      locations: ["Tolemac", "Santuario della Foresta", "Santuario dell’Acqua", "Santuario del Fuoco", "Covo di Ganon"],
      artifacts: ["Sette Segni Celesti", "Bacchetta", "Incantesimi", "Cristalli"],
      themes: ["ricerca", "magia", "inversione dei ruoli", "santuari", "licenza"],
      beats: [
        "Ganon porta l’oscurità su Tolemac, sottrae i sette segni celesti e imprigiona Link nel proprio dominio.",
        "L’astrologo Gaspra chiama Zelda e le spiega che soltanto la riunione dei segni può restaurare l’ordine.",
        "La principessa esplora liberamente villaggi e campagne, raccogliendo informazioni, armi e magie necessarie ai santuari.",
        "Ogni santuario rappresenta una forza naturale e nasconde prove che richiedono preparazione oltre al combattimento.",
        "Zelda sconfigge i guardiani dei templi e riporta progressivamente luce e stabilità alle regioni di Tolemac.",
        "Gli abitanti guidano l’eroina verso gli ultimi segni, mentre Ganon rafforza il proprio covo e tenta di spezzarne la volontà.",
        "Riuniti i sette poteri, Zelda penetra nella dimora di Ganon, sconfigge il nemico e libera Link.",
        "Tolemac viene restaurata e la principessa torna vittoriosa; l’opera rimane una storia CD-i autorizzata ma non canonica."
      ],
      connections: ["zelda-the-wand-of-gamelon"]
    }
  ];

  const validBranches = new Set(["shared", "defeat", "child", "adult", "modern", "alternate", "parallel", "noncanon"]);
  const validStatuses = new Set(["official", "unplaced", "alternate", "parallel", "noncanon"]);
  const validCategories = new Set(["mainline", "warriors", "spinoff", "licensed"]);

  games.forEach((game) => {
    if (!validBranches.has(game.branch) || !validStatuses.has(game.status) || !validCategories.has(game.category)) {
      throw new Error("Classificazione non valida per " + game.slug);
    }
    if (!Array.isArray(game.beats) || game.beats.length !== 8) {
      throw new Error("Ogni gioco deve avere esattamente otto snodi: " + game.slug);
    }

    // Ogni scheda usa una copia locale dell'immagine dedicata al gioco.
    // Conserviamo l'illustrazione originale dell'atlante come fallback.
    game.imageFallback = game.image;
    game.image = "assets/games/" + game.slug + (game.slug === "age-of-calamity" ? ".webp" : ".jpg");
  });

  window.ZELDA_CODEX = Object.freeze({
    sources,
    generalChapters: Object.freeze(generalChapters),
    games: Object.freeze(games)
  });
})();
