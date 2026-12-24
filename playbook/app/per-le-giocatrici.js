/* ============================================================================
   VDM FOR PLAYERS — 10 ottobre 2026
   ============================================================================

   Chiesto da Vince: *«potrei io coach avere esigenza di condividere con i
   giocatori video, playbook, personnel»*, e poi **«tutto lo spazio
   organizzato della squadra»**. Il nome l'ha dato lui.

   COM'E' FATTO, in una riga: il programma scrive in una cartella che si
   sincronizza da sola (Google Drive, Dropbox, il disco della societa'), e la
   cartella fa il resto. NIENTE server, NIENTE account per quindici ragazze,
   NIENTE abbonamento. VDM scrive file; chi li porta sul telefono e' Drive.

   COSA NASCE:

       VDM for Players / <SQUADRA> /
          01 I nostri giochi /      i giochi, in video
          02 Avversarie /           una per volta, quella di sabato
          03 Players /
             <Nome Cognome> /       la sua foto, la sua scheda, i suoi video

   I PERMESSI NON LI METTE IL PROGRAMMA, LI METTE DRIVE. La cartella della
   squadra si condivide con tutte, quella di ognuna solo con lei. Si fa a
   mano una volta a settembre — parole sue: «il coach o l'assistente fa il
   registro di accesso a inizio anno» — e poi non ci si pensa piu'. Nel
   programma un lucchetto del genere non si puo' fare: un file e' tutto o
   niente.

   PERCHE' UN FILE A PARTE: come per formato-fogli.js. index.html e' grosso
   tre megabyte; questa roba sta per conto suo, si legge tutta, e si stacca
   con una riga se fa i capricci.

   IL LUCCHETTO DEL PROGRAMMA: in main.js ogni percorso passa per
   `controlla()`, e si puo' scrivere SOLO nelle cartelle che l'allenatore ha
   scelto di persona col selettore. Per questo la prima volta si chiede la
   cartella, una volta sola, e si ricorda.
   ========================================================================== */
