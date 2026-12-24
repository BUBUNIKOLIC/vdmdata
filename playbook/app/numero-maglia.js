/* ======================================================================
 * IL NUMERO SULLA MAGLIA — 4 dicembre 2026
 *
 * Vince: «insisti sul numero», «sul busto delle giocatrici», «ma infatti
 * da un modello open source non possiamo costruirci noi un modello di
 * riconoscimento dei numeri e delle linee?».
 *
 * Si': questo file non indovina piu' niente a mano. Usa due programmi
 * aperti, tutti e due dentro al pacchetto, nessuno dei due va in rete:
 *   - opencv.js  (BSD)      -> la soglia locale, che e' la parte difficile
 *   - tesseract.js (Apache) -> legge le cifre
 * Stanno in src/renderer/ocr e si servono dallo schema vdm-ocr (vedi
 * main.js: da file:// Tesseract non riesce a tirarsi giu' il suo operaio).
 *
 * PERCHE' SERVE LA SOGLIA LOCALE, con i numeri sotto.
 * Il primo tentativo cercava il nero con una soglia sola su tutto il
 * fotogramma (max(R,G,B) < 170). Sul primo piano di GULBE al secondo 112
 * l'ombra della maglia faceva da ponte: le due cifre e mezzo busto
 * diventavano UN pezzo solo di 340x228 punti, 20.700 pixel. Niente da
 * leggere. Con adaptiveThreshold di opencv (gaussiana, blocco 61, C 15)
 * lo stesso «10» viene fuori pulito, e Tesseract lo legge: 82 su 100.
 *
 * COSA RIESCE A FARE DAVVERO, misurato sui 10 canestri della Lettonia nel
 * primo quarto di Lettonia-Italia (17/11): **3 su 10**.
 *   112,5 -> 10 (Gulbe, 82)    996 -> 13 (74)    1017 -> 13 (73)
 * Gli altri sette non escono, e il motivo e' questo, guardato fotogramma
 * per fotogramma:
 *   1. sui primi piani le cifre sono VUOTE dentro (contorno scuro, interno
 *      bianco): Tesseract e' allenato su lettere piene;
 *   2. quando la giocatrice e' piegata il numero si impila in diagonale —
 *      al secondo 186,5 i due 3 di LAKSA stanno uno sopra l'altro, e
 *      nessuna rotazione fra -50 e +50 gradi li rimette in riga;
 *   3. di spalle a mezza distanza l'ombra del tessuto taglia i tratti.
 * Quindi: una clip senza nome e' normale, e non si inventa. Vince:
 * «ovviamente potrebbe esserci qualche clip senza nome e va bene uguale».
 *
 * LE DUE GUARDIE CHE IMPEDISCONO DI SCRIVERE UN NOME SBAGLIATO:
 *   - si tengono solo i numeri di DUE cifre. I numeri di una cifra sola
 *     uscivano a raffica dalla spazzatura: con la soglia a 70 il «4» di
 *     Paula Strautmane e' comparso su 4 canestri su 5, sempre falso;
 *   - il numero deve stare nella rosa vera della squadra. Delle 100
 *     combinazioni a due cifre, la Lettonia ne ha 13.
 * ====================================================================== */
