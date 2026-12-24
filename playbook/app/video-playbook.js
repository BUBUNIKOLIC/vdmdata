/* =========================================================================
 * VIDEO PLAYBOOK — 5 ottobre 2026
 *
 * Chiesto da Vince, parole sue: «sopra uno spazio per la clip vera, sotto
 * uno spazio per disegnare il gioco fase per fase. Fermo, aggiungo quello
 * che succede, riprendo. Poi esporto le due clip in un unico video.»
 *
 * COM'E' FATTO
 *   Sopra: la clip vera, con una lavagna trasparente sopra per le frecce
 *          sui giocatori.
 *   Sotto: il campo del Playbook, lo stesso di sempre.
 *   Una FASE e' un momento: il secondo in cui hai fermato, piu' quello che
 *   hai disegnato sopra e quello che hai disegnato sotto in quella fermata.
 *
 * LE DUE REGOLE DEL TEMPO (decise con Vince il 05/10)
 *   · SOTTO tutto resta: e' il gioco che si costruisce, deve arrivare
 *     intero alla fine.
 *   · SOPRA ogni disegno sparisce quando arriva la fase dopo: serve a
 *     spiegare quell'istante, e tre fermate di frecce non si guardano piu'.
 *   Si puo' cambiare fase per fase con la spunta «tieni anche dopo».
 *
 * NON TOCCA NIENTE DI QUELLO CHE C'ERA. Usa le funzioni del motore dei
 * diagrammi (createDiagramState, redrawDiagram, drawDiagramElement) e uno
 * stato suo. Senza questo file il programma fa esattamente quello che
 * faceva prima.
 * ====================================================================== */