(function () {
  'use strict';

  /* LE DODICI LINGUE. Stesso sistema di importa-statistiche.js: la lingua
     e' quella del programma (`currentLang`), e se manca si ripiega
     sull'inglese. I nomi delle CARTELLE restano fissi e non si
     traducono: se cambiassero con la lingua, cambiando lingua
     nascerebbero cartelle nuove e le vecchie resterebbero orfane su
     Drive, con dentro i video gia' condivisi. */
  var PAROLE = {
    it: {
      tuaSquadra: "LA TUA SQUADRA",
      scegliAvv: "SCEGLI AVVERSARIA",
      rivediamo: "rivediamo noi",
      mandaErrori: "Manda i video degli errori",
      spiegaMartedi: "I nostri errori, non un'avversaria. I video vanno nella cartella di ognuna.",
      martedi: "Italia contro Italia: questo è il video degli errori del martedì.",
      videoMessi: "Video messi nelle cartelle dei players: ",
      squadreLega: "Squadre della lega",
      chiSei: "Qual è la tua squadra?",
      chiSeiTu: "chi sei tu?",
      unaVolta: "Scegli una volta sola: il programma se la ricorda e non te lo chiede più.",
      titolo: "Lo spazio dei players",
      pronto: "Lo spazio della squadra {S} è pronto.",
      cartelle: "{N} cartelle, una per player",
      dentro: "I nostri giochi, Avversarie",
      librettoSq: "Il libretto della squadra",
      libretti: "{N} libretti personali",
      nonRiuscito: "non riuscito per: ",
      condivisioni: "Adesso le condivisioni: la cartella della squadra con tutte, quella di ognuna solo con lei. Si fa una volta sola.",
      niente: "Non ho costruito niente.",
      apri: "Apri la cartella",
      cambia: "Cambia cartella",
      chiudi: "Chiudi",
      mandaAvv: "Manda l'avversaria",
      mandando: "Sto mandando…",
      scegliDove: "Scegli dove tenere lo spazio dei players",
      dove: "Dove la mettiamo?",
      doveSotto: "Queste si sincronizzano da sole: quello che VDM ci scrive arriva sul telefono dei players.",
      altraCartella: "Un'altra cartella…",
      apriSquadra: "Apri prima una squadra.",
      nonScritto: "Non sono riuscito a scrivere nella cartella: ",
      nessunaAvv: "Non c'è nessuna avversaria aperta.",
      mandata: "Mandata ai players: ",
      fogli: "Fogli",
      video: "Video",
      su: " su ",
      avversarieN: " avversarie",
      toltaVecchia: "Tolta l'avversaria della settimana scorsa.",
      miaSquadra: "la mia squadra",
      studio: "studio",
      scegli: "— scegli —",
      leTueMedie: "Le tue medie",
      cheFaiDiPiu: "Quello che fai di più",
      daRivedere: "Da rivedere",
      soloPerTe: "Solo per te",
      preparato: "Preparato dal vostro allenatore con VDM Basketball Coach",
      toccaStemma: "Tocca lo stemma per i giochi",
      ngiochi: "I NOSTRI GIOCHI",
      navversaria: "AVVERSARIA",
      spazioSq: "Lo spazio della squadra",
      punti: "Punti",
      rimbalzi: "Rimbalzi",
      assist: "Assist",
      daDue: "Da due",
      daTre: "Da tre",
      liberi: "Tiri liberi",
      minuti: "Minuti",
      partite: "Partite",
      ppp: "Punti per possesso",
      rimbOffDif: "Rimbalzi off. / dif.",
      recPerse: "Recuperi / palle perse",
      plusMinus: "Plus/minus",
      scoutFile: "Scouting report",
      persFile: "Personnel"
    },
    en: {
      tuaSquadra: "YOUR TEAM",
      scegliAvv: "CHOOSE OPPONENT",
      rivediamo: "reviewing ourselves",
      mandaErrori: "Send the mistakes videos",
      spiegaMartedi: "Our own mistakes, not an opponent. The videos go into each player's folder.",
      martedi: "Your team against itself: this is Tuesday's mistakes review.",
      videoMessi: "Videos put in the players' folders: ",
      squadreLega: "League teams",
      chiSei: "Which team is yours?",
      chiSeiTu: "who are you?",
      unaVolta: "Choose once: the program remembers and will not ask again.",
      titolo: "The players' space",
      pronto: "{S}'s space is ready.",
      cartelle: "{N} folders, one per player",
      dentro: "Our plays, Opponents",
      librettoSq: "The team booklet",
      libretti: "{N} personal booklets",
      nonRiuscito: "could not do: ",
      condivisioni: "Now the sharing: the team folder with everyone, each player's folder only with her. You do it once.",
      niente: "I built nothing.",
      apri: "Open the folder",
      cambia: "Change folder",
      chiudi: "Close",
      mandaAvv: "Send the opponent",
      mandando: "Sending…",
      scegliDove: "Choose where to keep the players' space",
      dove: "Where shall we put it?",
      doveSotto: "These sync by themselves: whatever VDM writes there reaches the players' phones.",
      altraCartella: "Another folder…",
      apriSquadra: "Open a team first.",
      nonScritto: "I could not write in that folder: ",
      nessunaAvv: "No opponent is open.",
      mandata: "Sent to the players: ",
      fogli: "Sheets",
      video: "Videos",
      su: " of ",
      avversarieN: " opponents",
      toltaVecchia: "Last week's opponent removed.",
      miaSquadra: "my team",
      studio: "studying",
      scegli: "— choose —",
      leTueMedie: "Your averages",
      cheFaiDiPiu: "What you do most",
      daRivedere: "To watch again",
      soloPerTe: "Just for you",
      preparato: "Made for you by your coach with VDM Basketball Coach",
      toccaStemma: "Tap the crest for the plays",
      ngiochi: "OUR PLAYS",
      navversaria: "OPPONENT",
      spazioSq: "The team space",
      punti: "Points",
      rimbalzi: "Rebounds",
      assist: "Assists",
      daDue: "Two-point",
      daTre: "Three-point",
      liberi: "Free throws",
      minuti: "Minutes",
      partite: "Games",
      ppp: "Points per possession",
      rimbOffDif: "Off. / def. rebounds",
      recPerse: "Steals / turnovers",
      plusMinus: "Plus/minus",
      scoutFile: "Scouting report",
      persFile: "Personnel"
    },
    es: {
      tuaSquadra: "TU EQUIPO",
      scegliAvv: "ELIGE RIVAL",
      rivediamo: "nos revisamos",
      mandaErrori: "Enviar los vídeos de los errores",
      spiegaMartedi: "Nuestros errores, no una rival. Los vídeos van a la carpeta de cada una.",
      martedi: "Tu equipo contra sí mismo: esto es el vídeo de los errores del martes.",
      videoMessi: "Vídeos puestos en las carpetas de los players: ",
      squadreLega: "Equipos de la liga",
      chiSei: "¿Cuál es tu equipo?",
      chiSeiTu: "¿quién eres?",
      unaVolta: "Elige una sola vez: el programa lo recuerda y no te lo vuelve a preguntar.",
      titolo: "El espacio de los players",
      pronto: "El espacio de {S} está listo.",
      cartelle: "{N} carpetas, una por player",
      dentro: "Nuestras jugadas, Rivales",
      librettoSq: "El cuadernillo del equipo",
      libretti: "{N} cuadernillos personales",
      nonRiuscito: "no he podido con: ",
      condivisioni: "Ahora los permisos: la carpeta del equipo con todas, la de cada una solo con ella. Se hace una sola vez.",
      niente: "No he construido nada.",
      apri: "Abrir la carpeta",
      cambia: "Cambiar carpeta",
      chiudi: "Cerrar",
      mandaAvv: "Enviar la rival",
      mandando: "Enviando…",
      scegliDove: "Elige dónde guardar el espacio de los players",
      dove: "¿Dónde la ponemos?",
      doveSotto: "Estas se sincronizan solas: lo que VDM escriba ahí llega al móvil de los players.",
      altraCartella: "Otra carpeta…",
      apriSquadra: "Abre primero un equipo.",
      nonScritto: "No he podido escribir en la carpeta: ",
      nessunaAvv: "No hay ninguna rival abierta.",
      mandata: "Enviado a los players: ",
      fogli: "Hojas",
      video: "Vídeos",
      su: " de ",
      avversarieN: " rivales",
      toltaVecchia: "Quitada la rival de la semana pasada.",
      miaSquadra: "mi equipo",
      studio: "estudio",
      scegli: "— elige —",
      leTueMedie: "Tus medias",
      cheFaiDiPiu: "Lo que más haces",
      daRivedere: "Para volver a ver",
      soloPerTe: "Solo para ti",
      preparato: "Preparado para ti por tu entrenador con VDM Basketball Coach",
      toccaStemma: "Toca el escudo para las jugadas",
      ngiochi: "NUESTRAS JUGADAS",
      navversaria: "RIVAL",
      spazioSq: "El espacio del equipo",
      punti: "Puntos",
      rimbalzi: "Rebotes",
      assist: "Asistencias",
      daDue: "De dos",
      daTre: "De tres",
      liberi: "Tiros libres",
      minuti: "Minutos",
      partite: "Partidos",
      ppp: "Puntos por posesión",
      rimbOffDif: "Rebotes of. / def.",
      recPerse: "Robos / pérdidas",
      plusMinus: "Más/menos",
      scoutFile: "Informe de scouting",
      persFile: "Personnel"
    },
    fr: {
      tuaSquadra: "TON ÉQUIPE",
      scegliAvv: "CHOISIS L'ADVERSAIRE",
      rivediamo: "on se revoit",
      mandaErrori: "Envoyer les vidéos des erreurs",
      spiegaMartedi: "Nos erreurs, pas un adversaire. Les vidéos vont dans le dossier de chacune.",
      martedi: "Ton équipe contre elle-même : c'est la vidéo des erreurs du mardi.",
      videoMessi: "Vidéos mises dans les dossiers des players : ",
      squadreLega: "Équipes de la ligue",
      chiSei: "Quelle est ton équipe ?",
      chiSeiTu: "qui es-tu ?",
      unaVolta: "Choisis une seule fois : le programme s'en souvient et ne te le redemandera pas.",
      titolo: "L'espace des players",
      pronto: "L'espace de {S} est prêt.",
      cartelle: "{N} dossiers, un par player",
      dentro: "Nos systèmes, Adversaires",
      librettoSq: "Le livret de l'équipe",
      libretti: "{N} livrets personnels",
      nonRiuscito: "échec pour : ",
      condivisioni: "Maintenant les partages : le dossier de l'équipe avec toutes, celui de chacune avec elle seule. Une seule fois.",
      niente: "Je n'ai rien construit.",
      apri: "Ouvrir le dossier",
      cambia: "Changer de dossier",
      chiudi: "Fermer",
      mandaAvv: "Envoyer l'adversaire",
      mandando: "Envoi…",
      scegliDove: "Choisis où garder l'espace des players",
      dove: "On la met où ?",
      doveSotto: "Ceux-ci se synchronisent tout seuls : ce que VDM y écrit arrive sur le téléphone des players.",
      altraCartella: "Un autre dossier…",
      apriSquadra: "Ouvre d'abord une équipe.",
      nonScritto: "Je n'ai pas pu écrire dans le dossier : ",
      nessunaAvv: "Aucun adversaire n'est ouvert.",
      mandata: "Envoyé aux players : ",
      fogli: "Feuilles",
      video: "Vidéos",
      su: " sur ",
      avversarieN: " adversaires",
      toltaVecchia: "Adversaire de la semaine dernière retiré.",
      miaSquadra: "mon équipe",
      studio: "j'étudie",
      scegli: "— choisir —",
      leTueMedie: "Tes moyennes",
      cheFaiDiPiu: "Ce que tu fais le plus",
      daRivedere: "À revoir",
      soloPerTe: "Rien que pour toi",
      preparato: "Préparé pour toi par ton entraîneur avec VDM Basketball Coach",
      toccaStemma: "Touche l'écusson pour les systèmes",
      ngiochi: "NOS SYSTÈMES",
      navversaria: "ADVERSAIRE",
      spazioSq: "L'espace de l'équipe",
      punti: "Points",
      rimbalzi: "Rebonds",
      assist: "Passes déc.",
      daDue: "À deux",
      daTre: "À trois",
      liberi: "Lancers francs",
      minuti: "Minutes",
      partite: "Matchs",
      ppp: "Points par possession",
      rimbOffDif: "Rebonds off. / déf.",
      recPerse: "Interceptions / pertes",
      plusMinus: "Plus/moins",
      scoutFile: "Rapport de scouting",
      persFile: "Personnel"
    },
    de: {
      tuaSquadra: "DEINE MANNSCHAFT",
      scegliAvv: "GEGNER WÄHLEN",
      rivediamo: "wir sehen uns selbst an",
      mandaErrori: "Fehlervideos senden",
      spiegaMartedi: "Unsere Fehler, kein Gegner. Die Videos gehen in den Ordner jeder Player.",
      martedi: "Deine Mannschaft gegen sich selbst: das ist das Fehlervideo vom Dienstag.",
      videoMessi: "Videos in die Ordner der Players gelegt: ",
      squadreLega: "Mannschaften der Liga",
      chiSei: "Welche ist deine Mannschaft?",
      chiSeiTu: "wer bist du?",
      unaVolta: "Einmal wählen: das Programm merkt es sich und fragt nicht wieder.",
      titolo: "Der Bereich der Players",
      pronto: "Der Bereich von {S} ist fertig.",
      cartelle: "{N} Ordner, einer pro Player",
      dentro: "Unsere Spielzüge, Gegner",
      librettoSq: "Das Mannschaftsheft",
      libretti: "{N} persönliche Hefte",
      nonRiuscito: "nicht geschafft bei: ",
      condivisioni: "Jetzt die Freigaben: den Mannschaftsordner für alle, den Ordner jeder Player nur für sie. Einmal und fertig.",
      niente: "Ich habe nichts gebaut.",
      apri: "Ordner öffnen",
      cambia: "Ordner wechseln",
      chiudi: "Schließen",
      mandaAvv: "Gegner senden",
      mandando: "Wird gesendet…",
      scegliDove: "Wähle, wo der Bereich der Players liegen soll",
      dove: "Wohin damit?",
      doveSotto: "Diese synchronisieren sich von selbst: Was VDM dort schreibt, landet auf den Handys der Players.",
      altraCartella: "Ein anderer Ordner…",
      apriSquadra: "Öffne zuerst eine Mannschaft.",
      nonScritto: "Ich konnte nicht in den Ordner schreiben: ",
      nessunaAvv: "Es ist kein Gegner geöffnet.",
      mandata: "An die Players geschickt: ",
      fogli: "Blätter",
      video: "Videos",
      su: " von ",
      avversarieN: " Gegnerinnen",
      toltaVecchia: "Gegner der letzten Woche entfernt.",
      miaSquadra: "meine Mannschaft",
      studio: "ich studiere",
      scegli: "— wählen —",
      leTueMedie: "Deine Schnitte",
      cheFaiDiPiu: "Was du am meisten machst",
      daRivedere: "Nochmal ansehen",
      soloPerTe: "Nur für dich",
      preparato: "Für dich vorbereitet von deinem Trainer mit VDM Basketball Coach",
      toccaStemma: "Tippe auf das Wappen für die Spielzüge",
      ngiochi: "UNSERE SPIELZÜGE",
      navversaria: "GEGNER",
      spazioSq: "Der Mannschaftsbereich",
      punti: "Punkte",
      rimbalzi: "Rebounds",
      assist: "Assists",
      daDue: "Zweier",
      daTre: "Dreier",
      liberi: "Freiwürfe",
      minuti: "Minuten",
      partite: "Spiele",
      ppp: "Punkte pro Ballbesitz",
      rimbOffDif: "Off. / def. Rebounds",
      recPerse: "Steals / Ballverluste",
      plusMinus: "Plus/Minus",
      scoutFile: "Scouting-Bericht",
      persFile: "Personnel"
    },
    pt: {
      tuaSquadra: "A TUA EQUIPA",
      scegliAvv: "ESCOLHE ADVERSÁRIA",
      rivediamo: "revemo-nos",
      mandaErrori: "Enviar os vídeos dos erros",
      spiegaMartedi: "Os nossos erros, não uma adversária. Os vídeos vão para a pasta de cada uma.",
      martedi: "A tua equipa contra si mesma: este é o vídeo dos erros de terça.",
      videoMessi: "Vídeos colocados nas pastas dos players: ",
      squadreLega: "Equipas da liga",
      chiSei: "Qual é a tua equipa?",
      chiSeiTu: "quem és tu?",
      unaVolta: "Escolhe uma só vez: o programa lembra-se e não volta a perguntar.",
      titolo: "O espaço dos players",
      pronto: "O espaço do {S} está pronto.",
      cartelle: "{N} pastas, uma por player",
      dentro: "As nossas jogadas, Adversárias",
      librettoSq: "O livrinho da equipa",
      libretti: "{N} livrinhos pessoais",
      nonRiuscito: "não consegui para: ",
      condivisioni: "Agora as partilhas: a pasta da equipa com todas, a de cada uma só com ela. Faz-se uma vez só.",
      niente: "Não construí nada.",
      apri: "Abrir a pasta",
      cambia: "Mudar de pasta",
      chiudi: "Fechar",
      mandaAvv: "Enviar a adversária",
      mandando: "A enviar…",
      scegliDove: "Escolhe onde guardar o espaço dos players",
      dove: "Onde a pomos?",
      doveSotto: "Estas sincronizam-se sozinhas: o que o VDM lá escrever chega ao telemóvel dos players.",
      altraCartella: "Outra pasta…",
      apriSquadra: "Abre primeiro uma equipa.",
      nonScritto: "Não consegui escrever na pasta: ",
      nessunaAvv: "Não há nenhuma adversária aberta.",
      mandata: "Enviado aos players: ",
      fogli: "Folhas",
      video: "Vídeos",
      su: " de ",
      avversarieN: " adversárias",
      toltaVecchia: "Retirada a adversária da semana passada.",
      miaSquadra: "a minha equipa",
      studio: "estudo",
      scegli: "— escolher —",
      leTueMedie: "As tuas médias",
      cheFaiDiPiu: "O que fazes mais",
      daRivedere: "Para rever",
      soloPerTe: "Só para ti",
      preparato: "Preparado para ti pelo teu treinador com o VDM Basketball Coach",
      toccaStemma: "Toca no emblema para as jogadas",
      ngiochi: "AS NOSSAS JOGADAS",
      navversaria: "ADVERSÁRIA",
      spazioSq: "O espaço da equipa",
      punti: "Pontos",
      rimbalzi: "Ressaltos",
      assist: "Assistências",
      daDue: "De dois",
      daTre: "De três",
      liberi: "Lances livres",
      minuti: "Minutos",
      partite: "Jogos",
      ppp: "Pontos por posse",
      rimbOffDif: "Ressaltos of. / def.",
      recPerse: "Roubos / perdas",
      plusMinus: "Mais/menos",
      scoutFile: "Relatório de scouting",
      persFile: "Personnel"
    },
    pl: {
      tuaSquadra: "TWOJA DRUŻYNA",
      scegliAvv: "WYBIERZ RYWALKI",
      rivediamo: "oglądamy siebie",
      mandaErrori: "Wyślij filmy z błędami",
      spiegaMartedi: "Nasze błędy, nie rywalki. Filmy trafiają do folderu każdej players.",
      martedi: "Twoja drużyna przeciw sobie: to wtorkowe wideo z błędami.",
      videoMessi: "Filmy w folderach players: ",
      squadreLega: "Drużyny ligi",
      chiSei: "Która drużyna jest Twoja?",
      chiSeiTu: "kim jesteś?",
      unaVolta: "Wybierz raz: program zapamięta i więcej nie zapyta.",
      titolo: "Przestrzeń players",
      pronto: "Przestrzeń drużyny {S} jest gotowa.",
      cartelle: "{N} folderów, po jednym na playera",
      dentro: "Nasze zagrywki, Rywalki",
      librettoSq: "Zeszyt drużyny",
      libretti: "{N} zeszytów osobistych",
      nonRiuscito: "nie udało się dla: ",
      condivisioni: "Teraz udostępnienia: folder drużyny wszystkim, folder każdej tylko jej. Robi się raz.",
      niente: "Nic nie zbudowałem.",
      apri: "Otwórz folder",
      cambia: "Zmień folder",
      chiudi: "Zamknij",
      mandaAvv: "Wyślij rywalki",
      mandando: "Wysyłam…",
      scegliDove: "Wybierz, gdzie trzymać przestrzeń players",
      dove: "Gdzie ją damy?",
      doveSotto: "Te synchronizują się same: to, co VDM tam zapisze, trafia na telefony players.",
      altraCartella: "Inny folder…",
      apriSquadra: "Najpierw otwórz drużynę.",
      nonScritto: "Nie udało mi się zapisać w folderze: ",
      nessunaAvv: "Żadna rywalka nie jest otwarta.",
      mandata: "Wysłane players: ",
      fogli: "Arkusze",
      video: "Filmy",
      su: " z ",
      avversarieN: " rywalek",
      toltaVecchia: "Usunięto rywalki z zeszłego tygodnia.",
      miaSquadra: "moja drużyna",
      studio: "studiuję",
      scegli: "— wybierz —",
      leTueMedie: "Twoje średnie",
      cheFaiDiPiu: "Co robisz najczęściej",
      daRivedere: "Do obejrzenia",
      soloPerTe: "Tylko dla Ciebie",
      preparato: "Przygotowane dla Ciebie przez trenera w VDM Basketball Coach",
      toccaStemma: "Dotknij herbu, by zobaczyć zagrywki",
      ngiochi: "NASZE ZAGRYWKI",
      navversaria: "RYWALKI",
      spazioSq: "Przestrzeń drużyny",
      punti: "Punkty",
      rimbalzi: "Zbiórki",
      assist: "Asysty",
      daDue: "Za dwa",
      daTre: "Za trzy",
      liberi: "Rzuty wolne",
      minuti: "Minuty",
      partite: "Mecze",
      ppp: "Punkty na posiadanie",
      rimbOffDif: "Zbiórki of. / def.",
      recPerse: "Przechwyty / straty",
      plusMinus: "Plus/minus",
      scoutFile: "Raport scoutingowy",
      persFile: "Personnel"
    },
    lt: {
      tuaSquadra: "TAVO KOMANDA",
      scegliAvv: "PASIRINK VARŽOVES",
      rivediamo: "peržiūrime save",
      mandaErrori: "Siųsti klaidų įrašus",
      spiegaMartedi: "Mūsų klaidos, ne varžovės. Įrašai keliauja į kiekvienos aplanką.",
      martedi: "Tavo komanda prieš save: tai antradienio klaidų vaizdo įrašas.",
      videoMessi: "Įrašai sudėti į players aplankus: ",
      squadreLega: "Lygos komandos",
      chiSei: "Kuri komanda tavo?",
      chiSeiTu: "kas tu esi?",
      unaVolta: "Pasirink vieną kartą: programa įsimins ir daugiau neklaus.",
      titolo: "Players erdvė",
      pronto: "{S} komandos erdvė paruošta.",
      cartelle: "{N} aplankai, po vieną kiekvienam player",
      dentro: "Mūsų deriniai, Varžovės",
      librettoSq: "Komandos knygelė",
      libretti: "{N} asmeninės knygelės",
      nonRiuscito: "nepavyko: ",
      condivisioni: "Dabar bendrinimas: komandos aplankas visoms, kiekvienos aplankas tik jai. Padaroma vieną kartą.",
      niente: "Nieko nesukūriau.",
      apri: "Atidaryti aplanką",
      cambia: "Keisti aplanką",
      chiudi: "Uždaryti",
      mandaAvv: "Siųsti varžoves",
      mandando: "Siunčiu…",
      scegliDove: "Pasirink, kur laikyti players erdvę",
      dove: "Kur ją dėsime?",
      doveSotto: "Šie sinchronizuojasi patys: ką VDM ten įrašo, atsiduria players telefonuose.",
      altraCartella: "Kitas aplankas…",
      apriSquadra: "Pirmiausia atidaryk komandą.",
      nonScritto: "Nepavyko įrašyti į aplanką: ",
      nessunaAvv: "Nėra atidarytų varžovių.",
      mandata: "Išsiųsta players: ",
      fogli: "Lapai",
      video: "Vaizdo įrašai",
      su: " iš ",
      avversarieN: " varžovių",
      toltaVecchia: "Praėjusios savaitės varžovės pašalintos.",
      miaSquadra: "mano komanda",
      studio: "studijuoju",
      scegli: "— pasirink —",
      leTueMedie: "Tavo vidurkiai",
      cheFaiDiPiu: "Ką darai dažniausiai",
      daRivedere: "Peržiūrėti dar kartą",
      soloPerTe: "Tik tau",
      preparato: "Tau paruošė treneris su VDM Basketball Coach",
      toccaStemma: "Palieski herbą, kad pamatytum derinius",
      ngiochi: "MŪSŲ DERINIAI",
      navversaria: "VARŽOVĖS",
      spazioSq: "Komandos erdvė",
      punti: "Taškai",
      rimbalzi: "Atkovoti kamuoliai",
      assist: "Rezultatyvūs perdavimai",
      daDue: "Dvitaškiai",
      daTre: "Tritaškiai",
      liberi: "Baudos",
      minuti: "Minutės",
      partite: "Rungtynės",
      ppp: "Taškai už atakà",
      rimbOffDif: "Puolimo / gynybos kamuoliai",
      recPerse: "Perimti / prarasti",
      plusMinus: "Pliusas/minusas",
      scoutFile: "Skautinga ataskaita",
      persFile: "Personnel"
    },
    ru: {
      tuaSquadra: "ВАША КОМАНДА",
      scegliAvv: "ВЫБЕРИТЕ СОПЕРНИКА",
      rivediamo: "разбираем себя",
      mandaErrori: "Отправить видео ошибок",
      spiegaMartedi: "Наши ошибки, не соперник. Видео идут в папку каждой player.",
      martedi: "Ваша команда против самой себя: это видео ошибок во вторник.",
      videoMessi: "Видео положены в папки players: ",
      squadreLega: "Команды лиги",
      chiSei: "Какая команда ваша?",
      chiSeiTu: "кто вы?",
      unaVolta: "Выберите один раз: программа запомнит и больше не спросит.",
      titolo: "Пространство players",
      pronto: "Пространство команды {S} готово.",
      cartelle: "{N} папок, по одной на player",
      dentro: "Наши комбинации, Соперники",
      librettoSq: "Книжка команды",
      libretti: "{N} личных книжек",
      nonRiuscito: "не получилось у: ",
      condivisioni: "Теперь доступы: папку команды — всем, папку каждой — только ей. Делается один раз.",
      niente: "Я ничего не создал.",
      apri: "Открыть папку",
      cambia: "Сменить папку",
      chiudi: "Закрыть",
      mandaAvv: "Отправить соперника",
      mandando: "Отправляю…",
      scegliDove: "Выбери, где хранить пространство players",
      dove: "Куда её положим?",
      doveSotto: "Эти синхронизируются сами: то, что VDM туда запишет, попадёт на телефоны players.",
      altraCartella: "Другая папка…",
      apriSquadra: "Сначала открой команду.",
      nonScritto: "Не удалось записать в папку: ",
      nessunaAvv: "Ни один соперник не открыт.",
      mandata: "Отправлено players: ",
      fogli: "Листы",
      video: "Видео",
      su: " из ",
      avversarieN: " соперниц",
      toltaVecchia: "Соперник прошлой недели удалён.",
      miaSquadra: "моя команда",
      studio: "изучаю",
      scegli: "— выбрать —",
      leTueMedie: "Твои средние",
      cheFaiDiPiu: "Что ты делаешь чаще всего",
      daRivedere: "Пересмотреть",
      soloPerTe: "Только для тебя",
      preparato: "Подготовлено для тебя тренером в VDM Basketball Coach",
      toccaStemma: "Нажми на герб, чтобы увидеть комбинации",
      ngiochi: "НАШИ КОМБИНАЦИИ",
      navversaria: "СОПЕРНИК",
      spazioSq: "Пространство команды",
      punti: "Очки",
      rimbalzi: "Подборы",
      assist: "Передачи",
      daDue: "Двухочковые",
      daTre: "Трёхочковые",
      liberi: "Штрафные",
      minuti: "Минуты",
      partite: "Игры",
      ppp: "Очки за владение",
      rimbOffDif: "Подборы в нап. / защ.",
      recPerse: "Перехваты / потери",
      plusMinus: "Плюс/минус",
      scoutFile: "Скаутинг-отчёт",
      persFile: "Personnel"
    },
    zh: {
      tuaSquadra: "你的球队",
      scegliAvv: "选择对手",
      rivediamo: "复盘我们自己",
      mandaErrori: "发送错误视频",
      spiegaMartedi: "是我们自己的失误，不是对手。视频会放进每个人的文件夹。",
      martedi: "自己对自己：这是周二的错误回看。",
      videoMessi: "已放入球员文件夹的视频：",
      squadreLega: "联赛球队",
      chiSei: "哪一支是你的球队？",
      chiSeiTu: "你是谁？",
      unaVolta: "只需选一次：程序会记住，不会再问。",
      titolo: "球员的空间",
      pronto: "{S} 的空间已经准备好了。",
      cartelle: "{N} 个文件夹，每人一个",
      dentro: "我们的战术、对手",
      librettoSq: "球队手册",
      libretti: "{N} 本个人手册",
      nonRiuscito: "没能完成：",
      condivisioni: "现在是共享：球队文件夹给所有人，每个人的文件夹只给她自己。做一次就够了。",
      niente: "我什么都没建。",
      apri: "打开文件夹",
      cambia: "更换文件夹",
      chiudi: "关闭",
      mandaAvv: "发送对手资料",
      mandando: "正在发送…",
      scegliDove: "选择把球员空间放在哪里",
      dove: "放在哪里？",
      doveSotto: "这些会自动同步：VDM 写进去的东西会出现在球员的手机上。",
      altraCartella: "换一个文件夹…",
      apriSquadra: "请先打开一支球队。",
      nonScritto: "我无法写入这个文件夹：",
      nessunaAvv: "没有打开任何对手。",
      mandata: "已发给球员：",
      fogli: "表格",
      video: "视频",
      su: "／",
      avversarieN: " 名对手",
      toltaVecchia: "已移除上周的对手。",
      miaSquadra: "我的球队",
      studio: "正在研究",
      scegli: "— 选择 —",
      leTueMedie: "你的场均数据",
      cheFaiDiPiu: "你做得最多的",
      daRivedere: "回看",
      soloPerTe: "只给你一个人",
      preparato: "由你的教练用 VDM Basketball Coach 为你准备",
      toccaStemma: "点队徽看战术",
      ngiochi: "我们的战术",
      navversaria: "对手",
      spazioSq: "球队空间",
      punti: "得分",
      rimbalzi: "篮板",
      assist: "助攻",
      daDue: "两分",
      daTre: "三分",
      liberi: "罚球",
      minuti: "上场时间",
      partite: "场次",
      ppp: "每回合得分",
      rimbOffDif: "前场／后场篮板",
      recPerse: "抢断／失误",
      plusMinus: "正负值",
      scoutFile: "球探报告",
      persFile: "球员名单"
    },
    ja: {
      tuaSquadra: "あなたのチーム",
      scegliAvv: "対戦相手を選ぶ",
      rivediamo: "自分たちの振り返り",
      mandaErrori: "ミス映像を送る",
      spiegaMartedi: "相手ではなく自分たちのミスです。動画は各自のフォルダに入ります。",
      martedi: "自分たち対自分たち：これは火曜日のミス映像です。",
      videoMessi: "選手のフォルダに入れた動画：",
      squadreLega: "リーグのチーム",
      chiSei: "あなたのチームはどれですか？",
      chiSeiTu: "あなたは誰ですか？",
      unaVolta: "一度だけ選んでください。プログラムが覚えて、二度と聞きません。",
      titolo: "選手のスペース",
      pronto: "{S} のスペースが用意できました。",
      cartelle: "{N} 個のフォルダ、選手ごとに1つ",
      dentro: "私たちのプレー、対戦相手",
      librettoSq: "チームの冊子",
      libretti: "{N} 冊の個人用冊子",
      nonRiuscito: "できませんでした：",
      condivisioni: "次は共有です。チームのフォルダは全員に、各自のフォルダは本人だけに。一度やれば終わりです。",
      niente: "何も作りませんでした。",
      apri: "フォルダを開く",
      cambia: "フォルダを変える",
      chiudi: "閉じる",
      mandaAvv: "対戦相手を送る",
      mandando: "送っています…",
      scegliDove: "選手のスペースを置く場所を選んでください",
      dove: "どこに置きますか？",
      doveSotto: "これらは自動で同期します。VDM が書き込んだものが選手の携帯に届きます。",
      altraCartella: "別のフォルダ…",
      apriSquadra: "先にチームを開いてください。",
      nonScritto: "フォルダに書き込めませんでした：",
      nessunaAvv: "対戦相手が開かれていません。",
      mandata: "選手に送りました：",
      fogli: "シート",
      video: "動画",
      su: "／",
      avversarieN: "人の相手",
      toltaVecchia: "先週の対戦相手を外しました。",
      miaSquadra: "私のチーム",
      studio: "分析中",
      scegli: "— 選ぶ —",
      leTueMedie: "あなたの平均",
      cheFaiDiPiu: "あなたが一番やっていること",
      daRivedere: "見直す",
      soloPerTe: "あなただけに",
      preparato: "コーチが VDM Basketball Coach で用意しました",
      toccaStemma: "エンブレムを押すとプレーが見られます",
      ngiochi: "私たちのプレー",
      navversaria: "対戦相手",
      spazioSq: "チームのスペース",
      punti: "得点",
      rimbalzi: "リバウンド",
      assist: "アシスト",
      daDue: "2点",
      daTre: "3点",
      liberi: "フリースロー",
      minuti: "出場時間",
      partite: "試合数",
      ppp: "1ポゼッションあたり得点",
      rimbOffDif: "オフェンス／ディフェンスリバウンド",
      recPerse: "スティール／ターンオーバー",
      plusMinus: "プラスマイナス",
      scoutFile: "スカウティングレポート",
      persFile: "ロースター"
    },
    ko: {
      tuaSquadra: "당신의 팀",
      scegliAvv: "상대 선택",
      rivediamo: "우리를 복기",
      mandaErrori: "실수 영상 보내기",
      spiegaMartedi: "상대가 아니라 우리의 실수입니다. 영상은 각자의 폴더로 들어갑니다.",
      martedi: "우리 팀 대 우리 팀: 화요일의 실수 영상입니다.",
      videoMessi: "선수 폴더에 넣은 영상: ",
      squadreLega: "리그 팀",
      chiSei: "어느 팀이 당신의 팀입니까?",
      chiSeiTu: "당신은 누구입니까?",
      unaVolta: "한 번만 고르세요. 프로그램이 기억하고 다시 묻지 않습니다.",
      titolo: "선수들의 공간",
      pronto: "{S} 팀의 공간이 준비되었습니다.",
      cartelle: "{N}개의 폴더, 선수마다 하나씩",
      dentro: "우리의 플레이, 상대팀",
      librettoSq: "팀 소책자",
      libretti: "{N}권의 개인 소책자",
      nonRiuscito: "하지 못했습니다: ",
      condivisioni: "이제 공유입니다. 팀 폴더는 모두에게, 각자의 폴더는 본인에게만. 한 번만 하면 됩니다.",
      niente: "아무것도 만들지 않았습니다.",
      apri: "폴더 열기",
      cambia: "폴더 바꾸기",
      chiudi: "닫기",
      mandaAvv: "상대팀 보내기",
      mandando: "보내는 중…",
      scegliDove: "선수들의 공간을 둘 곳을 고르세요",
      dove: "어디에 둘까요?",
      doveSotto: "이 폴더들은 스스로 동기화됩니다. VDM이 쓴 것이 선수들의 휴대폰에 도착합니다.",
      altraCartella: "다른 폴더…",
      apriSquadra: "먼저 팀을 여세요.",
      nonScritto: "폴더에 쓸 수 없었습니다: ",
      nessunaAvv: "열려 있는 상대팀이 없습니다.",
      mandata: "선수들에게 보냈습니다: ",
      fogli: "시트",
      video: "영상",
      su: " / ",
      avversarieN: "명의 상대",
      toltaVecchia: "지난주 상대팀을 지웠습니다.",
      miaSquadra: "우리 팀",
      studio: "분석 중",
      scegli: "— 선택 —",
      leTueMedie: "너의 평균",
      cheFaiDiPiu: "네가 가장 많이 하는 것",
      daRivedere: "다시 보기",
      soloPerTe: "너에게만",
      preparato: "감독이 VDM Basketball Coach로 너를 위해 준비했어",
      toccaStemma: "엠블럼을 누르면 플레이를 볼 수 있어",
      ngiochi: "우리의 플레이",
      navversaria: "상대팀",
      spazioSq: "팀 공간",
      punti: "득점",
      rimbalzi: "리바운드",
      assist: "어시스트",
      daDue: "2점",
      daTre: "3점",
      liberi: "자유투",
      minuti: "출전 시간",
      partite: "경기 수",
      ppp: "포제션당 득점",
      rimbOffDif: "공격 / 수비 리바운드",
      recPerse: "스틸 / 턴오버",
      plusMinus: "플러스마이너스",
      scoutFile: "스카우팅 리포트",
      persFile: "로스터"
    }
  };

  function P(chiave, dati) {
    var l = 'en';
    try { if (typeof currentLang !== 'undefined' && currentLang) l = currentLang; } catch (e) {}
    var tab = PAROLE[l] || PAROLE.en;
    var v = (tab[chiave] !== undefined) ? tab[chiave] : PAROLE.en[chiave];
    if (v === undefined) return '';
    if (dati) {
      for (var k in dati) if (Object.prototype.hasOwnProperty.call(dati, k)) {
        v = v.split('{' + k + '}').join(String(dati[k]));
      }
    }
    return v;
  }
  try { window.__vfpParola = P; } catch (e) {}

  var CHIAVE_CARTELLA = 'vdm-for-players-cartella';
  var RADICE = 'VDM for Players';

  /* P() torna testo nudo: se finisce dentro l'HTML va ripulito. */
  function esc0(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function nativo() { return !!(window.VDM && window.VDM.nativo); }
  function avviso(m) { try { if (typeof toast === 'function') toast(m); else alert(m); } catch (e) { alert(m); } }

  /* Il nome di una cartella non puo' contenere tutto: si ripulisce, ma si
     tiene leggibile (niente trattini al posto degli spazi). */
  function nomeSicuro(s) {
    return String(s == null ? '' : s)
      .replace(/[\\/:*?"<>|]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 80);
  }

  function cartellaRicordata() {
    try { return localStorage.getItem(CHIAVE_CARTELLA) || ''; } catch (e) { return ''; }
  }
  function ricordaCartella(p) {
    try { localStorage.setItem(CHIAVE_CARTELLA, p); } catch (e) {}
  }

  /* Si chiede una volta sola. Se quella di prima non c'e' piu' (disco
     staccato, Drive scollegato) si richiede, invece di fallire in silenzio. */
  async function cartella(richiediSempre) {
    if (!nativo()) { avviso('Questa funzione serve il programma installato.'); return ''; }
    var p = richiediSempre ? '' : cartellaRicordata();
    if (p) {
      var st = await window.VDM.fs.stato(p);
      if (st && st.esiste) return p;
    }
    /* NON si fa cercare: le cartelle che si sincronizzano stanno in posti
       nascosti (sui Mac dentro ~/Library, su Windows su un disco a parte) e
       dal selettore non le trova nessuno. Qui il programma le cerca lui e
       apre il selettore GIA' DENTRO quella giusta: all'allenatore resta da
       premere «Usa questa cartella».
       Il selettore pero' ci vuole lo stesso, e non e' una formalita': il
       permesso di scrivere nasce SOLO da una cartella scelta di persona
       (main.js, `controlla`). */
    var partenza = '';
    try {
      var nuvole = (window.VDM.cartelleNuvola ? await window.VDM.cartelleNuvola() : []) || [];
      if (nuvole.length) partenza = (await scegliNuvola(nuvole)) || nuvole[0].percorso;
    } catch (e) {}

    p = await window.VDM.scegliCartella(
      P('scegliDove'), partenza);
    if (!p) return '';
    ricordaCartella(p);
    return p;
  }

  /* Se ne trova piu' d'una (Drive e Dropbox insieme, o due account Google)
     si chiede quale. Se e' una sola non si chiede niente. */
  function scegliNuvola(nuvole) {
    if (nuvole.length === 1) return Promise.resolve(nuvole[0].percorso);
    return new Promise(function (ok) {
      var o = document.createElement('div');
      o.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(6,10,18,.72);'
        + 'display:flex;align-items:center;justify-content:center;padding:20px;';
      o.innerHTML = '<div style="background:#fff;border-radius:16px;max-width:430px;width:100%;'
        + 'padding:24px 26px;font:15px/1.6 -apple-system,Helvetica,Arial,sans-serif;color:#101828">'
        + '<div style="font-size:12px;letter-spacing:.18em;color:#2f6ba8;font-weight:800">VDM FOR PLAYERS</div>'
        + '<h2 style="margin:6px 0 4px;font-size:20px">' + esc0(P('dove')) + '</h2>'
        + '<p style="margin:0 0 14px;font-size:13px;color:#5b6b82">' + esc0(P('doveSotto')) + '</p>'
        + '<div id="vfpNuvole"></div></div>';
      document.body.appendChild(o);
      var dove = o.querySelector('#vfpNuvole');
      nuvole.forEach(function (n) {
        var b = document.createElement('button');
        b.className = 'btn small';
        b.style.cssText = 'display:block;width:100%;text-align:left;margin-bottom:8px;';
        b.textContent = n.etichetta;
        b.onclick = function () { o.remove(); ok(n.percorso); };
        dove.appendChild(b);
      });
      var a = document.createElement('button');
      a.className = 'btn small';
      a.style.cssText = 'display:block;width:100%;text-align:left;';
      a.textContent = P('altraCartella');
      a.onclick = function () { o.remove(); ok(''); };
      dove.appendChild(a);
    });
  }

  /* Le giocatrici che vanno sul foglio: quelle con un nome. Le righe vuote
     del roster non devono diventare cartelle. */
  function giocatriciDi(team) {
    return ((team && team.players) || []).filter(function (p) {
      return p && String(p.name || '').trim() && !p.fuoriFoglio;
    });
  }

  /* LA FOTO NON SI SCRIVE COME FILE.
     Prima la mettevo nella sua cartella come `foto.jpg`. Vince: *«si ci sono
     ma non devono essere dentro»* — ed e' giusto: aprendo la sua cartella
     una giocatrice ci deve trovare le SUE COSE, non un file di servizio.
     La foto serve DENTRO la sua scheda, e qui si prepara solo per quella:
     torna come data: URL, pronta da incorporare nel PDF. */
  async function fotoPronta(p) {
    var f = String((p && p.photo) || '');
    if (!f) return '';
    var byte = null, est = 'jpg';

    if (/^data:image\//i.test(f)) return f;   // gia' pronta
    var m = null;
    if (m) {
      est = m[1].toLowerCase() === 'png' ? 'png' : (m[1].toLowerCase() === 'webp' ? 'webp' : 'jpg');
      var grezzo = atob(m[2]);
      byte = new Uint8Array(grezzo.length);
      for (var i = 0; i < grezzo.length; i++) byte[i] = grezzo.charCodeAt(i);
    } else if (/^https?:\/\//i.test(f)) {
      /* La foto e' un indirizzo e basta: capita quando il roster arriva da
         un fornitore di statistiche. Qui si scarica UNA VOLTA e si scrive
         come file, perche' nella cartella della giocatrice la foto ci deve
         stare davvero: sul telefono, in palestra, senza internet. */
      try {
        var r = await fetch(f, { mode: 'cors' });
        if (!r.ok) return '';
        var b = await r.blob();
        if (b.size > 4000000) return '';
        if (/png/i.test(b.type)) est = 'png';
        else if (/webp/i.test(b.type)) est = 'webp';
        byte = new Uint8Array(await b.arrayBuffer());
      } catch (e) { return ''; }
    }
    if (!byte || !byte.length) return '';
    var pezzi = [], L = 0x8000;
    for (var k = 0; k < byte.length; k += L) {
      pezzi.push(String.fromCharCode.apply(null, byte.subarray(k, k + L)));
    }
    return 'data:image/' + (est === 'jpg' ? 'jpeg' : est) + ';base64,' + btoa(pezzi.join(''));
  }

  /* ----------------------------------------------------------------
     COSTRUIRE LO SPAZIO DELLA SQUADRA.
     Si fa una volta, a settembre. Rifarlo non rompe niente: le cartelle
     che ci sono restano, e dentro resta quello che c'e' (i video messi la
     settimana scorsa non si toccano).
     ---------------------------------------------------------------- */
  async function costruisci(team) {
    if (!team) { avviso(P('apriSquadra')); return null; }
    var base = await cartella(false);
    if (!base) return null;

    /* SE HA SCELTO UNA CARTELLA CHE STA GIA' DENTRO VDM FOR PLAYERS.
       La prima volta e' andata cosi': il selettore si apre dove si era
       rimasti, lui ha scelto «VDM for Players/ITALIA» e il programma ci ha
       costruito dentro un altro «VDM for Players/ITALIA». Qui si taglia
       all'indietro fino al punto giusto, invece di annidare. */
    var pezzi = base.split('/');
    var dove = pezzi.lastIndexOf(RADICE);
    if (dove >= 0) base = pezzi.slice(0, dove).join('/');

    var squadra = nomeSicuro(team.name || team.nome || 'Squadra').toUpperCase();
    var radice = base + '/' + RADICE + '/' + squadra;

    await window.VDM.fs.crea(radice);
    await window.VDM.fs.crea(radice + '/01 I nostri giochi');
    await window.VDM.fs.crea(radice + '/02 Avversarie');
    await window.VDM.fs.crea(radice + '/03 Players');

    var elenco = giocatriciDi(team);
    var conFoto = 0;
    for (var i = 0; i < elenco.length; i++) {
      var sua = radice + '/03 Players/' + nomeSicuro(elenco[i].name);
      await window.VDM.fs.crea(sua);
      if (await fotoPronta(elenco[i])) conFoto++;
    }

    /* I libretti si fanno subito dopo le cartelle: l'allenatore preme una
       volta e trova lo spazio pronto, non a meta'. */
    var libretti = { fatti: 0, falliti: [] };
    if (typeof window.VFP.libretti === 'function') {
      libretti = await window.VFP.libretti(team, radice);
    }
    /* Il libretto della squadra PER ULTIMO: le porte dentro puntano alle
       cartelle su Drive, e quelle devono esistere prima. */
    var squadraFatta = false;
    if (typeof window.VFP.librettoSquadra === 'function') {
      squadraFatta = await window.VFP.librettoSquadra(team, radice);
    }
    return { radice: radice, squadra: squadra, giocatrici: elenco.length,
             foto: conFoto, libretti: libretti, squadraFatta: squadraFatta };
  }

  /* ----------------------------------------------------------------
     IL PANNELLO. Piccolo di proposito: dice dove scrive, cosa ha fatto, e
     da' un tasto per aprire la cartella nel Finder — perche' la prima cosa
     che uno vuole fare e' andare a guardare se c'e' davvero.
     ---------------------------------------------------------------- */
  /* Vero quando l'avversaria scelta e' la nostra squadra: il tasto cambia
     nome, perche' quello che fa e' un'altra cosa. */
  function rivedersi() {
    try {
      /* Lo dice la barra: «la tua squadra ITALIA» contro l'avversaria scelta.
         Prima lo chiedevo alla squadra aperta, che pero' e' quella che sta
         studiando: con la Rep. Ceca aperta il conto non tornava mai. */
      if (typeof window.__vfpPrepara === 'function') {
        var st = window.__vfpPrepara();
        if (st) return !!st.rivedersi;
      }
      var tm = (typeof activeTeam === 'function') ? activeTeam() : null;
      var op = (tm && typeof activeOpponent === 'function') ? activeOpponent(tm) : null;
      if (!tm || !op) return false;
      return String(op.name || '').trim().toLowerCase()
          === String(tm.name || '').trim().toLowerCase();
    } catch (e) { return false; }
  }

  function pannello(esito) {
    var vecchio = document.getElementById('vfpOverlay');
    if (vecchio) vecchio.remove();
    var o = document.createElement('div');
    o.id = 'vfpOverlay';
    o.style.cssText = 'position:fixed;inset:0;z-index:9998;background:rgba(6,10,18,.72);'
      + 'display:flex;align-items:center;justify-content:center;padding:20px;';
    var dentro = esito
      ? '<p style="margin:0 0 14px">' + P('pronto', { S: '<b>' + esito.squadra + '</b>' }) + '</p>'
        + '<div style="background:#f4f8fc;border-left:4px solid #2f6ba8;border-radius:0 8px 8px 0;'
        + 'padding:12px 14px;font-size:14px;line-height:1.6">'
        + P('cartelle', { N: '<b>' + esito.giocatrici + '</b>' })
        + '<br>' + esc0(P('dentro'))
        + (esito.libretti
            ? (esito.squadraFatta ? '<br><b>' + esc0(P('librettoSq')) + '</b>' : '')
              + '<br>' + P('libretti', { N: '<b>' + esito.libretti.fatti + '</b>' })
              + (esito.libretti.falliti.length
                  ? ' &mdash; ' + esc0(P('nonRiuscito')) + esito.libretti.falliti.join(', ') : '')
            : '')
        + '</div>'
        + '<p style="margin:14px 0 0;font-size:13px;color:#5b6b82">'
        + esc0(P('condivisioni')) + '</p>'
      : '<p style="margin:0">' + esc0(P('niente')) + '</p>';
    o.innerHTML =
      '<div style="background:#fff;border-radius:16px;max-width:520px;width:100%;'
      + 'padding:26px 28px;font:15px/1.6 -apple-system,Helvetica,Arial,sans-serif;color:#101828">'
      + '<div style="font-size:12px;letter-spacing:.18em;color:#2f6ba8;font-weight:800">VDM FOR PLAYERS</div>'
      + '<h2 style="margin:6px 0 16px;font-size:22px">' + esc0(P('titolo')) + '</h2>'
      + dentro
      + '<div style="margin-top:22px;display:flex;gap:10px;justify-content:flex-end">'
      + (esito ? '<button class="btn small" id="vfpAvv">' + esc0(rivedersi() ? P('mandaErrori') : P('mandaAvv')) + '</button>' : '')
      + (esito ? '<button class="btn small" id="vfpApri">' + esc0(P('apri')) + '</button>' : '')
      + '<button class="btn small" id="vfpCambia">' + esc0(P('cambia')) + '</button>'
      + '<button class="btn small primary" id="vfpChiudi">' + esc0(P('chiudi')) + '</button></div></div>';
    document.body.appendChild(o);
    var chiudi = function () { o.remove(); };
    o.addEventListener('click', function (e) { if (e.target === o) chiudi(); });
    var b;
    if ((b = document.getElementById('vfpChiudi'))) b.onclick = chiudi;
    if ((b = document.getElementById('vfpApri'))) b.onclick = function () {
      window.VDM.fs.apriCartella(esito.radice);
    };
    if ((b = document.getElementById('vfpAvv'))) b.onclick = async function () {
      b.disabled = true; b.textContent = P('mandando');
      try {
        var r = rivedersi() ? await window.VFP.mandaErrori()
                            : await window.VFP.mandaAvversaria();
        chiudi();
        if (r && r.avversaria === undefined) {
          alert(P('martedi') + '\n\n' + P('videoMessi') + r.video + P('su') + r.suLoro);
        } else if (r) {
          alert(P('mandata') + r.avversaria
            + '\n\n' + P('fogli') + ': ' + r.fogli + P('su') + '2'
            + '\n' + P('video') + ': ' + r.video + P('su') + r.suLoro + P('avversarieN')
            + (r.tolte ? '\n' + P('toltaVecchia') : ''));
        }
      } catch (e) {
        alert(P('nonScritto') + ((e && e.message) || e));
      }
    };
    if ((b = document.getElementById('vfpCambia'))) b.onclick = async function () {
      chiudi();
      var p = await cartella(true);
      if (p) apri();
    };
  }

  async function apri() {
    try {
      if (typeof window.__vfpPrepara === 'function') window.__vfpPrepara();
      var team = (typeof activeTeam === 'function') ? activeTeam() : null;
      if (!team) { avviso(P('apriSquadra')); return; }
      pannello(await costruisci(team));
    } catch (e) {
      avviso(P('nonScritto') + ((e && e.message) || e));
    }
  }


  /* Il tasto, accanto a «Lavoro in comune»: e' la stessa famiglia di cose —
     roba che esce dal programma e va a qualcun altro. */
  function mettiIlTasto() {
    if (document.getElementById('vfpChip')) return;
    var vicino = document.getElementById('condChip');
    if (!vicino) return;
    var b = document.createElement('button');
    b.className = 'btn small cond-chip';
    b.id = 'vfpChip';
    b.textContent = '📤 VDM for Players';
    b.onclick = apri;
    vicino.insertAdjacentElement('afterend', b);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mettiIlTasto);
  else mettiIlTasto();

  window.VFP = {
    apri: apri, costruisci: costruisci, cartella: cartella,
    giocatrici: giocatriciDi, nomeSicuro: nomeSicuro, fotoPronta: fotoPronta
  };
})();

/* ============================================================================
   IL LIBRETTO PERSONALE — una pagina, solo per lei
   ============================================================================
   Forma del TELEFONO, non A4: 390x844 punti, la misura di uno schermo. In A4
   su un telefono e' un documento e si pincia; cosi' riempie lo schermo e si
   scorre col pollice.
   Dentro: le sue medie, le avanzate, quello che fa di piu', e i video che
   stanno nella SUA cartella. Il blocco dei video compare da solo quando c'e'
   una clip e sparisce quando non c'e'.
   Non si mettono qui le altre: un PDF non ha lucchetti, e i video degli
   errori di una li deve vedere solo lei. Il lucchetto lo mette Drive.
   ========================================================================== */
(function () {
  'use strict';
  if (!window.VFP) return;
  /* Le dodici lingue stanno nel primo blocco; qui si riprende la stessa
     funzione invece di rifare la tabella. */
  var P = window.__vfpParola || function () { return ''; };

  var VFP = window.VFP;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function vuoto(v) { var s = String(v == null ? '' : v).trim(); return s; }

  var CSS = [
    '@page{size:390pt 844pt;margin:0}',
    '*{box-sizing:border-box}',
    "body{margin:0;font:14px/1.55 -apple-system,BlinkMacSystemFont,Helvetica,Arial,sans-serif;color:#101828}",
    '.pagina{width:390pt;height:844pt;position:relative;overflow:hidden;padding:26pt 22pt}',
    '.testa{display:flex;align-items:center;gap:14px;background:#0b1220;color:#fff;padding:18px 20px;border-radius:14px}',
    '.tondo{width:62px;height:62px;border-radius:50%;flex:0 0 62px;background:#1b2b42;overflow:hidden;display:flex;align-items:center;justify-content:center;color:#8fb6e8;font-weight:800;font-size:22px}',
    '.tondo img{width:100%;height:100%;object-fit:cover}',
    '.chi{flex:1}.nome{font-size:21px;font-weight:800;letter-spacing:-.4px;line-height:1.15}',
    '.sotto{color:#9ec1e8;font-size:12px;margin-top:4px}',
    '.num{font-size:36px;font-weight:800;color:#38a8ff;line-height:1}',
    'h2{font-size:10px;letter-spacing:.17em;text-transform:uppercase;color:#5b6b82;margin:20px 0 6px;font-weight:800}',
    '.r{display:flex;justify-content:space-between;align-items:baseline;border-bottom:1px solid #e5eaf1;padding:6px 0}',
    '.r b{font-variant-numeric:tabular-nums;font-size:15px}',
    'ul.tipi{margin:0;padding:0;list-style:none}',
    'ul.tipi li{padding:7px 11px;border-left:3px solid #2f6ba8;background:#f4f8fc;margin-bottom:5px;border-radius:0 6px 6px 0;font-size:13px}',
    '.clips{display:flex;flex-direction:column;gap:6px}',
    '.clip{display:flex;align-items:center;gap:10px;background:#0b1220;color:#fff;padding:11px 13px;border-radius:10px;font-weight:700;font-size:13px;text-decoration:none}',
    '.clip .pl{color:#38a8ff;font-size:12px}',
    '.pie{position:absolute;left:22pt;right:22pt;bottom:18pt;border-top:2px solid #0b1220;padding-top:10px;display:flex;align-items:center;gap:10px;font-size:10px;color:#5b6b82}',
    '.pie b{color:#0b1220;letter-spacing:.12em;font-size:11px}',
    '.pie .dx{margin-left:auto;text-align:right}'
  ].join('');

  function riga(et, v) {
    v = vuoto(v);
    if (!v || v === '—') return '';
    return '<div class="r"><span>' + esc(et) + '</span><b>' + esc(v) + '</b></div>';
  }
  function iniziali(nome) {
    var p = String(nome || '').split(/\s+/).filter(Boolean);
    return p.length > 1 ? (p[0][0] + p[p.length - 1][0]).toUpperCase() : String(nome || '').slice(0, 2).toUpperCase();
  }

  /* I video che stanno nella sua cartella. L'indirizzo NON si copia a mano:
     Google Drive scrive l'identificativo del file dentro al file, e da li' si
     costruisce il collegamento. Se la cartella e' su Dropbox o su un disco di
     rete l'identificativo non c'e' e il blocco non si fa: meglio niente che
     un tasto che non apre niente. */
  async function suoiVideo(cartellaSua) {
    var fuori = [];
    try {
      var dentro = await window.VDM.fs.elenco(cartellaSua);
      /* ATTENZIONE: `fs.elenco` restituisce `nome`, non `name`. Ci sono
         cascato una volta e i video non li trovava mai. */
      var elenco = (dentro && dentro.length ? dentro : []).slice().sort(function (a, b) {
        return String(a.nome || a).localeCompare(String(b.nome || b));
      });
      for (var i = 0; i < elenco.length; i++) {
        if (elenco[i] && elenco[i].cartella) continue;
        var n = String(elenco[i].nome || elenco[i] || '');
        if (!/\.(mp4|mov|m4v)$/i.test(n)) continue;
        var id = window.VDM.fs.idNuvola ? await window.VDM.fs.idNuvola(cartellaSua + '/' + n) : '';
        if (!id) continue;
        fuori.push({
          titolo: n.replace(/\.[^.]+$/, '').replace(/^\d+\s+/, ''),
          dove: 'https://drive.google.com/file/d/' + id + '/view'
        });
      }
    } catch (e) {}
    return fuori;
  }

  async function paginaSua(p, cartellaSua) {
    var st = p.stats || {};
    var av = p.statAvanzate || {};
    var foto = await VFP.fotoPronta(p);
    var tipi = String(av.playTypes || p.playType || '').split(/\s+[-–—]\s+/)
      .map(function (x) { return x.trim(); }).filter(Boolean);

    var base = riga(P('punti'), st.pts) + riga(P('rimbalzi'), st.reb) + riga(P('assist'), st.ast)
      + riga(P('daDue'), st.p2) + riga(P('daTre'), st.p3) + riga(P('liberi'), st.ft);
    var avz = riga(P('minuti'), av.minuti) + riga(P('partite'), av.partite)
      + riga(P('ppp'), av.puntiPerPossesso)
      + (vuoto(av.rimbalziOff) ? riga(P('rimbOffDif'), av.rimbalziOff + ' / ' + (av.rimbalziDif || '')) : '')
      + (vuoto(av.recuperi) ? riga(P('recPerse'), av.recuperi + ' / ' + (av.pallePerse || '')) : '')
      + riga(P('plusMinus'), av.plusMinus);

    var blocco = tipi.length
      ? '<h2>' + esc(P('cheFaiDiPiu')) + '</h2><ul class="tipi">'
        + tipi.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'
      : '';

    var clip = await suoiVideo(cartellaSua);
    var bc = clip.length
      ? '<h2>' + esc(P('daRivedere')) + '</h2><div class="clips">'
        + clip.map(function (c) {
            return '<a class="clip" href="' + esc(c.dove) + '"><span class="pl">&#9654;</span>'
              + esc(c.titolo) + '</a>';
          }).join('') + '</div>'
      : '';

    var sotto = [
      (typeof roleLabel === 'function' ? roleLabel(p.role) : (p.role || '')),
      p.height ? p.height + ' cm' : '', p.birthYear || ''
    ].filter(Boolean).join(' &middot; ');

    return '<!doctype html><meta charset="utf-8"><style>' + CSS + '</style>'
      + '<div class="pagina">'
      + '<div class="testa"><div class="tondo">'
      + (foto ? '<img src="' + foto + '" alt="">' : esc(iniziali(p.name)))
      + '</div><div class="chi"><div class="nome">' + esc(p.name || '') + '</div>'
      + '<div class="sotto">' + sotto + '</div></div>'
      + '<div class="num">' + esc(vuoto(p.number)) + '</div></div>'
      + (base || avz ? '<h2>' + esc(P('leTueMedie')) + '</h2><div>' + base + avz + '</div>' : '')
      + blocco + bc
      + '<div class="pie"><div><b>VDM FOR PLAYERS</b><br>vdmdata.it</div>'
      + '<div class="dx">' + esc(P('soloPerTe')) + '</div></div>'
      + '</div>';
  }

  /* Rifa' i libretti di tutte. Si puo' ripremere quante volte si vuole: il
     file si riscrive, le cartelle e i video restano dove sono. */
  VFP.libretti = async function (team, radice) {
    var elenco = VFP.giocatrici(team);
    var fatti = 0, falliti = [];
    for (var i = 0; i < elenco.length; i++) {
      var p = elenco[i];
      var sua = radice + '/03 Players/' + VFP.nomeSicuro(p.name);
      try {
        var html = await paginaSua(p, sua);
        var r = await window.VDM.stampa.pdfDaHtml(html, sua + '/' + VFP.nomeSicuro(p.name) + '.pdf');
        if (r && r.ok) fatti++; else falliti.push(p.name);
      } catch (e) { falliti.push(p.name); }
    }
    return { fatti: fatti, falliti: falliti };
  };
})();

/* ============================================================================
   IL LIBRETTO DELLA SQUADRA — la copertina, e le due porte
   ============================================================================
   Questo lo aprono tutte, quindi NON ci stanno le pagine personali: dentro un
   PDF non c'e' nessun lucchetto, e i numeri e gli errori di una li deve
   vedere solo lei.
   Le facce in copertina ci sono lo stesso, ma come squadra: non sono porte.
   Le porte sono due, e portano alle CARTELLE su Drive — «I nostri giochi» e
   «Avversarie» — dove stanno i video e i fogli. Cosi' il libretto non deve
   contenere i giochi disegnati: li apre dove sono, e resta leggero.
   ========================================================================== */
(function () {
  'use strict';
  if (!window.VFP) return;
  /* Le dodici lingue stanno nel primo blocco; qui si riprende la stessa
     funzione invece di rifare la tabella. */
  var P = window.__vfpParola || function () { return ''; };
  var VFP = window.VFP;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function iniziali(nome) {
    var p = String(nome || '').split(/\s+/).filter(Boolean);
    return p.length > 1 ? (p[0][0] + p[p.length - 1][0]).toUpperCase()
                        : String(nome || '').slice(0, 2).toUpperCase();
  }
  /* Il cognome come lo scrive l'allenatore. Se il nome e' tutto minuscolo o
     tutto maiuscolo lo si rimette a posto: in copertina dodici cognomi
     scritti in tre modi diversi si vedono subito. */
  function cognome(nome) {
    var p = String(nome || '').trim().split(/\s+/).filter(Boolean);
    var c = p.length ? p[p.length - 1] : '';
    return c.toUpperCase();
  }

  var CSS = [
    '@page{size:390pt 844pt;margin:0}',
    '*{box-sizing:border-box}',
    "body{margin:0;font:14px/1.55 -apple-system,BlinkMacSystemFont,Helvetica,Arial,sans-serif}",
    '.pagina{width:390pt;height:844pt;position:relative;overflow:hidden;background:#0b1220;color:#fff;padding:34pt 24pt}',
    '.alto{display:flex;align-items:center;gap:14px}',
    '.alto .vdm{width:46px;height:46px;border-radius:11px;background:#38a8ff;color:#0b1220;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:22px}',
    '.marchio{font-size:19px;font-weight:800;letter-spacing:.07em;line-height:1.1}',
    '.marchio i{color:#38a8ff;font-style:normal}',
    '.marchio small{display:block;font-size:9px;letter-spacing:.3em;color:#8fa3bf;font-weight:700;margin-top:3px}',
    '.stemma{margin-left:auto;height:40px}.stemma img{height:40px;display:block}',
    'h1{font-size:46px;font-weight:800;letter-spacing:-1.2px;margin:30pt 0 0}',
    '.filo{width:84px;height:4px;background:#38a8ff;margin:8px 0 0}',
    '.dai{color:#8fa3bf;font-size:12px;margin-top:10px}',
    '.facce{display:grid;grid-template-columns:repeat(3,1fr);gap:16pt 8pt;margin-top:24pt}',
    '.f{text-align:center}',
    '.f .tondo{width:74pt;height:74pt;border-radius:50%;margin:0 auto;background:#1b2b42;border:2px solid #38a8ff;overflow:hidden;display:flex;align-items:center;justify-content:center;color:#8fb6e8;font-weight:800;font-size:17px}',
    '.f .tondo img{width:100%;height:100%;object-fit:cover}',
    '.f .n{font-size:15px;font-weight:800;margin-top:6px}',
    '.f .c{font-size:9px;color:#8fa3bf;letter-spacing:.06em}',
    '.porte{position:absolute;left:24pt;right:24pt;bottom:52pt;display:flex;gap:9pt}',
    '.porta{flex:1;display:block;text-align:center;background:#2f6ba8;color:#fff;text-decoration:none;font-weight:800;font-size:12px;letter-spacing:.06em;padding:13px 8px;border-radius:22px}',
    '.porta.scuro{background:#1d2a3d}',
    '.pie{position:absolute;left:24pt;right:24pt;bottom:20pt;border-top:1px solid #1d2a3d;padding-top:10px;color:#5f7characters;font-size:10px}'
  ].join('').replace('#5f7characters', '#8fa3bf');

  /* L'indirizzo di una CARTELLA su Drive: stesso trucco dei video, ma la
     cartella si apre con /drive/folders/. Se l'identificativo non c'e'
     (cartella non ancora salita, o non e' Drive) la porta non si mette:
     meglio una copertina senza tasto che un tasto che non apre niente. */
  async function portaVerso(percorso) {
    try {
      var id = window.VDM.fs.idNuvola ? await window.VDM.fs.idNuvola(percorso) : '';
      return id ? 'https://drive.google.com/drive/folders/' + id : '';
    } catch (e) { return ''; }
  }

  VFP.librettoSquadra = async function (team, radice) {
    var elenco = VFP.giocatrici(team);
    var squadra = String(team.name || team.nome || 'Squadra').toUpperCase();

    var facce = '';
    for (var i = 0; i < elenco.length; i++) {
      var p = elenco[i];
      var foto = await VFP.fotoPronta(p);
      facce += '<div class="f"><div class="tondo">'
        + (foto ? '<img src="' + foto + '" alt="">' : esc(iniziali(p.name)))
        + '</div><div class="n">' + esc(p.number == null ? '' : p.number) + '</div>'
        + '<div class="c">' + esc(cognome(p.name)) + '</div></div>';
    }

    var stemma = String(team.logo || '');
    var aGiochi = await portaVerso(radice + '/01 I nostri giochi');
    var aAvv = await portaVerso(radice + '/02 Avversarie');
    var porte = '';
    if (aGiochi || aAvv) {
      porte = '<div class="porte">'
        + (aGiochi ? '<a class="porta" href="' + esc(aGiochi) + '">' + esc(P('ngiochi')) + '</a>' : '')
        + (aAvv ? '<a class="porta scuro" href="' + esc(aAvv) + '">' + esc(P('navversaria')) + '</a>' : '')
        + '</div>';
    }

    var html = '<!doctype html><meta charset="utf-8"><style>' + CSS + '</style>'
      + '<div class="pagina">'
      + '<div class="alto"><div class="vdm">V</div>'
      + '<div class="marchio"><i>VDM</i> FOR PLAYERS<small>vdmdata.it</small></div>'
      + (stemma ? '<div class="stemma"><img src="' + esc(stemma) + '" alt=""></div>' : '')
      + '</div>'
      + '<h1>' + esc(squadra) + '</h1><div class="filo"></div>'
      + '<div class="dai">' + esc(porte ? P('toccaStemma') : P('spazioSq')) + '</div>'
      + '<div class="facce">' + facce + '</div>'
      + porte
      + '<div class="pie">' + esc(P('preparato')) + '</div>'
      + '</div>';

    var dove = radice + '/00 ' + VFP.nomeSicuro(squadra) + '.pdf';
    var r = await window.VDM.stampa.pdfDaHtml(html, dove);
    return !!(r && r.ok);
  };
})();

/* ============================================================================
   IL TASTO DEL SABATO — manda l'avversaria alle giocatrici
   ============================================================================
   Parole di Vince: *«poi settimana per settimana dice carica ad esempio
   Schio sul drive»*, e *«il coach una volta terminato lo cancella e la
   settimana dopo ne mette un'altra»*.

   Quindi: UNA SOLA avversaria per volta nella cartella, mai un archivio.
   Il tasto fa le due cose insieme — toglie quella passata e mette la nuova —
   cosi' all'allenatore non tocca ricordarselo. E finita la domenica, lo
   scouting report non resta sui telefoni.

   Cosa ci finisce dentro, elencato da lui:
     · lo scouting report      il foglio che stampa, in PDF
     · il personnel            le DUE pagine
     · i video delle loro giocatrici, uno per giocatrice

   I fogli non si ridisegnano qui: si fanno disegnare al programma com'e'
   gia' capace e si stampa la finestra in un file. Cosi' escono IDENTICI a
   quelli che stampa lui, e il giorno che cambia un foglio cambia anche qui.
   ========================================================================== */
(function () {
  'use strict';
  if (!window.VFP) return;
  /* Le dodici lingue stanno nel primo blocco; qui si riprende la stessa
     funzione invece di rifare la tabella. */
  var P = window.__vfpParola || function () { return ''; };
  var VFP = window.VFP;

  function avviso(m) { try { if (typeof toast === 'function') toast(m); else alert(m); } catch (e) { alert(m); } }

  function oggiCorto() {
    var d = new Date();
    return ('0' + d.getDate()).slice(-2) + '-' + ('0' + (d.getMonth() + 1)).slice(-2);
  }

  /* Un foglio -> un PDF: lo si apre nell'anteprima di stampa (quella vera) e
     si stampa la finestra nel file. L'anteprima si richiude sempre, anche se
     qualcosa va storto: lasciarla aperta sarebbe peggio del PDF mancante. */
  async function foglioInPdf(titolo, html, dove) {
    try {
      if (typeof openPrintPreview !== 'function') return false;
      openPrintPreview(titolo, html);
      await new Promise(function (ok) { setTimeout(ok, 450); });   // il tempo di disegnarsi
      var r = await window.VDM.stampa.pdfIn(dove);
      return !!(r && r.ok);
    } catch (e) {
      return false;
    } finally {
      try { if (typeof closePrintPreview === 'function') closePrintPreview(); } catch (e) {}
    }
  }

  /* I video di una avversaria: le clip che l'allenatore ha gia' taggato su
     di lei. Non si riesporta niente a mano — `taglio.diretto` copia i
     fotogrammi originali da un file all'altro, senza ricomprimere. */
  async function videoDiLei(rosterAvv, g, dove) {
    if (typeof playerVideoTags !== 'function') return false;
    var pezzi = [];
    try {
      var trovati = playerVideoTags(rosterAvv, g) || [];
      for (var i = 0; i < trovati.length; i++) {
        var c = trovati[i].clip, tg = trovati[i].tag;
        var file = (c && (c.percorsoDisco || c.fileCondiviso)) || '';
        if (!file || !(tg.end > tg.start)) continue;
        pezzi.push({ file: file, da: tg.start, a: tg.end });
      }
    } catch (e) { return false; }
    if (!pezzi.length) return false;
    try {
      var nome = (g.number != null && String(g.number).trim() ? String(g.number).trim() + ' ' : '')
        + VFP.nomeSicuro(g.name);
      var r = await window.VDM.taglio.diretto(pezzi, dove + '/' + nome + '.mp4');
      return !!(r && r.ok);
    } catch (e) { return false; }
  }

  /* IL MARTEDI', con il suo tasto: i video degli errori nelle cartelle
     delle giocatrici. Separato dal sabato perche' sono due cose diverse e
     mescolarle non si capiva. */
  VFP.mandaErrori = async function () {
    /* Anche il martedi' si parte dalla mia squadra, non da quella aperta. */
    if (typeof window.__vfpPrepara === 'function') window.__vfpPrepara();
    var team = (typeof activeTeam === 'function') ? activeTeam() : null;
    if (!team) { avviso(P('apriSquadra')); return null; }
    var base = await VFP.cartella(false);
    if (!base) return null;
    var pz = base.split('/');
    var k = pz.lastIndexOf('VDM for Players');
    if (k >= 0) base = pz.slice(0, k).join('/');
    var radice = base + '/VDM for Players/'
      + VFP.nomeSicuro(team.name || 'Squadra').toUpperCase();

    var nostre = VFP.giocatrici(team);
    var messi = 0;
    for (var i = 0; i < nostre.length; i++) {
      var sua = radice + '/03 Players/' + VFP.nomeSicuro(nostre[i].name);
      await window.VDM.fs.crea(sua);
      if (await videoDiLei(team, nostre[i], sua)) messi++;
    }
    if (typeof VFP.libretti === 'function') { try { await VFP.libretti(team, radice); } catch (e) {} }
    return { video: messi, suLoro: nostre.length };
  };

  VFP.mandaAvversaria = async function () {
    /* Prima di scrivere: squadra = la mia, avversaria = quella della barra. */
    if (typeof window.__vfpPrepara === 'function') window.__vfpPrepara();
    var team = (typeof activeTeam === 'function') ? activeTeam() : null;
    if (!team) { avviso(P('apriSquadra')); return null; }
    var opp = (typeof activeOpponent === 'function') ? activeOpponent(team) : null;
    if (!opp) { avviso(P('nessunaAvv')); return null; }

    /* ITALIA CONTRO ITALIA = IL MARTEDI'.
       Vince: *«quando seleziono Italia vs Italia allora significa che sto
       facendo il video sui nostri errori, quello del martedi»*. Il programma
       lo capisce da solo: niente interruttore in piu', niente modalita' da
       ricordarsi. E l'uscita cambia posto — non la cartella dell'avversaria,
       ma la cartella di ognuna, perche' gli errori li deve vedere solo lei. */
    var base = await VFP.cartella(false);
    if (!base) return null;
    var pezzi = base.split('/');
    var dove = pezzi.lastIndexOf('VDM for Players');
    if (dove >= 0) base = pezzi.slice(0, dove).join('/');
    var radice = base + '/VDM for Players/' + VFP.nomeSicuro(team.name || 'Squadra').toUpperCase();
    var avversarie = radice + '/02 Avversarie';
    await window.VDM.fs.crea(avversarie);

    /* UNA SOLA PER VOLTA: via quella della settimana scorsa. Si toglie prima
       di scrivere la nuova, cosi' se qualcosa va storto non restano due
       avversarie e l'allenatore non deve indovinare qual e' quella buona. */
    var tolte = 0;
    try {
      var dentro = (await window.VDM.fs.elenco(avversarie)) || [];
      for (var k = 0; k < dentro.length; k++) {
        if (!dentro[k] || !dentro[k].cartella) continue;
        var vecchia = avversarie + '/' + dentro[k].nome;
        var suoi = (await window.VDM.fs.elenco(vecchia)) || [];
        for (var z = 0; z < suoi.length; z++) {
          await window.VDM.fs.elimina(vecchia + '/' + suoi[z].nome);
        }
        /* prima i file, poi la cartella: `elimina` sulle cartelle non
           funziona, serve quella apposta che toglie solo le vuote. */
        if (window.VDM.fs.eliminaCartellaVuota) await window.VDM.fs.eliminaCartellaVuota(vecchia);
        else await window.VDM.fs.elimina(vecchia);
        tolte++;
      }
    } catch (e) {}

    var cartellaAvv = avversarie + '/' + oggiCorto() + ' ' + VFP.nomeSicuro(opp.name || 'Avversaria');
    await window.VDM.fs.crea(cartellaAvv);

    var lega = (typeof activeLeague === 'function') ? activeLeague() : null;
    var fogli = 0;
    if (typeof buildScoutingReportPageHtml === 'function') {
      if (await foglioInPdf(P('scoutFile'),
            buildScoutingReportPageHtml(team, lega),
            cartellaAvv + '/' + VFP.nomeSicuro(P('scoutFile')) + '.pdf')) fogli++;
    }
    /* IL PERSONNEL E' QUELLO DELL'AVVERSARIA, non il nostro.
       `buildPersonnelPageHtml` disegna le schede di `team.players`: qui gli
       si passa l'avversaria al posto della squadra. Le giocatrici si
       ricopiano una per una perche' quella funzione scrive il numero di
       casella dentro a ogni scheda (`normalizePersonnelSlots`): sulle copie
       non fa danni, sugli originali rimescolerebbe il foglio dell'allenatore. */
    if (typeof buildPersonnelPageHtml === 'function') {
      var loroFoglio = {
        id: opp.id, name: opp.name, logo: opp.logo, colorHex: opp.colorHex,
        statAvanzate: opp.statAvanzate,
        players: (opp.players || []).map(function (p) { return Object.assign({}, p); })
      };
      if (await foglioInPdf(P('persFile') + ' ' + (opp.name || ''),
            buildPersonnelPageHtml(loroFoglio, lega),
            cartellaAvv + '/' + VFP.nomeSicuro(P('persFile')) + ' '
              + VFP.nomeSicuro(opp.name || '') + '.pdf')) fogli++;
    }

    var loro = (opp.players || []).filter(function (p) {
      return p && String(p.name || '').trim() && !p.fuoriFoglio;
    });
    var video = 0;
    for (var i = 0; i < loro.length; i++) {
      if (await videoDiLei(opp, loro[i], cartellaAvv)) video++;
    }

    /* La copertina della squadra si rifa': dentro c'e' la porta verso
       «Avversarie», e adesso la cartella e' un'altra. */
    if (typeof VFP.librettoSquadra === 'function') {
      try { await VFP.librettoSquadra(team, radice); } catch (e) {}
    }

    return { avversaria: opp.name || '', cartella: cartellaAvv, fogli: fogli,
             video: video, suLoro: loro.length, tolte: tolte };
  };
})();

/* ============================================================================
   CHI SEI TU, CHI STAI STUDIANDO — 10 ottobre 2026
   ============================================================================
   Vince, dopo aver visto il Personnel dell'avversaria uscire con le facce
   dell'Italia: *«il coach all'inizio mette il suo team, che e' sempre quello,
   e poi sceglie l'avversario da studiare»*, e poi **«questa parte dobbiamo
   renderla piu' confortevole»**.

   Oggi in alto ci sono due menu identici, «Lega» e «Squadra», e non si
   capisce quale sei tu e quale stai studiando. Qui si aggiunge una striscia
   che lo dice a parole: la TUA squadra con lo stemma, e accanto chi stai
   studiando, con il cambio a un clic.

   Non si tocca niente di quello che c'e': e' roba aggiunta, e si stacca
   togliendo una riga. Il cambio avversaria chiama `selectOpponentTab`, la
   stessa funzione delle linguette: niente strade parallele.
   ========================================================================== */
(function () {
  'use strict';

  /* LE DODICI LINGUE STANNO NEL PRIMO BLOCCO. Senza questa riga qui
     dentro P() non esiste, e tutte le scritte della barra andavano in
     errore dentro al try: il riquadro restava vuoto e non si capiva
     perche'. */
  var P = window.__vfpParola || function () { return ''; };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function stile() {
    if (document.getElementById('vfpStileBarra')) return;
    var s = document.createElement('style');
    s.id = 'vfpStileBarra';
    s.textContent = [
      /* STRETTA, PER STARE SULLA STESSA RIGA DI «+ Nuova Squadra».
         Vince, 1/12: «se metti la tua squadra di fianco a nuova squadra hai
         recuperato un centimetro». Era larga 609 punti e andava a capo da
         sola, prendendosi una riga intera sopra al player — e il player e'
         limitato dall'altezza. Stessi pezzi, stesso posto: solo stretti. */
      /* Il gruppo di «+ Nuova Squadra» non si spezza: la striscia della
         squadra sta attaccata al tasto e va a capo solo insieme a lui. Le
         linguette (Playbook, Scouting...) restano libere di andare sulla
         loro riga, come hanno sempre fatto. */
      'nav.topmenu{gap:14px}',
      '#teamSelectGroup{flex-wrap:nowrap}',
      '.vfp-chi{display:flex;align-items:center;gap:6px;margin-left:10px;',
      'padding:1px 5px;border-radius:10px;background:rgba(56,168,255,.08);',
      'border:1px solid rgba(56,168,255,.22)}',
      '.vfp-mia{display:flex;align-items:center;gap:5px;padding:1px 5px 1px 2px}',
      '.vfp-mia img{width:20px;height:20px;border-radius:5px;object-fit:contain;background:#fff}',
      '.vfp-mia .vuoto{width:20px;height:20px;border-radius:5px;background:#1d2a3d;',
      'display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:800;color:#8fb6e8}',
      '.vfp-mia b{font-size:12.5px;letter-spacing:.02em;line-height:1.1;max-width:150px;',
      'overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:inline-block}',
      '.vfp-vs{font-size:10px;font-weight:800;color:#8fa3bf;letter-spacing:.06em}',
      '.vfp-et{font-size:9px;letter-spacing:.08em;color:#8fa3bf;font-weight:800}',
      '.vfp-chi select{font-size:12px;padding:2px 6px;border-radius:7px;font-weight:600;max-width:165px}',
      '.vfp-noi{background:#d68a00;color:#1b1203;font-weight:800;font-size:11px;',
      'letter-spacing:.1em;text-transform:uppercase;padding:5px 11px;border-radius:20px}'
    ].join('');
    document.head.appendChild(s);
  }

  function sigla(nome) {
    var p = String(nome || '').trim().split(/\s+/).filter(Boolean);
    return (p.length > 1 ? p[0][0] + p[1][0] : String(nome || '??').slice(0, 2)).toUpperCase();
  }

  /* «IL MIO TEAM»: si dichiara una volta e resta quello.
     Prima qui mostravo la squadra APERTA, e bastava aprire la Cechia perche'
     la barra dicesse che la mia squadra era la Cechia. Vince, due volte:
     *«la mia squadra e' ITALIA»*. Quindi si segna, per lega, e non cambia
     piu' finche' non lo dice lui. */
  var CHIAVE_MIA = 'vdm-for-players-mia-squadra';

  function miaSegnata(lgId) {
    try { return (JSON.parse(localStorage.getItem(CHIAVE_MIA) || '{}') || {})[lgId || '-'] || ''; }
    catch (e) { return ''; }
  }
  function segnaMia(lgId, teamId) {
    try {
      var m = JSON.parse(localStorage.getItem(CHIAVE_MIA) || '{}') || {};
      m[lgId || '-'] = teamId;
      localStorage.setItem(CHIAVE_MIA, JSON.stringify(m));
    } catch (e) {}
  }

  /* La domanda, una volta sola: quale di queste squadre sei tu. */
  function chiediChiSei(lg, squadre) {
    var o = document.createElement('div');
    o.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(6,10,18,.72);'
      + 'display:flex;align-items:center;justify-content:center;padding:20px;';
    o.innerHTML = '<div style="background:#fff;border-radius:16px;max-width:420px;width:100%;'
      + 'padding:24px 26px;font:15px/1.6 -apple-system,Helvetica,Arial,sans-serif;color:#101828">'
      + '<div style="font-size:12px;letter-spacing:.18em;color:#2f6ba8;font-weight:800">VDM FOR PLAYERS</div>'
      + '<h2 style="margin:6px 0 4px;font-size:20px">' + esc(P('chiSei')) + '</h2>'
      + '<p style="margin:0 0 14px;font-size:13px;color:#5b6b82">' + esc(P('unaVolta')) + '</p>'
      + '<div id="vfpQuali"></div></div>';
    document.body.appendChild(o);
    o.addEventListener('click', function (e) { if (e.target === o) o.remove(); });
    var dove = o.querySelector('#vfpQuali');
    squadre.forEach(function (s) {
      if (!s || !String(s.name || '').trim()) return;
      var b = document.createElement('button');
      b.className = 'btn small';
      b.style.cssText = 'display:block;width:100%;text-align:left;margin-bottom:8px;';
      b.textContent = s.name;
      b.onclick = function () {
        segnaMia(lg && lg.id, s.id);
        o.remove();
        disegna();
      };
      dove.appendChild(b);
    });
  }

  /* LE SQUADRE DELLA LEGA STANNO IN «oppRosters», NON IN «teams».
     Qui dentro cercavo lg.teams, e nella lega di Vince (mondiali berlino
     2026) quell'elenco e' VUOTO: le cinque squadre — Rep. Ceca, Italia,
     Cina, Stati Uniti, Australia — sono tutte in lg.oppRosters. Risultato:
     la barra si cancellava da sola a ogni disegno e lui vedeva il vuoto.
     Si leggono tutte e due e si tengono solo quelle con un nome. */
  /* CHI STO STUDIANDO ORA. Si ricorda, per lega: riaprendo il programma si
     torna sulla stessa avversaria, non su quella di tre partite fa. */
  var CHIAVE_STUDIO = 'vdm-for-players-studio';

  function studioSegnato(lgId) {
    try { return (JSON.parse(localStorage.getItem(CHIAVE_STUDIO) || '{}') || {})[lgId || '-'] || ''; }
    catch (e) { return ''; }
  }
  function segnaStudio(lgId, id) {
    try {
      var m = JSON.parse(localStorage.getItem(CHIAVE_STUDIO) || '{}') || {};
      m[lgId || '-'] = id;
      localStorage.setItem(CHIAVE_STUDIO, JSON.stringify(m));
    } catch (e) {}
  }

  /* LA SCHEDA DELL'AVVERSARIA NASCE GIA' PIENA.
     Vince: *«italia vs rep. ceca ... e dovrebbero uscire gia' tutto
     impostato»*. Il roster vero della Rep. Ceca sta gia' nella lega; lo
     Scouting Report pero' legge una SUA copia dentro la mia squadra, e
     quella nasceva vuota: dodici schede bianche. Qui si copia.
     Si copia SOLO se e' vuota: quello che ha gia' scritto non si tocca. */
  /* IL LAVORO GIA' FATTO NON E' PERSO, E' SOLO DALL'ALTRA PARTE.
     Vince ha scritto punti di forza, attacco, difesa e «per vincere» stando
     DENTRO la squadra avversaria, con l'Italia come avversaria: il foglio
     sta in «slot REP. CECA → avversaria ITALIA». Da oggi il foglio e'
     ITALIA vs REP. CECA, cioe' il posto speculare, e quello nuovo nasceva
     bianco: sembrava sparito tutto. Qui si va a prenderlo di la'. */
  function scoutingDaLoro(mia, slot) {
    try {
      var mio = String(mia.name || '').trim().toLowerCase();
      var loro = (slot.opponents || []).filter(function (o) {
        return String(o.name || '').trim().toLowerCase() === mio;
      })[0];
      if (!loro || !loro.scoutingReport) return null;
      return qualcosaScritto(loro.scoutingReport) ? loro.scoutingReport : null;
    } catch (e) { return null; }
  }

  function qualcosaScritto(o) {
    if (!o || typeof o !== 'object') return false;
    return Object.keys(o).some(function (k) {
      var v = o[k];
      if (v && typeof v === 'object') return qualcosaScritto(v);
      return String(v || '').trim() !== '';
    });
  }

  function riempiAvversaria(mia, slot) {
    var lista = (typeof ensureOpponents === 'function')
      ? ensureOpponents(mia) : (mia.opponents || (mia.opponents = []));
    var nome = String(slot.name || '').trim();
    var o = lista.filter(function (x) {
      return String(x.name || '').trim().toLowerCase() === nome.toLowerCase();
    })[0];
    if (!o) {
      o = { id: (typeof nextId === 'function' ? nextId('opp') : 'opp' + Date.now()), name: nome };
      if (typeof defaultScoutingReport === 'function') o.scoutingReport = defaultScoutingReport();
      lista.push(o);
    }
    /* Il foglio scritto a mano: si copia solo se quello nuovo e' bianco. */
    if (!qualcosaScritto(o.scoutingReport)) {
      var vecchio = scoutingDaLoro(mia, slot);
      if (vecchio) { try { o.scoutingReport = JSON.parse(JSON.stringify(vecchio)); } catch (e) {} }
    }
    if (!((o.players || []).length) && (slot.players || []).length) {
      try { o.players = JSON.parse(JSON.stringify(slot.players)); } catch (e) {}
      if (!o.flag && slot.flag) o.flag = slot.flag;
      ['statAvanzate', 'paginaStatAvanzate'].forEach(function (k) {
        if (!o[k] && slot[k]) { try { o[k] = JSON.parse(JSON.stringify(slot[k])); } catch (e) {} }
      });
    }
    return o;
  }

  /* LE SCHEDE NON PARLANO TUTTE DELLA STESSA SQUADRA.
     Personnel, Playbook, Giochi e Video sono DELL'AVVERSARIA, e il programma
     li prende dalla squadra aperta: aperta dev'essere lei.
     Lo Scouting Report invece e' MIO contro di lei — «italia vs rep. ceca» —
     e il programma lo prende dalla squadra aperta piu' la sua avversaria:
     li' aperta dev'essere la mia. Era questo che non tornava: il Personnel
     restava sull'Italia. Ora la squadra aperta si sposta da sola a seconda
     della scheda, e lui non deve pensarci. */
  function sistemaSquadra() {
    try {
      var lg = (typeof activeLeague === 'function') ? activeLeague() : null;
      if (!lg) return;
      var idMia = miaSegnata(lg.id);
      var idStudio = studioSegnato(lg.id);
      /* ---- IL BUG DEL 20/12/2026 ----
         Vince: «sto facendo Italia rivediamo noi stessi e mi compare il
         playbook della Lettonia», «non riesco a disegnare i giochi Italia».
         La guardia qui sotto diceva: se studio la MIA squadra non c'e'
         niente da sistemare, esci. Falso. Chi arriva qui ha appena scelto
         una squadra nella tendina, e activeTeamId — da cui il Playbook,
         il Video Playbook e tutto il resto prendono la squadra su cui
         lavorano — era rimasto sull'ULTIMA squadra aperta prima, cioe' la
         Lettonia. Scegliendo un'avversaria il controllo piu' sotto lo
         spostava; scegliendo se stessi si usciva di qui e non lo spostava
         nessuno. Risultato: la barra diceva «rivediamo noi» e sotto si
         disegnava sui giochi della Lettonia.
         Studiare se stessi e' un caso come gli altri: la squadra da
         aprire e' la mia. */
      if (!idMia || !idStudio) return;
      if (typeof activeTeamId === 'undefined') return;
      var scheda = (typeof activeTeamTab !== 'undefined') ? activeTeamTab : '';
      var vuole = (scheda === 'relazione' || idStudio === idMia) ? idMia : idStudio;
      if (activeTeamId === vuole) return;
      activeTeamId = vuole;
      if (typeof renderAll === 'function') renderAll();
    } catch (e) { window.__vfpErrore = String((e && e.stack) || e); }
  }

  /* IL PACCO DEVE PARTIRE DALLA MIA SQUADRA.
     Vince ha scelto Rep. Ceca e premuto «Manda avversaria»: il pacco e'
     finito in «VDM for Players/REP. CECA/02 Avversarie/10-10 Avversario 1»,
     cioe' come se la sua squadra fosse la Rep. Ceca. Succedeva perche' la
     roba da mandare la prendeva dalla squadra APERTA, e aperta e' quella che
     sta studiando. Qui si rimette tutto a posto prima di scrivere: squadra
     = la mia (ITALIA), avversaria = quella scelta nella barra. */
  function preparaIlPacco() {
    try {
      var lg = (typeof activeLeague === 'function') ? activeLeague() : null;
      if (!lg) return null;
      var tutte = squadreDellaLega(lg);
      var mia = tutte.filter(function (s) { return s.id === miaSegnata(lg.id); })[0];
      var studio = tutte.filter(function (s) { return s.id === studioSegnato(lg.id); })[0];
      if (!mia) return null;
      if (studio && studio.id !== mia.id) {
        var o = riempiAvversaria(mia, studio);
        if (typeof activeOpponentId !== 'undefined') activeOpponentId = o.id;
      }
      if (typeof activeTeamId !== 'undefined' && activeTeamId !== mia.id) {
        activeTeamId = mia.id;
        if (typeof renderAll === 'function') renderAll();
      }
      return { mia: mia, studio: studio || mia, rivedersi: !studio || studio.id === mia.id };
    } catch (e) { window.__vfpErrore = String((e && e.stack) || e); return null; }
  }
  window.__vfpPrepara = preparaIlPacco;

  /* Scelta un'avversaria dalla barra: si prepara tutto in un colpo. */
  function studia(id) {
    try {
      if (!id) return;
      var lg = (typeof activeLeague === 'function') ? activeLeague() : null;
      if (!lg) return;
      var tutte = squadreDellaLega(lg);
      var slot = tutte.filter(function (s) { return s.id === id; })[0];
      var mia = tutte.filter(function (s) { return s.id === miaSegnata(lg.id); })[0];
      if (!slot) return;
      segnaStudio(lg.id, slot.id);

      if (mia && slot.id !== mia.id) {
        var o = riempiAvversaria(mia, slot);
        if (typeof activeOpponentId !== 'undefined') activeOpponentId = o.id;
      }
      /* Il Personnel mostra la casella aperta nella pagina «Squadre
         Avversarie»: si apre quella scelta, se no resta quella di prima. */
      if (typeof avvExpandedSlotId !== 'undefined') avvExpandedSlotId = slot.id;
      if (typeof personnelTeamIdCorrente !== 'undefined') personnelTeamIdCorrente = slot.id;

      sistemaSquadra();
      if (typeof renderAll === 'function') renderAll();
      disegna();
    } catch (e) { window.__vfpErrore = String((e && e.stack) || e); }
  }

  function squadreDellaLega(lg) {
    var viste = {};
    return []
      .concat((lg && lg.teams) || [])
      .concat((lg && lg.oppRosters) || [])
      .filter(function (s) {
        if (!s || !String(s.name || '').trim()) return false;
        if (viste[s.id]) return false;
        viste[s.id] = 1;
        return true;
      });
  }

  function disegna() {
    try {
      var nav = document.querySelector('nav.topmenu');
      if (!nav) return;
      stile();
      var aperta = (typeof activeTeam === 'function') ? activeTeam() : null;
      var lg0 = (typeof activeLeague === 'function') ? activeLeague() : null;
      var squadre = squadreDellaLega(lg0);
      var idMia = miaSegnata(lg0 && lg0.id);
      var team = squadre.filter(function (s) { return s && s.id === idMia; })[0] || null;
      /* NON SI INDOVINA. Prima prendevo per buona la squadra aperta, e cosi'
         a Vince si era messa la Cechia come «mia squadra». Lui: *«cioe' il
         programma da' per scontato che io sia Italia?»*. No: la prima volta
         si chiede, una volta sola, e poi non si chiede piu'. */
      var box = document.getElementById('vfpChi');
      /* LA BARRA DEVE PARLARE SUBITO. Prima, se nessuna squadra era segnata,
         al suo posto usciva un tastino «chi sei tu?» e una finestra: Vince ha
         riaperto il programma e *«non c'era scritto nulla»*. Quindi niente
         domande: si segna da sola la squadra che il programma ha aperto (la
         sua, ITALIA), e la barra dice sempre LA TUA SQUADRA / SCEGLI
         AVVERSARIA. Per cambiarla si clicca il nome nella barra. */
      if (!team) {
        if (!squadre.length) { if (box) box.remove(); nascondiDoppione(false); return; }
        team = aperta && squadre.filter(function (s) {
          return s && s.id === aperta.id;
        })[0] || squadre.filter(function (s) {
          return s && String(s.name || '').trim();
        })[0];
        if (!team) { if (box) box.remove(); nascondiDoppione(false); return; }
        segnaMia(lg0 && lg0.id, team.id);
      }

      if (!box) {
        box = document.createElement('div');
        box.id = 'vfpChi';
        box.className = 'vfp-chi';
        /* DENTRO al gruppo di «+ Nuova Squadra», non dopo.
           Vince, 1/12: «la devi mettere sopra di fianco a nuova squadra».
           Messa come fratello del gruppo andava a capo da sola e si
           prendeva una riga intera: era quello che non andava. */
        var gruppo = document.getElementById('teamSelectGroup') || nav.firstElementChild;
        gruppo.appendChild(box);
      }

      /* LE AVVERSARIE SONO LE SQUADRE DELLA LEGA.
         Prima mettevo qui la lista interna dello Scouting Report, e Vince:
         *«la mia squadra e' ITALIA e dal menu a tendina scelgo una delle
         avversarie»* — cioe' Cechia, USA, Cina, quelle della lega. Da li'
         *«tutto e' relativo a quelle avversarie»*.
         Scegliendone una si aggancia (o si crea) l'avversaria con quel nome
         nello Scouting Report: da quel momento il programma parla di lei. */
      var lg = (typeof activeLeague === 'function') ? activeLeague() : null;
      var dellaLega = []
        .concat((lg && lg.teams) || [])
        .concat((lg && lg.oppRosters) || [])
        .filter(function (s) { return s && String(s.name || '').trim(); });
      var viste = {};
      dellaLega = dellaLega.filter(function (s) {
        var k = String(s.name).trim().toLowerCase();
        /* LA MIA SQUADRA STA NELLA TENDINA, ed e' voluto.
           Sceglierla vuol dire «rivediamo noi»: il video degli errori del
           martedi'. L'avevo tolta leggendo male un «non va bene» di Vince —
           che voleva dire «non si vede niente», non «la regola e' sbagliata».
           Lui: «se seleziono Italia allora esce rivediamo noi». */
        if (viste[k]) return false;
        viste[k] = 1; return true;
      });

      /* CHI STO STUDIANDO. Si segna per lega, come la mia squadra, e la
         tendina lavora sugli ID: due squadre possono chiamarsi uguale, e
         cercandole per nome si prendeva quella sbagliata. */
      var idStudio = studioSegnato(lg0 && lg0.id);
      if (!idStudio && aperta && aperta.id !== team.id) idStudio = aperta.id;
      var noiStessi = !!idStudio && idStudio === team.id;

      var opzioni = '<option value="">' + esc(P('scegli')) + '</option>'
        + dellaLega.map(function (s) {
            return '<option value="' + esc(s.id) + '"'
              + (s.id === idStudio ? ' selected' : '') + '>' + esc(s.name) + '</option>';
          }).join('');

      box.style.background = noiStessi ? 'rgba(214,138,0,.14)' : 'rgba(56,168,255,.08)';
      box.style.borderColor = noiStessi ? 'rgba(214,138,0,.5)' : 'rgba(56,168,255,.22)';
      box.innerHTML =
        /* Le due scritte lunghe se ne vanno: qui la barra deve stare sulla
           riga di «+ Nuova Squadra» (Vince, 1/12, «la tua squadra sta sempre
           sotto»), e logo + nome + tendina si capiscono da soli. Il titolo
           lungo resta nel suggerimento del mouse. */
        '<div class="vfp-mia" title="' + esc(P('tuaSquadra')) + '">'
        + (team.logo ? '<img src="' + esc(team.logo) + '" alt="">'
                     : '<div class="vuoto">' + esc(sigla(team.name)) + '</div>')
        + '<b id="vfpQualeSono" title="' + esc(P('chiSei')) + '">'
        + esc(team.name || '') + '</b>'
        + '</div>'
        + '<span class="vfp-vs">VS</span>'
        + '<select id="vfpStudio" title="' + esc(P('scegliAvv')) + '">' + opzioni + '</select>'
        + (noiStessi ? '<span class="vfp-noi">' + esc(P('rivediamo')) + '</span>' : '');

      /* Il nome della mia squadra si clicca per cambiarla. */
      var quale = document.getElementById('vfpQualeSono');
      if (quale) {
        quale.style.cursor = 'pointer';
        quale.onclick = function () { chiediChiSei(lg0, squadre); };
      }

      var sel = document.getElementById('vfpStudio');
      if (sel) sel.onchange = function () { studia(this.value); };

      nascondiDoppione(true);
      /* L'avversaria nuova si poteva creare solo dentro lo Scouting Report:
         Vince voleva mettere la Rep. Ceca e da qui non si poteva. Il tasto
         chiama `createOpponent`, la stessa funzione di la'. */
    } catch (e) { window.__vfpErrore = String((e && e.stack) || e); }
  }

  /* Si ridisegna quando cambia qualcosa, agganciandosi alle funzioni che il
     programma chiama gia': niente orologi che girano a vuoto. */
  function aggancia(nome) {
    var f = window[nome];
    if (typeof f !== 'function' || f._vfp) return;
    var nuova = function () {
      var r = f.apply(this, arguments);
      setTimeout(function () { sistemaSquadra(); disegna(); rinominaIlMenu(); }, 0);
      return r;
    };
    nuova._vfp = true;
    window[nome] = nuova;
  }

  /* APRIRE UNA SQUADRA DELLA LEGA A MANO VALE COME SCEGLIERLA.
     Vince ha cliccato la scheda della Rep. Ceca dalla griglia e la barra
     continuava a dire un'altra cosa: due verita' a schermo. Da qui in poi
     cliccare la scheda e sceglierla dalla tendina sono la stessa cosa. */
  function agganciaApertura() {
    var f = window.openLeagueTeamRoster;
    if (typeof f !== 'function' || f._vfp) return;
    var nuova = function (teamId, own) {
      var r = f.apply(this, arguments);
      try {
        var lg = (typeof activeLeague === 'function') ? activeLeague() : null;
        if (lg && teamId && teamId !== miaSegnata(lg.id)) studia(teamId);
        else { disegna(); rinominaIlMenu(); }
      } catch (e) {}
      return r;
    };
    nuova._vfp = true;
    window.openLeagueTeamRoster = nuova;
  }

  /* UN MENU SOLO.
     Con la barra nuova a schermo c'erano due tendine che facevano la stessa
     cosa, una sopra l'altra — Vince: *«ora ci sono due menu con due squadre
     da scegliere»*. Quella del programma si nasconde (non si cancella: se
     la barra non c'e', torna). Il tasto «+ Nuova Squadra» resta. */
  function nascondiDoppione(nascondi) {
    try {
      var g = document.getElementById('teamSelectGroup');
      if (!g) return;
      [g.querySelector('label'), document.getElementById('teamSelect')]
        .forEach(function (el) { if (el) el.style.display = nascondi ? 'none' : ''; });
    } catch (e) {}
  }

  /* IL MENU «SQUADRA» DEL PROGRAMMA SI CHIAMA PER QUELLO CHE E'.
     Quel menu elenca TUTTE le squadre della lega allo stesso modo — la tua
     e le avversarie — e leggendo «Squadra» uno pensa che sia la sua. E' da
     li' che e' nato il pasticcio della Cechia. Cambiare una parola costa
     niente e toglie l'equivoco: la tua squadra sta scritta accanto, ferma. */
  function rinominaIlMenu() {
    try {
      var g = document.getElementById('teamSelectGroup');
      if (!g) return;
      var et = g.querySelector('label');
      if (et && !et.dataset.vfp) {
        et.dataset.vfp = '1';
        et.removeAttribute('data-i18n');          // se no la traduzione lo rimette
        et.textContent = '📋 ' + P('squadreLega');
      }
    } catch (e) {}
  }

  function avvia() {
    /* `lingua` c'e' perche' le scritte della barra sono tradotte: cambiando
       lingua dal menu in alto deve cambiare anche lei, non al prossimo clic. */
    ['selectTeam', 'selectLeague', 'renderOpponentTabs', 'selectOpponentTab',
     'createOpponent', 'deleteOpponent', 'rinominaOpponent', 'createTeam',
     'selectTeamTab', 'toggleAvvSlotExpand', 'lingua'].forEach(aggancia);
    agganciaApertura();
    disegna();
    rinominaIlMenu();
    tornaACasa();

    /* LA LEGA ARRIVA DOPO. Quando parte questo pezzo il programma non ha
       ancora caricato le squadre: disegna() non trovava niente, si fermava,
       e nessuno la richiamava piu'. Vince riapriva e la barra non c'era.
       Quindi si riprova, ogni mezzo secondo, finche' la barra non c'e'. */
    var prove = 0;
    var ogniTanto = setInterval(function () {
      prove++;
      if (document.getElementById('vfpChi') || prove > 60) {
        clearInterval(ogniTanto);
        return;
      }
      disegna();
      rinominaIlMenu();
    }, 500);
  }

  /* ALL'APERTURA SI TORNA A CASA.
     Vince: *«riapro e vorrei vedere il mio team ITALIA, poi seleziono
     l'avversario e lavoro su quello»*. Il programma riapre dove eri
     rimasto — che spesso e' l'avversaria che stavi studiando — e la prima
     cosa che vedi e' la squadra sbagliata.
     Si fa UNA SOLA VOLTA, all'avvio: dopo, se cambi squadra apposta, nessuno
     ti riporta indietro. E si aspetta che il programma abbia finito di
     rimettere in piedi il lavoro salvato, se no si sceglie nel vuoto. */
  var tornato = false;
  function tornaACasa() {
    if (tornato) return;
    var prova = 0;
    var ci = setInterval(function () {
      prova++;
      try {
        var lg = (typeof activeLeague === 'function') ? activeLeague() : null;
        var squadre = squadreDellaLega(lg);
        if (!squadre.length) { if (prova > 20) clearInterval(ci); return; }
        clearInterval(ci);
        tornato = true;
        var idMia = miaSegnata(lg && lg.id);
        var aperta = (typeof activeTeam === 'function') ? activeTeam() : null;
        if (!idMia || !aperta || aperta.id === idMia) return;
        if (!squadre.some(function (s) { return s && s.id === idMia; })) return;
        if (typeof selectTeam === 'function') selectTeam(idMia);
      } catch (e) { clearInterval(ci); }
    }, 300);
  }

  try { if (window.VFP) window.VFP.barra = disegna; } catch (e) {}

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', avvia);
  else avvia();
})();