(function () {
  'use strict';

  const BASE = 'vdm-ocr://ocr/';
  const SOGLIA_FIDUCIA = 60;      // sotto questo Tesseract sta tirando a indovinare
  const BLOCCO = 61, COSTANTE = 15;   // adaptiveThreshold: misurati a mano sul filmato
  const ANELLO_BIANCO = 0.6;      // quanto bianco deve esserci intorno: e' la maglia

  /* QUANTO DEVE ESSERE GRANDE IL NUMERO. Vince, 4/12: «il primo piano».
   * La regia stacca sul primo piano di chi ha segnato subito dopo il
   * canestro, e li' il numero si legge come su un cartello. Misurato sui
   * sette canestri veri del 1o quarto Lettonia-Italia: i due numeri
   * GIUSTI avevano la casella alta 222 e 102 pixel su 1080; i cinque
   * SBAGLIATI 22, 27, 28, 31 e 32. Fra 32 e 102 c'e' un buco di tre
   * volte: la soglia sta in mezzo, non su un filo di lama. */
  const ALTEZZA_MINIMA = 0.07;    // frazione dell'altezza del fotogramma

  let cvPronto = null, operaio = null, avvio = null;

  function carica(src) {
    return new Promise((ok, no) => {
      const s = document.createElement('script');
      s.src = src; s.onload = ok; s.onerror = () => no(new Error('non si carica: ' + src));
      document.head.appendChild(s);
    });
  }

  async function prepara() {
    if (avvio) return avvio;
    avvio = (async () => {
      if (typeof cv === 'undefined') await carica(BASE + 'opencv.js');
      await new Promise((ok, no) => {
        if (cv && cv.Mat) return ok();
        if (cv && typeof cv.then === 'function') {
          return cv.then(function () { ok(); }, function (e) { no(e); });
        }
        cv.onRuntimeInitialized = ok;
      });
      cvPronto = true;
      if (typeof Tesseract === 'undefined') await carica(BASE + 'tesseract.min.js');
      operaio = await Tesseract.createWorker('eng', 1, {
        workerPath: BASE + 'worker.min.js',
        corePath: BASE,
        langPath: BASE.replace(/\/$/, ''),
        gzip: false,
        cacheMethod: 'none'
      });
      await operaio.setParameters({
        tessedit_char_whitelist: '0123456789',
        tessedit_pageseg_mode: '8'          // una parola sola: e' un numero, non una frase
      });
      return true;
    })();
    return avvio;
  }

  /* ---------------------------------------------------------------- */

  const tela = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  let grande = null;

  function fotogramma(v) {
    const W = v.videoWidth, H = v.videoHeight;
    if (!grande || grande.width !== W || grande.height !== H) grande = tela(W, H);
    grande.getContext('2d').drawImage(v, 0, 0, W, H);
    return grande;
  }

  // la soglia locale: nero sul bianco, qualunque sia l'ombra sopra la maglia
  function sogliaLocale(src, Y0, Y1) {
    const W = src.width, H = Y1 - Y0;
    const dentro = tela(W, H);
    dentro.getContext('2d').putImageData(src.getContext('2d').getImageData(0, Y0, W, H), 0, 0);
    const m = cv.imread(dentro), g = new cv.Mat(), b = new cv.Mat();
    cv.cvtColor(m, g, cv.COLOR_RGBA2GRAY);
    cv.adaptiveThreshold(g, b, 255, cv.ADAPTIVE_THRESH_GAUSSIAN_C, cv.THRESH_BINARY, BLOCCO, COSTANTE);
    const fuori = tela(W, H);
    cv.imshow(fuori, b);
    m.delete(); g.delete(); b.delete();
    return fuori;
  }

  /* I posti dove PUO' esserci un numero: pezzi scuri di forma giusta, con
   * del bianco tutt'intorno. Il bianco e' la maglia della Lettonia: senza
   * quella prova il campo e' pieno di macchie che sembrano cifre. */
  function proposte(src, sog, Y0, Y1) {
    const W = src.width, H = Y1 - Y0;
    const bd = sog.getContext('2d').getImageData(0, 0, W, H).data;
    const od = src.getContext('2d').getImageData(0, Y0, W, H).data;
    const ink = new Uint8Array(W * H), chiaro = new Uint8Array(W * H);
    for (let i = 0; i < W * H; i++) {
      ink[i] = bd[i * 4] < 128 ? 1 : 0;
      const R = od[i * 4], G = od[i * 4 + 1], B = od[i * 4 + 2];
      const mx = Math.max(R, G, B), mn = Math.min(R, G, B);
      chiaro[i] = (mx >= 170 && mx - mn < 75) ? 1 : 0;
    }
    const alto = Math.round(H * 0.46);   // una cifra non e' piu' alta di mezza fascia
    const visto = new Uint8Array(W * H), cif = [];
    for (let i = 0; i < W * H; i++) {
      if (!ink[i] || visto[i]) continue;
      const pila = [i]; visto[i] = 1;
      let x0 = W, y0 = H, x1 = -1, y1 = -1, n = 0;
      while (pila.length) {
        const p = pila.pop(), px = p % W, py = (p - px) / W; n++;
        if (px < x0) x0 = px; if (px > x1) x1 = px;
        if (py < y0) y0 = py; if (py > y1) y1 = py;
        if (px + 1 < W && ink[p + 1] && !visto[p + 1]) { visto[p + 1] = 1; pila.push(p + 1); }
        if (px > 0 && ink[p - 1] && !visto[p - 1]) { visto[p - 1] = 1; pila.push(p - 1); }
        if (py + 1 < H && ink[p + W] && !visto[p + W]) { visto[p + W] = 1; pila.push(p + W); }
        if (py > 0 && ink[p - W] && !visto[p - W]) { visto[p - W] = 1; pila.push(p - W); }
      }
      const w = x1 - x0 + 1, h = y1 - y0 + 1;
      if (h < 16 || h > alto || n < 40) continue;
      const prop = w / h; if (prop < 0.14 || prop > 1.3) continue;
      const m = Math.max(4, Math.round(h * 0.14));
      let tot = 0, bia = 0;
      for (let xx = x0 - m; xx <= x1 + m; xx++) for (const yy of [y0 - m, y1 + m]) {
        if (xx < 0 || yy < 0 || xx >= W || yy >= H) continue; tot++; bia += chiaro[yy * W + xx];
      }
      for (let yy = y0 - m; yy <= y1 + m; yy++) for (const xx of [x0 - m, x1 + m]) {
        if (xx < 0 || yy < 0 || xx >= W || yy >= H) continue; tot++; bia += chiaro[yy * W + xx];
      }
      if (!tot || bia / tot < ANELLO_BIANCO) continue;
      cif.push({ x0, y0, w, h });
    }
    // due cifre di fianco fanno un numero; una sola si prova lo stesso,
    // perche' spesso l'ombra le unisce in un pezzo solo (il 33 di Laksa)
    cif.sort((a, b) => a.x0 - b.x0);
    const prese = new Set(), box = [];
    for (let i = 0; i < cif.length; i++) {
      if (prese.has(i)) continue;
      const a = cif[i]; let acc = null;
      for (let j = 0; j < cif.length; j++) {
        if (j === i || prese.has(j)) continue;
        const b = cif[j]; if (b.x0 <= a.x0) continue;
        const gap = b.x0 - (a.x0 + a.w);
        if (gap < -3 || gap > a.h * 0.8) continue;
        if (Math.abs(a.y0 - b.y0) > a.h * 0.35) continue;
        const r = a.h / b.h; if (r > 1.5 || r < 0.67) continue;
        acc = b; prese.add(j); break;
      }
      prese.add(i);
      const X = a.x0;
      const Y = acc ? Math.min(a.y0, acc.y0) : a.y0;
      const X1 = acc ? Math.max(a.x0 + a.w, acc.x0 + acc.w) : a.x0 + a.w;
      const Y1b = acc ? Math.max(a.y0 + a.h, acc.y0 + acc.h) : a.y0 + a.h;
      box.push({ X, Y: Y + Y0, W: X1 - X, H: Y1b - Y, bY: Y });
    }
    return box;
  }

  async function leggiBox(sog, b) {
    const m = Math.round(b.H * 0.14);
    // il margine conta: a 0,12 dell'altezza il 13 usciva a 93 su 100, a
    // 0,25 spariva — col bordo largo entrano le pieghe della maglia
    const k = Math.min(5, Math.max(1.4, 190 / b.H)), pad = 40;
    const c = tela(Math.round((b.W + 2 * m) * k) + pad * 2, Math.round((b.H + 2 * m) * k) + pad * 2);
    const g = c.getContext('2d');
    g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height);
    g.imageSmoothingEnabled = true;
    g.drawImage(sog, b.X - m, b.bY - m, b.W + 2 * m, b.H + 2 * m, pad, pad, c.width - 2 * pad, c.height - 2 * pad);
    const r = await operaio.recognize(c);
    return { n: String(r.data.text || '').replace(/\D/g, ''), c: Math.round(r.data.confidence || 0) };
  }

  /* ===== IL FERRO, per legare il numero a chi segna ======================
   * Arancione acceso nella meta' alta: le stesse soglie del riconoscitore
   * del lato (dal-primo-taglio.js), ma qui serve anche la Y. Torna il
   * centro del ferro in coordinate 0..1, oppure null se non e' inquadrato.
   * ====================================================================== */
  let telaFerro = null;
  function ferro(v) {
    const W = 480, H = 270;
    if (!telaFerro) telaFerro = tela(W, H);
    const ctx = telaFerro.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(v, 0, 0, v.videoWidth, v.videoHeight, 0, 0, W, H);
    const d = ctx.getImageData(0, 0, W, Math.floor(H / 2)).data;
    let n = 0, sx = 0, sy = 0;
    for (let i = 0; i < d.length; i += 4) {
      const R = d[i], G = d[i + 1], B = d[i + 2];
      if (R > 140 && R - G > 55 && G > B + 15 && B < 110 && G < 170) {
        const p = i / 4; n++; sx += p % W; sy += Math.floor(p / W);
      }
    }
    return n > 40 ? { x: (sx / n) / W, y: (sy / n) / H } : null;
  }

  /* ===== IL TABELLONE DICE CHE CANESTRO E' ===============================
   * Vince, 4/12: «un sistema misto di riconoscimento, senza appesantire».
   * Il tabellone l'app lo legge gia' per tagliare: qui si spreme ancora un
   * po' e dice QUANTI PUNTI vale il canestro e SE IL CRONOMETRO E' FERMO.
   * Serve perche' chi segna non sta sempre nello stesso posto:
   *   - tiro libero: e' da solo in lunetta, sull'asse del ferro;
   *   - due punti: e' sotto il ferro;
   *   - da tre: e' LONTANO dal ferro, e la regola dei due punti lo
   *     escluderebbe proprio.
   * ====================================================================== */
  const CRON_FERMO = 40;     // pixel che cambiano nel riquadro in un secondo

  function riquadro(v, b) {
    const sx = v.videoWidth / 1920, sy = v.videoHeight / 1080;
    return { x: Math.round(b.x * sx), y: Math.round(b.y * sy),
             w: Math.round(b.w * sx), h: Math.round(b.h * sy) };
  }

  // la maschera del bianco acceso dentro un riquadro del tabellone
  function inchiostro(v, b) {
    const B = riquadro(v, b);
    const c = tela(v.videoWidth, v.videoHeight);
    c.getContext('2d').drawImage(v, 0, 0);
    const d = c.getContext('2d').getImageData(B.x, B.y, B.w, B.h).data;
    const m = new Uint8Array(B.w * B.h);
    for (let i = 0; i < m.length; i++) {
      if (d[i * 4] > 150 && d[i * 4 + 1] > 150 && d[i * 4 + 2] > 150) m[i] = 1;
    }
    return { m, W: B.w, H: B.h };
  }

  /* Il punteggio, UNA CIFRA ALLA VOLTA. Tutto insieme Tesseract sbagliava:
   * l'11 del 4:40 non lo leggeva proprio e il 2 e l'8 nemmeno (7 su 10).
   * Cifra per cifra: 10 su 10 giusti, fiducia fra 27 e 96. */
  async function punteggio(v, tab, lato) {
    const { m, W, H } = inchiostro(v, tab[lato]);
    const visto = new Uint8Array(W * H), comp = [];
    for (let i = 0; i < W * H; i++) {
      if (!m[i] || visto[i]) continue;
      const pila = [i]; visto[i] = 1;
      let x0 = W, y0 = H, x1 = -1, y1 = -1, n = 0;
      while (pila.length) {
        const p = pila.pop(), px = p % W, py = (p - px) / W; n++;
        if (px < x0) x0 = px; if (px > x1) x1 = px;
        if (py < y0) y0 = py; if (py > y1) y1 = py;
        if (px + 1 < W && m[p + 1] && !visto[p + 1]) { visto[p + 1] = 1; pila.push(p + 1); }
        if (px > 0 && m[p - 1] && !visto[p - 1]) { visto[p - 1] = 1; pila.push(p - 1); }
        if (py + 1 < H && m[p + W] && !visto[p + W]) { visto[p + W] = 1; pila.push(p + W); }
        if (py > 0 && m[p - W] && !visto[p - W]) { visto[p - W] = 1; pila.push(p - W); }
      }
      if (y1 - y0 + 1 < H * 0.35 || n < 20) continue;
      comp.push({ x0, y0, w: x1 - x0 + 1, h: y1 - y0 + 1 });
    }
    if (!comp.length || comp.length > 3) return null;
    comp.sort((a, b) => a.x0 - b.x0);
    let testo = '';
    for (const q of comp) {
      const k = Math.max(3, Math.round(170 / q.h)), P = 50;
      const c = tela(q.w * k + P * 2, q.h * k + P * 2);
      const g = c.getContext('2d');
      g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height);
      const t2 = tela(q.w, q.h);
      const im = t2.getContext('2d').createImageData(q.w, q.h);
      for (let yy = 0; yy < q.h; yy++) for (let xx = 0; xx < q.w; xx++) {
        const on = m[(yy + q.y0) * W + (xx + q.x0)], j = (yy * q.w + xx) * 4;
        im.data[j] = im.data[j + 1] = im.data[j + 2] = on ? 0 : 255; im.data[j + 3] = 255;
      }
      t2.getContext('2d').putImageData(im, 0, 0);
      g.imageSmoothingEnabled = true;
      g.drawImage(t2, 0, 0, q.w, q.h, P, P, q.w * k, q.h * k);
      const r = await leggiBox(c, { X: P, bY: P, W: q.w * k, H: q.h * k });
      if (r.n.length !== 1) return null;
      testo += r.n;
    }
    return parseInt(testo, 10);
  }

  /* Che canestro e': { punti, libero }. Misurato sui 10 del 1o quarto
   * Lettonia-Italia. Il cronometro fermo si vede benissimo: nei tiri
   * liberi e nel fallo cambiavano 6, 17 e 6 pixel in un secondo, nel
   * gioco vivo da 85 a 231. */
  async function tipoDiCanestro(v, tab, lato, istante) {
    if (!tab || !tab[lato] || !tab.cron) return { punti: 2, libero: false };
    await vaiA(v, Math.max(0, istante - 0.2));
    const a = inchiostro(v, tab.cron).m;
    await vaiA(v, istante + 0.8);
    const b = inchiostro(v, tab.cron).m;
    let dif = 0;
    for (let i = 0; i < a.length && i < b.length; i++) if (a[i] !== b[i]) dif++;
    const libero = dif < CRON_FERMO;
    await vaiA(v, Math.max(0, istante - 3));
    const prima = await punteggio(v, tab, lato);
    await vaiA(v, istante + 1.5);
    const dopo = await punteggio(v, tab, lato);
    const punti = (prima !== null && dopo !== null && dopo > prima) ? dopo - prima : null;
    return { punti: punti === null ? 2 : punti, libero, letto: punti !== null };
  }

  function vaiA(v, t) {
    return new Promise((ok) => {
      const f = () => { v.removeEventListener('seeked', f); setTimeout(ok, 110); };
      v.addEventListener('seeked', f);
      v.currentTime = t;
    });
  }

  /* IL LAVORO: dato l'istante esatto del canestro, chi l'ha segnato.
   * Il replay NON si guarda: Vince, «no il replay non lo considerare». */
  async function leggiNumero(v, istante, rosa, avanti, tab, lato, tipoGia) {
    await prepara();
    const buoni = new Set((rosa || []).map(String).filter((n) => n.length === 2));
    if (!buoni.size) return null;
    const Y0 = Math.round(v.videoHeight * 0.185), Y1 = Math.round(v.videoHeight * 0.87);
    const minima = v.videoHeight * ALTEZZA_MINIMA;

    const tipo = tipoGia || await tipoDiCanestro(v, tab, lato, istante);
    /* TEMPO FERMO E TIRI LIBERI SI SCARTANO A PRESCINDERE. Vince, 4/12.
     * Sul tiro libero la regia non stacca sul tiratore: al 5:58 inquadrava
     * la #35 mentre tirava Gulbe #10. */
    if (tipo.libero) return null;

    /* LA FINESTRA: da sei secondi prima a due dopo. Il primo piano di chi
     * ha segnato cade dentro questo arco — al 9:07 a -0,75 secondi dal
     * cambio di punteggio, all'1:25 a +0,25. */
    const trovati = [];
    for (let t = istante - 6; t <= istante + 2; t += 0.25) {
      if (t < 0) continue;
      await vaiA(v, +t.toFixed(2));
      const src = fotogramma(v);
      const sog = sogliaLocale(src, Y0, Y1);
      for (const b of proposte(src, sog, Y0, Y1)) {
        if (b.H < minima) continue;            // non e' un primo piano: si salta
        const r = await leggiBox(sog, b);
        if (r.n.length !== 2 || r.c < SOGLIA_FIDUCIA || !buoni.has(r.n)) continue;
        trovati.push({ n: r.n, c: r.c, h: b.H });
      }
      if (avanti) avanti(t);
    }
    if (!trovati.length) return null;

    /* VINCE LA CASELLA PIU' GRANDE: e' la giocatrice che la regia sta
     * inquadrando, cioe' quella che ha segnato. Non il ferro — nel primo
     * piano il canestro NON si vede proprio, e quella che chiamavamo
     * posizione del ferro erano il pubblico, il legno delle tribune e la
     * palla (al 9:07 la macchia arancione piu' grande era di 4 pixel). */
    trovati.sort((a, b) => b.h - a.h || b.c - a.c);
    const vince = trovati[0];
    return { numero: vince.n, volte: trovati.filter((x) => x.n === vince.n).length,
             fiducia: vince.c, altezza: vince.h, punti: tipo.punti };
  }

  window.NUMEROMAGLIA = { prepara, leggiNumero, sogliaLocale, proposte, tipoDiCanestro };
  /* I due programmi si accendono appena la pagina e' in piedi, non al primo
   * canestro: la prima volta ci mettono una ventina di secondi (dieci mega
   * di opencv, il wasm di Tesseract e i quattro mega della lingua). Se si
   * aspetta il canestro, la barra resta ferma e sembra piantata. */
  if (window.requestIdleCallback) requestIdleCallback(function () { prepara().catch(function () {}); }, { timeout: 8000 });
  else setTimeout(function () { prepara().catch(function () {}); }, 4000);
})();