(function () {
  'use strict';

  /* SPENTO NELLE COPIE CHE SI VENDONO finche' non e' pronto (Vince, 05/10).
     Spento: via la scheda in cima al Playbook, e qui non si fa piu' niente —
     il programma resta identico a come era senza questo file. */
  if (window.VIDEO_PLAYBOOK_ACCESO === false) {
    var spegni = function () {
      var b = document.getElementById('pbSottoSchede');
      if (b) b.style.display = 'none';
      var s = document.getElementById('pbSchemiWrap');
      if (s) s.style.display = '';
      var vv = document.getElementById('videoplaybookSection');
      if (vv) vv.style.display = 'none';
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', spegni);
    else spegni();
    return;
  }

  /* ------------------------------------------------------------- PAROLE
   * Dodici lingue come il resto del programma: si appoggia a P() di
   * importa-statistiche se c'e', se no all'inglese. */
  var PAROLE = {
    it: { titolo: 'Video Playbook', salva: '💾 Salva nell\'archivio', archivio: 'Archivio', apri2: 'Apri', togli2: 'Togli', senzaNome: 'Senza nome', salvato: 'Salvato.', confermaTogli: 'Vuoi togliere Â«{n}Â» dall\'archivio?', archivioVuoto: 'Nessun gioco salvato.', pulita: '⏭ Fase nuova, pulisci i segni', pulitaAiuto: 'I giocatori restano dove sono arrivati, le frecce si cancellano', intero: '\u2b1c Schermo pieno', esciIntero: '\u2715 Esci dallo schermo pieno', indietro: '← Indietro', schedaSchemi: '📋 Schemi', schedaVideo: '🎬 Video Playbook', scegli: 'Scegli la clip', apri: '📁 Apri una clip', strumenti: 'Strumenti sulla clip', nome: 'Nome del gioco', segnaposto: 'es. Pick centrale', nessunaClip: 'Nessun video importato: vai in Video e importane uno.',
          fase: 'Fase', aggiungi: '⏸ Ferma e aggiungi fase', togli: 'Togli fase', esporta: '🎬 Esporta il video',
          sopra: 'Sulla clip', sotto: 'Sullo schema', tieni: 'tieni anche dopo', vuoto: 'Nessuna fase: ferma la clip dove vuoi e premi «Ferma e aggiungi fase».',
          preparo: 'Preparo il video… {p}%', fatto: 'Video pronto.', servono: 'Serve almeno una fase.',
          spiega: 'Guarda la clip. Dove succede qualcosa, fermala e disegna: sopra sui giocatori, sotto sullo schema. Ogni fermata diventa una fase. Alla fine esporti un video solo.' },
    en: { titolo: 'Video Playbook', salva: '💾 Save to the archive', archivio: 'Archive', apri2: 'Open', togli2: 'Remove', senzaNome: 'Untitled', salvato: 'Saved.', confermaTogli: 'Remove “{n}” from the archive?', archivioVuoto: 'No plays saved yet.', pulita: '⏭ New phase, clear the marks', pulitaAiuto: 'The players stay where they ended up, the arrows are erased', intero: '\u2b1c Full screen', esciIntero: '\u2715 Leave full screen', indietro: '← Back', schedaSchemi: '📋 Diagrams', schedaVideo: '🎬 Video Playbook', scegli: 'Choose the clip', apri: '📁 Open a clip', strumenti: 'Tools on the clip', nome: 'Name of the play', segnaposto: 'e.g. Middle pick and roll', nessunaClip: 'No video imported: go to Video and import one.',
          fase: 'Phase', aggiungi: '⏸ Pause and add a phase', togli: 'Remove phase', esporta: '🎬 Export the video',
          sopra: 'On the clip', sotto: 'On the diagram', tieni: 'keep it afterwards too', vuoto: 'No phases yet: pause the clip where you want and press “Pause and add a phase”.',
          preparo: 'Preparing the video… {p}%', fatto: 'Video ready.', servono: 'At least one phase is needed.',
          spiega: 'Watch the clip. Where something happens, pause it and draw: on the players above, on the diagram below. Every pause becomes a phase. At the end you export one single video.' },
    es: { titolo: 'Video Playbook', salva: '💾 Guardar en el archivo', archivio: 'Archivo', apri2: 'Abrir', togli2: 'Quitar', senzaNome: 'Sin nombre', salvato: 'Guardado.', confermaTogli: '¿Quitar «n» del archivo?', archivioVuoto: 'Ninguna jugada guardada.', pulita: '⏭ Fase nueva, limpia las marcas', pulitaAiuto: 'Los jugadores se quedan donde han llegado, las flechas se borran', intero: '\u2b1c Pantalla completa', esciIntero: '\u2715 Salir de pantalla completa', indietro: '← Atrás', schedaSchemi: '📋 Esquemas', schedaVideo: '🎬 Video Playbook', scegli: 'Elige el clip', apri: '📁 Abrir un clip', strumenti: 'Herramientas sobre el clip', nome: 'Nombre de la jugada', segnaposto: 'p. ej. Pick central', nessunaClip: 'Ningún vídeo importado: ve a Vídeo e importa uno.',
          fase: 'Fase', aggiungi: '⏸ Pausa y añade una fase', togli: 'Quitar fase', esporta: '🎬 Exportar el vídeo',
          sopra: 'Sobre el clip', sotto: 'Sobre el esquema', tieni: 'mantenerlo también después', vuoto: 'Ninguna fase: pausa el clip donde quieras y pulsa «Pausa y añade una fase».',
          preparo: 'Preparando el vídeo… {p}%', fatto: 'Vídeo listo.', servono: 'Hace falta al menos una fase.',
          spiega: 'Mira el clip. Donde pase algo, páusalo y dibuja: arriba sobre los jugadores, abajo sobre el esquema. Cada pausa se convierte en una fase. Al final exportas un solo vídeo.' },
    fr: { titolo: 'Video Playbook', salva: '💾 Enregistrer dans l\'archive', archivio: 'Archive', apri2: 'Ouvrir', togli2: 'Retirer', senzaNome: 'Sans nom', salvato: 'Enregistré.', confermaTogli: 'Retirer « {n} » de l\'archive ?', archivioVuoto: 'Aucun système enregistré.', pulita: '⏭ Nouvelle phase, efface les traits', pulitaAiuto: 'Les joueurs restent où ils sont arrivés, les flèches disparaissent', intero: '\u2b1c Plein écran', esciIntero: '\u2715 Quitter le plein écran', indietro: '← Retour', schedaSchemi: '📋 Schémas', schedaVideo: '🎬 Video Playbook', scegli: 'Choisis le clip', apri: '📁 Ouvrir un clip', strumenti: 'Outils sur le clip', nome: 'Nom du syst\u00e8me', segnaposto: 'ex. Pick central', nessunaClip: 'Aucune vidéo importée : va dans Vidéo et importes-en une.',
          fase: 'Phase', aggiungi: '⏸ Mets en pause et ajoute une phase', togli: 'Retirer la phase', esporta: '🎬 Exporter la vidéo',
          sopra: 'Sur le clip', sotto: 'Sur le schéma', tieni: 'la garder ensuite aussi', vuoto: 'Aucune phase : mets le clip en pause où tu veux et appuie sur « Mets en pause et ajoute une phase ».',
          preparo: 'Je prépare la vidéo… {p}%', fatto: 'Vidéo prête.', servono: 'Il faut au moins une phase.',
          spiega: 'Regarde le clip. Là où il se passe quelque chose, mets en pause et dessine : au-dessus sur les joueurs, en dessous sur le schéma. Chaque pause devient une phase. À la fin tu exportes une seule vidéo.' }
  };
  function L() {
    var l = 'en';
    try { if (typeof currentLang !== 'undefined' && currentLang) l = currentLang; } catch (e) {}
    return PAROLE[l] || PAROLE.en;
  }
  function p(chiave, dati) {
    var s = L()[chiave] || PAROLE.en[chiave] || chiave;
    if (dati) Object.keys(dati).forEach(function (k) { s = s.replace('{' + k + '}', dati[k]); });
    return s;
  }

  /* --------------------------------------------------------------- STATO
   * fasi: [{ t: secondi, sopra: [elementi], sotto: [elementi], tieni: bool }]
   * Il disegno di una fase e' una COPIA degli elementi in quel momento:
   * cosi' si puo' tornare indietro a sistemarla senza toccare le altre. */
  var vp = {
    clipId: null, fasi: [], faseAperta: -1, pronto: false,
    statoSotto: null, statoSopra: null, esportando: false, ritaglio: null, tentativi: 0, urlFile: null, nomeFile: '',
    autoTimer: null, firmaSalvata: ''
  };
  window.__vpStato = vp;   // per potersi guardare da fuori quando si collauda

  function clipCorrente() {
    try {
      if (!vp.clipId) return null;
      return (vt.clips || []).find(function (c) { return c.id === vp.clipId; }) || null;
    } catch (e) { return null; }
  }

  /* ------------------------------------------------------- LA SCHERMATA */
  function costruisci() {
    if (document.getElementById('vpCard')) return;
    var sez = document.getElementById('videoplaybookSection') || document.getElementById('playbookSection');
    if (!sez) return;
    var card = document.createElement('div');
    card.className = 'card';
    card.id = 'vpCard';

    card.innerHTML =
      /* Niente titolo ripetuto: la sotto-scheda accesa dice gia' dove sei, e
         quei 45 punti d'altezza servono alla clip (Vince, 05/10: «devi
         ottimizzare lo spazio e schermo pieno»). */
      '<div class="row" id="vpComandi" style="gap:8px;align-items:center;flex-wrap:wrap;margin:0 0 8px;">' +
        '<input type="text" id="vpNomeGioco" class="btn small" style="text-align:left;">' +
        '<select id="vpSceltaClip" class="btn small"></select>' +
        '<button class="btn small" id="vpApriFile"></button>' +
        '<input type="file" id="vpFile" accept="video/*" style="display:none;">' +
        '<button class="btn small primary" id="vpAggiungiFase"></button>' +
        '<button class="btn small" id="vpFasePulita"></button>' +
        '<button class="btn small" id="vpEsporta"></button>' +
        '<button class="btn small" id="vpSalva"></button>' +
        '<button class="btn small" id="vpIntero"></button>' +
        '<label style="font-size:13px;display:inline-flex;align-items:center;gap:6px;margin-left:4px;">' +
          '<input type="checkbox" id="vpStrumentiSopra"> <span id="vpStrumentiEtichetta"></span></label>' +
      '</div>' +
      '<div class="diagram-hint" id="vpSpiega" style="margin:0 0 6px;font-size:11px;display:none;"></div>' +
      /* UNA COLONNA SOLA, INCOLONNATE (Vince, 05/10: «sopra e sotto, e
         essere allineata al diagramma sotto»). La clip prende la stessa
         larghezza del campo che le sta sotto, come nel video che esce. */
      /* Vince, 05/10: «gli strumenti devono essere di fianco al diagramma,
         non di fianco alla clip». Quindi la clip sta da sola in cima, larga
         quanto il campo, e gli strumenti stanno nella riga di sotto,
         accanto al campo. */
      '<div id="vpGriglia">' +
        '<div class="vp-shell" id="vpShellSopra">' +
          '<div id="vpSopraWrap"><video id="vpVideo" playsinline controls></video>' +
            '<canvas id="vpCanvasSopra"></canvas></div>' +
          /* I comandi del filmato stanno in fondo al <video> e il ritaglio
             delle bande nere li lascia fuori dalla finestra: sullo schermo
             non si vedono. Questa e' la barra del tempo nostra. */
          '<div class="vp-tempo">' +
            '<button class="btn small vp-play" id="vpPlay">\u25b6</button>' +
            '<input type="range" id="vpBarra" min="0" max="1000" value="0" step="1">' +
            '<span class="vp-ora" id="vpOra">0:00 / 0:00</span>' +
          '</div>' +
        '</div>' +
        '<div id="vpRigaSotto">' +
          '<div class="vp-shell" id="vpShellSotto"><canvas id="vpCanvasSotto"></canvas></div>' +
          '<div id="vpAttrezzi">' +
            '<div class="vp-attrezzi-tit" id="vpTitSopra"></div>' +
            '<div class="diagram-toolbar vp-barra" id="vpToolbarSopra"></div>' +
            '<div class="vp-attrezzi-tit" id="vpTitSotto"></div>' +
            '<div class="diagram-toolbar vp-barra" id="vpToolbarSotto"></div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div id="vpFasi" style="margin-top:12px;"></div>' +
      '<div id="vpArchivio" style="margin-top:10px;"></div>';
    sez.appendChild(card);

    vp.statoSotto = createDiagramState('__vpStato.statoSotto', 'vpCanvasSotto', 'vpToolbarSotto');
    /* la lavagna di sopra: stesso motore, ma senza campo sotto e con le
       proporzioni del filmato — si disegna direttamente sui giocatori */
    vp.statoSopra = createDiagramState('__vpStato.statoSopra', 'vpCanvasSopra', 'vpToolbarSopra');
    /* 20/12/2026: il difensore con le spalle e la testa (e i tastini per
       girarlo) sono di qui, non del playbook di carta. */
    vp.statoSotto.comeVideo = true;
    vp.statoSopra.comeVideo = true;
    vp.statoSopra.senzaCampo = true;
    /* sopra al filmato il nero sparisce: colori accesi, come nella Lavagna
       sul fotogramma (Vince, 05/10) */
    vp.statoSopra.coloreSopra = '#ffe600';
    vp.statoSopra.senzaAttrezzi = ['cone'];   // sul video il cono non serve
    vp.statoSopra.misura = { w: 960, h: 540 };
    /* si fanno conoscere alla tastiera: Invio chiude il tratto, Esc lo
       annulla, Canc toglie il selezionato, cmd+Z torna indietro — le stesse
       scorciatoie del Playbook normale */
    window.DIAGRAM_STATI_EXTRA = (window.DIAGRAM_STATI_EXTRA || []).concat([vp.statoSopra, vp.statoSotto]);
    document.getElementById('vpSceltaClip').addEventListener('change', function () { apriClip(this.value); });
    /* Vince, 05/10: «non c'e' la possibilita' di inserire clip». Qui si apre
       un filmato direttamente, senza passare dalla sezione Video. */
    document.getElementById('vpApriFile').addEventListener('click', function () { document.getElementById('vpFile').click(); });
    document.getElementById('vpFile').addEventListener('change', function () {
      var f = this.files && this.files[0];
      if (!f) return;
      var v = document.getElementById('vpVideo');
      if (vp.urlFile) { try { URL.revokeObjectURL(vp.urlFile); } catch (e) {} }
      vp.urlFile = URL.createObjectURL(f);
      vp.clipId = null; vp.fasi = []; vp.faseAperta = -1; vp.ritaglio = null; vp.tentativi = 0;
      vp.nomeFile = f.name.replace(/\.[^.]+$/, '');
      svuotaDisegni();
      v.src = vp.urlFile; v.load();
      var sel = document.getElementById('vpSceltaClip'); if (sel) sel.value = '';
      disegnaFasi();
      this.value = '';
    });
    document.getElementById('vpAggiungiFase').addEventListener('click', function () { aggiungiFase(false); });
    document.getElementById('vpFasePulita').addEventListener('click', function () { aggiungiFase(true); });
    document.getElementById('vpEsporta').addEventListener('click', esporta);
    document.getElementById('vpIntero').addEventListener('click', schermoIntero);
    document.getElementById('vpSalva').addEventListener('click', salvaNellArchivio);
    /* Vince, 05/10: «ci deve essere opzione strumenti si/no sulla clip vera».
       Con la spunta tolta la lavagna lascia passare i clic e il video si
       comanda come sempre; con la spunta si disegna sopra. */
    document.getElementById('vpStrumentiSopra').addEventListener('change', function () { strumentiSopra(this.checked); sistemaLoSpazio(); });
    /* la barra del tempo: play/pausa, posizione, e si trascina per cercare */
    var play = document.getElementById('vpPlay'), barra = document.getElementById('vpBarra');
    play.addEventListener('click', function () {
      var vv = document.getElementById('vpVideo');
      if (!vv || !vv.src) return;
      if (vv.paused) vv.play(); else vv.pause();
    });
    barra.addEventListener('input', function () {
      var vv = document.getElementById('vpVideo');
      if (!vv || !vv.duration) return;
      vp.manoSullaBarra = true;
      vv.currentTime = (this.value / 1000) * vv.duration;
    });
    barra.addEventListener('change', function () { vp.manoSullaBarra = false; });
    var v = document.getElementById('vpVideo');
    /* APPENA SI SA QUANTO E' GRANDE, SI METTE A POSTO.
       Prima la misura arrivava solo insieme al ritaglio, e il ritaglio
       arrivava solo quando mandavi avanti il filmato: a clip ferma restava
       un francobollo dentro a un riquadro nero (visto il 05/10). */
    v.addEventListener('loadedmetadata', function () {
      vp.tentativi = 0;
      sistemaLoSpazio();
      cercaUnFotogramma(v);
    });
    v.addEventListener('loadeddata', function () { cercaIlRitaglio(v); });
    window.addEventListener('resize', sistemaLoSpazio);
    /* SI RIMISURA DA SOLO. Il momento in cui la scheda cambia misura non si
       sa mai con certezza — si entra o si esce dallo schermo pieno, si
       allarga la finestra, compare la striscia delle fasi — e due o tre
       passate a tempo non bastano sempre: una volta su tre restava piccolo.
       L'osservatore guarda la scheda e rimisura quando cambia davvero. */
    if (window.ResizeObserver) {
      /* GUARDA SOLO LA LARGHEZZA. L'altezza la cambiamo noi ogni volta che
         rimisuriamo, quindi un osservatore che guarda anche quella si
         rincorre da solo: due misure che si inseguono finiscono sempre in
         basso, ed e' il «di nuovo schermo piccolo» (Vince, 05/10). La
         larghezza invece cambia solo quando cambia davvero la finestra. */
      var largaPrima = 0;
      var oss = new ResizeObserver(function (voci) {
        var l = Math.round((voci && voci[0] && voci[0].contentRect ? voci[0].contentRect.width : card.clientWidth) || 0);
        if (!l || l === largaPrima) return;
        largaPrima = l;
        requestAnimationFrame(sistemaLoSpazio);
      });
      oss.observe(card);
    }
    ['fullscreenchange', 'webkitfullscreenchange'].forEach(function (e) {
      document.addEventListener(e, function () {
        var pieno = document.fullscreenElement || document.webkitFullscreenElement;
        /* LA CLIP DA SOLA (il tasto ⛶ dei comandi del filmato): si ingrandisce
           e BASTA. Qui prima partiva anche il ricalcolo dello spazio, che
           rimetteva addosso al filmato le misure della finestrella: le due
           cose si annullavano a vicenda e la clip restava piccola in mezzo
           al nero — «di nuovo schermo piccolo» (Vince, 05/10). */
        if (pieno === document.getElementById('vpVideo')) { schermoPienoClip(true); return; }
        schermoPienoClip(false);
        /* il nostro tasto: a tutto schermo va la scheda intera */
        vp.intero = (pieno === document.getElementById('vpCard'));
        if (vp.pronto) scrivi();
        sistemaLoSpazio();
        requestAnimationFrame(function () { sistemaLoSpazio(); setTimeout(sistemaLoSpazio, 80); });
      });
    });
    v.addEventListener('timeupdate', function () {
      if (vp.tentativi < 9 && v.currentTime > 0.2) cercaIlRitaglio(v);
      mostraMomento();
    });
    ['play', 'pause', 'durationchange', 'loadedmetadata'].forEach(function (e) {
      v.addEventListener(e, segnaIlTempo);
    });
    v.addEventListener('seeked', function () {
      guardaUnFotogramma(v);
      mostraMomento();
    });
    try { initDiagramCanvas(vp.statoSotto); } catch (e) { console.error('Video Playbook (sotto):', e); }
    try { initDiagramCanvas(vp.statoSopra); } catch (e) { console.error('Video Playbook (sopra):', e); }
    strumentiSopra(false);   // si parte col video comandabile
    vp.pronto = true;
    scrivi();
  }

  function scrivi() {
    var t = L();
    document.getElementById('vpSpiega').textContent = t.spiega;
    document.getElementById('vpTitSopra').textContent = t.sopra;
    document.getElementById('vpTitSotto').textContent = t.sotto;

    document.getElementById('vpAggiungiFase').textContent = t.aggiungi;
    document.getElementById('vpEsporta').textContent = t.esporta;
    document.getElementById('vpApriFile').textContent = t.apri || '📁';
    document.getElementById('vpStrumentiEtichetta').textContent = t.strumenti || 'Tools on the clip';
    document.getElementById('vpNomeGioco').title = t.nome || 'Name';
    document.getElementById('vpSceltaClip').title = t.scegli;
    document.getElementById('vpNomeGioco').placeholder = t.segnaposto || '';
    document.getElementById('vpIntero').textContent = vp.intero ? t.esciIntero : t.intero;
    var fp = document.getElementById('vpFasePulita');
    fp.textContent = t.pulita; fp.title = t.pulitaAiuto;
    document.getElementById('vpSalva').textContent = t.salva;
  }

  /* l'elenco delle clip: quelle gia' importate nella sezione Video */
  function riempiElenco() {
    var sel = document.getElementById('vpSceltaClip');
    if (!sel) return;
    var clips = [];
    try { clips = vt.clips || []; } catch (e) {}
    var vecchio = sel.value;
    sel.innerHTML = '';
    if (!clips.length) {
      var o = document.createElement('option');
      o.value = ''; o.textContent = L().nessunaClip;
      sel.appendChild(o);
      return;
    }
    clips.forEach(function (c) {
      var o = document.createElement('option');
      o.value = c.id; o.textContent = c.name || 'clip';
      sel.appendChild(o);
    });
    if (vecchio && clips.some(function (c) { return c.id === vecchio; })) sel.value = vecchio;
  }

  function apriClip(id) {
    vp.clipId = id || null;
    vp.fasi = []; vp.faseAperta = -1;
    var v = document.getElementById('vpVideo');
    var c = clipCorrente();
    if (!c) { v.removeAttribute('src'); v.load(); disegnaFasi(); return; }
    /* la stessa sorgente che usa la schermata Video */
    var sorgente = c.url || c.src || (c.file ? URL.createObjectURL(c.file) : '');
    if (sorgente) { v.src = sorgente; v.load(); }
    svuotaDisegni();
    disegnaFasi();
  }

  function svuotaDisegni() {
    if (vp.statoSotto) { vp.statoSotto.elements = []; vp.statoSotto.selectedIndex = -1; vp.statoSotto.pendingPath = null; redrawDiagram(vp.statoSotto); }
    ridisegnaSopra([]);
  }

  /* -------------------------------------------------------------- FASI */
  /* LA FASE APERTA SI TIENE AGGIORNATA DA SOLA.
   * Il modo di lavorare e' questo: fermi la clip, POI disegni, poi riprendi.
   * La fase pero' si fotografava nell'istante della pausa — cioe' PRIMA che
   * tu disegnassi — e quel disegno finiva dentro alla fase successiva: nel
   * video ogni cosa compariva una fermata dopo. «Le fasi non sono
   * congruenti» (Vince, 05/10). Qui la fase aperta riprende quello che c'e'
   * sul campo adesso, prima di chiuderla e passare oltre. */
  function aggiornaFaseAperta() {
    var f = vp.fasi[vp.faseAperta];
    if (!f) return;
    f.sotto = JSON.parse(JSON.stringify((vp.statoSotto && vp.statoSotto.elements) || []));
    f.sopra = JSON.parse(JSON.stringify(elementiSopra()));
    vp.fasi.forEach(function (x) { x.__arriva = undefined; x.__parte = undefined; });
  }

  function aggiungiFase(pulisci) {
    var v = document.getElementById('vpVideo');
    if (!v || !v.src) return;
    aggiornaFaseAperta();
    v.pause();
    var t = v.currentTime || 0;
    /* quello che c'e' adesso sotto e' il gioco fino a questo momento:
       la fase si tiene la COPIA, cosi' tornando indietro si ritrova */
    var fase = {
      t: t,
      sotto: JSON.parse(JSON.stringify((vp.statoSotto && vp.statoSotto.elements) || [])),
      sopra: JSON.parse(JSON.stringify(elementiSopra())),
      tieni: false
    };
    vp.fasi.push(fase);
    vp.fasi.sort(function (a, b) { return a.t - b.t; });
    vp.faseAperta = vp.fasi.indexOf(fase);
    /* le frecce sulla clip valgono per quell'istante: si ripulisce la
       lavagna di sopra, lo schema sotto no (quello cresce) */
    ridisegnaSopra([]);
    if (pulisci === true) chiudiIMovimenti();
    disegnaFasi();
    try { scheduleAutosave(); } catch (e) {}
  }

  /* ------------------------------------------------- LA FASE PULITA
   * Vince, 05/10: «passare a una seconda fase dove il diagramma ricorda
   * quello che e' successo ma cancella i segni».
   *
   * NON SI RIFA' IL CONTO QUI. Il Playbook ha gia' la sua regola — e'
   * playbookNextFrameElements, quella che costruisce il diagramma successivo
   * partendo dal precedente: i giocatori finiscono dove arriva la loro
   * freccia, la palla va a chi riceve il passaggio, il CONSEGNATO passa la
   * palla all'altra delle due (il simbolo sta in mezzo, non ha ne' partenza
   * ne' arrivo: e' per questo che la prima versione scritta qui non lo
   * riconosceva — «non riconosce il consegnato»), il tiro non sposta la
   * tiratrice, e tutte le frecce spariscono.
   * Usare quella vuol dire che la fase pulita si comporta esattamente come
   * la casella dopo nel Playbook: una regola sola, in un posto solo.
   *
   * La fase appena chiusa si e' gia' tenuta la sua copia, quindi nel video
   * esportato si vedono ancora tutte le frecce al momento giusto. */
  function chiudiIMovimenti() {
    var st = vp.statoSotto;
    if (!st || !st.elements) return;
    if (typeof playbookNextFrameElements !== 'function') return;
    st.elements = playbookNextFrameElements(st.elements);
    st.selectedIndex = -1; st.pendingPath = null;
    redrawDiagram(st);
  }

  function vaiAFase(i) {
    var f = vp.fasi[i];
    if (!f) return;
    if (i !== vp.faseAperta) aggiornaFaseAperta();
    var v = document.getElementById('vpVideo');
    if (v) { v.pause(); v.currentTime = f.t; }
    vp.faseAperta = i;
    /* si rimette l'editor com'era in quella fase, per correggerla */
    if (vp.statoSotto) {
      vp.statoSotto.elements = JSON.parse(JSON.stringify(f.sotto || []));
      vp.statoSotto.selectedIndex = -1; vp.statoSotto.pendingPath = null;
      redrawDiagram(vp.statoSotto);
    }
    ridisegnaSopra(f.sopra || []);
    disegnaFasi();
  }

  function disegnaFasi() {
    var box = document.getElementById('vpFasi');
    if (!box) return;
    var t = L();
    /* le istruzioni servono finche' non hai capito: alla prima fase
       sparisce e quell'altezza va alla clip */
    var sp = document.getElementById('vpSpiega');
    if (sp) sp.style.display = vp.fasi.length ? 'none' : '';
    if (!vp.fasi.length) { box.innerHTML = '<div class="diagram-hint" style="margin:0;">' + esc(t.vuoto) + '</div>'; return; }
    var h = '<div class="row" style="gap:8px;flex-wrap:wrap;margin:0;">';
    vp.fasi.forEach(function (f, i) {
      h += '<button type="button" class="btn small' + (i === vp.faseAperta ? ' primary' : '') + '" data-vpfase="' + i + '">' +
           esc(t.fase) + ' ' + (i + 1) + ' · ' + tempo(f.t) + '</button>';
    });
    h += '</div>';
    if (vp.faseAperta >= 0 && vp.fasi[vp.faseAperta]) {
      h += '<div class="row" style="gap:10px;align-items:center;margin:8px 0 0;">' +
           '<label style="font-size:13px;"><input type="checkbox" id="vpTieni"' + (vp.fasi[vp.faseAperta].tieni ? ' checked' : '') + '> ' + esc(t.tieni) + '</label>' +
           '<button type="button" class="btn small danger" id="vpTogli">' + esc(t.togli) + '</button>' +
           '</div>';
    }
    box.innerHTML = h;
    box.querySelectorAll('[data-vpfase]').forEach(function (b) {
      b.addEventListener('click', function () { vaiAFase(+b.dataset.vpfase); });
    });
    var tieni = document.getElementById('vpTieni');
    if (tieni) tieni.addEventListener('change', function () { vp.fasi[vp.faseAperta].tieni = this.checked; });
    var togli = document.getElementById('vpTogli');
    if (togli) togli.addEventListener('click', function () { togliFase(vp.faseAperta); });
  }

  /* quello che si vede a un certo secondo: sotto tutto quello fino a li',
     sopra solo l'ultima fase (o le precedenti marcate «tieni») */
  /* QUANTO PRIMA COMPARE IL DISEGNO.
   * Tu fermi la clip DOPO aver visto l'azione: fra il momento in cui succede
   * e il momento in cui premi passa il tuo tempo di reazione, mezzo secondo
   * abbondante. Facendo comparire il disegno esattamente dove hai premuto,
   * sotto arriva sempre un po' tardi — «un po' ritardato sotto» (Vince,
   * 05/10). Qui ogni fase si anticipa di mezzo secondo, cosi' il disegno
   * arriva mentre l'azione si vede, non quando e' gia' finita. */
  var ANTICIPO = 0.5;

  /* ------------------------------------------------- IL MOVIMENTO
   * Vince, 06/10: «il motore che funziona e' quello del playbook animato,
   * non quello che stai usando ora» — ma «basta lo schermo piatto».
   * Quindi: i giocatori li muove IL MOTORE (convertiRiga + interpola + ritmo,
   * le stesse funzioni del Playbook animato: percorsi curvi lungo le frecce
   * che hai disegnato, azioni in fila una dopo l'altra, palla che anticipa),
   * e il disegno resta quello piatto di sempre.
   * Il motore lavora in unita' sue: si entra convertendo le fasi in una riga
   * di Playbook, e si esce riportando le posizioni in coordinate da 0 a 1.
   * Se il motore non c'e', si torna al movimento semplice di prima. */
  var DURATA_MOVIMENTO = 1.5;

  function curvaMorbida(k) {
    k = Math.max(0, Math.min(1, k));
    return k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
  }

  /* da unita' del motore a 0..1 sul nostro campo: l'inverso esatto di
     convertitore() dentro al motore */
  function daUnita(modo, U) {
    if (modo === 'intero') return function (p) { return { x: p.x / (28 * U), y: p.y / (15 * U) }; };
    var w = 504, h = 420, scala = w / 15, fondo = h - 5;
    return function (p) { return { x: p.x / (15 * U), y: (fondo - (14 - p.y / U) * scala) / h }; };
  }

  /* LE FASI VISTE COME UNA RIGA DI PLAYBOOK.
   * Il motore si aspetta la convenzione del Playbook: ogni casella ha i
   * giocatori DOVE SONO IN QUEL MOMENTO e le frecce che partono da li'.
   * Il Video Playbook invece somma: premendo «Ferma e aggiungi fase» i
   * giocatori restano fermi e le frecce si accumulano. Dandogliele cosi' il
   * motore non vedeva nessuno muoversi.
   * Qui si traduce: per ogni fermata si prendono le frecce NUOVE (quelle che
   * non c'erano nella fermata prima) e si mettono sopra alle posizioni dove
   * i giocatori sono arrivati con le frecce di prima. */
  var FRECCE = ['move', 'pass', 'dribble', 'screen', 'shot', 'handoff'];
  function eFreccia(e) { return FRECCE.indexOf(e.type) >= 0; }
  function stessaCosa(a, b) {
    if (a.type !== b.type) return false;
    var q = function (n) { return Math.round((n || 0) * 1000); };
    if (eFreccia(a)) return q(a.x) === q(b.x) && q(a.y) === q(b.y) && q(a.x2) === q(b.x2) && q(a.y2) === q(b.y2);
    return (a.label || '') === (b.label || '');
  }
  /* le frecce che NASCONO in questa fermata: quelle di prima sono gia' state
     percorse e non si ridisegnano */
  function frecceNuove(k) {
    var ora = (vp.fasi[k] && vp.fasi[k].sotto) || [];
    var prima = k ? ((vp.fasi[k - 1] && vp.fasi[k - 1].sotto) || []) : [];
    return ora.filter(function (e) {
      return eFreccia(e) && !prima.some(function (v) { return stessaCosa(e, v); });
    });
  }

  /* Vince, 06/10: «le linee compaiono, poi mentre un giocatore si muove o
     palleggia o passa si eliminano, se no il diagramma esce confuso».
     La freccia si vede piena all'inizio, sbiadisce mentre viene percorsa e
     a tre quarti del movimento non c'e' piu'. */
  function trasparenzaFreccia(p, tipo) {
    /* il consegnato non e' un percorso: e' il punto dove avviene lo scambio.
       Resta pieno finche' lo scambio non e' fatto, poi sparisce in fretta. */
    /* 06/10: dissolvenza AUMENTATA — «aumenta la dissolvenza dei segni sul
       diagramma». La freccia comincia a sbiadire subito e a meta' percorso
       non c'e' gia' piu': prima restava visibile fino a tre quarti. */
    if (tipo === 'handoff') return p <= 0.45 ? 1 : Math.max(0, 1 - (p - 0.45) / 0.2);
    if (p <= 0.05) return 1;
    if (p >= 0.52) return 0;
    return 1 - (p - 0.05) / 0.47;
  }

  function rigaDalleFasi() {
    var modo = (vp.statoSotto && vp.statoSotto.mode === 'full') ? 'full' : 'half';
    var slots = [], posizioni = null;
    for (var k = 0; k < vp.fasi.length; k++) {
      var ora = vp.fasi[k].sotto || [];
      var prima = k ? (vp.fasi[k - 1].sotto || []) : [];
      var nuove = ora.filter(function (e) {
        return !prima.some(function (v) { return stessaCosa(e, v); });
      });
      var elementi = (k === 0 ? ora.filter(function (e) { return !eFreccia(e); })
                              : (posizioni || []).slice());
      nuove.forEach(function (e) {
        if (eFreccia(e)) { elementi.push(e); return; }
        if (!elementi.some(function (v) { return stessaCosa(e, v); })) elementi.push(e);
      });
      slots.push({ elements: elementi, campoMode: modo, auto: false });
      try { posizioni = (typeof playbookNextFrameElements === 'function')
              ? playbookNextFrameElements(elementi) : elementi.filter(function (e) { return !eFreccia(e); }); }
      catch (e) { posizioni = elementi.filter(function (x) { return !eFreccia(x); }); }
    }
    return { id: 'vp', nome: '', gruppo: 'attacco', slots: slots };
  }

  function preparaIlMotore() {
    var M = window.MotoreGioco;
    if (!M || !M.convertiRiga || !M.interpola) return null;
    if (vp.motore && vp.motoreFirma === firmaDelleFasi()) return vp.motore;
    try {
      var gioco = M.convertiRiga(rigaDalleFasi());
      if (!gioco || !gioco.fasi || gioco.fasi.length < 2) return null;
      vp.motore = { gioco: gioco, indietro: daUnita(gioco.modo, M.UNITA_PER_METRO || 3.75) };
      vp.motoreFirma = firmaDelleFasi();
      return vp.motore;
    } catch (e) { console.error('Video Playbook, motore:', e); return null; }
  }

  function firmaDelleFasi() {
    try { return JSON.stringify(vp.fasi.map(function (f) { return [f.t, (f.sotto || []).length]; })); }
    catch (e) { return String(vp.fasi.length); }
  }

  /* le posizioni del motore, al passo p fra la fase i e la i+1, riportate
     sugli elementi che disegniamo noi */
  /* VELOCITA' COSTANTE.
   * Il motore passa ogni movimento dentro a easeInOut, che e' una CUBICA:
   * parte piano, accelera forte a meta' e frena. Nel Playbook animato sta
   * bene, sopra a una clip vera no — «non devono esserci accelerazioni
   * evidenti, solo fluidita' nei movimenti e i tempi» (Vince, 06/10).
   * Invece di toccare il motore (che serve anche al Playbook) gli si da' un
   * passo gia' storto al contrario: l'inverso esatto della sua curva. Lui
   * applica la cubica, le due si annullano e quello che si vede e' un
   * movimento a velocita' costante. */
  function passoDritto(y) {
    y = Math.max(0, Math.min(1, y));
    return y < 0.5 ? Math.cbrt(y / 4) : 1 - Math.cbrt(2 * (1 - y)) / 2;
  }

  /* COME DEVE ANDARE DAVVERO: parte, va a velocita' costante, arriva.
   * Annullare del tutto la cubica del motore non va bene — la sua inversa e'
   * verticale agli estremi e il movimento SCATTA al primo e all'ultimo
   * fotogramma (misurato: 0,119 contro una media di 0,009). Qui invece la
   * velocita' sale in un sesto del tempo, resta piatta, e scende nell'ultimo
   * sesto: nessuna accelerazione che si veda, e nessuno scatto. */
  var RAMPA = 0.16;
  function andatura(p) {
    p = Math.max(0, Math.min(1, p));
    var r = RAMPA, k = 1 / (1 - r);      // velocita' del tratto costante
    if (p < r) return k * p * p / (2 * r);
    if (p > 1 - r) { var q = 1 - p; return 1 - k * q * q / (2 * r); }
    return k * (p - r / 2);
  }

  function posizioniDalMotore(i, p) {
    var m = preparaIlMotore();
    if (!m) return null;
    var fasi = m.gioco.fasi;
    var a = fasi[Math.min(i, fasi.length - 1)], b = fasi[Math.min(i + 1, fasi.length - 1)];
    if (!a || !b || a === b) return null;
    var M = window.MotoreGioco;
    var mossi;
    /* SENZA IL «RITMO» DEL MOTORE, e non e' una dimenticanza.
       Il ritmo da' a ogni azione una finestra dentro al tempo e ci mette
       sopra la sua curva: nel Playbook animato serve, qui no — misurato, con
       il ritmo la velocita' parte a 2,80 e scende a 0,30 (uno strappo che si
       vede), senza resta piatta a 0,87 dall'inizio alla fine.
       Vince, 06/10: «non devono esserci accelerazioni evidenti, solo
       fluidita' nei movimenti e i tempi».
       L'ordine delle azioni — prima il blocco e poi il taglio — qui lo
       decide lui disegnando: una fermata per ogni cosa che succede. */
    try { mossi = M.interpola(a, b, passoDritto(andatura(p)), null); }
    catch (e) { return null; }
    if (!mossi || !mossi.elementi) return null;
    var dove = {}, palla = null;
    mossi.elementi.forEach(function (e) {
      if (e.tipo === 'palla') { palla = m.indietro(e); return; }
      if (e.tipo !== 'giocatore') return;
      var q = m.indietro(e);
      dove[(e.squadra === 'avversari' ? 'def' : 'off') + '|' + String(e.n == null ? '' : e.n).replace(/^X/, '')] = q;
    });
    return { dove: dove, palla: palla };
  }

  function statoAlTempo(t) {
    var sotto = [], sopra = [];
    for (var i = 0; i < vp.fasi.length; i++) {
      var f = vp.fasi[i];
      if (f.t - ANTICIPO > t + 0.001) break;
      sotto = f.sotto || [];                       // l'ultima fase passata ha gia' tutto
      /* DA DOVE A DOVE.
         Arrivo: la punta delle frecce di questa fase — la sa gia' il
         Playbook con la sua regola, playbookNextFrameElements.
         Partenza: dove e' finita la fase PRECEDENTE. Senza questo, con
         «Ferma e aggiungi fase» (che somma le frecce invece di pulirle) chi
         si era gia' mosso tornava indietro e rifaceva tutto da capo ad ogni
         fermata. */
      /* IL MOVIMENTO LO FA IL MOTORE DEL PLAYBOOK ANIMATO.
         Il passo p va da 0 a 1 lungo TUTTO il tratto fra questa fermata e la
         prossima: cosi' il movimento e' continuo e non parte-e-si-ferma —
         «va a scatti e all'inizio e' fermo» (Vince, 06/10). */
      var dopo = vp.fasi[i + 1];
      var da = f.t - ANTICIPO;
      var tratto = dopo ? Math.max(0.3, (dopo.t - ANTICIPO) - da) : DURATA_MOVIMENTO;
      var p = Math.max(0, Math.min(1, (t - da) / tratto));
      var dalMotore = posizioniDalMotore(i, p);
      if (dalMotore) {
        sotto = (sotto || []).map(function (e) {
          if (e.type !== 'off' && e.type !== 'def') return e;
          var q = dalMotore.dove[e.type + '|' + (e.label || '')];
          if (!q || !isFinite(q.x)) return e;
          var c = {}, j;
          for (j in e) c[j] = e[j];
          c.x = q.x; c.y = q.y;
          return c;
        });
        /* LA PALLA LA DICE IL MOTORE. Il consegnato e il passaggio la fanno
           cambiare di mano, ma nel Video Playbook le fasi sommano e nella
           fotografia la palla resta a chi ce l'aveva all'inizio: senza
           questo, dopo una consegna il cerchietto restava addosso a chi
           l'aveva data (Vince, 06/10). Si cerchia chi e' piu' vicino alla
           palla del motore. */
        if (dalMotore.palla && isFinite(dalMotore.palla.x)) {
          var pb = dalMotore.palla, vicino = null, dmin = 0.09;
          sotto.forEach(function (e) {
            if (e.type !== 'off') return;
            var d = Math.sqrt((e.x - pb.x) * (e.x - pb.x) + (e.y - pb.y) * (e.y - pb.y));
            if (d < dmin) { dmin = d; vicino = e; }
          });
          if (vicino) sotto = sotto.map(function (e) {
            if (e.type !== 'off') return e;
            if (!e.hasBall === !(e === vicino)) return e;
            var c = {}, j;
            for (j in e) c[j] = e[j];
            c.hasBall = (e === vicino);
            return c;
          });
        }
      } else {
        /* il motore non c'e' o non ha capito il disegno: movimento semplice */
        if (f.__arriva === undefined) {
          try { f.__arriva = (typeof playbookNextFrameElements === 'function')
                  ? playbookNextFrameElements(f.sotto || []) : null; }
          catch (e) { f.__arriva = null; }
          var prima = vp.fasi[i - 1];
          f.__parte = (prima && prima.__arriva) ? prima.__arriva : (f.sotto || []);
        }
        if (f.__arriva) sotto = muoviVerso(sotto, f.__parte, f.__arriva, p);
      }
      /* solo le frecce di questa fermata, e sbiadiscono mentre si percorrono */
      var tenute = sotto.filter(function (e) { return !eFreccia(e); });
      frecceNuove(i).forEach(function (e) {
        var a = trasparenzaFreccia(p, e.type);
        if (a <= 0.01) return;
        var c = {}, j;
        for (j in e) c[j] = e[j];
        c.__alfa = a;
        tenute.push(c);
      });
      sotto = tenute;
      var ultima = (i === vp.fasi.length - 1) || (vp.fasi[i + 1].t - ANTICIPO > t + 0.001);
      if (ultima || f.tieni) sopra = sopra.concat(f.sopra || []);
      if (ultima) break;
    }
    return { sotto: sotto, sopra: sopra };
  }

  function segnaIlTempo() {
    var v = document.getElementById('vpVideo'), b = document.getElementById('vpBarra'),
        o = document.getElementById('vpOra'), p = document.getElementById('vpPlay');
    if (!v || !b || !o) return;
    var d = isFinite(v.duration) ? v.duration : 0;
    if (!vp.manoSullaBarra && d) b.value = Math.round((v.currentTime / d) * 1000);
    o.textContent = tempo(v.currentTime || 0) + ' / ' + tempo(d);
    if (p) p.textContent = v.paused ? '\u25b6' : '\u23f8';
  }

  function mostraMomento() {
    segnaIlTempo();
    if (vp.esportando) return;
    var v = document.getElementById('vpVideo');
    if (!v || vp.faseAperta >= 0) return;    // se stai correggendo una fase, non ti sposto il disegno
    var s = statoAlTempo(v.currentTime || 0);
    ridisegnaSopra(s.sopra);
  }

  /* ------------------------------------------------- LA LAVAGNA DI SOPRA
   * Trasparente, sopra al video: disegna gli stessi elementi del motore dei
   * diagrammi, ma senza campo sotto. */
  function elementiSopra() { return (vp.statoSopra && vp.statoSopra.elements) || []; }
  function ridisegnaSopra(elenco) {
    if (!vp.statoSopra) return;
    vp.statoSopra.elements = elenco || [];
    vp.statoSopra.selectedIndex = -1;
    vp.statoSopra.pendingPath = null;
    try { redrawDiagram(vp.statoSopra); } catch (e) {}
  }


  /* ------------------------------------------------- TOGLIERE IL NERO
   * Vince, 05/10: «in automatico il programma prende solo la parte video».
   * Tante clip arrivano dal telefono o da un montaggio e hanno le bande
   * nere cotte dentro al file: il filmato e' 720x1280 ma l'immagine vera e'
   * una striscia in mezzo. Qui si guarda un fotogramma e si cerca dove
   * finisce il nero, sopra, sotto e ai lati. Quello che resta e' il ritaglio,
   * e vale sia a schermo sia nel video esportato.
   * Se la clip non ha bande, il ritaglio e' tutto il fotogramma e non cambia
   * niente. */
  function trovaRitaglio(v) {
    var vw = v.videoWidth || 0, vh = v.videoHeight || 0;
    var pieno = { x: 0, y: 0, w: vw, h: vh };
    if (!vw || !vh) return pieno;
    try {
      var p = 160, q = Math.max(1, Math.round(p * vh / vw));
      var c = document.createElement('canvas');
      c.width = p; c.height = q;
      var x = c.getContext('2d', { willReadFrequently: true });
      x.drawImage(v, 0, 0, p, q);
      var d = x.getImageData(0, 0, p, q).data;
      /* NERA SI DECIDE SULLA MEDIA, non contando i pixel scuri uno a uno.
         Con il conteggio bastavano quattro pixel di rumore o un filo di
         logo a salvare una riga, e la banda nera veniva lunga 626 punti
         invece dei 533 veri: la clip usciva piu' stretta e piu' alta del
         dovuto (05/10). Sulle bande vere la media sta sotto 2, sul campo
         sta sopra 100: in mezzo non c'e' niente. */
      var mediaRiga = function (r) {
        var s = 0, i = r * p * 4;
        for (var cc = 0; cc < p; cc++, i += 4) s += d[i] + d[i + 1] + d[i + 2];
        return s / (p * 3);
      };
      var mediaColonna = function (cc) {
        var s = 0;
        for (var r = 0; r < q; r++) { var i = ((r * p) + cc) * 4; s += d[i] + d[i + 1] + d[i + 2]; }
        return s / (q * 3);
      };
      var rigaNera = function (r) { return mediaRiga(r) < 11; };
      var colonnaNera = function (cc) { return mediaColonna(cc) < 11; };
      /* IL BLOCCO PIU' LUNGO, non il primo pezzo non nero che si incontra.
         Nella clip di Vince sotto al filmato c'e' una striscia di scritte
         staccata da una riga di nero: togliendo solo il nero ai bordi
         finiva dentro, e il riquadro veniva 626 punti invece di 541 — la
         clip usciva stretta e alta (05/10). */
      var bloccoPiuLungo = function (quante, eNera) {
        var su = 0, giu = quante - 1, meglio = -1, i = 0;
        while (i < quante) {
          if (eNera(i)) { i++; continue; }
          var j = i; while (j < quante && !eNera(j)) j++;
          if (j - i > meglio) { meglio = j - i; su = i; giu = j - 1; }
          i = j;
        }
        return [su, giu];
      };
      var righe = bloccoPiuLungo(q, rigaNera), colonne = bloccoPiuLungo(p, colonnaNera);
      var su = righe[0], giu = righe[1], sx = colonne[0], dx = colonne[1];
      /* se il ritaglio e' assurdo (clip tutta scura, notturna) si lascia stare */
      if (giu - su < q * 0.25 || dx - sx < p * 0.25) return pieno;
      var r = {
        x: Math.round(sx / p * vw), y: Math.round(su / q * vh),
        w: Math.round((dx - sx + 1) / p * vw), h: Math.round((giu - su + 1) / q * vh)
      };
      /* qualche pixel di scarto non vale la pena ritagliarlo */
      if (r.w > vw * 0.96 && r.h > vh * 0.96) return pieno;
      return r;
    } catch (e) { return pieno; }
  }

  /* Il primo fotogramma e' quasi sempre nero e non direbbe niente. Invece
     di aspettare che il filmato parta — e a clip ferma non parte mai — ci
     si sposta da soli un attimo piu' avanti, si guarda li', e si torna a
     zero come se niente fosse. */
  function cercaUnFotogramma(v) {
    try {
      if (!v || v.currentTime > 0.1) return;
      var d = isFinite(v.duration) ? v.duration : 0;
      if (d < 0.6) return;
      vp.tornaAZero = true;
      vp.provati = 0;
      v.currentTime = Math.min(1.2, d * 0.25);
    } catch (e) {}
  }

  /* NON SI GUARDA IL FOTOGRAMMA FINCHE' NON C'E' DAVVERO.
   * «seeked» dice che il salto e' finito, non che l'immagine e' gia' sullo
   * schermo: guardando troppo presto si vede ancora nero, il ritaglio non
   * trova niente e tiene tutto il fotogramma. Con un filmato in piedi
   * (720x1280, quello di Vince) quel "tutto" e' una colonna, e il programma
   * rimpicciolisce clip e campo per farceli stare: ecco il «di nuovo
   * piccola». requestVideoFrameCallback invece parla quando il fotogramma
   * e' stato consegnato per davvero. */
  function guardaUnFotogramma(v) {
    if (vp.tentativi >= 9) return;
    if ('requestVideoFrameCallback' in HTMLVideoElement.prototype) {
      try { v.requestVideoFrameCallback(function () { cercaIlRitaglio(v, v.currentTime > 0.2); }); return; } catch (e) {}
    }
    setTimeout(function () { cercaIlRitaglio(v, v.currentTime > 0.2); }, 80);
  }

  /* «arrivato» vuol dire che il salto e' finito davvero e quello che si
     vede e' un fotogramma vero. Senza questa distinzione si guardava il
     primo fotogramma nero credendo di essere gia' un secondo avanti, e la
     clip restava senza ritaglio dentro a un riquadro nero (05/10). */
  function cercaIlRitaglio(v, arrivato) {
    if (!v || !v.videoWidth) return;
    var r = trovaRitaglio(v);
    var pieno = (r.w >= v.videoWidth && r.h >= v.videoHeight);
    var inPiedi = (r.h > r.w * 1.05);
    if ((pieno || inPiedi) && vp.tentativi < 8 && (!arrivato || inPiedi)) {
      vp.tentativi++;
      /* se e' venuta su una colonna si guarda un altro momento: un campo da
         basket ripreso non e' mai piu' alto che largo */
      if (inPiedi) {
        var d = isFinite(v.duration) ? v.duration : 0;
        vp.provati = (vp.provati || 0) + 1;
        if (d > 1 && vp.provati <= 4) {
          vp.tornaAZero = true;
          try { v.currentTime = Math.min(d - 0.1, d * (0.15 * vp.provati + 0.15)); } catch (e) {}
        }
      }
      sistemaLoSpazio();
      return;
    }
    vp.ritaglio = r;
    /* se non ha trovato niente non si chiude la porta: si riproverA quando
       la clip va avanti */
    vp.tentativi = pieno ? 2 : 99;
    if (vp.statoSopra) {
      vp.statoSopra.misura = { w: 960, h: Math.max(2, Math.round(960 * r.h / r.w)) };
      try { resizeDiagramCanvas(vp.statoSopra); redrawDiagram(vp.statoSopra); } catch (e) {}
    }
    sistemaLoSpazio();
    if (vp.tornaAZero) { vp.tornaAZero = false; try { v.currentTime = 0; } catch (e) {} }
  }

  /* -------------------------------------------------------- LO SPAZIO
   * Vince, 05/10: «devi ottimizzare lo spazio e schermo pieno».
   * Qui si decide UNA larghezza per tutte e due le finestre: la piu' grande
   * che ci sta, senza far scorrere la pagina. Le due altezze insieme (la
   * clip, alta quanto il suo ritaglio, e il campo, alto quanto le sue
   * proporzioni) devono stare nell'altezza che resta sotto all'intestazione.
   *     L * rClip + L * rCampo <= altezza utile   ->   L <= utile / somma
   * Il campo non e' piu' inchiodato a 504 punti: la sua misura cresce con
   * la finestra, e i disegni sono in coordinate da 0 a 1 quindi non si
   * spostano di un millimetro. */
  function sistemaLoSpazio() {
    var gri = document.getElementById('vpGriglia');
    var sopra = document.getElementById('vpShellSopra');
    var sotto = document.getElementById('vpShellSotto');
    var sez = document.getElementById('videoplaybookSection');
    if (!gri || !sopra || !sotto || !sez || !vp.statoSotto) return;
    if (!sez.offsetParent) return;                 // scheda chiusa: non serve

    var base = diagramCanvasSize(vp.statoSotto.mode || 'half');
    var rCampo = base.h / base.w;
    var v = document.getElementById('vpVideo');
    var r = vp.ritaglio;
    var rClip = (r && r.w) ? (r.h / r.w)
              : (v && v.videoWidth ? v.videoHeight / v.videoWidth : 9 / 16);

    /* Quanta altezza c'e' davvero: dal punto dove comincia il blocco DENTRO
       LA FINESTRA fino in fondo. Niente clientHeight di <main>: quello si
       allunga col contenuto e non dice quanto se ne vede. Prima di misurare
       si porta la scheda in cima — ci pensa mostraScheda. */
    var fasi = document.getElementById('vpFasi');
    /* se il blocco e' finito sotto allo schermo la misura sarebbe falsa e
       verrebbe tutto minuscolo: lo si riporta in vista e si rimisura */
    var sub = document.getElementById('pbSottoSchede');
    if (sub && gri.getBoundingClientRect().top > window.innerHeight * 0.45) {
      try { sub.scrollIntoView({ block: 'start' }); } catch (e) {}
    }
    var cima = Math.min(Math.max(70, gri.getBoundingClientRect().top), window.innerHeight * 0.45);
    var utile = window.innerHeight - cima - Math.min(fasi ? fasi.offsetHeight : 0, 120) - 24;
    if (utile < 320) utile = 320;

    /* gli strumenti stanno accanto al CAMPO (Vince, 05/10). Sopra di loro
       non c'e' niente: quella larghezza la prende la clip, che cosi' e'
       molto piu' grande — «deve essere piu' grande perche' sennO il gioco
       non si vede». */
    var attr = document.getElementById('vpAttrezzi');
    var riga = document.getElementById('vpRigaSotto');
    var diFianco = attr && attr.offsetParent && riga &&
                   attr.getBoundingClientRect().top < riga.getBoundingClientRect().top + 30 &&
                   attr.getBoundingClientRect().left > riga.getBoundingClientRect().left + 40;
    var extra = diFianco ? (attr.offsetWidth + 16) : 0;
    var largaMax = (sez.clientWidth || gri.parentNode.clientWidth || 900) - 4;

    /* due riquadri, uno alto rClip*(L+extra) e uno alto rCampo*L:
         rClip*(L+extra) + rCampo*L <= utile - cornice   */
    var cornice = 42;              // bordi e imbottitura delle due vp-shell, piu' lo spazio
    var spazio = utile - cornice;
    var L = Math.floor((spazio - rClip * extra) / (rClip + rCampo));
    L = Math.min(L, largaMax - extra);
    var Lclip = L + extra;
    /* clip in piedi (ripresa col telefono): il conto di sopra darebbe un
       campo minuscolo o negativo. Allora si tiene fermo il campo e alla
       clip si da' l'altezza che avanza. */
    /* IL RIPIEGO SOLO PER UNA CLIP DAVVERO IN PIEDI (ripresa col telefono,
       piu' alta che larga). Prima scattava ogni volta che il conto scendeva
       sotto i 300 punti, e il conto ci scende spesso: il campo veniva
       inchiodato a 300 e alla clip restava solo l'altezza avanzata — 464
       punti invece di 631 sullo schermo di Vince. Era questo il «di nuovo
       piccola». */
    if (rClip > 1) {
      L = Math.max(260, Math.min(320, largaMax - extra));
      Lclip = Math.max(220, Math.min(largaMax, (spazio - L * rCampo) / rClip));
    } else {
      L = Math.max(240, L);
    }
    L = Math.round(L); Lclip = Math.round(Lclip);

    sotto.style.width = L + 'px';
    sopra.style.width = Lclip + 'px';
    var interna = L - 18;          // la tela dentro alla cornice della sua scheda
    vp.statoSotto.misura = { w: Math.round(interna), h: Math.round(interna * rCampo) };
    try { resizeDiagramCanvas(vp.statoSotto); redrawDiagram(vp.statoSotto); } catch (e) {}
    applicaRitaglioASchermo();
  }

  /* a schermo: si nasconde il nero spostando il filmato dentro a una finestra
     della forma giusta (non si puo' ritagliare un <video>, lo si sposta) */
  function applicaRitaglioASchermo() {
    var v = document.getElementById('vpVideo'), w = document.getElementById('vpSopraWrap');
    var sopra = document.getElementById('vpShellSopra');
    if (!v || !w || !sopra) return;
    var largo = sopra.clientWidth - 16;        // dentro all'imbottitura della scheda
    if (largo <= 0) largo = w.clientWidth || 0;
    if (!largo) return;
    /* nessuna clip ancora: il posto si vede comunque, 16:9, come chiesto
       («sopra gia' lo spazio per inserire la clip») */
    if (!v.videoWidth) {
      w.style.width = Math.round(largo) + 'px';
      w.style.height = Math.round(largo * 9 / 16) + 'px';
      return;
    }
    var r = vp.ritaglio || { x: 0, y: 0, w: v.videoWidth, h: v.videoHeight };
    var k = largo / r.w;
    w.style.width = Math.round(r.w * k) + 'px';
    w.style.height = Math.round(r.h * k) + 'px';
    v.style.position = 'absolute';
    v.style.width = Math.round(v.videoWidth * k) + 'px';
    v.style.height = Math.round(v.videoHeight * k) + 'px';
    v.style.maxWidth = 'none'; v.style.maxHeight = 'none';
    v.style.left = '-' + Math.round(r.x * k) + 'px';
    v.style.top = '-' + Math.round(r.y * k) + 'px';
    v.style.transform = '';
  }

  /* --------------------------------------------------- A TUTTO SCHERMO
   * Vince, 05/10: «cosi' pero' la clip e' veramente piccola». Premendo il
   * bottone dei comandi il filmato andava a tutto schermo ma restava della
   * misura di prima, un francobollo in mezzo al nero: le misure fisse che
   * servono per nascondere le bande nere restavano attaccate.
   * A tutto schermo si fa il contrario: il <video> riprende la misura dello
   * schermo e il ritaglio si ottiene ingrandendo e spostando l'immagine,
   * cosi' la parte buona riempie tutto. */
  function schermoPienoClip(dentro) {
    var v = document.getElementById('vpVideo');
    if (!v) return;
    if (!dentro) { applicaRitaglioASchermo(); return; }
    v.style.position = ''; v.style.left = ''; v.style.top = '';
    v.style.width = ''; v.style.height = '';
    v.style.maxWidth = ''; v.style.maxHeight = '';
    v.style.transform = '';
    requestAnimationFrame(function () {
      var r = vp.ritaglio;
      if (!r || !v.videoWidth) return;
      var b = v.getBoundingClientRect();
      var SW = b.width, SH = b.height;
      if (!SW || !SH) return;
      /* com'e' disegnata adesso: l'immagine intera, rimpicciolita per
         starci dentro e centrata */
      var f = Math.min(SW / v.videoWidth, SH / v.videoHeight);
      var cx = (SW - v.videoWidth * f) / 2 + (r.x + r.w / 2) * f;
      var cy = (SH - v.videoHeight * f) / 2 + (r.y + r.h / 2) * f;
      /* quanto ingrandire perche' il solo ritaglio riempia lo schermo */
      var k = Math.min(SW / (r.w * f), SH / (r.h * f));
      var tx = SW / 2 - cx, ty = SH / 2 - cy;
      v.style.transformOrigin = 'center center';
      v.style.transform = 'scale(' + k.toFixed(4) + ') translate(' + tx.toFixed(1) + 'px,' + ty.toFixed(1) + 'px)';
    });
  }

  /* SCHERMO PIENO: VA LA SCHEDA, NON LA CLIP DA SOLA.
   * Stesso escamotage della sezione Video (videoSchermoIntero): si chiede
   * requestFullscreen al contenitore che ha dentro TUTTO quello che serve —
   * la clip, il campo, gli strumenti e i comandi — e le misure le rifA'
   * sistemaLoSpazio, che guarda l'altezza della finestra. Via l'intestazione
   * del programma e il contorno, clip e campo si prendono tutto.
   * Vince, 05/10: «eliminando tutte le cose di contorno e a schermo abbiamo
   * solo la clip e il diagramma s'ingrandisce tutto». */
  function schermoIntero() {
    if (document.fullscreenElement) { document.exitFullscreen(); return; }
    var card = document.getElementById('vpCard');
    if (card && card.requestFullscreen) card.requestFullscreen();
  }

  /* la lavagna sopra al video si accende e si spegne: spenta, i clic vanno
     al filmato (play, pausa, barra del tempo) */
  function strumentiSopra(acceso) {
    var c = document.getElementById('vpCanvasSopra'), b = document.getElementById('vpToolbarSopra');
    if (c) c.style.pointerEvents = acceso ? 'auto' : 'none';
    if (b) b.style.display = acceso ? '' : 'none';
    var tit = document.getElementById('vpTitSopra');          // anche la sua intestazione
    if (tit) tit.style.display = acceso ? '' : 'none';
    var v = document.getElementById('vpVideo');
    if (v) v.controls = true;
  }

  /* ----------------------------------------------------------- UTILITA' */
  function tempo(s) {
    s = Math.max(0, s || 0);
    var m = Math.floor(s / 60), r = Math.floor(s % 60);
    return m + ':' + (r < 10 ? '0' : '') + r;
  }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  /* ------------------------------------------------------- L'ESPORTAZIONE
   * Una tela sola: sopra il fotogramma del video con le frecce, sotto il
   * campo col gioco costruito fino a quel secondo. Si registra con lo
   * stesso motore H.264 che usa gia' il Playbook animato. */
  async function esporta() {
    if (vp.esportando) return;
    var v = document.getElementById('vpVideo');
    if (!v || !v.src) return;
    if (!vp.fasi.length) { try { toast(p('servono')); } catch (e) {} return; }
    aggiornaFaseAperta();      // l'ultimo disegno fatto dopo l'ultima fermata
    vp.esportando = true;
    var btn = document.getElementById('vpEsporta'), etichetta = btn.textContent;
    btn.disabled = true;
    try {
      var blob = await registra(v, function (q) { btn.textContent = p('preparo', { p: Math.round(q * 100) }); });
      var scritto = (document.getElementById('vpNomeGioco') || {}).value || '';
      var nome = (scritto.trim() || (clipCorrente() || {}).name || vp.nomeFile || 'video-playbook').replace(/[\\/:*?"<>|#]+/g, ' ').trim() + ' (Video Playbook).mp4';
      scarica(blob, nome);
      try { toast(p('fatto')); } catch (e) {}
    } catch (e) {
      console.error(e);
      try { toast(String(e && e.message || e)); } catch (e2) {}
    } finally {
      vp.esportando = false; btn.disabled = false; btn.textContent = etichetta;
    }
  }

  /* La tela: due fasce da 960x540, una sopra l'altra.
     Sopra il fotogramma del video (rimpicciolito per starci dentro intero),
     sotto il campo con il gioco costruito fino a quel secondo. */
  var FPS = 25, BITRATE = 4500000, CODEC = 'avc1.42001f';

  /* LE MISURE DELLA TELA, decise sulla clip (Vince, 05/10: «elimina gli
     spazi neri»). La fascia di sopra prende ESATTAMENTE la forma del
     filmato — verticale, quadrato, 16:9, quello che e'. La fascia di sotto
     prende la forma del campo, alla stessa larghezza. Cosi' non resta un
     pixel nero da nessuna parte. Tutto pari, se no H.264 si lamenta. */
  function misure(v, modo) {
    var r = vp.ritaglio || { w: v.videoWidth || 16, h: v.videoHeight || 9 };
    var vw = r.w || 16, vh = r.h || 9;
    var m = diagramCanvasSize(modo);
    /* QUANTO PUO' ESSERE GRANDE. avc1.42001f — quello che aprono tutti, lo
       stesso che usa il Playbook animato — arriva a 1280x720, cioe' 921.600
       pixel in tutto. Qui le fasce sono due una sopra l'altra, quindi la
       larghezza si ricava dall'area: se si esagera il compressore si chiude
       e non esce niente (successo il 05/10 in collaudo: 960x1522). */
    var k = vh / vw + m.h / m.w;                 // altezza totale per ogni pixel di larghezza
    var larg = Math.floor(Math.sqrt(921600 / k));
    larg = Math.max(360, Math.min(1280, larg));
    var pari = function (n) { n = Math.round(n); return n % 2 ? n - 1 : n; };
    larg = pari(larg);
    var sopra = pari(larg * vh / vw), sotto = pari(larg * m.h / m.w);
    return { larg: larg, sopra: sopra, sotto: sotto, tot: sopra + sotto };
  }

  /* se il compressore dice di no, si rimpicciolisce finche' dice di si */
  async function misureBuone(v, modo) {
    var M = misure(v, modo);
    for (var giri = 0; giri < 6; giri++) {
      try {
        var r = await VideoEncoder.isConfigSupported({
          codec: CODEC, width: M.larg, height: M.tot, bitrate: BITRATE, framerate: FPS
        });
        if (r && r.supported) return M;
      } catch (e) {}
      var k = 0.85;
      var pari = function (n) { n = Math.round(n * k); return n % 2 ? n - 1 : n; };
      M = { larg: pari(M.larg), sopra: pari(M.sopra), sotto: pari(M.sotto) };
      M.tot = M.sopra + M.sotto;
    }
    return M;
  }

  function disegnaFotogramma(ctx, v, s, M) {
    /* --- sopra: il video, che riempie tutta la sua fascia --- */
    var r = vp.ritaglio;
    try {
      if (r && r.w && (r.w < (v.videoWidth || 0) || r.h < (v.videoHeight || 0)))
        ctx.drawImage(v, r.x, r.y, r.w, r.h, 0, 0, M.larg, M.sopra);
      else ctx.drawImage(v, 0, 0, M.larg, M.sopra);
    } catch (e) {}
    if (s.sopra && s.sopra.length) {
      ctx.save();
      ctx.shadowColor = 'rgba(0,0,0,.85)'; ctx.shadowBlur = 6;
      s.sopra.forEach(function (el) { try { drawDiagramElement(ctx, M.larg, M.sopra, el, false, true); } catch (e) {} });
      ctx.restore();
    }
    /* --- sotto: il campo, che riempie tutta la sua --- */
    ctx.save();
    ctx.translate(0, M.sopra);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, M.larg, M.sotto);
    var modo = (vp.statoSotto && vp.statoSotto.mode) || 'half';
    try { drawCourt(ctx, M.larg, M.sotto, modo); } catch (e) {}
    (s.sotto || []).forEach(function (el) {
      try {
        var a = (typeof el.__alfa === 'number') ? el.__alfa : 1;
        if (a <= 0.01) return;
        if (a < 1) { ctx.save(); ctx.globalAlpha = a; }
        drawDiagramElement(ctx, M.larg, M.sotto, el, false, true);
        if (a < 1) ctx.restore();
      } catch (e) {}
    });
    ctx.restore();
    /* il filo che divide le due fasce */
    ctx.fillStyle = 'rgba(0,0,0,.28)';
    ctx.fillRect(0, M.sopra - 1, M.larg, 2);
  }

  /* porta il video esattamente a un secondo e aspetta che il fotogramma ci sia */
  function vaiA(v, t) {
    return new Promise(function (ok) {
      var fatto = false;
      var finito = function () { if (fatto) return; fatto = true; v.removeEventListener('seeked', finito); ok(); };
      v.addEventListener('seeked', finito);
      try { v.currentTime = t; } catch (e) { finito(); }
      setTimeout(finito, 400);   // se il seek non risponde non ci si pianta
    });
  }

  async function registra(v, avanzamento) {
    if (typeof VideoEncoder === 'undefined' || typeof Mp4Muxer === 'undefined')
      throw new Error('Questo computer non riesce a creare video H.264.');
    var inizio = Math.max(0, vp.fasi[0].t - ANTICIPO);
    var fine = Math.min(v.duration || 0, vp.fasi[vp.fasi.length - 1].t + 3);
    if (!(fine > inizio)) { inizio = 0; fine = Math.min(v.duration || 5, 20); }

    var M = await misureBuone(v, (vp.statoSotto && vp.statoSotto.mode) || 'half');
    var tela = document.createElement('canvas');
    tela.width = M.larg; tela.height = M.tot;
    var ctx = tela.getContext('2d');

    var guaio = null;
    var muxer = new Mp4Muxer.Muxer({
      target: new Mp4Muxer.ArrayBufferTarget(),
      video: { codec: 'avc', width: M.larg, height: M.tot },
      fastStart: 'in-memory',
      firstTimestampBehavior: 'offset'
    });
    var enc = new VideoEncoder({
      output: function (chunk, meta) { muxer.addVideoChunk(chunk, meta); },
      error: function (e) { guaio = e; }
    });
    enc.configure({ codec: CODEC, width: M.larg, height: M.tot, bitrate: BITRATE, framerate: FPS, latencyMode: 'quality', avc: { format: 'avc' } });

    var eraFermo = v.paused;
    v.pause();
    var dovEra = v.currentTime;
    var passo = Math.round(1e6 / FPS);
    var totale = Math.max(1, Math.round((fine - inizio) * FPS));
    try {
      for (var n = 0; n < totale; n++) {
        if (guaio) throw guaio;
        var t = inizio + n / FPS;
        await vaiA(v, t);
        disegnaFotogramma(ctx, v, statoAlTempo(t), M);
        var f = new VideoFrame(tela, { timestamp: n * passo, duration: passo });
        enc.encode(f, { keyFrame: n % (FPS * 2) === 0 });
        f.close();
        while (enc.encodeQueueSize > 8) await new Promise(function (r) { setTimeout(r, 4); });
        avanzamento(Math.min(0.99, n / totale));
      }
      await enc.flush();
      muxer.finalize();
      avanzamento(1);
      return new Blob([muxer.target.buffer], { type: 'video/mp4' });
    } finally {
      try { enc.close(); } catch (e) {}
      try { v.currentTime = dovEra; if (!eraFermo) v.play(); } catch (e) {}
    }
  }

  function scarica(blob, nome) {
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = nome;
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }

  vp.alTempo = statoAlTempo;        // per potersi collaudare da fuori

  window.VideoPlaybook = {
    apri: function () { costruisci(); riempiElenco(); disegnaArchivio(); if (!vp.clipId) { var s = document.getElementById('vpSceltaClip'); if (s && s.value) apriClip(s.value); } avviaSalvataggioDaSolo(); },
    aggiorna: function () { if (vp.pronto) { scrivi(); riempiElenco(); } },
    stato: vp
  };

  /* ===================================================== L'ARCHIVIO
   * Vince, 06/10: «potrebbe essere utile avere archivio di clip e diagrammi».
   * Prima le fasi stavano solo in memoria: chiudendo il programma si perdeva
   * tutto il lavoro di una sera.
   * Ogni gioco salvato sta ATTACCATO ALLA SQUADRA (team.videoPlaybooks),
   * come gli schemi del Playbook: cosi' entra da solo nel salvataggio
   * automatico e nell'Esporta/Importa Lega, senza un posto nuovo da
   * ricordarsi di salvare. Senza squadra selezionata va nella libreria
   * generale, come fa gia' il Playbook con scratchPlaybookRows.
   * Della clip si tiene il collegamento (quella importata in Video) e il
   * nome del file: una clip aperta da disco non si puo' riaprire da sola —
   * il programma non puo' ripescare un file dal nulla — e allora si riapre
   * il gioco e si riattacca la clip a mano. */
  function archivio() {
    try {
      var sq = (typeof activeTeam === 'function') ? activeTeam() : null;
      if (sq) { if (!Array.isArray(sq.videoPlaybooks)) sq.videoPlaybooks = []; return sq.videoPlaybooks; }
      if (typeof DB !== 'undefined' && DB) {
        if (!Array.isArray(DB.videoPlaybooks)) DB.videoPlaybooks = [];
        return DB.videoPlaybooks;
      }
    } catch (e) {}
    return null;
  }

  /* IL LAVORO SI SALVA DA SOLO (20/12/2026).
     Vince, stamattina: «non ho salvato video playbook», «volevo disegnare
     i giochi dell'Italia». Una sera di lavoro persa perche' il gioco
     restava in memoria finche' non premevi 💾. Adesso lo stesso
     salvataggio parte da solo ogni 12 secondi mentre disegni, e quando
     esci dalla sezione: il tasto resta, ma non e' piu' lui a decidere se
     il lavoro vive. In silenzio (zitto = true) non dice «Salvato» e non
     protesta se non c'e' ancora niente da salvare. */
  function salvaNellArchivio(zitto) {
    var elenco = archivio();
    if (!elenco) return;
    aggiornaFaseAperta();
    if (!vp.fasi.length) { if (!zitto) { try { toast(p('servono')); } catch (e) {} } return; }
    var nome = ((document.getElementById('vpNomeGioco') || {}).value || '').trim()
            || (clipCorrente() || {}).name || vp.nomeFile || p('senzaNome');
    var voce = {
      id: 'vpb_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      nome: nome,
      clipId: vp.clipId || null,
      nomeFile: vp.nomeFile || ((clipCorrente() || {}).name || ''),
      ritaglio: vp.ritaglio ? { x: vp.ritaglio.x, y: vp.ritaglio.y, w: vp.ritaglio.w, h: vp.ritaglio.h } : null,
      modo: (vp.statoSotto && vp.statoSotto.mode) || 'half',
      quando: new Date().toISOString(),
      fasi: JSON.parse(JSON.stringify(vp.fasi.map(function (f) {
        return { t: f.t, sotto: f.sotto || [], sopra: f.sopra || [], tieni: !!f.tieni };
      })))
    };
    /* stesso nome: si sovrascrive invece di riempire l'elenco di copie */
    var i = elenco.findIndex(function (v) { return (v.nome || '').toLowerCase() === nome.toLowerCase(); });
    if (i >= 0) { voce.id = elenco[i].id; elenco[i] = voce; } else elenco.push(voce);
    try { scheduleAutosave(); } catch (e) {}
    disegnaArchivio();
    vp.firmaSalvata = firmaLavoro();
    if (!zitto) { try { toast(p('salvato')); } catch (e) {} }
  }

  /* la firma dice se dall'ultimo salvataggio e' cambiato qualcosa: senza
     di lei il salvataggio automatico riscriverebbe il file ogni 12
     secondi anche stando fermi */
  function firmaLavoro() {
    try {
      return JSON.stringify(vp.fasi) + '|' + (vp.clipId || '') + '|'
           + (((document.getElementById('vpNomeGioco') || {}).value) || '');
    } catch (e) { return String(Math.random()); }
  }

  function salvaDaSolo() {
    try {
      if (vp.esportando) return;                 /* durante l'export no */
      if (!vp.fasi.length && vp.faseAperta < 0) return;
      aggiornaFaseAperta();
      if (!vp.fasi.length) return;
      if (firmaLavoro() === vp.firmaSalvata) return;
      salvaNellArchivio(true);
    } catch (e) {}
  }

  function avviaSalvataggioDaSolo() {
    if (vp.autoTimer) return;
    vp.autoTimer = setInterval(salvaDaSolo, 12000);
  }

  function fermaSalvataggioDaSolo() {
    if (vp.autoTimer) { clearInterval(vp.autoTimer); vp.autoTimer = null; }
    salvaDaSolo();                               /* l'ultimo giro, uscendo */
  }

  /* voceEsterna: il gioco arriva gia' bell'e pronto da fuori (la libreria dei
     giochi, che mostra anche quelli delle altre squadre). Senza, si cerca
     nell'archivio della squadra aperta, come ha sempre fatto. */
  function apriDallArchivio(id, voceEsterna) {
    var elenco = archivio();
    var v = voceEsterna || (elenco ? elenco.find(function (x) { return x.id === id; }) : null);
    if (!v) return;
    var campo = document.getElementById('vpNomeGioco');
    if (campo) campo.value = v.nome || '';
    vp.fasi = JSON.parse(JSON.stringify(v.fasi || []));
    vp.faseAperta = -1;
    vp.motore = null; vp.motoreFirma = null;
    vp.ritaglio = v.ritaglio || null;
    vp.nomeFile = v.nomeFile || '';
    if (vp.statoSotto && v.modo) vp.statoSotto.mode = v.modo;
    /* il campo torna com'era all'ultima fase */
    var ultima = vp.fasi[vp.fasi.length - 1];
    if (vp.statoSotto && ultima) {
      vp.statoSotto.elements = JSON.parse(JSON.stringify(ultima.sotto || []));
      vp.statoSotto.selectedIndex = -1; vp.statoSotto.pendingPath = null;
      try { resizeDiagramCanvas(vp.statoSotto); redrawDiagram(vp.statoSotto); } catch (e) {}
    }
    ridisegnaSopra([]);
    /* la clip: se e' una di quelle importate in Video si riattacca da sola */
    if (v.clipId) {
      var sel = document.getElementById('vpSceltaClip');
      if (sel) { sel.value = v.clipId; }
      apriClip(v.clipId);
    }
    disegnaFasi();
    disegnaArchivio();
    sistemaLoSpazio();
  }

  function togliDallArchivio(id) {
    var elenco = archivio(); if (!elenco) return;
    var i = elenco.findIndex(function (x) { return x.id === id; });
    if (i < 0) return;
    var nome = elenco[i].nome || '';
    var vai = function () {
      elenco.splice(i, 1);
      try { scheduleAutosave(); } catch (e) {}
      disegnaArchivio();
    };
    try {
      if (typeof showConfirmModal === 'function') {
        showConfirmModal(p('confermaTogli', { n: nome }), vai);
        return;
      }
    } catch (e) {}
    if (window.confirm(p('confermaTogli', { n: nome }))) vai();
  }

  function disegnaArchivio() {
    var box = document.getElementById('vpArchivio');
    if (!box) return;
    var elenco = archivio() || [];
    var t = L();
    if (!elenco.length) {
      box.innerHTML = '<div class="diagram-hint" style="margin:0;font-size:11px;">' + esc(t.archivioVuoto) + '</div>';
      return;
    }
    var h = '<div class="row" style="gap:6px;flex-wrap:wrap;margin:0;align-items:center;">' +
            '<span class="vp-attrezzi-tit" style="margin:0 4px 0 0;">' + esc(t.archivio) + '</span>';
    elenco.slice().sort(function (a, b) { return (a.nome || '').localeCompare(b.nome || ''); }).forEach(function (v) {
      h += '<span class="vp-salvato">' +
             '<button type="button" class="btn small" data-vpapri="' + esc(v.id) + '" title="' + esc(t.apri2) + '">' +
               esc(v.nome || t.senzaNome) + ' <small style="opacity:.6;">(' + (v.fasi || []).length + ')</small></button>' +
             '<button type="button" class="btn small vp-togli" data-vptogli="' + esc(v.id) + '" title="' + esc(t.togli2) + '">\u2715</button>' +
           '</span>';
    });
    h += '</div>';
    box.innerHTML = h;
    box.querySelectorAll('[data-vpapri]').forEach(function (b) {
      b.addEventListener('click', function () { apriDallArchivio(b.dataset.vpapri); });
    });
    box.querySelectorAll('[data-vptogli]').forEach(function (b) {
      b.addEventListener('click', function () { togliDallArchivio(b.dataset.vptogli); });
    });
  }

  /* ------------------------------------------------- LE DUE SOTTO-SCHEDE
   * Vince, 05/10: «video playbook intendevo come sottosezione di playbook».
   * I due bottoni stanno in index.html dentro #playbookSection; qui si
   * mettono le scritte nella lingua giusta e si fa lo scambio. */
  function mostraScheda(quale) {
    var schemi = document.getElementById('pbSchemiWrap');
    var video = document.getElementById('videoplaybookSection');
    if (!schemi || !video) return;
    var vediVideo = (quale === 'video');
    schemi.style.display = vediVideo ? 'none' : '';
    video.style.display = vediVideo ? '' : 'none';
    /* Vince, 05/10: «solo spazio per clip e diagramma», «tutte quelle
       scritte sopra si possono eliminare». Dentro al Video Playbook sparisce
       TUTTO quello che sta sopra — intestazione, menu, fascia della squadra,
       il riquadro con le note — qualunque cosa sia, senza doverne sapere il
       nome: si nasconde ogni cosa che viene prima di <main>, e dentro a
       <main> tutto fuorche' il Playbook. Si segna cosa si e' nascosto e
       quando esci torna esattamente com'era. */
    document.body.classList.toggle('vp-schermo', vediVideo);
    sgomberaLoSchermo(vediVideo);
    Array.prototype.forEach.call(document.querySelectorAll('#pbSottoSchede .pb-sottoscheda'), function (b) {
      b.classList.toggle('attiva', b.dataset.pbsotto === quale);
    });
    /* il tasto indietro serve solo dentro al Video Playbook: negli schemi
       il menu si vede gia', e un «indietro» che non porta via confonde */
    var tInd = document.getElementById('pbTastoIndietro');
    if (tInd) { tInd.style.display = vediVideo ? '' : 'none'; tInd.textContent = p('indietro'); }
    if (!vediVideo) { fermaSalvataggioDaSolo(); return; }
    window.VideoPlaybook.apri();
    /* si porta in cima la BARRA DELLE SOTTO-SCHEDE, non la scheda: se
       scorre via anche quella, non si torna piu' agli schemi */
    var cima = document.getElementById('pbSottoSchede') || document.getElementById('vpCard');
    if (cima && cima.scrollIntoView) { try { cima.scrollIntoView({ block: 'start' }); } catch (e) { cima.scrollIntoView(true); } }
    /* due passate: la prima misura, la seconda aggiusta quando lo
       scorrimento e' arrivato e le barre hanno la loro altezza vera */
    sistemaLoSpazio();
    requestAnimationFrame(function () { sistemaLoSpazio(); setTimeout(sistemaLoSpazio, 60); });
  }

  var nascosti = [];
  function sgomberaLoSchermo(via) {
    if (!via) {
      nascosti.forEach(function (n) { n.el.style.display = n.prima; });
      nascosti = [];
      return;
    }
    if (nascosti.length) return;
    var main = document.querySelector('main');
    if (!main) return;
    var metti = function (el) {
      if (!el || el === main || el.style.display === 'none') return;
      nascosti.push({ el: el, prima: el.style.display });
      el.style.display = 'none';
    };
    /* tutto quello che sta PRIMA di <main>: intestazione, menu, fasce */
    for (var e = main.previousElementSibling; e; e = e.previousElementSibling) metti(e);
    /* e dentro a <main>, tutto fuorche' la sezione Playbook */
    Array.prototype.forEach.call(main.children, function (c) {
      if (c.id !== 'playbookSection') metti(c);
    });
  }

  function montaSchede() {
    var barra = document.getElementById('pbSottoSchede');
    if (!barra) return;
    var bs = barra.querySelectorAll('.pb-sottoscheda');
    for (var i = 0; i < bs.length; i++) {
      bs[i].textContent = bs[i].dataset.pbsotto === 'video' ? p('schedaVideo') : p('schedaSchemi');
    }
    if (barra.dataset.montata) return;
    barra.dataset.montata = '1';
    var ind = document.getElementById('pbTastoIndietro');
    if (ind) ind.textContent = p('indietro');
    barra.addEventListener('click', function (e) {
      if (e.target.closest && e.target.closest('#pbTastoIndietro')) {
        /* 20/12/2026, Vince: «non c'e' un pulsante per tornare indietro».
           Tornare indietro dal Video Playbook vuol dire rivedere lo
           schermo com'era: mostraScheda('schemi') rimette l'intestazione,
           il menu e la fascia della squadra che sgomberaLoSchermo aveva
           nascosto. */
        mostraScheda('schemi');
        return;
      }
      var b = e.target.closest ? e.target.closest('.pb-sottoscheda') : null;
      if (b) mostraScheda(b.dataset.pbsotto);
    });
    mostraScheda('schemi');
  }

  var vecchio = window.renderTeamTabsUI;
  if (typeof vecchio === 'function') {
    window.renderTeamTabsUI = function () {
      var r = vecchio.apply(this, arguments);
      try {
        if (typeof activeTeamTab !== 'undefined' && activeTeamTab === 'playbook') montaSchede();
      } catch (e) { console.error('Video Playbook:', e); }
      return r;
    };
  }
  /* IL PONTE CON LA LIBRERIA DEI GIOCHI (17/12/2026, chiesto da Vince).
   * Dall'elenco dei giochi si preme 🎥 e si apre qui il gioco col video.
   * SI AGGIUNGE a window.VideoPlaybook, che esiste gia' (apri/aggiorna/stato)
   * e non si tocca: il suo apri() apre il pannello, non un gioco. */
  if (window.VideoPlaybook) {
    window.VideoPlaybook.elencoGiochi = function (squadra) {
      try {
        if (squadra) return Array.isArray(squadra.videoPlaybooks) ? squadra.videoPlaybooks : [];
        return archivio() || [];
      } catch (e) { return []; }
    };
    window.VideoPlaybook.apriGioco = function (id, voce) {
      try {
        if (typeof selectTeamTab === 'function') selectTeamTab('playbook');
        mostraScheda('video');
        apriDallArchivio(id, voce || null);
      } catch (e) { console.error('Video Playbook:', e); }
    };
  }

  /* e se chiude il programma mentre sta disegnando: l'ultimo giro prima
     che la finestra se ne vada (20/12/2026) */
  window.addEventListener('beforeunload', function () {
    try { if (vp.autoTimer) salvaDaSolo(); } catch (e) {}
  });

  document.addEventListener('DOMContentLoaded', montaSchede);
  if (document.readyState !== 'loading') setTimeout(montaSchede, 0);
})();
