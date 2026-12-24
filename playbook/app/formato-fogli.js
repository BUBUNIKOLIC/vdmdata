/* ============================================================================
   FORMATO DEI FOGLI — 3.7.51, 9 ottobre 2026
   ============================================================================

   Chiesto da Vince: nei fogli (Scouting Report, Personnel, allenamento) poter
   scegliere il carattere di qualche parola o di tutte, piu' grassetto,
   corsivo, sottolineato. E soprattutto: scrivere deve essere COMODO, perche'
   una relazione sono decine di caselle e se per ognuna devi staccare la mano
   dalla tastiera il foglio non lo compila nessuno.

   IL CONFINE, parole sue: «bisogna cambiare solo quello che esce in stampa,
   non il resto». Qui dentro non si tocca niente del programma: solo quello
   che sta dentro l'anteprima di stampa.

   PERCHE' UN FILE A PARTE: index.html e' grosso tre megabyte. Tenere questa
   roba separata vuol dire poterla leggere tutta, e poterla staccare con una
   riga se fa i capricci.

   COME NON ROMPERE NIENTE — la regola delle due chiavi:
   il testo continua a salvarsi dov'e' sempre stato, nudo. Il formato va in
   una chiave NUOVA e separata. Quindi i file di prima si aprono identici,
   chi apre un file nuovo con una versione vecchia vede il testo senza
   formato (non i tag, non una pagina rotta), e tutto il resto del programma
   continua a leggere il testo nudo senza accorgersi di niente.
   In piu' il formato si rimette solo se il testo e' ancora quello di quando
   e' stato messo: se il dato sotto e' cambiato, il formato si butta invece
   di appiccicarsi alla frase sbagliata.
   ========================================================================== */
(function () {
  'use strict';

  var D = document;

  /* LE DODICI LINGUE. Il programma si vende fuori dall'Italia: niente
     scritte fisse in italiano. Le voci stanno in I18N dentro index.html
     (chiavi fmt.*), tradotte in tutte e dodici. Se per qualunque motivo la
     chiave non si trovasse, si ricade sull'italiano scritto qui: meglio una
     parola in italiano che una chiave nuda in faccia all'allenatore. */
  function T(chiave, ripiego) {
    try {
      if (typeof window.t === 'function') {
        var v = window.t(chiave);
        if (v && v !== chiave) return v;
      }
    } catch (e) {}
    return ripiego;
  }

  /* ---------------------------------------------------------------------
     I VENTI CARATTERI
     Venti, deciso da Vince: «solo 20 font non di piu'», i classici davanti.
     Ogni voce e' una COPPIA: il nome su Mac e il suo gemello su Windows.
     Motivo: il foglio lo apre anche un altro allenatore, sul suo computer.
     Se sceglie un carattere che li' non c'e', il sistema ne mette uno a caso
     e il foglio esce diverso — righe piu' lunghe, caselle che vanno a capo.
     I nomi del lato Mac sono stati controllati sul Mac di Vince.
     (Nel PDF il problema non esiste: printToPDF incorpora il carattere.)
     --------------------------------------------------------------------- */
  var CARATTERI = [
    { id: 'arial',     nome: 'Arial',            pila: 'Arial, Helvetica, sans-serif' },
    { id: 'helvetica', nome: 'Helvetica',        pila: 'Helvetica, Arial, sans-serif' },
    { id: 'stretto',   nome: 'Arial stretto',    pila: '"Arial Narrow", "Liberation Sans Narrow", Arial, sans-serif' },
    { id: 'verdana',   nome: 'Verdana',          pila: 'Verdana, Geneva, sans-serif' },
    { id: 'tahoma',    nome: 'Tahoma',           pila: 'Tahoma, Geneva, sans-serif' },
    { id: 'trebuchet', nome: 'Trebuchet',        pila: '"Trebuchet MS", Tahoma, sans-serif' },
    { id: 'avenir',    nome: 'Avenir',           pila: 'Avenir, Corbel, "Segoe UI", sans-serif' },
    { id: 'optima',    nome: 'Optima',           pila: 'Optima, Candara, "Gill Sans", sans-serif' },
    { id: 'futura',    nome: 'Futura',           pila: 'Futura, "Century Gothic", "Trebuchet MS", sans-serif' },
    { id: 'impact',    nome: 'Impact',           pila: 'Impact, "Arial Black", sans-serif' },
    { id: 'times',     nome: 'Times New Roman',  pila: '"Times New Roman", Times, serif' },
    { id: 'georgia',   nome: 'Georgia',          pila: 'Georgia, "Times New Roman", serif' },
    { id: 'palatino',  nome: 'Palatino',         pila: 'Palatino, "Palatino Linotype", Georgia, serif' },
    { id: 'baskerville', nome: 'Baskerville',    pila: 'Baskerville, Constantia, Georgia, serif' },
    { id: 'charter',   nome: 'Charter',          pila: 'Charter, Cambria, Georgia, serif' },
    { id: 'hoefler',   nome: 'Hoefler',          pila: '"Hoefler Text", Sitka, Georgia, serif' },
    { id: 'menlo',     nome: 'Menlo',            pila: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace' },
    { id: 'courier',   nome: 'Courier',          pila: '"Courier New", Courier, monospace' },
    { id: 'comic',     nome: 'Comic Sans',       pila: '"Comic Sans MS", "Chalkboard SE", cursive' },
    { id: 'pennello',  nome: 'Corsivo a pennello', pila: '"Brush Script MT", "Snell Roundhand", cursive' }
  ];

  /* I cinque scatti del corpo. Non un campo dove scrivere «14,5 punti»:
     con quello il primo pignolo mette 18, il testo non ci sta piu' nella
     casella e il foglio va a pagina due. A scatti il peggio che succede e'
     un testo un po' largo. */
  var SCATTI = [0.85, 0.92, 1, 1.1, 1.25];
  var SCATTO_BASE = 2;              // l'indice di 1, cioe' com'e' adesso

  /* La misura della SINGOLA PAROLA (Vince, 09/10: «non si possono ingrandire
     le singole parole» — ed era una storpiatura: se cambi il carattere di una
     parola devi poterne cambiare anche la misura).
     Sono relative al testo del foglio, non punti fissi: cosi' seguono anche
     il − e il + del foglio intero, e il foglio che si adatta da solo
     (la ricerca di --sf) continua a funzionare. Il '2' e' la misura normale. */
  var MISURE = [0.75, 0.85, 1, 1.2, 1.45, 1.75];
  var MISURA_BASE = 2;

  /* LA VISTA — chiesto da Vince il 09/10: «metti un visualizza + e - cosi'
     si ha piu' controllo». E' una cosa DIVERSA dal corpo del foglio, e vanno
     tenute separate: il «Foglio -/+» cambia la carta, la «Vista -/+»
     ingrandisce solo quello che si vede mentre si lavora e in stampa non
     esiste. Serve per prendere di mira una parola sola senza avvicinare gli
     occhi allo schermo. Non si salva nel file: e' una comodita' del momento. */
  var VISTA = [0.5, 0.65, 0.8, 1, 1.25, 1.5, 2];
  var VISTA_BASE = 3;
  var vistaOra = VISTA_BASE;

  /* Quello che puo' passare. Tutto il resto, incollato o no, viene buttato.
     E' la lista che impedisce a un incolla da Word di portarsi dentro corpi
     fissi, colori e tabelle e di sfasciare il foglio. */
  var TAG_AMMESSI = { B: 1, STRONG: 1, I: 1, EM: 1, U: 1, SPAN: 1, BR: 1 };

  /* Questi si buttano CON TUTTO QUELLO CHE HANNO DENTRO, non si scartano.
     Trovato al banco di prova: scartando un <style> si perde il tag ma resta
     il testo delle regole — nella casella finiva scritto «p{color:red}».
     Stessa cosa con <script>: spariva il tag e restava «alert(1)». */
  var TAG_DA_BUTTARE = { STYLE: 1, SCRIPT: 1, META: 1, TITLE: 1, HEAD: 1, LINK: 1, NOSCRIPT: 1 };

  /* Questi sono blocchi: scartandoli le parole si attaccherebbero fra loro
     («Difesa a zonaRimbalzo»). Al posto loro ci va uno spazio. */
  var BLOCCHI = { P: 1, DIV: 1, LI: 1, TR: 1, TD: 1, TH: 1, H1: 1, H2: 1, H3: 1, H4: 1, H5: 1, H6: 1 };

  /* ====================================================================
     LO STILE
     Tutto marcato .vf- cosi' non puo' incrociarsi con niente di esistente.
     ==================================================================== */
  function stile() {
    if (D.getElementById('vf-stile')) return;
    var righe = [];
    CARATTERI.forEach(function (c) {
      righe.push('.vf-' + c.id + '{font-family:' + c.pila + ' !important;}');
      righe.push('.vfbase-' + c.id + ' .vf-testo,.vfbase-' + c.id + '{font-family:' + c.pila + ';}');
    });

    MISURE.forEach(function (m, i) {
      if (i === MISURA_BASE) return;
      righe.push('.vfdim-' + i + '{font-size:' + (m * 100) + '%;line-height:1.1;}');
    });

    righe.push(
      /* la barretta: compare vicino alla selezione, non in cima alla finestra */
      '#vfBarra{position:fixed;z-index:100000;display:none;gap:2px;padding:4px;' +
        'background:#131a26;border:1px solid #2b3a52;border-radius:9px;' +
        'box-shadow:0 8px 28px rgba(0,0,0,.5);align-items:center;}' +
      '#vfBarra.vf-su{display:flex;}' +
      '#vfBarra button{min-width:28px;height:28px;padding:0 7px;cursor:pointer;' +
        'border:1px solid transparent;border-radius:6px;background:transparent;' +
        'color:#dce6f5;font:600 13px/1 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;}' +
      '#vfBarra button:hover{background:#1f2c40;border-color:#36496a;}' +
      '#vfBarra button.vf-g{font-weight:800;}' +
      '#vfBarra button.vf-c{font-style:italic;}' +
      '#vfBarra button.vf-s{text-decoration:underline;}' +
      '#vfBarra select{height:28px;max-width:150px;cursor:pointer;border-radius:6px;' +
        'border:1px solid #36496a;background:#1a2433;color:#dce6f5;font-size:12px;padding:0 4px;}' +
      '#vfBarra .vf-sep{width:1px;height:18px;background:#2b3a52;margin:0 3px;}' +
      /* i comandi del foglio intero, in cima all'anteprima */
      '.vf-base{display:flex;align-items:center;gap:6px;font-size:12px;color:#9fb0c7;}' +
      '.vf-base select{height:26px;border-radius:6px;border:1px solid #36496a;' +
        'background:#1a2433;color:#dce6f5;font-size:12px;padding:0 4px;}' +
      '.vf-base button{width:26px;height:26px;border-radius:6px;border:1px solid #36496a;' +
        'background:#1a2433;color:#dce6f5;cursor:pointer;font-weight:700;}' +
      '.vf-base button:hover{background:#243247;}' +
      '.vf-base .vf-sep2{width:1px;height:18px;background:#2b3a52;margin:0 6px;}' +
      '.vf-base #vfVistaOra{min-width:40px;text-align:center;font-variant-numeric:tabular-nums;}' +
      /* tutta la casella si clicca, non solo le lettere */
      '#printPreviewContent [contenteditable="true"]{min-height:1em;}' +
      /* in stampa la barretta non esiste, come le crocette e i + */
      /* LO ZOOM SI FA CON zoom, NON CON transform (9 ottobre, difetto trovato
         da Vince: «quando faccio zoom poi non posso spostare il foglio, vedo
         solo la parte centrale»). transform: scale() ingrandisce a vedersi ma
         NON cambia le misure: il contenitore resta grande come prima, non si
         accorge che dentro c'e' qualcosa di piu' largo e non da' niente da
         scorrere. zoom invece cambia le misure vere, cosi' .print-preview-box
         — che ha gia' overflow:auto — scorre da sola. */
      '#printPreviewContent{transform:none;}' +
      /* e il foglio centrato: quando diventa piu' largo del contenitore, un
         "center" normale taglia il bordo sinistro e li' non ci si arriva
         scorrendo. "safe center" centra finche' ci sta e poi allinea a
         sinistra, cosi' si raggiunge tutto. */
      '#printPreviewContent.vf-zoomato{align-items:safe center;}' +
      /* la manina: compare solo quando c'e' qualcosa da spostare */
      '.vf-trascinabile{cursor:grab;}' +
      '.vf-trascino,.vf-trascino *{cursor:grabbing !important;user-select:none !important;}' +
      /* in stampa niente di tutto questo: ne' la barretta, ne' i comandi,
         ne' l'ingrandimento della vista. Sulla carta va il foglio e basta. */
      '@media print{#vfBarra,.vf-base{display:none !important;}' +
        '#printPreviewContent{zoom:1 !important;transform:none !important;}}'
    );
    var s = D.createElement('style');
    s.id = 'vf-stile';
    s.textContent = righe.join('\n');
    D.head.appendChild(s);
  }

  /* ====================================================================
     DOVE SI SALVA — la chiave nuova, separata
     ==================================================================== */
  function squadra() {
    try { return window.activeTeam ? window.activeTeam() : null; } catch (e) { return null; }
  }
  function cassetto() {
    var t = squadra();
    if (!t) return null;
    if (!t.formatoFogli || typeof t.formatoFogli !== 'object') t.formatoFogli = {};
    return t.formatoFogli;
  }
  function salva() {
    try { if (window.scheduleAutosave) window.scheduleAutosave(); } catch (e) {}
  }

  /* La chiave di un foglio: il titolo dell'anteprima basta e avanza, perche'
     cambia fra Scouting Report, Personnel e allenamento, e porta dentro il
     nome dell'avversaria. */
  function chiaveFoglio() {
    var t = D.getElementById('printPreviewTitle');
    return 'f:' + ((t && t.textContent) || 'foglio').trim().slice(0, 80);
  }

  /* ====================================================================
     RIPULITURA — niente entra che non sia nella lista
     ==================================================================== */
  function classiBuone(el) {
    if (!el.classList) return '';
    var tiene = [];
    for (var i = 0; i < CARATTERI.length; i++) {
      if (el.classList.contains('vf-' + CARATTERI[i].id)) tiene.push('vf-' + CARATTERI[i].id);
    }
    for (var j = 0; j < MISURE.length; j++) {
      if (el.classList.contains('vfdim-' + j)) tiene.push('vfdim-' + j);
    }
    return tiene.join(' ');
  }

  function ripulisci(radice) {
    // prima i tag da buttare interi, se no il loro testo resta in giro
    Array.prototype.forEach.call(radice.querySelectorAll('style,script,meta,title,head,link,noscript'),
      function (el) { if (el.parentNode) el.parentNode.removeChild(el); });

    var via = [], spazio = [];
    var cam = D.createTreeWalker(radice, NodeFilter.SHOW_ELEMENT, null);
    var n;
    while ((n = cam.nextNode())) {
      if (TAG_DA_BUTTARE[n.tagName]) { via.push(n); continue; }
      if (!TAG_AMMESSI[n.tagName]) {
        via.push(n);
        if (BLOCCHI[n.tagName]) spazio.push(n);
        continue;
      }
      var cl = classiBuone(n);
      // si tengono SOLO gli attributi che conosciamo: via tutto il resto
      for (var i = n.attributes.length - 1; i >= 0; i--) n.removeAttribute(n.attributes[i].name);
      if (cl) n.className = cl;
      else if (n.tagName === 'SPAN') via.push(n);   // uno span senza carattere ne' misura non serve a niente
    }
    via.forEach(function (el) {
      if (!el.parentNode) return;
      if (TAG_DA_BUTTARE[el.tagName]) { el.parentNode.removeChild(el); return; }
      if (spazio.indexOf(el) >= 0 && el.nextSibling) {
        el.parentNode.insertBefore(D.createTextNode(' '), el.nextSibling);
      }
      while (el.firstChild) el.parentNode.insertBefore(el.firstChild, el);
      el.parentNode.removeChild(el);
    });
    // due spazi di fila non servono a nessuno
    if (radice.normalize) radice.normalize();
    return radice;
  }

  function htmlPulito(el) {
    var tmp = D.createElement('div');
    tmp.innerHTML = el.innerHTML;
    ripulisci(tmp);
    return tmp.innerHTML;
  }

  /* ====================================================================
     I CAMPI DEL FOGLIO
     Ogni campo prende una chiave stabile: il tipo di foglio piu' la sua
     posizione. Quando si rimette il formato si controlla che il testo sia
     ancora quello di prima: se il dato sotto e' cambiato il formato si
     butta, invece di appiccicarsi alla frase sbagliata.
     ==================================================================== */
  /* I PEZZI DI TESTO DEL FOGLIO.
     9 ottobre, chiesto da Vince: «fammi ingrandire non solo i nomi delle
     giocatrici, ogni parola presente nelle box». Prima qui c'erano solo le
     caselle scrivibili, e tutto il resto del foglio non si poteva nemmeno
     selezionare.

     ATTENZIONE, e' una scelta precisa: si allarga il FORMATO, non la
     scrittura. Rendere scrivibile tutto sarebbe stato piu' facile e sarebbe
     stata una trappola: quelle caselle nuove non le salva nessuno, quindi
     quello che uno ci scrive sparisce alla riapertura senza un avviso. Qui
     invece il testo resta quello che e', si puo' solo vestirlo. */
  function foglieDiTesto(c) {
    var fuori = [];
    var cam = D.createTreeWalker(c, NodeFilter.SHOW_ELEMENT, {
      acceptNode: function (el) {
        if (el.id === 'vfBarra' || el.closest('#vfBarra') || el.closest('.vf-base')) return NodeFilter.FILTER_REJECT;
        if (/^(SCRIPT|STYLE|IMG|SVG|CANVAS|BR|HR|INPUT|BUTTON|SELECT)$/.test(el.tagName)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var n;
    while ((n = cam.nextNode())) {
      if (n.getAttribute && n.getAttribute('contenteditable') === 'true') { fuori.push(n); continue; }
      // un pezzo di testo vero: ha del testo suo, e nessun figlio che a sua
      // volta ne abbia (se no si marcherebbe due volte la stessa parola)
      var suo = false;
      for (var i = 0; i < n.childNodes.length; i++) {
        var f = n.childNodes[i];
        if (f.nodeType === 3 && f.nodeValue && f.nodeValue.trim()) { suo = true; break; }
      }
      if (!suo) continue;
      if (n.closest('[contenteditable="true"]')) continue;
      fuori.push(n);
    }
    return fuori;
  }

  function campi() {
    var c = D.getElementById('printPreviewContent');
    if (!c) return [];
    return foglieDiTesto(c);
  }

  function numera() {
    var c = D.getElementById('printPreviewContent');
    if (!c) return;
    foglieDiTesto(c).forEach(function (el, i) {
      el.setAttribute('data-vf', String(i));
      el.classList.add('vf-testo');
    });
  }

  function testoDi(el) { return (el.textContent || '').replace(/\s+/g, ' ').trim(); }

  function ricorda(el) {
    var cas = cassetto();
    if (!cas || !el.hasAttribute('data-vf')) return;
    var k = chiaveFoglio();
    if (!cas[k]) cas[k] = {};
    var html = htmlPulito(el);
    var testo = testoDi(el);
    // se non c'e' nessun formato dentro, non si sporca il file: si toglie
    if (!/<(b|strong|i|em|u|span)\b/i.test(html)) delete cas[k][el.getAttribute('data-vf')];
    else cas[k][el.getAttribute('data-vf')] = { t: testo, h: html };
    salva();
  }

  function rimetti() {
    var cas = cassetto();
    if (!cas) return;
    var k = chiaveFoglio();
    var mem = cas[k];
    if (!mem) return;
    campi().forEach(function (el) {
      var v = mem[el.getAttribute('data-vf')];
      if (!v || !v.h) return;
      if (testoDi(el) !== v.t) return;        // il dato sotto e' cambiato: si lascia stare
      el.innerHTML = v.h;
    });
  }

  /* ====================================================================
     IL FOGLIO INTERO: carattere di base e corpo
     ==================================================================== */
  function fogli() {
    var c = D.getElementById('printPreviewContent');
    if (!c) return [];
    var p = c.querySelectorAll('.print-page, .pr-scouting-page, .pr-personnel-page, .pr-practice-page');
    return p.length ? Array.prototype.slice.call(p) : [c];
  }

  /* IL CORPO DEL FOGLIO SI FA CON --sf, NON CON font-size.
     9 ottobre, difetto trovato da Vince: «i tasti + e - sembrano non
     funzionare». Era vero, e la causa stava qui: nel foglio ogni misura e'
     scritta come calc(12.5px * var(--sf)), quindi mettere un font-size in
     percentuale sulla pagina non tocca niente — gli elementi hanno tutti la
     loro misura assoluta. La manopola vera del foglio e' --sf.

     E --sf non si puo' semplicemente moltiplicare e basta: il foglio si
     adatta DA SOLO (adattaFoglioScouting cerca il piu' grande --sf che sta
     ancora dentro una pagina) e al primo riadattamento si riprenderebbe il
     suo valore. Quindi ci si mette in coda a lui: lui calcola quanto ci sta,
     noi moltiplichiamo per lo scatto scelto, e se cosi' sfora si scende
     finche' rientra. Il foglio resta di UNA pagina — che e' un ordine di
     Vince del 6 ottobre: niente deve finire fuori senza un avviso. */
  function sforaFoglio(p) {
    return p.scrollHeight > p.clientHeight + 1 || p.scrollWidth > p.clientWidth + 1;
  }

  function zoomSuFoglio(p, sfAuto) {
    var f = SCATTI[corpoOra()];
    if (!f || f === 1) return;
    var bordo = p.getBoundingClientRect();
    if (!bordo.width) return;
    var hA4 = bordo.width * 297 / 210;
    var hPrima = p.style.height, ovPrima = p.style.overflow;
    p.style.height = hA4 + 'px'; p.style.overflow = 'hidden';
    var v = sfAuto * f;
    for (var i = 0; i < 12; i++) {
      p.style.setProperty('--sf', Math.floor(v * 1000) / 1000);
      if (!sforaFoglio(p)) break;
      v = v * 0.97;                     // non ci sta: si scende a piccoli passi
      if (v <= sfAuto) { v = sfAuto; p.style.setProperty('--sf', Math.floor(v * 1000) / 1000); break; }
    }
    p.style.height = hPrima; p.style.overflow = ovPrima;
  }

  /* Ci si mette in coda a chi adatta il foglio. Sono dichiarazioni di
     funzione in uno script classico, quindi stanno su window e anche le
     chiamate interne passano di qui. */
  function agganciaAdattatori() {
    ['adattaFoglioScouting', 'adattaFoglioPersonnel'].forEach(function (nome) {
      var orig = window[nome];
      if (typeof orig !== 'function' || orig._vf) return;
      var nuova = function (p) {
        var v = orig.apply(this, arguments);
        try { zoomSuFoglio(p, typeof v === 'number' ? v : 1); } catch (e) {}
        return v;
      };
      nuova._vf = true;
      window[nome] = nuova;
    });
  }

  function riadatta() {
    /* IMPORTANTE: il foglio si misura con la vista a 1. Se no
       getBoundingClientRect torna le misure ingrandite mentre scrollHeight
       resta quello vero, e l'adattamento sbaglia di brutto. */
    var c = D.getElementById('printPreviewContent');
    var zPrima = c ? c.style.zoom : '';
    if (c) c.style.zoom = '';
    fogli().forEach(function (f) {
      if (f.classList.contains('pr-scouting-page') && window.adattaFoglioScouting) window.adattaFoglioScouting(f);
      else if (f.classList.contains('pr-personnel-page') && window.adattaFoglioPersonnel) window.adattaFoglioPersonnel(f);
      else zoomSuFoglio(f, 1);
    });
    if (c) c.style.zoom = zPrima;
  }

  function applicaBase() {
    var cas = cassetto(); if (!cas) return;
    var k = chiaveFoglio();
    var b = (cas[k] && cas[k]._base) || {};
    fogli().forEach(function (f) {
      CARATTERI.forEach(function (c) { f.classList.remove('vfbase-' + c.id); });
      if (b.font) f.classList.add('vfbase-' + b.font);
    });
    riadatta();
    var selB = D.getElementById('vfBaseFont');
    if (selB) selB.value = b.font || '';
  }

  function scriviBase(campo, valore) {
    var cas = cassetto(); if (!cas) return;
    var k = chiaveFoglio();
    if (!cas[k]) cas[k] = {};
    if (!cas[k]._base) cas[k]._base = {};
    cas[k]._base[campo] = valore;
    applicaBase(); salva();
  }

  function corpoOra() {
    var cas = cassetto(); if (!cas) return SCATTO_BASE;
    var k = chiaveFoglio();
    var b = (cas[k] && cas[k]._base) || {};
    return (b.corpo == null) ? SCATTO_BASE : b.corpo;
  }

  /* ====================================================================
     LA BARRETTA, vicino alla selezione
     ==================================================================== */
  var barra = null;

  function dentroAlFoglio(nodo) {
    var c = D.getElementById('printPreviewContent');
    if (!c || !nodo) return null;
    var el = nodo.nodeType === 1 ? nodo : nodo.parentNode;
    while (el && el !== c) {
      if (el.getAttribute && el.getAttribute('contenteditable') === 'true') return el;
      if (el.hasAttribute && el.hasAttribute('data-vf')) return el;
      el = el.parentNode;
    }
    return null;
  }

  function scrivibile(el) {
    return !!(el && el.getAttribute && el.getAttribute('contenteditable') === 'true');
  }

  /* Avvolge quello che e' selezionato. Serve fuori dalle caselle scrivibili,
     dove execCommand non puo' lavorare: li' il tag lo mettiamo a mano. */
  function avvolgi(tag, classe) {
    var sel = window.getSelection();
    if (!sel || !sel.rangeCount || sel.isCollapsed) return false;
    var r = sel.getRangeAt(0);
    var el = D.createElement(tag);
    if (classe) el.className = classe;
    try {
      el.appendChild(r.extractContents());
      r.insertNode(el);
      var nr = D.createRange(); nr.selectNodeContents(el);
      sel.removeAllRanges(); sel.addRange(nr);
      return true;
    } catch (e) { return false; }
  }

  function campoAttivo() {
    var s = window.getSelection();
    if (!s || !s.rangeCount) return null;
    return dentroAlFoglio(s.anchorNode);
  }

  function creaBarra() {
    if (barra) return barra;
    barra = D.createElement('div');
    barra.id = 'vfBarra';
    var opz = '<option value="">' + T('fmt.carattereSel','carattere…') + '</option>' + CARATTERI.map(function (c) {
      return '<option value="' + c.id + '">' + c.nome + '</option>';
    }).join('');
    barra.innerHTML =
      '<button class="vf-g" data-cmd="bold"      title="' + T('fmt.grassetto','Grassetto') + ' (⌘B)">G</button>' +
      '<button class="vf-c" data-cmd="italic"    title="' + T('fmt.corsivo','Corsivo') + ' (⌘I)">C</button>' +
      '<button class="vf-s" data-cmd="underline" title="' + T('fmt.sottolineato','Sottolineato') + ' (⌘U)">S</button>' +
      '<span class="vf-sep"></span>' +
      '<select id="vfSelCarattere" title="' + T('fmt.carattereParole','Carattere di queste parole') + '">' + opz + '</select>' +
      '<span class="vf-sep"></span>' +
      '<button data-cmd="meno" title="' + T('fmt.parolePiccole','Queste parole piu\' piccole') + '">A−</button>' +
      '<button data-cmd="piu"  title="' + T('fmt.paroleGrandi','Queste parole piu\' grandi') + '">A+</button>' +
      '<span class="vf-sep"></span>' +
      '<button data-cmd="pulisci" title="' + T('fmt.togliFormato','Togli il formato') + '">✕</button>';
    D.body.appendChild(barra);

    // il mousedown non deve portare via la selezione dal campo
    barra.addEventListener('mousedown', function (e) {
      if (e.target.tagName !== 'SELECT') e.preventDefault();
    });
    barra.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      e.preventDefault();
      if (b.dataset.cmd === 'pulisci') togliFormato();
      else if (b.dataset.cmd === 'meno') cambiaMisura(-1);
      else if (b.dataset.cmd === 'piu') cambiaMisura(+1);
      else comando(b.dataset.cmd);
    });
    barra.querySelector('#vfSelCarattere').addEventListener('change', function (e) {
      mettiCarattere(e.target.value); e.target.value = '';
    });
    return barra;
  }

  function mostraBarra() {
    var el = campoAttivo();
    var s = window.getSelection();
    if (!el || !s || s.isCollapsed) { if (barra) barra.classList.remove('vf-su'); return; }
    var r = s.getRangeAt(0).getBoundingClientRect();
    if (!r || (!r.width && !r.height)) { if (barra) barra.classList.remove('vf-su'); return; }
    var b = creaBarra();
    b.classList.add('vf-su');
    var larg = b.offsetWidth || 260, alt = b.offsetHeight || 36;
    var x = Math.max(8, Math.min(r.left + r.width / 2 - larg / 2, window.innerWidth - larg - 8));
    var y = r.top - alt - 8;
    if (y < 8) y = r.bottom + 8;           // se sopra non ci sta, va sotto
    b.style.left = Math.round(x) + 'px';
    b.style.top = Math.round(y) + 'px';
  }

  /* ====================================================================
     APPLICARE IL FORMATO ALLA SELEZIONE
     execCommand e' deprecato sul web aperto, ma qui il motore e' il nostro
     (Electron) e non cambia sotto i piedi. styleWithCSS spento: cosi' esce
     <b>, <i>, <u> — tag puliti, quelli della lista ammessa.
     ==================================================================== */
  var TAG_DI = { bold: 'b', italic: 'i', underline: 'u' };

  function comando(cmd) {
    var el = campoAttivo(); if (!el) return;
    if (scrivibile(el)) {
      try { D.execCommand('styleWithCSS', false, false); } catch (e) {}
      try { D.execCommand(cmd, false, null); } catch (e) {}
    } else {
      if (!avvolgi(TAG_DI[cmd] || 'b', '')) return;
      ripulisci(el);
    }
    ricorda(el);
    mostraBarra();
  }

  function mettiCarattere(id) {
    if (!id) return;
    var el = campoAttivo(); if (!el) return;
    var s = window.getSelection();
    if (!s || s.isCollapsed) return;
    var r = s.getRangeAt(0);
    var span = D.createElement('span');
    span.className = 'vf-' + id;
    try {
      span.appendChild(r.extractContents());
      r.insertNode(span);
      // si rimette la selezione su quello che si e' appena marcato
      var nr = D.createRange(); nr.selectNodeContents(span);
      s.removeAllRanges(); s.addRange(nr);
    } catch (e) { return; }
    ripulisci(el);
    ricorda(el);
    mostraBarra();
  }

  /* PAROLE PIU' GRANDI O PIU' PICCOLE
     Chiesto da Vince il 09/10: «magari i nomi delle giocatrici li voglio un
     po' piu' grandi». E' lo stesso meccanismo del carattere: uno span con
     una classe. La misura e' in percentuale, cioe' RELATIVA a quella del
     foglio: cosi' segue anche il - e il + del foglio intero, e il foglio
     che si adatta da solo continua a tornare. */
  function misuraDi(el) {
    while (el && el.classList) {
      for (var i = 0; i < MISURE.length; i++) if (el.classList.contains('vfdim-' + i)) return { el: el, i: i };
      if (el.getAttribute && el.getAttribute('contenteditable') === 'true') break;
      el = el.parentNode;
    }
    return null;
  }

  function cambiaMisura(verso) {
    var campo = campoAttivo(); if (!campo) return;
    var s = window.getSelection();
    if (!s || !s.rangeCount || s.isCollapsed) return;
    var r = s.getRangeAt(0);

    /* se la selezione sta gia' dentro uno span di misura, si sposta quello
       invece di annidarne un altro dentro l'altro */
    var gia = misuraDi(r.commonAncestorContainer);
    if (gia && gia.el.textContent === r.toString()) {
      var n = Math.max(0, Math.min(MISURE.length - 1, gia.i + verso));
      MISURE.forEach(function (_, k) { gia.el.classList.remove('vfdim-' + k); });
      if (n !== MISURA_BASE) gia.el.classList.add('vfdim-' + n);
      else if (!gia.el.className.trim()) {
        while (gia.el.firstChild) gia.el.parentNode.insertBefore(gia.el.firstChild, gia.el);
        gia.el.parentNode.removeChild(gia.el);
      }
      ricorda(campo); mostraBarra(); return;
    }

    var n2 = Math.max(0, Math.min(MISURE.length - 1, MISURA_BASE + verso));
    if (n2 === MISURA_BASE) return;
    var span = D.createElement('span');
    span.className = 'vfdim-' + n2;
    try {
      span.appendChild(r.extractContents());
      r.insertNode(span);
      var nr = D.createRange(); nr.selectNodeContents(span);
      s.removeAllRanges(); s.addRange(nr);
    } catch (e) { return; }
    ripulisci(campo);
    ricorda(campo);
    mostraBarra();
  }

  function togliFormato() {
    var el = campoAttivo(); if (!el) return;
    try { D.execCommand('removeFormat', false, null); } catch (e) {}
    var s = window.getSelection();
    if (s && s.rangeCount && !s.isCollapsed) {
      // via anche gli span del carattere, che removeFormat non tocca
      var tmp = D.createElement('div');
      tmp.appendChild(s.getRangeAt(0).cloneContents());
      Array.prototype.forEach.call(tmp.querySelectorAll('span'), function (sp) {
        while (sp.firstChild) sp.parentNode.insertBefore(sp.firstChild, sp);
        sp.parentNode.removeChild(sp);
      });
      var r = s.getRangeAt(0); r.deleteContents();
      var frag = D.createDocumentFragment();
      while (tmp.firstChild) frag.appendChild(tmp.firstChild);
      r.insertNode(frag);
    }
    ricorda(el);
    mostraBarra();
  }

  /* ====================================================================
     SCRIVERE COMODI
     Una relazione sono decine di caselle: se per ognuna devi staccare la
     mano dalla tastiera, il foglio non lo compila nessuno.
     ==================================================================== */
  function vaiA(el, avanti) {
    var tutti = campi();
    var i = tutti.indexOf(el);
    if (i < 0) return false;
    var j = i + (avanti ? 1 : -1);
    if (j < 0 || j >= tutti.length) return false;
    var p = tutti[j];
    p.focus();
    try {
      var r = D.createRange(); r.selectNodeContents(p);
      var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
    } catch (e) {}
    if (p.scrollIntoView) p.scrollIntoView({ block: 'nearest' });
    return true;
  }

  /* un riquadro da piu' righe: li' l'Invio va a capo, non porta avanti */
  function piuRighe(el) {
    return el.classList.contains('pb-extra-body') ||
           (el.getBoundingClientRect().height > 44);
  }

  function tasti(e) {
    var el = dentroAlFoglio(e.target);
    if (!el) return;

    if (e.key === 'Tab') { if (vaiA(el, !e.shiftKey)) e.preventDefault(); return; }

    if (e.key === 'Enter' && !e.shiftKey && !piuRighe(el)) {
      e.preventDefault();
      if (!vaiA(el, true)) el.blur();
      return;
    }

    if (e.key === 'Escape') { e.preventDefault(); el.blur(); if (barra) barra.classList.remove('vf-su'); return; }

    if (e.metaKey || e.ctrlKey) {
      var k = (e.key || '').toLowerCase();
      if (k === 'b') { e.preventDefault(); comando('bold'); }
      else if (k === 'i') { e.preventDefault(); comando('italic'); }
      else if (k === 'u') { e.preventDefault(); comando('underline'); }
    }
  }

  /* L'incolla: entra il testo e il formato ammesso, nient'altro. Serve a non
     sfasciare il foglio con un incolla da Word, e a poter incollare le note
     dello scouting senza ripulirle a mano. */
  function incolla(e) {
    var el = dentroAlFoglio(e.target);
    if (!el) return;
    e.preventDefault();
    var dt = e.clipboardData;
    var html = dt && dt.getData('text/html');
    var tmp = D.createElement('div');
    if (html) { tmp.innerHTML = html; ripulisci(tmp); }
    else { tmp.textContent = (dt && dt.getData('text/plain')) || ''; }
    var frag = D.createDocumentFragment();
    while (tmp.firstChild) frag.appendChild(tmp.firstChild);
    var s = window.getSelection();
    if (s && s.rangeCount) {
      var r = s.getRangeAt(0); r.deleteContents(); r.insertNode(frag); r.collapse(false);
      s.removeAllRanges(); s.addRange(r);
    }
    ricorda(el);
  }

  /* ====================================================================
     I COMANDI DEL FOGLIO INTERO, in cima all'anteprima
     ==================================================================== */
  function comandiInCima() {
    var tb = D.querySelector('.print-preview-toolbar .row');
    if (!tb || D.getElementById('vfBaseFont')) return;
    var box = D.createElement('div');
    box.className = 'vf-base';
    box.innerHTML =
      '<span><b>' + T('fmt.foglio','Foglio') + '</b></span>' +
      '<select id="vfBaseFont" title="' + T('fmt.carattereFoglio','Carattere di tutto il foglio') + '">' +
        '<option value="">' + T('fmt.carattereCome',"carattere com'e' adesso") + '</option>' +
        CARATTERI.map(function (c) { return '<option value="' + c.id + '">' + c.nome + '</option>'; }).join('') +
      '</select>' +
      '<button id="vfMeno" title="' + T('fmt.foglioMeno','Testo del foglio piu\' piccolo — cambia la stampa') + '">−</button>' +
      '<button id="vfPiu"  title="' + T('fmt.foglioPiu','Testo del foglio piu\' grande — cambia la stampa') + '">+</button>' +
      '<span class="vf-sep2"></span>' +
      '<span><b>' + T('fmt.vista','Zoom') + '</b></span>' +
      '<button id="vfVistaMeno" title="' + T('fmt.vistaMeno','Guarda piu\' da lontano — la stampa non cambia') + '">−</button>' +
      '<span id="vfVistaOra">100%</span>' +
      '<button id="vfVistaPiu"  title="' + T('fmt.vistaPiu','Guarda piu\' da vicino — la stampa non cambia') + '">+</button>';
    tb.insertBefore(box, tb.firstChild);
    D.getElementById('vfBaseFont').addEventListener('change', function (e) { scriviBase('font', e.target.value); });
    D.getElementById('vfMeno').addEventListener('click', function () {
      scriviBase('corpo', Math.max(0, corpoOra() - 1));
    });
    D.getElementById('vfPiu').addEventListener('click', function () {
      scriviBase('corpo', Math.min(SCATTI.length - 1, corpoOra() + 1));
    });
    D.getElementById('vfVistaMeno').addEventListener('click', function () { vista(-1); });
    D.getElementById('vfVistaPiu').addEventListener('click', function () { vista(+1); });
  }

  /* SPOSTARE IL FOGLIO TENENDO PREMUTO (9 ottobre, chiesto da Vince:
     «cliccando sopra e tenendo premuto potrei spostare»).
     Il foglio e' scrivibile, quindi trascinare SOPRA UN TESTO deve continuare
     a selezionare le parole, se no non si puo' piu' marcare niente. Percio' il
     trascinamento parte solo dal fondo — il grigio attorno e dentro al foglio
     — e non dalle caselle. Col tasto centrale invece parte sempre, anche sul
     testo, perche' li' non c'e' nessun dubbio su cosa si voleva fare. */
  function scatola() { return D.querySelector('.print-preview-box'); }

  function trascinaAccendi() {
    var box = scatola(); if (!box || box._vfDrag) return;
    box._vfDrag = true;
    var premuto = false, x0 = 0, y0 = 0, sx = 0, sy = 0;

    box.addEventListener('mousedown', function (e) {
      if (VISTA[vistaOra] <= 1) return;                   // niente da spostare
      if (e.button !== 0 && e.button !== 1) return;
      if (e.button === 0) {
        var t = e.target;
        if (t && t.closest && (t.closest('[contenteditable="true"]') ||
                               t.closest('#vfBarra') || t.closest('.vf-base'))) return;
      }
      premuto = true;
      x0 = e.clientX; y0 = e.clientY; sx = box.scrollLeft; sy = box.scrollTop;
      box.classList.add('vf-trascino');
      e.preventDefault();
    });

    D.addEventListener('mousemove', function (e) {
      if (!premuto) return;
      box.scrollLeft = sx - (e.clientX - x0);
      box.scrollTop  = sy - (e.clientY - y0);
      e.preventDefault();
    });

    D.addEventListener('mouseup', function () {
      if (!premuto) return;
      premuto = false;
      box.classList.remove('vf-trascino');
    });
  }

  function vista(verso) {
    vistaOra = Math.max(0, Math.min(VISTA.length - 1, vistaOra + verso));
    applicaVista();
  }
  function applicaVista() {
    var c = D.getElementById('printPreviewContent');
    if (!c) return;
    var z = VISTA[vistaOra];
    c.style.transform = '';
    c.style.zoom = (z === 1) ? '' : z;
    c.classList.toggle('vf-zoomato', z > 1);
    var box = scatola();
    if (box) box.classList.toggle('vf-trascinabile', z > 1);
    var e = D.getElementById('vfVistaOra');
    if (e) e.textContent = Math.round(z * 100) + '%';
  }

  /* ====================================================================
     ACCENSIONE
     Si aggancia una volta sola, al contenitore dell'anteprima: cosi' prende
     anche le caselle che nascono dopo, senza riagganciare niente.
     ==================================================================== */
  var acceso = false;
  function accendi() {
    if (acceso) return;
    var c = D.getElementById('printPreviewContent');
    if (!c) return;
    acceso = true;
    stile();
    c.addEventListener('keydown', tasti, true);
    c.addEventListener('paste', incolla, true);
    c.addEventListener('input', function (e) {
      var el = dentroAlFoglio(e.target);
      if (el) { clearTimeout(el._vfT); el._vfT = setTimeout(function () { ricorda(el); }, 400); }
    }, true);
    D.addEventListener('selectionchange', function () {
      if (!D.getElementById('printPreviewOverlay').classList.contains('show')) return;
      mostraBarra();
    });
    D.addEventListener('mousedown', function (e) {
      if (barra && !barra.contains(e.target)) barra.classList.remove('vf-su');
    }, true);
  }

  /* La chiama openPrintPreview dopo aver messo dentro le pagine. */
  window.vfFoglioPronto = function () {
    try {
      accendi();
      stile();
      agganciaAdattatori();
      trascinaAccendi();
      comandiInCima();
      numera();
      rimetti();
      applicaBase();
    } catch (e) {
      // se qualcosa qui dentro va storto, il foglio deve restare quello di
      // sempre: si scrive in console e si va avanti.
      console.warn('[formato-fogli]', e);
    }
  };

  window.vfCaratteri = CARATTERI;   // per le prove
})();
