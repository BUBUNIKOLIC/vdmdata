(function(){
  if (document.getElementById("vdmLavagna")) return;
  var s = document.createElement("style"); s.id = "vdmStile"; s.textContent = "/* La lavagna del motore VDM dentro Italbasket Woman.\n   Tavolozza di VDM (quella del basket e del calcio), campo blu notte come la\n   \"hitech\" di Italbasket. Tutto sotto vl-: gli stili di Italbasket non entrano. */\n:root{\n  /* il campo come il playbook di carta */\n  --erba:#FFFFFF; --riga:#222831; --contorno:#1B1B1B; --numero:#12151C;\n  --casa:#2F6FD0; --avversario:#B23A34; --palla:#D9691C;\n  /* le azioni: quattro colori e basta (18/09) */\n  --taglio:#1F5FD6; --palleggio:#1E9E4A; --passaggio:#E3A600; --blocco:#D62828;\n  /* la finestra con i colori di Italbasket */\n  --vl-bg:#FFFFFF; --vl-panel:#F3F6FC; --vl-panel2:#FFFFFF; --vl-border:#D3DCEC;\n  --vl-text:#13213D; --vl-muted:#5E6E8C; --vl-accento:#1F6FEB; --vl-accento2:#1858C4;\n  --vl-glow:0 0 0 3px rgba(31,111,235,.18);\n}\nhtml.vl-aperta, html.vl-aperta body{overflow:hidden}\n#vdmLavagna[hidden]{display:none!important}\n.vl-overlay{\n  position:fixed;inset:0;z-index:100000;background:rgba(10,24,60,.55);\n  display:flex;align-items:stretch;justify-content:center;padding:14px;\n  font:14px/1.5 -apple-system,BlinkMacSystemFont,\"Segoe UI\",Roboto,Arial,sans-serif;color:var(--vl-text);\n  -webkit-font-smoothing:antialiased;text-align:left;letter-spacing:normal;text-transform:none;\n}\n.vl-overlay *, .vl-anteprima *{box-sizing:border-box}\n.vl-overlay [hidden], .vl-anteprima [hidden]{display:none!important}\n.vl-finestra{\n  width:min(1180px,100%);display:flex;flex-direction:column;min-height:0;\n  background:var(--vl-bg);border:1px solid var(--vl-border);border-radius:16px;overflow:hidden;\n  box-shadow:0 30px 80px rgba(10,24,60,.35);\n}\n.vl-testata{\n  display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:11px 16px;\n  background:#fff;\n  border-bottom:2px solid transparent;border-image:linear-gradient(90deg,#1F6FEB,#E7B457) 1;\n}\n.vl-marchio{font-size:12px;font-weight:800;letter-spacing:.08em;color:var(--vl-text);white-space:nowrap}\n.vl-marchio b{color:var(--vl-accento)}\n.vl-cancelletto{color:var(--vl-accento);font-weight:800;font-size:20px;margin-left:6px}\n.vl-overlay input, .vl-overlay select, .vl-overlay textarea{\n  font:inherit;color:var(--vl-text);background:var(--vl-bg);border:1px solid var(--vl-border);\n  border-radius:7px;padding:6px 9px;font-size:12.5px;margin:0;box-shadow:none;height:auto;width:auto;\n}\n.vl-overlay input:focus, .vl-overlay select:focus, .vl-overlay textarea:focus{outline:none;border-color:var(--vl-accento);box-shadow:var(--vl-glow)}\n.vl-overlay input[type=checkbox]{padding:0;accent-color:var(--vl-accento)}\n.vl-nome{font-size:17px!important;font-weight:800;flex:1 1 220px;min-width:160px;padding:6px 10px!important}\n.vl-campo-testo{max-width:220px}\n.vl-destra{margin-left:auto;display:flex;gap:8px}\n.vl-corpo{padding:14px 16px 20px;overflow:auto;min-height:0}\n\n.vl-btn{\n  background:var(--vl-panel2);border:1px solid var(--vl-border);border-radius:8px;\n  padding:7px 13px;cursor:pointer;font:700 12.5px/1.3 -apple-system,BlinkMacSystemFont,\"Segoe UI\",Roboto,Arial,sans-serif;\n  color:var(--vl-text);transition:border-color .15s, box-shadow .15s;white-space:nowrap;margin:0;\n  text-transform:none;letter-spacing:normal;\n}\n.vl-btn:hover:not(:disabled){border-color:var(--vl-accento);box-shadow:var(--vl-glow)}\n.vl-btn:disabled{opacity:.42;cursor:default}\n.vl-btn.vl-primario{background:var(--vl-accento);border-color:var(--vl-accento);color:#fff}\n.vl-btn.vl-primario:hover:not(:disabled){background:var(--vl-accento2)}\n.vl-btn.vl-piccolo{padding:5px 10px;font-size:12px}\n.vl-btn.vl-pericolo:hover:not(:disabled){border-color:#ef4444;box-shadow:0 0 0 1px rgba(239,68,68,.45)}\n.vl-btn.vl-attivo, .vl-btn[aria-pressed=\"true\"]{border-color:var(--vl-accento);color:var(--vl-accento);box-shadow:var(--vl-glow)}\n.vl-btn.vl-primario[aria-pressed=\"true\"]{color:#fff}\n\n.vl-barra{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:0 0 10px}\n.vl-opz{display:flex;align-items:center;gap:5px;font-size:12.5px;color:var(--vl-muted);margin:0;font-weight:400}\n.vl-sep{width:1px;height:22px;background:var(--vl-border);margin:0 4px}\n.vl-stato{font-size:12px;color:var(--vl-muted);margin-left:auto;font-variant-numeric:tabular-nums}\n\n.vl-avviso{\n  margin:0 0 12px;padding:9px 12px;font-size:12.5px;color:var(--vl-text);line-height:1.5;\n  background:rgba(255,201,64,.08);border:1px solid rgba(255,201,64,.45);border-radius:10px;\n}\n.vl-avviso strong{color:#FFC940}\n.vl-guida{\n  display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:0 0 10px;padding:8px 12px;\n  font-size:12.5px;background:rgba(31,111,235,.07);border:1px dashed var(--vl-accento);border-radius:10px;\n}\n.vl-guida strong{color:var(--vl-accento)}\n.vl-guida .vl-btn:first-of-type{margin-left:auto}\n.vl-pannello{\n  display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:0 0 10px;padding:9px 12px;\n  background:var(--vl-panel);border:1px solid var(--vl-accento);border-radius:10px;\n}\n.vl-titolo{font-size:10.5px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--vl-accento)}\n.vl-gruppo{display:flex;gap:4px;align-items:center}\n.vl-dove{font-size:11.5px;color:var(--vl-muted)}\n.vl-pannello input{min-width:190px;flex:1 1 190px}\n.vl-pannello input.vl-corto{min-width:0;flex:0 0 64px;width:64px;text-align:center;font-weight:800}\n.vl-pannello textarea{min-width:240px;flex:2 1 260px;resize:vertical;font-family:inherit}\n.vl-colore{width:22px;height:22px;border-radius:6px;border:2px solid var(--vl-border);cursor:pointer;padding:0;margin:0}\n.vl-colore[aria-pressed=\"true\"]{border-color:#fff;box-shadow:0 0 0 2px var(--vl-accento)}\n\n.vl-cornice{position:relative;margin:0 0 12px}\n/* ---- IL PALAZZETTO (rifatto l'8/12) ----\n * Vince, mettendo accanto il filmato di HoopScholar: «cosi' era troppo\n * maccheronico», «luci e spalti», «migliorare i dettagli».\n * Cosa c'e' nel suo riferimento e non c'era qui: i seggiolini si vedono\n * UNO PER UNO, in file che si rimpiccioliscono salendo; le luci non sono\n * barre accese ma un chiarore diffuso; e dietro agli spalti c'e' il buio,\n * non un grigio uniforme. Le file sono quattro strati, ognuno col suo\n * passo: piu' in alto (lontano) i seggiolini sono piu' stretti. */\n/* ---- IL PALAZZETTO (rifatto l'8/12, secondo giro) ----\n * Guardata la fotografia del primo giro, Vince: i seggiolini sembravano un\n * codice a barre e il campo galleggiava nel nero. Due cose cambiate:\n *  - i seggiolini: meno contrasto fra seduta e fuga (erano #39445E su\n *    #131A26, cioe' bianco su nero in piccolo), file piu' basse e un velo\n *    di sfocatura, che e' quello che fa la distanza;\n *  - sotto agli spalti non c'e' piu' il nero ma il pavimento del\n *    palazzetto, che schiarisce avvicinandosi al campo: cosi' il parquet\n *    appoggia su qualcosa invece di stare per aria. */\n/* ---- IL PALAZZETTO (8/12, terzo giro) ----\n * Vince: «gli spalti a bordo campo che poi giro il campo». Il campo si\n * gira (Ruota), il palazzetto no: la tribuna sta attorno alla finestra, e\n * gli spalti ci devono stare su TRE lati, non solo in fondo - se no\n * girando il campo ci si ritrova a bordo campo col vuoto di fianco.\n * Le file sono bande che si rimpiccioliscono con la distanza; ai lati\n * corrono in verticale. */\n.vl-cornice.in-prospettiva{\n  overflow:hidden;border-radius:12px;border:1px solid var(--vl-border);\n  /* ---- IL PALAZZETTO ----\n     8/12: provato a far girare la tribuna insieme al campo (quattro\n     tribune alzate sul piano del campo). Girava, ma la tribuna dal lato\n     della telecamera finiva sotto al campo e Vince ha detto di\n     rimetterle com'erano. Quindi: la tribuna sta attorno alla FINESTRA e\n     non gira. Le file sono bande che si rimpiccioliscono con la\n     distanza; ai lati corrono in diagonale, come girando l'angolo. */\n  /* 20/12/2026: i seggiolini non stanno piu' qui. Vince: «cosi' sembra\n     una quinta dietro ed e' fissa», «le tribune ruotano», «spettatori di\n     fianco al campo, un blocco unico col campo». La tribuna adesso si\n     disegna sulla tela, in prospettiva, attaccata al campo - se restasse\n     anche questa si vedrebbero due palazzetti, uno fermo e uno che gira.\n     Qui resta il buio in alto, il chiarore delle luci e il pavimento\n     della sala, che non girano perche' non hanno un verso. */\n  background:\n    radial-gradient(150% 120% at 50% 86%, rgba(255,240,214,.12) 0%, rgba(255,240,214,.03) 38%, rgba(0,0,0,0) 66%),\n    linear-gradient(to bottom,\n      #06080C 0%, #0A0E15 6%, #0C1017 14%,\n      #0E121A 30%, #0C1016 56%, #090C12 78%, #06080C 100%);\n}\n/* LE LUCI: un chiarore, non barre accese. */\n.vl-cornice.in-prospettiva::before{\n  content:'';position:absolute;left:0;right:0;top:0;height:34%;z-index:0;pointer-events:none;\n  background:\n    radial-gradient(120% 90% at 50% 112%, rgba(255,243,219,.28) 0%, rgba(255,243,219,.09) 42%, rgba(255,243,219,0) 72%),\n    repeating-linear-gradient(to right, rgba(0,0,0,0) 0 9%, rgba(255,244,216,.11) 10.5% 13.5%, rgba(0,0,0,0) 15% 24%);\n  filter:blur(15px);\n}\n.vl-cornice.in-prospettiva::after{\n  content:'';position:absolute;left:0;right:0;top:1.6%;height:.8%;z-index:0;pointer-events:none;\n  background:repeating-linear-gradient(to right, rgba(0,0,0,0) 0 9.4%, rgba(246,250,255,.7) 10.4% 13.2%, rgba(0,0,0,0) 14.2% 24%);\n  filter:blur(.7px) drop-shadow(0 3px 14px rgba(226,238,255,.45));\n}\n.vl-cornice.in-prospettiva .palco{position:relative;z-index:1}\n/* gli omini stanno su una tela a parte: sopra al campo, non dietro */\n.vl-cornice.in-prospettiva canvas.pedine-in-piedi{z-index:2}\n/* il foglio bianco del campo sparisce: attorno si vede il palazzetto */\n.vl-cornice.in-prospettiva svg.vl-campo{background:transparent}\n.vl-cornice.in-prospettiva .area-verniciata{fill:#2E68C8;fill-opacity:.5}\n.vl-palco{margin:0}\nsvg.vl-campo{width:100%;height:auto;display:block;border:1px solid var(--vl-border);border-radius:12px;\n  touch-action:none;user-select:none;-webkit-user-select:none;max-height:64vh;background:var(--erba)}\n.vl-cornice.in-prospettiva svg.vl-campo{border:0;border-radius:4px}\nsvg.vl-campo .pedina{cursor:grab}\nsvg.vl-campo .pedina.trascino{cursor:grabbing}\nsvg.vl-campo .zona{cursor:move}\nsvg.vl-campo .maniglia{cursor:nwse-resize}\nsvg.vl-campo .linea, svg.vl-campo .evidenza, svg.vl-campo .misura{cursor:pointer}\nsvg.vl-campo .scritta{cursor:move}\nsvg.vl-campo .scritta[data-attaccata=\"1\"]{cursor:pointer}\nsvg.vl-campo .maniglia-capo{cursor:grab}\nsvg.vl-campo.modo-zona, svg.vl-campo.modo-zona .zona, svg.vl-campo.modo-zona .pedina,\nsvg.vl-campo.modo-misura, svg.vl-campo.modo-misura .pedina{cursor:crosshair}\nsvg.vl-campo.modo-scritta{cursor:text}\nsvg.vl-campo.modo-scritta .pedina, svg.vl-campo.modo-linea .pedina{cursor:copy}\nsvg.vl-campo.modo-posa, svg.vl-campo.modo-posa .pedina{cursor:copy}\nsvg.vl-campo-piccolo{max-height:none;border-radius:8px;touch-action:auto}\n.vl-anteprima svg.vl-campo .pedina{cursor:default}\n\n.vl-cartello{\n  position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;\n  gap:14px;padding:6% 10%;text-align:center;border-radius:12px;\n  background:rgba(255,255,255,.97);border:1px solid var(--vl-border);\n}\n.vl-cartello-titolo{font-size:clamp(22px,3.4vw,42px);font-weight:800;color:var(--vl-text);line-height:1.15}\n.vl-cartello-testo{font-size:clamp(14px,1.6vw,19px);color:var(--vl-muted);line-height:1.55;white-space:pre-line;max-width:60ch}\n.vl-cartello-piccolo{gap:6px;padding:4% 6%;border-radius:8px}\n.vl-cartello-piccolo .vl-cartello-titolo{font-size:16px}\n.vl-cartello-piccolo .vl-cartello-testo{font-size:12px}\n\n.vl-fasi{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 10px}\n.vl-chip{display:flex;align-items:center;gap:6px;background:var(--vl-panel);border:1px solid var(--vl-border);border-radius:8px;padding:6px 9px;max-width:300px}\n.vl-chip.vl-on{border-color:var(--vl-accento);background:rgba(31,111,235,.08)}\n.vl-scegli{all:unset;cursor:pointer;font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--vl-text)}\n.vl-num{color:var(--vl-muted);font-variant-numeric:tabular-nums;font-size:11.5px}\n.vl-ha-cartello{color:var(--vl-accento);font-size:11px}\n.vl-elimina{all:unset;cursor:pointer;color:var(--vl-muted);padding:0 2px;font-size:15px}\n.vl-elimina:hover{color:var(--avversario)}\n.vl-riga-cartello{margin:0 0 12px}\n.vl-riga-cartello .vl-pannello{margin:0}\n\n.vl-azioni{gap:6px;padding:6px;background:var(--vl-panel);border:1px solid var(--vl-border);border-radius:11px}\n.vl-btn.vl-azione{display:flex;align-items:center;gap:7px;padding:7px 12px 7px 9px;font-size:13px}\n.vl-btn.vl-azione svg{width:34px;height:14px;flex:0 0 auto;color:var(--vl-muted)}\n.vl-btn.vl-azione[data-strumento=\"taglio\"] svg{color:var(--taglio)}\n.vl-btn.vl-azione[data-strumento=\"palleggio\"] svg{color:var(--palleggio)}\n.vl-btn.vl-azione[data-strumento=\"blocco\"] svg{color:var(--blocco)}\n.vl-btn.vl-azione[data-strumento=\"passaggio\"] svg, .vl-btn.vl-azione[data-strumento=\"tiro\"] svg{color:var(--passaggio)}\n.vl-btn.vl-azione.vl-attivo{background:rgba(31,111,235,.1)}\n.vl-btn.vl-azione.vl-attivo svg{color:var(--vl-accento)}\n.vl-barra-disegno .vl-btn{font-size:12px;padding:5px 10px}\nsvg.vl-campo.modo-taglio .pedina, svg.vl-campo.modo-palleggio .pedina, svg.vl-campo.modo-blocco .pedina{cursor:grab}\nsvg.vl-campo.modo-passaggio .pedina, svg.vl-campo.modo-tiro .pedina{cursor:pointer}\nsvg.vl-campo.modo-passaggio .pedina[data-lato=\"casa\"]:hover circle:first-child, svg.vl-campo.modo-tiro .pedina[data-lato=\"casa\"]:hover circle:first-child{fill:#FFD84D;fill-opacity:.45}\n.vl-aiuto{font-size:12px;color:var(--vl-muted);margin:6px 0 12px;max-width:95ch;line-height:1.55}\n.vl-aiuto b{color:var(--vl-text)}\n.vl-testi{display:grid;grid-template-columns:1fr 1fr;gap:10px}\n.vl-testi textarea{width:100%!important;resize:vertical;font-family:inherit}\n@media (max-width:700px){ .vl-testi{grid-template-columns:1fr} .vl-overlay{padding:0} .vl-finestra{border-radius:0} }\n\n.vl-modale-sfondo{position:fixed;inset:0;z-index:100001;display:none;align-items:center;justify-content:center;background:rgba(10,24,60,.45)}\n.vl-modale-sfondo.show{display:flex}\n.vl-modale{width:min(440px,calc(100vw - 40px));background:var(--vl-panel);border:1px solid var(--vl-border);border-radius:14px;padding:22px 22px 18px;box-shadow:0 30px 60px rgba(0,0,0,.5)}\n.vl-modale h3{margin:0 0 12px;font-size:16px;color:var(--vl-text)}\n.vl-modale p{margin:0 0 14px;color:var(--vl-muted);font-size:14px;line-height:1.55;white-space:pre-line}\n.vl-modale input{width:100%!important;padding:9px 11px!important;font-size:14px!important;margin-bottom:16px!important}\n.vl-azioni{display:flex;justify-content:flex-end;gap:8px}\n.vl-scelte{display:flex;flex-direction:column;gap:7px;margin:0 0 14px}\n\n/* ---- nella card del Playbook ---- */\n.vdm-anteprima{margin-bottom:8px}\n.vl-anteprima{background:var(--vl-bg);border:1px solid var(--vl-border);border-radius:10px;padding:6px;color:var(--vl-text);\n  font:13px/1.4 -apple-system,BlinkMacSystemFont,\"Segoe UI\",Roboto,Arial,sans-serif}\n.vl-anteprima .vl-cornice{margin:0}\n.vl-anteprima-barra{display:flex;align-items:center;gap:8px;padding:6px 2px 0}\n.vl-anteprima-stato{font-size:11.5px;color:var(--vl-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1 1 auto;min-width:0}\n.vl-anteprima-marchio{font-size:10px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--vl-accento);white-space:nowrap}\n.vl-anteprima .vl-btn{font-size:11.5px;padding:4px 9px}\n.btn.vdm-btn-nuovo{background:linear-gradient(90deg,#00b8d4,#2F80ED)!important;border-color:transparent!important;color:#fff!important}\n.btn.vdm-btn-principale{border-color:#00b8d4!important;color:#00829a!important}\nbody.cyborg-mode .btn.vdm-btn-principale{color:#00e5ff!important}\n\n/* Italbasket mette in maiuscolo campi e segnaposto e allinea le barre: qui no */\n.vl-overlay input, .vl-overlay select, .vl-overlay textarea, .vl-overlay option,\n.vl-overlay input::placeholder, .vl-overlay textarea::placeholder, .vl-overlay button, .vl-overlay label{\n  text-transform:none!important;letter-spacing:normal!important;font-family:-apple-system,BlinkMacSystemFont,\"Segoe UI\",Roboto,Arial,sans-serif!important;\n  background-image:none!important;\n}\n.vl-overlay .vl-barra, .vl-overlay .vl-azioni{justify-content:flex-start!important}\n.vl-anteprima button{text-transform:none!important;letter-spacing:normal!important;font-family:-apple-system,BlinkMacSystemFont,\"Segoe UI\",Roboto,Arial,sans-serif!important}\n\n/* ruotare il campo in 3D */\n.vl-giro{ display:inline-flex !important; align-items:center; gap:4px; }\n.vl-giro[hidden]{ display:none !important; }\n.vl-giro input[type=range]{ width:110px; }\n.vl-alza input[type=range]{ width:86px; }\n.vl-alza .vl-dove{ min-width:30px; text-align:right; font-variant-numeric:tabular-nums; }\n.vl-mini{ padding:2px 7px !important; min-width:0 !important; font-size:13px !important; }\n\n/* Il «Playbook animato 3D» dentro VDM Basketball Coach. Tutto sotto vdm3d-:\n   gli stili dell'app non cambiano. */\n.vdm3d-testa{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:6px}\n.vdm3d-testa h2{margin:0}\n.vdm3d-spiega{margin:0 0 12px}\n.vdm3d-vuoto{padding:18px;border:1px dashed rgba(127,140,160,.5);border-radius:10px;text-align:center;opacity:.85}\n.vdm3d-griglia{display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:14px}\n.vdm3d-gioco{border:1px solid rgba(127,140,160,.35);border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:8px}\n.vdm3d-nome{font-size:14px;line-height:1.3}\n.vdm3d-info{font-size:11px;opacity:.7}\n.vdm3d-tag{font-size:11px;font-weight:700;padding:1px 6px;border-radius:6px;white-space:nowrap}\n.vdm3d-att{background:rgba(31,111,235,.14);color:#1F6FEB}\n.vdm3d-dif{background:rgba(214,40,40,.14);color:#D62828}\n.vdm3d-bottoni{display:flex;gap:6px;flex-wrap:wrap}\n.btn.vdm3d-vai,.btn.vdm3d-anima{background:linear-gradient(90deg,#00b8d4,#2F80ED)!important;border-color:transparent!important;color:#fff!important}\n/* nella lavagna di VDM Basketball la squadra e' gia' quella aperta */\n#vdmLavagna #vlSquadra{display:none!important}\n";
  document.head.appendChild(s);
  var d = document.createElement("div"); d.innerHTML = "\n<div id=\"vdmLavagna\" class=\"vl-overlay\" hidden>\n  <div class=\"vl-finestra\" role=\"dialog\" aria-label=\"Gioco animato\">\n    <header class=\"vl-testata\">\n      <span class=\"vl-marchio\">VDM <b>MOTORE</b></span>\n      <span class=\"vl-cancelletto\">#</span>\n      <input id=\"vlNome\" class=\"vl-nome\" placeholder=\"# PLAY\" maxlength=\"80\">\n      <select id=\"vlSezione\" class=\"vl-campo-testo\" title=\"Sezione del playbook\"></select>\n      <input id=\"vlSquadra\" class=\"vl-campo-testo\" list=\"vlSquadre\" placeholder=\"Squadra (opzionale)\" maxlength=\"60\">\n      <datalist id=\"vlSquadre\"></datalist>\n      <div class=\"vl-destra\">\n        <button type=\"button\" id=\"vlChiudi\" class=\"vl-btn\">Chiudi</button>\n        <button type=\"button\" id=\"vlSalva\" class=\"vl-btn vl-primario\">💾 Salva nel playbook</button>\n      </div>\n    </header>\n\n    <div class=\"vl-corpo\">\n      <div id=\"vlAvvisoConvertito\" class=\"vl-avviso\" hidden data-tr-html>\n        <strong>Ricostruito dal disegno originale.</strong>\n        Le posizioni vengono dallo schema disegnato a mano, i movimenti dalle frecce:\n        controlla le fasi e sistema quello che non torna, poi salva.\n        Il disegno originale resta: si puo' sempre tornare indietro dalla card.\n      </div>\n\n      <div class=\"vl-barra\">\n        <button type=\"button\" id=\"vlPlay\" class=\"vl-btn vl-primario\">▶ Riproduci</button>\n        <button type=\"button\" id=\"vlAggiungiFase\" class=\"vl-btn\" title=\"Il tempo dopo parte da dove sono arrivate\">Tempo dopo ▸</button>\n        <button type=\"button\" id=\"vlVideo\" class=\"vl-btn\">🎥 Video</button>\n        <label class=\"vl-opz\">Velocità\n          <select id=\"vlVelocita\">\n            <option value=\"3800\">Lenta</option>\n            <option value=\"2600\" selected>Normale</option>\n            <option value=\"1700\">Veloce</option>\n          </select>\n        </label>\n        <label class=\"vl-opz\"><input type=\"checkbox\" id=\"vlCiclo\"> ciclo</label>\n        <span class=\"vl-sep\"></span>\n        <label class=\"vl-opz\">Campo\n          <select id=\"vlModo\">\n            <option value=\"mezzo\">Metà campo</option>\n            <option value=\"intero\">Campo intero</option>\n          </select>\n        </label>\n        <label class=\"vl-opz\">Vista\n          <select id=\"vlVista\">\n            <option value=\"0\">Dall'alto</option>\n            <option value=\"40\">3D</option>\n            <option value=\"58\">3D forte</option>\n          </select>\n        </label>\n        <label class=\"vl-opz vl-giro vl-alza\" id=\"vlAltezzaBox\" title=\"Alza o abbassa la telecamera\">Altezza\n          <input type=\"range\" id=\"vlAltezzaVista\" min=\"0\" max=\"72\" step=\"2\" value=\"0\">\n          <span id=\"vlAltezzaNum\" class=\"vl-dove\">0°</span>\n        </label>\n        <label class=\"vl-opz vl-giro\" id=\"vlGiroBox\" hidden title=\"Gira il campo per guardarlo da un altro lato\">Ruota\n          <button type=\"button\" class=\"vl-btn vl-mini\" id=\"vlGiroSx\" title=\"Gira a sinistra\">⟲</button>\n          <input type=\"range\" id=\"vlGiroVista\" min=\"-180\" max=\"180\" step=\"5\" value=\"0\">\n          <button type=\"button\" class=\"vl-btn vl-mini\" id=\"vlGiroDx\" title=\"Gira a destra\">⟳</button>\n          <button type=\"button\" class=\"vl-btn vl-mini\" id=\"vlGiroZero\" title=\"Torna di fronte\">↺ 0°</button>\n        </label>\n        <label class=\"vl-opz\"><input type=\"checkbox\" id=\"vlDifesa\"> difesa</label>\n        <label class=\"vl-opz\" title=\"Spostando una giocatrice, si sposta anche nelle fasi dopo dove non l'hai ancora mossa\"><input type=\"checkbox\" id=\"vlPropaga\" checked> propaga</label>\n        <span id=\"vlStato\" class=\"vl-stato\"></span>\n      </div>\n\n      <div class=\"vl-barra vl-azioni\" id=\"vlAzioni\" role=\"toolbar\" aria-label=\"Azioni\">\n        <button type=\"button\" class=\"vl-btn vl-azione\" data-strumento=\"normale\" title=\"Sposta giocatrici e palla (Esc)\">\n          <svg viewBox=\"0 0 34 14\" aria-hidden=\"true\"><path d=\"M17 1v12M11 7h12M17 1l-2.5 2.5M17 1l2.5 2.5M17 13l-2.5-2.5M17 13l2.5-2.5M11 7l2.5-2.5M11 7l2.5 2.5M23 7l-2.5-2.5M23 7l-2.5 2.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\"/></svg>\n          Sposta</button>\n        <button type=\"button\" class=\"vl-btn vl-azione\" data-strumento=\"taglio\" title=\"Taglio: trascina la giocatrice dove taglia\">\n          <svg viewBox=\"0 0 34 14\" aria-hidden=\"true\"><line x1=\"2\" y1=\"7\" x2=\"25\" y2=\"7\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M23 2.5L32 7l-9 4.5z\" fill=\"currentColor\"/></svg>\n          Taglio</button>\n        <button type=\"button\" class=\"vl-btn vl-azione\" data-strumento=\"palleggio\" title=\"Palleggio: trascina chi ha la palla\">\n          <svg viewBox=\"0 0 34 14\" aria-hidden=\"true\"><polyline points=\"2,7 5,3 9,11 13,3 17,11 21,3 24,7\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M23 2.5L32 7l-9 4.5z\" fill=\"currentColor\"/></svg>\n          Palleggio</button>\n        <button type=\"button\" class=\"vl-btn vl-azione\" data-strumento=\"blocco\" title=\"Blocco: trascina chi va a bloccare, oppure clicca chi blocca da ferma\">\n          <svg viewBox=\"0 0 34 14\" aria-hidden=\"true\"><line x1=\"2\" y1=\"7\" x2=\"29\" y2=\"7\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"30\" y1=\"1\" x2=\"30\" y2=\"13\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></svg>\n          Blocco</button>\n        <button type=\"button\" class=\"vl-btn vl-azione\" data-strumento=\"passaggio\" title=\"Passaggio: clicca chi riceve la palla (più clic = più passaggi)\">\n          <svg viewBox=\"0 0 34 14\" aria-hidden=\"true\"><line x1=\"2\" y1=\"7\" x2=\"25\" y2=\"7\" stroke=\"currentColor\" stroke-width=\"2\" stroke-dasharray=\"3.5 2.5\"/><path d=\"M23 2.5L32 7l-9 4.5z\" fill=\"currentColor\"/></svg>\n          Passaggio</button>\n        <button type=\"button\" class=\"vl-btn vl-azione\" data-strumento=\"palla\" title=\"Palla: clic su un numero per cerchiarlo (ha la palla)\">\n          <svg viewBox=\"0 0 34 14\" aria-hidden=\"true\"><circle cx=\"17\" cy=\"7\" r=\"6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><text x=\"17\" y=\"10.5\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"800\" fill=\"currentColor\">1</text></svg>\n          Palla</button>\n        <button type=\"button\" class=\"vl-btn vl-azione\" data-strumento=\"tiro\" title=\"Tiro: clicca chi tira\">\n          <svg viewBox=\"0 0 34 14\" aria-hidden=\"true\"><line x1=\"2\" y1=\"7\" x2=\"20\" y2=\"7\" stroke=\"currentColor\" stroke-width=\"2\" stroke-dasharray=\"3.5 2.5\"/><circle cx=\"27\" cy=\"7\" r=\"5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><path d=\"M22 7h10M27 2v10\" stroke=\"currentColor\" stroke-width=\"1\"/></svg>\n          Tiro</button>\n        <button type=\"button\" class=\"vl-btn vl-azione\" data-strumento=\"gomma\" title=\"Gomma: clic su una giocatrice per togliere le sue azioni in questo tempo\">\n          <svg viewBox=\"0 0 34 14\" aria-hidden=\"true\"><path d=\"M10 11 L18 3 L24 9 L18 13 H12 Z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linejoin=\"round\"/><line x1=\"14\" y1=\"7\" x2=\"20\" y2=\"13\" stroke=\"currentColor\" stroke-width=\"1.4\"/></svg>\n          Gomma</button>\n      </div>\n\n      <div class=\"vl-barra vl-barra-disegno\">\n        <button type=\"button\" id=\"vlStrumentoZona\" class=\"vl-btn vl-strumento\" title=\"Trascina sul campo per disegnare una zona\">▭ Zona</button>\n        <button type=\"button\" id=\"vlStrumentoLinea\" class=\"vl-btn vl-strumento\" title=\"Unisci giocatrici con una linea\">╱ Linea</button>\n        <button type=\"button\" id=\"vlStrumentoEvidenza\" class=\"vl-btn vl-strumento\" title=\"Evidenzia una o più giocatrici\">◎ Evidenzia</button>\n        <button type=\"button\" id=\"vlStrumentoScritta\" class=\"vl-btn vl-strumento\" title=\"Scritta sul campo o sopra una giocatrice\">T Scritta</button>\n        <button type=\"button\" id=\"vlStrumentoMisura\" class=\"vl-btn vl-strumento\" title=\"Distanza in metri\">↔ Misura</button>\n        <select id=\"vlAggiungi\" class=\"vl-select\" title=\"Aggiungi sul campo\">\n          <option value=\"\">+ Aggiungi…</option>\n        </select>\n        <button type=\"button\" id=\"vlAnnulla\" class=\"vl-btn\" title=\"Annulla (⌘Z)\">↶ Annulla</button>\n      </div>\n\n      <div id=\"vlGuida\" class=\"vl-guida\" hidden>\n        <span id=\"vlGuidaTesto\"></span>\n        <button type=\"button\" id=\"vlFineScelta\" class=\"vl-btn vl-piccolo\">Fine</button>\n        <button type=\"button\" id=\"vlAnnullaScelta\" class=\"vl-btn vl-piccolo\">Annulla</button>\n      </div>\n\n      <div id=\"vlAvvisoPartenza\" class=\"vl-pannello\" hidden>\n        <span class=\"vl-titolo\">Passaggio nella partenza?</span>\n        <span class=\"vl-dove\">La fase 1 è la posizione di partenza: se questo è il primo passaggio, va in una fase nuova.</span>\n        <button type=\"button\" id=\"vlPassaggioInFaseNuova\" class=\"vl-btn vl-piccolo vl-primario\">Fallo diventare un passaggio</button>\n        <button type=\"button\" id=\"vlLasciaPartenza\" class=\"vl-btn vl-piccolo\">Va bene così</button>\n      </div>\n\n      <div id=\"vlPannelloOggetto\" class=\"vl-pannello\" hidden>\n        <span class=\"vl-titolo\" id=\"vlTitoloOggetto\">Giocatrice</span>\n        <input id=\"vlNumeroOggetto\" class=\"vl-corto\" placeholder=\"n.\" maxlength=\"3\" title=\"Numero o sigla (es. 4, X2)\">\n        <button type=\"button\" id=\"vlDaiPalla\" class=\"vl-btn vl-piccolo\" title=\"All'inizio di questo tempo la palla ce l'ha lei\">◯ Dai la palla</button>\n        <label class=\"vl-opz\" id=\"vlRigaAzione\">Azione in questa fase\n          <select id=\"vlAzione\">\n            <option value=\"\">automatica</option>\n            <option value=\"taglio\">taglio</option>\n            <option value=\"palleggio\">palleggio</option>\n            <option value=\"blocco\">blocco</option>\n          </select>\n        </label>\n        <button type=\"button\" id=\"vlTogliTappe\" class=\"vl-btn vl-piccolo\">Togli i passaggi intermedi</button>\n        <label class=\"vl-opz vl-giro vl-alza\" id=\"vlVersoBox\" title=\"Dove guarda: 0° verso il canestro\">Verso\n          <input type=\"range\" id=\"vlVersoOggetto\" min=\"0\" max=\"350\" step=\"10\" value=\"0\">\n          <span id=\"vlVersoNum\" class=\"vl-dove\">auto</span>\n          <button type=\"button\" id=\"vlVersoAuto\" class=\"vl-btn vl-mini\" title=\"Torna a girarsi da solo\">auto</button>\n        </label>\n        <button type=\"button\" id=\"vlRuotaOggetto\" class=\"vl-btn vl-piccolo\">↻ Ruota</button>\n        <button type=\"button\" id=\"vlTogliOggetto\" class=\"vl-btn vl-piccolo\">Togli da questa fase in poi</button>\n        <button type=\"button\" id=\"vlEliminaOggetto\" class=\"vl-btn vl-piccolo vl-pericolo\">Elimina da tutte le fasi</button>\n      </div>\n\n      <div id=\"vlPannelloZona\" class=\"vl-pannello\" hidden>\n        <span class=\"vl-titolo\">Zona</span>\n        <span class=\"vl-gruppo\" id=\"vlStiliZona\">\n          <button type=\"button\" class=\"vl-btn vl-piccolo\" data-stile=\"piena\">Piena</button>\n          <button type=\"button\" class=\"vl-btn vl-piccolo\" data-stile=\"rigata\">Rigata</button>\n          <button type=\"button\" class=\"vl-btn vl-piccolo\" data-stile=\"contorno\">Contorno</button>\n        </span>\n        <span class=\"vl-gruppo\" id=\"vlColoriZona\"></span>\n        <input id=\"vlEtichettaZona\" placeholder=\"Etichetta (es. Lato debole)\" maxlength=\"40\">\n        <button type=\"button\" id=\"vlTogliZona\" class=\"vl-btn vl-piccolo\">Togli da questa fase in poi</button>\n        <button type=\"button\" id=\"vlEliminaZona\" class=\"vl-btn vl-piccolo vl-pericolo\">Elimina</button>\n      </div>\n\n      <div id=\"vlPannelloLinea\" class=\"vl-pannello\" hidden>\n        <span class=\"vl-titolo\">Linea</span>\n        <span class=\"vl-gruppo\" id=\"vlStiliLinea\">\n          <button type=\"button\" class=\"vl-btn vl-piccolo\" data-stile=\"continua\">Continua</button>\n          <button type=\"button\" class=\"vl-btn vl-piccolo\" data-stile=\"tratteggiata\">Tratteggiata</button>\n        </span>\n        <span class=\"vl-gruppo\" id=\"vlColoriLinea\"></span>\n        <label class=\"vl-opz\"><input type=\"checkbox\" id=\"vlChiusaLinea\"> forma chiusa</label>\n        <button type=\"button\" id=\"vlTogliLinea\" class=\"vl-btn vl-piccolo\">Togli da questa fase in poi</button>\n        <button type=\"button\" id=\"vlEliminaLinea\" class=\"vl-btn vl-piccolo vl-pericolo\">Elimina</button>\n      </div>\n\n      <div id=\"vlPannelloEvidenza\" class=\"vl-pannello\" hidden>\n        <span class=\"vl-titolo\">Evidenza</span>\n        <span class=\"vl-gruppo\" id=\"vlStiliEvidenza\">\n          <button type=\"button\" class=\"vl-btn vl-piccolo\" data-stile=\"anello\">Anello</button>\n          <button type=\"button\" class=\"vl-btn vl-piccolo\" data-stile=\"luce\">Luce</button>\n          <button type=\"button\" class=\"vl-btn vl-piccolo\" data-stile=\"quadrato\">Quadrato</button>\n          <button type=\"button\" class=\"vl-btn vl-piccolo\" data-stile=\"ellisse\">Ellisse</button>\n        </span>\n        <span class=\"vl-gruppo\" id=\"vlColoriEvidenza\"></span>\n        <button type=\"button\" id=\"vlTogliEvidenza\" class=\"vl-btn vl-piccolo\">Togli da questa fase in poi</button>\n        <button type=\"button\" id=\"vlEliminaEvidenza\" class=\"vl-btn vl-piccolo vl-pericolo\">Elimina</button>\n      </div>\n\n      <div id=\"vlPannelloScritta\" class=\"vl-pannello\" hidden>\n        <span class=\"vl-titolo\">Scritta</span>\n        <input id=\"vlTestoScritta\" placeholder=\"Testo\" maxlength=\"60\">\n        <span class=\"vl-gruppo\" id=\"vlStiliScritta\">\n          <button type=\"button\" class=\"vl-btn vl-piccolo\" data-stile=\"fumetto\">Fumetto</button>\n          <button type=\"button\" class=\"vl-btn vl-piccolo\" data-stile=\"grande\">Grande</button>\n          <button type=\"button\" class=\"vl-btn vl-piccolo\" data-stile=\"semplice\">Semplice</button>\n        </span>\n        <span class=\"vl-gruppo\" id=\"vlColoriScritta\"></span>\n        <span class=\"vl-dove\" id=\"vlDoveScritta\"></span>\n        <button type=\"button\" id=\"vlTogliScritta\" class=\"vl-btn vl-piccolo\">Togli da questa fase in poi</button>\n        <button type=\"button\" id=\"vlEliminaScritta\" class=\"vl-btn vl-piccolo vl-pericolo\">Elimina</button>\n      </div>\n\n      <div id=\"vlPannelloMisura\" class=\"vl-pannello\" hidden>\n        <span class=\"vl-titolo\">Misura</span>\n        <span class=\"vl-dove\" id=\"vlInfoMisura\"></span>\n        <input id=\"vlTestoMisura\" placeholder=\"Nota (es. distanza fra le linee)\" maxlength=\"40\">\n        <span class=\"vl-gruppo\" id=\"vlStiliMisura\">\n          <button type=\"button\" class=\"vl-btn vl-piccolo\" data-stile=\"continua\">Continua</button>\n          <button type=\"button\" class=\"vl-btn vl-piccolo\" data-stile=\"tratteggiata\">Tratteggiata</button>\n        </span>\n        <span class=\"vl-gruppo\" id=\"vlColoriMisura\"></span>\n        <button type=\"button\" id=\"vlTogliMisura\" class=\"vl-btn vl-piccolo\">Togli da questa fase in poi</button>\n        <button type=\"button\" id=\"vlEliminaMisura\" class=\"vl-btn vl-piccolo vl-pericolo\">Elimina</button>\n      </div>\n\n      <div class=\"vl-cornice cornice-campo\">\n        <div class=\"palco vl-palco\"><svg id=\"vlCampo\" class=\"vl-campo\"></svg></div>\n        <div id=\"vlCartello\" class=\"vl-cartello\" hidden>\n          <div id=\"vlCartelloTitolo\" class=\"vl-cartello-titolo\"></div>\n          <div id=\"vlCartelloTesto\" class=\"vl-cartello-testo\"></div>\n        </div>\n      </div>\n\n      <div id=\"vlFasi\" class=\"vl-fasi\"></div>\n\n      <div class=\"vl-riga-cartello\">\n        <button type=\"button\" id=\"vlAggiungiCartello\" class=\"vl-btn vl-piccolo\">▣ Aggiungi un cartello prima di questa fase</button>\n        <div id=\"vlPannelloCartello\" class=\"vl-pannello\" hidden>\n          <span class=\"vl-titolo\" id=\"vlTitoloPannelloCartello\">Cartello</span>\n          <input id=\"vlCartelloTitoloInput\" placeholder=\"Titolo (es. Pick and roll centrale)\" maxlength=\"60\">\n          <textarea id=\"vlCartelloTestoInput\" rows=\"2\" placeholder=\"Cosa guardare in questa fase\" maxlength=\"300\"></textarea>\n          <button type=\"button\" id=\"vlAnteprimaCartello\" class=\"vl-btn vl-piccolo\">Anteprima</button>\n          <button type=\"button\" id=\"vlTogliCartello\" class=\"vl-btn vl-piccolo vl-pericolo\">Togli</button>\n        </div>\n      </div>\n\n      <p class=\"vl-aiuto\" data-tr-html>\n        Come sul playbook: le giocatrici stanno dove partono e sopra disegni i simboli. Il <b>numero cerchiato</b> ha la palla:\n        può palleggiare o passare. Le altre tagliano o bloccano. Dai simboli il motore ricava dove arrivano e lo anima,\n        col ritmo del gioco: prima il blocco, poi chi lo usa, poi il passaggio.\n        <b>Tempo dopo ▸</b> riparte da dove sono arrivate. <b>Sposta</b> sistema le posizioni di partenza.\n        Spazio riproduce, ← → cambiano tempo, ⌘Z annulla, Esc torna a Sposta.\n      </p>\n\n      <div class=\"vl-testi\">\n        <textarea id=\"vlDescrizione\" rows=\"2\" placeholder=\"Descrizione\"></textarea>\n        <textarea id=\"vlNote\" rows=\"2\" placeholder=\"Note\"></textarea>\n      </div>\n    </div>\n  </div>\n\n  <div id=\"finestra\" class=\"vl-modale-sfondo\">\n    <div class=\"vl-modale\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"finestraTitolo\">\n      <h3 id=\"finestraTitolo\"></h3>\n      <p id=\"finestraMessaggio\"></p>\n      <input id=\"finestraCampo\" type=\"text\" autocomplete=\"off\">\n      <div id=\"finestraScelte\" class=\"vl-scelte\" hidden></div>\n      <div class=\"vl-azioni\">\n        <button type=\"button\" id=\"finestraAnnulla\" class=\"vl-btn\">Annulla</button>\n        <button type=\"button\" id=\"finestraOk\" class=\"vl-btn vl-primario\">OK</button>\n      </div>\n    </div>\n  </div>\n</div>\n";
  while (d.firstChild) document.body.appendChild(d.firstChild);
})();
/* Motore VDM — Playbook animato 3D per VDM Basketball Coach. Generato da strumenti/inietta-vdm-basket.js (VDM SOCCER COACH) il 2026-09-18. Non modificare qui: i sorgenti stanno in VDM SOCCER COACH. */
(function(){
"use strict";
/* ---- src/renderer/core/id.js ---- */
const __vdm_src_renderer_core_id_js = (function(){
/* Identificatori stabili. I numeri di maglia cambiano a stagione in corso:
   se un diagramma dicesse "il 7", cambiare il 7 rovinerebbe duecento
   diagrammi. Qui ogni cosa ha un id che non cambia mai. */
function id(prefisso){
  return prefisso + '_' + Math.random().toString(36).slice(2, 8) +
         Date.now().toString(36).slice(-4);
}

return { id };
})();
/* ---- src/renderer/core/modello.js ---- */
const __vdm_src_renderer_core_modello_js = (function(){
/* Il modello dei dati. Neutro rispetto allo sport: riceve il modulo sport
 * e non sa altro.
 *
 * Come nel basket, il lavoro e' organizzato in Lega -> Squadra -> sezioni.
 * Un file .vdmcalcio contiene tutto il lavoro: le leghe, le loro squadre,
 * e per ogni squadra rosa, modulo e playbook. */
const { id } = __vdm_src_renderer_core_id_js;

/* Versione del formato: un intero, non "1.0.3".
 * 1 = un solo progetto squadra (16/09, primi giorni)
 * 2 = leghe e squadre, come il basket
 * 3 = la fase e' un ELENCO DI ELEMENTI, non piu' 11 posizioni in fila
 * 4 = la squadra ha rosa con le schede, squadre avversarie con scouting,
 *     sedute, calendario, presentazioni e video (18/09) */
const FORMATO = 4;

function copia(o){ return JSON.parse(JSON.stringify(o)); }

function posizioni(lista){
  return lista.map(function(p){ return {x:p.x, y:p.y}; });
}

/* La palla appoggiata alla spalla di chi la porta. */
function spalla(p){ return {x:p.x + 1.9, y:p.y - 1.9}; }

/* ---- elementi ----
 * Una fase e' un elenco di cose sul campo, ognuna con il suo id: giocatori,
 * palla, e piu' avanti zone, linee, scritte, attrezzi. L'id e' lo stesso in
 * tutte le fasi di un'esercitazione: e' cosi' che si sa chi si e' mosso,
 * dove disegnare la freccia e cosa far scorrere nell'animazione.
 * Con 11 posizioni in fila non si potevano avere un 3 contro 3, un cono,
 * una zona o un giocatore in piu' in una sola fase. */

/* Il giocatore sul campo punta alla sua scheda in rosa (rif): numero e ruolo
 * stanno li', cosi' cambiare il numero di maglia non tocca i disegni. */
function giocatoreDa(scheda, squadraLato, pos){
  return { id: scheda.id, tipo: 'giocatore', squadra: squadraLato, rif: scheda.id, x: pos.x, y: pos.y };
}

/* Le zone: rettangoli in metri, sotto le pedine. Tre stili visti nei video
 * di analisi: piena (lo spazio evidenziato), rigata (la zona da occupare o
 * da chiudere), solo contorno (l'area dell'esercitazione). L'etichetta e'
 * quella che nei video dice "7 contro 6" o "spazio aperto". */
const COLORI_ZONA = {
  giallo: '#FFD400', ciano: '#00E5FF', rosso: '#EF4444', verde: '#22C55E', bianco: '#FFFFFF'
};
const STILI_ZONA = ['piena', 'rigata', 'contorno'];

function zonaNuova(x, y, w, h, stile, colore){
  return {
    id: id('zona'), tipo: 'zona',
    x: x, y: y, w: w, h: h,
    stile: STILI_ZONA.indexOf(stile) >= 0 ? stile : 'rigata',
    colore: COLORI_ZONA[colore] ? colore : 'giallo',
    etichetta: ''
  };
}

/* Le linee fra giocatori: la linea di reparto, la forma della squadra, il
 * triangolo. Non hanno una posizione loro: passano per i giocatori che
 * uniscono, nell'ordine in cui sono stati cliccati, e quindi li seguono
 * quando si spostano e scorrono con loro nell'animazione. */
const STILI_LINEA = ['continua', 'tratteggiata'];

function lineaNuova(idGiocatori, chiusa){
  return {
    id: id('linea'), tipo: 'linea',
    giocatori: idGiocatori.slice(),
    chiusa: !!chiusa && idGiocatori.length >= 3,
    stile: 'continua',
    colore: 'bianco'
  };
}

/* Evidenziare: uno o piu' giocatori, con quattro stili visti nei video.
 * anello   = cerchio colorato sotto il giocatore (De Zerbi)
 * luce     = il fascio dall'alto sul giocatore chiave (4-2-3-1)
 * quadrato = cornice colorata, per distinguere i reparti (La Vida Futbol)
 * ellisse  = un solo contorno attorno alla coppia o al gruppo (il duello)
 * Come le linee, segue i giocatori quando si spostano. */
const STILI_EVIDENZA = ['anello', 'luce', 'quadrato', 'ellisse'];

function evidenzaNuova(idGiocatori){
  return {
    id: id('evidenza'), tipo: 'evidenza',
    giocatori: idGiocatori.slice(),
    stile: idGiocatori.length >= 2 ? 'ellisse' : 'anello',
    colore: idGiocatori.length >= 2 ? 'rosso' : 'giallo'
  };
}

/* Le scritte sul campo, tre stili dai video:
 * fumetto  = riquadro scuro, per spiegare ("aspetta la pressione")
 * grande   = il modulo scritto enorme ("3-2-5"), senza riquadro
 * semplice = testo colorato, per le legende dei reparti
 * Una scritta sta ferma in un punto del campo (x, y), oppure e' attaccata a
 * un giocatore (giocatore) e gli sta sopra seguendolo, come i nomi. */
const STILI_SCRITTA = ['fumetto', 'grande', 'semplice'];

function scrittaNuova(dove){
  const s = { id: id('scritta'), tipo: 'scritta', testo: 'Scritta', stile: 'fumetto', colore: 'bianco' };
  if (dove && dove.giocatore) s.giocatore = dove.giocatore;
  else { s.x = dove.x; s.y = dove.y; }
  return s;
}

/* Il cartello: titolo e qualche riga di testo mostrati PRIMA di una fase,
 * come i capitoli dei video di analisi ("Uscita dal portiere", "Punti di
 * forza"). Sta dentro la fase (fase.cartello), cosi' non disturba frecce,
 * animazione e propaga, che lavorano solo fra fasi vere. */
function haCartello(fase){
  return !!(fase && fase.cartello && (String(fase.cartello.titolo || '').trim() || String(fase.cartello.testo || '').trim()));
}

/* il tempo per leggerlo: un minimo, piu' un tanto a lettera, con un tetto */
function durataCartello(fase){
  if (!haCartello(fase)) return 0;
  const lettere = String(fase.cartello.titolo || '').length + String(fase.cartello.testo || '').length;
  return Math.min(7000, 2200 + lettere * 45);
}

/* La misura: una distanza in metri fra due capi. Ogni capo e' un punto del
 * campo {x, y} oppure un giocatore {giocatore}: attaccata ai giocatori, la
 * misura cambia quando si spostano (la distanza fra due reparti, la corsa
 * del terzino). Le posizioni sono gia' in metri: il numero e' vero. */
function misuraNuova(da, a){
  const capo = function(c){ return c.giocatore ? {giocatore: c.giocatore} : {x: c.x, y: c.y}; };
  return { id: id('misura'), tipo: 'misura', capi: [capo(da), capo(a)], stile: 'continua', colore: 'bianco', testo: '' };
}

/* dove sta un capo, dati gli elementi della fase */
function posizioneCapo(capo, fase){
  if (!capo) return null;
  if (capo.giocatore){
    const g = elementoDi(fase, capo.giocatore);
    return g ? {x: g.x, y: g.y} : null;
  }
  return typeof capo.x === 'number' ? {x: capo.x, y: capo.y} : null;
}

function lunghezzaMisura(e, fase){
  const a = posizioneCapo(e.capi && e.capi[0], fase), b = posizioneCapo(e.capi && e.capi[1], fase);
  return a && b ? Math.hypot(b.x - a.x, b.y - a.y) : null;
}

function testoMisura(e, metri){
  const numero = metri == null ? '' : (metri < 10 ? metri.toFixed(1).replace('.', ',') : String(Math.round(metri))) + ' m';
  const t = String(e.testo || '').trim();
  return t ? t + ' · ' + numero : numero;
}

/* ---- esercitazioni su area ridotta ----
 * es.campo assente = campo intero 105 x 68; {lunghezza, larghezza} = area.
 * Un'esercitazione su area parte vuota: i giocatori si aggiungono liberi,
 * senza scheda in rosa (un 3 contro 3 + 2 non e' la squadra titolare).
 * squadra: 'casa' blu, 'avversari' rossi, 'jolly' gialli; portiere: verde. */
function eArea(es){ return !!(es && es.campo && es.campo.lunghezza); }

function giocatoreLibero(squadra, x, y, portiere){
  const g = { id: id('gl'), tipo: 'giocatore', squadra: squadra, x: x, y: y };
  if (portiere) g.portiere = true;
  return g;
}

function attrezzoNuovo(oggetto, x, y){
  return { id: id('att'), tipo: 'attrezzo', oggetto: oggetto, x: x, y: y, angolo: 0 };
}

function pallaNuova(x, y){
  return { id: id('palla'), tipo: 'palla', x: x, y: y };
}

/* ---- piu' passaggi nella stessa fase ----
 * La palla di una fase puo' avere delle tappe: i giocatori (o i punti) per
 * cui passa prima di arrivare dove sta. Il giro parte da dove la palla era
 * nella fase precedente. */
function portatoreDi(fase, pos){
  let chi = null, minima = 0.9;
  (fase && fase.elementi || []).forEach(function(g){
    if (g.tipo !== 'giocatore') return;
    const d = Math.hypot(g.x + 1.9 - pos.x, g.y - 1.9 - pos.y);
    if (d < minima){ minima = d; chi = g.id; }
  });
  return chi;
}

/* i punti del giro della palla: partenza, tappe, arrivo */
function percorsoPalla(precedente, fase, idPalla){
  const b = idPalla ? elementoDi(fase, idPalla) : pallaDi(fase);
  const a = b ? elementoDi(precedente, b.id) : null;
  if (!a || !b) return null;
  const punti = [{x: a.x, y: a.y}];
  (b.tappe || []).forEach(function(t){
    if (t.giocatore){
      const g = elementoDi(fase, t.giocatore);
      if (g) punti.push(spalla(g));
    } else if (typeof t.x === 'number'){
      punti.push({x: t.x, y: t.y});
    }
  });
  punti.push({x: b.x, y: b.y});
  return punti;
}

function pallaDi(fase){
  return (fase && fase.elementi || []).find(function(e){ return e.tipo === 'palla'; }) || null;
}

function elementoDi(fase, idElemento){
  return (fase && fase.elementi || []).find(function(e){ return e.id === idElemento; }) || null;
}

/* Il giocatore numero i della rosa (0 = primo), dentro una fase. */
function giocatoreDi(fase, squadra, lato, i){
  const rosa = lato === 'avversari' ? squadra.rosaAvversario : squadra.rosa;
  return rosa[i] ? elementoDi(fase, rosa[i].id) : null;
}

/* ---- fase ----
 * Ogni fase salva TUTTI gli elementi, non le differenze rispetto alla
 * precedente. L'ereditarieta' e' comodita' dell'editor: quando aggiungi una
 * fase, gli elementi vengono copiati con gli stessi id. Ma su disco ogni fase
 * e' completa, altrimenti cancellarne una a meta' romperebbe quelle dopo. */
function faseDa(precedente, nome){
  const elementi = copia(precedente.elementi || []);
  /* la fase nuova parte da dove e' arrivata la palla: il giro di passaggi
     della fase precedente non si copia */
  elementi.forEach(function(e){
    if (e.tipo === 'palla') delete e.tappe;
    /* l'azione (basket: taglio, palleggio, blocco) e la sua curva valgono per la fase in cui la si fa */
    delete e.azione;
    delete e.via;
    delete e.passi;
  });
  return { id: id('fase'), nome: nome || 'Nuova fase', elementi: elementi };
}

function elementiDiPartenza(sport, modulo, squadra){
  const schieramento = sport.MODULI[modulo];
  const elementi = [];
  squadra.rosa.slice(0, schieramento.length).forEach(function(g, i){
    elementi.push(giocatoreDa(g, 'casa', schieramento[i]));
  });
  squadra.rosaAvversario.slice(0, sport.BLOCCO_AVVERSARIO.length).forEach(function(g, i){
    elementi.push(giocatoreDa(g, 'avversari', sport.BLOCCO_AVVERSARIO[i]));
  });
  const pp = spalla(schieramento[0]);
  elementi.push({ id: id('palla'), tipo: 'palla', x: pp.x, y: pp.y });
  return elementi;
}

function fasePartenza(sport, modulo, squadra){
  return { id: id('fase'), nome: 'Posizione di partenza', elementi: elementiDiPartenza(sport, modulo, squadra) };
}

/* ---- esercitazione: una sequenza di fasi dentro una sezione del playbook ---- */
function esercitazioneNuova(sport, modulo, sezione, nome, squadra, area){
  const es = {
    id: id('es'),
    nome: nome || 'Senza nome',
    sezione: sezione || sport.SEZIONI[0].chiave,
    modulo: modulo,
    note: '',
    fasi: [fasePartenza(sport, modulo, squadra)]
  };
  if (area && area.lunghezza && area.larghezza){
    es.campo = {lunghezza: area.lunghezza, larghezza: area.larghezza};
    es.fasi = [{ id: id('fase'), nome: 'Disposizione iniziale', elementi: [] }];
  }
  return es;
}

/* ---- il lavoro intero: quello che sta dentro un file .vdmcalcio ---- */
function lavoroNuovo(sport){
  return {
    formato: FORMATO,
    sport: sport.SPORT,
    id: id('lav'),
    creato: new Date().toISOString(),
    modificato: new Date().toISOString(),
    leghe: []
  };
}

function legaNuova(nome){
  return { id: id('lega'), nome: nome || 'Nuova lega', squadre: [] };
}

/* Una squadra nuova parte gia' con il modulo schierato e un'uscita dal basso
 * aperta: si entra e si disegna, senza pagine vuote. */
function squadraNuova(sport, nome){
  const modulo = Object.keys(sport.MODULI)[0];
  const squadra = {
    id: id('sq'),
    nome: nome || 'Nuova squadra',
    stagione: stagioneCorrente(),
    modulo: modulo,
    rosa: sport.MODULI[modulo].map(function(p){
      return {id: id('g'), n: p.n, ruolo: p.r, cognome: ''};
    }),
    rosaAvversario: sport.BLOCCO_AVVERSARIO.map(function(p){
      return {id: id('a'), n: p.n, ruolo: p.r, cognome: ''};
    }),
    esercitazioni: [],
    avversarie: [],
    sedute: [],
    eventi: [],
    presentazioni: [],
    video: []
  };
  squadra.esercitazioni.push(esercitazioneNuova(sport, modulo, 'uscita_dal_basso', 'Uscita dal basso', squadra));
  return squadra;
}

function stagioneCorrente(){
  const oggi = new Date(), a = oggi.getFullYear();
  const inizio = oggi.getMonth() >= 6 ? a : a - 1;
  return inizio + '/' + String(inizio + 1).slice(2);
}

/* Le esercitazioni di una sezione. Quelle degli avversari stanno in Schemi
   Avversari: si filtrano per squadra avversaria (avversario), le nostre no. */
function esercitazioniDi(squadra, chiaveSezione, idAvversaria){
  return squadra.esercitazioni.filter(function(e){
    return e.sezione === chiaveSezione && (e.avversario || null) === (idAvversaria || null);
  });
}

function trovaEsercitazione(squadra, idEs){
  return squadra.esercitazioni.find(function(e){ return e.id === idEs; }) || null;
}

/* Rischierare un'esercitazione su un altro modulo: riposiziona solo i
 * giocatori della prima fase, per ordine di rosa. Le altre fasi conservano
 * quello che l'allenatore ha disegnato a mano, e gli altri elementi della
 * prima fase (zone, scritte...) restano dove sono. */
function cambiaModulo(sport, es, modulo, squadra){
  es.modulo = modulo;
  const nuovi = elementiDiPartenza(sport, modulo, squadra);
  const f0 = es.fasi[0];
  nuovi.forEach(function(n){
    if (n.tipo !== 'giocatore') return;
    const vecchio = elementoDi(f0, n.id);
    if (vecchio){ vecchio.x = n.x; vecchio.y = n.y; }
    else f0.elementi.push(n);
  });
  const palla = pallaDi(f0), portiere = squadra.rosa[0] && elementoDi(f0, squadra.rosa[0].id);
  if (palla && portiere){ const pp = spalla(portiere); palla.x = pp.x; palla.y = pp.y; }
  return es;
}

/* ---- percorsi curvi ----
 * Un movimento puo' passare per dei punti (via): il taglio a L, il giro
 * attorno a un blocco. La curva passa per tutti i punti (Catmull-Rom) e
 * serve sia al disegno sia all'animazione, cosi' chi si muove segue
 * esattamente la freccia disegnata. */
function curva(punti, passi){
  if (!punti || punti.length < 3) return (punti || []).map(function(p){ return {x: p.x, y: p.y}; });
  const n = passi || 14, out = [];
  for (let i = 0; i < punti.length - 1; i++){
    const p0 = punti[i - 1] || punti[i], p1 = punti[i], p2 = punti[i + 1], p3 = punti[i + 2] || punti[i + 1];
    for (let s = 0; s < n; s++){
      const t = s / n, t2 = t * t, t3 = t2 * t;
      out.push({
        x: .5 * (2 * p1.x + (-p0.x + p2.x) * t + (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 + (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3),
        y: .5 * (2 * p1.y + (-p0.y + p2.y) * t + (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 + (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3)
      });
    }
  }
  const ultimo = punti[punti.length - 1];
  out.push({x: ultimo.x, y: ultimo.y});
  return out;
}

/* il punto a una frazione k (0..1) della lunghezza del percorso */
function puntoLungo(campioni, k){
  if (!campioni.length) return null;
  const lunghezze = [0];
  for (let i = 1; i < campioni.length; i++){
    lunghezze.push(lunghezze[i - 1] + Math.hypot(campioni[i].x - campioni[i - 1].x, campioni[i].y - campioni[i - 1].y));
  }
  const totale = lunghezze[lunghezze.length - 1];
  if (!totale) return {x: campioni[0].x, y: campioni[0].y};
  const d = Math.max(0, Math.min(1, k)) * totale;
  let i = 1;
  while (i < lunghezze.length - 1 && lunghezze[i] < d) i++;
  const tratto = lunghezze[i] - lunghezze[i - 1] || 1;
  const f = (d - lunghezze[i - 1]) / tratto;
  return {x: campioni[i - 1].x + (campioni[i].x - campioni[i - 1].x) * f,
          y: campioni[i - 1].y + (campioni[i].y - campioni[i - 1].y) * f};
}

/* ---- rosa, avversarie, scouting (formato 4) ----
 * La scheda del giocatore sta in rosa: numero e ruolo li usa gia' il campo
 * (le pedine puntano alla scheda con rif), il resto serve all'allenatore. */
const STATI_GIOCATORE = ['disponibile', 'in recupero', 'infortunato', 'squalificato'];
const PIEDI = ['destro', 'sinistro', 'ambidestro'];

function giocatoreRosaNuovo(dati){
  return Object.assign({id: id('g'), n: null, ruolo: '', cognome: '', nome: '',
                        piede: '', stato: 'disponibile', nato: '', note: ''}, dati || {});
}

function nomeGiocatore(g){
  if (!g) return '';
  const nome = [g.cognome, g.nome].filter(Boolean).join(' ').trim();
  return nome || (g.n != null ? 'n. ' + g.n : 'senza nome');
}

function scoutingVuoto(){
  return {aggiornato: '', modulo: '', possesso: '', nonPossesso: '', transizioni: '',
          piazzati: '', forza: '', debolezze: '', chiave: '', comeBatterla: ''};
}

function avversariaNuova(nome){
  return {id: id('avv'), nome: nome || 'Squadra avversaria', modulo: '', campo: '', note: '',
          rosa: [], scouting: scoutingVuoto()};
}

function avversariaDi(squadra, idAvversaria){
  return (squadra && squadra.avversarie || []).find(function(a){ return a.id === idAvversaria; }) || null;
}

/* Le liste nuove del formato 4: un lavoro vecchio non le ha. */
function sistemaSquadra(squadra){
  ['avversarie', 'sedute', 'eventi', 'presentazioni', 'video'].forEach(function(k){
    if (!Array.isArray(squadra[k])) squadra[k] = [];
  });
  (squadra.rosa || []).forEach(function(g){
    const pieno = giocatoreRosaNuovo(g);
    Object.keys(pieno).forEach(function(k){ if (g[k] === undefined) g[k] = pieno[k]; });
  });
  (squadra.avversarie || []).forEach(function(a){
    if (!Array.isArray(a.rosa)) a.rosa = [];
    a.scouting = Object.assign(scoutingVuoto(), a.scouting || {});
  });
  return squadra;
}

/* ---- Practice: le sedute di allenamento ----
 * Una seduta e' una fila di blocchi con i loro minuti; ogni blocco puo'
 * puntare a un'esercitazione del playbook, cosi' in campo si apre il
 * diagramma senza cercarlo. */
function bloccoNuovo(dati){
  return Object.assign({id: id('blocco'), titolo: '', minuti: 15, esercitazione: null, note: ''}, dati || {});
}

function sedutaNuova(data, titolo){
  return {id: id('seduta'), data: data || '', ora: '', titolo: titolo || 'Seduta', luogo: '',
          obiettivo: '', note: '', fatta: false,
          blocchi: [bloccoNuovo({titolo: 'Attivazione', minuti: 15}),
                    bloccoNuovo({titolo: 'Parte centrale', minuti: 35}),
                    bloccoNuovo({titolo: 'Partita a tema', minuti: 20})]};
}

function minutiSeduta(seduta){
  return (seduta.blocchi || []).reduce(function(t, b){ return t + (+b.minuti || 0); }, 0);
}

function sedutaDi(squadra, idSeduta){
  return (squadra && squadra.sedute || []).find(function(s){ return s.id === idSeduta; }) || null;
}

/* ---- Calendario: partite, sedute e appuntamenti ---- */
const TIPI_EVENTO = [
  {chiave: 'partita',     nome: 'Partita',      segno: '⚽'},
  {chiave: 'allenamento', nome: 'Allenamento',  segno: '🏋️'},
  {chiave: 'altro',       nome: 'Appuntamento', segno: '📌'}
];

function eventoNuovo(data, tipo){
  return {id: id('ev'), data: data, ora: '', tipo: tipo || 'allenamento', titolo: '',
          avversaria: null, casa: true, seduta: null, note: ''};
}

function eventiDelGiorno(squadra, data){
  return (squadra && squadra.eventi || []).filter(function(e){ return e.data === data; })
    .sort(function(a, b){ return String(a.ora || '').localeCompare(String(b.ora || '')); });
}

/* ---- Video: la partita e i suoi tagli ----
 * Il filmato non entra nel file del lavoro (pesa troppo): si tiene il nome e,
 * dentro l'app, il percorso sul disco, cosi' la volta dopo si riapre da solo.
 * Nel browser il filmato si ricollega a mano. */
const COLORI_TAG = ['#00E5FF', '#22C55E', '#FFD400', '#E5636B', '#B57BFF', '#FF9F43'];

function tagNuovo(nome, colore){
  return {id: id('tag'), nome: nome || 'Tag', colore: colore || COLORI_TAG[0], tasto: ''};
}

function videoNuovo(nome, percorso){
  return {id: id('vid'), nome: nome || 'Partita', percorso: percorso || null, durata: 0, aggiunto: new Date().toISOString(),
          tag: ['Gol', 'Occasione', 'Palla persa', 'Uscita dal basso'].map(function(n, i){
            return tagNuovo(n, COLORI_TAG[i % COLORI_TAG.length]);
          }),
          clip: []};
}

function clipNuova(inizio, fine, idTag){
  return {id: id('clip'), inizio: Math.max(0, inizio), fine: Math.max(0, fine), tag: idTag || null,
          giocatore: null, nota: ''};
}

function videoDi(squadra, idVideo){
  return (squadra && squadra.video || []).find(function(v){ return v.id === idVideo; }) || null;
}

/* i secondi scritti come 12:34 */
function tempoScritto(secondi){
  const s = Math.max(0, Math.round(secondi || 0));
  const m = Math.floor(s / 60);
  return m + ':' + String(s % 60).padStart(2, '0');
}

return { FORMATO, copia, spalla, COLORI_ZONA, STILI_ZONA, zonaNuova, STILI_LINEA, lineaNuova, STILI_EVIDENZA, evidenzaNuova, STILI_SCRITTA, scrittaNuova, haCartello, durataCartello, misuraNuova, posizioneCapo, lunghezzaMisura, testoMisura, eArea, giocatoreLibero, attrezzoNuovo, pallaNuova, portatoreDi, percorsoPalla, pallaDi, elementoDi, giocatoreDi, faseDa, fasePartenza, esercitazioneNuova, lavoroNuovo, legaNuova, squadraNuova, stagioneCorrente, esercitazioniDi, trovaEsercitazione, cambiaModulo, curva, puntoLungo, STATI_GIOCATORE, PIEDI, giocatoreRosaNuovo, nomeGiocatore, scoutingVuoto, avversariaNuova, avversariaDi, sistemaSquadra, bloccoNuovo, sedutaNuova, minutiSeduta, sedutaDi, TIPI_EVENTO, eventoNuovo, eventiDelGiorno, COLORI_TAG, tagNuovo, videoNuovo, clipNuova, videoDi, tempoScritto };
})();
/* ---- src/renderer/core/cronologia.js ---- */
const __vdm_src_renderer_core_cronologia_js = (function(){
/* Annulla. Senza, disegnare diagrammi è un incubo. */
function Cronologia(limite){
  const passi = [];
  const max = limite || 80;
  return {
    segna: function(stato){
      passi.push(JSON.stringify(stato));
      if (passi.length > max) passi.shift();
    },
    annulla: function(){
      return passi.length ? JSON.parse(passi.pop()) : null;
    },
    vuota: function(){ return passi.length === 0; },
    azzera: function(){ passi.length = 0; }
  };
}

return { Cronologia };
})();
/* ---- src/renderer/core/animazione.js ---- */
const __vdm_src_renderer_core_animazione_js = (function(){
const { spalla, curva, puntoLungo } = __vdm_src_renderer_core_modello_js;

/* Il motore dell'animazione. Non sa che sport sta animando: riceve due fasi
   e una frazione fra 0 e 1, e restituisce le posizioni intermedie.
   È il pezzo che verrà condiviso con il basket. */

function easeInOut(t){
  return t < .5 ? 4*t*t*t : 1 - Math.pow(-2*t + 2, 3)/2;
}

/* La palla arriva prima che i movimenti finiscano: è così che va davvero,
   il compagno continua la corsa dopo che ha ricevuto. */
const ANTICIPO_PALLA = 0.62;

/* Quello che compare o sparisce fra una fase e l'altra sfuma nella prima
   parte del passaggio: nei video di analisi le zone e le linee arrivano
   mentre il movimento parte, non di colpo a meta'. */
const DISSOLVENZA = 0.35;

/* curva morbida (seno): parte e arriva dolce senza lo strappo del cubico,
   quando piu' azioni si danno il cambio */
function morbida(t){ return -(Math.cos(Math.PI * Math.max(0, Math.min(1, t))) - 1) / 2; }
/* velocita' costante: niente accelerazioni ne' frenate (basket) */
function costante(t){ return Math.max(0, Math.min(1, t)); }
/* 9/12/2026, Vince: «rendi i movimenti piu' naturali».
 * A velocita' costante una giocatrice parte di colpo alla sua velocita' e si
 * inchioda, come su un binario. Qui la partenza e la frenata prendono il 18%
 * del tempo ciascuna, e in mezzo la velocita' resta piatta. Il conto e' fatto
 * perche' lo SPAZIO percorso resti lo stesso (area 1): cosi' i tempi con la
 * palla e con le altre non si spostano di un fotogramma. */
const RAMPA = .18;
function partenza(t){
  t = Math.max(0, Math.min(1, t));
  /* 10/12: alla fine deve dare ESATTAMENTE 1. Senza questa riga k*(t-RAMPA/2)
     dava 0.9999999999999999, e chi disegna i passi in fila («if (kk < 1)
     break») si fermava al primo: il 5 restava sul blocco e il suo taglio a
     canestro non veniva mai disegnato — compariva di colpo nel tempo dopo. */
  if (t >= 1) return 1;
  const k = 1 / (1 - RAMPA / 2);
  return t < RAMPA ? k * t * t / (2 * RAMPA) : k * (t - RAMPA / 2);
}
function arrivo(t){ return 1 - partenza(1 - Math.max(0, Math.min(1, t))); }
function naturale(t){
  t = Math.max(0, Math.min(1, t));
  const k = 1 / (1 - RAMPA);
  if (t < RAMPA) return k * t * t / (2 * RAMPA);
  if (t > 1 - RAMPA){ const u = 1 - t; return 1 - k * u * u / (2 * RAMPA); }
  return k * (t - RAMPA / 2);
}
function curvaDi(w){
  const c = w && w.curva;
  return c === 'costante' ? costante : c === 'morbida' ? morbida
       : c === 'naturale' ? naturale : c === 'partenza' ? partenza
       : c === 'arrivo' ? arrivo : easeInOut;
}

/* ritmo (facoltativo, dal modulo sport): per ogni elemento dice in quale
   parte del passaggio si muove, {da, a} fra 0 e 1, e per la palla portata
   in palleggio chi la porta. Senza ritmo tutti si muovono insieme e la palla
   anticipa, come nel calcio. */
function finestra(p, t){
  return Math.max(0, Math.min(1, (p - t.da) / Math.max(0.001, t.a - t.da)));
}

function interpola(a, b, p, ritmo){
  const tempi = ritmo ? ritmo(a, b) : null;
  const e  = easeInOut(Math.max(0, Math.min(1, p)));
  const ep = easeInOut(Math.min(1, p / ANTICIPO_PALLA));
  const sfuma = easeInOut(Math.max(0, Math.min(1, p / DISSOLVENZA)));
  const inA = new Map((a.elementi || []).map(function(x){ return [x.id, x]; }));
  const inB = new Map((b.elementi || []).map(function(x){ return [x.id, x]; }));
  const elementi = [];

  /* chi c'e' in tutte e due le fasi scorre da una posizione all'altra;
     chi c'e' solo nella nuova entra in dissolvenza, chi c'e' solo nella
     vecchia esce in dissolvenza */
  (b.elementi || []).forEach(function(eb){
    const ea = inA.get(eb.id);
    if (!ea){
      if (sfuma > 0) elementi.push(Object.assign({}, eb, {opacita: sfuma}));
      return;
    }
    let k = eb.tipo === 'palla' ? ep : e;
    const tempo = tempi ? tempi(eb, ea) : null;
    if (tempo) k = curvaDi(tempo)(finestra(p, tempo));
    const copia = Object.assign({}, eb);
    if (typeof ea.x === 'number' && typeof eb.x === 'number'){
      if (tempo && tempo.passi && Array.isArray(eb.passi) && eb.passi.length){
        /* azioni in fila: ognuna nella sua finestra, partendo da dove e' finita la prima */
        let da = {x: ea.x, y: ea.y}, pos = da;
        for (let j = 0; j < eb.passi.length; j++){
          const s = eb.passi[j], w = tempo.passi[j] || tempo;
          if (p <= w.da){ pos = da; break; }
          const kk = curvaDi(w)(finestra(p, w));
          pos = puntoLungo(curva([da].concat(s.via || [], [s])), kk);
          if (kk < 1) break;
          da = {x: s.x, y: s.y};
        }
        copia.x = pos.x; copia.y = pos.y;
      } else if (Array.isArray(eb.via) && eb.via.length){
        const p = puntoLungo(curva([ea].concat(eb.via, [eb])), k);
        copia.x = p.x; copia.y = p.y;
      } else {
        copia.x = ea.x + (eb.x - ea.x) * k;
        copia.y = ea.y + (eb.y - ea.y) * k;
      }
    }
    if (Array.isArray(ea.capi) && Array.isArray(eb.capi)){
      copia.capi = eb.capi.map(function(cb, i){
        const ca = ea.capi[i];
        if (!ca || typeof ca.x !== 'number' || typeof cb.x !== 'number') return cb;
        return {x: ca.x + (cb.x - ca.x) * k, y: ca.y + (cb.y - ca.y) * k};
      });
    }
    if (typeof ea.w === 'number' && typeof eb.w === 'number'){
      copia.w = ea.w + (eb.w - ea.w) * k;
      copia.h = ea.h + (eb.h - ea.h) * k;
    }
    elementi.push(copia);
  });
  (a.elementi || []).forEach(function(ea){
    if (!inB.has(ea.id) && sfuma < 1) elementi.push(Object.assign({}, ea, {opacita: 1 - sfuma}));
  });

  /* la palla con piu' passaggi: va di giocatore in giocatore, ogni passaggio
     con la sua partenza e il suo arrivo. Il ricevitore si prende dove si
     trova in quel momento, perche' intanto si sta muovendo anche lui.
     Piu' passaggi = la palla usa una parte piu' lunga del tempo. */
  const giocatori = new Map();
  elementi.forEach(function(e){ if (e.tipo === 'giocatore') giocatori.set(e.id, e); });
  elementi.forEach(function(c){
    if (c.tipo !== 'palla') return;
    const eb = inB.get(c.id), ea = inA.get(c.id);
    const tempo = tempi && ea && eb ? tempi(eb, ea) : null;
    /* palleggio: la palla sta con chi la porta, e rimbalza mentre corre */
    if (tempo && tempo.portatore && giocatori.get(tempo.portatore)){
      const g = giocatori.get(tempo.portatore);
      const q = finestra(p, tempo);
      const rimbalzi = tempo.rimbalzi || 3;
      const f = q > 0 && q < 1 ? 1 - 0.5 * Math.abs(Math.sin(q * Math.PI * rimbalzi)) : 1;
      c.x = g.x + 1.9 * f; c.y = g.y - 1.9 * f;
      return;
    }
    if (!ea || !eb || !eb.tappe || !eb.tappe.length) return;
    /* un passaggio va dritto dove la compagna arriva: mirare a dove sta in quel
       momento faceva curvare la palla (17/09). Col ritmo a velocita' costante
       le tappe sono quelle della fase d'arrivo. */
    const dritto = tempo && tempo.curva === 'costante';
    const punti = [{x: ea.x, y: ea.y}];
    eb.tappe.forEach(function(t){
      if (t.giocatore){
        const g = dritto ? inB.get(t.giocatore) : giocatori.get(t.giocatore);
        if (g) punti.push(spalla(g));
      }
      else if (typeof t.x === 'number') punti.push({x: t.x, y: t.y});
    });
    punti.push({x: eb.x, y: eb.y});
    /* chi aveva la palla prima palleggia e poi passa: fino al passaggio la palla
       resta con lei, e parte da dove finisce il palleggio */
    const primaTappa = eb.tappe[0];
    const chiLaPorta = primaTappa && primaTappa.giocatore && inA.get(primaTappa.giocatore);
    if (tempo && chiLaPorta && Math.hypot(ea.x - (chiLaPorta.x + 1.9), ea.y - (chiLaPorta.y - 1.9)) < 0.9 && punti.length > 2){
      punti.shift();
      /* finche' palleggia la palla e' dove si trova lei adesso, non dove arrivera' */
      const chiOra = giocatori.get(primaTappa.giocatore);
      /* ma una volta passata la palla non la segue piu': se dopo il passaggio lei
         taglia via, la palla parte da dove gliel'ha lasciata e va dritta a chi
         riceve, invece di farsi rimorchiare dietro al taglio (24 settembre 2026). */
      let origine = chiOra;
      const suaB = inB.get(primaTappa.giocatore);
      if (tempo && p > tempo.da && suaB && Array.isArray(suaB.passi) && suaB.passi.length > 1){
        const conPalla = suaB.passi.filter(function(s){ return s.azione === 'palleggio'; });
        if (conPalla.length) origine = conPalla[conPalla.length - 1];
      }
      if (origine) punti[0] = spalla(origine);
    }
    const n = punti.length - 1;
    if (tempo && tempo.curva === 'costante'){
      /* velocita' costante anche per la palla: ogni passaggio prende il tempo della sua lunghezza */
      const dove = puntoLungo(punti, finestra(p, tempo));
      c.x = dove.x; c.y = dove.y;
      return;
    }
    const frazione = Math.min(0.95, ANTICIPO_PALLA * (1 + 0.5 * (n - 1)));
    const t = (tempo ? finestra(p, tempo) : Math.min(1, Math.max(0, p) / frazione)) * n;
    const tratto = Math.min(n - 1, Math.floor(t));
    const k = (tempo ? curvaDi(tempo) : easeInOut)(Math.min(1, t - tratto));
    const da = punti[tratto], a2 = punti[tratto + 1];
    c.x = da.x + (a2.x - da.x) * k;
    c.y = da.y + (a2.y - da.y) * k;
  });
  return { elementi: elementi };
}

/* Il lettore. Un solo orologio, quello dei fotogrammi: mescolarlo con un
   secondo tempo significa che basta uno scarto fra i due e l'animazione
   resta ferma. Se l'utente cambia scheda il browser congela i fotogrammi:
   al rientro si riprende da dove eravamo invece di saltare una fase.

   Per ogni fase, nell'ordine:
     cartello (se la fase ne ha uno) -> movimento verso la fase -> pausa sulla fase
   Il cartello della prima fase si vede all'inizio, prima di tutto.
   Nella pausa la fase arrivata resta ferma con le sue frecce, come nel video. */
function Lettore(opzioni){
  const disegna   = opzioni.disegna;
  const suFase    = opzioni.suFase    || function(){};
  const inPausa   = opzioni.inPausa   || function(){};
  const alTermine = opzioni.alTermine || function(){};
  const durataCartello = opzioni.durataCartello || function(){ return 0; };
  const mostraCartello = opzioni.mostraCartello || function(){};
  const ritmo = opzioni.ritmo || null;
  /* prima di muoversi si guarda il primo diagramma (basket) */
  const pausaIniziale = opzioni.pausaIniziale || 0;
  /* un tempo con piu' momenti dura un po' di piu' (basket) */
  const durataRelativa = opzioni.durataRelativa || function(){ return 1; };

  let raf = null, osservatore = null;
  let fasi = [], durata = 2600, pausa = 900, ciclo = false;
  let segmento = 0, stato = 'movimento', cartelloDi = -1, attesa = 0;
  let t0 = null, ultimo = 0, riporto = 0;

  function ferma(){
    if (raf != null){ cancelAnimationFrame(raf); raf = null; }
    if (osservatore){
      document.removeEventListener('visibilitychange', osservatore);
      osservatore = null;
    }
    mostraCartello(null);
  }

  /* comincia il passaggio verso la fase s+1: prima il suo cartello, se c'e' */
  function iniziaSegmento(s, ora){
    segmento = s;
    t0 = ora;
    suFase(s);
    const d = durataCartello(s + 1);
    if (d > 0){ stato = 'cartello'; cartelloDi = s + 1; attesa = d; mostraCartello(s + 1); }
    else { stato = 'movimento'; }
  }

  function avvia(elenco, opz){
    ferma();
    fasi = elenco;
    if (fasi.length < 2) return false;
    durata = (opz && opz.durata) || 2600;
    pausa  = (opz && opz.pausa != null) ? opz.pausa : 900;
    ciclo  = !!(opz && opz.ciclo);
    t0 = null; ultimo = 0; riporto = 0;

    osservatore = function(){
      if (document.hidden && t0 !== null){ riporto = ultimo - t0; t0 = null; }
    };
    document.addEventListener('visibilitychange', osservatore);

    /* il cartello della prima fase, all'inizio di tutto */
    function partenza(ora){
      const d0 = durataCartello(0);
      segmento = 0;
      suFase(0);
      if (d0 > 0){ stato = 'cartello'; cartelloDi = 0; attesa = d0; t0 = ora; mostraCartello(0); }
      else if (pausaIniziale > 0){ stato = 'lettura'; t0 = ora; inPausa(0); }
      else iniziaSegmento(0, ora);
    }

    raf = requestAnimationFrame(function passo(ora){
      if (t0 === null && stato === 'avvio'){ partenza(ora); }
      if (t0 === null){ t0 = ora - riporto; riporto = 0; }
      ultimo = ora;
      const trascorso = ora - t0;

      if (stato === 'lettura'){
        if (trascorso < pausaIniziale){ raf = requestAnimationFrame(passo); return; }
        iniziaSegmento(0, ora);
        raf = requestAnimationFrame(passo);
        return;
      }

      if (stato === 'cartello'){
        if (trascorso < attesa){ raf = requestAnimationFrame(passo); return; }
        mostraCartello(null);
        if (cartelloDi === 0 && segmento === 0 && pausaIniziale > 0){ stato = 'lettura'; t0 = ora; inPausa(0); }
        else if (cartelloDi === 0 && segmento === 0){ iniziaSegmento(0, ora); }
        else { stato = 'movimento'; t0 = ora; }
        raf = requestAnimationFrame(passo);
        return;
      }

      if (stato === 'movimento'){
        const p = trascorso / (durata * durataRelativa(fasi[segmento], fasi[segmento+1]));
        if (p < 1){
          disegna(interpola(fasi[segmento], fasi[segmento+1], p, ritmo), segmento, p);
          raf = requestAnimationFrame(passo);
          return;
        }
        /* arrivati: si ferma sulla fase nuova */
        stato = 'pausa';
        t0 = ora;
        inPausa(segmento + 1);
        raf = requestAnimationFrame(passo);
        return;
      }

      /* pausa */
      if (trascorso < pausa){ raf = requestAnimationFrame(passo); return; }
      if (segmento + 1 >= fasi.length - 1){
        if (!ciclo){ ferma(); alTermine(); return; }
        stato = 'avvio'; t0 = null;
        partenza(ora);
        raf = requestAnimationFrame(passo);
        return;
      }
      iniziaSegmento(segmento + 1, ora);
      raf = requestAnimationFrame(passo);
    });
    stato = 'avvio';
    return true;
  }

  return {
    avvia: avvia,
    ferma: ferma,
    inCorso: function(){ return raf != null; }
  };
}

return { easeInOut, interpola, Lettore };
})();
/* ---- src/renderer/ui/manichino.js ---- */
const __vdm_src_renderer_ui_manichino_js = (function(){
/* Il manichino 3D delle giocatrici (18/09).
 *
 * Un corpo vero, fatto di volumi (testa, collo, torace, spalle, braccia,
 * cosce, polpacci, piedi), disegnato dalla scheda grafica con una luce di
 * lato: il chiaroscuro e' quello di un solido, non un disegno piatto.
 * Addosso la canotta e i pantaloncini della squadra.
 *
 * Si disegna UNA volta per colore e per inclinazione del campo, in una tela a
 * parte; poi campo.js la usa come figurina per ogni giocatrice. Senza WebGL
 * restituisce null e il campo ripiega sul disegno 2D. */

const ALTEZZA = 1.8;                 // metri: le misure qui sotto sono in metri
/* le scarpe: tomaia chiara e suola scura (8/12/2026) */
const SCARPA = [.95, .95, .93], SUOLA = [.20, .20, .22];
/* ---- SCARPE DIVERSE (20/12/2026) ----
 * Vince: «le scarpe», «diverse scarpe». Erano due costanti, cioe' dieci
 * paia identiche in campo: bianche con la suola nera, tutte. In una
 * squadra vera nessuno ha le scarpe del compagno — e' la cosa che i
 * giocatori scelgono piu' liberamente di tutte.
 * Sei paia, tomaia e suola, scelte dal numero di maglia come la pelle e
 * i capelli: cosi' lo stesso giocatore ha sempre le sue. */
const SCARPE = [
  {sc: [.95, .95, .93], su: [.20, .20, .22]},   // bianca, suola nera
  {sc: [.14, .15, .18], su: [.92, .92, .90]},   // nera, suola bianca
  {sc: [.95, .95, .93], su: [.86, .26, .16]},   // bianca, suola rossa
  {sc: [.17, .19, .26], su: [.95, .74, .16]},   // blu notte, suola gialla
  {sc: [.90, .91, .92], su: [.16, .38, .80]},   // bianca, suola blu
  {sc: [.84, .28, .18], su: [.93, .93, .91]}    // rossa, suola bianca
];
function scarpeDi(seme){
  const n = Math.abs(+seme || 0);
  return SCARPE[(n * 7 + 3) % SCARPE.length];
}
const PELLE = [0.90, 0.87, 0.84];    // il manichino senza seme, chiaro
/* IL COLORE DELLA PELLE (Vince, 8/12: «perche' gli omini sono bianchi? e
 * non hanno colore pelle?»). Era giusto: il manichino era [0.90, 0.87,
 * 0.84], cioe' quasi bianco, uguale per tutte. Una squadra non e' fatta
 * cosi'. Qui ci sono cinque incarnati, dal piu' chiaro al piu' scuro, e
 * ognuna pesca il suo dal NUMERO di maglia, come i capelli: lo stesso
 * numero da' sempre la stessa giocatrice, anche nel video esportato. */
const PELLI = [
  [0.96, 0.84, 0.73],
  [0.89, 0.73, 0.59],
  [0.78, 0.59, 0.43],
  [0.60, 0.42, 0.29],
  [0.42, 0.28, 0.19]
];
function pelleDi(seme){
  const n = Math.abs(+seme || 0);
  return PELLI[(n * 3 + 1) % PELLI.length];
}
/* ---- I CAPELLI (8/12/2026) ----
 * Vince: «ma non e' detto che siano donne», «dei capelli afro», «la coda»,
 * «capelli normali», «un biondo». Prima erano tutti uguali, calotta piu'
 * coda: cinque figure identiche in campo, e tutte con la coda.
 * Quattro tagli e cinque colori; quale tocca a chi lo decide il NUMERO di
 * maglia, cosi' la stessa giocatrice ha sempre la stessa testa e due in
 * campo insieme non si somigliano.
 * 0 corti · 1 coda · 2 afro · 3 rasati */
const TINTE = [
  [0.168, 0.138, 0.128],   // nero (20/12: era .115 — su una pelle scura
                           // faceva tutt'uno con la faccia; questo e'
                           // ancora nero ma prende luce e si stacca)
  [0.225, 0.145, 0.085],   // castano
  [0.165, 0.120, 0.090],   // castano scuro
  [0.620, 0.470, 0.215],   // biondo
  [0.330, 0.170, 0.085]    // ramato
];
/* 20/12/2026, Vince: «capelli lunghi no». La coda (taglio 1) esce dalla
 * rotazione: restano corti, afro e rasati. Il taglio 1 nel codice c'e'
 * ancora — se un giorno serve, basta rimetterlo in questa lista. */
const TAGLI = [0, 2, 0, 3, 2, 0, 3, 0, 2, 0, 3, 2];
function capelliDi(seme){
  const n = Math.abs(+seme || 0);
  return {taglio: TAGLI[n % TAGLI.length], tinta: TINTE[(n * 7 + 3) % TINTE.length]};
}
const CAPELLI = TINTE[0];

/* ---- LA CORPORATURA (20/12/2026) ----
 * Vince: «i nostri sembrano delle figurine», «tutte uguali con il corpo».
 * Aveva ragione e il codice lo diceva: pelle, capelli e altezza cambiavano,
 * il CORPO no — spalle, torace, fianchi, braccia e gambe avevano gli stessi
 * numeri per tutte. Cinque cloni con la testa diversa.
 * Adesso ogni numero di maglia pesca il suo fisico, come per la pelle: la
 * stessa giocatrice ce l'ha sempre uguale, anche nel video esportato, e due
 * in campo non si somigliano.
 * sp = spalle · tr = tronco · fi = fianchi · ar = braccia e gambe (1 = prima) */
const FISICI = [
  {sp: 1.14, tr: 1.08, fi: 1.02, ar: 1.15},   // spalle larghe, pesante
  {sp: 0.93, tr: 0.92, fi: 0.94, ar: 0.89},   // asciutta, leggera
  {sp: 1.06, tr: 1.00, fi: 0.98, ar: 1.03},   // media atletica
  {sp: 0.97, tr: 1.06, fi: 1.10, ar: 1.06},   // bacino largo
  {sp: 1.10, tr: 0.96, fi: 0.95, ar: 0.96},   // spalle larghe, snella
  {sp: 0.91, tr: 0.95, fi: 1.00, ar: 0.93}    // minuta
];
function corporaturaDi(seme){
  const n = Math.abs(+seme || 0);
  return FISICI[(n * 5 + 2) % FISICI.length];
}

/* ---- le forme ---- */
function ellissoide(c, r, colore, seg){
  const n = seg || 18, pos = [], nor = [], idx = [];
  for (let i = 0; i <= n; i++){
    const v = i / n * Math.PI, sv = Math.sin(v), cv = Math.cos(v);
    for (let j = 0; j <= n; j++){
      const h = j / n * Math.PI * 2, sh = Math.sin(h), ch = Math.cos(h);
      const x = sv * ch, y = cv, z = sv * sh;
      pos.push(c[0] + r[0] * x, c[1] + r[1] * y, c[2] + r[2] * z);
      const nx = x / r[0], ny = y / r[1], nz = z / r[2], l = Math.hypot(nx, ny, nz) || 1;
      nor.push(nx / l, ny / l, nz / l);
    }
  }
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++){
    const a = i * (n + 1) + j, b = a + n + 1;
    idx.push(a, b, a + 1, b, b + 1, a + 1);
  }
  return {pos, nor, idx, colore};
}

/* un tronco di cono fra due punti, con le sfere ai capi: braccia e gambe */
function arto(p0, p1, r0, r1, colore){
  const pezzi = [];
  /* 20/12: 30 lati su un braccio illuminato di taglio si contavano a uno
     a uno. A 44 il profilo e' curvo. */
  const n = 44, pos = [], nor = [], idx = [];
  const ax = [p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]];
  const L = Math.hypot(ax[0], ax[1], ax[2]) || 1;
  const a = [ax[0] / L, ax[1] / L, ax[2] / L];
  /* due vettori perpendicolari all'asse */
  let t = Math.abs(a[1]) < .9 ? [0, 1, 0] : [1, 0, 0];
  let b1 = [a[1] * t[2] - a[2] * t[1], a[2] * t[0] - a[0] * t[2], a[0] * t[1] - a[1] * t[0]];
  const lb = Math.hypot(b1[0], b1[1], b1[2]); b1 = b1.map(function(v){ return v / lb; });
  const b2 = [a[1] * b1[2] - a[2] * b1[1], a[2] * b1[0] - a[0] * b1[2], a[0] * b1[1] - a[1] * b1[0]];
  const pendenza = (r0 - r1) / L;
  for (let k = 0; k <= 1; k++){
    const p = k ? p1 : p0, r = k ? r1 : r0;
    for (let j = 0; j <= n; j++){
      const h = j / n * Math.PI * 2, c = Math.cos(h), s = Math.sin(h);
      const d = [b1[0] * c + b2[0] * s, b1[1] * c + b2[1] * s, b1[2] * c + b2[2] * s];
      pos.push(p[0] + d[0] * r, p[1] + d[1] * r, p[2] + d[2] * r);
      const nn = [d[0] + a[0] * pendenza, d[1] + a[1] * pendenza, d[2] + a[2] * pendenza];
      const l = Math.hypot(nn[0], nn[1], nn[2]);
      nor.push(nn[0] / l, nn[1] / l, nn[2] / l);
    }
  }
  for (let j = 0; j < n; j++) idx.push(j, j + n + 1, j + 1, j + n + 1, j + n + 2, j + 1);
  pezzi.push({pos, nor, idx, colore});
  pezzi.push(ellissoide(p0, [r0, r0, r0], colore, 20));
  pezzi.push(ellissoide(p1, [r1, r1, r1], colore, 20));
  return pezzi;
}
/* ---- TUBO: come arto(), ma TAGLIATO (20/12/2026) ----
 * Vince, guardando i pantaloncini ingranditi: «sono due wurstel attaccati
 * al busto», «e' quell'effetto che da' fastidio».
 * La causa, con il numero: arto() chiude le due estremita' con una SFERA
 * del raggio del cono (le due righe qui sopra). Per un braccio va bene —
 * e' la spalla, e' il polso. Per la gamba di un pantaloncino largo .104
 * vuol dire appiccicarci due palle da dieci centimetri di raggio: in
 * fondo non c'e' l'orlo, c'e' una semisfera. Da li' l'uovo, il wurstel,
 * il fondo tondo.
 * Un orlo e' un taglio netto, e dentro ci passa la coscia che lo riempie:
 * quindi niente calotte. */
function tubo(p0, p1, r0, r1, colore){
  return arto(p0, p1, r0, r1, colore).slice(0, 1);
}

/* ---- LA MANO (20/12/2026, quinto tentativo e quello buono) ----
 * Vince: «le maniiiii».
 * I quattro tentativi di oggi sono falliti tutti per lo stesso motivo
 * tecnico, scritto qui perche' non si ripeta: gli attrezzi che avevamo
 * non sanno fare una mano. `ellissoide` ha gli assi FISSI su x, y, z —
 * per quanto lo si schiacci, a braccio piegato il piatto punta da
 * un'altra parte; `tubo` e' orientato ma ha la sezione TONDA, e una mano
 * tonda e' un salsicciotto. Una mano e' piatta E orientata: serviva un
 * volume a sezione ELLITTICA che segue il braccio, e non c'era.
 * Questo lo fa. Si costruisce una terna attaccata al braccio:
 *   u = dal polso alla punta delle dita
 *   w = la larghezza del palmo (perpendicolare a u, tenuta orizzontale)
 *   v = lo spessore (u x w): e' il sottile
 * e si impilano anelli ellittici larghi w e spessi v lungo u. Il profilo
 * fa quello che fa una mano: stretto al polso, pieno nel palmo, ancora
 * largo alle nocche, arrotondato in punta. Il pollice e' un tubo corto
 * che esce dal palmo di lato, che li' si vede ed e' quello che fa
 * riconoscere una mano da una paletta. */
function manoPiatta(polso, centro, lungo, largo, spesso, verso, colore, rPolso){
  let ux = centro[0] - polso[0], uy = centro[1] - polso[1], uz = centro[2] - polso[2];
  let ul = Math.hypot(ux, uy, uz);
  if (!(ul > 1e-6)){ ux = 0; uy = -1; uz = 0; ul = 1; }
  ux /= ul; uy /= ul; uz /= ul;
  /* w: perpendicolare a u e il piu' orizzontale possibile, cosi' il
     piatto della mano guarda di lato come quello di una mano vera */
  /* ---- IL VERSO DEL PIATTO (20/12, correzione) ----
   * Prima w era sempre u x (0,0,1). Va bene per una mano che pende, ma
   * per una mano protesa IN AVANTI u e' quasi parallelo a z, il prodotto
   * si annulla e scattava un ripiego a caso: nel passaggio uscivano due
   * pale storte. Si prende l'asse del mondo MENO allineato alla mano
   * (l'alto o l'avanti): cosi' il piatto non degenera mai, ed e'
   * orizzontale sia per la mano che pende sia per quella protesa. */
  const V = Math.abs(uy) < Math.abs(uz) ? [0, 1, 0] : [0, 0, 1];
  let wx = uy * V[2] - uz * V[1], wy = uz * V[0] - ux * V[2], wz = ux * V[1] - uy * V[0];
  let wl = Math.hypot(wx, wy, wz);
  if (wl < 1e-4){ wx = 1; wy = 0; wz = 0; wl = 1; }
  wx /= wl; wy /= wl; wz /= wl;
  const vx = uy * wz - uz * wy, vy = uz * wx - ux * wz, vz = ux * wy - uy * wx;
  /* il profilo della mano: quota lungo u (0 = polso), mezza larghezza,
     mezzo spessore - in frazioni di «largo» e «spesso» */
  /* 20/12, Vince: le mani sembrano blocchetti. Il profilo finiva con un
   * anello largo (.46 x .32) e basta: un tubo TAGLIATO di netto, cioe'
   * uno spigolo vivo proprio sulla punta delle dita, che e' la parte
   * che si guarda. Adesso il profilo si chiude quasi a zero in punta e
   * si stringe anche al polso, con piu' passi in mezzo: il contorno e'
   * una curva, non una scatola. */
  /* ---- LE QUATTRO DITA (20/12, Vince: «ma anche le dita...?») ----
   * Il pezzo qui sotto adesso e' il PALMO e basta, e finisce al 58%
   * della mano; da li' in avanti ci sono quattro dita separate, una per
   * una, con lunghezze diverse. Prima era tutto un blocco solo: una
   * paletta con il pollice.
   * Le quote del profilo sono frazioni del palmo, non piu' di tutta la
   * mano. */
  const PALMO = lungo * .58;
  const PROFILO = [[.00, .30, .42], [.16, .70, .82], [.42, .96, .98],
                   [.72, 1.00, 1.00], [1.00, .95, .92]];
  /* ---- IL GRADINO AL POLSO (20/12) ----
   * Vince: ancora le mani. Il braccio finisce al polso con un raggio di
   * 29 mm e una sferetta che lo chiude; la mano, invece, nasceva a 12 mm
   * e sottile. Due pezzi di misura diversa nello stesso punto: si vedeva
   * l'anello. Adesso la prima sezione della mano E' il polso, tonda e
   * della sua stessa misura, e nelle due sezioni dopo si appiattisce nel
   * palmo: il passaggio non ha piu' un bordo. */
  const RP = rPolso || 0;
  const PESO = [1, .62, .22, 0, 0, 0, 0, 0];
  const n = 20, pos = [], nor = [], idx = [];
  PROFILO.forEach(function(q, qi){
    const w0 = RP > 0 ? (PESO[qi] || 0) : 0;
    const d = q[0] * PALMO,
          a = RP * w0 + q[1] * largo * (1 - w0),
          b = RP * w0 + q[2] * spesso * (1 - w0);
    for (let j = 0; j <= n; j++){
      const h = j / n * Math.PI * 2, cw = Math.cos(h) * a, cv = Math.sin(h) * b;
      pos.push(polso[0] + ux * d + wx * cw + vx * cv,
               polso[1] + uy * d + wy * cw + vy * cv,
               polso[2] + uz * d + wz * cw + vz * cv);
      /* la normale: fuori dall'ellisse, nel piano w-v */
      let nw = Math.cos(h) / a, nv = Math.sin(h) / b;
      const nl = Math.hypot(nw, nv) || 1; nw /= nl; nv /= nl;
      nor.push(wx * nw + vx * nv, wy * nw + vy * nv, wz * nw + vz * nv);
    }
  });
  for (let i = 0; i < PROFILO.length - 1; i++) for (let j = 0; j < n; j++){
    const a = i * (n + 1) + j, b = a + n + 1;
    idx.push(a, b, a + 1, b, b + 1, a + 1);
  }
  const pezzi = [{pos, nor, idx, colore}];
  /* LE DITA: quattro tubi che escono dal bordo del palmo, uno accanto
     all'altro lungo w, ognuno con la sua lunghezza. Indice, medio,
     anulare, mignolo: il medio e' il piu' lungo, il mignolo il piu'
     corto e anche il piu' sottile, e parte un po' piu' indietro. */
  const LUND = [.90, 1.00, .93, .74], GROSD = [1.00, 1.00, .94, .80], DIETRO = [.02, 0, .02, .10];
  const rd = largo * .235;
  for (let i = 0; i < 4; i++){
    /* 20/12, Vince: «ma sono staccate dalla mano». Il conto: l'indice e
       il mignolo stavano a 1,37 volte la mezza larghezza del palmo,
       cioe' FUORI dal palmo, sospesi di fianco. Dentro ci stanno con
       un passo di mezza mezza-larghezza: il piu' esterno arriva a .75,
       e col suo raggio tocca il bordo senza uscirne. */
    const off = (i - 1.5) * largo * .50;                  /* di lato, lungo w */
    const d0 = PALMO * (1 - .22) - lungo * DIETRO[i];     /* ben dentro il palmo */
    const d1 = PALMO + (lungo - PALMO) * LUND[i];
    const base = [polso[0] + ux * d0 + wx * off, polso[1] + uy * d0 + wy * off, polso[2] + uz * d0 + wz * off];
    const punt = [polso[0] + ux * d1 + wx * off * .94, polso[1] + uy * d1 + wy * off * .94,
                  polso[2] + uz * d1 + wz * off * .94];
    arto(base, punt, rd * GROSD[i], rd * GROSD[i] * .86, colore).forEach(function(x){ pezzi.push(x); });
  }
  /* IL POLLICE: esce dal palmo (al 30% della mano) di lato, verso
     «verso» (+1 destra, -1 sinistra), e punta un po' in avanti. */
  const base = [polso[0] + ux * PALMO * .40 + wx * largo * .60 * verso,
                polso[1] + uy * PALMO * .40 + wy * largo * .60 * verso,
                polso[2] + uz * PALMO * .40 + wz * largo * .60 * verso];
  const punta = [base[0] + ux * PALMO * .52 + wx * largo * .50 * verso,
                 base[1] + uy * PALMO * .52 + wy * largo * .50 * verso,
                 base[2] + uz * PALMO * .52 + wz * largo * .50 * verso];
  arto(base, punta, spesso * 1.15, spesso * .85, colore).forEach(function(x){ pezzi.push(x); });
  return pezzi;
}

/* il busto: anelli ellittici (larghezza, profondita') uno sopra l'altro */
/* 20/12/2026, Vince: «non capisco perche' non riesci a togliere il tessuto
 * oltre la linea bianca della V, tra il collo e il petto, solo li'».
 * La risposta era: il torace e' un solido di rivoluzione, una pila di
 * anelli interi, e un anello o c'e' tutto o non c'e'. Quindi busto()
 * impara a disegnare un ARCO invece del giro completo: ogni sezione puo'
 * portare in quinta e sesta posizione l'angolo di inizio e di fine.
 * Con questo la canotta si fa in due gusci: il torace nudo sotto, intero,
 * e la maglia sopra con il settore della scollatura mancante. */
function busto(sezioni, colore){
  const n = 46, pos = [], nor = [], idx = [];
  sezioni.forEach(function(s, i){
    const prec = sezioni[Math.max(0, i - 1)], succ = sezioni[Math.min(sezioni.length - 1, i + 1)];
    const dy = succ[0] - prec[0] || 1;
    const dw = (succ[1] - prec[1]) / dy, dd = (succ[2] - prec[2]) / dy;
    /* l'arco: da a1 ad a2. L'angolo 0 guarda avanti (+z), come sulBusto. */
    const a1 = s.length > 4 ? s[4] : 0, a2 = s.length > 5 ? s[5] : Math.PI * 2;
    for (let j = 0; j <= n; j++){
      const h = a1 + j / n * (a2 - a1), c = Math.sin(h), sn = Math.cos(h);
      pos.push(c * s[1], s[0], sn * s[2] + (s[3] || 0));
      /* la normale di una superficie ellittica che si allarga o si stringe */
      let nx = c / s[1], nz = sn / s[2], ny = -(c * c * dw / s[1] + sn * sn * dd / s[2]);
      const l = Math.hypot(nx, ny, nz) || 1;
      nor.push(nx / l, ny / l, nz / l);
    }
  });
  for (let i = 0; i < sezioni.length - 1; i++) for (let j = 0; j < n; j++){
    const a = i * (n + 1) + j, b = a + n + 1;
    idx.push(a, b, a + 1, b, b + 1, a + 1);
  }
  return {pos, nor, idx, colore};
}

/* ---- i quattro gesti (7/12/2026) ----
 * Regole dettate da Vince: chi passa distende le braccia in avanti, chi tira
 * stende il braccio in alto, chi palleggia usa una mano palleggiando, chi
 * blocca si ferma ed usa i gomiti al petto. Senza gesto resta la posa ad A.
 * Per ogni braccio: gomito, polso, centro della mano e i tre raggi della
 * mano (il palmo si gira col braccio). dx = il braccio destro (s = +1). */
/* 20/12: l'attacco del braccio segue le spalle allargate (.205 -> .224),
   se no il braccio partiva da dentro al torace e pendeva staccato. */
/* 20/12: con le spalle strette a 48 cm, l'attacco del braccio scende da
   .224 a .190, se no il bicipite partiva fuori dal deltoide. */
const SPALLA = {dx: [.190, 1.405, 0], sx: [-.190, 1.405, 0]};
const BRACCIA = {
  /* POSIZIONE FONDAMENTALE, non la posa ad A (Vince, 8/12: «le gambe
     piegate», «le braccia tese»). Prima stavano impalate con le braccia
     lungo i fianchi, da manichino di vetrina: in campo nessuno sta cosi'.
     Adesso: gomiti fuori, avambracci aperti, mani all'altezza della vita
     e un po' avanti - la posizione da cui si parte, si difende e si
     riceve. */
  /* 8/12, Vince: «le braccia se i giocatori non fanno nulla non sono
     larghe». Erano aperte a 43 cm dall'asse, mezzo metro piu' larghe delle
     spalle (che stanno a 20,5): sembravano a braccia aperte. Adesso
     scendono vicine al corpo, appena avanti, pronte. */
  /* 8/12, terzo giro: le mani stavano a 259 mm dall'asse e il fianco a
     168, quindi 91 mm di luce per lato: le braccia sembravano scostate.
     Adesso la mano sfiora l'anca (202 + 30 di mano = 232, il fianco 168
     piu' la stoffa). La mano non e' piu' una pallina: appesa lungo il
     corpo e' lunga in verticale e stretta di fianco. */
  '': {dx: {gomito: [.215, 1.205, .055], polso: [.207, 1.045, .175], mano: [.202, .985, .215], rMano: [.026, .072, .046]},
       sx: {gomito: [-.215, 1.205, .055], polso: [-.207, 1.045, .175], mano: [-.202, .985, .215], rMano: [.026, .072, .046]}},
  /* PASSAGGIO: le due braccia distese in avanti, la palla appena lasciata */
  /* 20/12: visto di fronte sembrava uno con le mani sui fianchi — i gomiti
   * stavano larghi .315 e le mani a .25, cioe' quasi sulla stessa verticale
   * del gomito. Adesso le braccia si chiudono in avanti: gomiti dentro,
   * mani vicine fra loro e piu' alte, come dopo un passaggio a due mani. */
  /* ---- PASSAGGIO (20/12/2026, dalle foto) ----
   * Nelle due figure di wikiHow il braccio a fine passaggio e' COMPLETAMENTE
   * TESO in avanti, e le mani sono aperte e girate in fuori. Qui la mano
   * arrivava a .545 col gomito ancora a .255: un braccio a meta' strada,
   * fermo prima di finire il gesto. Ora la mano va a .700 e il gomito la
   * segue, cosi' il braccio si legge dritto. */
  passaggio: {dx: {gomito: [.212, 1.348, .352], polso: [.148, 1.342, .596], mano: [.122, 1.338, .700], rMano: [.046, .042, .052]},
              sx: {gomito: [-.212, 1.348, .352], polso: [-.148, 1.342, .596], mano: [-.122, 1.338, .700], rMano: [.046, .042, .052]}},
  /* TIRO: il braccio destro steso in alto, il sinistro accompagna */
  /* TIRO — rifatto il 20/12. Prima il braccio saliva dritto di fianco
   * all'orecchio (mano a .25 di lato, 1.945 di altezza): visto di fronte
   * sembrava un saluto, e la palla finiva accanto alla testa invece che
   * sopra. Un tiro vero: gomito sotto la palla e in dentro, polso sopra
   * la fronte, mano davanti e alta, un po' avanti rispetto al corpo.
   * La mano sinistra sale di fianco alla palla, a sostegno. */
  /* ---- TIRO (20/12/2026, dalle foto di riferimento di Vince) ----
   * Nelle foto di spalle: le DUE mani stanno sulla palla, vicine, centrate
   * davanti alla fronte, e i GOMITI sono alti — all'altezza delle orecchie —
   * e larghi. Qui invece la mano destra stava a .118 di lato e la sinistra
   * a -.095: ventun centimetri di distanza, ma a due altezze diverse
   * (1.96 contro 1.79) e con il gomito sinistro basso a 1.38. Risultato:
   * una mano sopra la testa e l'altra ferma a mezz'aria, non due mani sulla
   * stessa palla. Adesso i due polsi stanno alla stessa quota e la palla ci
   * sta in mezzo. */
  tiro: {dx: {gomito: [.192, 1.552, .212], polso: [.148, 1.792, .218], mano: [.112, 1.908, .232], rMano: [.038, .046, .050]},
         sx: {gomito: [-.222, 1.542, .200], polso: [-.168, 1.782, .214], mano: [-.112, 1.888, .236], rMano: [.038, .042, .048]}},
  /* PALLEGGIO: una mano in basso avanti sulla palla, l'altra protegge */
  /* ---- PALLEGGIO (20/12/2026) ----
   * Vince, con il disegno di riferimento: «chi palleggia ha questa
   * postura». Nel disegno: busto basso e piegato in avanti, la mano che
   * palleggia sta IN BASSO e DAVANTI (non di fianco all'anca), e l'altro
   * braccio e' disteso in fuori a proteggere la palla dal difensore.
   * Qui la mano del palleggio stava a .955 di altezza e .232 avanti,
   * cioe' appena sotto il fianco: un braccio che penzola, non uno che
   * palleggia. E il braccio libero stava attaccato al corpo, invece di
   * fare quello che fa in campo: tenere lontano l'avversario. */
  palleggio: {dx: {gomito: [.248, 1.135, .180], polso: [.268, .905, .330], mano: [.272, .828, .372], rMano: [.046, .026, .052]},
              sx: {gomito: [-.300, 1.195, .150], polso: [-.395, 1.115, .330], mano: [-.418, 1.090, .392], rMano: [.044, .030, .050]}},
  /* FERMA CON LA PALLA (9/12, Vince: «c'e' il problema della palla che
     resta in aria»). Prima, chi aveva la palla senza fare niente stava
     nella posizione fondamentale, con le braccia giu' lungo i fianchi, e
     la palla si disegnava dove stava la mano destra: all'altezza
     dell'anca, di lato, senza nessuno che la tenesse. Sembrava appesa.
     Adesso c'e' una posa sua: le due mani davanti alla pancia, i gomiti
     larghi, come si tiene la palla prima di partire. */
  /* IL PALLEGGIO DA FERMA (9/12/2026, quinto giro). Vince: «la palla resta
   * in aria e non e' credibile». Con le braccia del palleggio normale la
   * mano sta a 95 cm e la palla le finiva sotto a mezz'aria, senza niente
   * che la toccasse. Qui il braccio scende: mano a 62 cm, un po' avanti,
   * e la palla le sta sotto a 45 - cioe' a un palmo. */
  palleggiofermo: {dx: {gomito: [.215, 1.050, .080], polso: [.205, .760, .190], mano: [.195, .620, .235], rMano: [.040, .044, .048]},
                   sx: {gomito: [-.225, 1.120, .010], polso: [-.215, .880, .060], mano: [-.205, .790, .090], rMano: [.040, .044, .048]}},
  conpalla: {dx: {gomito: [.210, 1.230, -.010], polso: [.165, 1.115, .110], mano: [.128, 1.075, .165], rMano: [.040, .044, .048]},
             sx: {gomito: [-.210, 1.230, -.010], polso: [-.165, 1.115, .110], mano: [-.128, 1.075, .165], rMano: [.040, .044, .048]}},
  /* RICEZIONE (20/12/2026, Vince: «chi riceve un passaggio»). Non c'era:
   * chi aspettava la palla stava nella posizione fondamentale, con le mani
   * all'altezza della vita, e la palla gli arrivava addosso senza che
   * nessuno la chiedesse. Chi riceve apre le mani verso chi passa, all'altezza
   * del petto, i gomiti morbidi e i palmi aperti in avanti: e' il bersaglio. */
  ricezione: {dx: {gomito: [.248, 1.235, .105], polso: [.205, 1.300, .300], mano: [.185, 1.320, .375], rMano: [.052, .058, .026]},
              sx: {gomito: [-.248, 1.235, .105], polso: [-.205, 1.300, .300], mano: [-.185, 1.320, .375], rMano: [.052, .058, .026]}},
  /* BLOCCO: ferma, i gomiti al petto e i pugni davanti */
  /* BLOCCO: 8/12, Vince: «quando si blocca le braccia sono sul proprio
     petto». Prima i pugni stavano 21 cm davanti, per aria: adesso gli
     avambracci sono incrociati e le mani appoggiate al torace, che davanti
     arriva a 12 cm. */
  blocco: {dx: {gomito: [.195, 1.17, .02], polso: [.085, 1.275, .125], mano: [.055, 1.292, .148], rMano: [.038, .041, .036]},
           sx: {gomito: [-.195, 1.17, .02], polso: [-.085, 1.275, .125], mano: [-.055, 1.292, .148], rMano: [.038, .041, .036]}}
};

/* ---- il movimento dolce delle braccia (7/12/2026) ----
 * Prima il gesto scattava: al primo fotogramma del passaggio le braccia
 * erano gia' arrivate. Adesso il braccio parte dalla posa normale, entra
 * nel gesto nel primo terzo e torna giu' alla fine, con una curva morbida
 * (smoothstep): niente scatti fra un tempo e l'altro.
 * I passi sono contati perche' ogni posa intermedia e' una figurina da
 * disegnare e da tenere: sei bastano, di piu' non si vedrebbero. */
/* QUANTE POSE INTERMEDIE SI DISEGNANO FRA UN GESTO E L'ALTRO.
 * Erano 6 (Vince, 8/12: «migliorare anche il movimento delle braccia»):
 * sui tre decimi di segmento della finestra voleva dire un salto ogni
 * cinquantesimo del movimento, e a occhio il braccio andava a scatti.
 * A 14 il passo e' meno della meta'; le figurine in piu' le regge la cache
 * (una per colore x angolo x tappa, che si svuota quando passa il tetto). */
/* ---- LE BRACCIA CHE SI MUOVONO (8/12/2026) ----
 * Le regole le ha dettate Vince: «se uno palleggia fa un movimento con un
 * braccio», «se passa distende le braccia in avanti e lascia la palla
 * dalle mani», «se tira alza il braccio». Le ultime due erano gia' nelle
 * pose BRACCIA e nella palla che vola: qui si aggiunge quello che mancava,
 * cioe' il movimento CONTINUO di chi corre e di chi palleggia.
 * La fase arriva gia' contata dal campo (faseDelPasso) attaccata alla posa
 * dopo una tilde, perche' solo il campo sa quanta strada ha fatto ognuno.
 * Sei pose per giro: ogni posa e' una figurina da disegnare e da tenere in
 * cassetta, e a occhio sei bastano. */
const PASSI_BRACCIA = 6;
/* il raggio della palla in metri: in omino() si disegna grande H*.062 su una
   figura alta 1,90, cioe' 11,8 cm. Serve qui per non farla sprofondare. */
const R_PALLA = .118;
function dondola(br, onda, gesto, velo){
  velo = Math.max(0, Math.min(1, velo || 0));
  if (!(onda >= 0)) return br;
  /* chi tira, chi passa e chi blocca sta nella sua posa: non dondola */
  if (gesto === 'tiro' || gesto === 'passaggio' || gesto === 'blocco'
      || gesto === 'conpalla' || gesto === 'palleggiofermo') return br;
  const a = onda / PASSI_BRACCIA * Math.PI * 2, sn = Math.sin(a);
  const m = {};
  if (gesto === 'palleggio'){
    /* UN BRACCIO SOLO, il destro, che pompa in giu' e torna su. La palla
       si disegna dove sta la mano (omino(), p.conPalla), quindi rimbalza
       da sola senza toccare il disegno della palla. */
    const giu = (1 - Math.cos(a)) * .5;
    m.dx = {gomito: [br.dx.gomito[0], br.dx.gomito[1] - giu * .055, br.dx.gomito[2] + giu * .022],
            polso:  [br.dx.polso[0],  br.dx.polso[1]  - giu * .120, br.dx.polso[2]  + giu * .038],
            mano:   [br.dx.mano[0],   br.dx.mano[1]   - giu * .145, br.dx.mano[2]   + giu * .045],
            rMano:  br.dx.rMano};
    /* il sinistro protegge e accompagna appena */
    m.sx = {gomito: br.sx.gomito, polso: br.sx.polso,
            mano: [br.sx.mano[0], br.sx.mano[1] + sn * .020, br.sx.mano[2] + sn * .015],
            rMano: br.sx.rMano};
    return m;
  }
  /* corsa: le braccia vanno avanti e indietro, una contro l'altra.
     20/12, Vince: «la corsa di quei video e' diversa dalla nostra». Da
     loro chi corre spinge: il braccio va avanti fino al petto e indietro
     dietro l'anca. Qui l'oscillazione era fissa e piccola, uguale a
     passo d'uomo e a sprint; adesso cresce con la velocita', fino al
     doppio. */
  const amp = .62 + velo * 1.05;
  ['dx', 'sx'].forEach(function(l, i){
    const v = (i ? -sn : sn) * amp;
    m[l] = {gomito: [br[l].gomito[0], br[l].gomito[1] + v * .020, br[l].gomito[2] + v * .050],
            polso:  [br[l].polso[0],  br[l].polso[1]  + v * .038, br[l].polso[2]  + v * .105],
            mano:   [br[l].mano[0],   br[l].mano[1]   + v * .044, br[l].mano[2]   + v * .125],
            rMano:  br[l].rMano};
  });
  return m;
}
const PASSI_GESTO = 14;
function fra(a, b, t){ return a + (b - a) * t; }
function punto3(a, b, t){ return [fra(a[0], b[0], t), fra(a[1], b[1], t), fra(a[2], b[2], t)]; }
/* ---- LE BRACCIA AMMORTIZZANO (20/12/2026) ----
   Vince, guardando i loro: «quando qualcuno di la' passa la palla, le
   braccia ammortizzano i movimenti». Chi riceve non resta con le braccia
   tese come un attaccapanni: le ALLUNGA incontro alla palla e poi le
   LASCIA RIENTRARE al petto, assorbendo il colpo. Era una posa fissa.
   Qui il gesto si percorre in due tempi: fino a meta' si va oltre la
   posa (il 18% piu' avanti, incontro alla palla), poi si rientra. */
function assorbi(br, t){
  const fuori = t < .45 ? (t / .45) * .18 : .18 * (1 - (t - .45) / .55) - .07 * ((t - .45) / .55);
  if (Math.abs(fuori) < .004) return br;
  const m = {};
  ['dx', 'sx'].forEach(function(l){
    m[l] = {gomito: [br[l].gomito[0], br[l].gomito[1], br[l].gomito[2] * (1 + fuori)],
            polso:  [br[l].polso[0],  br[l].polso[1],  br[l].polso[2] * (1 + fuori * 1.6)],
            mano:   [br[l].mano[0],   br[l].mano[1],   br[l].mano[2] * (1 + fuori * 1.9)],
            rMano:  br[l].rMano};
  });
  return m;
}

function bracciaFuse(da, gesto, t){
  if (gesto === 'ricezione') return assorbi(BRACCIA.ricezione, Math.max(0, Math.min(1, t)));
  const fine = BRACCIA[gesto] || BRACCIA[''];
  const via = BRACCIA[da] || BRACCIA[''];
  if (via === fine) return fine;
  if (t >= 1) return fine;
  if (t <= 0) return via;
  const mezzo = {};
  ['dx', 'sx'].forEach(function(l){
    mezzo[l] = {gomito: punto3(via[l].gomito, fine[l].gomito, t),
                polso:  punto3(via[l].polso,  fine[l].polso,  t),
                mano:   punto3(via[l].mano,   fine[l].mano,   t),
                rMano:  punto3(via[l].rMano,  fine[l].rMano,  t)};
  });
  return mezzo;
}
/* il «quanto» lo conta il campo (ui/campo.js): ogni gesto parte da dove e'
   comparso e ci mette un pezzo di tempo ad arrivare, anche quando compare a
   meta' strada, come il passaggio quando la palla lascia la mano. */

/* ---- le gambe piegate (7/12/2026) ----
 * Quanto piega ogni gesto: 0 = gamba dritta, 1 = accosciata piena. Chi
 * palleggia e chi blocca stanno bassi, chi tira sta gia' salendo, chi sta
 * fermo tiene solo un filo di molla nelle ginocchia.
 * Il bacino scende e il ginocchio va avanti; tutto quello che sta sopra
 * l'anca (busto, testa, spalle, braccia) scende con lui, se no la figura
 * si allungherebbe come un elastico. I piedi restano per terra. */
/* 8/12: la posa normale era .09, cioe' gamba praticamente dritta. In
 * posizione fondamentale il ginocchio e' piegato davvero: .4. */
/* 8/12, secondo giro (Vince: «la postura si», «piegati leggermente in
   avanti le gambe piegate»): le ginocchia scendono ancora. */
/* 20/12: chi palleggia sta PIU' BASSO (.74 -> 1.05) e piu' avanti col
 * busto, come nel disegno di riferimento: in palleggio ci si abbassa, non
 * si resta in piedi muovendo un braccio. */
const PIEGA = {'': .55, passaggio: .42, tiro: .17, palleggio: 1.05, blocco: .74, palleggiofermo: .95, conpalla: .50};
function quantoGiu(piega){ return .17 * piega; }
function quantoAvanti(piega){ return .05 * piega; }
function pigaDi(da, gesto, t){
  const a = PIEGA[da] == null ? PIEGA[''] : PIEGA[da];
  const b = PIEGA[gesto] == null ? PIEGA[''] : PIEGA[gesto];
  return fra(a, b, t);
}
/* le braccia abbassate e portate avanti come il busto */
function spostaBraccia(br, giu, avanti){
  const m = {};
  ['dx', 'sx'].forEach(function(l){
    m[l] = {gomito: [br[l].gomito[0], br[l].gomito[1] - giu, br[l].gomito[2] + avanti],
            polso:  [br[l].polso[0],  br[l].polso[1]  - giu, br[l].polso[2]  + avanti],
            mano:   [br[l].mano[0],   br[l].mano[1]   - giu, br[l].mano[2]   + avanti],
            rMano:  br[l].rMano};
  });
  return m;
}

/* quanto sta basso un difensore: 1,3 contro lo 0,55 di chi sta fermo in
 * attacco, cioe' le anche 22 cm piu' giu' invece di 9 (8/12/2026). */
/* 20/12: il difensore sta piu' basso (1.3 -> 1.52). Con le braccia alzate
 * al petto, se resta alto sulle gambe sembra che saluti invece di difendere:
 * la postura di difesa e' braccia su E sedere giu'. */
const PIEGA_DIFESA = 1.52;
/* E LE BRACCIA LARGHE (8/12, Vince: «bassa sulle gambe e braccia larghe»).
 * In attacco a riposo la mano sta a 20 cm dall'asse; qui a 51, cioe' poco
 * piu' di un metro da una mano all'altra, aperte e basse come si sta a
 * difendere. Vale per qualunque gesto: un difensore non palleggia e non
 * tira. */
/* ---- LA POSTURA DEL DIFENSORE (rifatta il 20/12/2026) ----
 * Vince: «vedi il difensore come ha la postura». Nel riferimento che mi ha
 * fatto vedere i difensori tengono le braccia aperte ALL'ALTEZZA DEL PETTO,
 * palmi in fuori, pronte a togliere la linea di passaggio.
 * Qui le mani stavano a 97 cm, cioe' all'anca: braccia larghe ma cascanti,
 * una postura da chi aspetta, non da chi difende. Adesso salgono a 1,21 —
 * poco sotto la spalla — e vengono un po' avanti, dove sta l'attaccante. */
/* ---- LE BRACCIA DEL DIFENSORE (20/12/2026) ----
 * Guardato il difensore senza palla nel video di riferimento: le braccia
 * sono APERTE, quasi orizzontali, e le mani stanno all'altezza delle
 * spalle o appena sotto - e' cosi' che si occupa spazio e si tolgono le
 * linee di passaggio. Qui le mani stavano a 1,21, cioe' venti centimetri
 * SOTTO la spalla (1,405) e larghe 53: braccia larghe ma cascanti, da
 * chi aspetta. Adesso 1,345 di altezza e 61 di larghezza, col gomito un
 * filo piu' basso del polso, che e' quello che dà la curva al braccio
 * invece dello stecco dritto.
 * Le MANI: erano ellissoidi alti e stretti (34 mm in larghezza, 58 in
 * altezza), cioe' mani messe in verticale. Con il braccio aperto di lato
 * quella mano si vede di taglio e il braccio finisce tronco, senza mano.
 * Un difensore tiene i palmi rivolti avanti, quindi la mano e' LARGA nel
 * verso del braccio: 54 di larghezza, 42 di altezza. */
/* ---- LE BRACCIA IN CORSA (20/12/2026) ----
   Gomito piegato quasi a squadra, avambraccio avanti e un po' dentro,
   mano chiusa all'altezza della vita: e' la posa da cui dondola() fa
   partire l'oscillazione avanti-indietro. */
/* ---- CHI ASPETTA LA PALLA (20/12/2026) ----
   Vince, sui video di HoopArc: «le pose anche». Da loro nessuno sta
   impalato: chi non ha la palla la CHIEDE — gomiti staccati, avambracci
   avanti, mani aperte all'altezza del petto. Da noi tutti gli attaccanti
   fermi stavano nella posizione fondamentale, mani sui fianchi: dieci
   figure nella stessa identica posa. */
/* 20/12, secondo giro: con le mani a 1.236 e i gomiti stretti a .218 le
   due mani finivano davanti al viso — una guardia da pugile. Le mani
   scendono all'altezza della cintura e si aprono in fuori: pronte, non
   alzate. */
const BRACCIA_PRONTE = {
  dx: {gomito: [.212, 1.218, .048], polso: [.236, 1.140, .218], mano: [.244, 1.118, .292], rMano: [.044, .050, .040]},
  sx: {gomito: [-.212, 1.218, .048], polso: [-.236, 1.140, .218], mano: [-.244, 1.118, .292], rMano: [.044, .050, .040]}
};

const BRACCIA_CORSA = {
  dx: {gomito: [.208, 1.185, .030], polso: [.196, 1.198, .232], mano: [.188, 1.205, .312], rMano: [.030, .058, .046]},
  sx: {gomito: [-.208, 1.185, .030], polso: [-.196, 1.198, .232], mano: [-.188, 1.205, .312], rMano: [.030, .058, .046]}
};

const BRACCIA_DIFESA = {
  dx: {gomito: [ .372, 1.318, .105], polso: [ .552, 1.336, .178], mano: [ .648, 1.349, .212], rMano: [.054, .042, .046]},
  sx: {gomito: [-.372, 1.318, .105], polso: [-.552, 1.336, .178], mano: [-.648, 1.349, .212], rMano: [.054, .042, .046]}
};
/* 20/12: anche senza gesto le ginocchia restano un po' piegate. Prima solo
 * la difesa (PIEGA_DIFESA) e chi fa un gesto si piegava: tutti gli altri
 * stavano impalati, gambe dritte, da statua. In campo nessuno sta cosi'. */
/* ---- NESSUNO STA SULL'ATTENTI (20/12/2026) ----
 * Vince, col nostro accanto al loro: «il confronto e' impietoso», «si
 * piegano sulle gambe».
 * La differenza piu' grossa a colpo d'occhio non era la grafica: era la
 * POSA. Chi non stava facendo un gesto aveva piega .22 - ginocchia dritte
 * - e i piedi uniti, cioe' la posizione di un soldatino. In campo non ci
 * sta nessuno cosi': anche chi aspetta tiene le ginocchia morbide e i
 * piedi larghi quanto le spalle, pronto a partire.
 * .60 e' il ginocchio morbido dell'attaccante pronto; la difesa resta a
 * 1.52, che e' un'altra cosa (seduto sulle gambe). */
const PIEGA_MINIMA = 0.60;
/* ---- NON SONO TUTTI LO STESSO (20/12/2026) ----
   Anche con la posa giusta, dieci figure identiche restano dieci copie.
   Qui ogni figura prende il suo scostamento, sempre lo stesso perche'
   nasce dal numero di maglia: un braccio piu' alto, i gomiti piu' o meno
   aperti, una mano piu' avanti. Pochi centimetri, ma da lontano e' la
   differenza fra una squadra e una fila di manichini. */
function vezzosa(br, v){
  const m = {};
  ['dx', 'sx'].forEach(function(l, i){
    const q = v * (i ? -1 : 1), a = 1 + v * .22;
    m[l] = {gomito: [br[l].gomito[0] * a, br[l].gomito[1] + q * .030, br[l].gomito[2] + v * .024],
            polso:  [br[l].polso[0] * a,  br[l].polso[1]  + q * .046, br[l].polso[2]  + v * .052],
            mano:   [br[l].mano[0] * a,   br[l].mano[1]   + q * .055, br[l].mano[2]   + v * .066],
            rMano:  br[l].rMano};
  });
  return m;
}

function corpo(maglia, pantaloncini, daGesto, aGesto, quanto, chioma, pelle, onda, difende, fisico, calzature, velo, vezzo){
  velo = Math.max(0, Math.min(1, velo || 0));
  vezzo = vezzo || 0;
  const P = pelle || PELLE, pezzi = [];
  /* la corporatura di questa giocatrice: 1 dappertutto = il corpo di prima */
  const F = fisico || {sp: 1, tr: 1, fi: 1, ar: 1};
  /* le scarpe di questo giocatore (tomaia e suola). I due nomi SCARPA e
     SUOLA qui dentro coprono le costanti di prima, quindi il ripiego NON
     puo' nominarle: nel corpo della funzione quei nomi sono gia' questi
     due, e leggerli prima della riga che li crea fa saltare tutto. Si
     prende la prima paia della tavolozza, che e' la bianca di sempre. */
  const CZ = calzature || SCARPE[0];
  const SCARPA = CZ.sc, SUOLA = CZ.su;
  /* allarga una sezione del busto (y, mezza larghezza, mezza profondita') */
  const larga = function(a, k){ return [a[0], a[1] * k, a[2] * k, a[3] || 0]; };
  const da = BRACCIA[daGesto || ''] ? (daGesto || '') : '';
  const gesto = BRACCIA[aGesto || ''] ? (aGesto || '') : '';
  const t = quanto == null ? 1 : quanto;
  const piega = difende ? PIEGA_DIFESA : Math.max(PIEGA_MINIMA, pigaDi(da, gesto, t));
  /* ---- LA CORSA PIU' NATURALE (20/12/2026) ----
   * Vince: «bisogna rendere piu' naturale la corsa». Chi correva restava
   * dritto e alla stessa altezza: sembrava trascinato. Due cose, piccole,
   * che fanno il passo: il corpo SALE E SCENDE due volte per ciclo (si
   * carica sulla gamba che appoggia) e il busto si inclina un filo in
   * avanti, come chi spinge. Chi sta fermo ha onda < 0 e non si muove. */
  /* ---- IL TIRO E' UN SALTO (20/12/2026) ----
     Vince, sui video di HoopArc: «saltano», «tirano passano». Il nostro
     tiro era una posa in piedi: le braccia salivano e i piedi restavano
     incollati al parquet. Un tiro vero parte da terra, stacca e ricade.
     'quanto' va da 0 a 1 lungo il gesto: mezzo seno, e la figura sale di
     trenta centimetri a meta' strada. L'ombra resta a terra, come deve. */
  const stacco = (aGesto === 'tiro') ? Math.sin(Math.PI * Math.max(0, Math.min(1, quanto))) * .30 : 0;
  const corre = (onda >= 0) && gesto !== 'tiro';
  const salto = corre ? (1 - Math.cos(onda / PASSI_BRACCIA * Math.PI * 4)) * .5 : 0;
  const giu = quantoGiu(piega) + salto * .028 - stacco,
        avanti = quantoAvanti(piega) + (corre ? .026 : 0);
  /* LA CHINATA IN AVANTI (8/12/2026, Vince: «piegati leggermente in avanti
   * le gambe piegate»). Prima il busto scendeva e basta, dritto come un
   * palo: ora ruota attorno all'anca (1,02 m da terra), quindi piu' sali e
   * piu' sei avanti. Vale solo quando le ginocchia sono piegate: chi tira,
   * che sta salendo, resta dritto. */
  const china = function(y){ return (y - 1.02) * .20 * piega; };
  /* ---- LE BRACCIA DI CHI CORRE (20/12/2026) ----
     Chi correva teneva le braccia distese lungo i fianchi e le dondolava:
     da lontano sembrava camminare in corridoio. Chi corre piega i gomiti
     e porta gli avambracci avanti; sotto una certa velocita' resta la
     posizione fondamentale. */
  const partenza = difende ? BRACCIA_DIFESA
                   : (velo > .34 && !gesto ? BRACCIA_CORSA
                      : (!gesto && !daGesto ? vezzosa(BRACCIA_PRONTE, vezzo) : bracciaFuse(da, gesto, t)));
  const braccia = dondola(spostaBraccia(partenza, giu, avanti + china(1.41)), onda, difende ? 'blocco' : gesto, velo);
  /* ---- LE GAMBE CHE CAMMINANO (8/12/2026, Vince: «Sì, le gambe») ----
   * Stessa fase delle braccia (faseDelPasso, contata sulla strada fatta) ma
   * incrociata: col braccio destro avanti va avanti la gamba SINISTRA, come
   * cammina una persona. Il piede che viene avanti si alza da terra, quello
   * che resta indietro sta giu'. Chi tira, chi passa e chi blocca ha i piedi
   * piantati, esattamente come le braccia non dondolano. */
  /* 8/12, Vince: «il pivot che si muove pero' non muove le gambe». Era il
   * filtro qui sotto: escludeva il blocco, e il pivot che CORRE a mettere
   * il blocco ha il gesto 'blocco' per tutto il tragitto, quindi arrivava
   * scivolando. Le gambe adesso camminano con qualunque gesto tranne il
   * tiro (li' si sta saltando); le braccia no, quelle restano al petto
   * come ha chiesto lui. Chi sta fermo ha onda = -1 e non si muove. */
  const cammina = (onda >= 0) && gesto !== 'tiro';
  const faseP = cammina ? Math.sin(onda / PASSI_BRACCIA * Math.PI * 2) : 0;
  const aggiungi = function(x){ if (Array.isArray(x)) x.forEach(function(y){ pezzi.push(y); }); else pezzi.push(x); };
  /* una sezione del busto abbassata e inclinata in avanti */
  const sez = function(a){ return [a[0] - giu, a[1], a[2], (a[3] || 0) + avanti + china(a[0])]; };
  /* testa e collo */
  const zt = avanti * 1.3 + china(1.665);
  /* ---- LA TESTA ERA DA PUPAZZO (20/12/2026) ----
     Vince, mettendo i nostri video accanto a HoopArc: «proporzioni».
     Misurato sul fermo immagine, figura intera: dal cucuzzolo dei capelli
     al mento 102 pixel su 652 di altezza, cioe' UNA TESTA OGNI 6,4 di
     persona. Un corpo atletico sta a 7,5: e' esattamente la differenza
     fra un omino di gomma e un giocatore.
     Rifare le quote di tutto il corpo avrebbe voluto dire rimettere mano
     a cento misure; si rimpicciolisce invece la testa del 13% attorno al
     suo centro, e con lei ogni pezzo del volto — occhi, naso, bocca,
     orecchie, capelli — che da qui in giu' passano per TY/TX/TZ/TR.
     Cosi' niente esce dal cranio e le proporzioni del viso restano. */
  const KT = .87;
  /* ---- IL COLLO ERA SPARITO (20/12/2026, secondo giro sui corpi) ----
     Rimpicciolita la testa, il mento e' salito da 1.560 a 1.574 mentre il
     collo arriva a 1.585: la testa poggiava direttamente sulle spalle,
     incassata come quella di un pupazzo. La testa si alza di 2,8 cm
     (centro a 1.693): fra il mento e la spalla resta il collo, che su un
     atleta si vede sempre. */
  const CT = 1.693;
  const TY = function(y){ return CT + (y - 1.665) * KT; };
  const TX = function(x){ return x * KT; };
  const TZ = function(dz){ return dz * KT; };
  const TR = function(r){ return [r[0] * KT, r[1] * KT, r[2] * KT]; };
  aggiungi(ellissoide([0, TY(1.665) - giu, zt], TR([.078, .105, .09]), P, 30));
  /* CAPELLI: la calotta sta INDIETRO di 12 mm perche' la faccia guarda
   * avanti (+z) e non si deve coprire. Poi, secondo il taglio, la coda o
   * il volume dell'afro. */
  const ch = chioma || {taglio: 0, tinta: CAPELLI};
  const TC = ch.tinta || CAPELLI;
  /* LA CALOTTA DEVE STARE FUORI DALLA TESTA (8/12, secondo giro: «i capelli
   * sono troppo chiari» - non erano chiari, erano DENTRO. La testa e'
   * [.078,.105,.09] e la calotta era [.083,.086,.093]: piu' bassa e appena
   * piu' larga, quindi il cranio le usciva attraverso e si vedeva solo un
   * filo scuro sul bordo. Adesso la calotta e' piu' grande della testa in
   * tutte e tre le misure, e alzata: copre sopra e dietro, la faccia no. */
  if (ch.taglio === 3){
    /* rasati: un velo aderente, ma comunque fuori dal cranio */
    aggiungi(ellissoide([0, TY(1.676) - giu, zt + TZ(-.022)], TR([.086, .108, .096]), TC, 22));
  } else if (ch.taglio === 2){
    /* AFRO (20/12/2026). Vince: «il secondo chi e'? Batman, che ha una
       maschera nera». Il conto: la testa e' profonda .09 e sta a zt, cioe'
       la faccia arriva a zt+.090; l'afro era largo .127 centrato a
       zt-.034, cioe' arrivava a zt+.093 — TRE MILLIMETRI OLTRE LA FACCIA.
       Gliela copriva, e su una pelle scura il risultato era una palla nera
       con due occhi: una maschera.
       Adesso sta indietro (zt-.062) e meno profondo (.112): arriva a
       zt+.050, quaranta millimetri dietro il viso. */
    aggiungi(ellissoide([0, TY(1.700) - giu, zt + TZ(-.062)], TR([.124, .122, .112]), TC, 28));
  } else {
    aggiungi(ellissoide([0, TY(1.690) - giu, zt + TZ(-.030)], TR([.094, .112, .104]), TC, 26));
  }
  /* la frangia: una fetta davanti in alto, cosi' il taglio si legge anche
     di fronte senza coprire la faccia */
  if (ch.taglio !== 3)
    aggiungi(ellissoide([0, TY(1.752) - giu, zt + TZ(.028)], TR([.082, .042, .062]), TC, 20));
  /* IL VOLTO (8/12/2026, Vince: «i volti dei giocatori»).
   * Niente texture: sono volumi come il resto del corpo, quindi la luce del
   * palazzetto li illumina insieme alla testa e girando la figura
   * spariscono da soli (ci pensa il buffer di profondita'): non serve
   * sapere se la faccia guarda la camera.
   * Le misure sono in metri sulla testa [.078,.105,.09] centrata a 1.665,
   * e ogni pezzo sporge di 3-5 mm dal cranio, se no resta dentro e non si
   * vede - l'errore gia' fatto coi capelli l'8/12. Per lo stesso motivo la
   * calotta e' stata arretrata qui sopra da 14 a 30 mm. */
  /* 8/12, secondo giro (Vince: «occhi naso e orecchie e bocca piu'
   * visibili»): ogni pezzo e' stato ingrossato e portato piu' fuori dal
   * cranio, il sopracciglio scurito (sui capelli chiari spariva) e sono
   * state aggiunte le orecchie, che prima non c'erano. */
  const BIANCO = [.95, .94, .91], IRIDE = [.11, .08, .07];
  const SOPRA = [TC[0] * .62, TC[1] * .58, TC[2] * .56];
  [-1, 1].forEach(function(o){
    /* il bianco dell'occhio, schiacciato come una lente */
    aggiungi(ellissoide([o * TX(.032), TY(1.678) - giu, zt + TZ(.0730)], TR([.023, .017, .013]), BIANCO, 14));
    /* la pupilla sporge un filo di piu', cosi' sta davanti al bianco */
    aggiungi(ellissoide([o * TX(.032), TY(1.677) - giu, zt + TZ(.0765)], TR([.0125, .0125, .012]), IRIDE, 12));
    /* il sopracciglio, dei capelli ma scurito */
    aggiungi(ellissoide([o * TX(.034), TY(1.699) - giu, zt + TZ(.0695)], TR([.027, .009, .012]), SOPRA, 12));
    /* L'ORECCHIO: deve uscire di 7 mm dalla calotta dei capelli (larga
     * .094), se no resta dentro e non si vede. Col taglio afro sparisce,
     * ed e' giusto cosi'. */
    aggiungi(ellissoide([o * TX(.080), TY(1.663) - giu, zt + TZ(-.008)], TR([.016, .028, .021]), P, 14));
  });
  /* il naso: solo un volume, il colore lo fa la luce */
  aggiungi(ellissoide([0, TY(1.657) - giu, zt + TZ(.088)], TR([.014, .022, .016]), P, 16));
  /* la bocca: la pelle scurita sul rosso */
  aggiungi(ellissoide([0, TY(1.631) - giu, zt + TZ(.081)], TR([.026, .010, .011]),
                      [Math.min(1, P[0] * .70), P[1] * .34, P[2] * .36], 14));
  if (ch.taglio === 1){
    /* la coda: l'attacco alla nuca e il ciuffo che scende */
    aggiungi(ellissoide([0, TY(1.642) - giu, zt + TZ(-.092)], TR([.042, .044, .040]), TC, 18));
    aggiungi(arto([0, TY(1.630) - giu, zt + TZ(-.098)], [0, TY(1.495) - giu, zt + TZ(-.132)], .036 * KT, .024 * KT, TC));
  }
  /* IL COLLO (20/12, taratura): era .05 di raggio, cioe' 31 cm di
     circonferenza - un collo da impiegato. Un cestista sta sui 40, e in
     piu' qui il collo spariva fra le spalle: adesso .063, e si vede. */
  aggiungi(arto([0, 1.5 - giu, -.005 + avanti + china(1.5)], [0, 1.585 - giu, avanti * 1.15 + china(1.585)], .063, .056, P));
  /* canotta: dalle spalle ai fianchi (y, mezza larghezza, mezza profondita', spostamento in avanti) */
  /* dal torace in su comanda la larghezza delle spalle, sotto il tronco */
  /* 20/12/2026 — IL BUSTO ERA UN TUBO. Le spalle misuravano .18 di mezza
   * larghezza (36 cm in tutto) e la vita .138 (28 cm): otto centimetri di
   * differenza su tutto il torace, cioe' nessuna. Un corpo atletico ha le
   * spalle larghe il doppio della vita. Adesso: vita stretta a .134,
   * petto pieno a .190, spalle a .212 (42 cm, e con le corporature larghe
   * si arriva a 48). E' la forma a V che manca alle figurine. */
  /* 20/12, secondo giro: visto DI PROFILO il busto era di cartone — .118
   * di mezza profondita' al petto contro .190 di mezza larghezza. Un
   * torace vero e' profondo quasi quanto e' largo meno un terzo. */
  /* ---- LA CANOTTA SVASATA (20/12/2026, terzo giro) ----
   * Vince: «anche la maglia e' totalmente aderente», «non puoi vederlo dal
   * video». Guardato il fotogramma ravvicinato del riferimento: la loro
   * canotta NON segue il torace. Sotto il petto si apre a campana, sta
   * staccata dal fianco e scende a COPRIRE la vita del pantaloncino; in
   * fondo ha un filo di bordo colorato che ne segue l'orlo svasato.
   * Qui invece si stringeva alla vita (.134, piu' stretta del bacino) e
   * finiva a 1.02: un calco del busto, una canottiera attillata. Adesso il
   * punto stretto resta il torace alto, ma da li' in giu' la stoffa si
   * riapre fino a .176 e arriva a .985, sotto l'orlo dei pantaloncini
   * (che stanno a 1.04): e' la stoffa che cade. */
  /* il fondo della canotta deve restare DENTRO il bacino del pantaloncino
     (largo .170): a .176 sporgeva, e fra le gambe si vedeva il suo disco
     di chiusura illuminato da sotto — un cuneo chiaro all'inguine. */
  /* ---- LA DIVISA DIPINTA (20/12/2026) ----
   * Vince: «ma le divise devono essere per forza fatte cosi'?». No, e la
   * domanda ha chiuso mezza giornata di guai.
   * Fino a qui la divisa era MODELLATA: la canotta un solido di stoffa
   * attorno al torace, i pantaloncini un bacino piu' due gambe, tutti
   * volumi separati da incastrare col corpo. Da li' venivano, uno dopo
   * l'altro, il mutandone, lo spacco che si richiudeva, il cuneo di coscia
   * nuda all'inguine, la canotta che sbucava sotto i pantaloncini: ogni
   * incastro sistemato ne apriva un altro da un'altra angolazione.
   * Nel riferimento non fanno cosi': il loro e' un corpo unico e la divisa
   * e' COLORE sopra. Il torace e' blu perche' la canotta e' blu, non
   * perche' ci sia una canotta. Cosi' non c'e' niente da incastrare, e da
   * nessun lato si apre niente.
   * Qui: un profilo solo dall'inguine (.845) alle spalle, spezzato in due
   * pezzi che condividono la sezione della vita (1.045) — sotto color
   * pantaloncini, sopra color maglia. Stesso profilo, due colori: la linea
   * fra i due E' l'orlo della canotta. */
  /* 20/12, Vince mettendo a confronto: «ma vedi quei pantaloncini a sx e i
   * nostri». Dipinti sulla coscia erano puliti ma ADERENTI — dei leggings.
   * Nel riferimento il pantaloncino e' una campana: la stoffa e' piu'
   * larga della gamba e scende svasata, e le gambe escono da sotto.
   * Si puo' avere tutto e due: la campana non e' un volume in piu' da
   * incastrare, e' il PROFILO del tronco unico che invece di stringersi
   * all'inguine si allarga e scende. L'orlo in fondo (.772) rientra a
   * .110, dentro le cosce, cosi' il suo disco di chiusura resta nascosto
   * dietro le gambe e il cuneo chiaro non torna. */
  /* 20/12, ultimo giro. La campana (il tronco allargato che scendeva a
   * .772) dava la silhouette giusta ma lasciava sotto un CERCHIO: il suo
   * disco di chiusura, da cui uscivano le gambe. Un solido di rivoluzione
   * chiuso lo mostra sempre, comunque lo si stringa.
   * La larghezza del pantaloncino non si prende dal tronco: si prende
   * GONFIANDO LA COSCIA nel tratto in cui e' vestita. Il tronco torna a
   * chiudersi stretto all'inguine (niente disco sotto) e sono le due
   * gambe, larghe .100 contro i .079 della pelle, a fare la svasatura.
   * Due gambe separate, larghe, con l'orlo che si vede come salto di
   * raggio, e zero volumi da incastrare. */
  /* 20/12, Vince: «piu' larghi sul pube». Il tronco all'inguine si
   * chiudeva a .1425, piu' stretto della vita: un pantaloncino che si
   * strozza in basso. Ora e' li' che e' piu' largo (.1760), come la stoffa
   * di un pantaloncino vero sopra le cosce. */
  /* ---- I PANTALONCINI APERTI DIETRO (20/12/2026) ----
     Vince: «i difensori hanno i pantaloncini aperti dietro». Guardato di
     spalle un difensore con le gambe larghe: fra il bacino e la radice
     delle due cosce si aprivano due spicchi di pelle. Il bacino partiva
     dall'inguine (.935) mentre l'anca sta a .86: di fronte la coscia lo
     nascondeva, di dietro no, e in difesa — gambe larghe il doppio — si
     spalancava. Adesso il bacino scende fino a .885, sotto l'anca, e in
     difesa si allarga del 9%: non c'e' piu' niente da coprire. */
  const LARGHI = difende ? 1.09 : 1;
  const SEZ_TRONCO = [[.885, .1640 * LARGHI, .1210], [.910, .1690 * LARGHI, .1232],
                      [.935, .1700 * LARGHI, .1250], [.965, .1715, .1258], [.995, .1720, .1262],
                      [1.02, .1705, .1252], [1.045, .1680, .1235],
                      [1.10, .156, .116], [1.17, .150, .113],
                      [1.25, .168, .126, .005], [1.33, .176, .141, .012],
                      [1.42, .198, .140, .006], [1.47, .168, .110], [1.5, .080, .064]];
  const vestito = function(da, a, colore){
    aggiungi(busto(SEZ_TRONCO.slice(da, a)
                   .map(function(x){ return larga(x, x[0] >= 1.33 ? F.sp : F.tr); }).map(sez), colore));
  };
  vestito(0, 7, pantaloncini);   /* dall'inguine alla vita */
  /* 20/12, dopo tre rattoppi falliti. Vince: «sulla V si vede la pelle,
   * li' non c'e' canotta». Avevo provato a simulare il buco appoggiando
   * pezzi color pelle SOPRA la stoffa — righe, poi righe fitte, poi
   * ellissoidi: ogni volta un patchwork, perche' ogni pezzo porta il suo
   * bordo e la sua ombra.
   * La strada giusta non e' coprire la maglia: e' NON disegnarla dove
   * non c'e'. In una canotta le spalle sono nude, e la stoffa finisce
   * sotto le clavicole. Quindi il tronco sopra 1.42 si veste di pelle
   * come il resto del corpo, e la maglia parte da li'. Cosi' il confine
   * e' una vera fine di stoffa, non una toppa. */
  /* 20/12, Vince: «le canotte cosi' non funzionano». Le spalle nude e la
   * scollatura aperta erano piu' fedeli a una canotta vera, ma a questa
   * dimensione la figura perdeva la divisa: tornava a sembrare un corpo
   * con una fascia addosso. La maglia torna a coprire fino alle spalle,
   * e a dire che e' una canotta restano i bordi: collo, giro braccia,
   * righe sui fianchi, orlo. */
  /* 20/12, Vince: «lo scollo a V non ha tessuto, e sulle spalle non c'e'
   * tessuto ma pelle». Chiaro: la canotta scopre le spalle e la
   * scollatura e' un buco vero. La stoffa arriva alle clavicole (1.42),
   * sopra c'e' il corpo; e quello che passa SOPRA la spalla e' solo una
   * bretella stretta, non una manica — quella la mettono le braccia. */
  /* ---- LA CANOTTA IN DUE GUSCI (20/12/2026) ----
   * Sotto il TORACE NUDO, intero, alla misura del corpo. Sopra la MAGLIA,
   * sedici millesimi piu' larga, con il settore della scollatura tolto:
   * cosi' dentro la V si vede la pelle davvero, non un rattoppo appoggiato.
   * L'apertura e' larga .80 radianti al collo e si chiude a zero sulla
   * punta (1.342); le quote fitte nella zona della V servono perche' il
   * bordo scenda in diagonale invece che a scalini. */
  aggiungi(busto(SEZ_TRONCO.slice(6).map(function(x){
    return larga(x, x[0] >= 1.33 ? F.sp : F.tr); }).map(sez), P));
  const APERTA = 0.80, PUNTA = 1.342, COLLO = 1.470;
  const scollo = function(y){
    if (y <= PUNTA) return 0;
    return APERTA * Math.min(1, (y - PUNTA) / (COLLO - PUNTA));
  };
  const QUOTE_MAGLIA = [[1.045, .1680, .1235], [1.10, .156, .116], [1.17, .150, .113],
                        [1.25, .168, .126, .005], [1.33, .176, .141, .012],
                        [1.352, .1820, .1430, .0106], [1.378, .1876, .1424, .0090],
                        [1.404, .1932, .1414, .0074], [1.42, .198, .140, .006],
                        [1.47, .168, .110], [1.5, .080, .064]];
  /* ---- E LE SPALLE, con lo stesso taglio (20/12/2026) ----
   * Un arco e' un intervallo solo, e qui di buchi ne servono tre: la
   * scollatura davanti e i due giromanica sui fianchi. Quindi la maglia
   * alta si disegna in TRE pezzi — davanti-destra, dietro, davanti-
   * sinistra — e quello che resta fra la V e il giromanica E' la
   * bretella: stoffa vera, continua col resto della canotta, non una
   * striscia appoggiata sopra.
   * Il buco del braccio e' mezzo radiante di semiampiezza (circa 30
   * gradi per parte) e comincia sopra l'ascella (1.352): sotto, la
   * canotta gira intera. */
  const GIRO = 0.50, ASCELLA = 1.352;
  const manica = function(y){
    if (y <= ASCELLA) return 0;
    return GIRO * Math.min(1, (y - ASCELLA) / (1.44 - ASCELLA));
  };
  const META = Math.PI / 2, GIRO2 = Math.PI * 2;
  const pezzoMaglia = function(da, a){
    aggiungi(busto(QUOTE_MAGLIA.map(function(x){
      const k = (x[0] >= 1.33 ? F.sp : F.tr) * 1.016;
      const q = sez(larga(x, k)), f = scollo(x[0]), g = manica(x[0]);
      return [q[0], q[1], q[2], q[3], da(f, g), a(f, g)];
    }), maglia));
  };
  /* davanti-destra: dal bordo della V al bordo del giromanica destro */
  pezzoMaglia(function(f){ return f; }, function(f, g){ return META - g; });
  /* dietro: da un giromanica all'altro passando per la schiena */
  pezzoMaglia(function(f, g){ return META + g; }, function(f, g){ return GIRO2 - META - g; });
  /* davanti-sinistra */
  pezzoMaglia(function(f, g){ return GIRO2 - META + g; }, function(f){ return GIRO2 - f; });
  /* ---- I BORDI DELLA DIVISA (20/12/2026, Vince: «anche le maglie ed i
   * pantaloncini piu' realistici») ----
   * Una canotta vera non e' un tubo di colore pieno: ha il bordo al collo,
   * al giromanica e all'orlo, in un colore che stacca. Qui il bordo e'
   * bianco sulle divise scure e scuro su quelle chiare, deciso dalla
   * luminosita' della maglia, e sta un paio di millimetri piu' fuori della
   * stoffa, se no sparisce dentro. */
  const luce = maglia[0] * .3 + maglia[1] * .59 + maglia[2] * .11;
  const BORDO = luce > .62 ? [maglia[0] * .32, maglia[1] * .32, maglia[2] * .36]
                           : [.96, .95, .93];
  /* ---- LE RIGHE SUI FIANCHI (20/12/2026) ----
   * Vince: «qualche linea bianca in piu' sulla canotta, sui lati». Sul
   * busto, che e' un solido di rivoluzione, non si puo' dipingere: la
   * riga si fa come volume, un tubo sottile appoggiato sul punto piu'
   * largo dell'ellisse (x = mezza larghezza, z = 0). Tre segmenti perche'
   * il fianco non e' dritto: rientra in vita (.150) e si riapre
   * all'ascella (.192), e una riga dritta entrerebbe nella stoffa a
   * meta' strada. Il raggio .0085 e' due pixel a figura piena: una
   * cucitura, non una fascia. */
  /* ---- IL GIRO BRACCIA (20/12/2026) ----
   * Vince: «le bande bianche le hai messe sul braccio non sulla divisa».
   * Vero: il primo giro era un anello attorno al braccio, cioe' un
   * bracciale. Il giromanica non sta sul braccio, sta sulla STOFFA: e'
   * il contorno del buco da cui il braccio esce, e quel buco e'
   * sul fianco del busto, non in cima alla spalla.
   * Quindi: un'ellisse nel piano verticale del fianco — alta dalla
   * spalla (1.462) all'ascella (1.330), profonda da -.098 a +.098
   * davanti e dietro — appoggiata sulla superficie del busto, che
   * a quelle quote cambia larghezza (.168 in cima, .212 all'ascella):
   * la x di ogni punto si prende dal profilo, se no la riga entra
   * nella stoffa da un lato ed esce dall'altro. */
  /* 20/12, secondo giro: la prima V e meta' del primo giro braccia erano
   * SEPOLTE. Avevo dato loro una z a mano (.062 ai lati, .134 in punta)
   * ragionando come se il petto fosse piatto. Non lo e': ogni quota del
   * busto e' un'ELLISSE, larga .212 e profonda .134 all'ascella, larga
   * .168 e profonda .104 in cima. Un punto a z = .134 su una sezione
   * profonda .139 sta dentro la stoffa, e li' spariva.
   * Un punto si mette sulla superficie solo passando per i due semiassi
   * di quella quota: x = larghezza(y) * sin(angolo), z = profondita'(y) *
   * cos(angolo). L'angolo e' 0 davanti al petto, 90 gradi sul fianco. */
  const sulBusto = function(y, phi, fuori){
    let a = SEZ_TRONCO[SEZ_TRONCO.length - 1], b = a;
    for (let i = 0; i < SEZ_TRONCO.length - 1; i++){
      if (y >= SEZ_TRONCO[i][0] && y <= SEZ_TRONCO[i + 1][0]){
        a = SEZ_TRONCO[i]; b = SEZ_TRONCO[i + 1]; break;
      }
    }
    const u = b[0] === a[0] ? 0 : (y - a[0]) / (b[0] - a[0]);
    const k = (y >= 1.33 ? F.sp : F.tr) * (fuori == null ? 1.004 : fuori);
    const lx = (a[1] + (b[1] - a[1]) * u) * k;
    const lz = (a[2] + (b[2] - a[2]) * u) * k;
    const dz = (a[3] || 0) + ((b[3] || 0) - (a[3] || 0)) * u;
    return [lx * Math.sin(phi), y - giu,
            lz * Math.cos(phi) + dz + avanti + china(y)];
  };
  const largaA = function(y){
    for (let i = 0; i < SEZ_TRONCO.length - 1; i++){
      const a = SEZ_TRONCO[i], b = SEZ_TRONCO[i + 1];
      if (y >= a[0] && y <= b[0]){
        const u = (y - a[0]) / (b[0] - a[0]);
        return (a[1] + (b[1] - a[1]) * u) * (y >= 1.33 ? F.sp : F.tr);
      }
    }
    return SEZ_TRONCO[SEZ_TRONCO.length - 1][1] * F.sp;
  };
  /* Il giro braccia non sta piu' qui: con la spalla vestita il
   * confine fra stoffa e pelle non e' sul busto, e' sul braccio
   * appena sotto il lembo. Si disegna li', nel ciclo delle braccia. */
  const FIANCO = [[1.055, .1672], [1.12, .1545], [1.20, .1555], [1.285, .1775], [1.355, .1975]];
  [1, -1].forEach(function(lato){
    for (let i = 0; i < FIANCO.length - 1; i++){
      const a = FIANCO[i], b = FIANCO[i + 1];
      aggiungi(tubo([lato * a[1] * F.tr * .995, a[0] - giu, avanti + china(a[0])],
                    [lato * b[1] * F.tr * .995, b[0] - giu, avanti + china(b[0])],
                    .0085, .0085, BORDO));
    }
  });
  /* L'ORLO DELLA CANOTTA IN VITA, PROVATO E TOLTO (20/12). Vince: «non e'
   * realistico con quella fascia». Era un anello di bordo attorno alla
   * vita, e si leggeva come una cintura bianca o una fascia da pugile.
   * Due motivi per cui non ci va: a questa scala diventa una banda spessa
   * invece di un filo, e soprattutto una canotta da basket si porta DENTRO
   * il pantaloncino — il suo orlo non si vede proprio.
   * 20/12, terzo giro, Vince: «magari con un bordo». Il bordo torna, ma
   * adesso ha senso: non e' una cintura stretta in vita, e' il filo che
   * segue l'orlo SVASATO della canotta, come nel riferimento. Sta sul
   * fondo della campana, dove la stoffa e' larga e staccata dal corpo,
   * quindi si legge come un orlo e non come una fascia. */
  /* il bordo sta appena sopra il fondo della canotta, non sul bordo
     estremo: piu' in basso il suo disco inferiore si vedeva da sotto, fra
     le gambe, come un cuneo bianco all'inguine. */
  aggiungi(busto([[1.0455, .16884, .12411], [1.0665, .16612, .12243]]
                 .map(function(a){ return larga(a, F.tr); }).map(sez), BORDO));
  /* il bordo del collo: dietro e sui lati resta l'anello */
  aggiungi(busto([[1.462, .158, .085], [1.487, .105, .062]]
                 .map(function(a){ return larga(a, F.sp); }).map(sez), BORDO));
  /* ---- LA SCOLLATURA A V (20/12/2026) ----
   * Vince: «la canotta e' a V sul petto, con banda bianca a metterla in
   * evidenza», e dopo il giro delle spalle nude: «si anche la v».
   * Qui la V e' solo il BORDO: la stoffa resta chiusa sotto. Il
   * riempimento di pelle che avevo provato (righe, poi ellissoidi) l'ho
   * lasciato perdere — a questa dimensione faceva rattoppi, e il bordo
   * bianco da solo dice dov'e' la scollatura.
   * I punti si prendono sulla superficie con sulBusto: una V a
   * profondita' fissa sprofonda nella stoffa a meta' strada, perche' il
   * petto e' bombato e ogni quota ha la sua ellisse. */
  [1, -1].forEach(function(lato){
    const v = [];
    for (let k = 0; k <= 6; k++){
      const u = k / 6;
      v.push(sulBusto(1.470 - .128 * u, lato * .80 * (1 - u * .96), 1.006));
    }
    for (let k = 0; k < v.length - 1; k++){
      aggiungi(tubo(v[k], v[k + 1], .0098, .0094, BORDO));
    }
  });
  /* ---- I PANTALONCINI (rifatti il 20/12/2026) ----
   * Vince: «ora sono una mutandona e una canottiera». Era vero: il bacino
   * era un solido unico largo .176 che scendeva fino a .74, cioe' a meta'
   * coscia, chiuso in mezzo — una mutanda a campana, senza le due gambe.
   * Un pantaloncino da basket e' fatto di tre pezzi: il bacino, che si
   * ferma SOPRA l'inforcatura (.885), e due gambe larghe che scendono da
   * li' fino a poco sopra il ginocchio. Le gambe le monta il ciclo delle
   * cosce piu' sotto: qui il bacino si ferma dove comincia la biforcazione,
   * se no le due gambe non si vedono mai.
   * Il bacino e' anche piu' largo in fondo che in cima (.182 contro .150):
   * la stoffa di un pantaloncino largo sta staccata dal corpo, non
   * incollata al fianco come un costume. */
  /* ATTENZIONE alle larghezze: il primo tentativo del 20/12 le gonfiava
   * (.182 di mezza larghezza al bacino, gambe da .118) e il risultato
   * erano due palloni — calzoni alla zuava, peggio della mutandona.
   * Quello che faceva «mutandona» NON era la larghezza: era che il bacino
   * scendeva CHIUSO fino a .74, cioe' a meta' coscia, e le due gambe non
   * esistevano. Larghezze come prima, e il fondo alzato a .885 — dove
   * comincia la biforcazione — cosi' sotto si vedono le gambe. */
  /* IL CONTO CHE SERVE, e che i primi due tentativi del 20/12 non hanno
   * fatto: le due anche stanno a ±.09, cioe' a 18 cm l'una dall'altra.
   * Perche' fra le gambe si veda lo SPACCO, la stoffa di ogni gamba deve
   * avere raggio MINORE di 9 cm — se no i due cilindri si compenetrano e
   * tornano a essere un blocco unico, cioe' il mutandone, qualunque
   * altezza gli si dia. E il bacino deve finire sopra l'inforcatura (.925),
   * non a meta' coscia. Questo e' il motivo per cui i due giri precedenti
   * hanno cambiato le misure senza togliere il difetto. */
  /* il bacino separato non c'e' piu': lo fa il tronco unico. */
  /* IL CAVALLO DEL PANTALONCINO. Il cuneo chiaro che si vedeva all'inguine
   * (20/12, tre tentativi a indovinare prima di misurarlo) non era ne' il
   * bordo ne' il fondo della canotta: era la PELLE DELLA COSCIA. Le cosce
   * stanno a ±.090 con raggio .079, quindi arrivano a .011 dall'asse; le
   * due gambe di stoffa, spostate in fuori per aprire lo spacco, stanno a
   * ±.108 con raggio .093 e si fermano a .015. Fra .011 e .015, sopra
   * l'attacco delle gambe e sotto il bacino, restava uno spiraglio aperto
   * sulla coscia nuda.
   * Lo chiude un pezzo di stoffa stretto all'inguine: largo quanto basta a
   * saldare le due gambe al bacino, non quanto i fianchi — se fosse largo
   * come il bacino tornerebbe il mutandone. */
  /* ---- IL PANTALONCINO: UN PEZZO SOLO (20/12/2026, dopo due ore) ----
   * Provati e scartati, in ordine: bacino + due gambe di stoffa (mutanda);
   * gambe piu' larghe (due palloni); tutto dipinto sulla coscia (leggings);
   * tronco allargato a campana (il cerchio sotto); coscia gonfiata (due
   * wurstel); gambe larghe staccate (lo scalino a scatola).
   * Quello che non avevo capito e' che gli ultimi tre fallivano per la
   * STESSA ragione: il disco di chiusura in fondo al solido. Con tubo(),
   * che non lo mette, il modo giusto e' anche il piu' semplice — ed e'
   * quello del riferimento: UN pezzo solo, un tronco di cono svasato dalla
   * vita all'orlo, tagliato netto in fondo, con le due cosce che ci
   * passano dentro e ne escono. Niente spacco da aprire, niente gambe da
   * distanziare, niente cerchio: fra le gambe, sotto l'orlo, si vede il
   * buio — che e' esattamente cio' che si vede nel riferimento. */
  /* 20/12, Vince: «meglio, ma piu' naturali». Il primo pezzo unico andava
     da .975 a .720 allargandosi da .164 a .187: lungo e molto svasato,
     cioe' una gonnellina. Un pantaloncino scende quasi dritto — appena
     cinque millimetri di svasatura — e finisce piu' in alto. */
  /* 20/12, Vince: «ora sono delle minigonne». Giusto: un tubo solo che
   * copre tutte e due le gambe e' una gonna, perche' non ha l'inforcatura.
   * Serve il bacino in un pezzo e DUE gambe sotto. Era la prima cosa che
   * avevo provato stamattina, e faceva i wurstel — ma i wurstel erano le
   * CALOTTE di arto(), non il fatto di essere due. Con tubo(), che non le
   * mette, due gambe sono due gambe.
   * Le cosce stanno a ±.090 con raggio .079 (arrivano a .169): le gambe
   * del pantaloncino, centri a ±.101 e raggio .087, le contengono
   * (.188) e lasciano 2,8 cm di vuoto in mezzo. */
  /* secondo giro: il bacino scendeva a .868, cioe' sotto il pube, e sotto
     restavano nove centimetri di gamba — di nuovo una gonna. Il bacino si
     ferma a .912, appena sotto l'inguine, e le gambe sono lunghe 14 cm:
     e' la loro lunghezza che fa vedere che sono due. */
  aggiungi(tubo([0, .978 - giu, avanti * .70 + china(.978)],
                [0, .912 - giu, avanti * .65 + china(.912)],
                .1750 * F.fi, .1790 * F.fi, pantaloncini));
  /* le due gambe del pantaloncino NON si costruiscono qui: qui le quote
     sono fisse, e le cosce invece si spostano a ogni passo e a ogni
     piegamento (sp, piega, alza). Da fuori la stoffa restava ferma mentre
     la gamba se ne andava: ecco perche' «il terzo e' aperto» — era quello
     con le gambe piegate. Si costruiscono dentro al ciclo delle gambe,
     sui punti anca e ginocchio veri di quell'istante. */
  /* l'orlo in fondo alle gambe del pantaloncino lo mette il ciclo cosce */
  /* LA BANDA SUL FIANCO, PROVATA E TOLTA (20/12). Un cilindro sul fianco
   * dei pantaloncini: a questa misura, qualunque posizione le desse, di
   * fronte sbucava come due trattini bianchi staccati dal corpo — piu'
   * larga non si vedeva, piu' stretta era rumore. Su una figura alta
   * sessanta pixel la banda sarebbe mezzo pixel: non e' un dettaglio che
   * si puo' rendere. L'orlo e il collo bastano a dire che e' una divisa. */
  /* ---- IL GIROMANICA (20/12) ----
   * Quello che distingue una canotta da una canottiera e' il giro manica:
   * scollato, che scende basso sul fianco e lascia fuori tutta la spalla.
   * Qui non c'era nessun segno: il colore della maglia finiva dove
   * cominciava la pelle, netto, come una canottiera a spalline.
   * Un anellino di bordo attorno all'attacco del braccio, inclinato come
   * sta il giromanica vero: alto davanti alla spalla, basso sotto l'ascella. */
  /* PROVATO E TOLTO (20/12), come la banda sul fianco: un filo bianco di 2
   * cm lungo il fianco, su una figura alta sessanta pixel, non e' un
   * giromanica — e' un trattino bianco appiccicato sotto l'ascella. */
  /* spalle scoperte (la canotta le lascia fuori) */
  [-1, 1].forEach(function(s){
    /* la spalla deve stare SUL bordo del busto (.212), non dentro: prima
       era a .185 e si vedeva come una pallina appiccicata al torace. */
    /* ---- IL DELTOIDE (20/12/2026, taratura del corpo) ----
     * Nel riferimento la spalla e' un volume tondo che si STACCA dal
     * braccio: e' la prima cosa che dice «atleta» invece di «figurina».
     * Qui era una pallina da .066 su un braccio da .054 - appena piu'
     * grossa, quindi invisibile. Il deltoide di un cestista e' quasi il
     * doppio del bicipite: .076 contro .060. */
    /* ---- LE SPALLE ERANO DA CULTURISTA (20/12/2026) ----
       Rimpicciolita la testa, la misura vera e' saltata fuori: il bordo
       esterno del deltoide stava a .288 dall'asse, cioe' 58 cm di spalle
       su una figura di 1,80 — due teste e tre quarti, dove un cestista
       sta a due e un quarto. Centro a .176 e raggio .066: 48 cm. */
    aggiungi(ellissoide([s * .176 * F.sp, 1.416 - giu, avanti + china(1.416)],
                        [.066 * F.sp, .070 * F.ar, .068 * F.ar], P, 26));
    /* braccia: dove le mette il gesto (passaggio, tiro, palleggio, blocco) */
    const br = s > 0 ? braccia.dx : braccia.sx;
    const spalla0 = s > 0 ? SPALLA.dx : SPALLA.sx;
    /* con le spalle larghe il braccio attacca piu' in fuori */
    const spalla = [spalla0[0] * F.sp, spalla0[1], spalla0[2]];
    /* braccio: il bicipite pieno, il gomito segnato (l'avambraccio riparte
       appena piu' largo), il polso stretto e la mano piu' grande */
    const attacco = [spalla[0], spalla[1] - giu, spalla[2] + avanti + china(1.41)];
    /* ---- ARTI LISCI MA SAGOMATI (20/12/2026, terzo giro) ----
     * Vince, guardando il confronto: «lisci ma sagomati con i muscoli».
     * I due tentativi precedenti di oggi mettevano il muscolo SOPRA il
     * braccio, come un ellissoide appoggiato: comunque lo si tarasse, o
     * sporgeva (l'omino Michelin) o spariva dentro. Sbagliato il metodo,
     * non la misura — il braccio restava comunque fatto di pezzi che si
     * vedono come pezzi, mentre nel riferimento gli arti sono profili
     * continui.
     * Il muscolo non e' un pezzo attaccato: e' la FORMA del braccio. Quindi
     * niente ellissoidi, ma tre tronchi di cono in fila, ognuno che riparte
     * esattamente col raggio dove finisce il precedente: il profilo e'
     * continuo (nessun gradino, nessuna pallina) ma non e' dritto —
     * si gonfia sul ventre del bicipite e si stringe al gomito.
     *   .054 alla spalla -> .060 al bicipite -> .044 al gomito */
    /* il braccio nudo comincia a .14, cioe' sotto il lembo di stoffa */
    const radice = punto3(attacco, br.gomito, .14);
    const g1 = punto3(attacco, br.gomito, .40), g2 = punto3(attacco, br.gomito, .76);
    /* 20/12: TUBO e non ARTO. arto() appiccica una sfera del raggio a
     * ENTRAMBE le estremita' di ogni tronco: sei chiamate per braccio
     * facevano dodici sfere, di cui dieci sepolte dentro il cono. Di
     * profilo non si vedevano; di fronte, col braccio in scorcio, si
     * sommavano tutte sullo stesso punto e il braccio diventava un grumo
     * di bozzi. I raggi delle giunzioni combaciano gia', quindi le calotte
     * non servivano a saldare niente: servono solo dove il tubo finisce
     * davvero (spalla, gomito, polso), e quelle restano. */
    /* ---- IL LEMBO SULLA SPALLA (20/12/2026) ----
     * Vince: «non c'e' il lembo di stoffa sulle spalle». Era questo a
     * mancare, ed e' per questo che ne' la canotta chiusa ne' le spalle
     * nude funzionavano: in una canotta la stoffa PASSA SOPRA la spalla,
     * fra il collo e il braccio, e il braccio nudo comincia sotto.
     * La spalla, che finora era una sfera di pelle appiccicata al busto,
     * ora e' di colore maglia: e' lei il lembo. Il braccio parte appena
     * piu' in la', e fra i due ci passa il bordo bianco — che li' e' il
     * giromanica vero, non un bracciale, perche' la stoffa finisce
     * davvero in quel punto. */
    /* 20/12, Vince: «ha dei lembi blu sulle spalle» — staccati, due
     * pallini appiccicati. La sfera non poteva funzionare: la spalla sta
     * a .224 dall'asse ma a z = 0, mentre il busto a quella quota e'
     * profondo .137. Una sfera di raggio .065 arriva a .065 in profondita'
     * e resta INDIETRO rispetto al petto: di lato spunta, davanti no, e
     * si legge come un corpo estraneo.
     * Il lembo non e' un volume appoggiato: e' la manica, cioe' la stoffa
     * che ESCE dal busto. Un tronco che parte da dentro il torace (a .34
     * della semilarghezza, dove e' sepolto) e arriva alla spalla si salda
     * da solo, perche' comincia dentro la stoffa. */
    /* LA BRETELLA. Prima era una manica corta che copriva tutto il
     * deltoide: troppa stoffa, e Vince l'ha detto subito. Una canotta
     * tiene sulla spalla con una striscia larga tre centimetri, dal
     * bordo della scollatura alla sommita' del deltoide; il resto della
     * spalla resta nudo. Parte da dentro il torace (.30 della
     * semilarghezza) cosi' si salda alla stoffa senza giunzioni. */
    /* La prima bretella andava da dentro il torace alla spalla, in
     * orizzontale: stava SULL'ASSE, quindi sepolta, e la canotta
     * sembrava un top a fascia. Una bretella non va da dentro a fuori,
     * va DAVANTI-SOPRA-DIETRO: scavalca la spalla passando per il
     * bordo della scollatura davanti, la sommita' del deltoide e il
     * bordo dietro. Tre punti, due tronchi, tutti sulla superficie. */
    /* VARIANTE A: niente bretella, la stoffa arriva alle spalle. */
    /* 20/12, Vince: «togli le fascette sulle braccia ai giocatori». Era
     * nata come bordo della manica, ma la canotta sulla spalla finisce
     * prima: restava un anello bianco a meta' bicipite, da fascia
     * elastica. Un giocatore non ne porta. */
    aggiungi(ellissoide(punto3(attacco, br.gomito, .16),
                        [.0545 * F.ar, .0550 * F.ar, .0545 * F.ar], P, 16));
    aggiungi(tubo(radice, g1, .0545 * F.ar, .0600 * F.ar, P));
    aggiungi(tubo(g1, g2, .0600 * F.ar, .0482 * F.ar, P));
    aggiungi(tubo(g2, br.gomito, .0482 * F.ar, .0442 * F.ar, P));
    /* IL GOMITO SI VEDE (Vince, 8/12: «le braccia»). Prima erano due coni
     * attaccati: nel punto di giunzione il braccio si strozzava e a braccio
     * piegato si vedeva lo spigolo. Una pallina nel giunto lo chiude. */
    /* 20/12: il gomito era una pallina perfetta da 41 mm, piu' stretta del
     * braccio sopra (55) e dell'avambraccio sotto: un gomito che rientra.
     * Un gomito vero sporge, ed e' l'osso piu' largo del braccio. */
    /* il gomito chiude il giunto e NON deve sporgere: raggio uguale ai due
       tronchi che si incontrano li' (.0442), appena allungato all'indietro
       dove l'osso si sente davvero. */
    aggiungi(ellissoide(br.gomito, [.0442 * F.ar, .0462 * F.ar, .0452 * F.ar], P, 16));
    /* l'avambraccio: pancia subito sotto il gomito, poi a nulla al polso */
    const a1 = punto3(br.gomito, br.polso, .26), a2 = punto3(br.gomito, br.polso, .68);
    aggiungi(tubo(br.gomito, a1, .0442 * F.ar, .0472 * F.ar, P));
    aggiungi(tubo(a1, a2, .0472 * F.ar, .0345 * F.ar, P));
    aggiungi(tubo(a2, br.polso, .0345 * F.ar, .0290 * F.ar, P));
    /* la sfera del polso, UNA (20/12: ce n'erano due identiche, una
       dentro l'altra - costavano il doppio e non si vedevano) */
    aggiungi(ellissoide(br.polso, [.0290 * F.ar, .0295 * F.ar, .0292 * F.ar], P, 14));
    /* 20/12/2026, Vince: «vedi le mani». Era una pallina liscia: nessun
     * pollice, nessun dito, e in mano alla palla non si capiva chi la
     * tenesse. Adesso: il palmo (schiacciato, non sferico), il pollice
     * staccato di lato e il blocco delle dita che continua il palmo.
     * Resta una mano stilizzata — le cinque dita separate, a questa
     * misura, sarebbero cinque puntini di rumore — ma la forma si legge. */
    /* ---- LA MANO (20/12/2026, secondo giro) ----
     * Vince: «le mani....». Guardata ingrandita, quella di stamattina era
     * un grumo: tre ellissoidi che sporgevano ognuno per conto suo (palmo,
     * blocco dita, pollice), e il pollice sparato di lato come un corno.
     * Il difetto e' lo stesso dei muscoli: pezzi appiccicati invece di una
     * forma sola. Gli ellissoidi, poi, hanno gli assi FISSI (x, y, z): per
     * quanto li si allunghi, non si orientano nel verso del braccio, e a
     * braccio piegato puntano da un'altra parte.
     * Una mano si fa con arto(), che e' orientato: un tronco di cono dal
     * polso in avanti, cioe' una paletta — palmo e dita in un pezzo solo,
     * che segue il braccio dovunque lo metta il gesto. */
    const rM = br.rMano, dito = Math.max(rM[0], rM[2]);
    const vx = br.mano[0] - br.polso[0], vy = br.mano[1] - br.polso[1], vz = br.mano[2] - br.polso[2];
    const vl = Math.hypot(vx, vy, vz) || 1;
    const avanti1 = function(k){
      return [br.mano[0] + vx / vl * k, br.mano[1] + vy / vl * k, br.mano[2] + vz / vl * k];
    };
    /* 20/12, terzo tentativo. Il secondo (due tronchi di cono dal polso in
     * avanti) faceva due imbuti: arto() ha la sezione TONDA e partiva
     * stretto al polso per allargarsi alla mano — un cono che si apre e'
     * un imbuto, e una mano e' il contrario: larga nel palmo e piatta.
     * La forma giusta ce l'avevamo gia': rMano cambia per ogni gesto
     * (nel tiro .036 x .044 x .050, nella ricezione .052 x .058 x .026),
     * cioe' e' gia' la mano orientata come la mette quel gesto. Basta un
     * ellissoide solo, grande abbastanza da leggersi come palmo e dita
     * insieme, e il pollice appoggiato a lato. Due pezzi, non quattro. */
    /* 20/12, QUARTO tentativo, e poi basta. Provati in ordine: palmo +
     * blocco dita + pollice (un grumo), due tronchi di cono (due imbuti),
     * un ellissoide grande piu' pollice (inguardabile). La lezione e'
     * quella gia' imparata oggi con la banda sul fianco, il giromanica e
     * l'orlo del pantaloncino: su una figura alta sessanta pixel una mano
     * e' larga cinque pixel. Qualunque cosa le si aggiunga non e' un
     * dettaglio, e' rumore. Un ellissoide solo, della misura che il gesto
     * gia' definisce in rMano, e si smette di toccarla. */
    /* la mano: parte un filo prima del punto «mano» (li' sta il polso)
       e arriva alla punta delle dita. Il pollice guarda verso il corpo. */
    /* CENTRATA, non attaccata: il punto «mano» dei gesti e' il centro
       del palmo, quindi il polso sta mezza mano PRIMA e le dita mezza
       mano dopo. Partendo da li' la mano spuntava tutta in avanti. */
    /* la MISURA la da' il gesto, non una costante: rMano e' gia' la
       mano com'e' in quel gesto (aperta nella ricezione, stretta nel
       palleggio). Con una lunghezza fissa di 15 cm, nel passaggio
       usciva una pala piu' lunga dell'avambraccio. */
    const rMx = Math.max(rM[0], rM[1], rM[2]);
    const LUNGA = Math.min(.150, Math.max(.104, rMx * 2.65));
    const LARGA = Math.min(.050, Math.max(.036, rMx * .92));
    /* parte dal POLSO VERO, non da un punto a mezz'aria: se la prima
       sezione ha la misura del polso ma sta altrove, il gradino resta.
       La lunghezza e' quella del gesto piu' il tratto polso-palmo, cosi'
       il pezzo copre tutto ed e' un solo profilo continuo. */
    manoPiatta(br.polso, br.mano, vl + LUNGA * .50, LARGA, LARGA * .38,
               -s, P, .0290 * F.ar).forEach(aggiungi);
    /* gamba: anca, ginocchio avanti, caviglia ferma per terra. Piu' si
       piega, piu' il ginocchio esce in fuori e il piede si apre. */
    /* sp: quanto questa gamba sta avanti (+) o indietro (-) in questo istante */
    /* 20/12: la falcata segue la velocita'. Fermo o quasi, passettini;
       in corsa il passo si allunga del doppio e il piede si alza di piu'. */
    /* ---- IL PIEDE DEVE RESTARE INCOLLATO AL PARQUET (20/12/2026) ----
       Vince: «muovono i piedi e scivolano, non c'e' la falcata». Il conto,
       che mancava: il ciclo del passo scatta ogni 8,25 unita' di strada,
       cioe' 2,20 m, un passo doppio — quindi UN passo deve essere lungo
       1,10 m e i due piedi devono aprirsi di altrettanto. Si aprivano di
       0,88: ogni passo la figura guadagnava 22 cm che il piede non
       faceva, e quei 22 cm sono la scivolata. L'escursione di ciascun
       piede va a .55 m (coefficiente .205 per 2,68) e il conto torna. */
    const sp = -s * faseP * (2.00 + velo * .68);
    /* 20/12: il piede si staccava di 7 cm anche a corsa piena, e da
       lontano sembrava strisciare. Di corsa il ginocchio sale. */
    const alza = Math.max(0, sp) * (.085 + velo * .145);
    /* ---- IL DIFENSORE STA LARGO (20/12/2026) ----
     * Vince: «e fare la postura del difensore». Misurati i piedi di prima:
     * caviglie a 13 cm dall'asse, cioe' 26 cm fra i due piedi, con le
     * spalle larghe 45. Un difensore sta con i piedi PIU' LARGHI delle
     * spalle - e' da li' che puo' scivolare di lato senza accavallare i
     * passi. Con quei 26 cm sembrava uno in fila alla cassa. Adesso in
     * difesa le caviglie vanno a 23 cm, cioe' 46 fra i piedi. */
    /* quanto sono larghi i piedi: 1 e' la difesa seduta sulle gambe,
       .42 e' la larghezza delle spalle di chi sta pronto. Zero - i piedi
       uniti - non lo tiene nessuno in campo. */
    const largo = difende ? 1 : .42;
    const anca      = [s * (.09 + .012 * piega + .022 * largo), .86 - giu, avanti * .6 + sp * .030];
    const ginocchio = [s * (.1 + .028 * piega + .072 * largo), .5 - giu * .42 + alza * .40, .008 + .19 * piega + sp * .115];
    const caviglia  = [s * (.098 + .022 * piega + .100 * largo), .08 + alza, -.02 * piega + sp * .205];
    /* 8/12, terzo giro: i pantaloncini erano DIPINTI sulla coscia (il
     * primo cono era color pantaloncini) e finivano con un taglio netto a
     * meta' coscia. Adesso la coscia e' tutta pelle e sopra ci passa un
     * cono piu' largo, la stoffa, che arriva poco sopra il ginocchio. */
    /* LA COSCIA, profilo continuo (20/12, «lisci ma sagomati»): il ventre
       del quadricipite sta ai due terzi, poi si stringe al ginocchio.
       Prima erano due coni sovrapposti con raggi diversi nel punto di
       incontro (.064 contro .064 ma partenze a .6 e .5): si incrociavano
       e nel mezzo si vedeva il gradino. */
    const c1 = punto3(anca, ginocchio, .38), c2 = punto3(anca, ginocchio, .74);
    /* il pantaloncino dipinto finisce a meta' coscia (54%): stesso
       profilo, cambia solo il colore — nessuno spacco da incastrare, da
       qualunque lato la si guardi. Appena piu' grosso dell'1,5%, quanto
       basta perche' lo stacco fra i due colori non sfarfalli. */
    const mezza = punto3(anca, ginocchio, .52);
    const rMezza = .0735 + (.0612 - .0735) * ((.52 - .38) / (.74 - .38));
    /* LA GAMBA DEL PANTALONCINO: la coscia vestita e' GONFIA — .104 contro
       i .079 della pelle, due centimetri e mezzo di stoffa per lato — e si
       allarga scendendo, come cade un pantaloncino largo. All'orlo il
       raggio torna di colpo a quello della coscia: quel salto e' il bordo
       del pantaloncino, e si vede senza doverlo disegnare. */
    /* 20/12, Vince: «deve essere vuoto sotto». Perche' fra le due gambe si
       veda il vuoto, i centri devono stare piu' lontani della somma dei
       raggi — non basta allargare la stoffa, anzi allargandola si
       richiude. Centri a ±.118 (l'anca sta a ±.090: la stoffa cade in
       fuori), raggi .098 in alto e .104 all'orlo: restano 4 cm di luce in
       cima e 2,8 in fondo. E' questo conto, non la misura della stoffa,
       che fa la differenza fra un pantaloncino e una mutanda. */
    aggiungi(ellissoide(anca, [.0790 * F.ar, .0800 * F.ar, .0795 * F.ar], P, 16));
    aggiungi(tubo(anca, c1, .0790 * F.ar, .0735 * F.ar, P));
    aggiungi(tubo(c1, c2, .0735 * F.ar, .0612 * F.ar, P));
    /* ---- LA GAMBA DEL PANTALONCINO (20/12, e qui finisce) ----
     * Due difetti, una riga ciascuno.
     * «Il terzo e' aperto»: la stoffa stava fuori da questo ciclo, con
     *   quote fisse, mentre la coscia si sposta con il passo e la piega.
     *   Adesso parte dall'anca vera e punta al ginocchio vero: dovunque
     *   vada la gamba, la stoffa ci va insieme.
     * «Non sono uniformi»: la stoffa usava F.fi (la corporatura dei
     *   fianchi) e la coscia F.ar (quella degli arti). Su una figura con
     *   fianchi larghi e gambe sottili veniva un pantalone a sacco, su
     *   quella opposta la coscia usciva dalla stoffa. Adesso la stoffa
     *   parte dal raggio della COSCIA di quella figura e ci aggiunge
     *   sempre gli stessi 15 mm: uguale per tutte, e non si apre mai. */
    /* 20/12, dal disegno che Vince ha mandato: il pantaloncino scende piu'
     * in basso (ben oltre meta' coscia, .58) e ha l'ORLO BORDATO. Adesso
     * l'orlo si puo' fare: la gamba e' un tubo tagliato netto, quindi il
     * bordo e' un anello concentrico largo due centimetri — si vede, e non
     * e' il trattino che veniva quando la stoffa era un cono chiuso. */
    /* 20/12, «ancora piu' realistici»: la gamba del pantaloncino STRINGEVA
     * (.094 in alto, .088 in fondo), cioe' seguiva la coscia che si
     * assottiglia — ed e' quello che fa leggere la stoffa come pelle
     * dipinta. Un pantaloncino vero fa il contrario: aderisce poco in alto
     * e SVASA in fondo, perche' pende e non e' tenuto da niente. Qui va
     * da .086 a .100. In alto le due gambe si toccherebbero (.172 contro
     * .180 di distanza fra i centri) ma li' sopra ci sta il tubo del
     * bacino largo .175, che copre il punto dove si staccano; in fondo le
     * cosce hanno gia' divergito, quindi i .200 non si incontrano. */
    /* ---- QUANTO E' LUNGO IL PANTALONCINO (20/12/2026, taratura) ----
     * Vince, mettendo il nostro accanto al loro: «ricalibrare un po' tutto
     * per arrivare a quel dettaglio».
     * Il numero si prende da un rapporto che la prospettiva non falsa:
     * nel loro fotogramma, orlo-del-pantaloncino / altezza-della-spalla
     * misurati da terra fanno .29; qui facevano .54. Tradotto sulla
     * gamba: l'orlo stava al 58% fra anca e ginocchio, cioe' a meta'
     * coscia - un pantaloncino da ginnastica degli anni Ottanta. Nel
     * basket di oggi arriva AL GINOCCHIO, e si ferma li'. */
    const stoffa0 = .0745 * F.ar + .012, stoffa1 = .0700 * F.ar + .034;
    const orloA = punto3(anca, ginocchio, .86), orloB = punto3(anca, ginocchio, .94);
    /* 20/12, Vince: controllando di spalle si vedeva la coscia nuda in
       una fessura a mezzaluna fra il bacino e la gamba. La gamba del
       pantaloncino partiva appena sopra l'anca (-.16) e stretta: di
       fronte il bacino la copriva, di dietro no. Adesso parte molto piu'
       su, dentro il bacino (-.42), e un filo piu' larga in cima, cosi'
       il pezzo si infila sotto il bacino invece di accostarglisi. */
    /* 20/12, terzo giro: con le gambe larghe il tubo partito a -.42
       usciva di fianco al bacino. Parte da -.62, dentro il bacino. */
    aggiungi(tubo(punto3(anca, ginocchio, -.62), orloB, stoffa0 * 1.12, stoffa1, pantaloncini));
    aggiungi(tubo(orloA, orloB, stoffa1 * 1.012, stoffa1 * 1.014, BORDO));
    aggiungi(arto(c2, ginocchio, .0612 * F.ar, .0545 * F.ar, P));
    /* LA GAMBA DEL PANTALONCINO non e' piu' un volume di stoffa: il
     * pantaloncino e' il colore del primo tratto della coscia — vedi
     * «LA DIVISA DIPINTA» piu' sopra. Lo fanno i tronchi qui sotto. */
    /* L'ORLO BIANCO IN FONDO AL PANTALONCINO, PROVATO E TOLTO (20/12):
       largo come la stoffa, su una gamba conica sporgeva lo stesso e si
       vedeva come un paio di pantaloni bianchi sotto quelli blu. */
    /* IL GINOCCHIO SI VEDE, come il gomito: senza la rotula il raggio
     * scendeva a 52 mm fra coscia 64 e polpaccio 57, cioe' il punto piu'
     * stretto di tutta la gamba, e si leggeva come una strozzatura. */
    /* 20/12, Vince: «le ginocchia». Era una sfera: un ginocchio e' largo e
     * piatto di lato, e la rotula sporge DAVANTI. Qui la palla si schiaccia
     * di fianco (.062 di largo, .052 di spessore) e poi ci va sopra la
     * rotula, piu' piccola, spostata in avanti: a gamba piegata e' lei che
     * fa capire dove si piega. */
    /* il ginocchio chiude il giunto senza sporgere (.0545, come i due
       tronchi che si incontrano li'), solo un po' piu' avanti, dove sta la
       rotula. La rotula a parte, provata stamattina, era un'altra pallina
       appiccicata: tolta. */
    aggiungi(ellissoide([ginocchio[0], ginocchio[1], ginocchio[2] + .008],
                        [.0565 * F.ar, .0545 * F.ar, .0545 * F.ar], P, 16));
    /* IL POLPACCIO, nel profilo: il ventre sta ALTO, appena sotto il
       ginocchio, e da li' il tendine va a nulla alla caviglia. Prima il
       cono si ALLARGAVA scendendo (.052 -> .057): un polpaccio al
       contrario, la gamba di un fenicottero. */
    const p1 = punto3(ginocchio, caviglia, .26), p2 = punto3(ginocchio, caviglia, .70);
    aggiungi(arto(ginocchio, p1, .0545 * F.ar, .0625 * F.ar, P));
    aggiungi(arto(p1, p2, .0625 * F.ar, .0410 * F.ar, P));
    aggiungi(arto(p2, caviglia, .0410 * F.ar, .0300 * F.ar, P));
    /* LE SCARPE (8/12/2026, Vince: «le scarpe si»). Prima il piede era un
     * ovale solo, color pelle. Adesso sono quattro pezzi: la suola scura
     * appoggiata per terra, la tomaia chiara sopra, una banda del colore
     * della maglia sul fianco di fuori e il calzino attorno alla caviglia.
     * Salgono col piede quando si cammina (alza), se no resterebbero per
     * terra mentre la gamba va avanti. */
    /* 8/12, terzo giro: da sopra il piede era un punto nero. La suola
     * scura (50 x 118) era PIU' GRANDE della tomaia (47 x 106), quindi
     * guardando dall'alto si vedeva solo lei; e la tomaia .95 era quasi
     * uguale al calzino e alla pelle .90, cioe' indistinguibile. Adesso
     * la scarpa e' come una vera: tomaia del colore della maglia, sopra
     * una intersuola bianca larga, e sotto solo un filo di suola scura
     * piu' STRETTA di tutto il resto. */
    /* 20/12/2026, Vince: «non ci sono piedi». Il piede c'era, lungo 24 cm,
     * ma era CENTRATO sulla caviglia: davanti e dietro uguali, cioe' una
     * pantofola tonda. In un piede vero la caviglia sta nel terzo di
     * dietro e la punta sporge in avanti di quindici centimetri. Adesso
     * la scarpa e' spostata avanti di 42 mm, la punta e' un pezzo a parte
     * che la allunga e il tallone chiude dietro: di fronte si vede la
     * punta, di lato la forma della scarpa. */
    const zPiede = .087 + caviglia[2] * .5;
    const zTall  = zPiede - .098;
    aggiungi(ellissoide([caviglia[0], .013 + alza, zPiede], [.046, .013, .112], SUOLA, 16));
    aggiungi(ellissoide([caviglia[0], .030 + alza, zTall], [.044, .030, .044], SUOLA, 14));
    aggiungi(ellissoide([caviglia[0], .034 + alza, zPiede], [.053, .027, .126], SCARPA, 18));
    /* la punta: piu' bassa e stretta, sporge oltre l'intersuola */
    aggiungi(ellissoide([caviglia[0], .030 + alza, zPiede + .086], [.042, .021, .052], SCARPA, 16));
    aggiungi(ellissoide([caviglia[0], .060 + alza, zPiede - .014], [.049, .038, .103], maglia, 18));
    aggiungi(ellissoide([caviglia[0] + s * .030, .060 + alza, zPiede - .024], [.022, .022, .058], SCARPA, 14));
    /* il collo del piede: sale verso la caviglia invece di finire di netto */
    aggiungi(arto([caviglia[0], .072 + alza, zPiede - .030], [caviglia[0], .105 + alza, zTall + .022], .040, .036, maglia));
    aggiungi(ellissoide([caviglia[0], .112 + alza, zTall + .030], [.043, .042, .047], SCARPA, 14));
    /* ---- I CALZINI (20/12/2026, Vince: «i calzini») ----
     * Non c'erano: la scarpa finiva e cominciava la pelle, netto, come un
     * piede scalzo infilato in una scarpa. Il calzino esce dalla scarpa e
     * sale sulla caviglia — nel basket piu' su che nel calcio, fin sotto il
     * polpaccio. Bianco, nel colore dei bordi della divisa, cosi' sta
     * insieme all'orlo del pantaloncino e al collo della canotta.
     * Parte DENTRO la scarpa (.095) cosi' non si vede la giuntura. */
    /* primo tentativo: salivano al 40% verso il ginocchio con raggio .060,
       cioe' piu' grossi del polpaccio — due scarponi da sci. Il calzino sta
       SOTTO la caviglia e dentro il profilo della gamba: si vede il tanto
       che basta sopra la scarpa, e basta. */
    aggiungi(arto([caviglia[0], .092 + alza, caviglia[2] - .010],
                  punto3(caviglia, ginocchio, .17), .044, .046, BORDO));
  });
  return pezzi;
}
/* ---- WebGL ---- */
const VS = 'attribute vec3 aP; attribute vec3 aN; uniform mat4 uM; uniform mat3 uR; varying vec3 vN; varying vec3 vP;' +
           'void main(){ vN = uR * aN; vP = aP; gl_Position = uM * vec4(aP, 1.0); }';
/* La luce del palazzetto (7/12/2026): una chiave calda da sinistra in alto,
   il cielo freddo che riempie le facce verso l'alto, il rimbalzo caldo dal
   parquet sotto, e il contorno che si stacca dal fondo chiaro. */
const FS = 'precision mediump float; varying vec3 vN; varying vec3 vP; uniform vec3 uC;' +
           'void main(){' +
           '  vec3 n = normalize(vN);' +
           '  vec3 chiave = normalize(vec3(-0.55, 0.70, 0.66));' +
           /* 20/12/2026, Vince: «tutto piu' dolce e realistico». La chiave
              era dura: dot secco, quindi il passaggio luce-ombra avveniva
              in pochi gradi e ogni spigolo fra due coni si vedeva come una
              riga. Con il mezzo-lambert (d*0.5+0.5, al quadrato) la luce
              gira intorno al corpo invece di tagliarlo: le superfici curve
              si leggono tonde, non sfaccettate. */
           '  float dl = dot(n, chiave) * 0.5 + 0.5;' +
           '  float d = dl * dl;' +
           '  float cielo = (n.y * 0.5 + 0.5) * 0.19;' +
           '  float terra = max(-n.y, 0.0) * 0.18;' +
           '  float riempi = max(dot(n, normalize(vec3(0.75, 0.15, 0.55))), 0.0) * 0.16;' +
           '  float bordo = pow(1.0 - max(n.z, 0.0), 3.0) * 0.5;' +
           '  float giu = clamp((0.92 - vP.y) * 0.08, 0.0, 0.055);' +
           '  vec3 h = normalize(chiave + vec3(0.0, 0.0, 1.0));' +
           /* il riflesso: esponente 26 era un puntino lucido da plastica.
              A 9 e' una luce larga, da pelle e da stoffa. */
           '  float spec = pow(max(dot(n, h), 0.0), 9.0) * 0.13;' +
           '  vec3 caldo = vec3(1.0, 0.975, 0.93), freddo = vec3(0.88, 0.93, 1.0);' +
           '  vec3 c = uC * (0.46 + 0.56 * d) * caldo' +
           '         + uC * cielo * freddo' +
           '         + uC * terra * vec3(1.0, 0.9, 0.8)' +
           '         + uC * riempi;' +
           '  c += vec3(spec);' +
           '  c -= uC * bordo * 0.24;' +
           '  c -= vec3(giu);' +
           '  gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);' +
           '}';

function moltiplica(a, b){
  const o = new Array(16).fill(0);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) for (let k = 0; k < 4; k++) o[j * 4 + i] += a[k * 4 + i] * b[j * 4 + k];
  return o;
}

function coloreRGB(c){
  const s = String(c || '').trim();
  let m = /^#?([0-9a-f]{6})$/i.exec(s);
  if (m){ const n = parseInt(m[1], 16); return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]; }
  m = /rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i.exec(s);
  if (m) return [m[1] / 255, m[2] / 255, m[3] / 255];
  return [.2, .4, .8];
}

const figurine = new Map();
let gl = null, tela = null, programma = null;

function prepara(){
  if (gl) return true;
  tela = document.createElement('canvas');
  gl = tela.getContext('webgl', {alpha: true, premultipliedAlpha: false, antialias: true, preserveDrawingBuffer: true});
  if (!gl) return false;
  const sh = function(tipo, src){
    const s = gl.createShader(tipo); gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    return s;
  };
  programma = gl.createProgram();
  gl.attachShader(programma, sh(gl.VERTEX_SHADER, VS));
  gl.attachShader(programma, sh(gl.FRAGMENT_SHADER, FS));
  gl.linkProgram(programma);
  return true;
}

/* La figurina: tela 2D con il manichino, la base dei piedi in basso al centro.
   inclinazione = i gradi del campo: la figura si vede un po' dall'alto. */
const DIREZIONI = 16;          // le figure si disegnano girate in 16 direzioni

/* giro: dove guarda, in radianti sul campo (0 = verso chi guarda lo schermo,
   pi/2 = verso destra). Si arrotonda a una delle 16 direzioni. */
function figurinaManichino(coloreMaglia, inclinazione, giro, posa, seme){
  const gradi = Math.round((inclinazione || 0) / 5) * 5;
  const passo = Math.PI * 2 / DIREZIONI;
  const quale = ((Math.round((giro || 0) / passo) % DIREZIONI) + DIREZIONI) % DIREZIONI;
  const g = quale * passo;
  /* la posa arriva come 'palleggio' (ferma) oppure 'blocco>palleggio@0.42':
     prima della freccia il gesto da cui si viene, dopo la chiocciola a che
     punto sta il passaggio fra un tempo e l'altro. */
  /* la posa arriva col numero della fase del passo in coda: 'palleggio~3' */
  /* 8/12, Vince: «la difesa in genere e' sempre bassa, molto piegata sulle
   * ginocchia». La posa dei difensori arriva con '^d' in coda. */
  /* 9/12: la posa arriva con '+p' in coda quando quella giocatrice ha la
     palla in mano: serve a sapere che, se non sta facendo nessun gesto,
     non va in piedi a braccia giu' ma nella posa di chi tiene la palla. */
  let testoPosa = String(posa == null ? '' : posa);
  const haPalla = /\+p$/.test(testoPosa);
  if (haPalla) testoPosa = testoPosa.slice(0, -2);
  /* ---- QUANTO CORRE (20/12/2026) ----
     Vince, coi video di HoopArc davanti: «li corrono vero», «muovono i
     piedi». Il passo era sempre lo stesso, che la figura camminasse o
     sprintasse: da lontano sembrava scivolare. Adesso la posa porta in
     coda la velocita' ('~3*7', da 0 a 9) e la falcata cresce con lei. */
  let velo = 0;
  /* il '*k' arriva prima del '+p' (che lo attacca chi disegna): qui il
     '+p' e' gia' stato tolto sopra, quindi la coda e' pulita */
  const pezzoVel = testoPosa.split('*');
  if (pezzoVel.length > 1){ velo = Math.max(0, Math.min(9, +pezzoVel[1] || 0)) / 9; testoPosa = pezzoVel[0]; }
  const pezzoDif = testoPosa.split('^');
  const difende = pezzoDif.length > 1 && pezzoDif[1] === 'd';
  const conOnda = pezzoDif[0].split('~');
  const onda = conOnda.length > 1 ? +conOnda[1] : -1;
  const pezzoPosa = conOnda[0].split('@');
  const duePose = pezzoPosa[0].split('>');
  /* ATTENZIONE: BRACCIA[''] esiste (e' la posizione fondamentale), quindi
     «nessun gesto» non si riconosce con BRACCIA[...]: si riconosce dalla
     stringa vuota. Il primo tentativo del 9/12 sbagliava qui, e la palla
     restava dov'era. */
  const gestoScritto = BRACCIA[duePose[duePose.length - 1]] ? duePose[duePose.length - 1] : '';
  /* ---- LA REGOLA DI VINCE (9/12/2026) ----
   * «quando si sposta palleggia, se sta fermo non palleggia la tiene in mano
   * a due mani». Quindi il gesto di chi ha la palla lo decide il movimento,
   * non quello che c'e' scritto nello schema: onda >= 0 vuol dire che sta
   * camminando. */
  let gesto = gestoScritto;
  if (haPalla){
    if (onda >= 0) gesto = (gestoScritto === '' || gestoScritto === 'palleggio') ? 'palleggio' : gestoScritto;
    else if (gestoScritto === '' || gestoScritto === 'palleggio') gesto = 'conpalla';
  }
  let da = duePose.length > 1 && BRACCIA[duePose[0]] ? duePose[0] : '';
  if (gesto === 'conpalla') da = '';   /* la presa e' intera, non a meta' strada col gesto di prima */
  const tappa = pezzoPosa.length > 1
    ? Math.round(Math.max(0, Math.min(1, +pezzoPosa[1] || 0)) * PASSI_GESTO) : PASSI_GESTO;
  const quanto = gesto === 'conpalla' ? 1 : tappa / PASSI_GESTO;
  /* da -.5 a +.5, sempre uguale per la stessa figura: e' il suo vezzo */
  const vezzo = ((seme * 37) % 11) / 11 - .5;
  const chioma = capelliDi(seme);
  const fisico = corporaturaDi(seme);
  const pelle = pelleDi(seme);
  const calzature = scarpeDi(seme);
  const chiave = coloreMaglia + '|' + gradi + '|' + quale + '|' + da + '>' + gesto + '|' + tappa
                 + '|' + chioma.taglio + ',' + Math.round(chioma.tinta[0] * 99)
                 + ',' + Math.round(pelle[0] * 99)
                 /* il fisico entra nella chiave: senza, due giocatrici con la
                    stessa pelle e gli stessi capelli ma corpi diversi si
                    sarebbero passate la stessa tela gia' disegnata. */
                 + ',' + Math.round(fisico.sp * 99) + Math.round(fisico.ar * 99)
                 /* e le scarpe: due numeri con lo stesso corpo e la stessa
                    testa ma scarpe diverse non devono scambiarsi la tela */
                 + ',' + Math.round(calzature.sc[0] * 99) + Math.round(calzature.su[2] * 99)
                 /* ---- LA VELOCITA' E IL VEZZO IN CHIAVE (20/12/2026) ----
                    Senza, due figure uguali di aspetto ma una ferma e una
                    in corsa si passavano la stessa tela gia' disegnata: la
                    falcata lunga non si vedeva mai, per quanto la si
                    allargasse nel codice. Stessa cosa per lo scostamento
                    personale delle braccia. */
                 + '|' + onda + (difende ? '|d' : '')
                 + '|v' + Math.round(velo * 9) + 'z' + Math.round(vezzo * 10);
  if (figurine.has(chiave)) return figurine.get(chiave);
  /* la cassetta non si svuota tutta (si vedeva il salto): se ne buttano le
     piu' vecchie, che una figurina e' una tela da 480x840 */
  if (figurine.size > 300){
    let via = 50;
    for (const k of figurine.keys()){ figurine.delete(k); if (--via <= 0) break; }
  }
  try { if (!prepara()) return null; } catch (e) { return null; }

  const maglia = coloreRGB(coloreMaglia);
  /* 20/12, Vince: «blu piu' scuro vs bianchi». Una divisa vera non ha
   * canotta e pantaloncini dello stesso colore: i pantaloncini sono il
   * tono scuro, e i bordi bianchi stanno in mezzo.
   * 20/12, subito dopo, Vince: «la maglia e' azzurra e i pantaloncini
   * sono blu». A .56 non erano piu' due toni della stessa divisa, erano
   * due colori diversi — e una divisa e' di UN colore. .84 e' l'ombra
   * che distingue i due pezzi senza cambiargli colore. */
  const pantaloncini = maglia.map(function(v){ return v * .84; });
  const pezzi = corpo(maglia, pantaloncini, da, gesto, quanto, chioma, pelle, onda, difende, fisico, calzature, velo, vezzo);

  /* ---- LA RISOLUZIONE DELLA FIGURINA (20/12/2026) ----
   * Vince: «non si vedono bene», «e' tt sgranato aumenta la risoluzione».
   * Ogni giocatore si disegna una volta sola in questa tela e poi la tela
   * si stira sul campo: finche' sullo schermo era alto sessanta pixel i
   * 420 bastavano e avanzavano, ma appena si guarda da vicino - ed e' li'
   * che stiamo andando - 420 pixel stirati a 500 o 800 danno il mosaico.
   * Raddoppiata: 480 x 840.
   * Il prezzo e' la memoria, perche' ogni figurina tiene DUE tele (se
   * stessa e il suo riflesso sul parquet) e quattro volte i pixel vuol
   * dire quattro volte il peso. Si paga in due modi: il riflesso resta a
   * meta' risoluzione (e' sfumato e capovolto, nessuno ci guarda dentro),
   * e la cassetta scende da 900 figurine a 300. */
  const A = 840, L = 480;
  tela.width = L; tela.height = A;
  gl.viewport(0, 0, L, A);
  gl.clearColor(0, 0, 0, 0);
  gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  gl.enable(gl.DEPTH_TEST);
  gl.useProgram(programma);

  /* la camera: davanti, alzata dell'inclinazione del campo; proiezione ortogonale.
   * 8/12, terzo giro: il segno era ROVESCIATO e la camera guardava la figura
   * DAL BASSO, non dall'alto. Il conto: la suola scura (alta 26 mm, lunga
   * 212) proiettata a 24 gradi occupa 110 mm di schermo, cioe' 13 pixel, e
   * misurandoli sul fotogramma erano esattamente 13, mentre della tomaia se
   * ne vedevano 4: da sotto la suola copre tutta la scarpa. Da sopra invece
   * l'intersuola la nasconde. Era anche il motivo delle facce viste di
   * sottomento. */
  /* e il fattore scende da .6 a .25: a 24 gradi dall'alto della faccia non
   * si vedeva piu' niente (si guardava la cima della testa), a 10 la faccia
   * c'e' tutta e la suola resta comunque nascosta sotto l'intersuola. */
  const a = gradi * .25 * Math.PI / 180;
  const ca = Math.cos(a), sa = Math.sin(a);
  const R = [1, 0, 0, 0,  0, ca, sa, 0,  0, -sa, ca, 0,  0, 0, 0, 1];
  /* il giro attorno all'asse verticale: il davanti (z) va verso (sin g, 0, cos g) */
  const cg = Math.cos(g), sg = Math.sin(g);
  const G = [cg, 0, -sg, 0,  0, 1, 0, 0,  sg, 0, cg, 0,  0, 0, 0, 1];
  /* PIXEL QUADRATI (8/12, quarto giro). Era `mezzaL = .4`: in orizzontale
   * la tela da 240 copriva .8 m, cioe' 300 pixel al metro, mentre in
   * verticale i 420 pixel coprivano 1,9 m, cioe' 221. Rapporto 1,36: le
   * figure uscivano larghe del 36%. Misurato sul fotogramma: spalle 87 px
   * su 235 di altezza = 0,370, mentre il modello e' 0,266 (stretch 1,39).
   * Adesso mezzaL si ricava dalla tela, quindi i due assi hanno la stessa
   * scala e non si puo' piu' sfasare. Rimette a posto anche la palla, che
   * veniva piazzata con la scala verticale (k) e quindi cadeva dentro al
   * corpo rispetto alla mano. */
  const basso = -.05, alto = 1.85;
  const mezzaL = (L / A) * (alto - basso) / 2;
  const O = [1 / mezzaL, 0, 0, 0,  0, 2 / (alto - basso), 0, 0,  0, 0, -1, 0,  0, -(alto + basso) / (alto - basso), 0, 1];
  const T = [1, 0, 0, 0,  0, 1, 0, 0,  0, 0, 1, 0,  0, 0, 0, 1];
  const M = moltiplica(O, moltiplica(R, moltiplica(G, T)));
  const RG = moltiplica(R, G);
  gl.uniformMatrix4fv(gl.getUniformLocation(programma, 'uM'), false, new Float32Array(M));
  gl.uniformMatrix3fv(gl.getUniformLocation(programma, 'uR'), false,
    new Float32Array([RG[0], RG[1], RG[2], RG[4], RG[5], RG[6], RG[8], RG[9], RG[10]]));
  const uC = gl.getUniformLocation(programma, 'uC');
  const aP = gl.getAttribLocation(programma, 'aP'), aN = gl.getAttribLocation(programma, 'aN');

  pezzi.forEach(function(p){
    const bp = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, bp);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(p.pos), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(aP); gl.vertexAttribPointer(aP, 3, gl.FLOAT, false, 0, 0);
    const bn = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, bn);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(p.nor), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(aN); gl.vertexAttribPointer(aN, 3, gl.FLOAT, false, 0, 0);
    const bi = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, bi);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(p.idx), gl.STATIC_DRAW);
    gl.uniform3fv(uC, new Float32Array(p.colore));
    gl.drawElements(gl.TRIANGLES, p.idx.length, gl.UNSIGNED_SHORT, 0);
    gl.deleteBuffer(bp); gl.deleteBuffer(bn); gl.deleteBuffer(bi);
  });

  /* si copia in una tela 2D: quella WebGL si riusa per il colore dopo */
  const copia = document.createElement('canvas');
  copia.width = L; copia.height = A;
  copia.getContext('2d').drawImage(tela, 0, 0);
  /* IL RIFLESSO SUL PARQUET (7/12/2026): la stessa figura capovolta, che
     sfuma allontanandosi dai piedi. Si fa adesso, una volta per figurina:
     rifarlo a ogni fotogramma per dieci giocatrici sarebbe un peso. */
  /* a META' risoluzione: e' capovolto e sfumato, e viene comunque
     ridisegnato stirato alla misura che serve sul campo. Cosi' la
     figurina a doppia risoluzione non costa quattro volte la memoria
     ma due e mezzo. */
  const LR = L >> 1, AR = A >> 1;
  const rifl = document.createElement('canvas');
  rifl.width = LR; rifl.height = AR;
  const cr = rifl.getContext('2d');
  cr.save(); cr.translate(0, AR); cr.scale(1, -1); cr.drawImage(copia, 0, 0, LR, AR); cr.restore();
  cr.globalCompositeOperation = 'destination-out';
  const sfuma = cr.createLinearGradient(0, 0, 0, AR);
  sfuma.addColorStop(0, 'rgba(0,0,0,.1)');
  sfuma.addColorStop(.45, 'rgba(0,0,0,.72)');
  sfuma.addColorStop(1, 'rgba(0,0,0,1)');
  cr.fillStyle = sfuma; cr.fillRect(0, 0, LR, AR);
  /* dove stanno piedi e petto nella figurina, in frazioni dell'altezza */
  const yPiedi = alto / (alto - basso), yPetto = (alto - 1.3) / (alto - basso);
  const figurina = {tela: copia, rapporto: L / A, piedi: yPiedi, petto: yPetto, alta: alto - basso,
                    giro: g, davanti: Math.cos(g) > -0.2, gesto: gesto, riflesso: rifl,
                    /* la mano destra in metri (x di lato, y da terra, z avanti):
                       la palla si disegna li', non sempre all'altezza dell'anca */
                    /* la mano com'e' davvero adesso: col gesto a meta' e le
                       gambe piegate, se no la palla resta indietro */
                    /* le due mani di chi tiene la palla: servono a omino per
                       ridisegnarle SOPRA la palla. Senza, la palla copre le
                       mani (si disegna dopo la figurina) e sembra appesa. */
                    pelle: pelle,
                    mani: gesto === 'conpalla' ? (function(){
                      const pg = difende ? PIEGA_DIFESA : pigaDi(da, gesto, quanto);
                      const br = spostaBraccia(BRACCIA.conpalla, quantoGiu(pg),
                                 quantoAvanti(pg) + (1.41 - 1.02) * .20 * pg);
                      /* anche i POLSI: servono a sapere in che verso punta
                         la mano, cioe' dove stanno le dita vere in 3D */
                      return [br.dx.mano, br.sx.mano, br.dx.rMano[1], br.dx.polso, br.sx.polso];
                    })() : null,
                    mano: (function(){
                      const pg = difende ? PIEGA_DIFESA : pigaDi(da, gesto, quanto);
                      return dondola(spostaBraccia(difende ? BRACCIA_DIFESA : bracciaFuse(da, gesto, quanto), quantoGiu(pg),
                                       quantoAvanti(pg) + (1.41 - 1.02) * .20 * pg), onda, gesto).dx.mano;
                    })(),
                    /* LA PALLA CHE BATTE PER TERRA (8/12/2026, Vince: «la palla
                     * deve battere sul parquet quando palleggia»). Prima stava
                     * attaccata alla mano e scendeva solo i 14 cm del braccio.
                     * Adesso ha una strada sua: di fianco sta dove sta la mano,
                     * ma in altezza va dalla mano alta fino al parquet e torna
                     * su, una botta per ogni pompata del braccio. Sotto, il
                     * centro della palla sta a un raggio da terra (R_PALLA),
                     * se no sprofonderebbe nel pavimento. */
                    palla: (function(){
                      if (gesto === 'conpalla'){
                        /* in mezzo alle due mani, un po' avanti: cosi' la
                           tengono davvero, non le sta di fianco */
                        const pg = difende ? PIEGA_DIFESA : pigaDi(da, gesto, quanto);
                        const br = spostaBraccia(BRACCIA.conpalla, quantoGiu(pg),
                                   quantoAvanti(pg) + (1.41 - 1.02) * .20 * pg);
                          /* 9/12, quinto giro: nel video una figurina e' alta 60
                             pixel e la mano ne misura due. Una palla messa dove
                             stanno davvero le mani esce dalla sagoma e sembra
                             appesa. Quindi si appoggia al petto, in colonna col
                             corpo: si sovrappone alla figura e si legge che e'
                             sua, da qualunque lato la si guardi. */
                          /* la palla fra le due mani ma APPOGGIATA al busto
                             (z quasi zero): girata di fianco, una palla
                             tenuta avanti usciva dalla sagoma e tornava a
                             sembrare appesa. Dentro la sagoma, no. */
                          return [0, (br.dx.mano[1] + br.sx.mano[1]) / 2 - .02, .055];
                      }
                      if (gesto !== 'palleggio' && gesto !== 'palleggiofermo') return null;
                      /* ---- IL PALLEGGIO DA FERMA (9/12/2026) ----
                       * Vince: «nelle simulazioni che escono la palla e'
                       * sempre in aria», «sempre sospesa». Provato col
                       * banco: la figurina diceva [palleggio|mano], cioe'
                       * la palla si disegnava nel punto della MANO, perche'
                       * la strada della palla che rimbalza c'era solo
                       * quando la giocatrice cammina (onda >= 0). Ferma,
                       * la palla finiva all'altezza della mano e di fianco:
                       * appesa per aria, senza niente sotto.
                       * Da ferma adesso sta sotto la mano, un raggio piu'
                       * in basso: la mano ci sta sopra, come quando si
                       * tiene il palleggio. */
                      if (!(onda >= 0)){
                        const pg = difende ? PIEGA_DIFESA : pigaDi(da, gesto, quanto);
                        const br = spostaBraccia(difende ? BRACCIA_DIFESA : bracciaFuse(da, gesto, quanto),
                                   quantoGiu(pg), quantoAvanti(pg) + (1.41 - 1.02) * .20 * pg);
                        const mn = br.dx.mano;
                        /* un palmo sotto la mano, che sta a 62 cm: la palla
                           arriva a 45, bassa, con la mano sopra che la tiene */
                        /* 9/12, quarto giro: la mano sta a 32 cm dal fianco e
                           la palla usciva dalla sagoma - vista dall'alto
                           sembrava staccata dal corpo. Portata davanti e piu'
                           dentro: cosi' si sovrappone alla figura e si vede
                           che e' sua. */
                        return [mn[0] * .85, Math.max(R_PALLA, mn[1] - R_PALLA * .95), mn[2] * .75];
                      }
                      const pg = pigaDi(da, gesto, quanto);
                      const br = spostaBraccia(bracciaFuse(da, gesto, quanto), quantoGiu(pg),
                                 quantoAvanti(pg) + (1.41 - 1.02) * .20 * pg);
                      const inMano = dondola(br, onda, gesto).dx.mano;
                      const alta = br.dx.mano[1];
                      const su = (1 + Math.cos(onda / PASSI_BRACCIA * Math.PI * 2)) / 2;
                      /* 20/12, Vince: «anche il palleggio» e' diverso dal
                         loro. La palla batteva quasi sull'asse del corpo,
                         fra i piedi: sembrava uno che la fa rimbalzare per
                         gioco. Si palleggia di FIANCO, sotto la mano che
                         la spinge, e un po' avanti. */
                      return [inMano[0] * .78, R_PALLA + (alta - R_PALLA) * su, R_PALLA * .55 + .085];
                    })()};
  figurine.set(chiave, figurina);
  return figurina;
}

return { DIREZIONI, PASSI_BRACCIA, figurinaManichino };
})();
/* ---- src/renderer/ui/campo.js ---- */
const __vdm_src_renderer_ui_campo_js = (function(){
/* Disegno del campo e di quello che ci sta sopra.
   Le frecce e i cerchi vuoti non si salvano: si ricavano confrontando la fase
   con quella precedente. Un dato in meno da tenere coerente. */

const { COLORI_ZONA, testoMisura, percorsoPalla, curva, puntoLungo } = __vdm_src_renderer_core_modello_js;
const { figurinaManichino, PASSI_BRACCIA } = __vdm_src_renderer_ui_manichino_js;

const NS = 'http://www.w3.org/2000/svg';

/* La camera sta a questa distanza, in larghezze del campo: piu' vicina
   = prospettiva piu' spinta. */
const DISTANZA_CAMERA = 1.6;

/* Un punto del prato (X, Y rispetto al centro, in pixel del campo piatto)
   visto col campo inclinato di "gradi": dove cade sullo schermo, rispetto
   al centro. s e' quanto quel punto appare ingrandito (vicino > 1). */
function proiettaPiano(X, Y, larghezza, gradi, giro){
  /* giro: il campo ruotato su se' stesso per cambiare punto di vista (gradi) */
  if (giro){
    const g = giro * Math.PI / 180, cg = Math.cos(g), sg = Math.sin(g);
    const x2 = X * cg - Y * sg, y2 = X * sg + Y * cg;
    X = x2; Y = y2;
  }
  const a = gradi * Math.PI / 180, P = DISTANZA_CAMERA * larghezza;
  const z = Y * Math.sin(a);
  const s = P / (P - z);
  return {x: X * s, y: Y * Math.cos(a) * s, s: s};
}

/* Il contrario: dal punto dello schermo (rispetto al centro) al prato. */
function pianoDaSchermo(sx, sy, larghezza, gradi, giro){
  const a = gradi * Math.PI / 180, P = DISTANZA_CAMERA * larghezza;
  const Y = P * sy / (P * Math.cos(a) + sy * Math.sin(a));
  const s = P / (P - Y * Math.sin(a));
  let x = sx / s, y = Y;
  if (giro){
    const g = -giro * Math.PI / 180, cg = Math.cos(g), sg = Math.sin(g);
    const x2 = x * cg - y * sg, y2 = x * sg + y * cg;
    x = x2; y = y2;
  }
  return {x: x, y: y};
}

/* i quattro angoli del campo visti in prospettiva, e i fianchi che si vedono:
   quelli rivolti verso chi guarda (servono allo spessore del pavimento) */
function angoliInVista(w, h, gradi, giro){
  const angoli = [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]].map(function(c){
    return proiettaPiano(c[0], c[1], w, gradi, giro);
  });
  const g = (giro || 0) * Math.PI / 180;
  const normali = [[0, -1], [1, 0], [0, 1], [-1, 0]];
  const fianchi = [];
  normali.forEach(function(n, i){
    const verso = n[0] * Math.sin(g) + n[1] * Math.cos(g);    // quanto guarda verso chi osserva
    if (verso > .05) fianchi.push([angoli[i], angoli[(i + 1) % 4], verso]);
  });
  return {angoli: angoli, fianchi: fianchi};
}

/* ---- le pedine in piedi ----
 * Col campo inclinato le pedine non si sdraiano sul prato: stanno in piedi,
 * come cilindri con il numero davanti, e la palla e' una sfera sollevata.
 * Si disegnano su una tela 2D sopra il campo (nell'editor) o sopra
 * l'immagine piegata (nel video), con la stessa proiezione.
 *   pedine: [{lato, x, y, numero, fondo, testo, opacita, selezionata, raggio}]
 *   proietta(x, y) -> {sx, sy, k}: punto a terra sullo schermo e pixel per unita'
 *   colore(c): risolve 'var(--casa)' in un colore vero */
function schiarisci(hex, f){
  const m = /^#?([0-9a-f]{6})$/i.exec(String(hex).trim());
  if (!m) return hex;
  const n = parseInt(m[1], 16);
  const c = [n >> 16, (n >> 8) & 255, n & 255].map(function(v){
    return Math.round(f >= 0 ? v + (255 - v) * f : v * (1 + f));
  });
  return 'rgb(' + c.join(',') + ')';
}

/* il pallone da basket: arancione con le cuciture nere */
/* LA PALLA (rifatta l'8/12 — Vince: «la palla»).
 * Prima era un cerchio con una sfumatura e quattro righe nere spesse il 9%
 * del raggio: alla misura vera (H*.062, cioe' sei-otto pixel) le cuciture
 * mangiavano meta' palla e il tutto sembrava un bersaglio. Adesso:
 * cuciture piu' sottili e marroni invece che nere, un velo scuro sul bordo
 * (la parte di sfera che si gira via dalla luce), il riflesso della luce in
 * alto a sinistra e una lucina fredda sul bordo opposto — e' quella che
 * nelle riprese vere fa sembrare la palla tonda e non un disco. */
/* ---- LA PALLA CHE GIRA (20/12/2026) ----
 * Vince: «fai anche la palla in campo che gira mentre si passa, si tira o
 * si palleggia», «in maniera naturale».
 * Due cose fanno la differenza fra una palla che gira e un disegno che
 * ruota:
 *  - LA LUCE NON GIRA. Il riflesso del palazzetto sta sempre in alto a
 *    sinistra, qualunque cosa faccia la palla: a girare e' solo il cuoio,
 *    cioe' le cuciture. Se si ruota tutto insieme sembra una rotella.
 *  - UNA SFERA NON E' UN DISCO. Girando attorno a un asse orizzontale, il
 *    meridiano che sta davanti si stringe fino a sparire di taglio e
 *    riappare dall'altra parte, mentre quello a novanta gradi si apre.
 *    Qui i due meridiani si scambiano la larghezza (|cos| e |sin| della
 *    fase): e' quello che si vede davvero su una palla in volo.
 * giro: la fase in radianti; 0 o assente = palla ferma, come prima. */
function pallaDaBasket(ctx, cx, cy, r, giro){
  const g = ctx.createRadialGradient(cx - r * .33, cy - r * .38, r * .08, cx + r * .1, cy + r * .12, r * 1.06);
  g.addColorStop(0,   '#FFC489');
  g.addColorStop(.38, '#F0822B');
  g.addColorStop(.78, '#C9550F');
  g.addColorStop(1,   '#7A3207');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
  ctx.save();
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.clip();
  /* le cuciture: marrone scuro, e sottili - sotto il mezzo pixel non si
     disegnano nemmeno, quindi il minimo e' .45 */
  ctx.strokeStyle = 'rgba(58,30,8,.88)';
  ctx.lineWidth = Math.max(.45, r * .055); ctx.lineCap = 'round';
  /* ---- LE CUCITURE VERE (20/12/2026) ----
   * Vince: «non e' proprio cosi' una palla da basket». Giusto: avevo
   * messo ellissi concentriche, che sono il disegno di un gomitolo.
   * Un pallone da basket ha OTTO pannelli, e le cuciture sono quattro:
   *   - due cerchi massimi perpendicolari fra loro (la croce);
   *   - due curve a S che corrono da un polo all'altro ondulando, una
   *     per fianco. Sono loro che non si possono disegnare con
   *     un'ellisse: ondulano, non sono circonferenze.
   * Per farle girare bene non basta deformarle: si tengono in tre
   * dimensioni sulla sfera, si ruota la sfera e si proietta. Cosi' a
   * palla ferma (giro = 0) viene esattamente il disegno di sempre
   * - croce e due archi ai fianchi - e girando si comportano da sole.
   * Il pezzo che passa dietro (z < 0) non si disegna. */
  const F = giro || 0, cF = Math.cos(F), sF = Math.sin(F);
  const cucitura = function(punti){
    let giu = true;
    ctx.beginPath();
    punti.forEach(function(q){
      const la = q[0], lo = q[1];
      const X = Math.cos(la) * Math.sin(lo), Y = Math.sin(la), Z = Math.cos(la) * Math.cos(lo);
      /* la palla gira attorno all'asse orizzontale dello schermo */
      const Y2 = Y * cF - Z * sF, Z2 = Y * sF + Z * cF;
      if (Z2 <= 0.02){ giu = true; return; }                 // sta dietro
      const px = cx + r * X, py = cy - r * Y2;
      if (giu){ ctx.moveTo(px, py); giu = false; } else ctx.lineTo(px, py);
    });
    ctx.stroke();
  };
  const N = 56, META2 = Math.PI / 2;
  /* i due cerchi massimi della croce */
  const anello = [];
  for (let i = 0; i <= N; i++) anello.push([0, i / N * Math.PI * 2]);
  cucitura(anello);
  /* il meridiano: due mezze circonferenze opposte, piu' semplice cosi' */
  [0, Math.PI].forEach(function(lo){
    const q = [];
    for (let i = 0; i <= N / 2; i++) q.push([-META2 + i / (N / 2) * Math.PI, lo]);
    cucitura(q);
  });
  /* Le due S ai fianchi. Al primo tentativo ondulavano con un seno, che
     all'equatore vale zero: le due cuciture passavano esattamente a 90
     gradi di longitudine, cioe' sul PROFILO della palla, e di fronte non
     si vedevano. Su un pallone vero quelle due cuciture tagliano la
     faccia, a meta' strada fra la croce e il bordo. Quindi l'onda deve
     essere massima all'equatore e nulla ai poli (dove le longitudini si
     chiudono tutte insieme): coseno, non seno. */
  [1, -1].forEach(function(verso){
    const q = [];
    for (let i = 0; i <= N; i++){
      const u = -1 + 2 * i / N;
      q.push([u * META2 * .995, verso * (META2 - .80 * Math.cos(u * META2))]);
    }
    cucitura(q);
  });
  /* il bordo che si gira via dalla luce: e' questo che la fa tonda */
  const bordo = ctx.createRadialGradient(cx, cy, r * .55, cx, cy, r);
  bordo.addColorStop(0, 'rgba(0,0,0,0)'); bordo.addColorStop(1, 'rgba(40,16,2,.5)');
  ctx.fillStyle = bordo;
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
  /* il riflesso della luce del palazzetto, in alto a sinistra */
  const luce = ctx.createRadialGradient(cx - r * .36, cy - r * .42, 0, cx - r * .36, cy - r * .42, r * .55);
  luce.addColorStop(0, 'rgba(255,245,225,.55)'); luce.addColorStop(1, 'rgba(255,245,225,0)');
  ctx.fillStyle = luce;
  ctx.beginPath(); ctx.arc(cx - r * .36, cy - r * .42, r * .55, 0, Math.PI * 2); ctx.fill();
  /* e la lucina fredda sul bordo opposto */
  ctx.strokeStyle = 'rgba(210,230,255,.4)'; ctx.lineWidth = Math.max(.4, r * .1);
  ctx.beginPath(); ctx.arc(cx, cy, r * .95, Math.PI * .15, Math.PI * .72); ctx.stroke();
  ctx.restore();
  ctx.strokeStyle = 'rgba(30,12,2,.5)'; ctx.lineWidth = Math.max(.4, r * .05);
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
}

/* un tratto arrotondato: braccia e gambe */
function arto(ctx, x1, y1, x2, y2, spessore, colore){
  ctx.strokeStyle = colore; ctx.lineWidth = spessore; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
}

/* ---- la giocatrice in piedi: un manichino con le proporzioni vere ----
 * Alta otto teste, in posa ad A (le braccia staccate dal corpo), spalle coi
 * deltoidi, vita stretta, cosce, ginocchia e polpacci modellati; sopra la
 * canotta e i pantaloncini della squadra. Si disegna una volta per colore su
 * una tela a parte e poi si riusa: dieci figure in movimento restano fluide.
 * Coordinate della sagoma: altezza 1, piedi a y = 0, verso l'alto negativo. */
const MANICHINO = {chiaro: '#F4EFEA', medio: '#DCD3CB', scuro: '#A99D93', contorno: 'rgba(80,66,56,.35)'};
const sagome = new Map();

function sagomaGiocatrice(base){
  const chiave = String(base);
  if (sagome.has(chiave)) return sagome.get(chiave);
  const A = 360, L = Math.round(A * .62);
  const tela = document.createElement('canvas');
  tela.width = L; tela.height = A;
  const c = tela.getContext('2d');
  const cx = L / 2, piedi = A - 6, u = A - 12;
  const P = function(x, y){ return [cx + x * u, piedi + y * u]; };

  /* un arto: una fila di punti con la loro mezza larghezza, chiuso con i capi tondi */
  function arto(punti, luce){
    const sx = [], dx = [];
    for (let i = 0; i < punti.length; i++){
      const a = punti[Math.max(0, i - 1)], b = punti[Math.min(punti.length - 1, i + 1)];
      let tx = b[0] - a[0], ty = b[1] - a[1];
      const l = Math.hypot(tx, ty) || 1; tx /= l; ty /= l;
      const w = punti[i][2];
      sx.push(P(punti[i][0] - ty * w, punti[i][1] + tx * w));
      dx.push(P(punti[i][0] + ty * w, punti[i][1] - tx * w));
    }
    c.beginPath();
    c.moveTo(sx[0][0], sx[0][1]);
    for (let i = 1; i < sx.length; i++){
      const m = [(sx[i - 1][0] + sx[i][0]) / 2, (sx[i - 1][1] + sx[i][1]) / 2];
      c.quadraticCurveTo(sx[i - 1][0], sx[i - 1][1], m[0], m[1]);
    }
    c.lineTo(sx[sx.length - 1][0], sx[sx.length - 1][1]);
    const fine = P(punti[punti.length - 1][0], punti[punti.length - 1][1]);
    c.arc(fine[0], fine[1], punti[punti.length - 1][2] * u, 0, Math.PI * 2);
    c.moveTo(dx[dx.length - 1][0], dx[dx.length - 1][1]);
    for (let i = dx.length - 2; i >= 0; i--){
      const m = [(dx[i + 1][0] + dx[i][0]) / 2, (dx[i + 1][1] + dx[i][1]) / 2];
      c.quadraticCurveTo(dx[i + 1][0], dx[i + 1][1], m[0], m[1]);
    }
    c.lineTo(dx[0][0], dx[0][1]);
    c.lineTo(sx[0][0], sx[0][1]);
    const inizio = P(punti[0][0], punti[0][1]);
    c.moveTo(inizio[0] + punti[0][2] * u, inizio[1]);
    c.arc(inizio[0], inizio[1], punti[0][2] * u, 0, Math.PI * 2);
    riempi(punti, luce);
  }
  /* la luce viene da sinistra: ogni parte ha il suo chiaroscuro */
  function riempi(punti, luce){
    let xmin = Infinity, xmax = -Infinity;
    punti.forEach(function(q){ xmin = Math.min(xmin, q[0] - q[2]); xmax = Math.max(xmax, q[0] + q[2]); });
    const g = c.createLinearGradient(cx + xmin * u, 0, cx + xmax * u, 0);
    g.addColorStop(0, luce ? MANICHINO.chiaro : MANICHINO.medio);
    g.addColorStop(.45, MANICHINO.medio);
    g.addColorStop(1, MANICHINO.scuro);
    c.fillStyle = g;
    c.fill('nonzero');
    c.strokeStyle = MANICHINO.contorno; c.lineWidth = 1.1; c.stroke();
  }

  /* gambe: coscia, ginocchio, polpaccio, caviglia */
  [-1, 1].forEach(function(s){
    arto([[s * .058, -.47, .062], [s * .06, -.36, .052], [s * .052, -.265, .036],
          [s * .054, -.19, .041], [s * .05, -.1, .03], [s * .048, -.035, .021]], s < 0);
    const piede = P(s * .058, -.012);
    c.beginPath(); c.ellipse(piede[0], piede[1], .036 * u, .016 * u, s * .25, 0, Math.PI * 2);
    c.fillStyle = MANICHINO.scuro; c.fill();
  });
  /* braccia in posa ad A: deltoide, gomito, polso, mano */
  [-1, 1].forEach(function(s){
    arto([[s * .125, -.795, .04], [s * .16, -.7, .033], [s * .19, -.615, .029],
          [s * .22, -.54, .026], [s * .238, -.47, .019]], s < 0);
    const mano = P(s * .248, -.435);
    c.beginPath(); c.ellipse(mano[0], mano[1], .019 * u, .033 * u, -s * .25, 0, Math.PI * 2);
    c.fillStyle = s < 0 ? MANICHINO.medio : MANICHINO.scuro; c.fill();
  });
  /* busto: trapezi, spalle, torace, vita, bacino */
  c.beginPath();
  const T = function(x, y){ return P(x, y); };
  const m = function(x, y){ const q = T(x, y); c.moveTo(q[0], q[1]); };
  const q2 = function(x1, y1, x2, y2){ const a = T(x1, y1), b = T(x2, y2); c.quadraticCurveTo(a[0], a[1], b[0], b[1]); };
  m(-.04, -.865);
  q2(-.085, -.84, -.128, -.812);
  q2(-.15, -.79, -.118, -.725);
  q2(-.1, -.66, -.084, -.6);
  q2(-.1, -.55, -.108, -.5);
  q2(-.1, -.465, -.05, -.455);
  q2(0, -.44, .05, -.455);
  q2(.1, -.465, .108, -.5);
  q2(.1, -.55, .084, -.6);
  q2(.1, -.66, .118, -.725);
  q2(.15, -.79, .128, -.812);
  q2(.085, -.84, .04, -.865);
  c.closePath();
  riempi([[-.15, 0, 0], [.15, 0, 0]], true);
  /* collo e testa */
  c.beginPath();
  const collo = T(0, -.868);
  c.ellipse(collo[0], collo[1], .036 * u, .03 * u, 0, 0, Math.PI * 2);
  riempi([[-.036, 0, 0], [.036, 0, 0]], true);
  const tc = T(0, -.935);
  const gt = c.createRadialGradient(tc[0] - .02 * u, tc[1] - .02 * u, .01 * u, tc[0], tc[1], .07 * u);
  gt.addColorStop(0, MANICHINO.chiaro); gt.addColorStop(.7, MANICHINO.medio); gt.addColorStop(1, MANICHINO.scuro);
  c.beginPath(); c.ellipse(tc[0], tc[1], .05 * u, .064 * u, 0, 0, Math.PI * 2);
  c.fillStyle = gt; c.fill(); c.strokeStyle = MANICHINO.contorno; c.lineWidth = 1.1; c.stroke();

  /* canotta della squadra: spalline, giro manica profondo, fino ai fianchi */
  const scuro = schiarisci(base, -.3), chiaro = schiarisci(base, .25);
  const gm = c.createLinearGradient(cx - .12 * u, 0, cx + .12 * u, 0);
  gm.addColorStop(0, chiaro); gm.addColorStop(.5, base); gm.addColorStop(1, scuro);
  c.beginPath();
  m(-.06, -.845);
  q2(-.078, -.84, -.092, -.83);
  q2(-.094, -.76, -.1, -.705);
  q2(-.088, -.64, -.086, -.6);
  q2(-.102, -.55, -.11, -.505);
  q2(0, -.49, .11, -.505);
  q2(.102, -.55, .086, -.6);
  q2(.088, -.64, .1, -.705);
  q2(.094, -.76, .092, -.83);
  q2(.078, -.84, .06, -.845);
  q2(0, -.765, -.06, -.845);
  c.closePath();
  c.fillStyle = gm; c.fill();
  c.strokeStyle = 'rgba(0,0,0,.28)'; c.lineWidth = 1.2; c.stroke();
  /* pantaloncini: larghi, fin sopra il ginocchio */
  const gp = c.createLinearGradient(cx - .13 * u, 0, cx + .13 * u, 0);
  gp.addColorStop(0, schiarisci(base, .05)); gp.addColorStop(1, schiarisci(base, -.45));
  c.beginPath();
  m(-.112, -.515);
  q2(0, -.5, .112, -.515);
  q2(.125, -.42, .13, -.335);
  q2(.07, -.325, .01, -.335);
  q2(0, -.4, -.01, -.335);
  q2(-.07, -.325, -.13, -.335);
  q2(-.125, -.42, -.112, -.515);
  c.closePath();
  c.fillStyle = gp; c.fill();
  c.strokeStyle = 'rgba(0,0,0,.28)'; c.lineWidth = 1.2; c.stroke();

  const sagoma = {tela: tela, larghezza: L / u, altezza: A / u, piedi: (A - piedi) / u};
  sagome.set(chiave, sagoma);
  return sagoma;
}

/* l'altezza per ruolo: il 5 e' la piu' alta, poi il 4, e l'1 la piu' bassa
   (vale anche per la difesa: X5 come il 5). Gli altri numeri, altezza media. */
const ALTEZZE_RUOLO = {1: .9, 2: .95, 3: 1, 4: 1.05, 5: 1.1};
/* quanto e' alta una figura, in raggi della pedina (18/09: un filo piu' grandi)
 * 20/12/2026, Vince: «ingrandire leggermente i giocatori». Da 6.0 a 6.8, cioe'
 * il 13% in piu'. Non e' solo questione di vederli: l'ombra portata e il
 * riflesso sono proporzionali all'altezza della figura (H*.34 l'alone,
 * H*.13 il contatto), e a figura piccola sparivano nel parquet. */
const FIGURA = 6.8;
/* il canestro ha la sua scala: le giocatrici un po' piu' grandi del vero,
   perche' si vedano bene accanto al ferro. Cresce con loro, stessa
   proporzione, se no il ferro resta indietro e il campo si sfalsa. */
const FIGURA_CANESTRO = 5.9;
function altezzaRuolo(numero){
  const m = /(\d+)/.exec(String(numero == null ? '' : numero));
  return m && ALTEZZE_RUOLO[+m[1]] ? ALTEZZE_RUOLO[+m[1]] : 1;
}

function omino(ctx, p, R, ry, base, colore, gradi){
  /* 9/12/2026, Vince: «rendi i movimenti piu' naturali». Chi corre non
   * scivola sul parquet: a ogni appoggio il corpo si alza e ricade, due
   * volte per falcata. L'onda del passo c'e' gia' nella posa ('~3'); qui
   * diventa un sali-e-scendi di tre centesimi di figura (due pixel su una
   * figura da 60). L'ombra e il contatto restano a terra, quindi il piede
   * stacca davvero invece di sembrare un'immagine che trema. */
  const ondaPasso = +(String(p.posa == null ? '' : p.posa).split('^')[0].split('~')[1]);
  const salto0 = ondaPasso >= 0
    ? R * FIGURA * .030 * (1 - Math.cos(ondaPasso * 2 * Math.PI / (PASSI_BRACCIA / 2))) / 2
    : 0;
  /* ---- CHI TIRA SALTA (20/12/2026) ----
   * Vince, guardando il video di HoopArc: «chi tira salta anche ed e'
   * molleggiato». Qui i piedi di chi tira erano piantati per terra: il
   * braccio saliva e il corpo restava incollato al parquet, che e' la cosa
   * che piu' di tutte fa «figurina».
   * La posa arriva come 'palleggio>tiro@0.62': prima della freccia il gesto
   * da cui si viene, dopo la chiocciola quanto e' avanti il passaggio fra i
   * due tempi. Da li' si ricava la curva del salto:
   *   fino a 0,18  -> il caricamento (si affonda, non si sale)
   *   da 0,18 a 1  -> stacco, culmine e ricaduta
   * Il «molleggiato» e' l'affondo prima dello stacco: senza quello il salto
   * parte di scatto e sembra un ascensore. */
  const testoP = String(p.posa == null ? '' : p.posa).split('^')[0].split('~')[0];
  const pezziP = testoP.split('@');
  const gestoFine = pezziP[0].split('>').pop();
  const avanti01 = pezziP.length > 1 ? Math.max(0, Math.min(1, +pezziP[1])) : (gestoFine === 'tiro' ? 1 : 0);
  let salto = salto0;
  if (gestoFine === 'tiro'){
    const alt = R * FIGURA * .215;          // quanto stacca da terra, al massimo
    if (avanti01 < .18){
      /* il caricamento: scende di un quarto di quello che poi salira' */
      salto = salto0 - alt * .22 * Math.sin(avanti01 / .18 * Math.PI);
    } else {
      const u = (avanti01 - .18) / .82;
      salto = salto0 + alt * Math.sin(Math.PI * Math.pow(u, .78));
    }
  }
  const x = p.sx, suolo = p.sy, piedi = p.sy - salto;
  const H = R * FIGURA * altezzaRuolo(p.numero);   // altezza della figura sullo schermo
  /* il manichino 3D, girato dove va; senza scheda grafica, la sagoma 2D */
  /* 9/12: chi ha la palla lo dice alla figurina ('+p'), cosi' se non sta
     facendo nessun gesto la tiene in mano invece di lasciarla per aria */
  const posaPalla = (p.posa == null ? '' : String(p.posa)) + (p.conPalla ? '+p' : '');
  const m = figurinaManichino(base, gradi, p.giro || 0, posaPalla, p.numero);
  if (m){
    const hs = H / 1.8 * m.alta, ws = hs * m.rapporto;
    /* il riflesso sul parquet lucido: sotto i piedi, schiacciato */
    if (m.riflesso){
      /* ---- 20/12/2026: IL RIFLESSO CHE SI SPEGNE ----
         Vince: «scalda e rifletti». Era una copia capovolta con la stessa
         trasparenza dalla testa ai piedi: un'ombra doppia, non un
         riflesso. Su un parquet lucidato l'immagine e' nitida vicino al
         piede e si perde in un metro: qui si disegna in quattro fasce,
         ognuna piu' debole della sopra. */
      const hr = hs * .60, y0 = suolo - hr * (1 - m.piedi);
      const FASCE = 4, VELI = [.30, .20, .12, .06];
      for (let i = 0; i < FASCE; i++){
        ctx.save();
        ctx.beginPath();
        ctx.rect(x - ws / 2, y0 + hr * (m.piedi + (1 - m.piedi) * i / FASCE),
                 ws, hr * (1 - m.piedi) / FASCE + .6);
        ctx.clip();
        ctx.globalAlpha = VELI[i];
        ctx.drawImage(m.riflesso, x - ws / 2, y0, ws, hr);
        ctx.restore();
      }
    }
    /* l'ombra portata: scura al contatto, lunga e sfumata dalla parte
       opposta alla luce (che viene da sinistra in alto) */
    ctx.save();
    const orx = H * .34, ory = Math.max(ry * .4, H * .052);
    const ocx = x - H * .16, ocy = suolo - ry * .16;
    ctx.translate(ocx, ocy); ctx.rotate(-.14); ctx.scale(1, ory / orx);
    const alone = ctx.createRadialGradient(0, 0, 0, 0, 0, orx);
    alone.addColorStop(0, 'rgba(14,20,34,.40)');
    alone.addColorStop(.5, 'rgba(14,20,34,.19)');
    alone.addColorStop(1, 'rgba(14,20,34,0)');
    ctx.fillStyle = alone;
    ctx.beginPath(); ctx.arc(0, 0, orx, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    /* il contatto: una macchia piccola e scura proprio sotto i piedi */
    ctx.save();
    const crx = H * .13, cry = Math.max(ry * .18, H * .022);
    ctx.translate(x - H * .02, suolo - ry * .05); ctx.scale(1, cry / crx);
    const tocco = ctx.createRadialGradient(0, 0, 0, 0, 0, crx);
    tocco.addColorStop(0, 'rgba(10,14,25,.52)');
    tocco.addColorStop(1, 'rgba(10,14,25,0)');
    ctx.fillStyle = tocco;
    ctx.beginPath(); ctx.arc(0, 0, crx, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    ctx.drawImage(m.tela, x - ws / 2, piedi - hs * m.piedi, ws, hs);
    const numero = String(p.numero == null ? '' : p.numero);
    if (numero){
      /* ---- IL NUMERO DAVANTI E DIETRO (20/12/2026) ----
       * Vince: «numero invece e' davanti e dietro». Girarsi lo mostra
       * gia' su tutte e due le facce - lo fa la larghezza qui sotto, che
       * si schiaccia di profilo e torna piena di spalle. Quello che era
       * sbagliato e' la MISURA: una cifra era alta il 17% della figura,
       * cioe' 30 cm su un giocatore di 1,80 - dall'ascella all'ombelico.
       * Una canotta vera non e' cosi': il regolamento vuole 20 cm sulla
       * schiena e 10 sul petto, cioe' l'11% e il 5,5% dell'altezza.
       * Quindi due misure, non una: dietro grande, davanti piccolo. */
      const dietro = !m.davanti;
      /* 20/12, Vince: «il numero puoi farlo piu grande». Dopo averlo
         portato giu' sul petto c'era spazio, e a quella misura da
         lontano non si leggeva piu'. Cresciuto di un quarto. */
      const dim = H * (dietro ? (numero.length > 1 ? .115 : .140)
                              : (numero.length > 1 ? .078 : .095));
      const larghezza = Math.max(.5, Math.abs(Math.cos(m.giro)));
      ctx.save();
      /* davanti sta piu' in alto, sul petto; dietro e' centrato fra le
         scapole, piu' in basso */
      /* 20/12, Vince: «il numero sulla maglia». Ingrandito si vedeva
         che finiva SULLA SCOLLATURA, mezzo sulla pelle del petto.
         Attenzione: questa quota NON e' in metri del modello, anche se
         ci somiglia - passa per H, che non vale 1,80 di figura. Provato
         e misurato: 0,20 di questo numero muovono il numero di 107
         pixel su una figura alta 790, cioe' il fattore e' 535 px per
         unita'. Tarato cosi' che la cifra caschi in mezzo al petto,
         sotto la V; dietro, dove scollatura non ce n'e', un filo piu'
         su, fra le scapole. */
      ctx.translate(x + Math.sin(m.giro) * H * .02,
                    piedi - H * (dietro ? (1.035 / 1.8) : (0.985 / 1.8)));
      ctx.scale(larghezza, 1);
      ctx.font = '900 ' + dim.toFixed(1) + 'px -apple-system,"Helvetica Neue","Segoe UI",Arial,sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      /* il bordo si scala col numero (era fisso a H*.03), e si assottiglia:
         a .17 era una fascia nera larga quanto il tratto della cifra, e il
         numero sembrava un bollino incollato sopra la maglia invece di una
         scritta stampata. A .085 e' un filo che la stacca e basta.
         Sotto, un'ombra appena spostata: e' quella che la posa sulla
         stoffa invece di lasciarla per aria. */
      ctx.lineJoin = 'round';
      ctx.save();
      ctx.translate(0, dim * .055);
      ctx.lineWidth = Math.max(.8, dim * .085); ctx.strokeStyle = 'rgba(0,0,0,.30)';
      ctx.strokeText(numero, 0, 0);
      ctx.fillStyle = 'rgba(0,0,0,.26)'; ctx.fillText(numero, 0, 0);
      ctx.restore();
      ctx.lineWidth = Math.max(.8, dim * .085); ctx.strokeStyle = 'rgba(0,0,0,.72)';
      ctx.strokeText(numero, 0, 0);
      ctx.fillStyle = colore(p.testo) || '#fff';
      ctx.fillText(numero, 0, 0);
      ctx.restore();
    }
    if (p.conPalla && !p.pallaFuori){
      /* la palla nella mano destra, che gira con lei: dove sta la mano in
         questo gesto (in alto nel tiro, in basso nel palleggio).
         «pallaFuori»: sta palleggiando, la palla e' gia' per terra e la
         disegna la scena - se no ne ha due (20/12). */
      const k = H / 1.8;
      const dove = function(q){
        return [x + (q[0] * Math.cos(m.giro) + q[2] * Math.sin(m.giro)) * k, piedi - q[1] * k];
      };
      const mn = m.palla || m.mano || [.33, .9, .06];
      const pl = dove(mn);
      pallaDaBasket(ctx, pl[0], pl[1], H * .062);
      /* ---- LE MANI SOPRA LA PALLA (9/12/2026) ----
       * Vince: «la palla resta sospesa», dieci volte. La palla si disegna
       * DOPO la figurina, quindi copriva le mani: in ogni fotogramma era una
       * sfera appoggiata per aria, senza niente davanti. Qui, chi la tiene a
       * due mani si vede le mani ridisegnate sopra: e' quello che dice
       * all'occhio che la palla e' sua. */
      if (m.mani){
        const pe = m.pelle || [.9, .75, .6];
        const sc = pe[0] <= 1 ? 255 : 1;
        /* tre toni della stessa pelle: il dorso in ombra, il dito, e la
           luce sopra. Con un colore solo le dita erano bastoncini
           piatti, tutti identici e senza volume. */
        const tono = function(k){
          return 'rgb(' + Math.round(Math.min(255, pe[0] * sc * k)) + ','
                        + Math.round(Math.min(255, pe[1] * sc * k)) + ','
                        + Math.round(Math.min(255, pe[2] * sc * k)) + ')';
        };
        const tinta = tono(1), scuro = tono(.70), chiaro = tono(1.16);
        /* ---- LE DITA SULLA PALLA (20/12/2026) ----
         * Vince, guardando la figura ingrandita: «ma quei cerchi di
         * fianco alla palla? cosa sono?».
         * Erano queste mani: due DISCHI pieni color pelle col bordo
         * scuro, appiccicati ai lati della palla. Stavano li' per un
         * motivo buono - la palla si disegna dopo la figurina, quindi le
         * copriva e sembrava appesa - ma un disco non e' una mano, e
         * ingrandito si legge per quello che e'.
         * Adesso che la mano vera e' un volume (manoPiatta) e sporge gia'
         * ai lati della palla, qui non serve piu' rifare la mano intera:
         * basta quello che la palla nasconde, cioe' le DITA che le
         * passano sopra. Quattro, a ventaglio, da ogni mano verso il
         * centro della palla. */
        const r = Math.max(1.2, (m.mani[2] || .045) * k * 1.15);
        /* ---- DA DOVE PARTONO (20/12, quarto giro) ----
         * Vince: «ci sono le mani e le braccia sotto e le dita sulla
         * palla». Esatto: due mani per lato. Le dita partivano dal
         * CENTRO del palmo, ma in 3D la mano e' un volume lungo 15 cm
         * che da quel centro si allunga in avanti - quindi la mano
         * vera finiva piu' in la' e queste dita le spuntavano accanto.
         * Adesso partono dalla PUNTA della mano 3D, cioe' la
         * prolungano: una mano sola, che continua sopra la palla. */
        const punta = function(mano, polso){
          const d3 = Math.hypot(mano[0] - polso[0], mano[1] - polso[1], mano[2] - polso[2]) || 1;
          const pm = dove(mano), pp = dove(polso);
          const k2 = (.152 * .46) / d3;      /* mezza mano, in frazioni di polso-mano */
          return [pm[0] + (pm[0] - pp[0]) * k2, pm[1] + (pm[1] - pp[1]) * k2];
        };
        const a = m.mani[3] ? punta(m.mani[0], m.mani[3]) : dove(m.mani[0]);
        const b = m.mani[4] ? punta(m.mani[1], m.mani[4]) : dove(m.mani[1]);
        /* il centro della PALLA, non il punto a mezz'aria fra le due
           mani: la palla sta sotto, appoggiata nei palmi, quindi le dita
           vanno in giu' e in dentro. Senza questo scendere, partivano
           sopra la palla e sembravano due baffi. */
        const cen = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + r * 1.05];
        /* 20/12, secondo giro. Vince: «migliorare le dita».
         * Il primo tentativo le faceva partire TUTTE DALLO STESSO PUNTO,
         * a raggiera: quella e' una pinna, non una mano. In una mano
         * vera le quattro dita escono da punti diversi lungo il bordo
         * del palmo e corrono quasi PARALLELE, hanno lunghezze diverse
         * (il medio il piu' lungo, il mignolo il piu' corto) e sulla
         * palla si incurvano. Il pollice sta per conto suo, sopra,
         * corto e piu' grosso. */
        /* non devono arrivare al centro della palla: una mano che tiene
           copre il quarto di palla dal suo lato, non meta' */
        const LUNGO = r * 1.30;
        /* indice, medio, anulare, mignolo: quanto lunghe e quanto grosse */
        const LUN = [.93, 1.00, .94, .76], GROS = [.98, 1.00, .95, .82];
        [a, b].forEach(function(c, lato){
          const ang = Math.atan2(cen[1] - c[1], cen[0] - c[0]);
          /* la perpendicolare: e' il bordo del palmo, da dove escono le
             dita una accanto all'altra */
          const px = Math.cos(ang + Math.PI / 2), py = Math.sin(ang + Math.PI / 2);
          const passo = r * .34, verso = lato ? -1 : 1;
          ctx.lineCap = 'round';
          /* 20/12, terzo giro, Vince: ancora le dita.
           * Erano bastoncini marroni: un tratto di colore piatto con
           * intorno un bordo scuro spesso quanto il dito, che se lo
           * mangiava. Un dito ha un sopra illuminato e un sotto in
           * ombra, e la mano sotto le dita ha un DORSO - senza, le dita
           * spuntavano dal niente a mezz'aria.
           * Tre passate per dito: l'ombra spostata in basso, il corpo in
           * tinta, e un filo di luce sulla cresta. */
          const curvaDito = function(ox, oy, f, lun, curva, dx, dy){
            const mx = ox + Math.cos(f) * lun * .55 + Math.cos(f + Math.PI / 2) * curva * .5 + dx;
            const my = oy + Math.sin(f) * lun * .55 + Math.sin(f + Math.PI / 2) * curva * .5 + dy;
            const fx = ox + Math.cos(f) * lun + Math.cos(f + Math.PI / 2) * curva + dx;
            const fy = oy + Math.sin(f) * lun + Math.sin(f + Math.PI / 2) * curva + dy;
            ctx.beginPath(); ctx.moveTo(ox + dx, oy + dy); ctx.quadraticCurveTo(mx, my, fx, fy);
          };
          const dito = function(ox, oy, f, lun, gros, curva){
            const sp = Math.max(.9, r * .285 * gros);
            /* l'ombra: lo stesso dito spostato di un filo in basso */
            curvaDito(ox, oy, f, lun, curva, 0, sp * .34);
            ctx.lineWidth = sp; ctx.strokeStyle = 'rgba(28,14,6,.34)'; ctx.stroke();
            /* il dito */
            curvaDito(ox, oy, f, lun, curva, 0, 0);
            ctx.lineWidth = sp; ctx.strokeStyle = tinta; ctx.stroke();
            /* la luce sulla cresta, sottile e un po' piu' corta */
            curvaDito(ox, oy, f, lun * .88, curva, 0, -sp * .22);
            ctx.lineWidth = Math.max(.5, sp * .30); ctx.strokeStyle = chiaro; ctx.stroke();
          };
          /* niente dorso qui: il palmo e' gia' un volume vero nella
             figurina 3D (manoPiatta). Disegnarne un altro faceva due
             mani per lato - Vince: «ci sono le mani e le braccia sotto
             e le dita sulla palla». */
          for (let i = 0; i < 4; i++){
            /* scostate lungo il bordo del palmo, non a ventaglio: appena
               .09 radianti l'una dall'altra, cioe' quasi parallele */
            const d = (i - 1.2) * passo * verso;
            dito(c[0] + px * d, c[1] + py * d,
                 ang + (i - 1.2) * .09 * verso,
                 LUNGO * LUN[i], GROS[i],
                 /* si incurvano attorno alla palla: le dita esterne di piu' */
                 r * .16 * verso * (1 + Math.abs(i - 1.2) * .3));
          }
          /* IL POLLICE: sopra le altre, corto, grosso, e punta piu' in su */
          dito(c[0] - px * passo * 1.9 * verso, c[1] - py * passo * 1.9 * verso,
               ang - .52 * verso, LUNGO * .66, 1.35, -r * .10 * verso);
          ctx.lineCap = 'butt';
        });
      }
    }
    return;
  }
  const s = sagomaGiocatrice(base);
  /* l'ombra portata, lunga verso dietro a sinistra come con la luce di lato */
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,.16)';
  ctx.beginPath();
  ctx.ellipse(x - H * .2, piedi - ry * .25, H * .26, Math.max(ry * .32, H * .035), -.12, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  const w = H * s.larghezza, h = H * s.altezza;
  ctx.drawImage(s.tela, x - w / 2, piedi - h + H * s.piedi, w, h);
  /* il numero sulla canotta */
  const numero = String(p.numero == null ? '' : p.numero);
  if (numero){
    const dim = H * (numero.length > 1 ? .075 : .09);
    ctx.font = '900 ' + dim.toFixed(1) + 'px -apple-system,"Helvetica Neue","Segoe UI",Arial,sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.lineWidth = Math.max(.6, H * .012); ctx.strokeStyle = 'rgba(0,0,0,.35)';
    ctx.strokeText(numero, x, piedi - H * .675);
    ctx.fillStyle = colore(p.testo) || '#fff';
    ctx.fillText(numero, x, piedi - H * .675);
  }
  /* La palla in mano. «pallaFuori» e' chi sta palleggiando: la palla e'
     uscita dalla mano e rimbalza per conto suo, disegnata dalla scena.
     Senza questo controllo chi palleggia ha DUE palle - una incollata in
     mano e una che rimbalza - e si vedeva (20/12). */
  if (p.conPalla && !p.pallaFuori) pallaDaBasket(ctx, x + H * .27, piedi - H * .45, H * .062);
}

/* ---- lo spessore del pavimento ----
 * Col campo inclinato si vede anche il fianco davanti della tavola: una fascia
 * sotto il bordo vicino, come un parquet appoggiato. sx/dx: i due angoli
 * vicini sullo schermo; spessore in pixel. */
function disegnaSpessore(ctx, sx, dx, spessore){
  if (!(spessore > 0)) return;
  ctx.save();
  const g = ctx.createLinearGradient(0, Math.min(sx.y, dx.y), 0, Math.max(sx.y, dx.y) + spessore);
  g.addColorStop(0, '#8C97AB'); g.addColorStop(.25, '#76829A'); g.addColorStop(1, '#4F5A70');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(sx.x, sx.y); ctx.lineTo(dx.x, dx.y);
  ctx.lineTo(dx.x, dx.y + spessore); ctx.lineTo(sx.x, sx.y + spessore);
  ctx.closePath(); ctx.fill();
  /* lo spigolo in alto prende la luce */
  ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = Math.max(1, spessore * .08);
  ctx.beginPath(); ctx.moveTo(sx.x, sx.y + ctx.lineWidth / 2); ctx.lineTo(dx.x, dx.y + ctx.lineWidth / 2); ctx.stroke();
  /* e sotto, un'ombra morbida sullo sfondo */
  const o = ctx.createLinearGradient(0, Math.min(sx.y, dx.y) + spessore, 0, Math.max(sx.y, dx.y) + spessore * 2.2);
  o.addColorStop(0, 'rgba(10,20,40,.28)'); o.addColorStop(1, 'rgba(10,20,40,0)');
  ctx.fillStyle = o;
  ctx.beginPath();
  ctx.moveTo(sx.x, sx.y + spessore); ctx.lineTo(dx.x, dx.y + spessore);
  ctx.lineTo(dx.x, dx.y + spessore * 2.2); ctx.lineTo(sx.x, sx.y + spessore * 2.2);
  ctx.closePath(); ctx.fill();
  ctx.restore();
}

/* Il canestro in 3D: palo, braccio, tabellone di vetro, ferro e retina.
 * Il ferro sta sopra il cerchio disegnato; tutto il resto ha le misure vere
 * (FIBA) nella scala delle giocatrici, cosi' e' proporzionato a loro: il
 * ferro a 3,05 m sopra le teste, grande il doppio della palla. Un punto (a lungo la
 * direzione verso il fondo, b di lato, z in altezza, in metri) va sullo
 * schermo proiettando il punto a terra e alzandolo come si alzano le figure. */
/* ---- I CARTELLONI A BORDO CAMPO (20/12/2026) ----
 * Vince: «metti due tabelloni pubblicitari ai lati del campo», «con la
 * scritta VDM». Sono i pannelli in piedi che corrono lungo le linee
 * laterali: un metro di altezza, appoggiati per terra appena fuori dal
 * campo. Servono a due cose: dicono che si gioca in un palazzetto, e
 * danno un orizzonte alle figure, che senza niente attorno galleggiano.
 * Stessa impalcatura del canestro: (a) lungo il cartellone, (b) di
 * traverso, (z) l'altezza in metri. */
/* ---- IL LOGO SUI CARTELLONI (20/12/2026) ----
   Vince: «sui cartelloni il logo del programma?». Sul pannello c'era una
   palla disegnata a mano; il marchio vero del programma e' l'immagine in
   oro, la stessa dipinta sulla pedana. Si carica una volta sola e si
   tiene qui: finche' non e' pronta, il cartellone disegna la palla come
   prima, cosi' al primo fotogramma non resta un buco. */
var MARCHIO_VDM = null, IMG_MARCHIO = null;
function logoCaricato(){
  if (!MARCHIO_VDM) return null;
  if (!IMG_MARCHIO){
    IMG_MARCHIO = new Image();
    IMG_MARCHIO.src = MARCHIO_VDM;
  }
  return (IMG_MARCHIO.complete && IMG_MARCHIO.naturalWidth) ? IMG_MARCHIO : null;
}
function disegnaCartellone(ctx, c, proietta, raggio, unita, marchio){
  const f = raggio * FIGURA_CANESTRO / (1.8 * unita);
  const nx = -c.dy, ny = c.dx;
  const P = function(a, b, z){
    const q = proietta(c.x + (c.dx * a + nx * b) * f * unita, c.y + (c.dy * a + ny * b) * f * unita);
    const m = raggio * q.k * FIGURA_CANESTRO / 1.8;
    return {x: q.sx, y: q.sy - z * m, m: m};
  };
  /* lung arriva in UNITA' di campo; P() invece sposta di a*f*unita, cioe'
   * a e' in «passi di figura». Il primo conto divideva solo per f e il
   * cartellone usciva lungo 77 unita' su un campo da 52: due muri blu. */
  const L = (c.lung || 20) / (unita * f), ALTO = 1.0;
  const A = P(-L, 0, 0), B = P(L, 0, 0), C = P(L, 0, ALTO), D = P(-L, 0, ALTO);
  if (!(Math.abs(B.x - A.x) + Math.abs(B.y - A.y) > 6)) return;
  ctx.save();
  /* ---- LO SPESSORE (20/12/2026) ----
   * Vince: «falli tipo tabelloni, piu' larghi di spessore». Erano fogli
   * di carta in piedi: visti di scorcio sparivano in una riga. Un
   * cartellone da campo e' una scatola profonda una ventina di
   * centimetri, e quello che la fa vedere e' il PIANO DI SOPRA.
   * Quale sia il «dietro» non si puo' scrivere a mano, perche' i quattro
   * pannelli hanno versi diversi: si misura. Dei due lati si prende
   * quello che in proiezione sta piu' in alto, cioe' piu' lontano. */
  /* 20/12, Vince: «nella realta' saranno 15 cm di spessore». Erano 20 e
   * si vedevano appena: il piano di sopra guardato da 26 gradi si
   * schiaccia, e 20 cm diventano due pixel. Il rimedio non e' gonfiare lo
   * spessore oltre il vero, e' ACCENDERE lo spigolo: una riga chiara dove
   * il fronte incontra il piano, e lo spessore si legge anche a 15 cm.
   * 20/12, poi: «allora fai 30 cm». .1525 passi di figura = 30 cm
   * (un passo vale 1,967 m). */
  const spes = .1525;
  const die = P(0, spes, ALTO).y < P(0, -spes, ALTO).y ? spes : -spes;
  const D2 = P(-L, die, ALTO), C2 = P(L, die, ALTO);
  const A2 = P(-L, die, 0), B2 = P(L, die, 0);
  /* la faccia dietro, appena piu' scura: si vede agli angoli */
  ctx.fillStyle = '#05080C';
  ctx.beginPath(); ctx.moveTo(D2.x, D2.y); ctx.lineTo(C2.x, C2.y); ctx.lineTo(B2.x, B2.y); ctx.lineTo(A2.x, A2.y);
  ctx.closePath(); ctx.fill();
  /* il piano di sopra: e' lui che da' lo spessore */
  ctx.fillStyle = '#1A212C';
  ctx.beginPath(); ctx.moveTo(D.x, D.y); ctx.lineTo(C.x, C.y); ctx.lineTo(C2.x, C2.y); ctx.lineTo(D2.x, D2.y);
  ctx.closePath(); ctx.fill();
  /* i due fianchi, alle estremita' */
  ctx.fillStyle = '#0E1218';
  [[A, D, D2, A2], [B, C, C2, B2]].forEach(function(q){
    ctx.beginPath(); q.forEach(function(w, i){ i ? ctx.lineTo(w.x, w.y) : ctx.moveTo(w.x, w.y); });
    ctx.closePath(); ctx.fill();
  });
  /* il pannello */
  /* 20/12, Vince: «scuri sopra», «VDM e' come se fosse un led», «con
   * colori anche diversi dalle maglie». Il pannello era blu come una
   * divisa: a bordo campo si confondeva coi giocatori. Un cartellone a
   * led e' una lastra NERA che sta spenta, e la luce e' solo quella che
   * scrive. Quindi fondo grafite, e la scritta accesa. */
  const g = ctx.createLinearGradient(A.x, D.y, A.x, A.y);
  g.addColorStop(0, '#151A23'); g.addColorStop(1, '#0B0E14');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.moveTo(D.x, D.y); ctx.lineTo(C.x, C.y); ctx.lineTo(B.x, B.y); ctx.lineTo(A.x, A.y);
  ctx.closePath(); ctx.fill();
  /* il bordo chiaro in cima e l'ombra a terra */
  /* lo spigolo davanti, acceso: e' lui che fa vedere i 15 cm */
  ctx.strokeStyle = 'rgba(206,228,255,.85)'; ctx.lineWidth = Math.max(1, A.m * .020);
  ctx.beginPath(); ctx.moveTo(D.x, D.y); ctx.lineTo(C.x, C.y); ctx.stroke();
  /* e lo spigolo dietro, appena accennato: fra i due c'e' il piano */
  ctx.strokeStyle = 'rgba(92,116,150,.55)'; ctx.lineWidth = Math.max(.7, A.m * .013);
  ctx.beginPath(); ctx.moveTo(D2.x, D2.y); ctx.lineTo(C2.x, C2.y); ctx.stroke();
  ctx.strokeStyle = 'rgba(6,10,16,.45)'; ctx.lineWidth = Math.max(1, A.m * .025);
  ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.stroke();
  /* la scritta: segue il cartellone, quindi si ruota e si inclina con lui */
  /* La scritta si ripete lungo il cartellone, come su quelli veri: una
   * sola al centro lasciava due terzi di pannello blu e vuoto. Ogni copia
   * sta a cavallo della mezzeria del suo tratto, quindi segue la
   * prospettiva: piu' lontana, piu' piccola. */
  const COPIE = 2;
  for (let i = 0; i < COPIE; i++){
    const t0 = -1 + 2 * i / COPIE, t1 = -1 + 2 * (i + 1) / COPIE, t = (t0 + t1) / 2;
    const giu = P(L * t, 0, 0), su = P(L * t, 0, ALTO);
    const alt = Math.hypot(su.x - giu.x, su.y - giu.y);
    if (alt < 7) continue;
    const q0 = P(L * t0, 0, ALTO / 2), q1 = P(L * t1, 0, ALTO / 2);
    const largo = Math.hypot(q1.x - q0.x, q1.y - q0.y);
    if (largo < alt * .9) continue;
    /* Il cartellone proiettato NON e' un rettangolo ruotato: e' un
     * parallelogramma sghembo, perche' il lato lontano e' piu' corto del
     * vicino. Una semplice rotate() ci appoggia sopra un testo dritto, che
     * deborda dalla banda. Qui si costruisce la matrice coi due versi veri
     * del pannello: X lungo il cartellone, Y dall'alto verso il basso. */
    let lx = (q1.x - q0.x) / largo, ly = (q1.y - q0.y) / largo;
    const vy = (giu.y - su.y) / alt, vx = (giu.x - su.x) / alt;
    /* ---- LA SCRITTA A ROVESCIO (20/12/2026) ----
       Vince: «si vede il simbolo alla rovescia». Il pannello che sta fra
       la telecamera e il campo lo guardiamo da DIETRO: i suoi due versi,
       presi come stanno, danno una matrice col determinante negativo,
       cioe' uno specchio, e «VDM» usciva «MDV». Un cartellone vero, da
       dietro, non mostra la scritta - ma qui serve che si legga da ogni
       lato, quindi quando la matrice si specchia si gira il verso lungo
       e il marchio torna dritto. */
    if (lx * vy - ly * vx < 0){ lx = -lx; ly = -ly; }
    ctx.save();
    ctx.transform(lx, ly, vx, vy, (giu.x + su.x) / 2, (giu.y + su.y) / 2);
    /* ---- IL MARCHIO, NON LA SOLA SCRITTA (20/12/2026) ----
     * Vince: «non la semplice scritta», «anche il simbolo». Il marchio
     * VDM e' la palla da basket dentro la V, con sotto la riga piccola.
     * Qui: la palla a sinistra, la scritta grande accanto, e sotto il
     * nome per esteso - come su un cartellone vero, dove il logo sta
     * sempre prima del nome. */
    /* ---- LA PALLA (20/12, Vince: «puoi migliorare la palla») ----
     * Era un cerchio arancione piatto con sopra quattro righe nere dello
     * stesso spessore: a quella misura si leggeva come una rotella. Tre
     * cose la fanno diventare un pallone:
     *  - il colore non e' uniforme: la luce viene da sopra-sinistra,
     *    quindi il cuoio schiarisce li' e scurisce in basso a destra;
     *  - le cuciture non sono tutte uguali: la croce e' piena, i due
     *    archi laterali sono piu' sottili, perche' corrono via in
     *    profondita' e si assottigliano;
     *  - il bordo basso ha un'ombra propria, che stacca la palla dal
     *    fondo nero del pannello. */
    const RP = alt * .33, XP = -alt * 1.06, YP = -alt * .04;
    const logo = logoCaricato();
    if (logo){
      /* Il marchio e la scritta stanno su UNA riga, centrata nel tratto:
         il primo giro li metteva alti quasi quanto il pannello e larghi
         piu' del tratto, e sbordavano sotto e di lato. Si misura la
         scritta e si parte da meta' della larghezza totale. */
      const hL = alt * .58, wL = hL * (logo.naturalWidth / logo.naturalHeight);
      const gap = alt * .20;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.font = '700 ' + (alt * .19).toFixed(1) + 'px -apple-system,BlinkMacSystemFont,Arial,sans-serif';
      ctx.letterSpacing = (alt * .055).toFixed(1) + 'px';
      const scritta = alt > 16 ? 'BASKETBALL COACH' : '';
      const wT = scritta ? ctx.measureText(scritta).width : 0;
      let tutto = wL + (scritta ? gap + wT : 0);
      let k = 1;
      if (tutto > largo * .86){ k = largo * .86 / tutto; tutto *= k; }
      const x0 = -tutto / 2;
      ctx.save();
      ctx.shadowColor = 'rgba(255,199,77,.70)'; ctx.shadowBlur = alt * .22;
      ctx.drawImage(logo, x0, -hL * k / 2, wL * k, hL * k);
      ctx.restore();
      if (scritta){
        ctx.font = '700 ' + (alt * .19 * k).toFixed(1) + 'px -apple-system,BlinkMacSystemFont,Arial,sans-serif';
        ctx.letterSpacing = (alt * .055 * k).toFixed(1) + 'px';
        ctx.shadowColor = 'rgba(96,196,255,.85)'; ctx.shadowBlur = alt * .16;
        ctx.fillStyle = 'rgba(226,244,255,.95)';
        ctx.fillText(scritta, x0 + (wL + gap) * k, 0);
        ctx.shadowBlur = 0;
      }
      ctx.restore();
      continue;
    }
    ctx.shadowColor = 'rgba(255,122,26,.80)'; ctx.shadowBlur = alt * .30;
    const gp = ctx.createRadialGradient(XP - RP * .34, YP - RP * .36, RP * .08,
                                        XP, YP, RP * 1.08);
    gp.addColorStop(0, '#FFA347'); gp.addColorStop(.52, '#F2731A'); gp.addColorStop(1, '#B4480C');
    ctx.beginPath(); ctx.arc(XP, YP, RP, 0, Math.PI * 2);
    ctx.fillStyle = gp; ctx.fill();
    ctx.shadowBlur = 0;
    /* il filo scuro del contorno, piu' marcato sotto */
    ctx.strokeStyle = 'rgba(42,22,8,.65)'; ctx.lineWidth = Math.max(.6, RP * .075);
    ctx.stroke();
    ctx.beginPath(); ctx.arc(XP, YP, RP * .985, Math.PI * .12, Math.PI * .88);
    ctx.strokeStyle = 'rgba(28,14,4,.80)'; ctx.lineWidth = Math.max(.7, RP * .13);
    ctx.stroke();
    /* la croce: le due cuciture maestre */
    ctx.strokeStyle = 'rgba(32,18,8,.92)'; ctx.lineWidth = Math.max(.6, RP * .095);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(XP - RP * .97, YP); ctx.lineTo(XP + RP * .97, YP);
    ctx.moveTo(XP, YP - RP * .97); ctx.lineTo(XP, YP + RP * .97);
    ctx.stroke();
    /* i due archi: piu' sottili, perche' se ne vanno dietro */
    ctx.lineWidth = Math.max(.5, RP * .072);
    ctx.beginPath();
    ctx.ellipse(XP - RP * .66, YP, RP * .44, RP * .965, 0, -Math.PI / 2, Math.PI / 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(XP + RP * .66, YP, RP * .44, RP * .965, 0, Math.PI / 2, -Math.PI / 2);
    ctx.stroke();
    /* il riflesso in alto a sinistra: una virgola, non un punto */
    ctx.beginPath();
    ctx.ellipse(XP - RP * .40, YP - RP * .46, RP * .30, RP * .17, -Math.PI * .22, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,226,186,.42)'; ctx.fill();
    /* il led: si scrive due volte, prima l'alone e poi la lettera piena.
     * Un solo passaggio con l'ombra da un testo sfocato; due danno il
     * nocciolo acceso dentro il bagliore, che e' come si vede un led. */
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.font = '800 ' + (alt * .50).toFixed(1) + 'px -apple-system,BlinkMacSystemFont,Arial,sans-serif';
    ctx.letterSpacing = (alt * .07).toFixed(1) + 'px';
    ctx.shadowColor = 'rgba(96,196,255,.95)'; ctx.shadowBlur = alt * .42;
    ctx.fillStyle = 'rgba(150,215,255,.95)';
    ctx.fillText(marchio || 'VDM', XP + RP * 1.45, -alt * .14);
    ctx.shadowBlur = alt * .18;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(marchio || 'VDM', XP + RP * 1.45, -alt * .14);
    if (alt > 16){
      ctx.font = '700 ' + (alt * .17).toFixed(1) + 'px -apple-system,BlinkMacSystemFont,Arial,sans-serif';
      ctx.letterSpacing = (alt * .055).toFixed(1) + 'px';
      ctx.shadowColor = 'rgba(96,196,255,.85)'; ctx.shadowBlur = alt * .16;
      ctx.fillStyle = 'rgba(214,240,255,.92)';
      ctx.fillText('BASKETBALL COACH', XP + RP * 1.5, alt * .25);
    }
    ctx.shadowBlur = 0;
    ctx.restore();
  }
  ctx.restore();
}

function disegnaCanestro(ctx, c, proietta, raggio, unita, secondi){
  const f = raggio * FIGURA_CANESTRO / (1.8 * unita);          // la scala delle figure, sul piano
  const nx = -c.dy, ny = c.dx;
  const P = function(a, b, z){
    const q = proietta(c.x + (c.dx * a + nx * b) * f * unita, c.y + (c.dy * a + ny * b) * f * unita);
    const m = raggio * q.k * FIGURA_CANESTRO / 1.8;            // pixel per metro in altezza
    return {x: q.sx, y: q.sy - z * m, m: m};
  };
  const linea = function(punti, colore, spessore){
    ctx.strokeStyle = colore; ctx.lineWidth = spessore;
    ctx.beginPath();
    punti.forEach(function(q, i){ if (i) ctx.lineTo(q.x, q.y); else ctx.moveTo(q.x, q.y); });
    ctx.stroke();
  };
  const cerchio = function(r, z, n){
    const punti = [];
    for (let i = 0; i <= n; i++){ const t = i / n * Math.PI * 2; punti.push(P(Math.cos(t) * r, Math.sin(t) * r, z)); }
    return punti;
  };
  const m0 = P(0, 0, 0).m;
  /* il palo resta appena fuori dalla linea di fondo, dentro il pavimento */
  /* 20/12, Vince: «il canestro deve essere piu' profondo il sostegno».
   * Il palo stava un metro dietro il tabellone; su un impianto vero sta a
   * due metri e mezzo dalla faccia del vetro, ed e' per questo che di lato
   * il braccio sembrava un moncone. Alzato anche il braccio obliquo, che
   * parte piu' in basso e arriva piu' lontano. */
  const PALO = Math.max(2.05, (1.575 + 2.45) / f), BRACCIO = 3.3, VETRO = 0.375, FERRO = 3.05, RAGGIO_FERRO = 0.225;
  ctx.save();
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';

  const parti = {
    palo: function(){
      /* l'ombra a terra, la base imbottita e il palo */
      const base = P(PALO, 0, 0);
      ctx.fillStyle = 'rgba(0,0,0,.16)';
      ctx.beginPath(); ctx.ellipse(base.x, base.y, m0 * .7, m0 * .22, 0, 0, Math.PI * 2); ctx.fill();
      linea([P(PALO, 0, 0), P(PALO, 0, .9)], '#1F4E9C', Math.max(3, m0 * .38));
      linea([P(PALO, 0, .9), P(PALO, 0, BRACCIO + .05)], '#3A4150', Math.max(2, m0 * .15));
      linea([P(PALO, 0, BRACCIO), P(VETRO + .08, 0, BRACCIO)], '#3A4150', Math.max(1.6, m0 * .14));
      linea([P(PALO, 0, 2.05), P(VETRO + .10, 0, 2.98)], '#3A4150', Math.max(1.2, m0 * .085));
      /* il secondo tirante, sotto: su un impianto vero sono due */
      linea([P(PALO * .96, 0, 1.55), P(VETRO + .14, 0, 2.90)], '#333A48', Math.max(1, m0 * .062));
      /* 20/12, Vince: «qualche sostegno in piu' sui bordi del tabellone».
       * Su un impianto vero il braccio non regge il vetro in un punto
       * solo: si apre a ventaglio con quattro aste che vanno ai quattro
       * angoli, due in alto e due in basso. Partono tutte dallo stesso
       * nodo, mezzo metro dietro il vetro. */
      const nodo = VETRO + .58, sottile = Math.max(.8, m0 * .036);
      [[-.74, 3.78], [.74, 3.78], [-.74, 3.05], [.74, 3.05]].forEach(function(q){
        linea([P(nodo, 0, 3.32), P(VETRO + .045, q[0], q[1])], 'rgba(52,59,72,.34)', sottile);
      });
      /* la piastra dove le quattro aste si incontrano */
      linea([P(nodo - .06, 0, 3.32), P(nodo + .06, 0, 3.32)], '#464E5E', Math.max(1.6, m0 * .075));
    },
    tabellone: function(){
      const angoli = [P(VETRO, -.9, 2.9), P(VETRO, .9, 2.9), P(VETRO, .9, 3.95), P(VETRO, -.9, 3.95)];
      /* 20/12: il vetro era un velo azzurrino uniforme. Un tabellone vero
       * e' piu' trasparente in alto e piu' denso in basso, dove dietro
       * c'e' il traliccio; e ha la CORNICE, non un filo nero. */
      /* 20/12, Vince: «vedi come lo fanno gli altri, senno' non e'
       * realistico». Guardato il canestro del video HoopArc: il vetro e'
       * quasi invisibile (si vede attraverso), la cornice e' un filo
       * CHIARO e sottile e non una cornice nera spessa, e il riquadro
       * sopra il ferro e' BIANCO, non arancione - l'arancione e' solo del
       * ferro. Tre errori in un colpo, corretti qui. */
      ctx.fillStyle = 'rgba(200,222,243,.14)';
      ctx.beginPath(); angoli.forEach(function(q, i){ if (i) ctx.lineTo(q.x, q.y); else ctx.moveTo(q.x, q.y); }); ctx.closePath(); ctx.fill();
      linea(angoli.concat([angoli[0]]), 'rgba(12,16,22,.45)', Math.max(1.1, m0 * .034));
      linea(angoli.concat([angoli[0]]), 'rgba(242,248,255,.92)', Math.max(1.2, m0 * .030));
      /* il riquadro sopra il ferro: bianco, come nel riferimento */
      linea([P(VETRO, -.295, 2.905), P(VETRO, -.295, 3.355), P(VETRO, .295, 3.355), P(VETRO, .295, 2.905)],
            'rgba(242,248,255,.92)', Math.max(1.1, m0 * .028));
      /* la fascia imbottita sul bordo basso, sotto il ferro */
      linea([P(VETRO, -.9, 2.918), P(VETRO, .9, 2.918)], 'rgba(150,54,36,.70)', Math.max(1, m0 * .026));
      /* 20/12, Vince: «mettici pure l'orologio dei 24 sopra al
       * tabellone». Una scatola scura appoggiata sul bordo alto del
       * vetro, con le due cifre rosse: in campo e' l'oggetto che dice
       * subito che quello e' un canestro da partita e non da cortile. */
      /* 20/12, Vince: «la scatola nera e' attorno ai 24». Era larga 60
       * cm per cifre alte 20: un cartello con dentro due numeretti.
       * Adesso il bordo sta a filo delle cifre. */
      const S24 = [P(VETRO - .02, -.175, 3.985), P(VETRO - .02, .175, 3.985),
                   P(VETRO - .02, .175, 4.21), P(VETRO - .02, -.175, 4.21)];
      ctx.fillStyle = '#0D1017';
      ctx.beginPath(); S24.forEach(function(q, i){ if (i) ctx.lineTo(q.x, q.y); else ctx.moveTo(q.x, q.y); }); ctx.closePath(); ctx.fill();
      linea(S24.concat([S24[0]]), '#2B323E', Math.max(1, m0 * .026));
      const c24 = P(VETRO - .025, 0, 4.0975), alt24 = Math.abs(S24[0].y - S24[3].y);
      const larg24 = Math.abs(S24[1].x - S24[0].x);
      if (alt24 > 4 && larg24 > alt24 * .9){
        ctx.save();
        ctx.fillStyle = '#FF2E1F';
        ctx.font = '700 ' + (alt24 * .88).toFixed(1) + 'px ui-monospace,Menlo,monospace';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.shadowColor = 'rgba(255,46,31,.75)'; ctx.shadowBlur = alt24 * .32;
        ctx.fillText(secondi == null ? '24' : String(secondi), c24.x, c24.y + alt24 * .06);
        ctx.restore();
      }
      /* il riflesso sul vetro */
      /* 20/12: il riflesso era una riga bianca al 70%, una sciabolata sul
       * vetro. Al 26% e piu' sottile sembra luce, non vernice. */
      linea([P(VETRO, -.70, 3.80), P(VETRO, -.40, 3.24)], 'rgba(255,255,255,.26)', Math.max(.9, m0 * .032));
    },
    ferro: function(){
      /* ---- FERRO E RETINA RIFATTI (20/12/2026) ----
       * Vince: «il canestro, la retina». Prima la retina era un giro solo
       * di sedici trattini incrociati fra il ferro e un cerchio piu'
       * stretto: una gonnellina di stecchini grigi. Una retina vera ha
       * le MAGLIE A ROMBI su piu' file, si stringe scendendo e poi si
       * riapre appena in fondo, ed e' bianca.
       * Qui sono quattro anelli a quote decrescenti (1, .80, .66, .62 del
       * ferro) con dodici corde che si incrociano fra un anello e il
       * successivo: le X di ogni fascia formano i rombi. */
      /* la retina del riferimento e' PIU' LUNGA e piu' fitta: sedici
       * corde, cinque file, e scende 55 cm sotto il ferro. */
      const N = 16;
      /* la retina si stringe e si riapre: a 41 cm e' gia' piu' larga di
       * dove si strozza, come una campana e non come un sacchetto */
      const FILE = [[1.00, 0], [.86, .13], [.75, .26], [.70, .40], [.735, .55]];
      const anelli = FILE.map(function(q){
        return cerchio(RAGGIO_FERRO * q[0], FERRO - q[1], N);
      });
      const rete = Math.max(.8, m0 * .017);
      const CORDA = 'rgba(248,250,252,.90)';
      for (let f = 0; f < anelli.length - 1; f++){
        const a = anelli[f], b = anelli[f + 1];
        for (let i = 0; i < N; i++){
          linea([a[i], b[(i + 1) % N]], CORDA, rete);
          linea([a[(i + 1) % N], b[i]], CORDA, rete);
        }
      }
      /* gli anelli orizzontali che chiudono i rombi */
      for (let f = 1; f < anelli.length; f++) linea(anelli[f], CORDA, rete * .85);

      /* IL FERRO: non una linea ma un anello pieno, con il tubo davanti
       * piu' spesso di quello dietro — e' piu' vicino a chi guarda. */
      linea([P(RAGGIO_FERRO, 0, FERRO), P(VETRO, 0, FERRO)], '#B4480C', Math.max(1.6, m0 * .07));
      /* 20/12, Vince: «il ferro leggermente piu' sottile». Da .085 a .066
       * del metro: resta un tubo, ma non ingombra piu' la retina. */
      const sp = Math.max(1.5, m0 * .052);
      linea(cerchio(RAGGIO_FERRO, FERRO - .012, 30), '#8E3608', sp);
      linea(cerchio(RAGGIO_FERRO, FERRO, 30), '#FF6A13', sp * .82);
      /* il filo di luce sul bordo alto del tubo */
      linea(cerchio(RAGGIO_FERRO, FERRO + .009, 30), 'rgba(255,196,140,.75)', sp * .26);
    }
  };
  /* prima quello che sta piu' lontano da chi guarda */
  const vicino = function(a){ return proietta(c.x + c.dx * a * f * unita, c.y + c.dy * a * f * unita).sy; };
  const ordine = [['palo', vicino(PALO)], ['tabellone', vicino(VETRO)], ['ferro', vicino(0)]]
    .sort(function(a, b){ return a[1] - b[1]; });
  /* visto da dietro il canestro, palo e tabellone stanno davanti al gioco:
     diventano trasparenti per non coprirlo */
  const davanti = vicino(PALO) > vicino(0);
  /* IL PALO NON SI DISEGNA QUANDO TAGLIA IL CAMPO (8/12). Guardando da
   * dietro il canestro il palo sta fra chi guarda e il gioco: lo sbiadivo
   * al 28% e restava comunque una sbarra grigia che scendeva dritta per
   * tutto il campo (Vince: «il palo del canestro scende fino in fondo»).
   * Da qui in poi, in quel caso, il palo non si disegna proprio: restano
   * il tabellone e il ferro, che e' quello che serve vedere. */
  ordine.forEach(function(o){
    if (davanti && o[0] === 'palo') return;
    ctx.globalAlpha = davanti && o[0] !== 'ferro' ? .7 : 1;
    parti[o[0]]();
  });
  ctx.restore();
}

/* Il punto piu' alto di quello che sta in piedi sul campo in prospettiva
 * (figure sui bordi, canestri): quanto posto lasciare sopra, nell'editor e
 * nel video. Coordinate rispetto al centro del campo, in pixel. */
function cimaInVista(w, h, gradi, giro, vb, sport){
  const scala = Math.min(w / vb.width, h / vb.height);
  const ox = (w - vb.width * scala) / 2, oy = (h - vb.height * scala) / 2;
  const R = sport.CAMPO.raggioGiocatore, basket = sport.NOTAZIONE === 'basket';
  const alta = R * scala * (basket ? FIGURA * 1.1 : 1.75 + 1);   // la figura piu' alta
  let cima = Infinity;
  angoliInVista(w, h, gradi, giro).angoli.forEach(function(p){ cima = Math.min(cima, p.y - alta * p.s); });
  if (basket && sport.canestri3D){
    const U = sport.UNITA_PER_METRO, f = R * FIGURA_CANESTRO / (1.8 * U);
    /* 20/12: questo conto diceva quanto posto lasciare sopra al campo e
     * NON e' stato aggiornato insieme al canestro: usava ancora il palo a
     * un metro e il tabellone alto 3,95. Con l'orologio dei 24 in cima
     * (4,26 m) e il palo a due metri e mezzo, il numero finiva tagliato
     * fuori dall'inquadratura. */
    const palo = Math.max(2.05, (1.575 + 2.45) / f);
    sport.canestri3D().forEach(function(c){
      const nx = -c.dy, ny = c.dx;
      [[.375, -.9, 4.30], [.375, .9, 4.30], [palo, 0, 3.35]].forEach(function(q){
        const x = c.x + (c.dx * q[0] + nx * q[1]) * f * U, y = c.y + (c.dy * q[0] + ny * q[1]) * f * U;
        const p = proiettaPiano(ox + (x - vb.x) * scala - w / 2, oy + (y - vb.y) * scala - h / 2, w, gradi, giro);
        cima = Math.min(cima, p.y - q[2] * R * scala * p.s * FIGURA_CANESTRO / 1.8);
      });
    });
  }
  return cima;
}

let voloPalla = null;   /* 0..1 mentre la palla vola, null quando e' ferma */
/* ---- COME VOLA LA PALLA (20/12/2026) ----
 * Vince: «se il passaggio e' un lob perche' passa sopra il difensore», «o se
 * e' diretto», «oppure schiacciato a terra». Prima la parabola era UNA SOLA
 * per tutti i passaggi: saliva sempre del 40% dell'altezza della figura,
 * che non e' ne' un lob ne' un passaggio teso.
 * Il tipo non si chiede al coach: si legge dal campo, come lo leggerebbe lui.
 *   lob    = c'e' un difensore IN MEZZO alla linea del passaggio
 *   terra  = c'e' un difensore di fianco alla linea (si passa sotto le mani)
 *   teso   = strada libera
 * Chi disegna il fotogramma lo calcola e lo scrive qui. */
let tipoVolo = 'teso';

/* ---- LA GENTE IN TRIBUNA (20/12/2026) ----
 * Vince: «gente in tribuna sotto al canestro». Gli spalti sono lo sfondo
 * CSS della cornice: quattro file di seggiolini vuoti, che da lontano
 * facevano un disegno a righe. Un palazzetto senza nessuno seduto si vede
 * subito, e nei filmati di riferimento la gente c'e'.
 * Le persone si disegnano QUI, sulla tela, perche' il CSS sa fare righe
 * ma non teste. Le quattro file stanno dove stanno i seggiolini: le
 * percentuali sono le stesse del gradiente in cima al file
 *   9.6% / 11.9% / 14.5% / 17.4% di altezza, spesse 2.1 / 2.4 / 2.7 / 3.1
 * e ogni fila e' PIU' GRANDE di quella sopra, perche' e' piu' vicina.
 * Nessun caso: la stessa scena fa sempre lo stesso pubblico (il seme e'
 * la posizione), se no a ogni fotogramma la gente cambierebbe posto. */
/* ---- LA TRIBUNA ATTACCATA AL CAMPO (20/12/2026) ----
 * Vince: «e le tribune ruotano», «fai spettatori di fianco al campo e
 * sono un blocco unico con il campo».
 * Fino a ieri la tribuna era lo sfondo CSS della cornice: ferma. Girando
 * il campo, il palazzetto restava dov'era e si finiva a bordo campo col
 * vuoto di fianco. Adesso la tribuna e' fatta QUI, con la stessa
 * proiezione del campo e dei cartelloni: e' un pezzo del campo, quindi
 * gira con lui, e c'e' su tutti e quattro i lati.
 * Le file: la prima comincia subito dietro i cartelloni, ognuna arretra
 * di 85 cm e sale di 42 - come una gradinata vera.
 * La gente: una ogni 95 cm, sempre la stessa (il seme e' fila + posto),
 * se no a ogni fotogramma il pubblico cambierebbe faccia. */
const TRIB = {FILE: 9, CON_GENTE: 7, DIETRO: 1.1, PASSO: .85, SALE: .42, POSTO: .95};

/* ---- DOVE LA TRIBUNA CONTINUA (20/12/2026) ----
   Vince: «lascia angoli aperti», «mentre verso meta' campo la tribuna
   continua». Sono due cose diverse, e si distinguono da sole senza
   decidere niente a mano: un capo che finisce CONTRO un altro lato e'
   un angolo del palazzetto, e li' si lascia aperto; un capo che finisce
   nel vuoto - come quello di meta' campo, dove il campo e' solo tagliato
   e la sala va avanti - si prolunga fuori dall'inquadratura.
   Ritorna di quanto allungare i due capi, in unita' di campo. */
function capiLiberi(t, tutti, unita){
  const OLTRE = 16, VICINO = 7;            // metri: quanto si prolunga, e quando un capo tocca un altro lato
  const r = [0, 0];
  if (!tutti || tutti.length < 2) return r;
  [-1, 1].forEach(function(verso, i){
    const ex = t.x + t.dx * t.lung * verso, ey = t.y + t.dy * t.lung * verso;
    let tocca = false;
    tutti.forEach(function(c){
      if (c === t || tocca) return;
      /* distanza del capo dal segmento dell'altro cartellone */
      const ax = c.x - c.dx * c.lung, ay = c.y - c.dy * c.lung;
      const bx = c.x + c.dx * c.lung, by = c.y + c.dy * c.lung;
      const vx = bx - ax, vy = by - ay, L2 = vx * vx + vy * vy || 1;
      let u = ((ex - ax) * vx + (ey - ay) * vy) / L2;
      u = Math.max(0, Math.min(1, u));
      const d = Math.hypot(ex - (ax + vx * u), ey - (ay + vy * u));
      if (d < VICINO * unita) tocca = true;
    });
    if (!tocca) r[i] = OLTRE * unita;
  });
  return r;
}

function disegnaTribuna(ctx, t, proietta, raggio, unita, fuori, centro, tutti){
  const f = raggio * FIGURA_CANESTRO / (1.8 * unita);
  const M1 = 1 / f;                      /* un metro, in passi di figura */
  /* DA CHE PARTE E' FUORI. La normale di un lato punta a caso a destra o
     a sinistra: presa come viene, su un lato la gradinata cresceva SOPRA
     il parquet e copriva il campo. Si guarda il centro: il verso buono e'
     quello che se ne allontana. */
  let nx = -t.dy, ny = t.dx;
  if (centro){
    const d0 = Math.hypot(t.x - centro[0], t.y - centro[1]);
    const d1 = Math.hypot(t.x + nx * 10 - centro[0], t.y + ny * 10 - centro[1]);
    if (d1 < d0){ nx = -nx; ny = -ny; }
  }
  const P = function(a, b, z){
    const q = proietta(t.x + (t.dx * a + nx * b) * f * unita,
                       t.y + (t.dy * a + ny * b) * f * unita);
    const m = raggio * q.k * FIGURA_CANESTRO / 1.8;
    return {x: q.sx, y: q.sy - z * m, m: m};
  };
  /* ANGOLI APERTI (Vince, 20/12, dopo averli visti chiusi): ogni
     gradinata finisce dove finisce il suo cartellone. Allungandole fino
     all'angolo della sala si chiudevano, ma si sovrapponevano li' dentro
     e la sala si chiudeva addosso al campo: lui li vuole aperti. */
  const capi = capiLiberi(t, tutti, unita);
  const L = (t.lung || 20) / (unita * f);
  const L0 = L + capi[0] / (unita * f), L1 = L + capi[1] / (unita * f);
  const b0 = TRIB.DIETRO * M1;      /* appena dietro i cartelloni */
  /* ATTENZIONE ALLE DUE UNITA' (20/12/2026): in orizzontale si contano
     PASSI di figura, e un metro vale M1; in verticale la z di P() e' gia'
     in metri. Moltiplicando anche le altezze per M1 veniva tutto schiacciato
     a meta': gradini da 21 cm e gente alta sessanta centimetri, piastrelle
     coricate sui gradini. */
  const PASSO = TRIB.PASSO * M1, SALE = TRIB.SALE, POSTO = TRIB.POSTO * M1;
  const PELLI = [[.74,.58,.44], [.52,.38,.27], [.86,.70,.56], [.38,.26,.18], [.66,.49,.36]];
  const PANNI = [[.20,.24,.34], [.32,.20,.22], [.18,.30,.32], [.38,.34,.24],
                 [.24,.20,.28], [.16,.22,.24], [.42,.40,.38], [.28,.32,.40]];
  const tinta = function(c, k){
    return 'rgb(' + Math.round(Math.min(255, c[0] * 255 * k)) + ','
                  + Math.round(Math.min(255, c[1] * 255 * k)) + ','
                  + Math.round(Math.min(255, c[2] * 255 * k)) + ')';
  };
  /* ---- LA GRADINATA, NEL DETTAGLIO (20/12/2026) ----
     Vince: «fai piu' dettagli della tribuna», «le persone ecc..».
     Prima erano due poligoni a fila e una sagoma a testa: da vicino si
     vedeva che era una decalcomania. Adesso ogni fila ha i SEGGIOLINI
     uno per uno (seduta e schienale, due colori a settori come in un
     palazzetto vero), le SCALE di accesso ogni dodici posti col loro
     corrimano, e davanti alla prima fila il PARAPETTO.
     Le persone: una su sette e' in piedi, le altre sedute; chi e' in
     piedi ha le braccia, e i capelli non sono piu' tutti la stessa
     calotta. Si disegna dal basso in alto, cosi' la fila davanti copre
     i piedi di quella dietro, come guardandola davvero. */
  const SEDILI = [[.13,.26,.52], [.16,.31,.60], [.72,.34,.12], [.80,.40,.16]];
  const CAPELLI = [[.10,.08,.09], [.28,.17,.08], [.52,.38,.18], [.16,.13,.12], [.40,.40,.42]];
  /* DALL'ULTIMA FILA ALLA PRIMA (20/12/2026). Andando dal basso in alto,
     il gradino della fila dietro veniva disegnato DOPO la gente della
     fila davanti e gliela cancellava: restavano quattro teste in tutto.
     Chi e' piu' in alto e' piu' lontano, quindi va giu' per primo. */
  for (let i = TRIB.FILE - 1; i >= 0; i--){
    const b = b0 + i * PASSO, bq = b + PASSO, z = i * SALE, zq = z + SALE;
    /* l'alzata (il muretto verticale) e la pedana */
    const A1 = P(-L0, b, z), B1 = P(L1, b, z), C1 = P(L1, b, zq), D1 = P(-L0, b, zq);
    if (!(Math.abs(B1.x - A1.x) + Math.abs(B1.y - A1.y) > 6)) continue;
    ctx.beginPath();
    ctx.moveTo(A1.x, A1.y); ctx.lineTo(B1.x, B1.y); ctx.lineTo(C1.x, C1.y); ctx.lineTo(D1.x, D1.y);
    ctx.closePath();
    ctx.fillStyle = 'rgb(' + Math.round(24 + i * 2) + ',' + Math.round(27 + i * 2) + ',' + Math.round(37 + i * 2) + ')';
    ctx.fill();
    const A2 = P(-L0, b, zq), B2 = P(L1, b, zq), C2 = P(L1, bq, zq), D2 = P(-L0, bq, zq);
    ctx.beginPath();
    ctx.moveTo(A2.x, A2.y); ctx.lineTo(B2.x, B2.y); ctx.lineTo(C2.x, C2.y); ctx.lineTo(D2.x, D2.y);
    ctx.closePath();
    ctx.fillStyle = 'rgb(' + Math.round(17 + i * 2) + ',' + Math.round(20 + i * 2) + ',' + Math.round(29 + i * 2) + ')';
    ctx.fill();
    /* il filo di luce sullo spigolo del gradino: senza, le file si
       impastano in una macchia sola */
    ctx.beginPath(); ctx.moveTo(A2.x, A2.y); ctx.lineTo(B2.x, B2.y);
    ctx.strokeStyle = 'rgba(150,164,196,.22)';
    ctx.lineWidth = Math.max(.5, Math.hypot(B2.x - A2.x, B2.y - A2.y) * .0012);
    ctx.stroke();

    const quanti = Math.max(1, Math.floor((L0 + L1) / POSTO));
    const bs = bq - PASSO * .34;             /* dove sta il sedile sul gradino */

    /* ---- IL RIFERIMENTO DEL GRADINO ----
       Seggiolini e persone non si disegnano dritti sullo schermo: su un
       lato visto di taglio uscivano parallelogrammi storti, larghi il
       doppio. Si prendono i due versi veri del posto - X lungo la fila,
       Y verso l'alto - e si disegna dentro quelli. */
    const rif = function(a){
      const o = P(a, bs, zq);
      const dx1 = P(a + POSTO * .5, bs, zq), dx0 = P(a - POSTO * .5, bs, zq);
      const su = P(a, bs, zq + 1);          /* un metro in su */
      let lx = dx1.x - dx0.x, ly = dx1.y - dx0.y;
      const ll = Math.hypot(lx, ly) || 1; lx /= ll; ly /= ll;
      let ux = su.x - o.x, uy = su.y - o.y;
      const uu = Math.hypot(ux, uy) || 1;                /* un metro, in punti */
      ux /= uu; uy /= uu;
      return {o: o, lx: lx, ly: ly, ux: ux, uy: uy, posto: ll, metro: uu};
    };

    /* ---- I SEGGIOLINI ---- */
    for (let j = 0; j <= quanti; j++){
      if (j % 12 === 5 || j % 12 === 6) continue;        /* qui passa la scala */
      const r = rif(-L0 + j * POSTO);
      if (r.metro < 2.2) continue;
      const col = SEDILI[(Math.floor(j / 9) + i) % SEDILI.length];
      const W = r.posto * .86, Hs = r.metro * .46;
      ctx.save();
      ctx.transform(r.lx, r.ly, r.ux, r.uy, r.o.x, r.o.y);
      ctx.fillStyle = tinta(col, .46 + i * .022);
      ctx.beginPath();
      ctx.moveTo(-W * .5, 0); ctx.lineTo(W * .5, 0);
      ctx.lineTo(W * .44, Hs); ctx.lineTo(-W * .44, Hs);
      ctx.closePath(); ctx.fill();
      ctx.restore();
    }
    /* ---- LA SCALA e il suo corrimano ---- */
    for (let j = 5; j <= quanti; j += 12){
      const a0 = -L0 + (j - .5) * POSTO, a1 = -L0 + (j + 1.5) * POSTO;
      const s0 = P(a0, b, zq), s1 = P(a1, b, zq), s2 = P(a1, bq, zq), s3 = P(a0, bq, zq);
      ctx.beginPath();
      ctx.moveTo(s0.x, s0.y); ctx.lineTo(s1.x, s1.y); ctx.lineTo(s2.x, s2.y); ctx.lineTo(s3.x, s3.y);
      ctx.closePath();
      ctx.fillStyle = 'rgba(96,104,124,.26)'; ctx.fill();
      const c0 = P(a0, bq, zq), c1 = P(a0, bq, zq + .95);
      if (Math.hypot(c1.x - c0.x, c1.y - c0.y) > 2){
        ctx.beginPath(); ctx.moveTo(c0.x, c0.y); ctx.lineTo(c1.x, c1.y);
        ctx.strokeStyle = 'rgba(176,186,210,.38)';
        ctx.lineWidth = Math.max(.6, Math.hypot(c1.x - c0.x, c1.y - c0.y) * .07);
        ctx.stroke();
      }
    }
    if (i >= TRIB.CON_GENTE) continue;

    /* ---- LA GENTE ---- */
    for (let j = 0; j <= quanti; j++){
      const sm = (j * 73 + i * 311) % 1009;
      if (sm % 9 === 0) continue;                        /* un posto vuoto */
      if (j % 12 === 5 || j % 12 === 6) continue;        /* la scala resta libera */
      const r = rif(-L0 + j * POSTO + ((sm % 7) - 3) * POSTO * .05);
      if (r.metro < 2.6) continue;
      const inPiedi = (sm % 7 === 3);
      /* ---- UNA PERSONA STA DRITTA (20/12/2026) ----
         Messa dentro il riferimento del gradino, che e' inclinato e non
         ortogonale, la testa diventava un fuso e il corpo un fuso piu'
         lungo. Ma una persona e' verticale nel MONDO, e la z sposta solo
         in su: quindi sullo schermo e' dritta. Dal gradino si prende
         solo la LARGHEZZA del posto, che va di sghembo: quella che si
         vede e' la sua parte orizzontale. */
      const H = r.metro * ((inPiedi ? 1.74 : 1.18) + (sm % 5) * .03);
      /* la larghezza: il posto visto di scorcio si schiaccia, e a prenderlo
         com'e' venivano birilli. In tribuna le spalle si sovrappongono:
         sotto una certa misura si tiene la proporzione con l'altezza. */
      const W = Math.max(r.posto * Math.abs(r.lx) * (inPiedi ? .78 : .96),
                         H * (inPiedi ? .30 : .40), 1.6);
      const pelle = PELLI[sm % PELLI.length], panno = PANNI[(sm * 3) % PANNI.length];
      const luce = .80 + (sm % 9) * .022;
      const rT = Math.max(1.0, H * (inPiedi ? .082 : .100));
      const x0 = r.o.x, y0 = r.o.y;                     /* dove appoggia */
      const yT = y0 - H;                                /* la cima della testa */
      /* le braccia, a chi sta in piedi */
      if (inPiedi && H > 9){
        const su = (sm % 3 === 0);                      /* qualcuno applaude */
        ctx.strokeStyle = tinta(panno, luce * .86);
        ctx.lineWidth = Math.max(.7, W * .20);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x0 - W * .40, y0 - H * .72); ctx.lineTo(x0 - W * (su ? .30 : .54), y0 - H * (su ? 1.02 : .34));
        ctx.moveTo(x0 + W * .40, y0 - H * .72); ctx.lineTo(x0 + W * (su ? .30 : .54), y0 - H * (su ? 1.02 : .34));
        ctx.stroke();
        ctx.lineCap = 'butt';
      }
      /* il busto, col fianco in ombra: cosi' non e' un ritaglio di carta */
      const gB = ctx.createLinearGradient(x0 - W * .5, 0, x0 + W * .5, 0);
      gB.addColorStop(0, tinta(panno, luce * 1.16));
      gB.addColorStop(.46, tinta(panno, luce));
      gB.addColorStop(1, tinta(panno, luce * .62));
      ctx.fillStyle = gB;
      /* spalle, non una punta: il busto sale dritto, le spalle si
         arrotondano e il collo esce in mezzo */
      const ys = y0 - H * .70;                          /* la linea delle spalle */
      ctx.beginPath();
      ctx.moveTo(x0 - W * .50, y0);
      ctx.lineTo(x0 - W * .44, ys + H * .06);
      ctx.quadraticCurveTo(x0 - W * .42, ys - H * .02, x0 - W * .17, ys - H * .05);
      ctx.lineTo(x0 + W * .17, ys - H * .05);
      ctx.quadraticCurveTo(x0 + W * .42, ys - H * .02, x0 + W * .44, ys + H * .06);
      ctx.lineTo(x0 + W * .50, y0);
      ctx.closePath(); ctx.fill();
      /* il collo */
      ctx.fillStyle = tinta(pelle, luce * .70);
      ctx.fillRect(x0 - rT * .36, yT + rT * 1.5, rT * .72, H * .09);
      /* la testa: tonda davvero, la luce da sopra-sinistra */
      const gT = ctx.createRadialGradient(x0 - rT * .34, yT + rT * .66, rT * .10,
                                          x0, yT + rT, rT * 1.06);
      gT.addColorStop(0, tinta(pelle, luce * 1.22));
      gT.addColorStop(.58, tinta(pelle, luce * .96));
      gT.addColorStop(1, tinta(pelle, luce * .58));
      ctx.fillStyle = gT;
      ctx.beginPath(); ctx.arc(x0, yT + rT, rT, 0, Math.PI * 2); ctx.fill();
      /* i capelli: lunghi, corti, o niente */
      const cp = sm % 11;
      if (cp !== 4){
        const cc = CAPELLI[sm % CAPELLI.length];
        const gC = ctx.createLinearGradient(x0 - rT, yT, x0 + rT, yT + rT * 1.4);
        gC.addColorStop(0, tinta(cc, luce * .92));
        gC.addColorStop(1, tinta(cc, luce * .52));
        ctx.fillStyle = gC;
        /* 20/12, Vince: «sono tt arabi...in tribuna?». I capelli lunghi
           scendevano ai lati del viso con un rettangolo: incorniciati
           cosi', da lontano, sembravano tutti col velo. Adesso stanno
           solo SOPRA, come una capigliatura vista da davanti: chi li ha
           lunghi ha la calotta un po' piu' alta e piena, e basta. */
        /* e nemmeno un copricapo. Il guaio non era quanto scendessero,
           era che l'attaccatura veniva DRITTA: una riga netta in mezzo
           alla faccia e' il bordo di un turbante, e alzandola diventa un
           cerchietto. Una vera attaccatura scende alle tempie e risale
           sulla fronte: arco sopra, e il ritorno inarcato in su. */
        const cy = yT + rT, ang = (cp < 4) ? 1.10 : 1.16;
        const rC = rT * (cp < 4 ? 1.03 : .99);
        const ex = Math.cos(Math.PI * ang) * rC, ey = Math.sin(Math.PI * ang) * rC;
        ctx.beginPath();
        ctx.arc(x0, cy, rC, Math.PI * ang, Math.PI * (2 - ang));
        ctx.quadraticCurveTo(x0, cy + ey - rT * (cp < 4 ? .46 : .54), x0 + ex, cy + ey);
        ctx.closePath();
        ctx.fill();
      }
    }
  }
  /* ---- IL PARAPETTO davanti alla prima fila ---- */
  const pA = P(-L0, b0, 0), pB = P(L1, b0, 0),
        pC = P(L1, b0, 1.05), pD = P(-L0, b0, 1.05);
  if (Math.abs(pB.x - pA.x) + Math.abs(pB.y - pA.y) > 6){
    ctx.beginPath();
    ctx.moveTo(pA.x, pA.y); ctx.lineTo(pB.x, pB.y); ctx.lineTo(pC.x, pC.y); ctx.lineTo(pD.x, pD.y);
    ctx.closePath();
    ctx.fillStyle = 'rgba(16,19,27,.92)'; ctx.fill();
    ctx.beginPath(); ctx.moveTo(pD.x, pD.y); ctx.lineTo(pC.x, pC.y);
    ctx.strokeStyle = 'rgba(168,180,206,.45)';
    ctx.lineWidth = Math.max(.7, Math.hypot(pC.x - pD.x, pC.y - pD.y) * .0022);
    ctx.stroke();
  }
}

/* il pavimento del palazzetto: una fascia unica dal bordo del campo fino
   sotto la gradinata. Vince: «sotto deve esserci continuita' del
   pavimento» - prima il campo finiva e cominciava il buio, come se
   stesse per aria. */
function disegnaPavimento(ctx, t, proietta, raggio, unita, fuori, centro, tutti){
  const f = raggio * FIGURA_CANESTRO / (1.8 * unita);
  const M1 = 1 / f;
  let nx = -t.dy, ny = t.dx;
  if (centro){
    const d0 = Math.hypot(t.x - centro[0], t.y - centro[1]);
    const d1 = Math.hypot(t.x + nx * 10 - centro[0], t.y + ny * 10 - centro[1]);
    if (d1 < d0){ nx = -nx; ny = -ny; }
  }
  const P = function(a, b){
    const q = proietta(t.x + (t.dx * a + nx * b) * f * unita,
                       t.y + (t.dy * a + ny * b) * f * unita);
    return {x: q.sx, y: q.sy};
  };
  const capiP = capiLiberi(t, tutti, unita);
  const L = ((t.lung || 20) / (unita * f)) * 1.04;
  const L0 = L + capiP[0] / (unita * f), L1 = L + capiP[1] / (unita * f);
  const fine = TRIB.DIETRO * M1;
  /* 20/12, Vince: «e' come se avessi appoggiato il pavimento delle
     tribune sul parquet», «il blu». Il pavimento partiva dalla LINEA del
     campo, cioe' 3,6 m piu' dentro dei cartelloni, e finiva sopra la
     pedana blu su cui il parquet appoggia: la pedana restava a vista
     solo sui lati scoperti, come un tappeto buttato li'. Adesso comincia
     da dietro i cartelloni e la pedana si vede tutta intorno. */
  const A = P(-L0, -.2 * M1), B = P(L1, -.2 * M1), C = P(L1, fine), D = P(-L0, fine);
  ctx.beginPath();
  ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.lineTo(C.x, C.y); ctx.lineTo(D.x, D.y);
  ctx.closePath();
  /* ---- IL PAVIMENTO FUORI (20/12/2026) ----
     Vince: «c'e' un pavimento del cazzo». Era una distesa marrone-oliva
     chiara che prendeva mezzo fotogramma e tirava l'occhio fuori dal
     campo. Nei palazzetti dei video di riferimento fuori dal parquet c'e'
     il buio: il pubblico e' illuminato, il pavimento no. Quindi grigio
     bluastro quasi nero, appena piu' chiaro vicino ai cartelloni. */
  const g = ctx.createLinearGradient(A.x, A.y, D.x, D.y);
  g.addColorStop(0, '#11161F'); g.addColorStop(1, '#080B11');
  ctx.fillStyle = g; ctx.fill();
}

function disegnaPubblico(ctx, L, A){
  /* base = dove la fila appoggia, alta = quanto e' alta una persona */
  const FILE = [{base: .1170, alta: .0235, passo: .0128, buio: .62},
                {base: .1430, alta: .0270, passo: .0146, buio: .72},
                {base: .1720, alta: .0310, passo: .0167, buio: .84},
                {base: .2050, alta: .0355, passo: .0191, buio: 1.00}];
  /* i colori della gente: niente tinte accese, in tribuna e' in penombra */
  const PELLI = [[.74,.58,.44], [.52,.38,.27], [.86,.70,.56], [.38,.26,.18], [.66,.49,.36]];
  const PANNI = [[.22,.26,.36], [.34,.22,.24], [.20,.32,.34], [.40,.36,.26],
                 [.26,.22,.30], [.18,.24,.26], [.44,.42,.40], [.30,.34,.42]];
  const tinta = function(c, k){
    return 'rgb(' + Math.round(c[0] * 255 * k) + ',' + Math.round(c[1] * 255 * k) + ','
                  + Math.round(c[2] * 255 * k) + ')';
  };
  ctx.save();
  FILE.forEach(function(f, fi){
    const yBase = A * f.base, h = A * f.alta, passo = L * f.passo;
    const quanti = Math.ceil(L / passo) + 1;
    for (let i = 0; i < quanti; i++){
      /* il seme: fila e posto. Stessa scena, stesso pubblico. */
      const sm = (i * 73 + fi * 131) % 1009;
      if (sm % 11 === 0) continue;                  /* qualche posto vuoto */
      const x = (i + .5) * passo + ((sm % 7) - 3) * passo * .045;
      const su = ((sm % 5) - 2) * h * .06;          /* chi e' piu' alto seduto */
      const rT = h * .30;                           /* la testa */
      const pelle = PELLI[sm % PELLI.length], panno = PANNI[(sm * 3) % PANNI.length];
      const buio = f.buio * (.86 + (sm % 9) * .018);
      /* le spalle: una campana larga quanto il posto, che esce dal seggiolino */
      ctx.fillStyle = tinta(panno, buio);
      ctx.beginPath();
      ctx.moveTo(x - passo * .40, yBase + su);
      ctx.quadraticCurveTo(x - passo * .36, yBase + su - h * .60, x, yBase + su - h * .62);
      ctx.quadraticCurveTo(x + passo * .36, yBase + su - h * .60, x + passo * .40, yBase + su);
      ctx.closePath(); ctx.fill();
      /* la testa */
      ctx.fillStyle = tinta(pelle, buio * .92);
      ctx.beginPath();
      ctx.arc(x, yBase + su - h * .70, rT, 0, Math.PI * 2);
      ctx.fill();
      /* i capelli: una calotta scura sopra, che toglie l'aria di palline */
      ctx.fillStyle = 'rgba(14,12,16,' + (.42 * buio).toFixed(2) + ')';
      ctx.beginPath();
      ctx.arc(x, yBase + su - h * .74, rT * .97, Math.PI * 1.06, Math.PI * 1.94);
      ctx.fill();
    }
  });
  /* il velo del buio: la gente lontana non deve staccarsi come un adesivo */
  const velo = ctx.createLinearGradient(0, A * .09, 0, A * .215);
  velo.addColorStop(0, 'rgba(8,10,16,.52)');
  velo.addColorStop(1, 'rgba(8,10,16,.16)');
  ctx.fillStyle = velo;
  ctx.fillRect(0, A * .09, L, A * .126);
  ctx.restore();
}

function disegnaInPiedi(ctx, pedine, proietta, gradi, colore, stile){
  const omini = !!(stile && stile.omini);
  const giroVista = (stile && stile.giroVista || 0) * Math.PI / 180;
  const inclinazione = Math.sin(gradi * Math.PI / 180);
  /* ---- IL PALAZZETTO ATTACCATO AL CAMPO (20/12/2026) ----
     Vince: «cosi' sembra una quinta dietro ed e' fissa». Era vero: la
     tribuna stava nello sfondo CSS della finestra e il campo le girava
     davanti. Adesso pavimento e gradinate si disegnano qui, con la
     stessa proiezione del campo, sugli stessi lati dei cartelloni:
     girano col campo perche' SONO il campo. Vanno giu' per prime, che
     sono lo sfondo di tutto il resto. */
  if (omini && gradi > 8 && (stile.cartelloni || []).length){
    const rg = stile.raggio || 2.25, un = stile.unita || 3.75;
    const FUORI_CART = 3.6;
    /* il centro del campo: la media dei cartelloni, che gli stanno attorno */
    let cx = 0, cy = 0;
    stile.cartelloni.forEach(function(c){ cx += c.x; cy += c.y; });
    const centro = [cx / stile.cartelloni.length, cy / stile.cartelloni.length];
    /* ---- IL LATO SOTTO LA TELECAMERA (20/12/2026) ----
       La telecamera guarda da sopra la tribuna piu' vicina: quella, in
       un palazzetto, non si vede - si e' seduti dentro. Disegnandola,
       la sua prima fila veniva alta mezzo schermo e le teste finivano
       in mezzo al campo, davanti ai giocatori. Quindi: il lato con la
       proiezione piu' in basso prende solo il pavimento. */
    /* ---- QUALE TRIBUNA NON SI DISEGNA (20/12/2026) ----
       Quella che sta FRA la telecamera e il campo, se no copre il gioco.
       Il primo conto prendeva «la piu' in basso» e basta: girando la
       vista i due laterali vengono quasi pari, e ne spariva uno a caso
       (Vince: «le tribune da un lato sono saltate»). Adesso si salta
       solo chi sta davvero davanti al campo, cioe' ben piu' in basso del
       centro; i laterali, che stanno all'altezza del centro, restano. */
    let giu = null, sgiu = -Infinity;
    const syCentro = centro ? proietta(centro[0], centro[1]).sy : 0;
    const soglia = (ctx.canvas ? ctx.canvas.height : 720) * .07;
    stile.cartelloni.forEach(function(c){
      const q = proietta(c.x, c.y);
      if (q.sy > sgiu && q.sy > syCentro + soglia){ sgiu = q.sy; giu = c; }
    });
    stile.cartelloni.forEach(function(c){
      disegnaPavimento(ctx, c, proietta, rg, un, FUORI_CART, centro, stile.cartelloni);
    });
    /* dalla piu' lontana alla piu' vicina: negli angoli si sovrappongono,
       e chi e' davanti deve coprire chi sta dietro, non il contrario */
    stile.cartelloni.slice().sort(function(a, b){
      return proietta(a.x, a.y).sy - proietta(b.x, b.y).sy;
    }).forEach(function(c){
      if (c === giu) return;
      disegnaTribuna(ctx, c, proietta, rg, un, FUORI_CART, centro, stile.cartelloni);
    });
  }
  const canestri = (omini && stile.canestri || []).map(function(c){
    return Object.assign({lato: 'canestro'}, c, proietta(c.x, c.y));
  }).concat((omini && stile.cartelloni || []).map(function(c){
    return Object.assign({lato: 'cartellone'}, c, proietta(c.x, c.y));
  }));
  const lista = pedine.map(function(p){ return Object.assign({}, p, proietta(p.x, p.y)); })
    .concat(canestri)
    .sort(function(a, b){ return a.sy - b.sy; });
  /* ---- LA PALLA CHE RESTAVA IN ARIA (9/12/2026) ----
   * Vince, guardando il filmato: «c'e' il problema della palla che resta in
   * aria». La palla e' un elemento suo, con una sua casella sul campo, e qui
   * si disegnava sempre a mezza altezza di figura: ferma accanto a una
   * giocatrice sembrava appesa di fianco a lei, senza nessuna mano.
   * Adesso: se sta a portata di braccio di qualcuna, la palla libera non si
   * disegna e quella la tiene in mano (il disegno in mano lo fa omino()).
   * Se invece sta volando - in mezzo a un passaggio, lontano da tutte -
   * resta per aria, che li' ci deve stare davvero. */
  /* 9/12: chi palleggia senza camminare non ha la fase del passo (~-1) e
     restava con la palla ferma in mano. Qui l'onda arriva dall'orologio
     della scena: due rimbalzi al secondo, come un palleggio vero. */
  const tempoScena = (stile && stile.tempo) || 0;
  if (omini && tempoScena > 0){
    lista.forEach(function(p){
      if (p.lato === 'palla' || p.lato === 'canestro' || p.lato === 'cartellone') return;
      const testo = String(p.posa || '');
      if (testo.indexOf('palleggio') < 0) return;
      const pezzi = testo.split('^'), g = pezzi[0].split('~');
      if (+g[1] >= 0) return;
      g[1] = String(Math.round(tempoScena * PASSI_BRACCIA * 2) % PASSI_BRACCIA);
      pezzi[0] = g.join('~');
      p.posa = pezzi.join('^');
    });
  }
  if (omini){
    const pal = lista.find(function(p){ return p.lato === 'palla'; });
    if (pal){
      let chi = null, vicino = Infinity;
      lista.forEach(function(p){
        if (p.lato === 'palla' || p.lato === 'canestro' || p.lato === 'cartellone') return;
        const d = Math.hypot(p.x - pal.x, p.y - pal.y);
        if (d < vicino){ vicino = d; chi = p; }
      });
      /* 9/12: misurato sul «# drag» - in tutte e cinque le fasi la palla
         sta a 0,72 m dalla giocatrice che ce l'ha. Il primo tentativo
         (1,8 volte il raggio, cioe' 0,65 m) la mancava per sette
         centimetri. Adesso il conto si fa in metri: fino a 1,2 m e'
         in mano, piu' in la' sta volando. */
      /* 9/12, terza volta: finche' non vola, la palla NON esiste da sola.
         Niente soglia in metri: in uno schema la palla ce l'ha sempre
         qualcuno, quindi va in mano alla piu' vicina e basta. Solo mentre
         vola - fra le due mani di un passaggio - sta per aria da sola, e
         li' fa la parabola. */
      const unMetro = (stile && stile.unita) || 3.75;
      const limite = unMetro * 1.2;
      if (chi && vicino <= limite){
        pal.inMano = true; chi.conPalla = true;
        /* ---- CHI PALLEGGIA FA RIMBALZARE LA PALLA (20/12/2026) ----
         * Vince: «la palla…», «come palleggia». La mano faceva il gesto del
         * palleggio ma la palla le restava INCOLLATA dentro: un palleggio
         * senza rimbalzo, cioe' una palla portata a spasso.
         * Adesso, se chi la tiene sta palleggiando, la palla esce dalla
         * mano e si disegna da sola: scende fino al parquet e risale fino
         * alla mano, due volte per giro di passo, in sincrono con l'onda
         * che gia' muove il braccio. */
        const testoCh = String(chi.posa || '');
        if (testoCh.indexOf('palleggio') >= 0){
          const fase = +testoCh.split('^')[0].split('~')[1];
          if (fase >= 0){
            pal.inMano = false;
            chi.pallaFuori = true;     /* se no la figura ne disegna una seconda in mano */
            /* 0 = in mano, 1 = per terra; due rimbalzi per giro di passo */
            pal.rimbalzo = Math.abs(Math.sin(fase * Math.PI / (PASSI_BRACCIA / 2)));
            /* la palla sta davanti e di fianco alla mano che palleggia */
            pal.sx = chi.sx + (chi.sx - pal.sx) * 0;
          }
        }
      }
    }
  }
  /* ---- I 24 SECONDI VANNO ALL'INDIETRO (20/12/2026) ----
   * Vince: «il tempo va all'indietro», «quando si tira manca 0 o 1».
   * Il cronometro parte da 24 e scende col tempo della scena, ma non e'
   * un orologio qualunque: in una azione si tira allo scadere, quindi
   * nel fotogramma in cui qualcuno e' in posa di tiro deve segnare 1, e
   * quando la palla ha gia' lasciato la mano 0. Senza questa regola il
   * numero direbbe 19 mentre la palla entra, e si vedrebbe subito. */
  /* «tira» serve a due cose: ai 24 secondi qui sotto e al verso di
     rotazione della palla (il tiro ha il backspin), quindi sta fuori. */
  const tira = lista.some(function(p){
    return p.lato !== 'palla' && p.lato !== 'canestro' && p.lato !== 'cartellone'
           && /tiro/.test(String(p.posa || ''));
  });
  let s24 = 24;
  {
    const palla = lista.find(function(p){ return p.lato === 'palla'; });
    const vola = !!palla && palla.inMano === false;
    if (tira) s24 = 1;
    else if (vola) s24 = 0;
    else s24 = Math.max(2, Math.round(24 - tempoScena));
  }
  lista.forEach(function(p){
    if (p.lato === 'canestro'){ disegnaCanestro(ctx, p, proietta, stile.raggio || 2.25, stile.unita || 3.75, s24); return; }
    if (p.lato === 'cartellone'){ disegnaCartellone(ctx, p, proietta, stile.raggio || 2.25, stile.unita || 3.75, stile.marchio); return; }
    const R = p.raggio * p.k;
    if (!(R > 0.3)) return;
    ctx.save();
    ctx.globalAlpha = p.opacita == null ? 1 : Math.max(0, Math.min(1, p.opacita));
    const ry = Math.max(R * 0.28, R * inclinazione);
    if (p.lato === 'palla'){
      if (p.inMano){ ctx.restore(); return; }
      if (omini){
        const figura = R / 1.35 * 2.25 * FIGURA;
        const rPalla = figura * .062;
        /* in volo parte dalla mano (meta' figura), sale di mezzo metro
           scarso e torna giu' nella mano che la prende; ferma, poggia sul
           parquet: una palla per terra non sembra mai appesa */
        const mano = figura * .5;
        let alta = rPalla;
        if (p.rimbalzo != null){
          /* il palleggio: dalla mano (mano*.62, l'altezza dell'anca) giu'
             fino a sfiorare il parquet. La discesa e' piu' rapida della
             risalita, come una palla vera che accelera cadendo. */
          const su = 1 - p.rimbalzo;
          alta = rPalla + (mano * .62 - rPalla) * su * su;
        } else if (voloPalla != null){
          const u = voloPalla;
          if (tipoVolo === 'lob'){
            /* il lob: sale molto, passa sopra la testa del difensore (una
               figura e' alta 1, la testa sta a .92) e ricade nella mano */
            alta = mano + Math.sin(Math.PI * u) * figura * .82;
          } else if (tipoVolo === 'terra'){
            /* schiacciato a terra: scende dalla mano, tocca il parquet a
               meta' strada e risale nella mano che la prende. Due archi
               bassi, e il rimbalzo si vede perche' tocca davvero lo zero. */
            const mezzo = u < .5 ? u * 2 : (1 - u) * 2;
            alta = rPalla + (mano - rPalla) * mezzo * mezzo;
          } else {
            /* teso: viaggia quasi in piano all'altezza del petto, con un
               filo d'arco. E' il passaggio normale, non una campanella. */
            alta = mano + Math.sin(Math.PI * u) * figura * .085;
          }
        }
        /* l'ombra: piccola e chiara quando la palla e' alta, larga e scura
           quando e' per terra - e' lei che dice dove sta davvero */
        const su = Math.max(0, Math.min(1, (alta - rPalla) / Math.max(1e-6, mano * 1.8)));
        ctx.fillStyle = 'rgba(0,0,0,' + (.34 - su * .20).toFixed(3) + ')';
        ctx.beginPath();
        ctx.ellipse(p.sx, p.sy, figura * .075 * (1 - su * .35),
                    Math.max(ry * .2, figura * .022) * (1 - su * .35), 0, 0, Math.PI * 2);
        ctx.fill();
        /* quanto e da che parte gira, secondo quello che sta succedendo:
         *  - palleggio: gira in avanti, un giro ogni rimbalzo circa;
         *  - tiro: BACKSPIN, all'indietro - e' la firma del tiro, e si
         *    vede anche in un disegno;
         *  - passaggio: in avanti, due giri e mezzo sulla traiettoria;
         *  - ferma in mano o per terra: non gira. */
        let girata = 0;
        if (p.rimbalzo != null) girata = tempoScena * 7.4;
        else if (voloPalla != null) girata = voloPalla * Math.PI * 2 * (tira ? -1.9 : 2.4);
        pallaDaBasket(ctx, p.sx, p.sy - alta, rPalla, girata);
        ctx.restore();
        return;
      }
      const alto = R * 2.4;
      ctx.fillStyle = 'rgba(0,0,0,.32)';
      ctx.beginPath(); ctx.ellipse(p.sx, p.sy, R * 0.9, ry * 0.9, 0, 0, Math.PI * 2); ctx.fill();
      const base = colore(p.fondo) || '#FF8A1F';
      const g = ctx.createRadialGradient(p.sx - R * .35, p.sy - alto - R * .35, R * .1, p.sx, p.sy - alto, R);
      g.addColorStop(0, schiarisci(base, .55)); g.addColorStop(.55, base); g.addColorStop(1, schiarisci(base, -.45));
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(p.sx, p.sy - alto, R, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.lineWidth = Math.max(.6, R * .08); ctx.stroke();
      ctx.restore();
      return;
    }
    const H = R * 1.75;
    const base = colore(p.fondo) || '#3D8BFD';
    /* ombra a terra (le figure hanno la loro ombra portata) */
    if (!omini){
      ctx.fillStyle = 'rgba(0,0,0,.35)';
      ctx.beginPath(); ctx.ellipse(p.sx + R * .18, p.sy + ry * .15, R * 1.12, ry * 1.12, 0, 0, Math.PI * 2); ctx.fill();
    }
    if (p.selezionata){
      ctx.strokeStyle = '#00e5ff'; ctx.lineWidth = Math.max(1.2, R * .14);
      ctx.setLineDash([R * .35, R * .25]);
      ctx.beginPath(); ctx.ellipse(p.sx, p.sy, R * 1.45, ry * 1.45, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
    }
    /* ---- L'ANELLO A TERRA (20/12/2026) ----
     * Dal filmato di HoopScholar che Vince ha portato: sotto i piedi di
     * chi conta in quella scena c'e' un anello colorato. Non devi cercare
     * chi guardare in mezzo a dieci figure: te lo dicono.
     * Due soli anelli, se no il campo diventa un semaforo:
     *   ambra  = chi ha la palla;
     *   azzurro = chi si sta muovendo adesso.
     * Come si sa chi si muove: la posa porta in coda la fase del passo
     * ('palleggio~3'), e vale -1 quando la figura e' ferma da tre
     * fotogrammi. Quindi la fase >= 0 vuol dire che sta camminando.
     * Sta DENTRO il ramo degli omini e PRIMA della figura, perche' e'
     * dipinto sul parquet: la figura, e la sua ombra, ci vanno sopra. */
    if (omini){
      const coda = String(p.posa || '').split('~')[1] || '';
      const muove = parseInt(coda, 10) >= 0;
      if (p.conPalla || muove){
        /* 20/12, secondo giro, guardando i due filmati di HoopScholar da
         * vicino: il mio anello era un filo piatto largo quanto i piedi.
         * Il loro e' un TUBO, largo quanto la figura, e si legge perche'
         * ha tre strati: l'ombra sotto che lo stacca dal legno, il corpo
         * del colore, e un filo chiaro sopra dove batte la luce. */
        const col = p.conPalla ? [255, 176, 28] : [86, 190, 255];
        /* 20/12, terzo giro, misurato sul fermo immagine di HoopScholar:
           il loro anello e' STRETTO ai piedi e SOTTILE, un filo rosso che
           non ruba la scena. Il mio era largo il doppio della figura e
           grosso come una ciambella: due anelli accesi riempivano l'area. */
        const rr = R * 1.48, rv = ry * 1.48;
        const sp = Math.max(1.1, R * .15);        // lo spessore del tubo
        ctx.save();
        /* l'alone sul parquet */
        const al = ctx.createRadialGradient(p.sx, p.sy, rr * .35, p.sx, p.sy, rr * 1.30);
        al.addColorStop(0, 'rgba(' + col.join(',') + ',0)');
        al.addColorStop(.70, 'rgba(' + col.join(',') + ',.14)');
        al.addColorStop(1, 'rgba(' + col.join(',') + ',0)');
        ctx.fillStyle = al;
        ctx.beginPath(); ctx.ellipse(p.sx, p.sy, rr * 1.30, rv * 1.30, 0, 0, Math.PI * 2); ctx.fill();
        /* l'ombra del tubo, appena sotto */
        ctx.lineWidth = sp * 1.14;
        ctx.strokeStyle = 'rgba(10,14,20,.42)';
        ctx.beginPath(); ctx.ellipse(p.sx, p.sy + sp * .34, rr, rv, 0, 0, Math.PI * 2); ctx.stroke();
        /* il corpo */
        ctx.lineWidth = sp;
        ctx.strokeStyle = 'rgba(' + col.join(',') + ',.92)';
        ctx.beginPath(); ctx.ellipse(p.sx, p.sy, rr, rv, 0, 0, Math.PI * 2); ctx.stroke();
        /* il filo di luce sopra: e' questo che lo fa tondo invece che
           dipinto sul pavimento */
        ctx.lineWidth = Math.max(.7, sp * .30);
        ctx.strokeStyle = 'rgba(255,255,255,.62)';
        ctx.beginPath(); ctx.ellipse(p.sx, p.sy - sp * .26, rr, rv, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
      }
      omino(ctx, Object.assign({}, p, {giro: (p.giro || 0) - giroVista}), R, ry, base, colore, gradi);
      ctx.restore(); return;
    }
    /* il corpo: un cilindro con la luce da sinistra */
    const corpo = ctx.createLinearGradient(p.sx - R, 0, p.sx + R, 0);
    corpo.addColorStop(0, schiarisci(base, -.35));
    corpo.addColorStop(.35, schiarisci(base, .18));
    corpo.addColorStop(1, schiarisci(base, -.5));
    ctx.fillStyle = corpo;
    ctx.beginPath();
    ctx.moveTo(p.sx - R, p.sy - H);
    ctx.lineTo(p.sx - R, p.sy);
    ctx.ellipse(p.sx, p.sy, R, ry, 0, Math.PI, 0, true);
    ctx.lineTo(p.sx + R, p.sy - H);
    ctx.closePath();
    ctx.fill();
    /* il cappello */
    ctx.fillStyle = schiarisci(base, .25);
    ctx.beginPath(); ctx.ellipse(p.sx, p.sy - H, R, ry, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = Math.max(.6, R * .07); ctx.stroke();
    /* il numero davanti */
    const numero = String(p.numero == null ? '' : p.numero);
    if (numero){
      const dimensione = R * (numero.length > 1 ? .92 : 1.12);
      ctx.font = '800 ' + dimensione.toFixed(1) + 'px -apple-system,"Helvetica Neue","Segoe UI",Arial,sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = colore(p.testo) || '#fff';
      ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = R * .15;
      ctx.fillText(numero, p.sx, p.sy - H * .48);
    }
    if (p.conPalla){
      const r = R * .55, bx = p.sx + R * .95, by = p.sy - H - r * .2;
      const gp = ctx.createRadialGradient(bx - r * .35, by - r * .35, r * .1, bx, by, r);
      gp.addColorStop(0, '#FFC58A'); gp.addColorStop(.55, '#F28C28'); gp.addColorStop(1, '#9A4A0A');
      ctx.shadowBlur = 0;
      ctx.fillStyle = gp;
      ctx.beginPath(); ctx.arc(bx, by, r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  });
}

function el(nome, attr, testo){
  const n = document.createElementNS(NS, nome);
  for (const k in attr) n.setAttribute(k, attr[k]);
  if (testo != null) n.textContent = testo;
  return n;
}
function svuota(g){ while (g.firstChild) g.removeChild(g.firstChild); }

/* Ogni campo ha i suoi nomi per punte di freccia, righe e aloni: con piu'
   campi nella stessa pagina (le anteprime del playbook) un nome condiviso
   farebbe sparire le frecce quando il primo campo viene nascosto. */
let campiCreati = 0;

function Campo(svg, sport){
  const R = sport.CAMPO.raggioGiocatore;
  const suffisso = '-c' + (++campiCreati);
  const rif = function(nome){ return 'url(#' + nome + suffisso + ')'; };
  /* il basket si disegna nella stessa scala del calcio (vedi sport/basket.js):
     le misure scritte si riportano in metri veri */
  const UNITA = sport.UNITA_PER_METRO || 1;
  /* la notazione dei diagrammi: nel basket il taglio e' una linea piena, il
     passaggio e' tratteggiato, il palleggio va a zig-zag, il blocco finisce a T */
  const BASKET = sport.NOTAZIONE === 'basket';
  /* il diagramma come nel playbook di carta: campo bianco, numeri neri, la
     palla e' il cerchio attorno al numero di chi ce l'ha */
  const CLASSICO = sport.STILE === 'classico';

  const gCampo   = el('g', {'class':'linee'});
  const gZone    = el('g');
  const gLinee   = el('g');
  const gEvidenze = el('g');
  const gOmbre   = el('g');
  const gFrecce  = el('g');
  const gPedine  = el('g');
  /* le scritte stanno sopra a tutto, come nei video di analisi: sotto le
     pedine e le frecce non si leggevano. Non prendono i clic. */
  const gEtichette = el('g', {'pointer-events':'none'});
  /* le scritte si cliccano e si trascinano: stanno sopra le pedine */
  const gScritte = el('g');
  const gAnteprima = el('g', {'pointer-events':'none'});

  /* i due motivi del pavimento - tavole e pannelli - per girarli insieme */
  var versoTavole = [];
  const erba = el('rect', {fill:'var(--erba)'});
  /* parquet, luce calda e bordi scuri: spenti finche' il campo e' piatto */
  const gAmbiente = el('g', {'class':'ambiente', 'pointer-events':'none', opacity:'0'});
  svg.appendChild(defs());
  svg.appendChild(erba);
  svg.appendChild(gAmbiente);
  svg.appendChild(gCampo);
  svg.appendChild(gZone);
  svg.appendChild(gLinee);
  svg.appendChild(gEvidenze);
  svg.appendChild(gOmbre);
  svg.appendChild(gFrecce);
  svg.appendChild(gPedine);
  svg.appendChild(gScritte);
  svg.appendChild(gEtichette);
  svg.appendChild(gAnteprima);

  /* quando e' comparso l'ultimo gesto di ogni giocatrice, per farcela
     entrare piano: un gesto ci mette questa fetta di tempo ad arrivare */
  const FINESTRA_GESTO = .3;
  /* SMOOTHERSTEP, non smoothstep (Vince, 8/12: «migliorare anche il
   * movimento delle braccia»). Lo smoothstep (3x²−2x³) parte e si ferma con
   * accelerazione diversa da zero: a occhio il braccio dava uno strappo
   * all'attacco e alla fine del gesto. Questo (6x⁵−15x⁴+10x³) ha anche la
   * seconda derivata nulla ai due capi: entra ed esce dal gesto senza
   * spigolo. */
  const morbido = function(x){ return x * x * x * (x * (x * 6 - 15) + 10); };
  const memoriaGesti = {p: 2, mappa: new Map()};

  /* il campo che si vede: intero (105 x 68) oppure un'area ridotta, con un
     margine attorno per chi aspetta fuori e per gli attrezzi */
  let chiaveCampo = null;
  let limiti = null;
  function impostaCampo(area){
    const chiave = area && area.lunghezza ? area.lunghezza + 'x' + area.larghezza : 'intero';
    if (chiave === chiaveCampo) return;
    chiaveCampo = chiave;
    let x0, y0, larga, alta;
    if (area && area.lunghezza){
      const margine = Math.max(6, Math.round(Math.min(area.lunghezza, area.larghezza) * 0.22));
      x0 = -margine; y0 = -margine; larga = area.lunghezza + 2 * margine; alta = area.larghezza + 2 * margine;
      svuota(gCampo);
      gCampo.appendChild(el('rect', {x:0, y:0, width:area.lunghezza, height:area.larghezza,
        fill:'none', stroke:'var(--riga)', 'stroke-width':'.32'}));
    } else {
      const m = sport.MARGINE || 3;
      x0 = -m; y0 = -m; larga = sport.CAMPO.lunghezza + 2 * m; alta = sport.CAMPO.larghezza + 2 * m;
      disegnaLinee();
    }
    svg.setAttribute('viewBox', x0 + ' ' + y0 + ' ' + larga + ' ' + alta);
    erba.setAttribute('x', x0); erba.setAttribute('y', y0);
    erba.setAttribute('width', larga); erba.setAttribute('height', alta);
    svuota(gAmbiente);
    ['parquet', 'chiazze', 'pannelli', 'lucido', 'calda', 'bordi'].forEach(function(nome){
      gAmbiente.appendChild(el('rect', {x:x0, y:y0, width:larga, height:alta, fill:rif(nome)}));
    });
    /* LA VERNICE BLU FUORI DALLE RIGHE.
     * Un buco solo invece di quattro strisce: un tracciato con il
     * rettangolo di tutto il pavimento e dentro quello del campo, e la
     * regola evenodd che riempie la differenza. Cosi' agli angoli non
     * restano cuciture. */
    const campoL = area && area.lunghezza ? area.lunghezza : sport.CAMPO.lunghezza;
    const campoA = area && area.lunghezza ? area.larghezza : sport.CAMPO.larghezza;
    /* le pozze dei fari: due file di tre, come le lampade sopra il campo */
    [[.17,.26],[.50,.19],[.83,.26],[.17,.78],[.50,.85],[.83,.78]].forEach(function(f){
      gAmbiente.appendChild(el('ellipse', {
        cx: campoL * f[0], cy: campoA * f[1],
        rx: campoL * .095, ry: campoA * .20, fill: rif('faro')}));
    });
    const rett = function(ax, ay, aw, ah){
      return 'M' + ax + ',' + ay + 'h' + aw + 'v' + ah + 'h' + (-aw) + 'Z';
    };
    gAmbiente.appendChild(el('path', {
      d: rett(x0, y0, larga, alta) + rett(0, 0, campoL, campoA),
      'fill-rule': 'evenodd', fill: rif('fuori'), opacity: '.94'}));
    /* IL MARCHIO VDM FUORI DAL CAMPO (Vince, 8/12: «la grafica vdm e'
     * fuori dal campo», «nello spazio di fianco alla linea di fondo»).
     * Prima stava dipinto nella lunetta: finiva sotto al tabellone, al
     * palo e ai giocatori, e non si leggeva. Adesso sta sulla vernice blu
     * dietro al fondo, dove nei palazzetti veri sta il nome di casa.
     * DOV'E' IL FONDO, senza misure inventate: a mezzo campo il fondo e'
     * il lato lungo in basso (y = larghezza del campo), ed e' li' che va.
     * A campo intero i fondi sono i due lati corti, larghi quanto il
     * margine: un marchio orizzontale non ci starebbe, e allora resta
     * sulla fascia in basso, che e' l'unica abbastanza lunga. */
    const fascia = Math.min(y0 + alta - campoA, campoA);
    /* non in mezzo: li' ci sono il canestro, il palo e il tabellone, e il
     * marchio ci finiva sotto (Vince, 8/12: «sta sotto al canestro, forse
     * spostarlo e' meglio»). Va spostato verso l'angolo, dove la fascia e'
     * libera, e si dipinge bianco pieno perche' sul blu si deve leggere. */
    const nMarchio = marchioVDM(campoL * .25, campoA + fascia / 2, fascia * 1.32, '.96');
    const nScritta = scrittaVDM(campoL * .74, campoA + fascia * .36, fascia * .26, '.9');
    gAmbiente.appendChild(nMarchio);
    gAmbiente.appendChild(nScritta);
    /* e il nome del programma sotto (Vince, 8/12: «poi scrivere da
     * qualche parte vdm basketball coach»). Lettere staccate e sottili
     * come i nomi degli sponsor sul fondo dei palazzetti. */
    const nome = el('text', {x: campoL * .74, y: campoA + fascia * .78,
      fill: '#FFFFFF', 'fill-opacity': '.62', 'text-anchor': 'middle',
      'font-family': 'Helvetica, Arial, sans-serif',
      'font-size': String(fascia * .24), 'font-weight': '600',
      'letter-spacing': String(fascia * .075)});
    nome.textContent = 'VDM BASKETBALL COACH';
    gAmbiente.appendChild(nome);
    /* ---- LA SCRITTA SULLA PEDANA (20/12/2026) ----
       Vince: la vedeva a rovescio. Marchio e scritte sono dipinti sulla
       fascia blu, e la fascia gira con tutto il campo: passata la meta'
       del giro arrivano capovolti, «MDV». Un nome dipinto sul pavimento
       vero fa proprio cosi' - ma qui serve che si legga da ogni lato,
       come per i cartelloni. Si tengono da parte i tre pezzi, e quando
       il giro li rovescia si rigirano sul posto. */
    marchioDipinto = [
      {nodo: nMarchio, cx: campoL * .25, cy: campoA + fascia / 2},
      {nodo: nScritta, cx: campoL * .74, cy: campoA + fascia * .36},
      {nodo: nome,     cx: campoL * .74, cy: campoA + fascia * .78 - fascia * .08}
    ];
    /* 20/12: nel video il raddrizzamento sui nodi non arrivava fino
       all'immagine; si segnano qui il centro di rotazione, e chi disegna
       il video li rigira sull'XML, dove si vede quello che succede. */
    marchioDipinto.forEach(function(m, i){
      m.nodo.setAttribute('data-dip', String(i));
      m.nodo.setAttribute('data-dipx', m.cx.toFixed(2));
      m.nodo.setAttribute('data-dipy', m.cy.toFixed(2));
    });
    raddrizzaDipinto();
    /* IL VERSO DELLE TAVOLE. Corrono per il LUNGO del campo vero, da
       canestro a canestro. A campo intero quel lato e' l'orizzontale
       (28 m), a mezzo campo e' il verticale: si guarda quanto misura il
       lato X, e si gira il motivo di conseguenza. */
    /* 20/12, secondo giro: il confronto era con 20 METRI, ma campoL e'
       in unita' di campo (3,75 per metro), quindi era vero sempre e a
       mezzo campo le tavole venivano di traverso. Si guardano le
       proporzioni: a campo intero il lato X e' quasi il doppio
       dell'altro (105 contro 56), a mezzo campo i due lati sono quasi
       uguali (56 contro 52) e la lunghezza del campo e' il verticale. */
    const giroTavole = campoL > campoA * 1.4 ? 0 : 90;
    versoTavole.forEach(function(pat){
      pat.setAttribute('patternTransform', 'rotate(' + giroTavole + ')');
    });
    limiti = {minX: x0 + 1, minY: y0 + 1, maxX: x0 + larga - 1, maxY: y0 + alta - 1};
    applicaProspettiva();
  }

  /* ---- prospettiva ----
   * Il campo si inclina all'indietro come nei video di analisi (rotateX con
   * la camera davanti). Tutto quello che e' disegnato sul prato si inclina
   * con lui. Nell'editor lo fa il browser (CSS 3D); per i clic serve il
   * conto inverso, perche' getScreenCTM non conosce la prospettiva.
   * La stessa geometria (proiettaPiano) serve al video, che piega
   * l'immagine piatta con la scheda grafica. */
  let angolo = 0, giroVista = 0;
  /* 'var', non 'let': impostaCampo gira durante la costruzione del modulo
     e assegna questo elenco prima di arrivare qui - con let sarebbe
     «Cannot access before initialization», lo stesso inciampo di MARCHIO */
  var marchioDipinto = [];

  /* ---- LA SCRITTA DIPINTA SULLA PEDANA (20/12/2026) ----
     Vince: la vedeva a rovescio. Marchio e scritte stanno sulla fascia
     blu e girano col campo: a meta' giro arrivano a testa in giu'.
     Il verso NON si ricava dai gradi - l'ho sbagliato due volte: il
     gruppo del campo ha gia' una rotazione sua (a mezzo campo il campo
     e' trasposto), e quella nei gradi del cursore non c'e'. Allora si
     chiede al documento: getCTM() da' la matrice vera del pezzo, il suo
     asse x e' il verso di lettura; gli si aggiunge il giro della vista,
     che e' CSS e nella matrice non compare, e se il verso finisce a
     puntare a sinistra si gira di 180 sul posto. */
  function raddrizzaDipinto(){
    if (!marchioDipinto.length) return;
    const g = giroVista * Math.PI / 180, cg = Math.cos(g), sg = Math.sin(g);
    marchioDipinto.forEach(function(m){
      let vx = 1, vy = 0;
      try {
        const M = m.nodo.getCTM();
        if (M){ vx = M.a; vy = M.b; }
      } catch (e) {}
      /* niente transform nostro nel conto: si misura il pezzo nudo */
      if (m.giu){ vx = -vx; vy = -vy; }
      const sx = vx * cg - vy * sg;          /* il verso, dopo il giro della vista */
      const giu = sx < 0;
      if (giu === !!m.giu) return;           /* gia' come deve stare */
      m.giu = giu;
      if (giu) m.nodo.setAttribute('transform', 'rotate(180 ' + m.cx + ' ' + m.cy + ')');
      else m.nodo.removeAttribute('transform');
    });
  }

  /* ---- LE SCRITTE DIPINTE NEL VIDEO (20/12/2026) ----
     Nel video il campo si disegna fuori dalla pagina e la piega la fa la
     scheda grafica: applicaProspettiva non gira mai, e con la telecamera
     dall'altro lato il marchio sul parquet restava a testa in giu'.
     Questa serve solo a dire al campo da che parte si guarda. */
  function giraScritte(giro){
    giroVista = +giro || 0;
    raddrizzaDipinto();
  }

  function impostaProspettiva(gradi, giro){
    const nuovo = +gradi || 0, nuovoGiro = +giro || 0;
    if (nuovo === angolo && nuovoGiro === giroVista) return;
    angolo = nuovo;
    giroVista = nuovoGiro;
    applicaProspettiva();
  }

  /* IL PAVIMENTO NEL VIDEO (Vince, 8/12: «il campo nel video e' quello
   * vecchio»). Il parquet, la vernice blu e il marchio stanno in gAmbiente,
   * che nasce invisibile e si accende dentro applicaProspettiva(); ma quella
   * esce subito se l'SVG non sta nel palco dell'editor, e nel video l'SVG e'
   * fuori schermo e palco non ce l'ha. Quindi chi esporta lo accende lui. */
  function mostraAmbiente(si){
    gAmbiente.setAttribute('opacity', si ? '1' : '0');
  }

  function applicaProspettiva(){
    const palco = svg.parentElement;
    if (!palco || !palco.classList || !palco.classList.contains('palco')) return;
    const cornice = palco.parentElement;
    gAmbiente.setAttribute('opacity', angolo ? '1' : '0');
    if (!angolo){
      if (tela){ tela.remove(); tela = null; }
      /* anche quelle di un campo di prima, se questa cornice ne aveva uno in 3D */
      cornice.querySelectorAll('canvas.pedine-in-piedi').forEach(function(c){ c.remove(); });
      palco.querySelectorAll('.vl-arena').forEach(function(a){ a.remove(); });
      mostraPiatte(true);
      svg.style.transform = '';
      svg.style.width = ''; svg.style.marginLeft = ''; svg.style.marginRight = '';
      palco.style.perspective = '';
      palco.style.marginTop = '';
      cornice.style.height = '';
      cornice.classList.remove('in-prospettiva');
      return;
    }
    /* il campo inclinato (e magari ruotato) sporge piu' del suo riquadro: si
       stringe quanto basta perche' tutti e quattro gli angoli stiano dentro */
    const vb = svg.viewBox.baseVal;
    const prova = angoliInVista(1, vb.height / vb.width, angolo, giroVista).angoli;
    const sporge = Math.max.apply(null, prova.map(function(p){ return Math.abs(p.x); })) * 2;
    /* girato, il campo si allunga anche in altezza: non piu' alto che visto di fronte */
    const altezzaDi = function(a){ const ys = a.map(function(p){ return p.y; }); return Math.max.apply(null, ys) - Math.min.apply(null, ys); };
    let allunga = 1;
    if (giroVista){
      const diFronte = angoliInVista(1, vb.height / vb.width, angolo, 0).angoli;
      const sporgeDiFronte = Math.max(1, Math.max.apply(null, diFronte.map(function(p){ return Math.abs(p.x); })) * 2);
      allunga = sporgeDiFronte * altezzaDi(prova) / altezzaDi(diFronte);
    }
    svg.style.width = (100 / Math.max(1, sporge, allunga) * 0.98).toFixed(2) + '%';
    svg.style.marginLeft = 'auto'; svg.style.marginRight = 'auto';
    const w = svg.clientWidth, h = svg.clientHeight;
    if (!w || !h) return;
    palco.style.perspective = (DISTANZA_CAMERA * w) + 'px';
    palco.style.perspectiveOrigin = '50% 50%';
    svg.style.transformOrigin = '50% 50%';
    /* prima si gira il campo su se' stesso, poi si inclina */
    svg.style.transform = 'rotateX(' + angolo + 'deg)' + (giroVista ? ' rotateZ(' + giroVista + 'deg)' : '');
    raddrizzaDipinto();
    const vistiAngoli = angoliInVista(w, h, angolo, giroVista).angoli;
    const alto = Math.min.apply(null, vistiAngoli.map(function(p){ return p.y; }));
    const basso = Math.max.apply(null, vistiAngoli.map(function(p){ return p.y; }));
    const margine = 10;
    /* sopra c'e' posto per quello che sta in piedi: figure e canestri */
    const testa = Math.max(0, Math.ceil(alto - cimaInVista(w, h, angolo, giroVista, vb, sport) + 6));
    const testaTot = testa;
    cornice.classList.add('in-prospettiva');
    const spessorePavimento = Math.round(w * .022);
    cornice.style.height = Math.ceil(basso - alto + 2 * margine + testaTot + spessorePavimento * 2) + 'px';
    palco.style.marginTop = Math.round(margine + testaTot - (h/2 + alto)) + 'px';
    alzaPedine();
  }

  /* ---- le pedine in piedi nell'editor ---- */
  let tela = null;
  function mostraPiatte(si){
    gPedine.querySelectorAll('.pedina').forEach(function(g){
      if (g.dataset.lato === 'attrezzo') return;
      g.style.opacity = si ? '' : '0';
    });
  }
  /* dove guarda ogni giocatrice: si gira verso dove si muove, piano piano;
     da ferma resta com'era. All'inizio l'attacco guarda il canestro (verso
     chi guarda lo schermo), la difesa l'attacco (le spalle al canestro). */
  const direzioni = new Map(), ultimePosizioni = new Map();
  /* LA FASE DEL PASSO (8/12/2026, Vince: «crea il movimento delle braccia»).
   * Non si conta col tempo ma con la STRADA FATTA: cosi' chi sta fermo
   * tiene le braccia ferme, chi corre le muove, e chi corre piu' veloce le
   * muove piu' in fretta, senza sapere niente dei fotogrammi.
   * Un giro completo ogni 8,25 unita' (2,20 m), che e' un passo doppio.
   * 10/12 (Vince: «le gambe si muovono troppo velocemente e diventa
   * irreale»): era 5,25 unita' = 1,40 m, che e' il passo doppio di chi
   * CAMMINA. Correndo un passo doppio e' 2,1-2,4 m, quindi le gambe
   * giravano una volta e mezza piu' in fretta di quanto si corre. */
  const strade = new Map();
  const PER_GIRO = 8.25;
  const fermi = new Map();
  function faseDelPasso(id, x, y){
    const prima = ultimePosizioni.get(id);
    let fatta = strade.get(id) || 0;
    let fermo = fermi.get(id) || 0;
    if (prima){
      const d = Math.hypot(x - prima.x, y - prima.y);
      /* sotto il centesimo di unita' e' fermo: le braccia non tremano */
      if (d > .01){ fatta += d; fermo = 0; } else fermo++;
    }
    strade.set(id, fatta);
    fermi.set(id, fermo);
    /* fermo da tre fotogrammi: torna in piedi normale, se no resterebbe con
       una gamba avanti per sempre. Tre e non uno perche' a passo lento c'e'
       qualche fotogramma senza spostamento e la figura tremolerebbe. */
    if (!prima || fatta <= 0 || fermo >= 3) return -1;
    return Math.round((fatta % PER_GIRO) / PER_GIRO * PASSI_BRACCIA) % PASSI_BRACCIA;
  }
  /* quanto si e' mossa nell'ultimo fotogramma: dice se parte da ferma */
  const ultimiPassi = new Map();
  /* il verso scelto a mano sulla pedina: in gradi, 0 = verso il canestro,
     e cresce in senso orario come il resto del motore (atan2(dx, dy)).
     Le posizioni si registrano lo stesso, se no tornando in automatico la
     giocatrice si gira di scatto. */
  function versoAMano(g, id, x, y, automatico){
    const v = g.getAttribute('data-verso');
    if (v == null || v === '') return automatico();
    const rad = (+v) * Math.PI / 180;
    const prima = ultimePosizioni.get(id);
    if (prima) ultimiPassi.set(id, Math.hypot(x - prima.x, y - prima.y));
    ultimePosizioni.set(id, {x: x, y: y});
    direzioni.set(id, rad);
    return rad;
  }

  function direzioneDi(id, lato, x, y, verso){
    let giro = direzioni.has(id) ? direzioni.get(id) : (lato === 'avversari' ? Math.PI : 0);
    const prima = ultimePosizioni.get(id);
    /* «verso»: un punto da guardare (la palla che sta arrivando) che vince
       sulla direzione del movimento. */
    /* un verso «debole» (guardare la palla o il canestro stando fermi)
       cede il passo a chi sta correndo: in corsa si guarda dove si va.
       Quello forte - il bloccante sul difensore, chi aspetta il
       passaggio - vince comunque. */
    if (verso && verso.debole && (ultimiPassi.get(id) || 0) > .08) verso = null;
    if (verso){
      const vx = verso.x - x, vy = verso.y - y;
      if (Math.hypot(vx, vy) > .3){
        const voluto = Math.atan2(-vx, -vy);
        let diff = voluto - giro;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        giro += diff * .35;
        ultimePosizioni.set(id, {x: x, y: y});
        direzioni.set(id, giro);
        return giro;
      }
    }
    if (prima){
      const dx = x - prima.x, dy = y - prima.y;
      const passo = Math.hypot(dx, dy);
      if (passo > .08){
        /* ---- IL GIRO ERA ROVESCIATO (20/12/2026) ----
           Vince, guardando il video: «danno le spalle al canestro». Nel
           disegno della figura giro 0 vuol dire DI FACCIA a chi guarda,
           mentre qui si calcolava l'angolo verso il fondo del campo: cosi'
           chi andava al canestro restava di faccia alla telecamera, cioe'
           di spalle al canestro. Mezzo giro, e tornano a posto sia il
           verso che la corsa. */
        const voluto = Math.atan2(-dx, -dy);
        let diff = voluto - giro;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        /* 9/12/2026, Vince: «quando si corre in avanti la faccia e' rivolta
         * verso il canestro, non verso il centrocampo». Girando di un terzo
         * per fotogramma ci volevano otto fotogrammi per voltarsi: misurato
         * sul filmato del «# pick vd show», la numero 5 correva verso il
         * canestro restando di faccia per 1,2 secondi su 2,5 di corsa.
         * Adesso chi parte da fermo si gira SUBITO dalla parte in cui va -
         * e' quello che fa un corpo che si spinge - e chi e' gia' in corsa
         * gira in fretta ma non di scatto. */
        const daFermo = (ultimiPassi.get(id) || 0) < .02;
        giro = daFermo ? voluto : giro + diff * (passo > .35 ? .7 : .5);
      }
      ultimiPassi.set(id, passo);
    }
    ultimePosizioni.set(id, {x: x, y: y});
    direzioni.set(id, giro);
    return giro;
  }
  /* quello che serve per rialzarle, letto dalle pedine piatte (anche mentre
     se ne trascina una) */
  function pedineInPiedi(){
    const lista = [];
    /* dov'e' la palla adesso: serve a chi la sta aspettando per girarsi */
    let dovePalla = null;
    /* e dove stanno i difensori: serve a chi mette un blocco per metterglisi
       petto contro spalla (8/12, Vince) */
    const difensori = [];
    gPedine.querySelectorAll('.pedina').forEach(function(g){
      const v = (g.getAttribute('transform') || '').replace('translate(', '').replace(')', '').split(',').map(Number);
      if (g.dataset.lato === 'palla') dovePalla = {x: v[0], y: v[1]};
      else if (g.dataset.lato === 'avversari') difensori.push({x: v[0], y: v[1]});
    });
    /* IL CANESTRO DA GUARDARE: a mezzo campo ce n'e' uno solo; a campo
       intero si prende quello dalla parte dove si gioca, cioe' il piu'
       vicino al centro della squadra di casa. */
    let canestroQui = null;
    const cesti = sport.canestri3D ? sport.canestri3D() : null;
    if (cesti && cesti.length === 1) canestroQui = cesti[0];
    else if (cesti && cesti.length > 1){
      let sx = 0, sy = 0, n = 0;
      gPedine.querySelectorAll('.pedina').forEach(function(g){
        if (g.dataset.lato !== 'casa') return;
        const v = (g.getAttribute('transform') || '').replace('translate(', '').replace(')', '').split(',').map(Number);
        sx += v[0]; sy += v[1]; n++;
      });
      if (n){
        sx /= n; sy /= n;
        let meno = Infinity;
        cesti.forEach(function(c){
          const q = (c.x - sx) * (c.x - sx) + (c.y - sy) * (c.y - sy);
          if (q < meno){ meno = q; canestroQui = c; }
        });
      }
    }
    /* dove guarda: il bloccante cerca il difensore piu' vicino, chi aspetta
       un passaggio cerca la palla. */
    const versoDi = function(g, lato, x, y){
      const posa = g.getAttribute('data-posa') || '';
      if (lato === 'casa' && posa.indexOf('blocco') >= 0){
        let vicino = null, meno = Infinity;
        difensori.forEach(function(d){
          const q = (d.x - x) * (d.x - x) + (d.y - y) * (d.y - y);
          if (q < meno){ meno = q; vicino = d; }
        });
        /* entro 14 unita' (3,7 m): cosi' si gira gia' mentre ci arriva */
        if (vicino && meno < 196) return vicino;
      }
      if (dovePalla && g.getAttribute('data-conpalla') !== '1' && posa.indexOf('passaggio') >= 0) return dovePalla;
      /* ---- DOVE GUARDANO LE ALTRE (20/12/2026) ----
         Vince: «ma i giocatori sono rivolti verso la telecamera? dovrebbero
         essere orientati verso il canestro», «o guardano la palla».
         Era vero: senza un motivo preciso il giro restava quello di
         partenza, cioe' zero, e in campo stavano tutti di faccia a chi
         guarda, come in una foto di squadra. In partita chi non ha la
         palla la guarda, e chi ce l'ha guarda il canestro. */
      /* ---- DOVE GUARDA L'ATTACCO (20/12/2026, regola di Vince) ----
         «attacco e' rivolto verso il canestro, o quelli senza palla
         triangolano palla e canestro»: chi ha la palla guarda il canestro,
         gli altri stanno a meta' strada fra la palla e il canestro, che e'
         il vedere-palla-e-canestro di sempre. */
      const haLaPalla = g.getAttribute('data-conpalla') === '1';
      if (!haLaPalla && dovePalla && canestroQui){
        const ax = dovePalla.x - x, ay = dovePalla.y - y;
        const bx = canestroQui.x - x, by = canestroQui.y - y;
        const da = Math.hypot(ax, ay) || 1, db = Math.hypot(bx, by) || 1;
        return {x: x + (ax / da + bx / db), y: y + (ay / da + by / db), debole: true};
      }
      if (canestroQui) return {x: canestroQui.x, y: canestroQui.y, debole: true};
      if (dovePalla && !haLaPalla) return {x: dovePalla.x, y: dovePalla.y, debole: true};
      return null;
    };
    gPedine.querySelectorAll('.pedina').forEach(function(g){
      const lato = g.dataset.lato;
      if (lato === 'attrezzo') return;
      const v = (g.getAttribute('transform') || '').replace('translate(', '').replace(')', '').split(',').map(Number);
      const op = g.getAttribute('opacity');
      lista.push({id: g.dataset.id, lato: lato, x: v[0], y: v[1], numero: g.getAttribute('data-numero'),
        fondo: g.getAttribute('data-fondo'), testo: g.getAttribute('data-testo'),
        opacita: op == null ? 1 : +op, selezionata: g.getAttribute('data-selezionata') === '1',
        conPalla: g.getAttribute('data-conpalla') === '1',
        /* la posa porta anche la fase del passo: 'palleggio@0.4~3'.
           ATTENZIONE all'ordine: faseDelPasso legge ultimePosizioni, che
           direzioneDi riscrive, quindi va chiamata PRIMA. */
        /* ---- IL DIFENSORE CHE CORRE (20/12/2026) ----
           Vince: «i difensori quando corrono non simulano la corsa, stanno
           seduti e scivolano». La posa bassa ('^d') e' giusta mentre
           scivola o aspetta; appena si sposta davvero corre come tutti. */
        posa: lato === 'palla' ? null
              : (g.getAttribute('data-posa') || '') + '~' + faseDelPasso(g.dataset.id, v[0], v[1])
                + (lato === 'avversari' && (ultimiPassi.get(g.dataset.id) || 0) < .26 ? '^d' : '')
                /* quanto corre, da 0 a 9: mezzo passo di figura per
                   fotogramma (.45 unita') e' gia' sprint */
                + '*' + Math.max(0, Math.min(9, Math.round((ultimiPassi.get(g.dataset.id) || 0) / .45 * 9))),
        /* chi ha le braccia distese e NON ha la palla la sta ricevendo:
           si gira verso di lei finche' non gli arriva */
        giro: lato === 'palla' ? 0
              : versoAMano(g, g.dataset.id, v[0], v[1],
                  function(){ return direzioneDi(g.dataset.id, lato, v[0], v[1], versoDi(g, lato, v[0], v[1])); }),
        raggio: lato === 'palla' ? sport.CAMPO.raggioPalla : R});
    });
    return lista;
  }
  function alzaPedine(){
    const palco = svg.parentElement;
    if (!angolo || !svg.isConnected || !palco || !palco.classList || !palco.classList.contains('palco')) return;
    const cornice = palco.parentElement;
    mostraPiatte(false);
    if (!tela){
      /* un campo rifatto (es. da meta' campo a campo intero) non lascia pedine vecchie */
      cornice.querySelectorAll('canvas.pedine-in-piedi').forEach(function(c){ c.remove(); });
      tela = document.createElement('canvas');
      tela.className = 'pedine-in-piedi';
      tela.style.cssText = 'position:absolute;left:0;top:0;pointer-events:none';
      palco.insertAdjacentElement('afterend', tela);
    }
    const rc = cornice.getBoundingClientRect(), rp = palco.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    const lw = Math.round(rc.width), lh = Math.round(rc.height);
    if (tela.width !== lw * dpr || tela.height !== lh * dpr){
      tela.width = lw * dpr; tela.height = lh * dpr;
      tela.style.width = lw + 'px'; tela.style.height = lh + 'px';
    }
    const ctx = tela.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, lw, lh);
    const w = svg.clientWidth, h = svg.clientHeight;
    if (!w || !h) return;
    const vb = svg.viewBox.baseVal;
    const scala = Math.min(w / vb.width, h / vb.height);
    const cx = rp.left + rp.width / 2 - rc.left, cy = rp.top + h / 2 - rc.top;
    /* i fianchi del pavimento rivolti verso chi guarda */
    angoliInVista(w, h, angolo, giroVista).fianchi.forEach(function(f){
      const a = f[0], b = f[1], sn = a.x <= b.x ? a : b, dx = a.x <= b.x ? b : a;
      disegnaSpessore(ctx, {x: cx + sn.x, y: cy + sn.y}, {x: cx + dx.x, y: cy + dx.y}, Math.round(w * .022 * (a.s + b.s) / 2));
    });
    const stile = getComputedStyle(svg);
    const colore = function(c){
      const m = /^var\((--[a-z-]+)\)$/.exec(String(c || ''));
      return m ? stile.getPropertyValue(m[1]).trim() : c;
    };
    disegnaInPiedi(ctx, pedineInPiedi(), function(x, y){
      const r = metriInRiquadro(x, y, w, h);
      const p = proiettaPiano(r.u - w / 2, r.v - h / 2, w, angolo, giroVista);
      return {sx: cx + p.x, sy: cy + p.y, k: scala * p.s};
    }, angolo, colore, {omini: BASKET, giroVista: giroVista,
      canestri: sport.canestri3D ? sport.canestri3D() : null,
       cartelloni: sport.cartelloni3D ? sport.cartelloni3D() : null, raggio: R, unita: sport.UNITA_PER_METRO});
  }
  if (typeof ResizeObserver !== 'undefined'){
    new ResizeObserver(function(){ if (angolo) applicaProspettiva(); }).observe(svg);
  }
  /* un clic sul corpo di una pedina in piedi prende la pedina, anche se sta
     sopra il punto a terra */
  if (svg.parentElement){
    svg.parentElement.parentElement && svg.parentElement.parentElement.addEventListener('mousedown', function(evt){
      if (!angolo || !tela || evt.__rilanciato || !svg.isConnected) return;
      const rc = tela.getBoundingClientRect();
      const mx = evt.clientX - rc.left, my = evt.clientY - rc.top;
      const w = svg.clientWidth, h = svg.clientHeight;
      if (!w || !h) return;
      const vb = svg.viewBox.baseVal, scala = Math.min(w / vb.width, h / vb.height);
      const rp = svg.parentElement.getBoundingClientRect();
      const cx = rp.left + rp.width / 2 - rc.left, cy = rp.top + h / 2 - rc.top;
      let presa = null, propria = false;
      const sotto = evt.target.closest ? evt.target.closest('.pedina') : null;
      pedineInPiedi().forEach(function(p){
        const r = metriInRiquadro(p.x, p.y, w, h);
        const q = proiettaPiano(r.u - w / 2, r.v - h / 2, w, angolo, giroVista);
        const sx = cx + q.x, sy = cy + q.y, Rp = p.raggio * scala * q.s;
        const alto = p.lato === 'palla' ? Rp * 3.4 : (BASKET ? Rp * FIGURA : Rp * 1.75 + Rp);
        if (mx >= sx - Rp && mx <= sx + Rp && my >= sy - alto && my <= sy + Rp){
          if (sotto && sotto.dataset.id === p.id) propria = true;
          if (!presa || sy > presa.sy) presa = {id: p.id, sy: sy};
        }
      });
      /* preso gia' la pedina giusta (dal piede): va bene cosi' */
      if (!presa || propria) return;
      const g = gPedine.querySelector('.pedina[data-id="' + presa.id + '"]');
      if (!g || evt.target.closest && evt.target.closest('.pedina') === g) return;
      evt.stopPropagation(); evt.preventDefault();
      const nuovo = new MouseEvent('mousedown', {bubbles: true, cancelable: true, clientX: evt.clientX, clientY: evt.clientY});
      nuovo.__rilanciato = true;
      (g.firstElementChild || g).dispatchEvent(nuovo);
    }, true);
  }

  /* da pixel del riquadro (senza prospettiva) a metri, e ritorno */
  function riquadroInMetri(u, v, w, h){
    const vb = svg.viewBox.baseVal;
    const scala = Math.min(w / vb.width, h / vb.height);
    const ox = (w - vb.width * scala) / 2, oy = (h - vb.height * scala) / 2;
    return {x: vb.x + (u - ox) / scala, y: vb.y + (v - oy) / scala};
  }
  function metriInRiquadro(x, y, w, h){
    const vb = svg.viewBox.baseVal;
    const scala = Math.min(w / vb.width, h / vb.height);
    const ox = (w - vb.width * scala) / 2, oy = (h - vb.height * scala) / 2;
    return {u: ox + (x - vb.x) * scala, v: oy + (y - vb.y) * scala};
  }
  impostaCampo(null);

  function defs(){
    const d = el('defs');
    [['punta-casa','var(--casa)'],['punta-avv','var(--avversario)'],['punta-pass','var(--passaggio)'],
     ['punta-jolly','#FFD400'],['punta-portiere','#22C55E'],
     ['punta-palleggio','var(--palleggio)'],['punta-blocco','var(--blocco)'],['punta-taglio','var(--taglio)']]
      .forEach(function(p){
        const m = el('marker', {id:p[0] + suffisso, viewBox:'0 0 10 10', refX:'8', refY:'5',
          markerWidth:'5', markerHeight:'5', orient:'auto-start-reverse'});
        m.appendChild(el('path', {d:'M0,0 L10,5 L0,10 z', fill:p[1]}));
        d.appendChild(m);
      });
    /* le righe delle zone rigate: colori scritti per esteso, non variabili,
       cosi' escono uguali anche nel video */
    Object.keys(COLORI_ZONA).forEach(function(nome){
      const col = COLORI_ZONA[nome];
      const pat = el('pattern', {id:'righe-' + nome + suffisso, patternUnits:'userSpaceOnUse',
        width:'2.2', height:'2.2', patternTransform:'rotate(45)'});
      pat.appendChild(el('rect', {x:0, y:0, width:2.2, height:2.2, fill:col, 'fill-opacity':'.12'}));
      pat.appendChild(el('rect', {x:0, y:0, width:.9, height:2.2, fill:col, 'fill-opacity':'.45'}));
      d.appendChild(pat);
      /* il fascio di luce: visto dall'alto e' un alone che sfuma */
      const luce = el('radialGradient', {id:'luce-' + nome + suffisso});
      luce.appendChild(el('stop', {offset:'0%', 'stop-color':col, 'stop-opacity':'.8'}));
      luce.appendChild(el('stop', {offset:'45%', 'stop-color':col, 'stop-opacity':'.38'}));
      luce.appendChild(el('stop', {offset:'100%', 'stop-color':col, 'stop-opacity':'0'}));
      d.appendChild(luce);
    });
    /* ---- l'ambiente del campo inclinato (7/12/2026) ----
       Si accende SOLO in 3D: sul foglio stampato e nel playbook piatto il
       campo resta bianco com'e' sempre stato. */
    /* le doghe: lunghe, senza giunture di traverso (quelle facevano una
       quadrettatura da piastrelle, non un parquet) */
    /* ACERO CHIARO, NON COTTO (8/12). Vince, guardando il filmato di
     * HoopScholar accanto al nostro: «cosi' era troppo maccheronico».
     * Nel suo riferimento il parquet e' acero pallido con la venatura
     * appena accennata; il nostro era #D4934A, cioe' arancione da terracotta,
     * e le doghe alte 1,35 m - larghe il doppio del vero. Adesso: doghe da
     * 65 cm come quelle vere, acero, e tre venature per doga invece di una
     * riga sola, cosi' da vicino non e' una tinta piatta. */
    /* ---- IL PARQUET (8/12, terzo giro: «fai il parquet per bene») ----
     * Il motivo si disegna in unita' di campo, e un metro sono 3,75 unita'.
     * Com'e' fatto un parquet da gioco vero, e come lo facciamo:
     *  - listelli di acero da 8 cm, che corrono per la lunghezza del campo;
     *  - OTTO listelli nel motivo, non quattro: con quattro le teste
     *    cadevano sempre nelle stesse quattro colonne e si vedeva la
     *    scacchiera. Otto, con le teste a distanze diverse fra loro, e il
     *    disegno non si ripete sotto l'occhio;
     *  - ogni listello ha la SUA tinta: un parquet e' fatto di tavole
     *    diverse, ed e' da li' che si capisce che e' legno;
     *  - due venature per listello, un paio di nodi, e la fuga sotto.
     * Sopra ci passa il motivo dei pannelli (1,2 x 2,4 m): il campo
     * smontabile vero si vede dalle giunzioni. */
    /* ---- LA FIBRA (20/12/2026) ----
       Vince: «piu' ligneo e meglio disegnato». Le fiamme disegnate a mano
       sono poche e si contano; il legno vero ha una grana fitta, mille
       filamenti sottili per il lungo della tavola. Quella non si disegna
       a uno a uno: si fa con un disturbo STIRATO - frequenza bassissima
       per il lungo, alta di traverso - che e' esattamente la forma della
       fibra. Cucito ai bordi (stitchTiles) perche' il motivo si ripete e
       se no si vedrebbe il taglio. */
    const fibra = el('filter', {id:'fibra' + suffisso, x:'0%', y:'0%',
                                width:'100%', height:'100%',
                                filterUnits:'objectBoundingBox',
                                'color-interpolation-filters':'sRGB'});
    fibra.appendChild(el('feTurbulence', {type:'fractalNoise',
                                          baseFrequency:'0.014 0.72',
                                          numOctaves:'5', seed:'11',
                                          stitchTiles:'stitch', result:'n'}));
    /* il disturbo e' grigio: qui diventa bruno trasparente, cosi' sotto
       si vede la tinta della tavola */
    fibra.appendChild(el('feColorMatrix', {'in':'n', type:'matrix', values:
      '0 0 0 0 .42  0 0 0 0 .27  0 0 0 0 .09  ' +
      '0 .62 0 0 -.30'}));
    d.appendChild(fibra);
    const MM = 3.75;                        /* unita' per metro */
    const H = 0.08 * MM;                    /* listello: 8 cm */
    const LD = 4.8 * MM;                    /* il motivo: 4,8 m di lunghezza */
    /* NEL VERSO GIUSTO (Vince, 8/12: «il verso e' orizzontale, in genere e'
     * verticale»). Le tavole di un campo corrono per il LUNGO, da canestro
     * a canestro: a mezzo campo vuol dire dalla meta' campo al fondo,
     * cioe' in verticale. Il motivo si disegna sdraiato - e' piu' comodo
     * scriverlo cosi' - e si gira di un quarto qui, una volta sola. */
    /* 20/12, Vince (a campo intero): «cambiare il verso». Il quarto di
       giro stava scritto qui, fisso: giusto a mezzo campo, dove la
       lunghezza del campo e' l'asse verticale, sbagliato a campo intero,
       dove il campo e' steso per largo e le tavole venivano di traverso.
       Adesso lo decide impostaCampo, che sa quale campo sta disegnando. */
    const doga = el('pattern', {id:'parquet' + suffisso, patternUnits:'userSpaceOnUse',
                                patternTransform:'rotate(90)',
                                width:String(LD), height:String(H * 8)});
    versoTavole = [doga];
    /* otto tavole, otto tinte, otto teste in posti diversi */
    /* LE TAVOLE SI DEVONO DISTINGUERE UNA DALL'ALTRA (Vince, 8/12, con la
     * fotografia di un parquet vero e il render di un campo 3D: «le linee
     * del parquet», «il parquet maggiormente definito», «con la luce»).
     * Prima le tinte erano otto sfumature quasi uguali dipinte al 20% di
     * opacita' sopra al bianco: da lontano facevano una tinta sola.
     * Misurato sulla sua fotografia, fra la tavola piu' chiara e la piu'
     * scura di una stessa fila ci sono una cinquantina di livelli su 255,
     * cioe' un quinto: qui le tinte sono piene e vanno da #F2DAB4 a
     * #CFA766 - la stessa distanza. Le teste delle tavole sono tre per
     * fila, a distanze diverse, perche' in un parquet vero le giunzioni
     * non sono mai in colonna. */
    /* EFFETTO LEGNO (Vince, 8/12: «puoi ancora fare dei dettagli»,
     * «effetto legno»). Con le tavole tutte lunghe uguali e la venatura
     * dritta da un capo all'altro veniva fuori un velluto a coste, non un
     * parquet. Cosa manca a una riga dritta per diventare legno, guardato
     * sulla sua fotografia:
     *  - le tavole sono CORTE e sfalsate: le teste si vedono dappertutto,
     *    mai due in colonna. Qui sono cinque per fila, a distanze
     *    diverse in ogni fila;
     *  - la venatura non attraversa tutta la tavola: sono fiammate corte
     *    che cominciano e finiscono dove capita;
     *  - e sopra a tutto passa una macchiatura larga, che rompe il
     *    ripetersi del motivo: senza, l'occhio vede subito la piastrella.
     * Le posizioni sono scritte a mano e sempre le stesse: niente numeri
     * a caso, se no il campo cambia faccia a ogni ridisegno (e nel video
     * esportato tremolerebbe). */
    /* 20/12: le teste erano CINQUE per fila su 4,8 m, cioe' tavole da
       novanta centimetri - un parquet da salotto. In palestra le tavole
       sono da un metro e mezzo in su: qui due o tre per fila, e mai alla
       stessa altezza di quella sopra, se no tornano le colonne. */
    const tavole = [
      {c:'#FEDCA9', teste:[.21, .74],           fiamme:[[.03,.14],[.33,.11],[.55,.09],[.78,.13]]},
      {c:'#EBBB7C', teste:[.09, .47, .88],      fiamme:[[.09,.10],[.40,.15],[.66,.08],[.85,.11]]},
      {c:'#FAD7A1', teste:[.35, .62],           fiamme:[[.16,.12],[.47,.09],[.60,.14],[.91,.07]]},
      {c:'#E2AC63', teste:[.14, .53, .81],      fiamme:[[.05,.09],[.36,.13],[.70,.10],[.88,.08]]},
      {c:'#FFE3B7', teste:[.28, .67],           fiamme:[[.12,.14],[.43,.08],[.58,.12],[.81,.10]]},
      {c:'#EEC187', teste:[.06, .41, .93],      fiamme:[[.20,.11],[.38,.09],[.63,.13],[.84,.09]]},
      {c:'#F8CD91', teste:[.19, .58],           fiamme:[[.07,.13],[.45,.10],[.61,.08],[.79,.12]]},
      {c:'#E7B36F', teste:[.11, .50, .85],      fiamme:[[.17,.08],[.41,.12],[.68,.11],[.90,.09]]}
    ];
    /* il fondo pieno: sotto non si deve vedere il bianco del foglio */
    doga.appendChild(el('rect', {x:0, y:0, width:LD, height:H * 8, fill:'#EEC89A'}));
    /* ---- IL LEGNO (20/12/2026, terzo giro) ----
       Vince: «puoi farlo meglio con il legno». Le venature erano
       rettangolini con gli angoli stondati: dritti, tutti uguali,
       paralleli - un velluto a coste. Il legno vero non ha righe: ha
       FIAMME, linee che si incurvano, si avvicinano e si allargano,
       e dentro una stessa tavola il tono cambia da un capo all'altro.
       Qui dentro ogni tavola ci sono: un velo che schiarisce o scurisce
       per il lungo, tre o quattro fiamme curve di spessore diverso, e i
       raggi midollari - i trattini corti di traverso che si vedono
       nell'acero. Le misure sono scritte a mano, sempre le stesse: il
       campo non deve cambiare faccia a ogni ridisegno, se no nel video
       esportato tremola. */
    const curva = function(x, y, lung, salita, spessore, colore, velo){
      /* una fiamma: parte, si alza, torna. Due controlli, non uno, se no
         viene un arco da compasso. */
      const d2 = 'M' + x + ',' + y
               + ' C' + (x + lung * .26) + ',' + (y - salita)
               + ' ' + (x + lung * .62) + ',' + (y + salita * .85)
               + ' ' + (x + lung) + ',' + y;
      return el('path', {d: d2, fill:'none', stroke: colore, 'stroke-width': spessore,
                         'stroke-opacity': velo, 'stroke-linecap':'round'});
    };
    /* prima passata: le tinte. La fibra ci passa sopra tutta insieme,
       se no ogni tavola avrebbe la sua e si vedrebbero le righe. */
    tavole.forEach(function(t, i){
      const y = i * H;
      doga.appendChild(el('rect', {x:0, y:y, width:LD, height:H, fill:t.c}));
      /* il tono che cambia per il lungo della tavola: una tavola tinta
         uniforme non e' legno, e' linoleum */
      const sfum = el('linearGradient', {id:'tav' + i + suffisso, x1:'0', y1:'0', x2:'1', y2:'0'});
      const scuro = i % 2 ? '#9C6A2A' : '#FFF4DE';
      sfum.appendChild(el('stop', {offset:'0%', 'stop-color':scuro, 'stop-opacity': i % 3 ? '.10' : '.04'}));
      sfum.appendChild(el('stop', {offset:'38%', 'stop-color':scuro, 'stop-opacity':'0'}));
      sfum.appendChild(el('stop', {offset:'72%', 'stop-color':scuro, 'stop-opacity': i % 2 ? '.09' : '.13'}));
      sfum.appendChild(el('stop', {offset:'100%','stop-color':scuro, 'stop-opacity':'.03'}));
      d.appendChild(sfum);
      doga.appendChild(el('rect', {x:0, y:y, width:LD, height:H, fill:'url(#tav' + i + suffisso + ')'}));
    });
    /* il velo di fibra su tutto il motivo */
    doga.appendChild(el('rect', {x:0, y:0, width:LD, height:H * 8,
                                 fill:'#C9A06A', opacity:'.25',
                                 filter:'url(#fibra' + suffisso + ')'}));
    /* seconda passata: fiamme, raggi, fughe e teste, sopra la fibra */
    tavole.forEach(function(t, i){
      const y = i * H;
      /* le fiamme */
      t.fiamme.forEach(function(v, k){
        const alto = [.26, .55, .38, .72][k % 4];
        const sal = H * ([.085, .060, .105, .045][k % 4]);
        doga.appendChild(curva(LD * v[0], y + H * alto, LD * v[1] * 1.6, sal,
                               .030 + (k % 3) * .008, '#9C6A2A', k % 2 ? .30 : .40));
        /* la seconda, sottile, che accompagna la prima: nel legno le
           fiamme vanno a coppie */
        doga.appendChild(curva(LD * v[0] + LD * v[1] * .20, y + H * (alto + .10),
                               LD * v[1] * 1.15, sal * .7, .018, '#8A5B22', .20));
      });
      /* 20/12: i raggi midollari erano qui. Misurato: una tavola sullo
         schermo e' 3,5 pixel, un raggio ne occupava meno di uno - non si
         vedeva, faceva solo brulichio. Tolti. */
      /* LA FUGA: l'ombra fra una tavola e l'altra, e sopra lo spigolo che
         prende la luce. E' questa coppia che fa vedere il rilievo. */
      doga.appendChild(el('rect', {x:0, y:y + H - .038, width:LD, height:.038,
                                   fill:'#8A6029', 'fill-opacity':'.30'}));
      doga.appendChild(el('rect', {x:0, y:y + H - .064, width:LD, height:.026,
                                   fill:'#FFF9EC', 'fill-opacity':'.22'}));
      /* le teste: dove finisce una tavola e comincia la dopo */
      t.teste.forEach(function(p){
        doga.appendChild(el('rect', {x:LD * p, y:y, width:.055, height:H - .038,
                                     fill:'#8A6029', 'fill-opacity':'.26'}));
        doga.appendChild(el('rect', {x:LD * p + .055, y:y, width:.03, height:H - .038,
                                     fill:'#FFF9EC', 'fill-opacity':'.16'}));
      });
    });
    /* i nodi: pochi e sempre gli stessi, con l'anello intorno - un nodo
       senza anello sembra una macchia di sugo */
    [[.26, 1.4], [.58, 4.6], [.86, 6.3]].forEach(function(n){
      const cx = LD * n[0], cy = H * n[1];
      doga.appendChild(el('ellipse', {cx:cx, cy:cy, rx:.21, ry:.090,
                                      fill:'none', stroke:'#A9752F', 'stroke-width':.022,
                                      'stroke-opacity':'.22'}));
      doga.appendChild(el('ellipse', {cx:cx, cy:cy, rx:.14, ry:.065,
                                      fill:'#A9752F', 'fill-opacity':'.26'}));
      doga.appendChild(el('ellipse', {cx:cx, cy:cy, rx:.062, ry:.030,
                                      fill:'#7E4E18', 'fill-opacity':'.40'}));
    });
    d.appendChild(doga);
    /* IL PAVIMENTO SMONTABILE: pannelli da 1,2 x 2,4 m, le giunzioni si vedono */
    /* anche le giunzioni dei pannelli girano col parquet: i pannelli del
       campo smontabile seguono il verso delle tavole */
    const pann = el('pattern', {id:'pannelli' + suffisso, patternUnits:'userSpaceOnUse',
                                patternTransform:'rotate(90)',
                                width:String(2.4 * MM), height:String(1.2 * MM)});
    versoTavole.push(pann);                 /* i pannelli seguono le tavole */
    pann.appendChild(el('rect', {x:0, y:1.2 * MM - .06, width:2.4 * MM, height:.06,
                                 fill:'#7E5520', 'fill-opacity':'.07'}));
    pann.appendChild(el('rect', {x:2.4 * MM - .06, y:0, width:.06, height:1.2 * MM,
                                 fill:'#7E5520', 'fill-opacity':'.07'}));
    d.appendChild(pann);
    /* LA MACCHIATURA LARGA.
     * Il motivo delle tavole si ripete ogni 4,8 m: su un campo intero si
     * ripete sei volte, e l'occhio la piastrella la trova subito. Sopra
     * ci passa questa, che ha un passo diverso (9 x 7 m) e nessuna riga
     * dritta: sono zone appena piu' scure e appena piu' chiare, come il
     * legno che ha preso il sole in modo diverso. Due passi che non sono
     * multipli l'uno dell'altro non tornano mai in fase: e' quello che
     * toglie la ripetizione. */
    const mScura = el('radialGradient', {id:'mscura' + suffisso});
    mScura.appendChild(el('stop', {offset:'0%',   'stop-color':'#9A6A2A', 'stop-opacity':'.23'}));
    mScura.appendChild(el('stop', {offset:'60%',  'stop-color':'#9A6A2A', 'stop-opacity':'.10'}));
    mScura.appendChild(el('stop', {offset:'100%', 'stop-color':'#9A6A2A', 'stop-opacity':'0'}));
    d.appendChild(mScura);
    const mChiara = el('radialGradient', {id:'mchiara' + suffisso});
    mChiara.appendChild(el('stop', {offset:'0%',   'stop-color':'#FFF8E8', 'stop-opacity':'.28'}));
    mChiara.appendChild(el('stop', {offset:'60%',  'stop-color':'#FFF8E8', 'stop-opacity':'.11'}));
    mChiara.appendChild(el('stop', {offset:'100%', 'stop-color':'#FFF2D8', 'stop-opacity':'0'}));
    d.appendChild(mChiara);
    const CL = 9 * MM, CA = 7 * MM;
    const chiazze = el('pattern', {id:'chiazze' + suffisso, patternUnits:'userSpaceOnUse',
                                   width:String(CL), height:String(CA)});
    /* ---- 20/12/2026: LE MACCHIE LARGHE ----
       Il dettaglio dentro la tavola non si vede (3,5 pixel di tavola):
       quello che a questa distanza fa sembrare legno e' la variazione
       LARGA, macchie da due o tre metri di lucidatura e di tono. Prima
       erano sette, adesso dodici, piu' grandi e sovrapposte. */
    [[.18,.22,.26,.17,0],[.62,.14,.20,.13,1],[.84,.58,.24,.18,0],
     [.36,.72,.30,.20,1],[.08,.86,.18,.12,0],[.70,.92,.22,.15,1],
     [.46,.40,.16,.11,0],[.28,.54,.34,.26,1],[.92,.30,.30,.22,1],
     [.54,.80,.26,.19,0],[.12,.62,.22,.28,1],[.76,.46,.19,.24,0]].forEach(function(m){
      chiazze.appendChild(el('ellipse', {cx:CL * m[0], cy:CA * m[1],
        rx:CL * m[2], ry:CA * m[3], fill:rif(m[4] ? 'mchiara' : 'mscura')}));
    });
    d.appendChild(chiazze);
    /* la lucidatura: una striscia chiara che attraversa il campo, come il
       riflesso delle luci sul parquet verniciato */
    const lucido = el('linearGradient', {id:'lucido' + suffisso, x1:'0', y1:'0', x2:'.35', y2:'1'});
    lucido.appendChild(el('stop', {offset:'0%',  'stop-color':'#FFFFFF', 'stop-opacity':'0'}));
    lucido.appendChild(el('stop', {offset:'20%', 'stop-color':'#FFFCF6', 'stop-opacity':'.40'}));
    lucido.appendChild(el('stop', {offset:'36%', 'stop-color':'#FFF8EC', 'stop-opacity':'.08'}));
    lucido.appendChild(el('stop', {offset:'56%', 'stop-color':'#FFFCF6', 'stop-opacity':'.34'}));
    lucido.appendChild(el('stop', {offset:'72%', 'stop-color':'#FFF8EC', 'stop-opacity':'.05'}));
    lucido.appendChild(el('stop', {offset:'88%', 'stop-color':'#FFFCF6', 'stop-opacity':'.18'}));
    lucido.appendChild(el('stop', {offset:'100%','stop-color':'#FFFFFF', 'stop-opacity':'0'}));
    d.appendChild(lucido);
    /* ---- I FARI SUL LUCIDO (20/12/2026) ----
       Vince: «farlo piu' bello». In un palazzetto il parquet e' lucidato
       e rimanda le lampade del soffitto: pozze di luce allungate verso
       chi guarda, non un velo uniforme. Senza quelle il legno sembra
       opaco come un pavimento di casa. */
    const faro = el('radialGradient', {id:'faro' + suffisso});
    faro.appendChild(el('stop', {offset:'0%', 'stop-color':'#FFFDF6', 'stop-opacity':'.40'}));
    faro.appendChild(el('stop', {offset:'45%', 'stop-color':'#FFF8E8', 'stop-opacity':'.17'}));
    faro.appendChild(el('stop', {offset:'100%', 'stop-color':'#FFF4DC', 'stop-opacity':'0'}));
    d.appendChild(faro);
    const calda = el('radialGradient', {id:'calda' + suffisso});
    calda.appendChild(el('stop', {offset:'0%', 'stop-color':'#FFF2DA', 'stop-opacity':'.62'}));
    calda.appendChild(el('stop', {offset:'55%', 'stop-color':'#FFEAC6', 'stop-opacity':'.26'}));
    calda.appendChild(el('stop', {offset:'100%', 'stop-color':'#FFE0AE', 'stop-opacity':'0'}));
    d.appendChild(calda);
    /* IL FUORI CAMPO DIPINTO DI BLU (Vince, 8/12: «magari il campo intorno
     * e' blu e la grafica vdm e' fuori dal campo»). Nei palazzetti veri il
     * pavimento oltre le righe e' lo stesso parquet, verniciato del colore
     * di casa: per questo il blu sta SOPRA al legno e non al posto suo, e
     * lascia passare un filo di venatura. Il blu e' quello del marchio VDM,
     * preso dal file del logo e non inventato: #0C2743. */
    const fuori = el('linearGradient', {id:'fuori' + suffisso, x1:'0', y1:'0', x2:'.3', y2:'1'});
    fuori.appendChild(el('stop', {offset:'0%',   'stop-color':'#1A5AAC'}));
    fuori.appendChild(el('stop', {offset:'40%',  'stop-color':'#15509B'}));
    fuori.appendChild(el('stop', {offset:'74%',  'stop-color':'#114485'}));
    fuori.appendChild(el('stop', {offset:'100%', 'stop-color':'#0D3769'}));
    d.appendChild(fuori);
    const bordi = el('radialGradient', {id:'bordi' + suffisso});
    bordi.appendChild(el('stop', {offset:'72%', 'stop-color':'#4A3012', 'stop-opacity':'0'}));
    bordi.appendChild(el('stop', {offset:'100%', 'stop-color':'#4A3012', 'stop-opacity':'.15'}));
    d.appendChild(bordi);
    return d;
  }

  /* IL MARCHIO VDM DIPINTO SUL PARQUET.
   * 8/12, Vince: «il simbolo non e' fatto bene». Prima lo ridisegnavo a
   * mano con due archi e un cerchio: non era il marchio, era una V con una
   * palla. Adesso e' IL marchio vero, ritagliato dal file
   * MARCHIO-VDM-DATA/VDM LOGO.jpg (tolto il fondo blu con una soglia sulla
   * luminosita' e tenute le lettere), messo qui dentro cosi' il motore non
   * dipende da un file che puo' mancare.
   * Si dipinge scuro e trasparente: sul parquet vero il logo si intravede
   * sotto la vernice, non ci sta sopra come un adesivo. */
  /* LA SCRITTA PER ESTESO, PICCOLA (Vince, 8/12: «anche la scritta
   * completa piu' piccola»). E' la riga «VDM DATA» del file del logo,
   * ritagliata allo stesso modo del marchio: lettere bianche, fondo
   * trasparente. Sta dall'altra parte della fascia blu, dove nei
   * palazzetti sta il nome del main sponsor. */
  function scrittaVDM(cx, cy, alta, velo){
    const SCRITTA = 'data:image/png;base64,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';
    const larga = alta * 7.11;
    /* NIENTE 'xlink:href' (8/12, Vince: «non me lo ha fatto salvare» -
     * «The source image cannot be decoded»). setAttribute lo scrive come
     * attributo col prefisso xlink SENZA dichiarare il namespace: il DOM
     * vivo se ne frega, ma XMLSerializer sputa un XML non valido e il
     * video, che serializza l'SVG e lo ricarica come immagine, muore li'.
     * Il solo href basta su tutto quello che gira oggi. */
    return el('image', {href: SCRITTA,
      x: cx - larga / 2, y: cy - alta / 2, width: larga, height: alta,
      opacity: velo || '.9', preserveAspectRatio: 'xMidYMid meet'});
  }

  function marchioVDM(cx, cy, r, velo){
    /* la stringa sta DENTRO alla funzione: fuori era un const letto prima di
       essere inizializzato (impostaCampo gira durante la costruzione del
       modulo) e il campo 3D non partiva - «Cannot access MARCHIO before
       initialization», 8/12 */
    /* 20/12: la stessa immagine serve anche ai cartelloni, che si
       disegnano fuori di qui; si passa da MARCHIO_VDM, riempito la prima
       volta che questa funzione gira. */
    const MARCHIO = 'data:image/png;base64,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';
    MARCHIO_VDM = MARCHIO;
    /* 8/12, Vince: «ripesca il logo vdm in oro che mi era piaciuto». E' lo
   * stesso ritaglio di prima (574x206, lettere bianche su fondo
   * trasparente) tinto d'oro: rr=1, gg=.78, bb=.30, cosi' il bianco
   * diventa #FFC74D e le ombre del rilievo restano dove stanno.
   * il logo e' largo 2,87 volte la sua altezza */
    const larga = r * 1.82, alta = larga / 2.786;
    /* niente 'xlink:href': rompe il video, vedi scrittaVDM qui sopra */
    return el('image', {href: MARCHIO,
      x: cx - larga / 2, y: cy - alta / 2, width: larga, height: alta,
      opacity: velo || '.3', preserveAspectRatio: 'xMidYMid meet'});
  }

  function disegnaLinee(){
    svuota(gCampo);
    sport.lineeCampo().forEach(function(l){
      if (l.t === 'rect'){
        gCampo.appendChild(el('rect', {x:l.x, y:l.y, width:l.w, height:l.h,
          fill:'none', stroke:'var(--riga)', 'stroke-width':'.28'}));
      } else if (l.t === 'line'){
        gCampo.appendChild(el('line', {x1:l.x1, y1:l.y1, x2:l.x2, y2:l.y2,
          stroke:'var(--riga)', 'stroke-width':'.28'}));
      } else if (l.t === 'circle'){
        gCampo.appendChild(el('circle', {cx:l.cx, cy:l.cy, r:l.r,
          fill:'none', stroke:'var(--riga)', 'stroke-width':'.28'}));
      } else if (l.t === 'punto'){
        gCampo.appendChild(el('circle', {cx:l.cx, cy:l.cy, r:'.45',
          fill:'var(--riga)', stroke:'none'}));
      } else if (l.t === 'poly'){
        const punti = l.punti.map(function(p){ return p[0] + ',' + p[1]; }).join(' ');
        /* l'area prende una classe: in 3D il CSS la vernicia come nei
           palazzetti veri, in piano e sui fogli resta il grigio di sempre */
        gCampo.appendChild(el(l.chiusa ? 'polygon' : 'polyline', {points:punti,
          /* ---- L'AREA DIPINTA (20/12/2026) ----
             Vince, con davanti HoopArc: «parquet proporzioni ecc...». Da
             loro l'area dei tre secondi e' verniciata piena, dello stesso
             blu della fascia fuori: e' la prima cosa che dice «campo da
             partita» invece di «lavagna». Qui era un velo al 10% di
             bianco e sul parquet non si vedeva. */
          'class': l.riempi ? 'area-verniciata' : '',
          fill: l.riempi ? '#15509B' : 'none', 'fill-opacity': l.riempi ? '.88' : '0',
          stroke: l.colore || 'var(--riga)', 'stroke-width': l.spessore || '.28',
          'stroke-linejoin':'round', 'stroke-dasharray': l.tratteggio ? '.9 .8' : 'none'}));
      } else if (l.t === 'arco'){
        gCampo.appendChild(el('path', {d:l.d, fill:'none',
          stroke:'var(--riga)', 'stroke-width':'.28'}));
      }
    });
  }

  /* colore della pedina: blu i nostri, rossi gli avversari, gialli i jolly,
     verdi i portieri (come nei diagrammi di allenamento) */
  function colorePedina(e){
    if (e.portiere) return {fondo:'#22C55E', testo:'#0a0e17'};
    if (e.squadra === 'jolly') return {fondo:'#FFD400', testo:'#0a0e17'};
    if (e.squadra === 'avversari') return {fondo:'var(--avversario)', testo:'#fff'};
    return {fondo:'var(--casa)', testo:'#fff'};
  }

  function pedina(elemento, scheda, mostraRuoli, selezionata, spessore, conPalla, posa){
    if (CLASSICO){
      const gc = pedinaClassica(elemento, selezionata, conPalla);
      if (gc && posa) gc.setAttribute('data-posa', posa);
      return gc;
    }
    const lato = elemento.squadra === 'avversari' ? 'avversari' : elemento.squadra === 'jolly' ? 'jolly' : 'casa';
    const col = colorePedina(elemento);
    const g = el('g', {'class':'pedina', 'data-id':elemento.id, 'data-lato': lato,
                       transform:'translate(' + elemento.x + ',' + elemento.y + ')'});
    g.setAttribute('data-fondo', col.fondo);
    g.setAttribute('data-testo', col.testo);
    if (posa) g.setAttribute('data-posa', posa);
    /* ---- IL VERSO A MANO (20/12/2026) ----
       Vince: «anche la possibilita' di girare i giocatori in attacco e
       in difesa», «uno per uno». Finche' non si tocca il cursore il
       verso resta automatico (palla, canestro, difensore da bloccare);
       scelto a mano, vince su tutto e non si muove piu'. */
    if (elemento.verso != null) g.setAttribute('data-verso', elemento.verso);
    if (selezionata) g.setAttribute('data-selezionata', '1');
    if (selezionata){
      g.appendChild(el('circle', {r:R + 1.3, fill:'none', stroke:'#00e5ff', 'stroke-width':'.35',
        'stroke-dasharray':'1 .8', 'pointer-events':'none'}));
    }
    if (spessore){
      /* col campo inclinato la pedina e' un disco: si vede il bordo davanti */
      g.appendChild(el('circle', {cy:.55, r:R, fill:'#0a0e17', 'fill-opacity':'.7'}));
    }
    g.appendChild(el('circle', {r:R, fill: col.fondo, stroke:'var(--contorno)', 'stroke-width':'.32'}));
    /* numero: dalla scheda in rosa, oppure scritto sul giocatore libero */
    const numero = scheda && scheda.n != null ? scheda.n : (elemento.n != null ? elemento.n : '');
    g.setAttribute('data-numero', numero);
    /* X1, X2: nel basket i difensori hanno due caratteri */
    const lungo = BASKET && String(numero).length > 1;
    g.appendChild(el('text', {y: lungo ? '.7' : '.8', 'text-anchor':'middle', fill: col.testo,
                              'font-size': lungo ? '2' : '2.5', 'font-weight':'700'}, numero));

    if (mostraRuoli && scheda && scheda.ruolo){
      g.appendChild(el('text', {y: R + 2.6, 'text-anchor':'middle', fill:'#fff',
                                'fill-opacity':'.82', 'font-size':'2.1'}, scheda.ruolo));
    }
    return g;
  }

  function pedinaClassica(elemento, selezionata, conPalla){
    const difesa = elemento.squadra === 'avversari';
    const lato = difesa ? 'avversari' : elemento.squadra === 'jolly' ? 'jolly' : 'casa';
    const col = colorePedina(elemento);
    const numero = elemento.n != null ? elemento.n : '';
    const g = el('g', {'class':'pedina', 'data-id':elemento.id, 'data-lato': lato,
                       transform:'translate(' + elemento.x + ',' + elemento.y + ')',
                       'data-fondo': col.fondo, 'data-testo': col.testo, 'data-numero': numero});
    if (elemento.verso != null) g.setAttribute('data-verso', elemento.verso);
    if (selezionata) g.setAttribute('data-selezionata', '1');
    if (conPalla) g.setAttribute('data-conpalla', '1');
    /* dove si prende: tutta la pedina, anche se si vede solo il numero */
    g.appendChild(el('circle', {r:R + .3, fill:'#fff', 'fill-opacity':'0'}));
    if (selezionata){
      g.appendChild(el('circle', {r:R + 1, fill:'#FFD84D', 'fill-opacity':'.45', 'pointer-events':'none'}));
    }
    if (conPalla){
      g.appendChild(el('circle', {r:R * .95, fill:'#fff', stroke:'var(--numero)', 'stroke-width':'.42'}));
    }
    const lungo = String(numero).length > 1;
    g.appendChild(el('text', {y: lungo ? '1' : '1.15', 'text-anchor':'middle',
      fill: difesa ? 'var(--avversario)' : 'var(--numero)',
      'font-size': lungo ? '2.7' : (conPalla ? '3' : '3.4'), 'font-weight': difesa ? '700' : '800'}, numero));
    return g;
  }

  /* gli attrezzi, visti dall'alto e in metri veri: porta 7,32, porticina 3 */
  function attrezzo(e, selezionata){
    const g = el('g', {'class':'pedina', 'data-id':e.id, 'data-lato':'attrezzo',
                       transform:'translate(' + e.x + ',' + e.y + ') rotate(' + (e.angolo || 0) + ')'});
    if (selezionata){
      g.appendChild(el('circle', {r:e.oggetto === 'porta' ? 4.6 : 2.4, fill:'none', stroke:'#00e5ff',
        'stroke-width':'.35', 'stroke-dasharray':'1 .8', 'pointer-events':'none'}));
    }
    const o = e.oggetto;
    if (o === 'cono'){
      g.appendChild(el('circle', {r:.85, fill:'#F97316', stroke:'#7C2D12', 'stroke-width':'.18'}));
      g.appendChild(el('circle', {r:.3, fill:'#FFEDD5'}));
    } else if (o === 'porta' || o === 'porticina'){
      const larga = o === 'porta' ? 7.32 : 3, fondo = o === 'porta' ? 2 : 1.2;
      g.appendChild(el('rect', {x:-larga/2, y:-fondo/2, width:larga, height:fondo, fill:'#FFFFFF',
        'fill-opacity':'.22', stroke:'#FFFFFF', 'stroke-width':'.3'}));
      for (let k = 1; -larga/2 + k * .9 < larga/2; k++){
        const xx = -larga/2 + k * .9;
        g.appendChild(el('line', {x1:xx, y1:-fondo/2, x2:xx, y2:fondo/2,
          stroke:'#FFFFFF', 'stroke-opacity':'.45', 'stroke-width':'.08'}));
      }
      g.appendChild(el('line', {x1:-larga/2, y1:fondo/2, x2:larga/2, y2:fondo/2, stroke:'#FFFFFF', 'stroke-width':'.45'}));
    } else if (o === 'bandierina'){
      g.appendChild(el('circle', {r:.25, fill:'#FFFFFF'}));
      g.appendChild(el('line', {x1:0, y1:0, x2:0, y2:-2.2, stroke:'#FFFFFF', 'stroke-width':'.18'}));
      g.appendChild(el('path', {d:'M0,-2.2 L1.6,-1.7 L0,-1.2 z', fill:'#EF4444'}));
    } else if (o === 'palloni'){
      [[-.7, .3], [.7, .3], [0, -.7]].forEach(function(p){
        g.appendChild(el('circle', {cx:p[0], cy:p[1], r:.6, fill:'#FFFFFF', stroke:'#0a0e17', 'stroke-width':'.14'}));
      });
    } else if (o === 'allenatore'){
      g.appendChild(el('circle', {r:1.6, fill:'#0a0e17', stroke:'#FFFFFF', 'stroke-width':'.25'}));
      g.appendChild(el('text', {y:'.75', 'text-anchor':'middle', fill:'#FFFFFF', 'font-size':'2', 'font-weight':'800'}, 'A'));
    }
    /* un'area invisibile per prenderlo anche se e' piccolo */
    g.appendChild(el('circle', {r:o === 'porta' ? 3.8 : 1.8, fill:'#000', 'fill-opacity':'0'}));
    return g;
  }

  function palla(elemento, inMano){
    if (CLASSICO && inMano) return null;
    const g = el('g', {'class':'pedina', 'data-id':elemento.id, 'data-lato':'palla', 'data-fondo':'var(--palla)',
                       transform:'translate(' + elemento.x + ',' + elemento.y + ')'});
    g.appendChild(el('circle', {r:sport.CAMPO.raggioPalla, fill:'var(--palla)',
                                stroke:'var(--contorno)', 'stroke-width':'.34'}));
    return g;
  }

  /* la zona: sotto le pedine, con l'etichetta in alto a sinistra */
  function zona(e, selezionata){
    const col = COLORI_ZONA[e.colore] || COLORI_ZONA.giallo;
    const g = el('g', {'class':'zona', 'data-id':e.id,
                       'data-x':e.x, 'data-y':e.y, 'data-w':e.w, 'data-h':e.h});
    const r = {x:e.x, y:e.y, width:Math.max(.1, e.w), height:Math.max(.1, e.h)};
    if (e.stile === 'piena'){
      Object.assign(r, {fill:col, 'fill-opacity':'.26', stroke:col, 'stroke-width':'.3', 'stroke-opacity':'.9'});
    } else if (e.stile === 'contorno'){
      /* riempimento invisibile ma presente: la zona si prende anche cliccando dentro */
      Object.assign(r, {fill:col, 'fill-opacity':'0', stroke:col, 'stroke-width':'.5'});
    } else {
      Object.assign(r, {fill:rif('righe-' + (COLORI_ZONA[e.colore] ? e.colore : 'giallo')),
                        stroke:col, 'stroke-width':'.3', 'stroke-opacity':'.9'});
    }
    g.appendChild(el('rect', r));
    if (selezionata){
      g.appendChild(el('rect', {x:e.x - .6, y:e.y - .6, width:e.w + 1.2, height:e.h + 1.2,
        fill:'none', stroke:'#00e5ff', 'stroke-width':'.35', 'stroke-dasharray':'1.2 .9',
        'pointer-events':'none'}));
      g.appendChild(el('rect', {'class':'maniglia', 'data-id':e.id,
        x:e.x + e.w - 1.5, y:e.y + e.h - 1.5, width:3, height:3, rx:.5,
        fill:'#00e5ff', stroke:'#021018', 'stroke-width':'.25'}));
    }
    return g;
  }

  function etichettaZona(e){
    const g = el('g', {'class':'etichetta-zona', 'data-id':e.id});
    const larga = Math.max(4, String(e.etichetta).length * 1.3 + 1.8);
    g.appendChild(el('rect', {x:e.x + .8, y:e.y + .8, width:larga, height:3.6, rx:.5,
                              fill:'#0a0e17', 'fill-opacity':'.85'}));
    g.appendChild(el('text', {x:e.x + 1.7, y:e.y + 3.45, fill:'#fff', 'font-size':'2.4',
                              'font-weight':'700'}, e.etichetta));
    return g;
  }

  /* la linea: passa per i giocatori, nell'ordine in cui li si e' cliccati */
  function linea(e, posizioni, selezionata){
    const punti = (e.giocatori || []).map(function(id){ return posizioni.get(id); }).filter(Boolean);
    if (punti.length < 2) return null;
    const col = COLORI_ZONA[e.colore] || COLORI_ZONA.bianco;
    const pts = punti.map(function(p){ return p.x + ',' + p.y; }).join(' ');
    const chiusa = e.chiusa && punti.length >= 3;
    const forma = chiusa ? 'polygon' : 'polyline';
    const g = el('g', {'class':'linea', 'data-id':e.id});
    if (selezionata){
      g.appendChild(el(forma, {points:pts, fill:'none', stroke:'#00e5ff', 'stroke-width':'1.4',
        'stroke-opacity':'.45', 'stroke-linejoin':'round', 'stroke-linecap':'round', 'pointer-events':'none'}));
    }
    g.appendChild(el(forma, {points:pts, fill: chiusa ? col : 'none', 'fill-opacity': chiusa ? '.14' : '0',
      stroke:col, 'stroke-width':'.55', 'stroke-opacity':'.95',
      'stroke-linejoin':'round', 'stroke-linecap':'round',
      'stroke-dasharray': e.stile === 'tratteggiata' ? '1.6 1.2' : 'none'}));
    /* una fascia invisibile piu' larga: una linea sottile non si riesce a cliccare */
    g.appendChild(el(forma, {points:pts, fill:'none', stroke:'#000', 'stroke-opacity':'0',
      'stroke-width':'2.6', 'pointer-events':'stroke'}));
    return g;
  }

  function evidenza(e, posizioni, selezionata){
    const punti = (e.giocatori || []).map(function(id){ return posizioni.get(id); }).filter(Boolean);
    if (!punti.length) return null;
    const nome = COLORI_ZONA[e.colore] ? e.colore : 'giallo';
    const col = COLORI_ZONA[nome];
    const g = el('g', {'class':'evidenza', 'data-id':e.id});

    if (e.stile === 'ellisse'){
      let cx, cy, rx, ry, angolo = 0;
      if (punti.length === 1){
        cx = punti[0].x; cy = punti[0].y; rx = ry = R + 2;
      } else if (punti.length === 2){
        /* due giocatori: l'ellisse si allunga lungo la loro direzione */
        const a = punti[0], b = punti[1];
        cx = (a.x + b.x) / 2; cy = (a.y + b.y) / 2;
        rx = Math.hypot(b.x - a.x, b.y - a.y) / 2 + R + 1.8;
        ry = R + 2.2;
        angolo = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI;
      } else {
        const xs = punti.map(function(p){ return p.x; }), ys = punti.map(function(p){ return p.y; });
        const x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs);
        const y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
        cx = (x0 + x1) / 2; cy = (y0 + y1) / 2;
        rx = (x1 - x0) / 2 + R + 1.8; ry = (y1 - y0) / 2 + R + 1.8;
      }
      const base = {cx:cx, cy:cy, rx:rx, ry:ry, transform:'rotate(' + angolo + ' ' + cx + ' ' + cy + ')'};
      if (selezionata){
        g.appendChild(el('ellipse', Object.assign({}, base, {fill:'none', stroke:'#00e5ff',
          'stroke-width':'1.4', 'stroke-opacity':'.45', 'pointer-events':'none'})));
      }
      g.appendChild(el('ellipse', Object.assign({}, base, {fill:'none', stroke:col, 'stroke-width':'.55'})));
      g.appendChild(el('ellipse', Object.assign({}, base, {fill:'none', stroke:'#000',
        'stroke-opacity':'0', 'stroke-width':'2.6', 'pointer-events':'stroke'})));
      return g;
    }

    punti.forEach(function(p){
      if (e.stile === 'luce'){
        g.appendChild(el('circle', {cx:p.x, cy:p.y, r:R + 3.4, fill:rif('luce-' + nome)}));
        g.appendChild(el('circle', {cx:p.x, cy:p.y, r:R + 1.1, fill:'none', stroke:col,
          'stroke-opacity':'.9', 'stroke-width':'.35'}));
      } else if (e.stile === 'quadrato'){
        const lato = 2 * R + 1.8;
        g.appendChild(el('rect', {x:p.x - lato/2, y:p.y - lato/2, width:lato, height:lato, rx:.4,
          fill:col, 'fill-opacity':'.12', stroke:col, 'stroke-width':'.45'}));
      } else {
        g.appendChild(el('circle', {cx:p.x, cy:p.y, r:R + 1.2, fill:col, 'fill-opacity':'.28',
          stroke:col, 'stroke-width':'.5'}));
      }
      if (selezionata){
        g.appendChild(el('circle', {cx:p.x, cy:p.y, r:R + 2.5, fill:'none', stroke:'#00e5ff',
          'stroke-width':'.3', 'stroke-dasharray':'1 .8', 'pointer-events':'none'}));
      }
    });
    return g;
  }

  function scritta(e, posizioni, selezionata){
    let x = e.x, y = e.y, attaccata = false;
    if (e.giocatore){
      const p = posizioni.get(e.giocatore);
      if (!p) return null;
      x = p.x; y = p.y - (R + 3.4); attaccata = true;
    }
    if (typeof x !== 'number' || typeof y !== 'number') return null;
    const vuota = !String(e.testo || '').trim();
    const testo = vuota ? '(scritta vuota)' : String(e.testo);
    const col = COLORI_ZONA[e.colore] || COLORI_ZONA.bianco;

    let dimensione, larga, alta;
    if (e.stile === 'grande'){ dimensione = 7; larga = testo.length * 4.1 + 2; alta = 8.6; }
    else if (e.stile === 'semplice'){ dimensione = 2.8; larga = testo.length * 1.6 + 1.4; alta = 3.9; }
    else { dimensione = 2.4; larga = Math.max(4, testo.length * 1.3 + 2.4); alta = 3.9; }

    const g = el('g', {'class':'scritta', 'data-id':e.id, 'data-x':x, 'data-y':y,
                       'data-attaccata': attaccata ? '1' : '0'});
    if (vuota) g.setAttribute('opacity', '.5');
    const riquadro = {x:x - larga/2, y:y - alta/2, width:larga, height:alta};
    if (e.stile === 'fumetto'){
      g.appendChild(el('rect', Object.assign({}, riquadro, {rx:.6, fill:'#0a0e17', 'fill-opacity':'.88',
        stroke:col, 'stroke-width':'.3', 'stroke-opacity': e.colore === 'bianco' ? '.35' : '.95'})));
    } else {
      /* niente riquadro, ma un'area invisibile per poterla cliccare */
      g.appendChild(el('rect', Object.assign({}, riquadro, {fill:'#000', 'fill-opacity':'0'})));
    }
    const t = el('text', {x:x, y:y + dimensione * 0.35, 'text-anchor':'middle', 'font-size':dimensione,
      'font-weight': e.stile === 'grande' ? '800' : '700', fill: e.stile === 'fumetto' ? '#fff' : col}, testo);
    if (e.stile !== 'fumetto'){
      /* un bordo scuro sottile: sull'erba chiara il testo resta leggibile */
      t.setAttribute('stroke', '#0a0e17');
      t.setAttribute('stroke-width', e.stile === 'grande' ? '.7' : '.35');
      t.setAttribute('stroke-opacity', '.6');
      t.setAttribute('paint-order', 'stroke');
    }
    g.appendChild(t);
    if (selezionata){
      g.appendChild(el('rect', {x:riquadro.x - .6, y:riquadro.y - .6, width:riquadro.width + 1.2,
        height:riquadro.height + 1.2, fill:'none', stroke:'#00e5ff', 'stroke-width':'.3',
        'stroke-dasharray':'1.2 .9', 'pointer-events':'none'}));
    }
    return g;
  }

  /* la misura: linea con le stanghette ai capi e i metri a meta' */
  function disegnoMisura(p0, p1, col, tratteggiata, g, alone){
    const len = Math.hypot(p1.x - p0.x, p1.y - p0.y);
    if (len < .01) return;
    const ux = (p1.x - p0.x) / len, uy = (p1.y - p0.y) / len, nx = -uy, ny = ux;
    if (alone){
      g.appendChild(el('line', {x1:p0.x, y1:p0.y, x2:p1.x, y2:p1.y, stroke:'#00e5ff', 'stroke-width':'1.4',
        'stroke-opacity':'.45', 'stroke-linecap':'round', 'pointer-events':'none'}));
    }
    g.appendChild(el('line', {x1:p0.x, y1:p0.y, x2:p1.x, y2:p1.y, stroke:col, 'stroke-width':'.4',
      'stroke-dasharray': tratteggiata ? '1.4 1' : 'none'}));
    [p0, p1].forEach(function(p){
      g.appendChild(el('line', {x1:p.x + nx*1.2, y1:p.y + ny*1.2, x2:p.x - nx*1.2, y2:p.y - ny*1.2,
        stroke:col, 'stroke-width':'.4'}));
    });
    return {mx:(p0.x + p1.x)/2 + nx*2.4, my:(p0.y + p1.y)/2 + ny*2.4, len:len};
  }

  function etichettaMisura(x, y, testo){
    const g = el('g', {'class':'etichetta-misura'});
    const larga = Math.max(4, String(testo).length * 1.25 + 2);
    g.appendChild(el('rect', {x:x - larga/2, y:y - 1.8, width:larga, height:3.6, rx:.5, fill:'#0a0e17', 'fill-opacity':'.85'}));
    g.appendChild(el('text', {x:x, y:y + .85, 'text-anchor':'middle', fill:'#fff', 'font-size':'2.3', 'font-weight':'700'}, testo));
    return g;
  }

  function misura(e, posizioni, selezionata){
    const capo = function(c){
      if (!c) return null;
      if (c.giocatore){ const p = posizioni.get(c.giocatore); return p ? {x:p.x, y:p.y} : null; }
      return typeof c.x === 'number' ? {x:c.x, y:c.y} : null;
    };
    const p0 = capo(e.capi && e.capi[0]), p1 = capo(e.capi && e.capi[1]);
    if (!p0 || !p1) return null;
    const col = COLORI_ZONA[e.colore] || COLORI_ZONA.bianco;
    const g = el('g', {'class':'misura', 'data-id':e.id});
    const m = disegnoMisura(p0, p1, col, e.stile === 'tratteggiata', g, selezionata);
    if (!m) return null;
    g.appendChild(el('line', {x1:p0.x, y1:p0.y, x2:p1.x, y2:p1.y, stroke:'#000', 'stroke-opacity':'0',
      'stroke-width':'2.6', 'pointer-events':'stroke'}));
    /* i capi liberi, se selezionata, si trascinano */
    if (selezionata){
      [0, 1].forEach(function(i){
        const c = e.capi[i], p = i === 0 ? p0 : p1, altro = i === 0 ? p1 : p0;
        if (c.giocatore) return;
        g.appendChild(el('circle', {'class':'maniglia-capo', 'data-id':e.id, 'data-capo':i,
          'data-x':p.x, 'data-y':p.y, 'data-ax':altro.x, 'data-ay':altro.y,
          cx:p.x, cy:p.y, r:1.1, fill:'#00e5ff', stroke:'#021018', 'stroke-width':'.25'}));
      });
    }
    return {gruppo: g, etichetta: etichettaMisura(m.mx, m.my, testoMisura(e, m.len / UNITA))};
  }

  /* il rettangolo che si vede mentre si disegna o si ridimensiona una zona,
     oppure la linea mentre si scelgono i giocatori */
  function anteprima(r){
    svuota(gAnteprima);
    if (!r) return;
    if (r.fini){
      /* dove finiscono le azioni: da li' si puo' ripartire */
      r.fini.forEach(function(p){
        gAnteprima.appendChild(el('circle', {cx:p.x, cy:p.y, r:1.15, fill:'#fff', 'fill-opacity':'.7',
          stroke:'#1F6FEB', 'stroke-width':'.35'}));
      });
      return;
    }
    if (r.tratto){
      const s = r.tratto;
      if (s.punti.length >= 2){
        const f = frecciaSuPercorso(s.punti, 'var(--taglio)', 'taglio', s.stile, R + .5, 0);
        if (f){ f.setAttribute('opacity', '.75'); gAnteprima.appendChild(f); }
      }
      s.punti.slice(1, -1).forEach(function(p){
        gAnteprima.appendChild(el('circle', {cx:p.x, cy:p.y, r:.5, fill:'var(--taglio)', 'fill-opacity':'.5'}));
      });
      return;
    }
    if (r.misura){
      const d = disegnoMisura(r.misura[0], r.misura[1], '#00e5ff', true, gAnteprima, false);
      if (d) gAnteprima.appendChild(etichettaMisura(d.mx, d.my, testoMisura({}, d.len / UNITA)));
      return;
    }
    if (r.cerchi){
      r.cerchi.forEach(function(p){
        gAnteprima.appendChild(el('circle', {cx:p.x, cy:p.y, r:R + 1.2, fill:'#00e5ff', 'fill-opacity':'.15',
          stroke:'#00e5ff', 'stroke-width':'.45'}));
      });
      return;
    }
    if (Array.isArray(r)){
      if (r.length < 2){
        if (r.length === 1) gAnteprima.appendChild(el('circle', {cx:r[0].x, cy:r[0].y, r:R + .9,
          fill:'none', stroke:'#00e5ff', 'stroke-width':'.4'}));
        return;
      }
      gAnteprima.appendChild(el('polyline', {points:r.map(function(p){ return p.x + ',' + p.y; }).join(' '),
        fill:'none', stroke:'#00e5ff', 'stroke-width':'.5', 'stroke-dasharray':'1.2 .9',
        'stroke-linejoin':'round'}));
      r.forEach(function(p){
        gAnteprima.appendChild(el('circle', {cx:p.x, cy:p.y, r:R + .9, fill:'none', stroke:'#00e5ff', 'stroke-width':'.4'}));
      });
      return;
    }
    gAnteprima.appendChild(el('rect', {x:r.x, y:r.y, width:r.w, height:r.h,
      fill:'#00e5ff', 'fill-opacity':'.1', stroke:'#00e5ff', 'stroke-width':'.35',
      'stroke-dasharray':'1.2 .9'}));
  }

  function accorcia(a, b, tagliaA, tagliaB){
    const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy);
    if (len < tagliaA + tagliaB + .6) return null;
    const ux = dx/len, uy = dy/len;
    return {x1:a.x + ux*tagliaA, y1:a.y + uy*tagliaA,
            x2:b.x - ux*tagliaB, y2:b.y - uy*tagliaB};
  }

  /* movimento del giocatore: tratteggio (nel basket: linea piena, zig-zag
     se porta la palla, T se va a bloccare) */
  function frecciaMovimento(a, b, chi, stile){
    /* di solito la freccia parte fuori dal cerchio vuoto e si ferma prima
       della pedina; se il movimento e' corto (capita spesso su un'area
       ridotta) si stringono i margini, invece di non disegnarla affatto */
    const t = accorcia(a, b, R + .5, R + 1.4) || accorcia(a, b, R * .5, R + .3);
    if (!t) return null;
    /* la freccia ha il colore di chi si muove */
    const tipo = chi && chi.portiere ? 'portiere' : chi && chi.squadra === 'jolly' ? 'jolly'
               : chi && chi.squadra === 'avversari' ? 'avv' : 'casa';
    const colore = {casa:'var(--casa)', avv:'var(--avversario)', jolly:'#FFD400', portiere:'#22C55E'}[tipo];
    if (BASKET) return frecciaBasket(t, CLASSICO && tipo === 'casa' ? 'var(--taglio)' : colore, CLASSICO && tipo === 'casa' ? 'taglio' : tipo, stile);
    return el('line', {x1:t.x1, y1:t.y1, x2:t.x2, y2:t.y2,
      stroke: colore, 'stroke-width':'.48',
      'stroke-dasharray':'1.9 1.5', 'stroke-linecap':'round',
      'marker-end':rif('punta-' + tipo)});
  }

  /* un percorso accorciato ai due capi (per non finire sopra i numeri) */
  function accorciaPercorso(punti, tagliaA, tagliaB){
    let p = punti.slice();
    const taglia = function(lista, quanto){
      let resto = quanto;
      while (lista.length > 1 && resto > 0){
        const d = Math.hypot(lista[1].x - lista[0].x, lista[1].y - lista[0].y);
        if (d > resto){
          const f = resto / d;
          lista[0] = {x: lista[0].x + (lista[1].x - lista[0].x) * f, y: lista[0].y + (lista[1].y - lista[0].y) * f};
          return lista;
        }
        resto -= d;
        lista.shift();
      }
      return lista;
    };
    p = taglia(p, tagliaA);
    p = taglia(p.reverse(), tagliaB).reverse();
    return p.length >= 2 ? p : null;
  }
  function lunghezza(p){
    let l = 0;
    for (let i = 1; i < p.length; i++) l += Math.hypot(p[i].x - p[i - 1].x, p[i].y - p[i - 1].y);
    return l;
  }
  const inPunti = function(p){ return p.map(function(q){ return q.x + ',' + q.y; }).join(' '); };

  /* la punta: orientata sulla direzione degli ultimi due metri del percorso,
     non sull'ultimo pezzetto (dopo curve e zig-zag girava storta) */
  function punta(campioni, colore, lunga){
    const totale = lunghezza(campioni);
    const ultimo = campioni[campioni.length - 1];
    const indietro = puntoLungo(campioni, Math.max(0, (totale - Math.min(2.2, totale * .5)) / totale));
    const d = Math.hypot(ultimo.x - indietro.x, ultimo.y - indietro.y) || 1;
    const ux = (ultimo.x - indietro.x) / d, uy = (ultimo.y - indietro.y) / d;
    const L = lunga || 2.1, W = .95;
    const bx = ultimo.x - ux * L, by = ultimo.y - uy * L;
    return el('path', {d: 'M' + ultimo.x + ',' + ultimo.y + ' L' + (bx - uy * W) + ',' + (by + ux * W) +
      ' L' + (bx + uy * W) + ',' + (by - ux * W) + ' Z', fill: colore});
  }
  /* la linea si ferma dentro la punta, cosi' non spunta oltre */
  function conPunta(linea, campioni, colore){
    const g = el('g');
    g.appendChild(linea);
    g.appendChild(punta(campioni, colore));
    return g;
  }

  /* la freccia di un'azione lungo il suo percorso (dritto o curvo) */
  function frecciaSuPercorso(punti, colore, tipo, stile, tagliaA, tagliaB){
    const campioni = accorciaPercorso(curva(punti, 14), tagliaA || 0, tagliaB || 0);
    if (!campioni || lunghezza(campioni) < .6) return null;
    const ultimo = campioni[campioni.length - 1];
    const direzione = puntoLungo(campioni, Math.max(0, 1 - Math.min(2.2, lunghezza(campioni) * .5) / lunghezza(campioni)));
    const dl = Math.hypot(ultimo.x - direzione.x, ultimo.y - direzione.y) || 1;
    const ux = (ultimo.x - direzione.x) / dl, uy = (ultimo.y - direzione.y) / dl;
    const corpo = accorciaPercorso(campioni, 0, 1.4) || campioni;
    if (stile === 'blocco'){
      colore = 'var(--blocco)';
      const g = el('g');
      g.appendChild(el('polyline', {points: inPunti(campioni), fill:'none', stroke:colore,
        'stroke-width':'.55', 'stroke-linecap':'round', 'stroke-linejoin':'round'}));
      g.appendChild(el('line', {x1:ultimo.x - uy * 1.6, y1:ultimo.y + ux * 1.6, x2:ultimo.x + uy * 1.6, y2:ultimo.y - ux * 1.6,
        stroke:colore, 'stroke-width':'.7', 'stroke-linecap':'round'}));
      return g;
    }
    if (stile === 'palleggio'){
      colore = 'var(--palleggio)'; tipo = 'palleggio';
      /* sinusoide lungo il percorso, come sul playbook; si spegne prima della punta */
      const totale = lunghezza(campioni), coda = Math.min(2.4, totale * .3), corsa = totale - coda;
      const onde = Math.max(2, Math.round(corsa / 1.7)), lambda = corsa / onde;
      const zig = [];
      const passo = .12;
      for (let s = 0; s <= corsa + 1e-6; s += passo){
        const k = s / totale;
        const p = puntoLungo(campioni, k), q = puntoLungo(campioni, Math.min(1, k + .005));
        const d = Math.hypot(q.x - p.x, q.y - p.y) || 1;
        const lato = .7 * Math.sin(2 * Math.PI * s / lambda);
        zig.push({x: p.x - (q.y - p.y) / d * lato, y: p.y + (q.x - p.x) / d * lato});
      }
      zig.push(puntoLungo(campioni, Math.max(0, 1 - 1.4 / totale)));
      return conPunta(el('polyline', {points: inPunti(zig), fill:'none', stroke:colore, 'stroke-width':'.45',
        'stroke-linejoin':'round', 'stroke-linecap':'round', 'class':'freccia-' + tipo}), campioni, colore);
    }
    if (stile === 'passaggio'){
      return conPunta(el('polyline', {points: inPunti(corpo), fill:'none', stroke:'var(--passaggio)', 'stroke-width':'.5',
        'stroke-dasharray':'1.3 1', 'stroke-linecap':'round', 'class':'freccia-pass'}), campioni, 'var(--passaggio)');
    }
    return conPunta(el('polyline', {points: inPunti(corpo), fill:'none', stroke:colore, 'stroke-width':'.5',
      'stroke-linecap':'round', 'stroke-linejoin':'round', 'class':'freccia-' + tipo}), campioni, colore);
  }

  function frecciaBasket(t, colore, tipo, stile){
    return frecciaSuPercorso([{x: t.x1, y: t.y1}, {x: t.x2, y: t.y2}], colore, tipo, stile, 0, 0);
  }

  /* passaggio: linea piena, leggermente curva. Due segni ben distinti: su un
     campo intero con 22 elementi le linee tutte uguali diventano illeggibili. */
  function frecciaPassaggio(a, b){
    const t = accorcia(a, b, 1.7, 2.2);
    if (!t) return null;
    const dx = t.x2 - t.x1, dy = t.y2 - t.y1, len = Math.hypot(dx, dy);
    const mx = (t.x1 + t.x2)/2, my = (t.y1 + t.y2)/2;
    const cx = mx + (-dy/len) * len*0.13, cy = my + (dx/len) * len*0.13;
    return el('path', {d:'M'+t.x1+','+t.y1+' Q'+cx+','+cy+' '+t.x2+','+t.y2,
      fill:'none', stroke:'var(--passaggio)', 'stroke-width':'.62',
      'stroke-dasharray': BASKET ? '1.3 1' : 'none',
      'stroke-linecap':'round', 'marker-end':rif('punta-pass')});
  }

  function ombra(p){
    return el('circle', {cx:p.x, cy:p.y, r:R, fill:'none', stroke: CLASSICO ? 'var(--riga)' : '#fff',
      'stroke-opacity':'.42', 'stroke-width':'.32', 'stroke-dasharray':'1.2 1.1'});
  }

  /* le schede della rosa, per id: numero e ruolo di ogni pedina */
  function schede(squadra){
    const m = new Map();
    (squadra.rosa || []).concat(squadra.rosaAvversario || []).forEach(function(g){ m.set(g.id, g); });
    return m;
  }

  /* l'ordine in cui si disegna: avversari sotto, i nostri sopra, la palla in cima */
  function strato(e){
    if (e.tipo === 'attrezzo') return 0.5;
    if (e.tipo === 'palla') return 3;
    if (e.tipo === 'giocatore') return e.squadra === 'avversari' ? 1 : 2;
    return 0;
  }

  /* un elemento che sta entrando o uscendo in dissolvenza */
  function trasparenza(nodo, e){
    if (!nodo || typeof e.opacita !== 'number' || e.opacita >= 1) return nodo;
    const gia = nodo.getAttribute('opacity');
    nodo.setAttribute('opacity', String(Math.max(0, e.opacita) * (gia == null ? 1 : +gia)));
    return nodo;
  }

  function disegnaElementi(elementi, squadra, opz){
    const rosa = schede(squadra);
    svuota(gZone); svuota(gEtichette); svuota(gLinee); svuota(gEvidenze); svuota(gScritte);
    const posizioni = new Map();
    elementi.forEach(function(e){
      if (e.tipo !== 'giocatore') return;
      if (e.squadra === 'avversari' && opz.avversari === false) return;
      posizioni.set(e.id, e);
    });
    /* chi ha la palla: la palla sta alla sua spalla */
    const palle = elementi.filter(function(e){ return e.tipo === 'palla'; });
    const portatori = new Set(), inMano = new Set();
    elementi.forEach(function(g){
      if (g.tipo !== 'giocatore') return;
      palle.forEach(function(b){
        /* nel palleggio la palla rimbalza vicino alla spalla: resta sua (il cerchio non sparisce) */
        if (Math.hypot(b.x - (g.x + 1.9), b.y - (g.y - 1.9)) < (CLASSICO ? 1.6 : .6)){ portatori.add(g.id); inMano.add(b.id); }
      });
    });
    /* il gesto di ognuna: mentre ha la palla in mano palleggia (o blocca),
       appena la palla parte distende le braccia (passaggio) o alza il
       braccio (tiro) */
    const gesti = opz.gesti || null;
    const prima = opz.gestiPrima || null;
    const avanti = opz.avanzamento;
    const solo = function(g, e){
      if (!g) return '';
      const lascia = g.palla ? g.palla.get(e.id) : null;
      if (lascia && !portatori.has(e.id)) return lascia;
      return (g.movimento ? g.movimento.get(e.id) : null) || '';
    };
    /* un tempo nuovo: l'avanzamento riparte da zero e la memoria si azzera.
       NON si guarda l'identita' degli oggetti — e' l'errore che la prima
       volta tenne nascosti i gesti per un'ora (vedi poseDi). */
    if (avanti != null && avanti < memoriaGesti.p) memoriaGesti.mappa.clear();
    if (avanti != null) memoriaGesti.p = avanti;
    const gestoDi = function(e){
      /* chi tiene la palla e non palleggia sta in posa normale: la palla in
         mano non e' un gesto (le regole sono quattro, non cinque) */
      if (!gesti && !prima) return e.azione === 'blocco' ? 'blocco' : null;
      const adesso = solo(gesti, e);
      if (avanti == null) return adesso || null;
      let st = memoriaGesti.mappa.get(e.id);
      if (!st || st.a !== adesso){
        /* il gesto e' comparso adesso: si riparte DALLA POSA CHE SI VEDE in
           questo momento, non dal gesto di prima. Se no, quando il gesto
           cambia due volte di fila (la palla che arriva e subito riparte)
           il braccio faceva un salto. */
        let visibile = st ? st.da : solo(prima, e);
        if (st){
          const q = Math.max(0, Math.min(1, (avanti - st.p0) / FINESTRA_GESTO));
          visibile = morbido(q) < .5 ? st.da : st.a;
        }
        st = {da: visibile, a: adesso, p0: avanti};
        memoriaGesti.mappa.set(e.id, st);
      }
      if (st.da === adesso) return adesso || null;
      const x = Math.max(0, Math.min(1, (avanti - st.p0) / FINESTRA_GESTO));
      return st.da + '>' + adesso + '@' + morbido(x).toFixed(3);
    };
    elementi.slice().sort(function(a, b){ return strato(a) - strato(b); }).forEach(function(e){
      if (e.tipo === 'misura'){
        const ms = misura(e, posizioni, opz.selezionata === e.id);
        if (ms){
          gLinee.appendChild(trasparenza(ms.gruppo, e));
          gEtichette.appendChild(trasparenza(ms.etichetta, e));
        }
      } else if (e.tipo === 'scritta'){
        const sc = trasparenza(scritta(e, posizioni, opz.selezionata === e.id), e);
        if (sc) gScritte.appendChild(sc);
      } else if (e.tipo === 'evidenza'){
        const v = trasparenza(evidenza(e, posizioni, opz.selezionata === e.id), e);
        if (v) gEvidenze.appendChild(v);
      } else if (e.tipo === 'linea'){
        const l = trasparenza(linea(e, posizioni, opz.selezionata === e.id), e);
        if (l) gLinee.appendChild(l);
      } else if (e.tipo === 'zona'){
        gZone.appendChild(trasparenza(zona(e, opz.selezionata === e.id), e));
        if (e.etichetta) gEtichette.appendChild(trasparenza(etichettaZona(e), e));
      } else if (e.tipo === 'giocatore'){
        if (e.squadra === 'avversari' && opz.avversari === false) return;
        gPedine.appendChild(trasparenza(pedina(e, rosa.get(e.rif), opz.ruoli, opz.selezionata === e.id, opz.spessore, portatori.has(e.id), gestoDi(e)), e));
      } else if (e.tipo === 'attrezzo'){
        gPedine.appendChild(trasparenza(attrezzo(e, opz.selezionata === e.id), e));
      } else if (e.tipo === 'palla'){
        const b = palla(e, inMano.has(e.id));
        if (b) gPedine.appendChild(trasparenza(b, e));
      }
    });
  }

  /* ---- LA PALLA SOSPESA (9/12/2026) ----
   * Vince, tre volte: «la palla resta sospesa sempre». Era vero alla lettera:
   * la palla libera si disegnava SEMPRE a mezza altezza di figura, cioe'
   * all'altezza delle mani, ferma li' anche quando non la teneva nessuno.
   * Adesso ci sono due casi soli: o sta volando fra due mani - e allora
   * fa la parabola, che e' un passaggio - oppure sta per terra sul parquet.
   * «voloPalla» vale 0..1 durante il movimento fra due fasi, null nei fermi.
   * Sta su in cima al modulo, accanto a disegnaInPiedi che la legge: dentro
   * Campo non la vedeva (9/12, «voloPalla is not defined»). */

  function disegna(fase, precedente, squadra, opz){
    voloPalla = null;
    svuota(gOmbre); svuota(gFrecce); svuota(gPedine);
    const elementi = fase.elementi || [];

    if (precedente && opz.tracce !== false){
      const prima = new Map((precedente.elementi || []).map(function(e){ return [e.id, e]; }));

      elementi.forEach(function(e){
        const q = prima.get(e.id);
        if (!q) return;
        if (e.tipo === 'palla'){
          /* una freccia per ogni passaggio del giro */
          const punti = percorsoPalla(precedente, fase, e.id) || [q, e];
          for (let i = 0; i < punti.length - 1; i++){
            if (Math.hypot(punti[i+1].x - punti[i].x, punti[i+1].y - punti[i].y) < 1) continue;
            const f = frecciaPassaggio(punti[i], punti[i+1]); if (f) gFrecce.appendChild(f);
          }
          return;
        }
        if (Math.hypot(e.x - q.x, e.y - q.y) < 1) return;
        if (e.tipo === 'giocatore'){
          if (e.squadra === 'avversari' && opz.avversari === false) return;
          gOmbre.appendChild(ombra(q));
          /* nel basket la freccia dice l'azione: taglio, palleggio, blocco */
          const stile = BASKET && sport.azioneDi ? sport.azioneDi(e, precedente, fase) : null;
          const f = frecciaMovimento(q, e, e, stile); if (f) gFrecce.appendChild(f);
        }
      });
    }
    if (BASKET) blocchiDaFermi(fase, precedente, opz);
    if (BASKET && sport.poseDi) opz = Object.assign({}, opz, {gesti: sport.poseDi(precedente, fase)});
    disegnaElementi(elementi, squadra, opz);
    if (angolo) alzaPedine();
  }

  /* ---- il diagramma del basket ----
   * Le giocatrici dove sono ora (inizio) e i simboli di quello che faranno:
   * la freccia va fin dove arriveranno (fine). Il cerchio sul numero e' la
   * palla. E' il foglio del playbook: da qui il motore ricava la fase dopo. */
  function disegnaDiagramma(inizio, fine, squadra, opz){
    svuota(gOmbre); svuota(gFrecce); svuota(gPedine);
    if (fine){
      const dopo = new Map((fine.elementi || []).map(function(e){ return [e.id, e]; }));
      const centroDi = function(punto, fase, altra){
        /* un punto della palla: se sta alla spalla di una giocatrice, il suo centro */
        let chi = null;
        [fase, altra].forEach(function(f){
          if (chi || !f) return;
          (f.elementi || []).forEach(function(g){
            if (!chi && g.tipo === 'giocatore' && Math.hypot(punto.x - (g.x + 1.9), punto.y - (g.y - 1.9)) < .7) chi = g;
          });
        });
        return chi;
      };
      (inizio.elementi || []).forEach(function(e){
        if (e.tipo !== 'giocatore') return;
        if (e.squadra === 'avversari' && opz.avversari === false) return;
        const q = dopo.get(e.id);
        if (!q) return;
        const stile = sport.azioneDi ? sport.azioneDi(q, inizio, fine) : null;
        const colore0 = e.squadra === 'avversari' ? 'var(--avversario)' : 'var(--taglio)';
        const tipo0 = e.squadra === 'avversari' ? 'avv' : 'taglio';
        if (Array.isArray(q.passi) && q.passi.length){
          /* azioni in fila: ognuna parte da dove e' finita la precedente */
          let da = e;
          q.passi.forEach(function(s, j){
            const lungo = Math.hypot(s.x - da.x, s.y - da.y) >= 1;
            if (lungo){
              const f = frecciaSuPercorso([da].concat(s.via || [], [s]), colore0, tipo0, s.azione || 'taglio', j === 0 ? R + .5 : .3, .2);
              if (f) gFrecce.appendChild(f);
            } else if (s.azione === 'blocco'){
              gFrecce.appendChild(stanghettaBlocco(da, inizio));
            }
            da = s;
          });
          return;
        }
        if (Math.hypot(q.x - e.x, q.y - e.y) >= 1){
          const colore = e.squadra === 'avversari' ? 'var(--avversario)' : 'var(--taglio)';
          const percorso = [e].concat(q.via || [], [q]);
          const f = frecciaSuPercorso(percorso, colore, e.squadra === 'avversari' ? 'avv' : 'taglio', stile, R + .5, .2)
                 || frecciaSuPercorso(percorso, colore, e.squadra === 'avversari' ? 'avv' : 'taglio', stile, R * .5, 0);
          if (f) gFrecce.appendChild(f);
        }
      });
      /* i passaggi: da chi passa (dove si trova quando passa) a chi riceve */
      (fine.elementi || []).forEach(function(b){
        if (b.tipo !== 'palla') return;
        const punti = percorsoPalla(inizio, fine, b.id);
        if (!punti) return;
        const tappe = punti.map(function(p, i){
          const chi = i === 0 ? centroDi(p, inizio, null) : centroDi(p, fine, null);
          if (!chi) return {x: p.x, y: p.y, libero: true};
          const qui = dopo.get(chi.id) || chi;
          return {x: qui.x, y: qui.y, id: chi.id};
        });
        for (let i = 0; i < tappe.length - 1; i++){
          const a = tappe[i], c = tappe[i + 1];
          if (a.id && a.id === c.id) continue;      // palleggio: la palla resta a lei
          if (Math.hypot(c.x - a.x, c.y - a.y) < 1) continue;
          const tt = accorcia(a, c, a.libero ? .3 : R + .4, c.libero ? .6 : R + .6);
          if (!tt) continue;
          const pf = frecciaSuPercorso([{x: tt.x1, y: tt.y1}, {x: tt.x2, y: tt.y2}], 'var(--passaggio)', 'pass', 'passaggio', 0, 0);
          if (pf) gFrecce.appendChild(pf);
        }
      });
      /* i blocchi da ferma, girati verso la palla */
      blocchiDaFermi(fine, inizio, opz, inizio);
    }
    if (BASKET && sport.poseDi && fine) opz = Object.assign({}, opz, {gesti: sport.poseDi(inizio, fine)});
    else if (BASKET && opz.gestiPrima) opz = Object.assign({}, opz, {gesti: null});
    disegnaElementi(inizio.elementi || [], squadra, opz);
    if (angolo) alzaPedine();
  }

  /* la T del blocco portato da ferma, girata verso la palla */
  function stanghettaBlocco(p, fase){
    const palla = ((fase && fase.elementi) || []).find(function(e){ return e.tipo === 'palla'; });
    let ux = 0, uy = -1;
    if (palla){
      const dx = palla.x - p.x, dy = palla.y - p.y, d = Math.hypot(dx, dy);
      if (d > R){ ux = dx / d; uy = dy / d; }
    }
    const cx = p.x + ux * (R + 1), cy = p.y + uy * (R + 1), nx = -uy, ny = ux;
    return el('line', {x1:cx + nx * 1.7, y1:cy + ny * 1.7, x2:cx - nx * 1.7, y2:cy - ny * 1.7,
      stroke:'var(--blocco)', 'stroke-width':'.75', 'stroke-linecap':'round', 'class':'blocco-fermo'});
  }

  /* il blocco portato da ferma: la T davanti alla pedina, girata verso la palla */
  function blocchiDaFermi(fase, precedente, opz, doveSono){
    const elementi = fase.elementi || [];
    const palla = ((doveSono || fase).elementi || []).find(function(e){ return e.tipo === 'palla'; });
    const prima = new Map(((precedente && precedente.elementi) || []).map(function(e){ return [e.id, e]; }));
    elementi.forEach(function(e){
      if (e.tipo !== 'giocatore' || e.azione !== 'blocco') return;
      if (e.squadra === 'avversari' && opz.avversari === false) return;
      const q = prima.get(e.id);
      if (q && Math.hypot(e.x - q.x, e.y - q.y) >= 1) return;
      if (Array.isArray(e.passi) && e.passi.length) return;
      let ux = 0, uy = -1;
      if (palla){
        const dx = palla.x - e.x, dy = palla.y - e.y, d = Math.hypot(dx, dy);
        if (d > R){ ux = dx / d; uy = dy / d; }
      }
      const cx = e.x + ux * (R + 1), cy = e.y + uy * (R + 1), nx = -uy, ny = ux;
      const colore = 'var(--blocco)';
      gFrecce.appendChild(el('line', {x1:cx + nx * 1.7, y1:cy + ny * 1.7, x2:cx - nx * 1.7, y2:cy - ny * 1.7,
        stroke:colore, 'stroke-width':'.75', 'stroke-linecap':'round', 'class':'blocco-fermo'}));
    });
  }

  /* durante l'animazione: niente frecce ne' ombre, solo le pedine che scorrono */
  function disegnaFotogramma(f, squadra, opz, scia){
    svuota(gOmbre); svuota(gFrecce); svuota(gPedine);
    /* la scia dei passaggi, sbiadita: una per ogni passaggio del giro */
    const punti = scia && (scia.punti || (scia.da && scia.a ? [scia.da, scia.a] : null));
    if (punti){
      for (let i = 0; i < punti.length - 1; i++){
        const p = frecciaPassaggio(punti[i], punti[i+1]);
        if (p){ p.setAttribute('stroke-opacity', '.33'); gFrecce.appendChild(p); }
      }
    }
    voloPalla = scia && scia.avanzamento != null ? scia.avanzamento : null;
    /* il tipo di passaggio: si guarda se un difensore sta sulla strada */
    tipoVolo = 'teso';
    if (voloPalla != null && scia && scia.da && scia.a){
      const ax = scia.da.x, ay = scia.da.y, bx = scia.a.x, by = scia.a.y;
      const dx = bx - ax, dy = by - ay, len2 = dx * dx + dy * dy;
      if (len2 > .01){
        let dentro = 0, difianco = 0;
        (f.elementi || []).forEach(function(e){
          if (e.squadra !== 'avversari' || e.x == null) return;
          /* dove cade il difensore lungo la linea del passaggio (0..1) e
             quanto e' lontano da quella linea, in metri */
          const t = ((e.x - ax) * dx + (e.y - ay) * dy) / len2;
          if (t < .15 || t > .85) return;          // dietro o oltre: non c'entra
          const px = ax + dx * t, py = ay + dy * t;
          const d = Math.hypot(e.x - px, e.y - py);
          if (d <= 1.1) dentro++;                   // in mezzo: serve il lob
          else if (d <= 2.4) difianco++;            // di fianco: meglio a terra
        });
        tipoVolo = dentro ? 'lob' : (difianco ? 'terra' : 'teso');
      }
    }
    if (scia && (scia.gesti || scia.gestiPrima)) opz = Object.assign({}, opz,
      {gesti: scia.gesti, gestiPrima: scia.gestiPrima, avanzamento: scia.avanzamento});
    disegnaElementi(f.elementi || [], squadra, opz);
    if (angolo) alzaPedine();
  }

  /* da pixel dello schermo a metri di campo */
  function inMetri(evt){
    const t = (evt.touches && evt.touches[0]) || (evt.changedTouches && evt.changedTouches[0]) || evt;
    if (angolo && svg.parentElement && svg.parentElement.classList.contains('palco')){
      /* il punto del prato sotto il puntatore, col campo inclinato */
      const w = svg.clientWidth, h = svg.clientHeight;
      const r = svg.parentElement.getBoundingClientRect();
      const piano = pianoDaSchermo(t.clientX - (r.left + r.width/2), t.clientY - (r.top + h/2), w, angolo, giroVista);
      return riquadroInMetri(piano.x + w/2, piano.y + h/2, w, h);
    }
    const p = svg.createSVGPoint();
    p.x = t.clientX; p.y = t.clientY;
    const m = svg.getScreenCTM();
    if (!m) return null;
    return p.matrixTransform(m.inverse());
  }

  return {svg, disegna, disegnaFotogramma, inMetri, anteprima, impostaCampo, impostaProspettiva, giraScritte,
          angolo: function(){ return angolo; }, giroVista: function(){ return giroVista; },
          limiti: function(){ return limiti; }, pedine: gPedine,
          pedineInPiedi: pedineInPiedi, alzaPedine: alzaPedine, mostraPiatte: mostraPiatte,
          mostraAmbiente: mostraAmbiente,
          disegnaDiagramma: disegnaDiagramma};
}

return { DISTANZA_CAMERA, proiettaPiano, pianoDaSchermo, angoliInVista, FIGURA, disegnaSpessore, cimaInVista, disegnaInPiedi, Campo };
})();
/* ---- src/renderer/ui/trascina.js ---- */
const __vdm_src_renderer_ui_trascina_js = (function(){
/* Tutto quello che si fa col mouse (o col dito) sul campo.
 *  - una pedina (giocatore o palla): si trascina
 *  - una zona: si trascina tutta, oppure con un clic si seleziona
 *  - la maniglia di una zona selezionata: la ridimensiona
 *  - col bottone "Zona" attivo, trascinando sul campo si disegna una zona nuova
 *  - un clic sul campo vuoto toglie la selezione
 * Ascoltatori sul documento: l'oggetto segue il puntatore anche quando ne esce. */
function abilitaTrascinamento(campo, sport, opzioni){
  const alRilascio = opzioni.alRilascio;
  const zona = opzioni.zona || {};
  const giocatoreCliccato = opzioni.giocatoreCliccato || function(){};
  const scritta = opzioni.scritta || {};
  const misura = opzioni.misura || {};

  /* il capo di una misura: sul giocatore gli si attacca, altrove e' un punto */
  function giocatoreSotto(e){
    const t = (e && e.changedTouches && e.changedTouches[0]) || e;
    if (!t || typeof t.clientX !== 'number') return null;
    const n = document.elementFromPoint(t.clientX, t.clientY);
    const g = n && n.closest ? n.closest('.pedina') : null;
    return eGiocatore(g) ? g : null;
  }
  function posizioneDi(g){
    const v = (g.getAttribute('transform') || '').replace('translate(', '').replace(')', '').split(',').map(Number);
    return {x: v[0], y: v[1]};
  }
  const seleziona = opzioni.seleziona || function(){};
  const modo = opzioni.modo || function(){ return 'normale'; };
  const L = sport.CAMPO.lunghezza, W = sport.CAMPO.larghezza, R = sport.CAMPO.raggioGiocatore;
  const MINIMO = 2;   // metri: una zona piu' piccola non si vede e non si prende
  let stato = null;

  /* i limiti sono quelli del campo che si vede: intero o area ridotta con margine */
  const lim = function(){
    return (campo.limiti && campo.limiti()) || {minX: -R, minY: -R, maxX: L + R, maxY: W + R};
  };
  const dentroX = function(x){ const l = lim(); return Math.max(l.minX, Math.min(l.maxX, x)); };
  const dentroY = function(y){ const l = lim(); return Math.max(l.minY, Math.min(l.maxY, y)); };
  /* un giocatore vero: le linee, le evidenze e le misure non si attaccano a
     palla e attrezzi */
  const eGiocatore = function(g){
    return !!g && g.classList.contains('pedina') && g.dataset.lato !== 'palla' && g.dataset.lato !== 'attrezzo';
  };

  function rettangolo(x0, y0, x1, y1){
    x0 = dentroX(x0); x1 = dentroX(x1); y0 = dentroY(y0); y1 = dentroY(y1);
    return {x: Math.min(x0, x1), y: Math.min(y0, y1), w: Math.abs(x1 - x0), h: Math.abs(y1 - y0)};
  }

  function muovi(e){
    if (!stato) return;
    const q = campo.inMetri(e);
    if (!q) return;
    if (e.cancelable) e.preventDefault();
    const dx = q.x - stato.x0, dy = q.y - stato.y0;
    if (Math.hypot(dx, dy) > 0.25) stato.mosso = true;

    if (stato.tipo === 'pedina'){
      stato.x = dentroX(q.x + stato.ox); stato.y = dentroY(q.y + stato.oy);
      stato.g.setAttribute('transform', 'translate(' + stato.x + ',' + stato.y + ')');
      if (campo.alzaPedine && campo.angolo && campo.angolo()) campo.alzaPedine();
    } else if (stato.tipo === 'zona'){
      stato.x = stato.ex + dx; stato.y = stato.ey + dy;
      stato.g.setAttribute('transform', 'translate(' + dx + ',' + dy + ')');
    } else if (stato.tipo === 'maniglia'){
      stato.w = Math.max(MINIMO, dentroX(stato.ex + stato.ew + dx) - stato.ex);
      stato.h = Math.max(MINIMO, dentroY(stato.ey + stato.eh + dy) - stato.ey);
      campo.anteprima({x: stato.ex, y: stato.ey, w: stato.w, h: stato.h});
    } else if (stato.tipo === 'nuova'){
      stato.r = rettangolo(stato.x0, stato.y0, q.x, q.y);
      campo.anteprima(stato.r);
    } else if (stato.tipo === 'misura-nuova'){
      stato.a = {x: dentroX(q.x), y: dentroY(q.y)};
      campo.anteprima({misura: [stato.da, stato.a]});
    } else if (stato.tipo === 'capo'){
      stato.a = {x: dentroX(q.x), y: dentroY(q.y)};
      campo.anteprima({misura: [stato.altro, stato.a]});
    }
  }

  function stacca(){
    document.removeEventListener('mousemove', muovi, true);
    document.removeEventListener('mouseup', fine, true);
    document.removeEventListener('touchmove', muovi, {capture:true, passive:false});
    document.removeEventListener('touchend', fine, true);
    document.removeEventListener('touchcancel', fine, true);
  }

  function fine(evento){
    if (!stato) return;
    const s = stato; stato = null;
    if (s.g) s.g.classList.remove('trascino');
    stacca();
    campo.anteprima(null);

    if (s.tipo === 'pedina'){
      if (s.mosso) alRilascio(s.id, s.x, s.y);
      else seleziona(s.id);
    } else if (s.tipo === 'zona'){
      if (s.mosso && zona.sposta) zona.sposta(s.id, s.x, s.y);
      else seleziona(s.id);
    } else if (s.tipo === 'linea'){
      seleziona(s.id);
    } else if (s.tipo === 'maniglia'){
      if (s.mosso && zona.ridimensiona) zona.ridimensiona(s.id, s.w, s.h);
    } else if (s.tipo === 'nuova'){
      if (s.mosso && s.r && s.r.w >= MINIMO && s.r.h >= MINIMO && zona.crea) zona.crea(s.r.x, s.r.y, s.r.w, s.r.h);
    } else if (s.tipo === 'misura-nuova'){
      if (s.mosso && s.a && misura.crea){
        const sotto = giocatoreSotto(evento);
        const arrivo = sotto ? Object.assign({giocatore: sotto.dataset.id}, posizioneDi(sotto)) : s.a;
        if (Math.hypot(arrivo.x - s.da.x, arrivo.y - s.da.y) >= 1) misura.crea(s.da, arrivo);
      }
    } else if (s.tipo === 'capo'){
      if (s.mosso && s.a && misura.spostaCapo){
        const sotto = giocatoreSotto(evento);
        misura.spostaCapo(s.id, s.capo, sotto ? {giocatore: sotto.dataset.id} : {x: s.a.x, y: s.a.y});
      }
    } else if (s.tipo === 'vuoto'){
      seleziona(null);
    }
  }

  function inizio(e){
    const q = campo.inMetri(e);
    if (!q) return;
    const bersaglio = e.target.closest ? e.target.closest('.maniglia-capo, .maniglia, .scritta, .pedina, .misura, .evidenza, .linea, .zona') : null;
    const base = {x0: q.x, y0: q.y, mosso: false};

    /* strumenti che disegnano clic dopo clic (le frecce del basket): il clic
       e' loro, niente si trascina */
    if (opzioni.clic && opzioni.clic({x: dentroX(q.x), y: dentroY(q.y)}, eGiocatore(bersaglio) ? bersaglio.dataset.id : null, e)){
      if (e.cancelable) e.preventDefault();
      return;
    }

    /* disegnando una linea o scegliendo chi evidenziare si cliccano solo i
       giocatori, niente si trascina */
    if (modo() === 'linea' || modo() === 'evidenza' || modo() === 'passaggio' || modo() === 'tiro' || modo() === 'palla' || modo() === 'gomma'){
      if (e.cancelable) e.preventDefault();
      if (eGiocatore(bersaglio)) giocatoreCliccato(bersaglio.dataset.id);
      return;
    }

    /* posare giocatori e attrezzi: un clic, un oggetto, e si resta in questa modalita' */
    if (modo() === 'posa'){
      if (e.cancelable) e.preventDefault();
      if (opzioni.posa) opzioni.posa(dentroX(q.x), dentroY(q.y));
      return;
    }

    /* scritta nuova: sul giocatore gli si attacca sopra, altrove resta in quel punto */
    if (modo() === 'scritta'){
      if (e.cancelable) e.preventDefault();
      if (!scritta.crea) return;
      if (eGiocatore(bersaglio)){
        scritta.crea({giocatore: bersaglio.dataset.id});
      } else {
        scritta.crea({x: dentroX(q.x), y: dentroY(q.y)});
      }
      return;
    }

    if (modo() === 'misura'){
      const g = eGiocatore(bersaglio) ? bersaglio : null;
      const da = g ? Object.assign({giocatore: g.dataset.id}, posizioneDi(g)) : {x: dentroX(q.x), y: dentroY(q.y)};
      stato = Object.assign(base, {tipo: 'misura-nuova', da: da});
    } else if (bersaglio && bersaglio.classList.contains('maniglia-capo')){
      stato = Object.assign(base, {tipo: 'capo', id: bersaglio.dataset.id, capo: +bersaglio.dataset.capo,
        altro: {x: +bersaglio.dataset.ax, y: +bersaglio.dataset.ay}});
    } else if (modo() === 'zona'){
      stato = Object.assign(base, {tipo: 'nuova'});
    } else if (!bersaglio){
      stato = Object.assign(base, {tipo: 'vuoto'});
    } else if (bersaglio.classList.contains('maniglia')){
      const z = bersaglio.closest('.zona');
      stato = Object.assign(base, {tipo: 'maniglia', id: bersaglio.dataset.id,
        ex: +z.dataset.x, ey: +z.dataset.y, ew: +z.dataset.w, eh: +z.dataset.h,
        w: +z.dataset.w, h: +z.dataset.h});
    } else if (bersaglio.classList.contains('scritta') && bersaglio.dataset.attaccata === '1'){
      /* attaccata a un giocatore: segue lui, si puo' solo selezionare */
      stato = Object.assign(base, {tipo: 'linea', id: bersaglio.dataset.id});
    } else if (bersaglio.classList.contains('linea') || bersaglio.classList.contains('evidenza') || bersaglio.classList.contains('misura')){
      stato = Object.assign(base, {tipo: 'linea', id: bersaglio.dataset.id});
    } else if (bersaglio.classList.contains('pedina')){
      /* presa per il corpo di una pedina in piedi (3D): resta dove la si e'
         presa; sul campo piatto invece la pedina va sotto il puntatore */
      const dove = posizioneDi(bersaglio), inPiedi = !!e.__rilanciato;
      stato = Object.assign(base, {tipo: 'pedina', id: bersaglio.dataset.id, g: bersaglio, x: q.x, y: q.y,
                                   ox: inPiedi ? dove.x - q.x : 0, oy: inPiedi ? dove.y - q.y : 0});
      bersaglio.classList.add('trascino');
    } else {
      stato = Object.assign(base, {tipo: 'zona', id: bersaglio.dataset.id, g: bersaglio,
        ex: +bersaglio.dataset.x, ey: +bersaglio.dataset.y,
        x: +bersaglio.dataset.x, y: +bersaglio.dataset.y});
      bersaglio.classList.add('trascino');
    }

    if (e.cancelable) e.preventDefault();
    document.addEventListener('mousemove', muovi, true);
    document.addEventListener('mouseup', fine, true);
    document.addEventListener('touchmove', muovi, {capture:true, passive:false});
    document.addEventListener('touchend', fine, true);
    document.addEventListener('touchcancel', fine, true);
  }

  campo.svg.addEventListener('mousedown', inizio);
  campo.svg.addEventListener('touchstart', inizio, {passive:false});

  return {
    /* la palla lasciata vicino a un giocatore gli si aggancia alla spalla */
    agganciaPalla: function(fase, x, y){
      let vicino = null, minima = Infinity;
      (fase.elementi || []).forEach(function(p){
        if (p.tipo !== 'giocatore') return;
        const d = Math.hypot(p.x - x, p.y - y);
        if (d < minima){ minima = d; vicino = p; }
      });
      if (vicino && minima < R * 2.6) return {x: vicino.x + 1.9, y: vicino.y - 1.9};
      return {x, y};
    }
  };
}

return { abilitaTrascinamento };
})();
/* ---- src/renderer/core/lingua.js ---- */
const __vdm_src_renderer_core_lingua_js = (function(){
/* Le scritte del motore in piu' lingue.
 *
 * Il motore nasce in italiano: le chiavi SONO le frasi italiane, cosi' il
 * codice resta leggibile e dove non c'e' traduzione si vede l'italiano
 * (Italbasket, VDM Soccer Coach). Chi lo ospita (VDM Basketball Coach)
 * sceglie la lingua e passa i dizionari: se manca una frase nella lingua
 * scelta si prende l'inglese, come fa l'app. {nome} nelle frasi = un valore. */

let lingua = 'it';
let dizionari = {};

function impostaLingua(nuova, nuoviDizionari){
  lingua = nuova || 'it';
  if (nuoviDizionari) dizionari = nuoviDizionari;
}
function linguaAttuale(){ return lingua; }

function T(frase, valori){
  let s = frase;
  if (lingua !== 'it'){
    const d = dizionari[lingua] || {}, en = dizionari.en || {};
    if (d[frase] != null) s = d[frase];
    else if (en[frase] != null) s = en[frase];
  }
  if (valori) Object.keys(valori).forEach(function(k){ s = s.split('{' + k + '}').join(valori[k]); });
  return s;
}

/* Tradurre un pezzo di pagina scritto in italiano (la lavagna): i testi, i
 * title/placeholder, e gli elementi con data-tr-html (paragrafi con dentro
 * del grassetto) tutti interi. L'italiano di partenza si ricorda, cosi' si
 * puo' cambiare lingua quante volte si vuole. */
const originali = new WeakMap();
function traduciPagina(radice){
  if (!radice) return;
  radice.querySelectorAll('[data-tr-html]').forEach(function(el){
    if (!el.hasAttribute('data-tr-orig')) el.setAttribute('data-tr-orig', el.innerHTML.replace(/\s+/g, ' ').trim());
    el.innerHTML = T(el.getAttribute('data-tr-orig'));
  });
  const cammina = document.createTreeWalker(radice, NodeFilter.SHOW_TEXT, {
    acceptNode: function(n){
      return n.parentElement && n.parentElement.closest('[data-tr-html], script, style, svg, .vl-campo, .vl-anteprima') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
    }
  });
  const nodi = [];
  while (cammina.nextNode()) nodi.push(cammina.currentNode);
  nodi.forEach(function(n){
    if (!originali.has(n)){
      const t = n.nodeValue;
      if (!/[A-Za-zÀ-ú]{2}/.test(t)) return;
      originali.set(n, t);
    }
    const t = originali.get(n);
    if (t == null) return;
    const dentro = t.trim(), prima = t.slice(0, t.indexOf(dentro)), dopo = t.slice(t.indexOf(dentro) + dentro.length);
    n.nodeValue = prima + T(dentro.replace(/\s+/g, ' ')) + dopo;
  });
  ['title', 'placeholder', 'aria-label'].forEach(function(a){
    radice.querySelectorAll('[' + a + ']').forEach(function(el){
      if (el.closest('.vl-campo, .vl-anteprima')) return;
      const chiave = 'data-tr-' + a;
      if (!el.hasAttribute(chiave)) el.setAttribute(chiave, el.getAttribute(a));
      el.setAttribute(a, T(el.getAttribute(chiave)));
    });
  });
}

/* I nomi che il motore da' da solo ai tempi (Partenza, Tempo 2, Tiro...)
 * restano salvati in italiano nel gioco: si mostrano nella lingua scelta.
 * Un nome scritto a mano dal coach non si tocca. */
function nomeFase(nome){
  if (lingua === 'it' || typeof nome !== 'string') return nome;
  if (nome === 'Partenza' || nome === 'Tiro') return T(nome);
  const m = /^(?:Tempo|Fase) (\d+)$/.exec(nome);
  return m ? T('Tempo {n}', {n: m[1]}) : nome;
}

return { impostaLingua, linguaAttuale, T, traduciPagina, nomeFase };
})();
/* ---- src/renderer/ui/esportaVideo.js ---- */
const __vdm_src_renderer_ui_esportaVideo_js = (function(){
/* Il diagramma animato come filmato .mp4: da mandare nel gruppo WhatsApp o
 * da far vedere su un telefono.
 *
 * Stesso motore del basket: WebCodecs comprime i fotogrammi in H.264,
 * mp4-muxer li impacchetta. Il disegno e' quello della schermata (ui/campo.js):
 * ogni fotogramma e' il campo SVG trasformato in immagine, cosi' il video e'
 * identico a quello che l'allenatore vede mentre lo costruisce.
 *
 * Niente GIF, di proposito: su WhatsApp e sui telefoni un .mp4 pesa un decimo,
 * si vede meglio e parte da solo. */
const { interpola } = __vdm_src_renderer_core_animazione_js;
const { Campo, proiettaPiano, angoliInVista, disegnaInPiedi, disegnaSpessore, cimaInVista } = __vdm_src_renderer_ui_campo_js;
const { haCartello, durataCartello, percorsoPalla } = __vdm_src_renderer_core_modello_js;
const { T, nomeFase } = __vdm_src_renderer_core_lingua_js;

/* ---- LA MISURA DEL FILMATO (9/12) ----
 * Vince: «il file che esce, il campo all'interno puoi farlo piu' grande»,
 * «farlo leggermente piu' grande significa aumentare il livello di
 * dettaglio». Il disegno resta pensato su 1280x720 - le misure dei
 * caratteri e dei margini qui sotto sono quelle - ma la tela e' 1,5 volte
 * piu' grande e tutto si disegna dentro una scala: stesso impaginato,
 * 1920x1080 veri. Il vecchio avc1.42001f (Baseline 3.1) si fermava a
 * 720p: adesso High 4.0, che aprono WhatsApp, iPhone, Windows e il Mac. */
const W = 1280, H = 720;          // il foglio su cui si ragiona
const SCALA = 1.5;                // ... e quante volte si disegna piu' grande
const FPS = 30;
const BANDA = 84;                 // la striscia in basso con nome e fase
const CODEC = 'avc1.640028';      // H.264 High 4.0: fino a 1920x1080
/* 20/12, Vince: «la qualita' di ora e' scadente». A 8 Mbit le tavole del
   parquet e la gente in tribuna si impastavano nei dettagli fini: sono
   proprio le trame che costano. 14 Mbit su 1080p30 e' qualita' da sito. */
const BITRATE = 14000000;
/* ---- IL PUSH-IN (20/12/2026) ----
   Due analisi, la stessa frase: la camera resta inchiodata per tutta la
   clip mentre loro entrano nell'azione. Si disegna piu' grande di quel
   che si incide (SCALA_DIS contro SCALA): cosi' la finestra puo'
   stringersi fino a un quarto senza inventare pixel, e il video esce
   comunque 1920x1080 — nessun codec da cambiare. */
const SCALA_DIS = SCALA * 1.28;
const DW = Math.round(W * SCALA_DIS), DH = Math.round(H * SCALA_DIS);
const VW = Math.round(W * SCALA), VH = Math.round(H * SCALA);

/* Le pause: chi guarda deve avere il tempo di capire da dove si parte, e di
 * leggere le frecce di ogni fase prima che parta la successiva. Secondi. */
const FERMO_INIZIO = 1.0, FERMO_FASE = 0.9, FERMO_FINE = 1.8;

const VARIABILI = ['--erba', '--riga', '--contorno', '--casa', '--avversario', '--palla', '--passaggio', '--palleggio', '--blocco', '--taglio', '--numero'];
const CARATTERE = '-apple-system,"Helvetica Neue","Segoe UI",Arial,sans-serif';

async function videoSupportato(){
  if (typeof VideoEncoder === 'undefined' || typeof Mp4Muxer === 'undefined') return false;
  try {
    const r = await VideoEncoder.isConfigSupported({
      codec: CODEC, width: VW, height: VH, bitrate: BITRATE, framerate: FPS, avc: {format: 'avc'}
    });
    return !!(r && r.supported);
  } catch (e) { return false; }
}

/* ---- IL PALAZZETTO NEL VIDEO (Vince, 8/12: «si, gli spalti») ----
 * Sulla schermata gli spalti, le luci e il pavimento della sala sono lo
 * sfondo CSS di .vl-cornice.in-prospettiva: una pila di gradienti dietro
 * al campo. Nel video non c'e' nessuna pagina, c'e' una tela, e la tela
 * il CSS non lo legge.
 * Provato prima a rasterizzare il CSS vero (un foreignObject dentro
 * un'immagine SVG): in Electron quell'immagine SPORCA la tela
 * ("canvas has been tainted by cross-origin data") e il video non si
 * potrebbe piu' incidere. Quindi gli stessi gradienti si ridisegnano qui
 * a mano, con le stesse misure in percentuale del foglio di stile.
 * SE LI' CAMBIANO, VANNO CAMBIATI ANCHE QUI. */
function palazzetto(ctx, W, A){
  /* il CSS non mette uno strato a tot dal bordo: la percentuale e' la
   * frazione dello spazio che AVANZA (background-position in percentuale) */
  const posY = function(pct, alta){ return pct * (A - alta); };

  const bande = function(x0, y0, larga, alta, periodo, fette){
    ctx.save();
    ctx.beginPath(); ctx.rect(x0, y0, larga, alta); ctx.clip();
    for (let x = x0; x < x0 + larga; x += periodo){
      fette.forEach(function(f){
        ctx.fillStyle = f[2];
        ctx.fillRect(x + periodo * f[0], y0, periodo * (f[1] - f[0]) + .5, alta);
      });
    }
    ctx.restore();
  };

  /* 1. IL FONDO: dal buio del soffitto al pavimento caldo della sala */
  const base = ctx.createLinearGradient(0, 0, 0, A);
  /* ---- IL PAVIMENTO DEL PALAZZETTO (20/12/2026) ----
     Vince, due volte: «c'e' un pavimento del cazzo», «il pavimento...».
     Sotto le tribune c'era una distesa marrone-oliva chiara (#4A4133 →
     #554A39) che prendeva un quarto del fotogramma e tirava l'occhio
     fuori dal campo. Nei palazzetti veri, e nei video di riferimento,
     fuori dal parquet c'e' il buio: il parquet e la gente sono accesi,
     il resto no. Stessa scala di prima, portata su un grigio azzurro
     scuro, con appena un velo di caldo dove battono le luci. */
  [[0,'#06080C'],[.044,'#0A0E15'],[.07,'#0E131C'],[.094,'#12161F'],[.208,'#12161F'],
   [.21,'#2E3545'],[.224,'#3A4254'],[.236,'#171A21'],[.34,'#141821'],[.52,'#13171F'],
   [.72,'#151A23'],[.88,'#11151C'],[1,'#0C0F15']].forEach(function(f){ base.addColorStop(f[0], f[1]); });
  ctx.fillStyle = base; ctx.fillRect(0, 0, W, A);

  /* 2. IL CHIARORE che scende dalle luci sul pavimento */
  ctx.save();
  ctx.translate(W * .5, A * .86); ctx.scale(W * 1.5, A * 1.2);
  const ch = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
  ch.addColorStop(0, 'rgba(255,240,214,.12)');
  ch.addColorStop(.38, 'rgba(255,240,214,.03)');
  ch.addColorStop(.66, 'rgba(255,240,214,0)');
  ctx.fillStyle = ch;
  ctx.fillRect(-W / (W * 1.5), -(A * .86) / (A * 1.2), 2, 2);
  ctx.restore();

  /* 3. LE FILE DI SEGGIOLINI, dalla piu' lontana alla piu' vicina:
   *    salendo si rimpiccioliscono, ed e' quello che fa la distanza */
  [[.096, .021, .008, .013, .016, '#212733', '#262D3B', '#191E27'],
   [.119, .024, .010, .016, .019, '#242B38', '#2A3243', '#1A2029'],
   [.145, .027, .012, .0195, .023, '#28303F', '#2F384B', '#1C2230'],
   [.174, .031, .015, .024, .028, '#2B3346', '#333C52', '#1E2534']].forEach(function(f){
    const alta = f[1] * A, y = posY(f[0], alta), periodo = f[4] * W;
    bande(0, y, W, alta, periodo,
      [[0, f[2] / f[4], f[5]], [f[2] / f[4], f[3] / f[4], f[6]], [f[3] / f[4], 1, f[7]]]);
  });

  /* 4. LE RIGHE SCURE in mezzo alle file (le scalinate) */
  const yR = posY(.094, A * .114);
  ctx.save();
  ctx.beginPath(); ctx.rect(0, yR, W, A * .114); ctx.clip();
  ctx.fillStyle = 'rgba(0,0,0,.22)';
  for (let y = yR; y < yR + A * .114; y += 11) ctx.fillRect(0, y, W, 1);
  ctx.restore();

  /* 5. LE DUE TRIBUNE DI FIANCO: le file girano l'angolo, in diagonale */
  [[104, 0], [76, W - W * .13]].forEach(function(t){
    const larga = W * .13, alta = A * .124, y = posY(.09, alta), x = t[1];
    const giro = Math.atan2(-Math.cos(t[0] * Math.PI / 180), Math.sin(t[0] * Math.PI / 180));
    ctx.save();
    ctx.beginPath(); ctx.rect(x, y, larga, alta); ctx.clip();
    ctx.translate(x + larga / 2, y + alta / 2);
    ctx.rotate(giro);
    const raggio = Math.ceil(Math.sqrt(larga * larga + alta * alta));
    for (let u = -raggio; u < raggio; u += 11){
      ctx.fillStyle = '#2B3346'; ctx.fillRect(u, -raggio, 5, raggio * 2);
      ctx.fillStyle = '#333C52'; ctx.fillRect(u + 5, -raggio, 4, raggio * 2);
      ctx.fillStyle = '#1E2534'; ctx.fillRect(u + 9, -raggio, 2, raggio * 2);
    }
    ctx.restore();
  });

  /* 6. LE LUCI: un chiarore sfocato, non barre accese (::before) */
  const hL = Math.round(A * .34);
  const tL = document.createElement('canvas'); tL.width = W; tL.height = hL;
  const cL = tL.getContext('2d');
  const per = W * .24;
  for (let x = 0; x < W; x += per){
    const g = cL.createLinearGradient(x, 0, x + per, 0);
    g.addColorStop(0, 'rgba(255,244,216,0)');
    g.addColorStop(.09 / .24, 'rgba(255,244,216,0)');
    g.addColorStop(.105 / .24, 'rgba(255,244,216,.11)');
    g.addColorStop(.135 / .24, 'rgba(255,244,216,.11)');
    g.addColorStop(.15 / .24, 'rgba(255,244,216,0)');
    g.addColorStop(1, 'rgba(255,244,216,0)');
    cL.fillStyle = g; cL.fillRect(x, 0, per + 1, hL);
  }
  cL.save();
  cL.translate(W * .5, hL * 1.12); cL.scale(W * 1.2, hL * .9);
  const gl2 = cL.createRadialGradient(0, 0, 0, 0, 0, 1);
  gl2.addColorStop(0, 'rgba(255,243,219,.28)');
  gl2.addColorStop(.42, 'rgba(255,243,219,.09)');
  gl2.addColorStop(.72, 'rgba(255,243,219,0)');
  cL.fillStyle = gl2;
  cL.fillRect(-.5, -1.3, 2, 2.6);
  cL.restore();
  ctx.save(); ctx.filter = 'blur(15px)'; ctx.drawImage(tL, 0, 0); ctx.restore();

  /* 7. LA FILA DI FARI accesa in alto (::after) */
  const hF = Math.max(2, Math.round(A * .008));
  const tF = document.createElement('canvas'); tF.width = W; tF.height = hF;
  const cF = tF.getContext('2d');
  for (let x = 0; x < W; x += per){
    const g = cF.createLinearGradient(x, 0, x + per, 0);
    g.addColorStop(0, 'rgba(246,250,255,0)');
    g.addColorStop(.094 / .24, 'rgba(246,250,255,0)');
    g.addColorStop(.104 / .24, 'rgba(246,250,255,.7)');
    g.addColorStop(.132 / .24, 'rgba(246,250,255,.7)');
    g.addColorStop(.142 / .24, 'rgba(246,250,255,0)');
    g.addColorStop(1, 'rgba(246,250,255,0)');
    cF.fillStyle = g; cF.fillRect(x, 0, per + 1, hF);
  }
  ctx.save();
  ctx.filter = 'blur(.7px) drop-shadow(0 3px 14px rgba(226,238,255,.45))';
  ctx.drawImage(tF, 0, Math.round(A * .016));
  ctx.restore();
}

async function esportaVideo(o){
  const sport = o.sport, squadra = o.squadra, es = o.esercitazione;
  /* la vista dell'esercitazione: dall'alto, oppure campo inclinato */
  const gradi = (es.vista && es.vista.angolo) || 0;
  const giro = gradi > 0 ? ((es.vista && es.vista.giro) || 0) : 0;
  /* ---- LA TELECAMERA SI MUOVE (20/12/2026) ----
     Vince: «cambio angolo e altezza». Il video era una fotografia che si
     animava: stessa inquadratura dal primo all'ultimo fotogramma. Adesso
     durante il video la telecamera scivola di lato e scende un po', piano,
     con partenza e arrivo morbidi. La geometria della piega si ricalcola a
     ogni fotogramma (sono quattro vertici: non costa niente), mentre il
     riquadro e' calcolato sul caso peggiore, cosi' il campo ci sta sempre. */
  /* 20/12, Vince: «dal centro campo verso il canestro, e il campo non e'
     in pendenza: il campo resta sempre piano ed orizzontale». La
     carrellata non gira piu' di lato (girare inclina le linee del campo e
     lo fa sembrare storto): si muove solo l'altezza della telecamera, che
     resta in asse dietro il centrocampo. */
  /* 20/12, Vince: «le tribune sembrano non solide, come dei fotogrammi
     che saltano». Finche' non e' stabile, la telecamera sta ferma. */
  const MOSSA = {lato: 0, alza: 0};
  /* quanto si stringe l'inquadratura, e di quanto il centro va verso il
     canestro (in frazione dell'altezza del riquadro) */
  const ZOOM = gradi > 0 ? 1.34 : 1, VERSO_CANESTRO = .17;
  let gradiOra = gradi + MOSSA.alza, giroOra = giro - MOSSA.lato;
  const opzioni = Object.assign({}, o.opzioni || {}, {spessore: gradi > 0, selezionata: null});
  const avanzamento = o.avanzamento || function(){};
  const passaggio = Math.max(0.3, (o.durataPassaggio || 2600) / 1000);

  if (es.fasi.length < 2) throw new Error(T('Servono almeno due fasi per fare un video.'));
  if (!(await videoSupportato())) throw new Error(T('Questo computer non riesce a creare video H.264.'));

  /* ---- il campo fuori schermo, disegnato dallo stesso codice della schermata ---- */
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  const campo = Campo(svg, sport);
  campo.impostaCampo(es.campo);
  if (campo.giraScritte) campo.giraScritte(giro);

  /* Un'immagine SVG non vede le variabili CSS della pagina: i colori si
   * risolvono qui e si scrivono dentro. */
  const stile = getComputedStyle(document.documentElement);
  const colori = {};
  VARIABILI.forEach(function(v){ colori[v] = stile.getPropertyValue(v).trim(); });

  const altezzaCampo = H - BANDA;
  const vb = svg.getAttribute('viewBox').split(/\s+/).map(Number);
  const scala = Math.min(W / vb[2], altezzaCampo / vb[3]);
  let pw = Math.round(vb[2] * scala), ph = Math.round(vb[3] * scala);
  const px = Math.round((W - pw) / 2), py = Math.round((altezzaCampo - ph) / 2);

  /* ---- campo inclinato: la stessa geometria dell'editor ----
     si calcola quanto grande deve essere il campo piatto perche', una volta
     inclinato, stia tutto nel riquadro; l'immagine piatta si disegna piu'
     grande del necessario, cosi' dopo la piega resta nitida */
  let piega = null;
  if (gradi > 0){
    const lato = function(w, h, g, gi){
      if (g == null) { g = gradi; gi = giro; }
      const a = angoliInVista(w, h, g, gi).angoli;
      const xs = a.map(function(p){ return p.x; }), ys = a.map(function(p){ return p.y; });
      /* sopra il bordo lontano ci vuole posto per le figure in piedi (nel
         basket anche per il canestro, alto 3,95 m); sotto, per lo spessore */
      const riquadro = {x: vb[0], y: vb[1], width: vb[2], height: vb[3]};
      const alto = Math.min(Math.min.apply(null, ys), cimaInVista(w, h, g, gi, riquadro, sport)) - w * .01;
      const basso = Math.max.apply(null, ys) + w * .03;
      return {largo: 2 * Math.max.apply(null, xs.map(Math.abs)), alto: basso - alto, centro: (alto + basso) / 2};
    };
    /* il campo deve starci anche agli estremi della carrellata: si prende
       la vista piu' ingombrante fra inizio, meta' e fine */
    const viste = [[gradi + MOSSA.alza, giro - MOSSA.lato], [gradi, giro],
                   [gradi - MOSSA.alza, giro + MOSSA.lato]];
    const prove = viste.map(function(v){ return lato(vb[2], vb[3], v[0], v[1]); });
    /* ---- IL CAMPO ERA TROPPO PICCOLO (20/12/2026) ----
       Vince: «forse il campo sembra troppo piccolo». Prendendo per buono
       l'ingombro della vista piu' larga, il campo si rimpiccioliva per
       tutto il video per colpa di due istanti. Adesso si sta a meta'
       strada fra la vista di mezzo e quella piu' larga: agli estremi il
       bordo arriva al filo, e per il resto del video il campo e' grande. */
    const mezzo = prove[1], largoMax = Math.max.apply(null, prove.map(function(q){ return q.largo; })),
          altoMax = Math.max.apply(null, prove.map(function(q){ return q.alto; }));
    const prova = {largo: (mezzo.largo + largoMax) / 2,
                   alto: (mezzo.alto + altoMax) / 2,
                   centro: prove.reduce(function(a, q){ return a + q.centro; }, 0) / prove.length};
    /* ---- L'INQUADRATURA SI STRINGE (20/12/2026) ----
       Vince, guardando HoopArc e HoopScholar: «dobbiamo fare video
       all'altezza di questi», «maggiori dettagli». Loro non fanno stare
       tutto il campo dentro lo schermo: lo TAGLIANO, e riempiono
       l'inquadratura con la meta' dove si gioca. Cosi' le figure sono
       grandi e si vedono i dettagli. Qui: si calcola il riquadro come
       prima, poi lo si ingrandisce di ZOOM e si sposta il centro verso
       il canestro; quello che esce dai bordi, esce. */
    const f = Math.min(W * 0.999 / prova.largo, altezzaCampo * 0.995 / prova.alto) * ZOOM;
    const larga = vb[2] * f, alta = vb[3] * f;
    /* 20/12: la texture del campo era al massimo 4096 e il parquet, una
       volta piegato, perdeva le venature. Si va a 8192 quando la scheda
       lo permette (su Mac il limite e' 16384). */
    const qualita = Math.min(4, 8192 / larga);
    piega = {
      larga: larga, alta: alta,
      cx: W / 2, cy: altezzaCampo / 2 - (lato(larga, alta, gradi + MOSSA.alza, giro - MOSSA.lato).centro
                                        + lato(larga, alta, gradi - MOSSA.alza, giro + MOSSA.lato).centro) / 2
                 + altezzaCampo * VERSO_CANESTRO * (ZOOM - 1),
      tw: Math.round(larga * qualita), th: Math.round(alta * qualita)
    };
    pw = piega.tw; ph = piega.th;
  }
  svg.setAttribute('width', pw);
  svg.setAttribute('height', ph);
  svg.setAttribute('font-family', CARATTERE);

  /* la piega la fa la scheda grafica: un quadrilatero con la prospettiva vera
     (coordinata w), cosi' anche l'interno del campo si deforma giusto */
  let gl = null, telaGL = null, pianoPiatto = null, texture = null, mettiVertici = null;
  if (piega){
    telaGL = document.createElement('canvas');
    telaGL.width = Math.round(W * SCALA); telaGL.height = Math.round(altezzaCampo * SCALA);
    gl = telaGL.getContext('webgl', {premultipliedAlpha: false, preserveDrawingBuffer: true, antialias: true});
    if (!gl) throw new Error(T('Questo computer non riesce a fare il video con il campo inclinato (WebGL non disponibile).'));
    const shader = function(tipo, sorgente){
      const sh = gl.createShader(tipo);
      gl.shaderSource(sh, sorgente); gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error('WebGL: ' + gl.getShaderInfoLog(sh));
      return sh;
    };
    const prog = gl.createProgram();
    gl.attachShader(prog, shader(gl.VERTEX_SHADER,
      'attribute vec4 aPos; attribute vec2 aUV; varying vec2 vUV;' +
      'void main(){ gl_Position = aPos; vUV = aUV; }'));
    gl.attachShader(prog, shader(gl.FRAGMENT_SHADER,
      'precision mediump float; varying vec2 vUV; uniform sampler2D uTex;' +
      'void main(){ gl_FragColor = texture2D(uTex, vUV); }'));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const angoli = [[-1, -1, 0, 0], [1, -1, 1, 0], [-1, 1, 0, 1], [1, 1, 1, 1]];
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    mettiVertici = function(g, gi){
      const dati = [];
      angoli.forEach(function(c){
        const p = proiettaPiano(c[0] * piega.larga / 2, c[1] * piega.alta / 2, piega.larga, g, gi);
        const sx = piega.cx + p.x, sy = piega.cy + p.y, wc = 1 / p.s;
        dati.push((sx / W * 2 - 1) * wc, (1 - sy / altezzaCampo * 2) * wc, 0, wc, c[2], c[3]);
      });
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(dati), gl.DYNAMIC_DRAW);
    };
    mettiVertici(gradiOra, giroOra);
    const aPos = gl.getAttribLocation(prog, 'aPos'), aUV = gl.getAttribLocation(prog, 'aUV');
    gl.enableVertexAttribArray(aPos); gl.vertexAttribPointer(aPos, 4, gl.FLOAT, false, 24, 0);
    gl.enableVertexAttribArray(aUV); gl.vertexAttribPointer(aUV, 2, gl.FLOAT, false, 24, 16);

    texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    /* 20/12: MIN_FILTER lineare senza mipmap faceva sfarfallare le righe
       del parquet dove il campo si rimpicciolisce in fondo. */
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    pianoPiatto = document.createElement('canvas');
    pianoPiatto.width = piega.tw; pianoPiatto.height = piega.th;
  }

  let scrittteGirate = false;
  /* ---- LA VERSIONE PULITA (20/12/2026) ----
     Due pareri esterni, lo stesso punto: cornice pubblicitaria, tribune
     simmetriche e la riga «Fase 3 di 6 · Tempo 3» rubano spazio al gioco.
     Con o.pulito il video esce col campo a pieno schermo su fondo scuro,
     senza cartelloni, senza tribune e con la sola intestazione. */
  const PULITO = !!o.pulito || (typeof window !== 'undefined' && window.VDM_VIDEO_PULITO === true);
  const tela = document.createElement('canvas');
  tela.width = DW; tela.height = DH;
  const ctx = tela.getContext('2d');
  /* tutto il disegno qui sotto parla in punti di 1280x720: la scala lo
     porta alla misura vera senza toccare una riga */
  ctx.setTransform(SCALA_DIS, 0, 0, SCALA_DIS, 0, 0);
  /* la pellicola: quello che si incide davvero, ritagliato dalla tela */
  const pellicola = document.createElement('canvas');
  pellicola.width = VW; pellicola.height = VH;
  const pctx = pellicola.getContext('2d');
  pctx.imageSmoothingQuality = 'high';

  function taglia(testo, massimo){
    testo = String(testo || '');
    if (ctx.measureText(testo).width <= massimo) return testo;
    while (testo.length > 1 && ctx.measureText(testo + '…').width > massimo) testo = testo.slice(0, -1);
    return testo + '…';
  }

  async function componi(etichetta){
    /* dove sta la telecamera in questo fotogramma: parte larga e un po'
       alta da sinistra, arriva stretta e piu' bassa da destra */
    if (piega){
      const t = Math.min(1, n / Math.max(1, totale - 1));
      const dolce = (1 - Math.cos(Math.PI * t)) / 2;
      gradiOra = gradi + MOSSA.alza * (1 - 2 * dolce);
      giroOra = giro + MOSSA.lato * (2 * dolce - 1);
      mettiVertici(gradiOra, giroOra);
    }
    /* col campo inclinato le pedine si rialzano dopo la piega */
    if (piega) campo.mostraPiatte(false);
    /* e il pavimento del palazzetto si accende: fuori schermo non lo accende
     * nessuno, e senza questa riga il video esce con la lastra bianca */
    campo.mostraAmbiente(!!piega);
    /* 20/12, Vince: «il simbolo a terra e' intermittente». Lo rigiravo a
       ogni fotogramma, e una volta su due la misura del verso veniva
       diversa: il marchio lampeggiava. Si gira una volta sola. */
    if (!scrittteGirate && campo.giraScritte){ campo.giraScritte(giroOra); scrittteGirate = true; }
    let xml = new XMLSerializer().serializeToString(svg);
    /* ---- IL MARCHIO DIPINTO, GIRATO NELL'XML (20/12/2026) ----
       Vince lo vedeva a testa in giu' con la telecamera dall'altra parte.
       Il raddrizzamento sui nodi non compariva nell'immagine del video:
       qui si scrive il transform direttamente nel testo dell'SVG che va
       alla scheda grafica, cosi' o c'e' o non c'e'. */
    const giroN = ((giroOra % 360) + 360) % 360;
    if (giroN > 90 && giroN < 270){
      xml = xml.replace(/data-dip="\d+" data-dipx="([-\d.]+)" data-dipy="([-\d.]+)"/g,
        function(_m, cx, cy){ return 'transform="rotate(180 ' + cx + ' ' + cy + ')"'; });
    }
    xml = xml.replace(/var\((--[a-z-]+)\)/g, function(_m, nome){ return colori[nome] || '#000'; });
    const url = URL.createObjectURL(new Blob([xml], {type: 'image/svg+xml'}));
    try {
      const img = new Image();
      img.src = url;
      await img.decode();
      if (piega){
        pianoPiatto.getContext('2d').drawImage(img, 0, 0, piega.tw, piega.th);
        gl.viewport(0, 0, telaGL.width, telaGL.height);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, pianoPiatto);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        /* il palazzetto dietro al campo, come sulla schermata */
        ctx.fillStyle = '#0A0E17';
        ctx.fillRect(0, 0, W, H);
        if (PULITO){
          const f = ctx.createLinearGradient(0, 0, 0, altezzaCampo);
          f.addColorStop(0, '#070A10'); f.addColorStop(.62, '#0C111B'); f.addColorStop(1, '#070A10');
          ctx.fillStyle = f; ctx.fillRect(0, 0, W, altezzaCampo);
        } else palazzetto(ctx, W, altezzaCampo);
        /* il fianco del pavimento sotto il bordo vicino, poi il campo */
        angoliInVista(piega.larga, piega.alta, gradiOra, giroOra).fianchi.forEach(function(fi){
          const a = fi[0], b = fi[1], sn = a.x <= b.x ? a : b, dx = a.x <= b.x ? b : a;
          disegnaSpessore(ctx, {x: piega.cx + sn.x, y: piega.cy + sn.y}, {x: piega.cx + dx.x, y: piega.cy + dx.y},
                          Math.round(piega.larga * .022 * (a.s + b.s) / 2));
        });
        ctx.drawImage(telaGL, 0, 0, W, altezzaCampo);
        const f = piega.larga / vb[2];
        disegnaInPiedi(ctx, campo.pedineInPiedi(), function(x, y){
          const X = (x - vb[0]) * f - piega.larga / 2, Y = (y - vb[1]) * f - piega.alta / 2;
          const p = proiettaPiano(X, Y, piega.larga, gradiOra, giroOra);
          return {sx: piega.cx + p.x, sy: piega.cy + p.y, k: f * p.s};
        }, gradiOra, function(c){
          const m = /^var\((--[a-z-]+)\)$/.exec(String(c || ''));
          return m ? colori[m[1]] : c;
        }, {omini: sport.NOTAZIONE === 'basket', giroVista: giroOra,
            canestri: sport.canestri3D ? sport.canestri3D() : null,
            cartelloni: (PULITO || !sport.cartelloni3D) ? null : sport.cartelloni3D(), raggio: sport.CAMPO.raggioGiocatore,
            unita: sport.UNITA_PER_METRO, tempo: n / FPS});
      } else {
        ctx.fillStyle = '#0B1220';
        ctx.fillRect(0, 0, W, H);
        ctx.drawImage(img, px, py, pw, ph);
      }
    } finally {
      URL.revokeObjectURL(url);
    }
    banda(etichetta);
  }

  /* la striscia in basso: nome dell'esercitazione e fase */
  function banda(etichetta){
    ctx.fillStyle = '#101A2E';
    ctx.fillRect(0, altezzaCampo, W, BANDA);
    ctx.fillStyle = '#1E2A44';
    ctx.fillRect(0, altezzaCampo, W, 1);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#22D3EE';
    ctx.font = '700 17px ' + CARATTERE;
    ctx.fillText(o.marchio || 'VDM SOCCER COACH', W - 36, altezzaCampo + 49);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#E7ECF5';
    ctx.font = '600 27px ' + CARATTERE;
    ctx.fillText(taglia(es.nome, W - 320), 36, altezzaCampo + 36);
    ctx.fillStyle = '#8B96AC';
    ctx.font = '400 21px ' + CARATTERE;
    if (!PULITO) ctx.fillText(taglia(etichetta, W - 320), 36, altezzaCampo + 67);
  }

  /* il cartello prima di una fase: occupa il posto del campo, la striscia resta */
  function righe(testo, massimo){
    const out = [];
    String(testo || '').split('\n').forEach(function(paragrafo){
      const parole = paragrafo.split(/\s+/).filter(Boolean);
      let riga = '';
      parole.forEach(function(p){
        const prova = riga ? riga + ' ' + p : p;
        if (ctx.measureText(prova).width > massimo && riga){ out.push(riga); riga = p; }
        else riga = prova;
      });
      out.push(riga);
    });
    return out;
  }

  function componiCartello(fase, etichetta){
    const sfondo = ctx.createLinearGradient(0, 0, 0, altezzaCampo);
    sfondo.addColorStop(0, '#131A2A');
    sfondo.addColorStop(1, '#0A0E17');
    ctx.fillStyle = sfondo;
    ctx.fillRect(0, 0, W, altezzaCampo);
    ctx.fillStyle = '#00E5FF';
    ctx.fillRect(W/2 - 40, altezzaCampo * 0.30, 80, 4);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 50px ' + CARATTERE;
    const titoli = righe(fase.cartello.titolo, W - 240).filter(Boolean);
    ctx.font = '400 27px ' + CARATTERE;
    const testo = righe(fase.cartello.testo, W - 320).filter(function(r, i, a){ return r || i < a.length - 1; });
    const altezzaTitoli = titoli.length * 60, altezzaTesto = testo.length * 40;
    let y = Math.max(altezzaCampo * 0.30 + 70, (altezzaCampo - altezzaTitoli - altezzaTesto - 24) / 2 + 44);
    ctx.font = '800 50px ' + CARATTERE;
    ctx.fillStyle = '#FFFFFF';
    titoli.forEach(function(r){ ctx.fillText(r, W/2, y); y += 60; });
    y += 18;
    ctx.font = '400 27px ' + CARATTERE;
    ctx.fillStyle = '#8892AC';
    testo.forEach(function(r){ ctx.fillText(r, W/2, y); y += 40; });
    ctx.textAlign = 'left';
    banda(etichetta);
  }

  /* ---- compressore e contenitore, configurati come nel basket ---- */
  let guaio = null;
  const muxer = new Mp4Muxer.Muxer({
    target: new Mp4Muxer.ArrayBufferTarget(),
    video: { codec: 'avc', width: VW, height: VH },
    fastStart: 'in-memory',
    firstTimestampBehavior: 'offset'
  });
  const enc = new VideoEncoder({
    output: function(chunk, meta){ muxer.addVideoChunk(chunk, meta); },
    error: function(e){ guaio = e; }
  });
  enc.configure({
    codec: CODEC, width: VW, height: VH,
    bitrate: BITRATE, framerate: FPS,
    latencyMode: 'quality',
    avc: { format: 'avc' }
  });

  const quanti = function(secondi){ return Math.max(1, Math.round(secondi * FPS)); };
  const perPassaggio = quanti(passaggio);
  const segmenti = es.fasi.length - 1;
  const fotogrammiCartello = function(fase){
    return haCartello(fase) ? quanti(durataCartello(fase) / 1000) : 0;
  };
  const totale = quanti(FERMO_INIZIO) + segmenti * perPassaggio +
                 (segmenti - 1) * quanti(FERMO_FASE) + quanti(FERMO_FINE) +
                 es.fasi.reduce(function(t, f){ return t + fotogrammiCartello(f); }, 0);
  const passo = Math.round(1e6 / FPS);
  let n = 0;

  /* ---- I FERMI ERANO IMMOBILI (9/12/2026) ----
   * Vince: «il difetto c'e' sempre», «non lo rende realistico». Nei fermi
   * - un secondo all'inizio, nove decimi fra una fase e l'altra, quasi due
   * alla fine - lo stesso identico fotogramma veniva inciso N volte: la
   * palla di chi palleggia da ferma restava inchiodata per aria. Adesso il
   * fermo si ridisegna a ogni fotogramma, con l'orologio che va avanti:
   * chi palleggia continua a battere la palla anche stando fermo. */
  /* «fermo» e' dichiarato piu' sotto, dentro un blocco: da qui non si vede
     (il primo tentativo del 9/12 lo chiamava e basta, e l'esportazione
     moriva in silenzio). Quindi arriva come argomento. */
  async function incidiFermo(volte, iFase, titolo, fermo){
    for (let k = 0; k < volte; k++){
      fermo(iFase);
      await componi(titolo);
      await incidi(1);
    }
  }

  async function incidi(volte){
    for (let k = 0; k < volte; k++){
      if (guaio) throw guaio;
      /* ---- LA CAMERA ENTRA NELL'AZIONE (20/12/2026) ----
         Tre tempi dentro la stessa clip, come fanno loro: largo per
         leggere la difesa, avvicinamento sul blocco, stretto sulla
         conclusione. La banda del titolo non si tocca: si ritaglia solo
         il campo, e la banda si ricopia tale e quale sotto. */
      const t = Math.max(0, Math.min(1, totale ? n / totale : 0));
      const dolce = function(a, b, q){ return a + (b - a) * (1 - Math.cos(Math.PI * Math.max(0, Math.min(1, q))) ) / 2; };
      const zc = t < .34 ? dolce(1.00, 1.11, t / .34)
                 : (t < .72 ? dolce(1.11, 1.21, (t - .34) / .38)
                            : dolce(1.21, 1.27, (t - .72) / .28));
      const salita = dolce(.50, .40, t);          /* il centro sale verso il canestro */
      const campoDis = DH * (1 - BANDA / H), campoPel = VH * (1 - BANDA / H);
      /* la rete di sicurezza: sotto 1 la finestra sarebbe piu' grande
         della tela e pescherebbe righe della banda, stirandole dentro il
         campo. Qui non puo' succedere nemmeno sbagliando i numeri. */
      const zs = Math.max(1, zc), sal = Math.max(0, Math.min(1, salita));
      const sw = DW / zs, sh = campoDis / zs;
      const sx = (DW - sw) * .5, sy = (campoDis - sh) * sal;
      pctx.drawImage(tela, sx, sy, sw, sh, 0, 0, VW, campoPel);
      pctx.drawImage(tela, 0, campoDis, DW, DH - campoDis, 0, campoPel, VW, VH - campoPel);
      const f = new VideoFrame(pellicola, { timestamp: n * passo, duration: passo });
      // un fotogramma chiave ogni due secondi: si puo' saltare avanti nel video
      enc.encode(f, { keyFrame: n % (FPS * 2) === 0 });
      f.close();
      n++;
      while (enc.encodeQueueSize > 8) await new Promise(function(r){ setTimeout(r, 4); });
      avanzamento(Math.min(0.99, n / totale));
    }
  }

  const titoloFase = function(i){
    return T('Fase {n} di {tot}', {n: i + 1, tot: es.fasi.length}) + ' · ' + nomeFase(es.fasi[i].nome);
  };

  try {
    if (haCartello(es.fasi[0])){
      componiCartello(es.fasi[0], titoloFase(0));
      await incidi(fotogrammiCartello(es.fasi[0]));
    }
    /* basket: il fermo mostra il diagramma coi simboli di quello che sta per succedere */
    const diagramma = sport.DIAGRAMMA && campo.disegnaDiagramma;
    const fermo = function(i){
      /* il fermo tiene la posa con cui il movimento e' appena finito */
      const op = i > 0 && sport.poseDi
        ? Object.assign({}, opzioni, {gestiPrima: sport.poseDi(es.fasi[i - 1], es.fasi[i]), avanzamento: 0})
        : opzioni;
      if (diagramma) campo.disegnaDiagramma(es.fasi[i], es.fasi[i + 1] || null, squadra, op);
      else campo.disegna(es.fasi[i], i > 0 ? es.fasi[i - 1] : null, squadra, opzioni);
    };
    await incidiFermo(quanti(diagramma ? FERMO_INIZIO + .5 : FERMO_INIZIO), 0, titoloFase(0), fermo);

    for (let s = 0; s < segmenti; s++){
      const a = es.fasi[s], b = es.fasi[s + 1];
      if (haCartello(b)){
        componiCartello(b, titoloFase(s + 1));
        await incidi(fotogrammiCartello(b));
      }
      const quantiQui = sport.durataRelativa ? Math.round(perPassaggio * sport.durataRelativa(a, b)) : perPassaggio;
      for (let k = 0; k < quantiQui; k++){
        const p = quantiQui === 1 ? 1 : k / (quantiQui - 1);
        campo.disegnaFotogramma(interpola(a, b, p, sport.ritmo), squadra, opzioni,
          {punti: sport.sciaPalla ? sport.sciaPalla(a, b) : percorsoPalla(a, b),
           gesti: sport.poseDi ? sport.poseDi(a, b) : null,
           gestiPrima: sport.poseDi ? sport.poseDi(s > 0 ? es.fasi[s - 1] : a, s > 0 ? a : b) : null,
           avanzamento: p});
        await componi(titoloFase(s + 1));
        await incidi(1);
      }
      /* fermo sulla fase appena arrivata, con le frecce che spiegano cosa e' successo */
      await incidiFermo(s === segmenti - 1 ? quanti(FERMO_FINE) : quanti(diagramma ? .35 : FERMO_FASE),
                        s + 1, titoloFase(s + 1), fermo);
    }

    await enc.flush();
    if (guaio) throw guaio;
  } finally {
    try { enc.close(); } catch (e) {}
  }
  muxer.finalize();
  avanzamento(1);
  return new Blob([muxer.target.buffer], { type: 'video/mp4' });
}

return { videoSupportato, esportaVideo };
})();
/* ---- src/renderer/ui/finestra.js ---- */
const __vdm_src_renderer_ui_finestra_js = (function(){
/* La finestra interna: chiede un nome, conferma, avvisa.
 * Dentro l'app prompt() non esiste e confirm()/alert() sono finestre di
 * sistema fuori stile: il basket le ha sostituite tutte con una modale sua,
 * e qui si fa lo stesso. Ogni funzione restituisce una Promise. */

const { T } = __vdm_src_renderer_core_lingua_js;

const $ = function(s){ return document.getElementById(s); };
let chiudi = null;

function apri(titolo, messaggio, conCampo, valore, segnaposto, etichettaOk, conAnnulla, scelte){
  const overlay = $('finestra'), campo = $('finestraCampo');
  const boxScelte = $('finestraScelte');
  boxScelte.innerHTML = '';
  boxScelte.hidden = !scelte;
  $('finestraOk').hidden = !!scelte;
  $('finestraTitolo').textContent = titolo;
  $('finestraMessaggio').textContent = messaggio || '';
  $('finestraMessaggio').hidden = !messaggio;
  campo.hidden = !conCampo;
  campo.value = valore || '';
  campo.placeholder = segnaposto || '';
  $('finestraOk').textContent = etichettaOk || 'OK';
  $('finestraAnnulla').hidden = !conAnnulla;
  overlay.classList.add('show');
  setTimeout(function(){
    if (conCampo){ campo.focus(); campo.select(); } else { $('finestraOk').focus(); }
  }, 30);

  return new Promise(function(risolvi){
    if (scelte){
      scelte.forEach(function(sc){
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'btn scelta';
        b.textContent = sc.etichetta;
        b.dataset.valore = sc.valore;
        b.onclick = function(){ overlay.classList.remove('show'); chiudi = null; risolvi(sc.valore); };
        boxScelte.appendChild(b);
      });
      setTimeout(function(){ const primo = boxScelte.querySelector('button'); if (primo) primo.focus(); }, 30);
    }
    chiudi = function(ok){
      overlay.classList.remove('show');
      chiudi = null;
      if (scelte) return risolvi(null);
      if (!ok) return risolvi(conCampo ? null : false);
      if (conCampo){
        const v = campo.value.trim();
        return risolvi(v || null);
      }
      risolvi(true);
    };
  });
}

$('finestraOk').addEventListener('click', function(){ if (chiudi) chiudi(true); });
$('finestraAnnulla').addEventListener('click', function(){ if (chiudi) chiudi(false); });
$('finestra').addEventListener('click', function(e){ if (e.target === this && chiudi) chiudi(false); });
document.addEventListener('keydown', function(e){
  if (!chiudi) return;
  if (e.key === 'Escape'){ e.preventDefault(); chiudi(false); }
  else if (e.key === 'Enter' && !$('finestraOk').hidden){ e.preventDefault(); chiudi(true); }
}, true);

function aperta(){ return !!chiudi; }

function chiediTesto(titolo, segnaposto, valore){
  return apri(titolo, '', true, valore, segnaposto, 'OK', true);
}
function conferma(messaggio, etichettaOk){
  return apri(T('Conferma'), messaggio, false, '', '', etichettaOk || T('Conferma'), true);
}
/* una scelta fra alcune opzioni: restituisce il valore scelto, o null */
function scegli(titolo, messaggio, scelte){
  return apri(titolo, messaggio, false, '', '', 'OK', true, scelte);
}

let nomeProgramma = 'VDM Soccer Coach';
function impostaNome(nome){ nomeProgramma = nome; }

function avviso(messaggio){
  return apri(nomeProgramma, messaggio, false, '', '', 'OK', false);
}

return { aperta, chiediTesto, conferma, scegli, impostaNome, avviso };
})();
/* ---- src/renderer/sport/basket.js ---- */
const __vdm_src_renderer_sport_basket_js = (function(){
const { curva, percorsoPalla } = __vdm_src_renderer_core_modello_js;

/* Modulo sport: BASKET.
   Il gemello di calcio.js: il motore (core/ e ui/) non sa che sport disegna.
   Prima casa: il Playbook di Italbasket Woman (17/09).

   Le unita'. Il motore e' tarato su un campo da 105 x 68: pedine, frecce,
   scritte e margini hanno misure pensate per quella scala. Invece di
   ritoccarle tutte, il campo da basket si disegna nella stessa scala: un
   metro vale UNITA_PER_METRO unita'. Il mezzo campo (15 x 14 m) diventa
   56 x 52 unita', il campo intero (28 x 15 m) 105 x 56: una pedina resta
   larga come nel calcio rispetto a quello che si vede, e le misure si
   riconvertono in metri veri quando si scrivono. */

const SPORT = 'basket';
const NOTAZIONE = 'basket';
const UNITA_PER_METRO = 3.75;
const U = UNITA_PER_METRO;

/* Le misure FIBA, in metri. */
const LARGO = 15, LUNGO = 28, META = 14;
const AREA_LARGA = 4.9, AREA_LUNGA = 5.8;
const CANESTRO = 1.575, TABELLONE = 1.2;
const RAGGIO_TRE = 6.75, TRE_DAL_LATO = 0.9;
const RAGGIO_CERCHIO = 1.8, RAGGIO_SFONDAMENTO = 1.25;

const MODI = {
  mezzo:  {nome: 'Metà campo', lunghezza: LARGO * U, larghezza: META * U},
  intero: {nome: 'Campo intero', lunghezza: LUNGO * U, larghezza: LARGO * U}
};

/* un arco come spezzata: niente flag degli archi SVG da girare quando il
   mezzo campo si specchia per fare il campo intero */
function arco(cx, cy, r, da, a, passi){
  const punti = [];
  const n = passi || 40;
  for (let i = 0; i <= n; i++){
    const t = (da + (a - da) * i / n) * Math.PI / 180;
    punti.push([cx + r * Math.cos(t), cy + r * Math.sin(t)]);
  }
  return punti;
}

/* Il mezzo campo in metri: x da sinistra a destra (0..15), y dalla meta'
   campo (0) alla linea di fondo (14). Il canestro sta in basso. */
function mezzoCampoInMetri(){
  const cx = LARGO / 2, fondo = META, yc = fondo - CANESTRO;
  const dx3 = LARGO / 2 - TRE_DAL_LATO;
  const dy3 = Math.sqrt(RAGGIO_TRE * RAGGIO_TRE - dx3 * dx3);
  const ang3 = Math.atan2(dy3, dx3) * 180 / Math.PI;
  const area = [[cx - AREA_LARGA/2, fondo], [cx - AREA_LARGA/2, fondo - AREA_LUNGA],
                [cx + AREA_LARGA/2, fondo - AREA_LUNGA], [cx + AREA_LARGA/2, fondo]];
  return [
    {punti: area, riempi: true},
    {punti: arco(cx, fondo - AREA_LUNGA, RAGGIO_CERCHIO, 180, 360)},
    {punti: arco(cx, fondo - AREA_LUNGA, RAGGIO_CERCHIO, 0, 180), tratteggio: true},
    {punti: [[TRE_DAL_LATO, fondo], [TRE_DAL_LATO, yc - dy3]]},
    {punti: [[LARGO - TRE_DAL_LATO, fondo], [LARGO - TRE_DAL_LATO, yc - dy3]]},
    {punti: arco(cx, yc, RAGGIO_TRE, 180 + ang3, 360 - ang3, 60)},
    {punti: arco(cx, yc, RAGGIO_SFONDAMENTO, 180, 360, 24)},
    {punti: [[cx - 0.9, fondo - TABELLONE], [cx + 0.9, fondo - TABELLONE]], spesso: true},
    {punti: arco(cx, yc, 0.23, 0, 360, 20), canestro: true}
  ];
}

function creaSport(modo){
  const campo = MODI[modo] ? modo : 'mezzo';
  const misure = MODI[campo];
  return {
    SPORT, NOTAZIONE, UNITA_PER_METRO, MODO: campo,
    CAMPO: {lunghezza: misure.lunghezza, larghezza: misure.larghezza, raggioGiocatore: 2.25, raggioPalla: 1.35},
    /* fuori dalle linee resta spazio: rimesse da fondo e laterali */
    MARGINE: 6,
    canestri3D: function(){ return canestri3D(campo); },
    cartelloni3D: function(){ return cartelloni3D(campo); },
    ritmo: ritmo,
    durataRelativa: durataRelativa,
    passiDi: passiDi,
    azioneDi: azioneDi,
    poseDi: poseDi,
    sciaPalla: sciaPalla,
    /* il playbook di carta: numeri e simboli, e ogni tempo si legge prima di vederlo */
    STILE: 'classico',
    DIAGRAMMA: true,
    lineeCampo: function(){ return lineeCampo(campo); },
    partenza: function(){ return partenza(campo); }
  };
}

/* da metri del mezzo campo a unita' del campo scelto. Nel campo intero si
   attacca verso destra; l'altra meta' e' la stessa specchiata. */
function trasforma(campo, lato){
  if (campo === 'mezzo') return function(p){ return [p[0] * U, p[1] * U]; };
  if (lato === 'destra') return function(p){ return [(META + p[1]) * U, p[0] * U]; };
  return function(p){ return [(META - p[1]) * U, (LARGO - p[0]) * U]; };
}

function lineeCampo(campo){
  const linee = [];
  const bordo = campo === 'mezzo' ? [LARGO * U, META * U] : [LUNGO * U, LARGO * U];
  linee.push({t:'rect', x:0, y:0, w:bordo[0], h:bordo[1]});
  const lati = campo === 'mezzo' ? ['mezzo'] : ['destra', 'sinistra'];
  lati.forEach(function(lato){
    const T = trasforma(campo, lato);
    mezzoCampoInMetri().forEach(function(l){
      linee.push({t:'poly', punti: l.punti.map(T), chiusa: !!l.canestro, tratteggio: !!l.tratteggio,
                  riempi: !!l.riempi, spessore: l.spesso ? .5 : null, colore: l.canestro ? '#FF7A1A' : null});
    });
  });
  if (campo === 'mezzo'){
    /* il cerchio di centrocampo, tagliato dalla linea di meta' campo */
    linee.push({t:'poly', punti: arco(LARGO/2 * U, 0, RAGGIO_CERCHIO * U, 0, 180)});
  } else {
    linee.push({t:'line', x1:META * U, y1:0, x2:META * U, y2:LARGO * U});
    linee.push({t:'circle', cx:META * U, cy:LARGO/2 * U, r:RAGGIO_CERCHIO * U});
  }
  return linee;
}

/* La partenza di un gioco nuovo: 4 fuori e 1 dentro, difesa fra ognuna e il
   canestro. In metri del mezzo campo. */
const ATTACCO = [
  {n:1, x:7.5,  y:4.0},
  {n:2, x:13.0, y:7.6},
  {n:3, x:2.0,  y:7.6},
  {n:4, x:13.8, y:12.6},
  {n:5, x:9.4,  y:11.3}
];

function partenza(campo){
  const T = trasforma(campo, 'destra');
  const canestro = [LARGO / 2, META - CANESTRO];
  const attacco = ATTACCO.map(function(g){
    const p = T([g.x, g.y]);
    return {n: g.n, x: p[0], y: p[1]};
  });
  const difesa = ATTACCO.map(function(g){
    const dx = canestro[0] - g.x, dy = canestro[1] - g.y, d = Math.hypot(dx, dy) || 1;
    const passo = Math.min(1.4, d * 0.3);
    const p = T([g.x + dx / d * passo, g.y + dy / d * passo]);
    return {n: 'X' + g.n, x: p[0], y: p[1]};
  });
  return {attacco: attacco, difesa: difesa};
}

/* i canestri in 3D: il centro del ferro (in unita') e la direzione verso
   la linea di fondo, dove stanno tabellone e palo */
function canestri3D(campo){
  const lati = campo === 'mezzo' ? ['mezzo'] : ['destra', 'sinistra'];
  return lati.map(function(lato){
    const T = trasforma(campo, lato);
    const c = T([LARGO / 2, META - CANESTRO]), f = T([LARGO / 2, META]);
    const d = Math.hypot(f[0] - c[0], f[1] - c[1]) || 1;
    return {x: c[0], y: c[1], dx: (f[0] - c[0]) / d, dy: (f[1] - c[1]) / d};
  });
}

/* i due cartelloni pubblicitari: corrono lungo le linee laterali, appena
   fuori dal campo, uno per lato. (x, y) e' il centro, (dx, dy) il verso in
   cui corre il pannello, lung la mezza lunghezza in unita'. */
function cartelloni3D(campo){
  /* 20/12, Vince: «anche piu' laterali rispettando la fascia per fare le
   * rimesse». I cartelloni stavano a 62 cm dalla linea: chi rimette da
   * fuori ci sbatteva contro. Serve la fascia di sicurezza, che in un
   * palazzetto e' due metri su tutti i lati, ed e' li' che si mettono i
   * pannelli pubblicitari. */
  /* 20/12, Vince: «i cartelloni mettili piu' distanti». Stavano a 2 m
   * dalla linea - la fascia di sicurezza minima - e addosso al campo
   * sembravano un recinto. In un palazzetto vero fra la linea e i
   * pannelli ci stanno il tavolo, le panchine e il passaggio: 3,6 m. */
  const FUORI = 3.6;                        // metri fuori dalla linea
  /* 20/12: i due laterali da soli non bastano. Visti dalla telecamera
   * stanno di TAGLIO, e una scritta su un pannello di taglio non si legge
   * - provato e fotografato: «VDM» diventava un graffio bianco. Quello
   * che si legge e' il pannello sulla linea di FONDO, dietro il canestro,
   * che guarda la telecamera in faccia. Ce ne vogliono tre. */
  /* 20/12, Vince: «uniscili negli angoli». I tre pannelli finivano ognuno
   * per conto suo e agli angoli restava un buco: si vedeva il nero fra un
   * cartellone e l'altro, come tre paraventi appoggiati. In un palazzetto
   * i pannelli fanno un anello chiuso. Quindi ognuno arriva fino alla
   * linea d'angolo dell'altro: i laterali fino alla quota del fondo, il
   * fondo fino alla quota dei laterali, e si incontrano. */
  if (campo === 'mezzo'){
    const da = 1.0, a = META + FUORI;             // dove comincia e dove finisce il laterale
    const meta = (da + a) / 2, mezzo = (a - da) / 2;
    const dax = -FUORI, ax = LARGO + FUORI;       // il fondo, da angolo a angolo
    return [{x: dax * U, y: meta * U, dx: 0, dy: 1, lung: mezzo * U},
            {x: ax * U, y: meta * U, dx: 0, dy: -1, lung: mezzo * U},
            {x: (dax + ax) / 2 * U, y: a * U, dx: -1, dy: 0, lung: (ax - dax) / 2 * U}];
  }
  const dx0 = -FUORI, ax0 = LUNGO + FUORI, dy0 = -FUORI, ay0 = LARGO + FUORI;
  return [{x: (dx0 + ax0) / 2 * U, y: dy0 * U, dx: 1, dy: 0, lung: (ax0 - dx0) / 2 * U},
          {x: (dx0 + ax0) / 2 * U, y: ay0 * U, dx: -1, dy: 0, lung: (ax0 - dx0) / 2 * U},
          {x: dx0 * U, y: (dy0 + ay0) / 2 * U, dx: 0, dy: -1, lung: (ay0 - dy0) / 2 * U},
          {x: ax0 * U, y: (dy0 + ay0) / 2 * U, dx: 0, dy: 1, lung: (ay0 - dy0) / 2 * U}];
}

/* dove sta il canestro d'attacco, in unita': serve al tiro */
function canestroDi(modo){
  const T = trasforma(MODI[modo] ? modo : 'mezzo', 'destra');
  const p = T([LARGO / 2, META - CANESTRO]);
  return {x: p[0], y: p[1]};
}

/* ---- le azioni del basket ----
 * Ogni giocatrice che si muove in una fase fa un'azione: taglio (senza
 * palla), palleggio (con la palla), blocco (va a bloccare e si ferma).
 * Se non e' scelta a mano si ricava: chi si porta dietro la palla palleggia,
 * gli altri tagliano. */
const vicinaAllaSpalla = function(g, palla){
  return !!palla && Math.hypot(palla.x - (g.x + 1.9), palla.y - (g.y - 1.9)) < 1;
};

function azioneDi(g, precedente, fase){
  if (g.azione) return g.azione;
  const prima = precedente && (precedente.elementi || []).find(function(e){ return e.id === g.id; });
  if (!prima) return null;
  const palleOra = (fase.elementi || []).filter(function(e){ return e.tipo === 'palla'; });
  const porta = palleOra.some(function(b){
    const bq = (precedente.elementi || []).find(function(e){ return e.id === b.id; });
    return !(b.tappe && b.tappe.length) && vicinaAllaSpalla(prima, bq) && vicinaAllaSpalla(g, b);
  });
  return porta ? 'palleggio' : 'taglio';
}

/* ---- i gesti del tempo (7/12/2026) ----
 * Le quattro regole di Vince per gli omini 3D: chi passa distende le braccia
 * in avanti, chi tira stende il braccio in alto, chi palleggia usa una mano
 * palleggiando, chi blocca si ferma ed usa i gomiti al petto.
 *   movimento: id -> 'palleggio' | 'blocco'   (quello che fa muovendosi)
 *   palla:     id -> 'passaggio' | 'tiro'     (quello che fa lasciandola)
 * Il campo decide quale dei due far vedere: finche' la palla e' in mano
 * vale il movimento, appena parte vale il gesto della palla.
 * NIENTE CASSETTA (7/12/2026): le fasi sono SEMPRE gli stessi oggetti, cambiati
 * dentro quando si disegna. Tenendo da parte l'ultimo conto con quelle due
 * fasi come chiave, un blocco o un tiro aggiunto dopo non si vedeva piu'. */
function poseDi(a, b){
  if (!a || !b) return {movimento: new Map(), palla: new Map()};
  const movimento = new Map(), palla = new Map();
  const prima = new Map((a.elementi || []).map(function(e){ return [e.id, e]; }));
  (b.elementi || []).forEach(function(g){
    if (g.tipo !== 'giocatore') return;
    const g0 = prima.get(g.id);
    let gesto = null;
    passiDi(g, g0).forEach(function(s){
      const az = s.azione || azioneDi(g, a, b);
      if (az === 'blocco') gesto = 'blocco';
      else if (az === 'palleggio' && gesto !== 'blocco') gesto = 'palleggio';
    });
    if (gesto) movimento.set(g.id, gesto);
  });
  /* la palla che se ne va: chi la lascia passa, e tira se non la prende nessuna */
  (b.elementi || []).forEach(function(ball){
    if (ball.tipo !== 'palla') return;
    const pa = prima.get(ball.id);
    if (!pa || Math.hypot(ball.x - pa.x, ball.y - pa.y) < 1) return;
    const punti = percorsoPalla(a, b, ball.id) || [pa, ball];
    const chiTiene = function(punto){
      let chi = null;
      [a, b].forEach(function(f){
        if (chi) return;
        (f.elementi || []).forEach(function(g){
          if (!chi && g.tipo === 'giocatore' && vicinaAllaSpalla(g, punto)) chi = g;
        });
      });
      return chi;
    };
    const riceve = (b.elementi || []).find(function(g){
      return g.tipo === 'giocatore' && vicinaAllaSpalla(g, ball);
    });
    for (let i = 0; i < punti.length - 1; i++){
      const chi = chiTiene(punti[i]);
      if (!chi) continue;
      const ultimo = i === punti.length - 2;
      palla.set(chi.id, ultimo && !riceve ? 'tiro' : 'passaggio');
    }
    /* 8/12, Vince: «per riceverla mi giro verso di lei e distendo le
       braccia». Le braccia distese sono la posa del passaggio, quindi chi
       riceve prende lo stesso gesto di chi passa; girarsi verso la palla lo
       fa il campo (pedineInPiedi), che sa dov'e' la palla fotogramma per
       fotogramma. */
    /* 20/12/2026, Vince: «chi riceve un passaggio». Qui chi riceve prendeva
       il gesto 'passaggio', cioe' le braccia di chi la BUTTA: due persone
       che fanno lo stesso gesto, una verso l'altra. Adesso ha il suo:
       'ricezione', mani aperte al petto verso la palla. */
    if (riceve && !palla.has(riceve.id)) palla.set(riceve.id, 'ricezione');
  });
  return {movimento: movimento, palla: palla};
}

/* Le azioni di una giocatrice in un tempo, in fila: di solito una sola
 * (il campo azione), ma si puo' bloccare e poi buttarsi dentro o aprirsi
 * (il campo passi: [{azione, x, y, via}]). */
function passiDi(g, prima){
  if (Array.isArray(g.passi) && g.passi.length) return g.passi;
  if (!prima) return [];
  const mosso = Math.hypot(g.x - prima.x, g.y - prima.y) >= 1;
  if (!mosso && g.azione !== 'blocco') return [];
  return [{azione: g.azione || null, x: g.x, y: g.y, via: g.via}];
}

/* Il ritmo di un tempo, come si gioca, a VELOCITA' COSTANTE: ogni azione
 * dura quanto e' lunga (metri al secondo uguali per tutte, niente
 * accelerazioni ne' frenate). I momenti si danno il cambio: prima i blocchi,
 * poi chi li usa, poi le seconde azioni, e ognuno parte quando il precedente
 * e' a meta'. La palla parte in tempo per arrivare con chi la riceve.
 * Le durate sono in "tempi base": 1 = la durata scelta con la Velocita'. */
const ORDINE = ['blocchi', 'movimenti', 'seconde'];
const METRI_PER_TEMPO_BASE = 12;      // metri percorsi nella durata base (Velocita' normale)
const PASSAGGIO_PIU_VELOCE = 2.4;     // la palla va piu' veloce di chi corre
const MINIMO = .22;

function metri(punti){
  const c = curva(punti, 10);
  let l = 0;
  for (let i = 1; i < c.length; i++) l += Math.hypot(c[i].x - c[i - 1].x, c[i].y - c[i - 1].y);
  return l / UNITA_PER_METRO;
}

function analisi(a, b){
  const prima = new Map((a.elementi || []).map(function(e){ return [e.id, e]; }));
  /* le azioni di ogni giocatrice, con il momento e la durata */
  const azioni = [];
  (b.elementi || []).forEach(function(g){
    if (g.tipo !== 'giocatore') return;
    const g0 = prima.get(g.id);
    const passi = passiDi(g, g0);
    let da = g0;
    passi.forEach(function(s, i){
      const lungo = da ? metri([da].concat(s.via || [], [s])) : 0;
      azioni.push({id: g.id, indice: i, azione: s.azione, stadio: i > 0 ? 'seconde' : s.azione === 'blocco' ? 'blocchi' : 'movimenti',
                   durata: Math.max(MINIMO, lungo / METRI_PER_TEMPO_BASE)});
      da = s;
    });
  });
  const inizi = {};
  let t = 0, fineMovimenti = 0;
  ORDINE.forEach(function(s){
    const qui = azioni.filter(function(x){ return x.stadio === s; });
    if (!qui.length) return;
    const lungo = Math.max.apply(null, qui.map(function(x){ return x.durata; }));
    inizi[s] = t;
    qui.forEach(function(x){ x.da = t; x.a = t + x.durata; });
    t += lungo * .5;
  });
  /* la seconda azione di una giocatrice parte solo quando ha finito la prima */
  const ultimaDi = {};
  azioni.forEach(function(x){
    const prec = ultimaDi[x.id];
    if (prec && x.da < prec.a){ x.da = prec.a; x.a = x.da + x.durata; }
    ultimaDi[x.id] = x;
    fineMovimenti = Math.max(fineMovimenti, x.a);
  });
  /* palla: chi palleggia la porta; i passaggi arrivano con chi riceve */
  const portatori = new Map(), passaggi = new Map();
  (b.elementi || []).forEach(function(palla){
    if (palla.tipo !== 'palla') return;
    const pa = prima.get(palla.id);
    if (!pa || Math.hypot(palla.x - pa.x, palla.y - pa.y) < 1) return;
    if (!(palla.tappe && palla.tappe.length)){
      const chi = (b.elementi || []).find(function(g){
        return g.tipo === 'giocatore' && vicinaAllaSpalla(prima.get(g.id), pa) && vicinaAllaSpalla(g, palla) && passiDi(g, prima.get(g.id)).length;
      });
      if (chi){ portatori.set(palla.id, chi.id); return; }
    }
    const punti = percorsoPalla(a, b, palla.id) || [pa, palla];
    const durata = Math.max(MINIMO, metri(punti) / (METRI_PER_TEMPO_BASE * PASSAGGIO_PIU_VELOCE));
    /* La palla parte in tempo per arrivare con CHI RICEVE, non alla fine di TUTTI
       i movimenti: chi ha passato se ne va (a bloccare, a tagliare) e la palla non
       deve aspettare lui, restando ferma a mezz'aria. Se chi riceve non si muove,
       il passaggio parte subito (24 settembre 2026). */
    const riceve = (b.elementi || []).find(function(g){ return g.tipo === 'giocatore' && vicinaAllaSpalla(g, palla); });
    const fineRicevente = riceve ? azioni.filter(function(x){ return x.id === riceve.id; })
                                        .reduce(function(m, x){ return Math.max(m, x.a); }, 0) : 0;
    let da = Math.max(inizi.seconde != null ? inizi.seconde : (inizi.movimenti || 0), fineRicevente - durata);
    /* chi passa prima finisce la sua azione (il palleggio): poi parte la palla */
    const chiPassa = (a.elementi || []).find(function(g){ return g.tipo === 'giocatore' && vicinaAllaSpalla(g, pa); });
    if (chiPassa){
      /* 24 settembre 2026: la palla parte quando finisce il PALLEGGIO, non quando
         chi passa ha finito tutto. Dopo aver passato si taglia via, e il passaggio
         non aspetta il taglio: prima partiva alla fine di tutti i suoi movimenti e
         fino a li' la palla le restava in mano mentre correva senza averla piu'. */
      const palleggi = azioni.filter(function(x){ return x.id === chiPassa.id && x.azione === 'palleggio'; });
      palleggi.forEach(function(x){ da = Math.max(da, x.a); });
    }
    passaggi.set(palla.id, {da: da, a: da + durata});
  });
  let totale = Math.max(MINIMO, fineMovimenti);
  passaggi.forEach(function(p){ totale = Math.max(totale, p.a); });
  const norma = function(w){ return {da: w.da / totale, a: w.a / totale, curva: 'costante'}; };
  return {prima: prima, azioni: azioni, portatori: portatori, passaggi: passaggi, totale: totale, norma: norma};
}

function ritmo(a, b){
  const x = analisi(a, b);
  return function(eb, ea){
    if (eb.tipo === 'giocatore'){
      const sue = x.azioni.filter(function(z){ return z.id === eb.id; });
      if (!sue.length) return null;
      /* 9/12: la prima azione parte dolce, l'ultima frena; quelle in mezzo
         restano piatte, se no si fermerebbe a ogni cambio di direzione. */
      const finestre = sue.map(x.norma).map(function(w, i, tutte){
        return Object.assign({}, w, {curva: tutte.length === 1 ? 'naturale'
          : i === 0 ? 'partenza' : i === tutte.length - 1 ? 'arrivo' : 'costante'});
      });
      return {da: finestre[0].da, a: finestre[finestre.length - 1].a, passi: finestre, curva: 'naturale'};
    }
    if (eb.tipo === 'palla'){
      const chi = x.portatori.get(eb.id);
      if (chi){
        const prima = x.azioni.find(function(z){ return z.id === chi; });
        const ultima = x.azioni.filter(function(z){ return z.id === chi; }).pop();
        const g = (b.elementi || []).find(function(e){ return e.id === chi; });
        const q = x.prima.get(chi);
        const m = g && q ? Math.hypot(g.x - q.x, g.y - q.y) / UNITA_PER_METRO : 4;
        return Object.assign({portatore: chi, rimbalzi: Math.max(2, Math.round(m / 1.6))},
                             x.norma({da: prima.da, a: ultima.a}));
      }
      const p = x.passaggi.get(eb.id);
      return p ? x.norma(p) : null;
    }
    return null;
  };
}

/* quanto dura il tempo rispetto alla durata base: piu' strada, piu' tempo */
function durataRelativa(a, b){
  return analisi(a, b).totale;
}

/* la scia della palla durante l'animazione: nel basket no. Il passaggio si
   legge nel diagramma prima del movimento, poi si vede la palla che vola; una
   scia tratteggiata con la punta sembrava un altro passaggio (17/09). */
function sciaPalla(){
  return null;
}

return { SPORT, NOTAZIONE, UNITA_PER_METRO, MODI, creaSport, canestroDi, azioneDi, poseDi, passiDi, ritmo, durataRelativa, sciaPalla };
})();
/* ---- integrazioni/italbasket/lavagna.js ---- */
const __vdm_integrazioni_italbasket_lavagna_js = (function(){
/* La lavagna del motore VDM, dentro Italbasket Woman.
 *
 * E' il playbook di VDM Soccer Coach (src/renderer/app.js) con il campo da
 * basket: stesso modello (fasi = elenchi di elementi con id stabili), stesso
 * trascinamento, stessa animazione, stesso video. Qui pero' non c'e' un
 * lavoro con leghe e squadre: c'e' un gioco solo, quello aperto, e chi lo
 * apre (innesto.js) decide dove salvarlo.
 *
 * Il gioco:
 *   { formato: 1, modo: 'mezzo'|'intero', vista: {angolo}, difesa: bool,
 *     fasi: [ {id, nome, cartello?, elementi: [...]} ] }
 */

const M = __vdm_src_renderer_core_modello_js;
const { id } = __vdm_src_renderer_core_id_js;
const { Cronologia } = __vdm_src_renderer_core_cronologia_js;
const { Lettore } = __vdm_src_renderer_core_animazione_js;
const { Campo } = __vdm_src_renderer_ui_campo_js;
const { abilitaTrascinamento } = __vdm_src_renderer_ui_trascina_js;
const { esportaVideo, videoSupportato } = __vdm_src_renderer_ui_esportaVideo_js;
const { chiediTesto, conferma, avviso, aperta: finestraAperta, impostaNome } = __vdm_src_renderer_ui_finestra_js;
const { creaSport, canestroDi } = __vdm_src_renderer_sport_basket_js;
const { T, traduciPagina, nomeFase } = __vdm_src_renderer_core_lingua_js;

const $ = function(s){ return document.getElementById(s); };
/* fra un tempo e l'altro quasi niente: il gioco scorre (17/09) */
const PAUSA_FASE = 700;
/* le azioni del basket: gli strumenti in cima al campo */
const MOVIMENTI = ['taglio', 'palleggio', 'blocco'];
const AZIONI = MOVIMENTI.concat(['passaggio', 'tiro', 'palla', 'gomma']);
const GUIDA_AZIONE = {
  taglio: '<strong>Taglio:</strong> clic sulla giocatrice, poi clic sul percorso (i punti in mezzo fanno la curva) · doppio clic per finire',
  palleggio: '<strong>Palleggio:</strong> clic sul numero cerchiato, poi clic sul percorso · doppio clic per finire',
  blocco: '<strong>Blocco:</strong> clic sulla giocatrice, poi dove va a bloccare · doppio clic per finire · doppio clic sul numero = blocco da ferma · dopo il blocco, Taglio sulla stessa giocatrice = si butta dentro o si apre',
  gomma: '<strong>Gomma:</strong> clic su una giocatrice per togliere le sue azioni in questo tempo',
  passaggio: '<strong>Passaggio:</strong> clic sul numero cerchiato, poi clic su chi riceve',
  tiro: '<strong>Tiro:</strong> clicca chi tira',
  palla: '<strong>Palla:</strong> clic su un numero: lo cerchia, all\'inizio del tempo la palla ce l\'ha lei'
};
/* nessuna rosa: nel basket di Italbasket i numeri stanno sulle pedine */
const SENZA_ROSA = {rosa: [], rosaAvversario: []};

function giocoNuovo(modo){
  const sport = creaSport(modo);
  const p = sport.partenza();
  const elementi = [];
  p.attacco.forEach(function(g){
    elementi.push({id: id('gl'), tipo: 'giocatore', squadra: 'casa', n: g.n, x: g.x, y: g.y});
  });
  p.difesa.forEach(function(g){
    elementi.push({id: id('gl'), tipo: 'giocatore', squadra: 'avversari', n: g.n, x: g.x, y: g.y});
  });
  const pp = M.spalla(elementi[0]);
  elementi.push({id: id('palla'), tipo: 'palla', x: pp.x, y: pp.y});
  return {formato: 1, modo: sport.MODO, vista: {angolo: 0}, difesa: false,
          fasi: [{id: id('fase'), nome: T('Partenza'), elementi: elementi}]};
}

function Lavagna(opzioniLavagna){
  const marchio = opzioniLavagna.marchio || 'VDM';
  impostaNome(marchio);

  let gioco = null;
  let iFase = 0;
  let sport = null, campo = null, trascina = null;
  let strumento = 'normale', oggettoDaPosare = null, selezionato = null, giocatoriScelti = [];
  let avvisoPartenza = null;
  let modificato = false, esportando = false;
  let alSalva = null;
  const cronologia = Cronologia();

  /* ---------- il campo: si ricrea quando si passa da meta' campo a campo intero ---------- */
  function preparaCampo(modo){
    sport = creaSport(modo);
    const vecchio = $('vlCampo');
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.id = 'vlCampo';
    svg.setAttribute('class', 'vl-campo');
    vecchio.parentNode.replaceChild(svg, vecchio);
    campo = Campo(svg, sport);
    trascina = abilitaTrascinamento(campo, sport, {
      alRilascio: spostata,
      modo: function(){ return strumento; },
      clic: clicTratto,
      seleziona: selezionaDalCampo,
      zona: {
        crea: creaZona,
        sposta: function(idZ, x, y){ modificaGeometria(idZ, {x: x, y: y}); },
        ridimensiona: function(idZ, w, h){ modificaGeometria(idZ, {w: w, h: h}); }
      },
      scritta: { crea: creaScritta },
      misura: { crea: creaMisura, spostaCapo: spostaCapoMisura },
      posa: posaOggetto,
      giocatoreCliccato: function(idG){
        if (strumento === 'linea') puntoLinea(idG);
        else if (strumento === 'evidenza') sceltaEvidenza(idG);
        else if (strumento === 'passaggio') passaA(idG);
        else if (strumento === 'tiro') tiraDa(idG);
        else if (strumento === 'palla'){ selezionato = idG; daiLaPalla(); }
        else if (strumento === 'gomma') cancellaAzioni(idG);
      }
    });
    campo.impostaCampo(null);
    svg.addEventListener('mousemove', function(ev){
      if (!tratto) return;
      const q = campo.inMetri(ev);
      if (q){ puntatore = {x: q.x, y: q.y}; mostraTratto(); }
    });
    svg.addEventListener('dblclick', function(ev){ if (tratto){ ev.preventDefault(); finisciTratto(); } });
  }

  const lettore = Lettore({
    disegna: function(f, segmento, p){
      campo.disegnaFotogramma(f, SENZA_ROSA, opzioni(), {
        punti: sport.sciaPalla(gioco.fasi[segmento], gioco.fasi[segmento + 1]),
        gesti: sport.poseDi ? sport.poseDi(gioco.fasi[segmento], gioco.fasi[segmento + 1]) : null,
        gestiPrima: sport.poseDi ? sport.poseDi(
          gioco.fasi[segmento > 0 ? segmento - 1 : segmento],
          gioco.fasi[segmento > 0 ? segmento : segmento + 1]) : null,
        avanzamento: p
      });
    },
    suFase: function(i){ iFase = i; disegnaFasi(); stato(T('fase {a} → {b}', {a: i + 1, b: i + 2})); },
    inPausa: function(i){
      iFase = i;
      campo.disegnaDiagramma(gioco.fasi[i], gioco.fasi[i + 1] || null, SENZA_ROSA,
        i > 0 && sport.poseDi
          ? Object.assign({}, opzioni(), {gestiPrima: sport.poseDi(gioco.fasi[i - 1], gioco.fasi[i]), avanzamento: 0})
          : opzioni());
      disegnaFasi();
      stato(T('fase {n} di {tot}', {n: i + 1, tot: gioco.fasi.length}));
    },
    alTermine: function(){ iFase = gioco.fasi.length - 1; ferma(); disegna(); },
    durataCartello: function(i){ return M.durataCartello(gioco.fasi[i]); },
    mostraCartello: function(i){ mostraCartello(i == null ? null : gioco.fasi[i]); },
    /* il ritmo del basket: blocco, poi chi lo usa, poi il passaggio */
    ritmo: function(a, b){ return sport.ritmo(a, b); },
    durataRelativa: function(a, b){ return sport.durataRelativa(a, b); },
    /* prima di muoversi si legge il diagramma */
    pausaIniziale: 1700
  });

  function opzioni(){
    const angolo = angoloVista();
    return {avversari: !!gioco.difesa, ruoli: false, spessore: angolo > 0, angolo: angolo};
  }
  function angoloVista(){ return gioco && gioco.vista && gioco.vista.angolo ? gioco.vista.angolo : 0; }
  function giroVista(){ return angoloVista() && gioco.vista.giro ? gioco.vista.giro : 0; }
  function stato(testo){ $('vlStato').textContent = testo; }
  function segna(){ cronologia.segna(gioco); modificato = true; }
  function fase(){ return gioco.fasi[iFase]; }

  /* ---------- il cartello ---------- */
  let fineAnteprima = null;
  function mostraCartello(f){
    const box = $('vlCartello');
    if (!f || !M.haCartello(f)){ box.hidden = true; return; }
    $('vlCartelloTitolo').textContent = f.cartello.titolo || '';
    $('vlCartelloTesto').textContent = f.cartello.testo || '';
    box.hidden = false;
  }

  /* il menu Vista ha tre scatti: col cursore dell'altezza in mezzo la
     casella restava vuota, e messa qui dentro i gestori non la vedeva
     disegna(). Dichiarata come funzione del modulo, la vedono tutti. */
  function vistaNelMenu(a){
    const m = $('vlVista');
    const fisso = Array.prototype.some.call(m.options, function(o){
      return o.value === String(a) && !o.hasAttribute('data-misura');
    });
    let su = m.querySelector('option[data-misura]');
    if (fisso){ if (su) su.remove(); m.value = String(a); return; }
    if (!su){ su = document.createElement('option'); su.setAttribute('data-misura', '1'); m.appendChild(su); }
    su.value = String(a);
    su.textContent = 'Su misura (' + a + '\u00b0)';
    m.value = String(a);
  }

  /* ---------- disegno ---------- */
  function disegna(){
    if (!gioco) return;
    if (iFase >= gioco.fasi.length) iFase = gioco.fasi.length - 1;
    campo.impostaProspettiva(angoloVista(), giroVista());
    vistaNelMenu(angoloVista());
    $('vlGiroBox').hidden = !angoloVista();
    $('vlAltezzaVista').value = String(angoloVista());
    $('vlAltezzaNum').textContent = angoloVista() + '\u00b0';
    $('vlGiroVista').value = String(giroVista());
    $('vlModo').value = gioco.modo;
    $('vlDifesa').checked = !!gioco.difesa;
    campo.disegnaDiagramma(fase(), gioco.fasi[iFase + 1] || null, SENZA_ROSA,
                  Object.assign(opzioni(), {selezionata: selezionato}));
    disegnaPannelli(fase());
    disegnaCartello(fase());
    $('vlAvvisoPartenza').hidden = !(avvisoPartenza && iFase === 0);
    [['vlStrumentoZona', 'zona'], ['vlStrumentoLinea', 'linea'], ['vlStrumentoEvidenza', 'evidenza'],
     ['vlStrumentoScritta', 'scritta'], ['vlStrumentoMisura', 'misura']].forEach(function(c){
      $(c[0]).classList.toggle('vl-attivo', strumento === c[1]);
    });
    document.querySelectorAll('#vlAzioni .vl-azione').forEach(function(b){
      b.classList.toggle('vl-attivo', b.dataset.strumento === strumento);
    });
    const svg = $('vlCampo');
    ['misura', 'scritta', 'zona', 'posa'].concat(AZIONI).forEach(function(m){ svg.classList.toggle('modo-' + m, strumento === m); });
    svg.classList.toggle('modo-linea', strumento === 'linea' || strumento === 'evidenza');
    const scegliendo = strumento === 'linea' || strumento === 'evidenza' || strumento === 'posa';
    const azione = AZIONI.indexOf(strumento) >= 0;
    $('vlGuida').hidden = !scegliendo && !azione && !avvisoRegola;
    if (!azione && !scegliendo && avvisoRegola) $('vlGuidaTesto').innerHTML = '<strong>' + T('Attenzione:') + '</strong> ' + avvisoRegola;
    $('vlFineScelta').hidden = azione && !tratto;
    $('vlAnnullaScelta').hidden = azione && !tratto;
    if (tratto){ $('vlFineScelta').textContent = T('✔ Fine tratto'); $('vlFineScelta').disabled = false; }
    else $('vlFineScelta').textContent = T('Fine');
    if (strumento !== 'posa') $('vlAggiungi').value = '';
    if (azione){
      $('vlGuidaTesto').innerHTML = avvisoRegola ? '<strong>' + T('Attenzione:') + '</strong> ' + avvisoRegola
        : T(GUIDA_AZIONE[strumento]) + ' · ' + T('tempo {n}', {n: iFase + 1}) + ' · ' + T('Esc per Sposta');
    } else if (strumento === 'posa'){
      $('vlGuidaTesto').innerHTML = T('<strong>Aggiungi:</strong> clicca sul campo per mettere {cosa}, anche più volte · Esc o Fine per smettere',
        {cosa: nomeOggetto(oggettoDaPosare).toLowerCase()});
      $('vlFineScelta').disabled = false;
    } else if (scegliendo){
      $('vlGuidaTesto').innerHTML = strumento === 'linea'
        ? T("<strong>Linea:</strong> clicca le giocatrici da unire, nell'ordine · clic sulla prima per chiudere · Invio per finire")
        : T("<strong>Evidenzia:</strong> clicca una o più giocatrici (di nuovo per toglierla) · Invio per finire");
      $('vlFineScelta').disabled = giocatoriScelti.length < (strumento === 'linea' ? 2 : 1);
    }
    const puntiScelti = giocatoriScelti.map(function(idG){ return M.elementoDi(fase(), idG); }).filter(Boolean);
    campo.anteprima(strumento === 'linea' ? puntiScelti : strumento === 'evidenza' ? {cerchi: puntiScelti}
      /* con un'azione scelta si vedono le fini da cui ripartire */
      : TRATTI.indexOf(strumento) >= 0 && !tratto ? {fini: finiDelleAzioni(strumento === 'passaggio')} : null);
    $('vlPlay').disabled = gioco.fasi.length < 2;
    $('vlAggiungiFase').disabled = !gioco.fasi[iFase + 1];
    $('vlVideo').disabled = gioco.fasi.length < 2 || esportando;
    $('vlAnnulla').disabled = cronologia.vuota();
    if (!lettore.inCorso()) stato(T(gioco.fasi.length === 1 ? '{n} fase' : '{n} fasi', {n: gioco.fasi.length}));
    disegnaFasi();
  }

  function disegnaFasi(){
    const box = $('vlFasi');
    box.innerHTML = '';
    gioco.fasi.forEach(function(f, i){
      const chip = document.createElement('div');
      chip.className = 'vl-chip' + (i === iFase ? ' vl-on' : '');
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'vl-scegli';
      b.innerHTML = '<span class="vl-num">' + (i + 1) + '.</span> <span class="vl-et"></span>' +
                    (M.haCartello(f) ? ' <span class="vl-ha-cartello" title="' + T('Ha un cartello prima') + '">▣</span>' : '');
      b.querySelector('.vl-et').textContent = nomeFase(f.nome);
      b.title = T('Doppio clic per cambiare nome');
      b.onclick = function(){ ferma(); iFase = i; disegna(); };
      b.ondblclick = async function(){
        const v = await chiediTesto(T('Nome della fase'), T('es. Blocco del 5 per l\'1'), f.nome);
        if (v == null) return;
        segna();
        f.nome = v;
        disegna();
      };
      chip.appendChild(b);
      if (gioco.fasi.length > 1){
        const x = document.createElement('button');
        x.type = 'button';
        x.className = 'vl-elimina';
        x.textContent = '×';
        x.title = T('elimina la fase');
        x.onclick = function(ev){
          ev.stopPropagation();
          ferma();
          segna();
          gioco.fasi.splice(i, 1);
          if (iFase >= gioco.fasi.length) iFase = gioco.fasi.length - 1;
          disegna();
        };
        chip.appendChild(x);
      }
      box.appendChild(chip);
    });
  }

  /* ---------- sul campo ---------- */
  /* ---- il diagramma del basket ----
   * La scheda aperta (iFase) mostra le giocatrici dove sono all'inizio del
   * tempo; i simboli si disegnano sopra e scrivono la fase dopo (iFase + 1):
   * dove arriva chi taglia, palleggia o va a bloccare, e a chi va la palla.
   * Le regole del basket: il numero cerchiato ha la palla e puo' solo
   * palleggiare o passare; le altre possono tagliare o bloccare. */
  function faseDopo(){
    if (!gioco.fasi[iFase + 1]) gioco.fasi.splice(iFase + 1, 0, M.faseDa(fase(), T('Tempo {n}', {n: iFase + 2})));
    return gioco.fasi[iFase + 1];
  }
  function portatore(f){
    let chi = null;
    const palle = (f.elementi || []).filter(function(e){ return e.tipo === 'palla'; });
    (f.elementi || []).forEach(function(g){
      if (chi || g.tipo !== 'giocatore') return;
      if (palle.some(function(b){ return Math.hypot(b.x - (g.x + 1.9), b.y - (g.y - 1.9)) < 0.6; })) chi = g.id;
    });
    return chi;
  }
  function pallaDi(f){ return (f.elementi || []).find(function(e){ return e.tipo === 'palla'; }) || null; }
  /* l'avviso di una regola resta finche' non si cambia strumento */
  let avvisoRegola = null;
  function avvisa(testo){ avvisoRegola = T(testo); }

  /* dove va la palla nella fase dopo: se si era gia' mossa, chi l'aveva
     diventa una tappa (piu' passaggi di fila nello stesso tempo) */
  function muoviPalla(el, p, prima){
    const prec = prima ? M.elementoDi(prima, el.id) : null;
    const giaMossa = prec && Math.hypot(el.x - prec.x, el.y - prec.y) > 1;
    if (giaMossa && Math.hypot(p.x - el.x, p.y - el.y) > 1){
      const chi = M.portatoreDi(gioco.fasi[iFase + 1] || fase(), el);
      el.tappe = (el.tappe || []).concat([chi ? {giocatore: chi} : {x: el.x, y: el.y}]);
    }
    el.x = p.x; el.y = p.y;
  }

  function spostata(idElemento, x, y){
    const inizio = fase();
    const el = M.elementoDi(inizio, idElemento);
    if (!el) return;
    if (MOVIMENTI.indexOf(strumento) >= 0 && el.tipo === 'giocatore'){
      const conPalla = portatore(inizio) === idElemento;
      let azione = strumento;
      if (conPalla && azione === 'taglio') azione = 'palleggio';
      if (conPalla && azione === 'blocco'){ avvisa("chi ha la palla (numero cerchiato) non blocca: palleggia o passa"); disegna(); return; }
      if (!conPalla && azione === 'palleggio'){ avvisa("palleggia solo chi ha la palla (numero cerchiato): questo è diventato un taglio"); azione = 'taglio'; }
      else avvisoRegola = null;
      segna();
      const fine = faseDopo();
      const g = M.elementoDi(fine, idElemento);
      if (!g){ disegna(); return; }
      const era = {x: g.x, y: g.y};
      const pallaQui2 = (fine.elementi || []).find(function(e){ return e.tipo === 'palla'; }) || null;
      const suaLaPalla2 = !!pallaQui2 && (Math.hypot(pallaQui2.x - (era.x + 1.9), pallaQui2.y - (era.y - 1.9)) < 1.6 || M.portatoreDi(fase(), pallaQui2) === idElemento);
      g.x = x; g.y = y; g.azione = azione;
      /* nel palleggio la palla va con lei (anche se non era esattamente sulla spalla) */
      fine.elementi.forEach(function(b){
        if (b.tipo === 'palla' && (suaLaPalla2 || Math.hypot(b.x - (era.x + 1.9), b.y - (era.y - 1.9)) < 0.6)){ b.x = x + 1.9; b.y = y - 1.9; }
      });
      if ($('vlPropaga').checked){
        for (let k = iFase + 2; k < gioco.fasi.length; k++){
          const q = M.elementoDi(gioco.fasi[k], idElemento);
          if (!q || Math.hypot(q.x - era.x, q.y - era.y) > 0.4) break;
          q.x = x; q.y = y;
        }
      }
      disegna();
      return;
    }
    /* Sposta: si sistemano le posizioni di partenza del tempo */
    segna();
    if (el.tipo === 'palla'){
      muoviPalla(el, trascina.agganciaPalla(inizio, x, y), iFase > 0 ? gioco.fasi[iFase - 1] : null);
    } else {
      const era = {x: el.x, y: el.y};
      el.x = x; el.y = y;
      const palle = [];
      inizio.elementi.forEach(function(b){
        if (b.tipo === 'palla' && Math.hypot(b.x - (era.x + 1.9), b.y - (era.y - 1.9)) < 0.6){ b.x = x + 1.9; b.y = y - 1.9; palle.push(b.id); }
      });
      if ($('vlPropaga').checked){
        for (let k = iFase + 1; k < gioco.fasi.length; k++){
          const q = M.elementoDi(gioco.fasi[k], idElemento);
          if (!q || Math.hypot(q.x - era.x, q.y - era.y) > 0.4) break;
          q.x = x; q.y = y;
          gioco.fasi[k].elementi.forEach(function(b){
            if (palle.indexOf(b.id) >= 0 && Math.hypot(b.x - (era.x + 1.9), b.y - (era.y - 1.9)) < 0.6){ b.x = x + 1.9; b.y = y - 1.9; }
          });
        }
      }
    }
    disegna();
  }

  /* ---- disegnare come sul playbook: clic dopo clic ----
   * Il primo clic e' sulla giocatrice che fa l'azione; i clic in mezzo sono
   * la curva; il doppio clic (o Invio, o «Fine tratto») chiude. Il passaggio
   * si chiude da solo cliccando chi riceve. */
  let tratto = null;          // {strumento, id, punti: [{x,y}]}
  let puntatore = null;
  const TRATTI = ['taglio', 'palleggio', 'blocco', 'passaggio'];

  function mostraTratto(){
    if (!tratto){ campo.anteprima(null); return; }
    const punti = tratto.punti.concat(puntatore ? [puntatore] : []);
    const stile = tratto.strumento === 'passaggio' ? 'passaggio' : tratto.azione;
    campo.anteprima({tratto: {punti: punti, stile: stile}});
  }

  /* la giocatrice la cui azione in questo tempo finisce vicino al clic */
  function finiDelleAzioni(soloChiHaLaPalla){
    const fine = gioco.fasi[iFase + 1];
    if (!fine) return [];
    const palla = pallaDi(fine);
    const conPalla = palla ? M.portatoreDi(fine, palla) : null;
    const lista = [];
    fine.elementi.forEach(function(g){
      if (g.tipo !== 'giocatore') return;
      if (soloChiHaLaPalla && g.id !== conPalla) return;
      const g0 = M.elementoDi(fase(), g.id);
      if (!g0 || !sport.passiDi(g, g0).length || Math.hypot(g.x - g0.x, g.y - g0.y) < 1) return;
      lista.push({id: g.id, x: g.x, y: g.y});
    });
    return lista;
  }
  /* chi si intende col clic: la fine di un'azione o un numero, il piu' vicino vince */
  function sceltaDelClic(q, idG, soloChiHaLaPalla){
    const fine = allaFineDiUnAzione(q, soloChiHaLaPalla, true);
    if (!idG) return fine ? fine.id : null;
    if (!fine) return idG;
    const g = M.elementoDi(fase(), idG);
    const dNumero = g ? Math.hypot(q.x - g.x, q.y - g.y) : Infinity;
    return fine.d < dNumero ? fine.id : idG;
  }
  function allaFineDiUnAzione(q, soloChiHaLaPalla, conDistanza){
    const fine = gioco.fasi[iFase + 1];
    if (!fine) return null;
    let chi = null, minima = 5;
    const palla = pallaDi(fine);
    const conPalla = palla ? M.portatoreDi(fine, palla) : null;
    fine.elementi.forEach(function(g){
      if (g.tipo !== 'giocatore') return;
      if (soloChiHaLaPalla && g.id !== conPalla) return;
      const g0 = M.elementoDi(fase(), g.id);
      if (!g0 || !sport.passiDi(g, g0).length) return;
      const d = Math.hypot(q.x - g.x, q.y - g.y);
      if (d < minima){ minima = d; chi = g.id; }
    });
    return conDistanza ? (chi ? {id: chi, d: minima} : null) : chi;
  }

  function clicTratto(q, idG){
    if (TRATTI.indexOf(strumento) < 0) return false;
    const inizio = fase();
    if (!tratto){
      /* si parte anche dalla fine di un'azione gia' disegnata: il passaggio dalla
         fine del palleggio, il taglio dalla T del blocco */
      idG = sceltaDelClic(q, idG, strumento === 'passaggio');
      if (!idG){ avvisa(strumento === 'passaggio' ? 'parti da chi ha la palla: il numero cerchiato o la fine del suo palleggio' : 'parti da una giocatrice: clic sul suo numero'); disegna(); return true; }
      const g = M.elementoDi(inizio, idG);
      if (!g) return true;
      const fine = gioco.fasi[iFase + 1];
      /* chi ha la palla adesso: a inizio tempo, o dopo i passaggi gia' disegnati */
      const pallaFine = fine ? pallaDi(fine) : null;
      const chiHa = pallaFine ? M.portatoreDi(fine, pallaFine) : portatore(inizio);
      const conPalla = portatore(inizio) === idG;
      let azione = strumento;
      if (strumento === 'passaggio'){
        if (chiHa !== idG){ avvisa('passa solo chi ha la palla: parti dal numero cerchiato'); disegna(); return true; }
      } else {
        if (conPalla && azione === 'taglio') azione = 'palleggio';
        if (conPalla && azione === 'blocco'){ avvisa('chi ha la palla (numero cerchiato) non blocca: palleggia o passa'); disegna(); return true; }
        if (!conPalla && azione === 'palleggio'){ avvisa('palleggia solo chi ha la palla (numero cerchiato): questo è un taglio'); azione = 'taglio'; }
      }
      avvisoRegola = azione !== strumento && strumento === 'palleggio' ? avvisoRegola : null;
      /* se in questo tempo ha gia' fatto un'azione, la nuova parte da dove e' arrivata */
      const gFine = fine ? M.elementoDi(fine, idG) : null;
      const giaInAzione = gFine && sport.passiDi(gFine, g).length;
      const partenza = giaInAzione ? gFine : g;
      tratto = {strumento: strumento, azione: azione, id: idG, punti: [{x: partenza.x, y: partenza.y}]};
      disegna();
      mostraTratto();
      return true;
    }
    if (tratto.strumento === 'passaggio'){
      /* chi riceve: il suo numero, o la fine del suo taglio */
      idG = sceltaDelClic(q, idG, false);
      if (idG && idG !== tratto.id){ const chi = idG; tratto = null; campo.anteprima(null); passaA(chi); }
      return true;
    }
    /* i clic sul numero di partenza (o doppi) non fanno curve: niente riccioli */
    const ultimo = tratto.punti[tratto.punti.length - 1], primo = tratto.punti[0];
    if (Math.hypot(q.x - ultimo.x, q.y - ultimo.y) > 1.5 && Math.hypot(q.x - primo.x, q.y - primo.y) > 3.2) tratto.punti.push({x: q.x, y: q.y});
    mostraTratto();
    return true;
  }

  function finisciTratto(){
    if (!tratto) return;
    const t = tratto;
    tratto = null; puntatore = null;
    campo.anteprima(null);
    if (t.strumento === 'passaggio'){ disegna(); return; }
    const inizioG = M.elementoDi(fase(), t.id);
    const fineEsiste = gioco.fasi[iFase + 1];
    const prima = fineEsiste ? M.elementoDi(fineEsiste, t.id) : null;
    const esistenti = prima ? sport.passiDi(prima, inizioG) : [];
    let nuovo = null;
    if (t.punti.length >= 2){
      const arrivo = t.punti[t.punti.length - 1];
      nuovo = {azione: t.azione, x: arrivo.x, y: arrivo.y};
      if (t.punti.length > 2) nuovo.via = t.punti.slice(1, -1);
    } else if (t.azione === 'blocco'){
      /* un clic solo col Blocco: blocca da ferma (di nuovo: lo toglie) */
      if (esistenti.length === 1 && esistenti[0].azione === 'blocco' && prima && Math.hypot(prima.x - inizioG.x, prima.y - inizioG.y) < 1){
        segna(); delete prima.azione; disegna(); return;
      }
      const dove = prima || inizioG;
      nuovo = {azione: 'blocco', x: dove.x, y: dove.y};
    }
    if (!nuovo){ disegna(); return; }
    segna();
    const fine = faseDopo();
    const g = M.elementoDi(fine, t.id);
    if (!g){ disegna(); return; }
    const era = {x: g.x, y: g.y};
    /* DI CHI E' LA PALLA, deciso PRIMA di muovere la giocatrice (23/09,
     * Vince: "quando palleggia nell'animazione la palla non rimane con il
     * giocatore ma resta ferma nella posizione e da li passa"). Prima la
     * palla seguiva il palleggio solo se stava esattamente sulla spalla
     * (mezzo metro di tolleranza): nei giochi ricostruiti dal disegno del
     * playbook sta poco piu' in la' e restava indietro. */
    const pallaQui = (fine.elementi || []).find(function(e){ return e.tipo === 'palla'; }) || null;
    const suaLaPalla = !!pallaQui && (Math.hypot(pallaQui.x - (era.x + 1.9), pallaQui.y - (era.y - 1.9)) < 1.6 || M.portatoreDi(fase(), pallaQui) === t.id);
    /* le azioni in fila: dopo il blocco ci si butta dentro o ci si apre */
    const tutti = esistenti.map(function(s){
      const c = {azione: s.azione || 'taglio', x: s.x, y: s.y};
      if (s.via && s.via.length) c.via = s.via;
      return c;
    }).concat([nuovo]);
    g.x = nuovo.x; g.y = nuovo.y; g.azione = nuovo.azione;
    if (tutti.length === 1){
      if (nuovo.via) g.via = nuovo.via; else delete g.via;
      delete g.passi;
    } else {
      g.passi = tutti;
      delete g.via;
    }
    /* nel palleggio la palla va con lei */
    fine.elementi.forEach(function(b){
      if (b.tipo === 'palla' && (suaLaPalla || Math.hypot(b.x - (era.x + 1.9), b.y - (era.y - 1.9)) < 0.6)){ b.x = g.x + 1.9; b.y = g.y - 1.9; }
    });
    if ($('vlPropaga').checked){
      for (let k = iFase + 2; k < gioco.fasi.length; k++){
        const q = M.elementoDi(gioco.fasi[k], t.id);
        if (!q || Math.hypot(q.x - era.x, q.y - era.y) > 0.4) break;
        q.x = g.x; q.y = g.y;
      }
    }
    disegna();
  }

  /* la Gomma: le azioni di una giocatrice in questo tempo si tolgono */
  function cancellaAzioni(idG){
    const fine = gioco.fasi[iFase + 1];
    const g0 = M.elementoDi(fase(), idG), g = fine && M.elementoDi(fine, idG);
    if (!g || !g0) return;
    segna();
    const era = {x: g.x, y: g.y};
    g.x = g0.x; g.y = g0.y;
    delete g.azione; delete g.via; delete g.passi;
    const b = pallaDi(fine), b0 = pallaDi(fase());
    if (b && b0){
      const suDiLei = Math.hypot(b.x - (era.x + 1.9), b.y - (era.y - 1.9)) < 0.6;
      const tappaSua = (b.tappe || []).some(function(tp){ return tp.giocatore === idG; });
      if (suDiLei || tappaSua){ b.x = b0.x; b.y = b0.y; delete b.tappe; }
    }
    for (let k = iFase + 2; k < gioco.fasi.length; k++){
      const q = M.elementoDi(gioco.fasi[k], idG);
      if (!q || Math.hypot(q.x - era.x, q.y - era.y) > 0.4) break;
      q.x = g0.x; q.y = g0.y;
    }
    disegna();
  }
  function annullaTratto(){ tratto = null; puntatore = null; campo.anteprima(null); }

  /* un clic su una giocatrice: col Blocco scelto, blocca da ferma */
  function selezionaDalCampo(idSel){
    const g = idSel && M.elementoDi(fase(), idSel);
    if (strumento === 'blocco' && g && g.tipo === 'giocatore'){
      if (portatore(fase()) === idSel){ avvisa("chi ha la palla (numero cerchiato) non blocca: palleggia o passa"); disegna(); return; }
      segna();
      const qui = M.elementoDi(faseDopo(), idSel);
      if (qui.azione === 'blocco') delete qui.azione; else qui.azione = 'blocco';
      disegna();
      return;
    }
    selezionato = idSel;
    disegna();
  }

  function passaA(idG){
    const inizio = fase();
    const palla = pallaDi(inizio);
    if (!palla){ avvisa("nessuna ha la palla: clicca una giocatrice e «Dai la palla»"); disegna(); return; }
    const fine = gioco.fasi[iFase + 1];
    const pallaFine = fine ? pallaDi(fine) : null;
    const chiHa = fine && pallaFine ? M.portatoreDi(fine, pallaFine) : portatore(inizio);
    if (chiHa === idG) return;                       // ce l'ha gia'
    segna();
    const f = faseDopo();
    const qui = M.elementoDi(f, idG);
    if (!qui){ disegna(); return; }
    muoviPalla(pallaDi(f), M.spalla(qui), inizio);
    disegna();
  }

  function tiraDa(idG){
    const inizio = fase();
    if (!pallaDi(inizio)){ avvisa("nessuna ha la palla: clicca una giocatrice e «Dai la palla»"); disegna(); return; }
    segna();
    const f = faseDopo();
    const qui = M.elementoDi(f, idG);
    if (!qui){ disegna(); return; }
    let b = pallaDi(f);
    /* se la palla non ce l'ha lei, prima le arriva */
    if (Math.hypot(b.x - (qui.x + 1.9), b.y - (qui.y - 1.9)) >= 0.6) muoviPalla(b, M.spalla(qui), inizio);
    b = pallaDi(f);
    muoviPalla(b, canestroDi(gioco.modo), inizio);
    disegna();
  }

  /* all'inizio del tempo la palla ce l'ha lei */
  function daiLaPalla(){
    const g = selezionato && M.elementoDi(fase(), selezionato);
    if (!g || g.tipo !== 'giocatore') return;
    segna();
    let b = pallaDi(fase());
    if (!b){ b = M.pallaNuova(0, 0); fase().elementi.push(b); }
    const era = {x: b.x, y: b.y};
    b.x = g.x + 1.9; b.y = g.y - 1.9;
    delete b.tappe;
    for (let k = iFase + 1; k < gioco.fasi.length; k++){
      const q = pallaDi(gioco.fasi[k]);
      if (!q){ gioco.fasi[k].elementi.push(M.copia(b)); continue; }
      if (Math.hypot(q.x - era.x, q.y - era.y) > 0.4) break;
      const gk = M.elementoDi(gioco.fasi[k], g.id);
      if (gk){ q.x = gk.x + 1.9; q.y = gk.y - 1.9; }
    }
    disegna();
  }

  function costruisciAvvisoPartenza(){
    $('vlPassaggioInFaseNuova').onclick = function(){
      const a = avvisoPartenza;
      avvisoPartenza = null;
      const f0 = gioco.fasi[0], palla0 = a && M.elementoDi(f0, a.idPalla);
      if (!palla0){ disegna(); return; }
      segna();
      palla0.x = a.da.x; palla0.y = a.da.y;
      const nuova = M.faseDa(f0, T('Primo passaggio'));
      const palla1 = M.elementoDi(nuova, a.idPalla);
      palla1.x = a.a.x; palla1.y = a.a.y;
      gioco.fasi.splice(1, 0, nuova);
      iFase = 1;
      disegna();
    };
    $('vlLasciaPartenza').onclick = function(){ avvisoPartenza = null; disegna(); };
  }

  /* ---------- cartelli ---------- */
  function disegnaCartello(f){
    const c = f.cartello;
    $('vlAggiungiCartello').hidden = !!c;
    $('vlPannelloCartello').hidden = !c;
    if (!c) return;
    $('vlTitoloPannelloCartello').textContent = T('Cartello prima della fase {n}', {n: iFase + 1});
    const t = $('vlCartelloTitoloInput'), x = $('vlCartelloTestoInput');
    if (document.activeElement !== t) t.value = c.titolo || '';
    if (document.activeElement !== x) x.value = c.testo || '';
  }

  function costruisciCartello(){
    $('vlAggiungiCartello').onclick = function(){
      segna();
      fase().cartello = {titolo: '', testo: ''};
      disegna();
      $('vlCartelloTitoloInput').focus();
    };
    $('vlTogliCartello').onclick = function(){
      segna();
      delete fase().cartello;
      mostraCartello(null);
      disegna();
    };
    [['vlCartelloTitoloInput', 'titolo', 60], ['vlCartelloTestoInput', 'testo', 300]].forEach(function(c){
      const campoTesto = $(c[0]);
      campoTesto.addEventListener('focus', function(){ segna(); });
      campoTesto.addEventListener('input', function(){
        const f = fase();
        if (!f.cartello) return;
        f.cartello[c[1]] = this.value.slice(0, c[2]);
        disegnaFasi();
      });
    });
    $('vlAnteprimaCartello').onclick = function(){
      const f = fase();
      if (!M.haCartello(f)) return;
      ferma();
      mostraCartello(f);
      if (fineAnteprima) clearTimeout(fineAnteprima);
      fineAnteprima = setTimeout(function(){ fineAnteprima = null; if (!lettore.inCorso()) mostraCartello(null); }, M.durataCartello(f));
    };
    $('vlCartello').addEventListener('click', function(){ if (!lettore.inCorso()) mostraCartello(null); });
  }

  /* ---------- zone, scritte, misure, linee, evidenze ---------- */
  /* un elemento nuovo: nella fase aperta, e con propaga anche nelle successive */
  function metti(elemento){
    fase().elementi.push(elemento);
    if ($('vlPropaga').checked){
      for (let k = iFase + 1; k < gioco.fasi.length; k++) gioco.fasi[k].elementi.push(M.copia(elemento));
    }
  }

  function creaZona(x, y, w, h){
    segna();
    const z = M.zonaNuova(x, y, w, h, 'rigata', 'giallo');
    metti(z);
    selezionato = z.id;
    strumento = 'normale';
    disegna();
  }

  function modificaGeometria(idElemento, cambio){
    const z = M.elementoDi(fase(), idElemento);
    if (!z) return;
    segna();
    const misure = ['x', 'y', 'w', 'h'].filter(function(k){ return typeof z[k] === 'number'; });
    const era = {};
    misure.forEach(function(k){ era[k] = z[k]; });
    Object.assign(z, cambio);
    if ($('vlPropaga').checked){
      for (let k = iFase + 1; k < gioco.fasi.length; k++){
        const q = M.elementoDi(gioco.fasi[k], idElemento);
        if (!q) break;
        const uguale = misure.every(function(m){ return typeof q[m] === 'number' && Math.abs(q[m] - era[m]) < .4; });
        if (!uguale) break;
        Object.assign(q, cambio);
      }
    }
    selezionato = idElemento;
    disegna();
  }

  function creaMisura(da, a){
    segna();
    const ms = M.misuraNuova(da, a);
    metti(ms);
    selezionato = ms.id;
    strumento = 'normale';
    disegna();
  }

  function spostaCapoMisura(idMisura, indice, capo){
    const ms = M.elementoDi(fase(), idMisura);
    if (!ms) return;
    segna();
    const era = JSON.stringify(ms.capi[indice]);
    ms.capi[indice] = capo;
    if ($('vlPropaga').checked){
      for (let k = iFase + 1; k < gioco.fasi.length; k++){
        const q = M.elementoDi(gioco.fasi[k], idMisura);
        if (!q || JSON.stringify(q.capi[indice]) !== era) break;
        q.capi[indice] = M.copia(capo);
      }
    }
    selezionato = idMisura;
    disegna();
  }

  function creaScritta(dove){
    segna();
    const sc = M.scrittaNuova(dove);
    metti(sc);
    selezionato = sc.id;
    strumento = 'normale';
    disegna();
    const campoTesto = $('vlTestoScritta');
    campoTesto.focus();
    campoTesto.select();
  }

  function impostaElemento(chiave, valore, senzaCronologia){
    if (!selezionato) return;
    if (!senzaCronologia) segna();
    gioco.fasi.forEach(function(f){
      const z = M.elementoDi(f, selezionato);
      if (z) z[chiave] = valore;
    });
    disegna();
  }

  function togliSelezionato(ovunque){
    if (!selezionato) return;
    segna();
    const idVia = selezionato;
    gioco.fasi.forEach(function(f, k){
      if (ovunque || k >= iFase) f.elementi = f.elementi.filter(function(e){ return e.id !== idVia; });
    });
    selezionato = null;
    disegna();
  }

  function sceltaEvidenza(idG){
    const i = giocatoriScelti.indexOf(idG);
    if (i >= 0) giocatoriScelti.splice(i, 1);
    else giocatoriScelti.push(idG);
    disegna();
  }
  function finisciEvidenza(){
    const scelti = giocatoriScelti;
    giocatoriScelti = [];
    strumento = 'normale';
    if (!scelti.length){ disegna(); return; }
    segna();
    const v = M.evidenzaNuova(scelti);
    metti(v);
    selezionato = v.id;
    disegna();
  }
  function puntoLinea(idG){
    if (giocatoriScelti.length >= 3 && idG === giocatoriScelti[0]) return finisciLinea(true);
    if (giocatoriScelti.indexOf(idG) >= 0) return;
    giocatoriScelti.push(idG);
    disegna();
  }
  function finisciLinea(chiusa){
    const scelti = giocatoriScelti;
    giocatoriScelti = [];
    strumento = 'normale';
    if (scelti.length < 2){ disegna(); return; }
    segna();
    const l = M.lineaNuova(scelti, chiusa);
    metti(l);
    selezionato = l.id;
    disegna();
  }
  function finisciScelta(){
    if (tratto){ finisciTratto(); return; }
    if (strumento === 'posa'){ strumento = 'normale'; oggettoDaPosare = null; disegna(); return; }
    if (strumento === 'linea') finisciLinea(false);
    else if (strumento === 'evidenza') finisciEvidenza();
  }

  /* ---------- aggiungere ---------- */
  const OGGETTI = [
    {chiave: 'casa', nome: 'Attaccante'},
    {chiave: 'avversari', nome: 'Difensore'},
    {chiave: 'palla', nome: 'Palla'},
    {chiave: 'cono', nome: 'Cono'},
    {chiave: 'allenatore', nome: 'Allenatore'}
  ];
  function nomeOggetto(chiave){
    const o = OGGETTI.find(function(x){ return x.chiave === chiave; });
    return o ? T(o.nome) : T('Oggetto');
  }
  /* il primo numero libero: 1..5 per l'attacco, X1..X5 per la difesa */
  function numeroLibero(squadra){
    const usati = new Set();
    gioco.fasi.forEach(function(f){
      f.elementi.forEach(function(e){ if (e.tipo === 'giocatore' && e.squadra === squadra) usati.add(String(e.n)); });
    });
    for (let n = 1; n < 100; n++){
      const v = squadra === 'avversari' ? 'X' + n : n;
      if (!usati.has(String(v))) return v;
    }
    return '';
  }
  function posaOggetto(x, y){
    if (!oggettoDaPosare) return;
    segna();
    let nuovo;
    if (oggettoDaPosare === 'casa' || oggettoDaPosare === 'avversari'){
      nuovo = M.giocatoreLibero(oggettoDaPosare, x, y, false);
      nuovo.n = numeroLibero(oggettoDaPosare);
      if (oggettoDaPosare === 'avversari') gioco.difesa = true;
    } else if (oggettoDaPosare === 'palla'){
      nuovo = M.pallaNuova(x, y);
    } else {
      nuovo = M.attrezzoNuovo(oggettoDaPosare, x, y);
    }
    metti(nuovo);
    disegna();
  }

  function disegnaPannelli(f){
    const scelto = selezionato ? M.elementoDi(f, selezionato) : null;
    const tipo = scelto ? scelto.tipo : null;
    const og = tipo === 'giocatore' || tipo === 'attrezzo' || tipo === 'palla' ? scelto : null;
    $('vlPannelloOggetto').hidden = !og;
    if (og){
      $('vlTitoloOggetto').textContent = og.tipo === 'attrezzo' ? nomeOggetto(og.oggetto)
        : T(og.tipo === 'palla' ? 'Palla' : og.squadra === 'avversari' ? 'Difensore' : 'Attaccante');
      const giocatore = og.tipo === 'giocatore';
      $('vlNumeroOggetto').hidden = !giocatore;
      if (giocatore && document.activeElement !== $('vlNumeroOggetto')) $('vlNumeroOggetto').value = og.n != null ? og.n : '';
      $('vlRigaAzione').hidden = !giocatore;
      const dopo = gioco.fasi[iFase + 1] && M.elementoDi(gioco.fasi[iFase + 1], og.id);
      if (giocatore) $('vlAzione').value = dopo && dopo.azione || '';
      $('vlDaiPalla').hidden = !giocatore || og.squadra === 'avversari' || portatore(f) === og.id;
      $('vlVersoBox').hidden = !giocatore;
      if (giocatore){
        $('vlVersoOggetto').value = String(og.verso != null ? og.verso : 0);
        $('vlVersoNum').textContent = og.verso != null ? og.verso + '°' : T('auto');
      }
      $('vlRuotaOggetto').hidden = og.tipo !== 'attrezzo' || og.oggetto === 'cono';
      const tappe = og.tipo === 'palla' && og.tappe ? og.tappe.length : 0;
      $('vlTogliTappe').hidden = !tappe;
      if (tappe) $('vlTogliTappe').textContent = T('Togli i passaggi intermedi ({n})', {n: tappe});
    }
    const pannelli = {zona: 'vlPannelloZona', linea: 'vlPannelloLinea', evidenza: 'vlPannelloEvidenza',
                      scritta: 'vlPannelloScritta', misura: 'vlPannelloMisura'};
    Object.keys(pannelli).forEach(function(k){ $(pannelli[k]).hidden = tipo !== k; });
    if (!scelto || og) return;
    const nomeGruppo = {zona: 'Zona', linea: 'Linea', evidenza: 'Evidenza', scritta: 'Scritta', misura: 'Misura'}[tipo];
    document.querySelectorAll('#vlStili' + nomeGruppo + ' .vl-btn').forEach(function(b){
      b.setAttribute('aria-pressed', String(b.dataset.stile === scelto.stile));
    });
    document.querySelectorAll('#vlColori' + nomeGruppo + ' .vl-colore').forEach(function(b){
      b.setAttribute('aria-pressed', String(b.dataset.colore === scelto.colore));
    });
    if (tipo === 'zona'){
      const t = $('vlEtichettaZona');
      if (document.activeElement !== t) t.value = scelto.etichetta || '';
    } else if (tipo === 'linea'){
      $('vlChiusaLinea').checked = !!scelto.chiusa;
      $('vlChiusaLinea').disabled = (scelto.giocatori || []).length < 3;
    } else if (tipo === 'scritta'){
      const t = $('vlTestoScritta');
      if (document.activeElement !== t) t.value = scelto.testo || '';
      $('vlDoveScritta').textContent = T(scelto.giocatore ? 'attaccata alla giocatrice' : 'ferma sul campo');
    } else if (tipo === 'misura'){
      const t = $('vlTestoMisura');
      if (document.activeElement !== t) t.value = scelto.testo || '';
      const unita = M.lunghezzaMisura(scelto, f);
      $('vlInfoMisura').textContent = unita == null ? '' : M.testoMisura({}, unita / sport.UNITA_PER_METRO);
    }
  }

  function costruisciColori(box){
    Object.keys(M.COLORI_ZONA).forEach(function(nome){
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'vl-colore';
      b.dataset.colore = nome;
      b.title = T(nome);
      b.style.background = M.COLORI_ZONA[nome];
      b.onclick = function(){ impostaElemento('colore', nome); };
      box.appendChild(b);
    });
  }

  function campoDiTesto(idCampo, chiave, massimo){
    const t = $(idCampo);
    t.addEventListener('focus', function(){ segna(); });
    t.addEventListener('input', function(){ impostaElemento(chiave, this.value.slice(0, massimo), true); });
    t.addEventListener('keydown', function(e){ if (e.key === 'Enter' || e.key === 'Escape'){ e.stopPropagation(); this.blur(); } });
  }

  function cambiaStrumento(nome){
    ferma();
    giocatoriScelti = [];
    strumento = strumento === nome ? 'normale' : nome;
    if (strumento !== 'normale') selezionato = null;
    disegna();
  }

  function costruisciComandi(){
    document.querySelectorAll('#vlStiliZona .vl-btn, #vlStiliLinea .vl-btn, #vlStiliEvidenza .vl-btn, #vlStiliScritta .vl-btn, #vlStiliMisura .vl-btn')
      .forEach(function(b){ b.onclick = function(){ impostaElemento('stile', b.dataset.stile); }; });
    ['Zona', 'Linea', 'Evidenza', 'Scritta', 'Misura'].forEach(function(n){
      costruisciColori($('vlColori' + n));
      $('vlTogli' + n).onclick = function(){ togliSelezionato(false); };
      $('vlElimina' + n).onclick = function(){ togliSelezionato(true); };
      $('vlStrumento' + n).onclick = function(){ cambiaStrumento(n.toLowerCase()); };
    });
    campoDiTesto('vlEtichettaZona', 'etichetta', 40);
    campoDiTesto('vlTestoScritta', 'testo', 60);
    campoDiTesto('vlTestoMisura', 'testo', 40);
    $('vlChiusaLinea').onchange = function(){ impostaElemento('chiusa', this.checked); };
    $('vlFineScelta').onclick = finisciScelta;
    $('vlAnnullaScelta').onclick = function(){ annullaTratto(); giocatoriScelti = []; strumento = 'normale'; oggettoDaPosare = null; disegna(); };

    const menu = $('vlAggiungi');
    OGGETTI.forEach(function(o){
      const op = document.createElement('option');
      op.value = o.chiave;
      op.textContent = o.nome;
      menu.appendChild(op);
    });
    menu.onchange = function(){
      if (!this.value) return;
      ferma();
      giocatoriScelti = [];
      oggettoDaPosare = this.value;
      strumento = 'posa';
      selezionato = null;
      disegna();
    };

    const numero = $('vlNumeroOggetto');
    numero.addEventListener('focus', function(){ segna(); });
    numero.addEventListener('input', function(){
      const v = this.value.replace(/\s+/g, '').slice(0, 3).toUpperCase();
      impostaElemento('n', v === '' ? null : (/^\d+$/.test(v) ? +v : v), true);
    });
    numero.addEventListener('keydown', function(e){ if (e.key === 'Enter' || e.key === 'Escape'){ e.stopPropagation(); this.blur(); } });

    /* l'azione vale solo nella fase aperta */
    $('vlAzione').onchange = function(){
      const g = selezionato && M.elementoDi(fase(), selezionato);
      if (!g || g.tipo !== 'giocatore') return;
      segna();
      const qui = M.elementoDi(faseDopo(), g.id);
      if (this.value) qui.azione = this.value; else delete qui.azione;
      disegna();
    };
    /* il verso a mano, una giocatrice per volta (20/12/2026) */
    const metteVerso = function(gradi){
      if (!selezionato) return;
      const g = M.elementoDi(fase(), selezionato);
      if (!g || g.tipo !== 'giocatore') return;
      segna();
      if (gradi == null) delete g.verso; else g.verso = ((gradi % 360) + 360) % 360;
      modificato = true;
      disegna();
    };
    $('vlVersoOggetto').oninput = function(){ metteVerso(+this.value); };
    $('vlVersoAuto').onclick = function(){ metteVerso(null); };
    $('vlDaiPalla').onclick = daiLaPalla;
    document.querySelectorAll('#vlAzioni .vl-azione').forEach(function(b){
      b.onclick = function(){
        ferma();
        giocatoriScelti = [];
        oggettoDaPosare = null;
        annullaTratto();
        strumento = b.dataset.strumento;
        avvisoRegola = null;
        selezionato = null;
        disegna();
      };
    });
    $('vlRuotaOggetto').onclick = function(){
      const og = selezionato && M.elementoDi(fase(), selezionato);
      if (og) impostaElemento('angolo', ((og.angolo || 0) + 90) % 360);
    };
    $('vlTogliTappe').onclick = function(){
      const og = selezionato && M.elementoDi(fase(), selezionato);
      if (!og || !og.tappe) return;
      segna();
      delete og.tappe;
      disegna();
    };
    $('vlTogliOggetto').onclick = function(){ togliSelezionato(false); };
    $('vlEliminaOggetto').onclick = function(){ togliSelezionato(true); };

    $('vlPlay').onclick = riproduci;
    $('vlAggiungiFase').onclick = function(){ ferma(); aggiungiFase(); };
    $('vlVideo').onclick = video;
    $('vlAnnulla').onclick = function(){ ferma(); annulla(); };
    $('vlVista').onchange = function(){
      segna();
      gioco.vista = {angolo: +this.value, giro: (gioco.vista && gioco.vista.giro) || 0};
      disegna();
    };
    /* ---- ALZARE LA TELECAMERA (20/12/2026) ----
       Vince: «si deve poter ruotare la telecamera anche in altezza».
       Il menu Vista da' tre scatti (piatto, 3D, 3D forte); questo e' il
       cursore che sta in mezzo, dallo zenit al bordo campo. Da 0 a
       qualcosa, e viceversa, il campo passa da piatto a in piedi: li' ci
       vuole il ridisegno intero, se no la tela delle figure non nasce. */
    let altezzaSegnata = false;
    const alza = function(a, definitivo){
      a = Math.max(0, Math.min(72, Math.round(a / 2) * 2));
      const prima = angoloVista();
      if (!altezzaSegnata){ segna(); altezzaSegnata = true; }
      gioco.vista = Object.assign({}, gioco.vista, {angolo: a});
      $('vlAltezzaNum').textContent = a + '\u00b0';
      if (!prima !== !a) disegna();
      else {
        campo.impostaProspettiva(a, giroVista());
        vistaNelMenu(a);
        $('vlGiroBox').hidden = !a;
      }
      if (definitivo) altezzaSegnata = false;
    };
    $('vlAltezzaVista').oninput = function(){ alza(+this.value, false); };
    $('vlAltezzaVista').onchange = function(){ alza(+this.value, true); };
    /* ruotare il campo: il punto di vista, non il gioco */
    let giroSegnato = false;
    const gira = function(g, definitivo){
      g = Math.round(g / 5) * 5;
      if (g > 180) g -= 360;
      if (g < -180) g += 360;
      if (!giroSegnato){ segna(); giroSegnato = true; }
      gioco.vista = Object.assign({}, gioco.vista, {giro: g});
      $('vlGiroVista').value = String(g);
      campo.impostaProspettiva(angoloVista(), g);
      if (definitivo) giroSegnato = false;
    };
    $('vlGiroVista').oninput = function(){ gira(+this.value, false); };
    $('vlGiroVista').onchange = function(){ gira(+this.value, true); };
    $('vlGiroSx').onclick = function(){ gira(giroVista() - 45, true); };
    $('vlGiroDx').onclick = function(){ gira(giroVista() + 45, true); };
    $('vlGiroZero').onclick = function(){ gira(0, true); };
    $('vlDifesa').onchange = function(){
      segna();
      gioco.difesa = this.checked;
      disegna();
    };
    $('vlModo').onchange = async function(){
      const nuovo = this.value;
      if (nuovo === gioco.modo) return;
      ferma();
      const toccato = gioco.fasi.length > 1 || cronologia.vuota() === false;
      if (toccato){
        const ok = await conferma(T('Cambiando campo il gioco riparte dalla posizione di partenza: le fasi disegnate finora si perdono.'), T('Cambia campo'));
        if (!ok){ this.value = gioco.modo; return; }
      }
      segna();
      const nuovoGioco = giocoNuovo(nuovo);
      nuovoGioco.vista = gioco.vista;
      nuovoGioco.difesa = gioco.difesa;
      gioco = nuovoGioco;
      iFase = 0;
      selezionato = null;
      preparaCampo(gioco.modo);
      disegna();
    };

    $('vlChiudi').onclick = chiudi;
    $('vlSalva').onclick = salva;
    ['vlNome', 'vlSquadra', 'vlDescrizione', 'vlNote'].forEach(function(n){
      $(n).addEventListener('input', function(){ modificato = true; });
    });
    $('vlSezione').addEventListener('change', function(){ modificato = true; });

    document.addEventListener('keydown', tasti, true);
  }

  function tasti(e){
    if (!gioco || $('vdmLavagna').hidden || finestraAperta()) return;
    const dentroCampoTesto = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName);
    const tasto = e.key;
    if ((e.metaKey || e.ctrlKey) && (tasto === 'z' || tasto === 'Z')){
      if (dentroCampoTesto) return;
      e.preventDefault(); e.stopPropagation();
      ferma(); annulla();
      return;
    }
    if (dentroCampoTesto) return;
    if (tasto === 'Escape'){
      /* Italbasket chiude le sue finestre con Esc: qui Esc e' della lavagna */
      e.stopPropagation();
      if (tratto){ annullaTratto(); disegna(); return; }
      if (strumento !== 'normale'){ giocatoriScelti = []; strumento = 'normale'; oggettoDaPosare = null; campo.anteprima(null); disegna(); }
      else if (selezionato){ selezionato = null; disegna(); }
      return;
    }
    if (tasto === ' '){ e.preventDefault(); e.stopPropagation(); riproduci(); return; }
    if (tasto === 'Enter' && tratto){ e.preventDefault(); finisciTratto(); return; }
    if (tasto === 'Enter' && (strumento === 'linea' || strumento === 'evidenza' || strumento === 'posa')){
      e.preventDefault(); finisciScelta(); return;
    }
    if (tasto === 'ArrowRight' || tasto === 'ArrowLeft'){
      e.preventDefault(); e.stopPropagation();
      ferma();
      iFase = Math.max(0, Math.min(gioco.fasi.length - 1, iFase + (tasto === 'ArrowRight' ? 1 : -1)));
      disegna();
      return;
    }
    if ((tasto === 'Delete' || tasto === 'Backspace') && selezionato){
      e.preventDefault(); e.stopPropagation();
      togliSelezionato(false);
    }
  }

  /* il tempo dopo: parte da dove sono arrivate */
  function aggiungiFase(){
    annullaTratto();
    if (!gioco.fasi[iFase + 1]){ avvisa('prima disegna almeno un\'azione in questo tempo'); disegna(); return; }
    avvisoRegola = null;
    iFase++;
    selezionato = null;
    disegna();
  }

  function annulla(){
    const precedente = cronologia.annulla();
    if (!precedente) return;
    const cambioCampo = precedente.modo !== gioco.modo;
    gioco = precedente;
    if (cambioCampo) preparaCampo(gioco.modo);
    selezionato = null;
    disegna();
  }

  function ferma(){
    lettore.ferma();
    $('vlPlay').textContent = T('▶ Riproduci');
  }

  function riproduci(){
    if (lettore.inCorso()){ ferma(); disegna(); return; }
    if (gioco.fasi.length < 2) return;
    selezionato = null;
    iFase = 0;
    const partito = lettore.avvia(gioco.fasi, {
      durata: +$('vlVelocita').value, pausa: PAUSA_FASE, ciclo: $('vlCiclo').checked
    });
    if (partito) $('vlPlay').textContent = T('■ Ferma');
  }

  async function video(){
    if (esportando || gioco.fasi.length < 2) return;
    ferma();
    if (!(await videoSupportato())){
      avviso(T('Questo browser non riesce a creare il video. Prova con Chrome o con Safari aggiornato.'));
      return;
    }
    esportando = true;
    const b = $('vlVideo'), etichetta = b.textContent;
    b.disabled = true;
    let fatto = null;
    try {
      const nome = $('vlNome').value.trim() || T('Gioco');
      const blob = await esportaVideo({
        sport: sport, squadra: SENZA_ROSA,
        esercitazione: {nome: nome, fasi: gioco.fasi, vista: gioco.vista},
        opzioni: opzioni(),
        durataPassaggio: +$('vlVelocita').value,
        marchio: marchio,
        avanzamento: function(p){ b.textContent = T('Preparo il video… {p}%', {p: Math.round(p * 100)}); }
      });
      const vista = gioco.vista && gioco.vista.angolo ? '3D' : '2D';
      const file = nome.replace(/[\\/:*?"<>|#]+/g, ' ').replace(/\s+/g, ' ').trim() + ' (' + vista + ').mp4';
      /* chi ospita la lavagna puo' tenere il video anche lui (VDM Basketball:
         una clip nella sezione Video) */
      let tenuto = false;
      if (opzioniLavagna.alVideo){
        try { tenuto = await opzioniLavagna.alVideo(blob, file, {nome: nome, vista: vista}); }
        catch (e){ console.error(e); }
      }
      scarica(blob, file);
      fatto = tenuto ? T('video pronto: è anche fra le clip (Video)') : T('video pronto: controlla i download');
    } catch (err){
      avviso(T('Il video non è riuscito: ') + err.message);
    } finally {
      esportando = false;
      b.textContent = etichetta;
      disegna();
      if (fatto) stato(fatto);
    }
  }

  function scarica(blob, nome){
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = nome;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function(){ URL.revokeObjectURL(url); }, 20000);
  }

  /* ---------- aprire, chiudere, salvare ---------- */
  function apri(dati){
    ferma();
    gioco = dati.gioco ? M.copia(dati.gioco) : giocoNuovo('mezzo');
    if (!gioco.vista) gioco.vista = {angolo: 0};
    const convertito = !!gioco.convertito;
    delete gioco.convertito;
    iFase = 0;
    strumento = 'normale'; oggettoDaPosare = null; selezionato = null; giocatoriScelti = [];
    avvisoPartenza = null;
    cronologia.azzera();
    modificato = convertito;
    alSalva = dati.alSalva;

    $('vlNome').value = dati.nome || '';
    const sezioni = $('vlSezione');
    sezioni.innerHTML = '';
    (dati.sezioni || []).forEach(function(s, i){
      const o = document.createElement('option');
      o.value = String(i);
      o.textContent = s;
      sezioni.appendChild(o);
    });
    sezioni.value = String(dati.sezione || 0);
    $('vlSquadra').value = dati.squadra || '';
    $('vlSquadre').innerHTML = '';
    (dati.squadre || []).forEach(function(n){
      const o = document.createElement('option');
      o.value = n;
      $('vlSquadre').appendChild(o);
    });
    $('vlDescrizione').value = dati.descrizione || '';
    $('vlNote').value = dati.note || '';
    $('vlAvvisoConvertito').hidden = !convertito;

    traduciPagina($('vdmLavagna'));
    $('vdmLavagna').hidden = false;
    document.documentElement.classList.add('vl-aperta');
    preparaCampo(gioco.modo);
    disegna();
    if (!dati.nome) setTimeout(function(){ $('vlNome').focus(); }, 30);
  }

  function nascondi(){
    ferma();
    mostraCartello(null);
    $('vdmLavagna').hidden = true;
    document.documentElement.classList.remove('vl-aperta');
    gioco = null;
  }

  async function chiudi(){
    if (modificato){
      const ok = await conferma(T('Chiudere senza salvare? Le modifiche a questo gioco si perdono.'), T('Chiudi senza salvare'));
      if (!ok) return;
    }
    nascondi();
  }

  async function salva(){
    const nome = $('vlNome').value.trim();
    if (!nome){ await avviso(T('Dai un nome al gioco prima di salvare.')); $('vlNome').focus(); return; }
    ferma();
    const b = $('vlSalva'), etichetta = b.textContent;
    b.disabled = true;
    b.textContent = T('Salvo…');
    try {
      /* le immagini per la stampa non devono mai impedire il salvataggio */
      let diagrammi = [];
      try { diagrammi = await immaginiDelleFasi(gioco); }
      catch (e) { console.warn('immagini dei tempi non riuscite, salvo senza', e); diagrammi = []; }
      await alSalva({
        nome: nome,
        sezione: +$('vlSezione').value || 0,
        squadra: $('vlSquadra').value.trim(),
        descrizione: $('vlDescrizione').value.trim(),
        note: $('vlNote').value.trim(),
        gioco: M.copia(gioco),
        diagrammi: diagrammi
      });
      modificato = false;
      nascondi();
    } catch (err){
      avviso(T('Non sono riuscito a salvare: ') + err.message);
    } finally {
      b.disabled = false;
      b.textContent = etichetta;
    }
  }

  costruisciComandi();
  costruisciCartello();
  costruisciAvvisoPartenza();

  return {apri: apri, aperta: function(){ return !!gioco; }};
}

/* ---------- le immagini delle fasi ----------
 * Il playbook di Italbasket stampa e fa i PDF con le immagini dei diagrammi:
 * al salvataggio si fa un'immagine per fase, disegnata dallo stesso campo. */
const VARIABILI = ['--erba', '--riga', '--contorno', '--casa', '--avversario', '--palla', '--passaggio', '--palleggio', '--blocco', '--taglio', '--numero'];

async function immaginiDelleFasi(gioco){
  const sport = creaSport(gioco.modo);
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  const campo = Campo(svg, sport);
  campo.impostaCampo(null);
  const vb = svg.getAttribute('viewBox').split(/\s+/).map(Number);
  const larga = 900, alta = Math.round(larga * vb[3] / vb[2]);
  svg.setAttribute('width', larga);
  svg.setAttribute('height', alta);
  svg.setAttribute('font-family', '-apple-system,"Helvetica Neue","Segoe UI",Arial,sans-serif');
  const stile = getComputedStyle(document.documentElement);
  const colori = {};
  VARIABILI.forEach(function(v){ colori[v] = stile.getPropertyValue(v).trim(); });
  const tela = document.createElement('canvas');
  tela.width = larga; tela.height = alta;
  const ctx = tela.getContext('2d');
  const opz = {avversari: !!gioco.difesa, ruoli: false, spessore: false};
  const immagini = [];
  /* un'immagine per tempo, come i fogli del playbook: posizioni e simboli */
  const tempi = Math.max(1, gioco.fasi.length - 1);
  for (let i = 0; i < tempi; i++){
    campo.disegnaDiagramma(gioco.fasi[i], gioco.fasi[i + 1] || null, {rosa: [], rosaAvversario: []}, opz);
    let xml = new XMLSerializer().serializeToString(svg);
    xml = xml.replace(/var\((--[a-z-]+)\)/g, function(_m, nome){ return colori[nome] || '#000'; });
    /* data: e non blob: — Safari, col file aperto dal disco, "sporca" la tela
       disegnata da un blob e poi non lascia farne l'immagine */
    const img = new Image();
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(xml);
    await Promise.race([
      img.decode(),
      new Promise(function(_ok, no){ setTimeout(function(){ no(new Error('immagine lenta')); }, 4000); })
    ]);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, larga, alta);
    ctx.drawImage(img, 0, 0, larga, alta);
    immagini.push(tela.toDataURL('image/jpeg', 0.86));
  }
  return immagini;
}

return { giocoNuovo, Lavagna, immaginiDelleFasi };
})();
/* ---- integrazioni/italbasket/anteprima.js ---- */
const __vdm_integrazioni_italbasket_anteprima_js = (function(){
/* L'anteprima di un gioco nella card del Playbook: il campo con la
 * partenza, e al clic l'animazione una volta. Alla fine resta l'ultima fase
 * con le sue frecce, come nel video. */

const { Lettore } = __vdm_src_renderer_core_animazione_js;
const { percorsoPalla, durataCartello, haCartello } = __vdm_src_renderer_core_modello_js;
const { Campo } = __vdm_src_renderer_ui_campo_js;
const { creaSport } = __vdm_src_renderer_sport_basket_js;
const { T, nomeFase } = __vdm_src_renderer_core_lingua_js;

const SENZA_ROSA = {rosa: [], rosaAvversario: []};
let inCorso = null;    // una sola anteprima alla volta

function montaAnteprima(contenitore, gioco){
  if (!gioco || !gioco.fasi || !gioco.fasi.length) return;
  contenitore.innerHTML =
    '<div class="vl-anteprima">' +
      '<div class="vl-cornice cornice-campo"><div class="palco vl-palco"></div>' +
        '<div class="vl-cartello vl-cartello-piccolo" hidden><div class="vl-cartello-titolo"></div><div class="vl-cartello-testo"></div></div>' +
      '</div>' +
      '<div class="vl-anteprima-barra">' +
        '<button type="button" class="vl-btn vl-piccolo vl-primario vl-anteprima-play">' + T(T('▶ Anima')) + '</button>' +
        '<span class="vl-anteprima-stato"></span>' +
        '<span class="vl-anteprima-marchio">' + T('motore VDM') + '</span>' +
      '</div>' +
    '</div>';
  const palco = contenitore.querySelector('.vl-palco');
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', 'vl-campo vl-campo-piccolo');
  palco.appendChild(svg);
  const sport = creaSport(gioco.modo);
  const campo = Campo(svg, sport);
  campo.impostaCampo(null);
  const angolo = gioco.vista && gioco.vista.angolo ? gioco.vista.angolo : 0;
  const opz = {avversari: !!gioco.difesa, ruoli: false, spessore: angolo > 0};
  const bottone = contenitore.querySelector('.vl-anteprima-play');
  const statoTesto = contenitore.querySelector('.vl-anteprima-stato');
  const cartello = contenitore.querySelector('.vl-cartello');
  const fasi = gioco.fasi;

  function fermo(i){
    campo.disegnaDiagramma(fasi[i], fasi[i + 1] || null, SENZA_ROSA, opz);
    statoTesto.textContent = T(fasi.length === 1 ? '{n} fase' : '{n} fasi', {n: fasi.length});
  }

  const lettore = Lettore({
    disegna: function(f, s, p){ campo.disegnaFotogramma(f, SENZA_ROSA, opz,
      {punti: sport.sciaPalla(fasi[s], fasi[s + 1]),
       gesti: sport.poseDi ? sport.poseDi(fasi[s], fasi[s + 1]) : null,
       gestiPrima: sport.poseDi ? sport.poseDi(fasi[s > 0 ? s - 1 : s], fasi[s > 0 ? s : s + 1]) : null,
       avanzamento: p}); },
    suFase: function(i){ statoTesto.textContent = T('fase {n} di {tot}', {n: i + 2, tot: fasi.length}) + ' · ' + (nomeFase(fasi[i + 1].nome) || ''); },
    inPausa: function(i){ campo.disegnaDiagramma(fasi[i], fasi[i + 1] || null, SENZA_ROSA,
      i > 0 && sport.poseDi
        ? Object.assign({}, opz, {gestiPrima: sport.poseDi(fasi[i - 1], fasi[i]), avanzamento: 0})
        : opz); },
    pausaIniziale: 1500,
    alTermine: function(){ bottone.textContent = T('↺ Di nuovo'); inCorso = null; fermo(fasi.length - 1); },
    ritmo: sport.ritmo,
    durataRelativa: sport.durataRelativa,
    durataCartello: function(i){ return durataCartello(fasi[i]); },
    mostraCartello: function(i){
      const f = i == null ? null : fasi[i];
      if (!f || !haCartello(f)){ cartello.hidden = true; return; }
      cartello.querySelector('.vl-cartello-titolo').textContent = f.cartello.titolo || '';
      cartello.querySelector('.vl-cartello-testo').textContent = f.cartello.testo || '';
      cartello.hidden = false;
    }
  });
  const controllo = {ferma: function(){ lettore.ferma(); bottone.textContent = T('▶ Anima'); fermo(0); }};

  bottone.disabled = fasi.length < 2;
  bottone.onclick = function(){
    if (lettore.inCorso()){ controllo.ferma(); inCorso = null; return; }
    if (inCorso && inCorso !== controllo) inCorso.ferma();
    inCorso = controllo;
    bottone.textContent = T('■ Ferma');
    lettore.avvia(fasi, {durata: gioco.velocita || 2600, pausa: 700, ciclo: false});
  };
  /* la prospettiva si imposta quando il campo e' gia' nella pagina */
  requestAnimationFrame(function(){ campo.impostaProspettiva(angolo, angolo && gioco.vista.giro || 0); fermo(0); });
  fermo(0);
}

return { montaAnteprima };
})();
/* ---- integrazioni/vdm-basket/converti.js ---- */
const __vdm_integrazioni_vdm_basket_converti_js = (function(){
/* Da un gioco del Playbook di VDM Basketball Coach (una riga con 4 caselle)
 * alle fasi del motore VDM.
 *
 * Com'e' fatto il Playbook di VDM Basketball (index.html, «PLAYBOOK»):
 *  - ogni casella ha le giocatrici (off/def con label, hasBall su chi ha la
 *    palla) e le frecce (move, dribble, screen, pass, shot) in coordinate da
 *    0 a 1 del canvas (mezzo campo 504x420, campo intero 576x324);
 *  - la casella dopo parte di solito dove finiscono le frecce della casella
 *    prima (playbookNextFrameElements): le frecce di una casella dicono
 *    come si passa alla successiva.
 * Qui si fa lo stesso ragionamento, con le stesse regole per capire chi si
 * muove e chi riceve (daRif/aRif, le stesse distanze), e in piu' si
 * tengono il tipo di azione e la forma della freccia. Il Playbook non si
 * tocca: si legge soltanto. */

const { UNITA_PER_METRO, canestroDi } = __vdm_src_renderer_sport_basket_js;
const { T } = __vdm_src_renderer_core_lingua_js;

const U = UNITA_PER_METRO;
const NEAR_PASS = 0.18;                 // le stesse distanze del Playbook
const AZIONE = {move: 'taglio', dribble: 'palleggio', screen: 'blocco'};

/* dal canvas del Playbook (0..1) alle unita' del campo VDM */
function convertitore(modo){
  if (modo === 'full') return function(p){ return {x: p.x * 28 * U, y: p.y * 15 * U}; };
  const w = 504, h = 420, scala = w / 15, fondo = h - 5;
  return function(p){ return {x: p.x * w / scala * U, y: (14 - (fondo - p.y * h) / scala) * U}; };
}

function numero(etichetta, difesa){
  const s = String(etichetta == null ? '' : etichetta).trim();
  if (!difesa) return /^\d+$/.test(s) ? +s : s;
  return /^\d+$/.test(s) ? 'X' + s : s;
}
const spalla = function(p){ return {x: p.x + 1.9, y: p.y - 1.9}; };
const partenzaDi = function(a){ return Array.isArray(a.pts) && a.pts.length ? a.pts[0] : {x: a.x, y: a.y}; };
const arrivoDi = function(a){ return Array.isArray(a.pts) && a.pts.length > 1 ? a.pts[a.pts.length - 1] : {x: a.x2, y: a.y2}; };
const valido = function(p){ return p && isFinite(p.x) && isFinite(p.y); };

function vicina(punto, pool, raggio){
  let meglio = null, d0 = raggio;
  pool.forEach(function(p){
    const d = Math.hypot(p.x - punto.x, p.y - punto.y);
    if (d < d0){ d0 = d; meglio = p; }
  });
  return meglio;
}
function perRiferimento(rif, pool, punto){
  if (!rif || !rif.label) return null;
  const p = pool.find(function(q){ return q.type === rif.tipo && String(q.label || '') === String(rif.label); });
  return p && Math.hypot(p.x - punto.x, p.y - punto.y) <= 0.30 ? p : null;
}
/* la ricevente di un passaggio: fuori dalla linea pesa il doppio, chi sta
   dietro la punta non riceve (come riceventeStimata del Playbook) */
function riceventeStimata(coda, punta, pool, arrivi){
  const dx = punta.x - coda.x, dy = punta.y - coda.y, len = Math.hypot(dx, dy);
  if (!len) return vicina(punta, pool, NEAR_PASS);
  const ux = dx / len, uy = dy / len;
  const punteggio = function(px, py){
    const qx = px - punta.x, qy = py - punta.y;
    if (Math.hypot(qx, qy) > 0.34) return Infinity;
    const avanti = qx * ux + qy * uy, lato = Math.abs(qx * -uy + qy * ux);
    if (avanti < -0.07) return Infinity;
    return lato * 2 + Math.max(0, avanti) * 0.6;
  };
  let meglio = null, p0 = Infinity;
  pool.forEach(function(q){
    let s = punteggio(q.x, q.y);
    const a = arrivi.get(q);
    if (a) s = Math.min(s, punteggio(a.x, a.y));
    if (s < p0){ p0 = s; meglio = q; }
  });
  return meglio || vicina(punta, pool, NEAR_PASS);
}

/* le giocatrici di una casella, con id stabili fra le caselle */
function giocatriciDi(elementi){
  const visti = {};
  return (elementi || []).filter(function(e){ return (e.type === 'off' || e.type === 'def') && valido(e); })
    .map(function(e){
      const lato = e.type === 'def' ? 'def' : 'off';
      let chiave = 'vb_' + lato + '_' + String(e.label == null ? '' : e.label).trim();
      visti[chiave] = (visti[chiave] || 0) + 1;
      if (visti[chiave] > 1) chiave += '_' + visti[chiave];
      return {el: e, id: chiave};
    });
}

/* le frecce di una casella: chi si muove (anche una freccia che parte dalla
   fine di un'altra: il blocco e poi il taglio), chi passa a chi, il tiro */
function leggiFrecce(elementi, giocatrici){
  const punti = giocatrici.map(function(g){ return g.el; });
  const idDi = new Map(giocatrici.map(function(g){ return [g.el, g.id]; }));
  const frecce = (elementi || []).filter(function(e){ return AZIONE[e.type] && valido(partenzaDi(e)) && valido(arrivoDi(e)); });
  const movimenti = new Map();          // elemento -> [freccia...]
  const fine = new Map();               // elemento -> dove arriva
  /* una freccia che parte proprio dalla fine di un'altra (piu' vicina di
     qualsiasi giocatrice) e' il seguito di quella: dopo il blocco, il taglio */
  const seguitoDiAltra = function(a){
    const p = partenzaDi(a);
    const g = vicina(p, punti, NEAR_PASS);
    const dg = g ? Math.hypot(g.x - p.x, g.y - p.y) : Infinity;
    return frecce.some(function(b){
      if (b === a) return false;
      const q = arrivoDi(b), d = Math.hypot(q.x - p.x, q.y - p.y);
      return d < 0.075 && d < dg;
    });
  };
  let restano = frecce.slice();
  for (let giro = 0; giro < 4 && restano.length; giro++){
    const dopo = [];
    restano.forEach(function(a){
      const p = partenzaDi(a);
      let chi = giro === 0 ? (perRiferimento(a.daRif, punti, p) || (seguitoDiAltra(a) ? null : vicina(p, punti, NEAR_PASS))) : null;
      if (!chi && giro === 0 && seguitoDiAltra(a)){ dopo.push(a); return; }
      if (!chi){
        /* parte dalla fine della freccia di qualcuno */
        let d0 = 0.075;
        fine.forEach(function(q, g){ const d = Math.hypot(q.x - p.x, q.y - p.y); if (d < d0){ d0 = d; chi = g; } });
      }
      if (!chi){ dopo.push(a); return; }
      if (!movimenti.has(chi)) movimenti.set(chi, []);
      movimenti.get(chi).push(a);
      fine.set(chi, arrivoDi(a));
    });
    if (dopo.length === restano.length) break;
    restano = dopo;
  }

  /* i passaggi, nell'ordine in cui gira la palla */
  const attacco = punti.filter(function(p){ return p.type === 'off'; });
  const passaggi = [];
  (elementi || []).filter(function(e){ return e.type === 'pass' && valido(partenzaDi(e)) && valido(arrivoDi(e)); }).forEach(function(a){
    const coda = partenzaDi(a), punta = arrivoDi(a);
    const da = perRiferimento(a.daRif, attacco, coda) || vicina(coda, attacco, NEAR_PASS)
            || (function(){ let chi = null, d0 = 0.075; fine.forEach(function(q, g){ if (g.type !== 'off') return; const d = Math.hypot(q.x - coda.x, q.y - coda.y); if (d < d0){ d0 = d; chi = g; } }); return chi; })();
    const candidate = attacco.filter(function(p){ return p !== da; });
    const a2 = perRiferimento(a.aRif, candidate, punta) || riceventeStimata(coda, punta, candidate, fine);
    if (a2 && a2 !== da) passaggi.push({da: da, a: a2});
  });
  /* il consegnato (hand-off): la palla alla compagna piu' vicina */
  (elementi || []).filter(function(e){ return e.type === 'handoff' && valido(e) && !e.fatta; }).forEach(function(h){
    const chiHa = attacco.find(function(p){ return p.hasBall; });
    if (!chiHa || Math.hypot(chiHa.x - h.x, chiHa.y - h.y) > 0.35) return;
    const altre = attacco.filter(function(p){ return p !== chiHa; })
      .map(function(p){ return {p: p, d: Math.hypot(p.x - h.x, p.y - h.y)}; }).sort(function(a, b){ return a.d - b.d; });
    if (altre.length && altre[0].d <= 0.35) passaggi.push({da: chiHa, a: altre[0].p});
  });
  const tiro = (elementi || []).some(function(e){ return e.type === 'shot'; });
  return {movimenti: movimenti, passaggi: passaggi, tiro: tiro, idDi: idDi};
}

function convertiRiga(riga){
  /* le caselle con un disegno; quelle riempite da sole dal Playbook
     (auto: la continuazione della casella prima) senza frecce non dicono
     niente di nuovo */
  const conFrecce = function(s){ return s.elements.some(function(e){ return AZIONE[e.type] || e.type === 'pass' || e.type === 'shot' || e.type === 'handoff'; }); };
  const caselle = (riga && riga.slots || []).filter(function(s){ return s && s.elements && s.elements.some(function(e){ return e.type === 'off' || e.type === 'def'; }); })
    .filter(function(s, i){ return i === 0 || !(s.auto === true && !conFrecce(s)); });
  if (!caselle.length) return null;
  const modoVecchio = caselle[0].campoMode === 'full' ? 'full' : 'half';
  const modo = modoVecchio === 'full' ? 'intero' : 'mezzo';
  const aUnita = convertitore(modoVecchio);
  const canestro = canestroDi(modo);
  const fasi = [];
  let nFase = 0, conPalla = null;     // id di chi ha la palla
  let difesa = false;

  function nuovaFase(nome, elementi){
    nFase++;
    return {id: 'vb_fase_' + nFase, nome: nome, elementi: elementi};
  }
  function metti(palla, chiId, elementi){
    const g = elementi.find(function(e){ return e.id === chiId; });
    if (g){ const p = spalla(g); palla.x = p.x; palla.y = p.y; }
  }

  let seguito = null;     // le azioni lette dalle frecce della casella prima
  caselle.forEach(function(casella, i){
    const giocatrici = giocatriciDi(casella.elements);
    const elementi = giocatrici.map(function(g){
      const difende = g.el.type === 'def';
      if (difende) difesa = true;
      const p = aUnita(g.el);
      return {id: g.id, tipo: 'giocatore', squadra: difende ? 'avversari' : 'casa', n: numero(g.el.label, difende), x: p.x, y: p.y};
    });
    (casella.elements || []).forEach(function(e, k){
      if (e.type === 'text' && String(e.text || '').trim() && valido(e)){
        const p = aUnita(e);
        elementi.push({id: 'vb_testo_' + nFase + '_' + k, tipo: 'scritta', testo: String(e.text).slice(0, 60),
                       stile: 'semplice', colore: 'bianco', x: p.x + 4, y: p.y + 1});
      }
    });
    const conLaPalla = giocatrici.find(function(g){ return g.el.type === 'off' && g.el.hasBall; });
    if (conLaPalla) conPalla = conLaPalla.id;
    else if (seguito && seguito.conPalla) conPalla = seguito.conPalla;
    if (!conPalla){
      const primo = elementi.find(function(g){ return g.squadra === 'casa' && g.n === 1; }) || elementi.find(function(g){ return g.squadra === 'casa'; });
      if (primo) conPalla = primo.id;
    }
    const palla = {id: 'vb_palla', tipo: 'palla', x: 0, y: 0};
    metti(palla, conPalla, elementi);
    if (conPalla) elementi.push(palla);

    /* le azioni della casella prima portano a queste posizioni */
    if (seguito){
      seguito.azioni.forEach(function(az, id){
        const g = elementi.find(function(e){ return e.id === id; });
        if (!g) return;
        Object.assign(g, az(g));
      });
      if (seguito.tappe.length && conPalla === seguito.conPalla) palla.tappe = seguito.tappe;
    }
    fasi.push(nuovaFase(i === 0 ? T('Partenza') : T('Tempo {n}', {n: i + 1}), elementi));

    /* le frecce di questa casella: come si va alla prossima */
    const f = leggiFrecce(casella.elements, giocatrici);
    const azioni = new Map();
    f.movimenti.forEach(function(lista, chi){
      const passi = lista.map(function(a){
        const arr = aUnita(arrivoDi(a));
        const s = {azione: AZIONE[a.type], x: arr.x, y: arr.y};
        if (Array.isArray(a.pts) && a.pts.length > 2) s.via = a.pts.slice(1, -1).filter(valido).map(aUnita);
        return s;
      });
      azioni.set(f.idDi.get(chi), function(g){
        const ultimo = passi[passi.length - 1];
        const fatto = {azione: ultimo.azione};
        /* dove arriva davvero la freccia (se la casella dopo non l'ha spostata) */
        if (Math.hypot(g.x - ultimo.x, g.y - ultimo.y) < 2.5){
          if (passi.length > 1) fatto.passi = passi.map(function(s){ return Object.assign({}, s); });
          else if (ultimo.via && ultimo.via.length) fatto.via = ultimo.via;
        }
        return fatto;
      });
    });
    let tappe = [], dopoPalla = conPalla;
    /* 24 settembre 2026: chi ha la palla puo' palleggiare E POI passare nella
       stessa casella. Senza questa tappa il motore non vede nessuna portatrice
       - il controllo vuole la palla vicina a lei PRIMA e DOPO, ma dopo sta gia'
       con chi riceve - e la palla parte da dove la giocatrice era, volando al
       ricevitore mentre lei corre per conto suo. Segnandola come prima tappa,
       la palla le resta addosso per tutto il palleggio e parte da dove si trova
       quando passa davvero. Misurato sul banco: la distanza fra palla e
       palleggiatrice al 15/30/45% del tempo era 1,2 / 9,6 / 18,2, ora 0,2 / 0,4 / 0. */
    var palleggiaLei = false;
    f.movimenti.forEach(function(lista, chi){
      if (f.idDi.get(chi) === conPalla && lista.some(function(a){ return AZIONE[a.type] === 'palleggio'; })) palleggiaLei = true;
    });
    if (palleggiaLei && f.passaggi.length && conPalla) tappe.push({giocatore: conPalla});
    f.passaggi.forEach(function(p){
      const a = f.idDi.get(p.a);
      if (dopoPalla && dopoPalla !== conPalla) tappe.push({giocatore: dopoPalla});
      dopoPalla = a || dopoPalla;
    });
    seguito = {azioni: azioni, tappe: tappe, conPalla: dopoPalla, tiro: f.tiro,
               vuoto: !f.movimenti.size && !f.passaggi.length && !f.tiro};
  });

  /* le frecce dell'ultima casella: il movimento non e' disegnato da nessuna parte */
  if (seguito && !seguito.vuoto){
    const ultima = fasi[fasi.length - 1];
    const ultimaCasella = caselle[caselle.length - 1];
    const aUltime = giocatriciDi(ultimaCasella.elements);
    const f = leggiFrecce(ultimaCasella.elements, aUltime);
    if (f.movimenti.size || f.passaggi.length){
      const elementi = JSON.parse(JSON.stringify(ultima.elementi)).map(function(e){ delete e.azione; delete e.via; delete e.passi; delete e.tappe; return e; });
      f.movimenti.forEach(function(lista, chi){
        const g = elementi.find(function(e){ return e.id === f.idDi.get(chi); });
        if (!g) return;
        const passi = lista.map(function(a){
          const arr = aUnita(arrivoDi(a));
          const s = {azione: AZIONE[a.type], x: arr.x, y: arr.y};
          if (Array.isArray(a.pts) && a.pts.length > 2) s.via = a.pts.slice(1, -1).filter(valido).map(aUnita);
          return s;
        });
        const ultimo = passi[passi.length - 1];
        g.x = ultimo.x; g.y = ultimo.y; g.azione = ultimo.azione;
        if (passi.length > 1) g.passi = passi; else if (ultimo.via && ultimo.via.length) g.via = ultimo.via;
      });
      const palla = elementi.find(function(e){ return e.tipo === 'palla'; });
      if (palla){
        metti(palla, seguito.conPalla, elementi);
        if (seguito.tappe.length) palla.tappe = seguito.tappe;
      }
      fasi.push(nuovaFase(T('Tempo {n}', {n: fasi.length + 1}), elementi));
    }
    if (seguito.tiro){
      const f2 = fasi[fasi.length - 1];
      const elementi = JSON.parse(JSON.stringify(f2.elementi)).map(function(e){ delete e.azione; delete e.via; delete e.passi; delete e.tappe; return e; });
      const palla = elementi.find(function(e){ return e.tipo === 'palla'; });
      if (palla){ palla.x = canestro.x; palla.y = canestro.y; }
      fasi.push(nuovaFase(T('Tiro'), elementi));
    }
  }

  return {formato: 1, modo: modo, vista: {angolo: 40, giro: 180}, difesa: difesa, fasi: fasi, convertito: true};
}

return { convertiRiga };
})();
/* ---- integrazioni/vdm-basket/lingue.js ---- */
const __vdm_integrazioni_vdm_basket_lingue_js = (function(){
/* Le frasi della lavagna nelle lingue dell'app (le chiavi sono l'italiano del
 * motore). Se in una lingua manca una frase si prende l'inglese. */

const INGLESE = {
 "<strong>Ricostruito dal disegno originale.</strong> Le posizioni vengono dallo schema disegnato a mano, i movimenti dalle frecce: controlla le fasi e sistema quello che non torna, poi salva. Il disegno originale resta: si puo' sempre tornare indietro dalla card.": "<strong>Rebuilt from your Playbook diagram.</strong> Positions come from the diagram, movements from the arrows: check the steps, fix anything that looks wrong, then save. Your original diagram is not changed.",
 "Come sul playbook: le giocatrici stanno dove partono e sopra disegni i simboli. Il <b>numero cerchiato</b> ha la palla: può palleggiare o passare. Le altre tagliano o bloccano. Dai simboli il motore ricava dove arrivano e lo anima, col ritmo del gioco: prima il blocco, poi chi lo usa, poi il passaggio. <b>Tempo dopo ▸</b> riparte da dove sono arrivate. <b>Sposta</b> sistema le posizioni di partenza. Spazio riproduce, ← → cambiano tempo, ⌘Z annulla, Esc torna a Sposta.": "Just like the playbook: players stand where they start and you draw the symbols on top. The <b>circled number</b> has the ball: she can dribble or pass. The others cut or screen. From the symbols the engine works out where everyone ends up and animates it with the rhythm of the play: first the screen, then the player using it, then the pass. <b>Next step ▸</b> starts from where they ended up. <b>Move</b> adjusts the starting positions. Space plays, ← → change step, ⌘Z undoes, Esc goes back to Move.",
 "VDM": "VDM",
 "MOTORE": "ENGINE",
 "Chiudi": "Close",
 "💾 Salva nel playbook": "💾 Save to playbook",
 "▶ Riproduci": "▶ Play",
 "Tempo dopo ▸": "Next step ▸",
 "🎥 Video": "🎥 Video",
 "Velocità": "Speed",
 "Lenta": "Slow",
 "Normale": "Normal",
 "Veloce": "Fast",
 "ciclo": "loop",
 "Campo": "Court",
 "Metà campo": "Half court",
 "Campo intero": "Full court",
 "Vista": "View",
 "Dall'alto": "From above",
 "3D forte": "3D steep",
 "Ruota": "Rotate",
 "difesa": "defense",
 "propaga": "carry over",
 "Sposta": "Move",
 "Taglio": "Cut",
 "Palleggio": "Dribble",
 "Blocco": "Screen",
 "Passaggio": "Pass",
 "Palla": "Ball",
 "Tiro": "Shot",
 "Gomma": "Eraser",
 "▭ Zona": "▭ Zone",
 "╱ Linea": "╱ Line",
 "◎ Evidenzia": "◎ Highlight",
 "T Scritta": "T Text",
 "↔ Misura": "↔ Measure",
 "+ Aggiungi…": "+ Add…",
 "↶ Annulla": "↶ Undo",
 "Fine": "Done",
 "Annulla": "Cancel",
 "Passaggio nella partenza?": "Pass in the starting position?",
 "La fase 1 è la posizione di partenza: se questo è il primo passaggio, va in una fase nuova.": "Step 1 is the starting position: if this is the first pass, it goes into a new step.",
 "Fallo diventare un passaggio": "Make it a pass",
 "Va bene così": "Keep it as is",
 "Giocatrice": "Player",
 "◯ Dai la palla": "◯ Give her the ball",
 "Azione in questa fase": "Action in this step",
 "automatica": "automatic",
 "taglio": "cut",
 "palleggio": "dribble",
 "blocco": "screen",
 "Togli i passaggi intermedi": "Remove intermediate passes",
 "↻ Ruota": "↻ Rotate",
 "Togli da questa fase in poi": "Remove from this step on",
 "Elimina da tutte le fasi": "Delete from all steps",
 "Zona": "Zone",
 "Piena": "Filled",
 "Rigata": "Striped",
 "Contorno": "Outline",
 "Elimina": "Delete",
 "Linea": "Line",
 "Continua": "Solid",
 "Tratteggiata": "Dashed",
 "forma chiusa": "closed shape",
 "Evidenza": "Highlight",
 "Anello": "Ring",
 "Luce": "Glow",
 "Quadrato": "Square",
 "Ellisse": "Ellipse",
 "Scritta": "Text",
 "Fumetto": "Bubble",
 "Grande": "Large",
 "Semplice": "Plain",
 "Misura": "Measure",
 "▣ Aggiungi un cartello prima di questa fase": "▣ Add a title card before this step",
 "Cartello": "Title card",
 "Anteprima": "Preview",
 "Togli": "Remove",
 "OK": "OK",
 "Gioco animato": "Animated play",
 "Sezione del playbook": "Playbook section",
 "Squadra (opzionale)": "Team (optional)",
 "Il tempo dopo parte da dove sono arrivate": "The next step starts from where they ended up",
 "Gira il campo per guardarlo da un altro lato": "Turn the court to look at it from another side",
 "Gira a sinistra": "Turn left",
 "Gira a destra": "Turn right",
 "Torna di fronte": "Back to front view",
 "Spostando una giocatrice, si sposta anche nelle fasi dopo dove non l'hai ancora mossa": "Moving a player also moves her in the later steps where you haven't moved her yet",
 "Azioni": "Actions",
 "Sposta giocatrici e palla (Esc)": "Move players and ball (Esc)",
 "Taglio: trascina la giocatrice dove taglia": "Cut: drag the player where she cuts",
 "Palleggio: trascina chi ha la palla": "Dribble: drag the ball handler",
 "Blocco: trascina chi va a bloccare, oppure clicca chi blocca da ferma": "Screen: drag the screener, or click a player who screens standing still",
 "Passaggio: clicca chi riceve la palla (più clic = più passaggi)": "Pass: click who receives the ball (more clicks = more passes)",
 "Palla: clic su un numero per cerchiarlo (ha la palla)": "Ball: click a number to circle it (she has the ball)",
 "Tiro: clicca chi tira": "Shot: click the shooter",
 "Gomma: clic su una giocatrice per togliere le sue azioni in questo tempo": "Eraser: click a player to remove her actions in this step",
 "Trascina sul campo per disegnare una zona": "Drag on the court to draw a zone",
 "Unisci giocatrici con una linea": "Connect players with a line",
 "Evidenzia una o più giocatrici": "Highlight one or more players",
 "Scritta sul campo o sopra una giocatrice": "Text on the court or above a player",
 "Distanza in metri": "Distance in meters",
 "Aggiungi sul campo": "Add to the court",
 "Annulla (⌘Z)": "Undo (⌘Z)",
 "n.": "no.",
 "Numero o sigla (es. 4, X2)": "Number or label (e.g. 4, X2)",
 "All'inizio di questo tempo la palla ce l'ha lei": "She has the ball at the start of this step",
 "Etichetta (es. Lato debole)": "Label (e.g. Weak side)",
 "Testo": "Text",
 "Nota (es. distanza fra le linee)": "Note (e.g. spacing between the lines)",
 "Titolo (es. Pick and roll centrale)": "Title (e.g. Middle pick and roll)",
 "Cosa guardare in questa fase": "What to watch in this step",
 "Descrizione": "Description",
 "Note": "Notes",
 "Partenza": "Start",
 "fase {a} → {b}": "step {a} → {b}",
 "fase {n} di {tot}": "step {n} of {tot}",
 "Attenzione:": "Note:",
 "✔ Fine tratto": "✔ Finish line",
 "tempo {n}": "step {n}",
 "Esc per Sposta": "Esc for Move",
 "<strong>Aggiungi:</strong> clicca sul campo per mettere {cosa}, anche più volte · Esc o Fine per smettere": "<strong>Add:</strong> click on the court to place {cosa}, as many times as you like · Esc or Done to stop",
 "<strong>Linea:</strong> clicca le giocatrici da unire, nell'ordine · clic sulla prima per chiudere · Invio per finire": "<strong>Line:</strong> click the players to connect, in order · click the first one to close · Enter to finish",
 "<strong>Evidenzia:</strong> clicca una o più giocatrici (di nuovo per toglierla) · Invio per finire": "<strong>Highlight:</strong> click one or more players (again to remove) · Enter to finish",
 "Ha un cartello prima": "Has a title card before it",
 "Doppio clic per cambiare nome": "Double-click to rename",
 "Nome della fase": "Step name",
 "es. Blocco del 5 per l'1": "e.g. 5 screens for 1",
 "elimina la fase": "delete the step",
 "Tempo {n}": "Step {n}",
 "Primo passaggio": "First pass",
 "Cartello prima della fase {n}": "Title card before step {n}",
 "Oggetto": "Object",
 "Togli i passaggi intermedi ({n})": "Remove intermediate passes ({n})",
 "Cambiando campo il gioco riparte dalla posizione di partenza: le fasi disegnate finora si perdono.": "Changing the court restarts the play from the starting position: the steps drawn so far will be lost.",
 "Cambia campo": "Change court",
 "■ Ferma": "■ Stop",
 "Questo browser non riesce a creare il video. Prova con Chrome o con Safari aggiornato.": "This computer can't create the video. Try updating the app.",
 "Gioco": "Play",
 "Preparo il video… {p}%": "Making the video… {p}%",
 "video pronto: controlla i download": "video ready: check your downloads",
 "Il video non è riuscito: ": "The video failed: ",
 "Chiudere senza salvare? Le modifiche a questo gioco si perdono.": "Close without saving? Changes to this play will be lost.",
 "Chiudi senza salvare": "Close without saving",
 "Dai un nome al gioco prima di salvare.": "Give the play a name before saving.",
 "Salvo…": "Saving…",
 "Non sono riuscito a salvare: ": "Couldn't save: ",
 "▶ Anima": "▶ Animate",
 "motore VDM": "VDM engine",
 "↺ Di nuovo": "↺ Again",
 "Conferma": "Confirm",
 "Servono almeno due fasi per fare un video.": "You need at least two steps to make a video.",
 "Questo computer non riesce a creare video H.264.": "This computer can't create H.264 video.",
 "Questo computer non riesce a fare il video con il campo inclinato (WebGL non disponibile).": "This computer can't make the video with the tilted court (WebGL not available).",
 "Fase {n} di {tot}": "Step {n} of {tot}",
 "<strong>Taglio:</strong> clic sulla giocatrice, poi clic sul percorso (i punti in mezzo fanno la curva) · doppio clic per finire": "<strong>Cut:</strong> click the player, then click along the path (points in between make the curve) · double-click to finish",
 "<strong>Palleggio:</strong> clic sul numero cerchiato, poi clic sul percorso · doppio clic per finire": "<strong>Dribble:</strong> click the circled number, then click along the path · double-click to finish",
 "<strong>Blocco:</strong> clic sulla giocatrice, poi dove va a bloccare · doppio clic per finire · doppio clic sul numero = blocco da ferma · dopo il blocco, Taglio sulla stessa giocatrice = si butta dentro o si apre": "<strong>Screen:</strong> click the player, then where she sets the screen · double-click to finish · double-click the number = screen standing still · after the screen, Cut on the same player = roll or pop",
 "<strong>Gomma:</strong> clic su una giocatrice per togliere le sue azioni in questo tempo": "<strong>Eraser:</strong> click a player to remove her actions in this step",
 "<strong>Passaggio:</strong> clic sul numero cerchiato, poi clic su chi riceve": "<strong>Pass:</strong> click the circled number, then click the receiver",
 "<strong>Tiro:</strong> clicca chi tira": "<strong>Shot:</strong> click the shooter",
 "<strong>Palla:</strong> clic su un numero: lo cerchia, all'inizio del tempo la palla ce l'ha lei": "<strong>Ball:</strong> click a number to circle it: she has the ball at the start of the step",
 "chi ha la palla (numero cerchiato) non blocca: palleggia o passa": "the ball handler (circled number) doesn't screen: she dribbles or passes",
 "palleggia solo chi ha la palla (numero cerchiato): questo è diventato un taglio": "only the ball handler (circled number) dribbles: this became a cut",
 "passa solo chi ha la palla: parti dal numero cerchiato": "only the ball handler passes: start from the circled number",
 "palleggia solo chi ha la palla (numero cerchiato): questo è un taglio": "only the ball handler (circled number) dribbles: this is a cut",
 "nessuna ha la palla: clicca una giocatrice e «Dai la palla»": "nobody has the ball: click a player and «Give her the ball»",
 "prima disegna almeno un'azione in questo tempo": "first draw at least one action in this step",
 "parti da chi ha la palla: il numero cerchiato o la fine del suo palleggio": "start from the ball handler: the circled number or the end of her dribble",
 "parti da una giocatrice: clic sul suo numero": "start from a player: click her number",
 "Attaccante": "Offense player",
 "Difensore": "Defender",
 "Cono": "Cone",
 "Allenatore": "Coach",
 "attaccata alla giocatrice": "attached to the player",
 "ferma sul campo": "fixed on the court",
 "giallo": "yellow",
 "ciano": "cyan",
 "rosso": "red",
 "verde": "green",
 "bianco": "white",
 "{n} fase": "{n} step",
 "{n} fasi": "{n} steps",
 "video pronto: è anche fra le clip (Video)": "video ready: it's also in your clips (Video)"
};

/* le altre 10 lingue dell'app */
const ALTRE_LINGUE = {
 es: { // spagnolo
  "<strong>Ricostruito dal disegno originale.</strong> Le posizioni vengono dallo schema disegnato a mano, i movimenti dalle frecce: controlla le fasi e sistema quello che non torna, poi salva. Il disegno originale resta: si puo' sempre tornare indietro dalla card.": "<strong>Reconstruido a partir de tu esquema del Playbook.</strong> Las posiciones vienen del esquema y los movimientos de las flechas: revisa las fases, corrige lo que no cuadre y luego guarda. Tu esquema original no cambia.",
  "Come sul playbook: le giocatrici stanno dove partono e sopra disegni i simboli. Il <b>numero cerchiato</b> ha la palla: può palleggiare o passare. Le altre tagliano o bloccano. Dai simboli il motore ricava dove arrivano e lo anima, col ritmo del gioco: prima il blocco, poi chi lo usa, poi il passaggio. <b>Tempo dopo ▸</b> riparte da dove sono arrivate. <b>Sposta</b> sistema le posizioni di partenza. Spazio riproduce, ← → cambiano tempo, ⌘Z annulla, Esc torna a Sposta.": "Como en el playbook: las jugadoras están donde empiezan y encima dibujas los símbolos. El <b>número en círculo</b> tiene el balón: puede botar o pasar. Las demás cortan o bloquean. A partir de los símbolos el motor calcula adónde llega cada una y lo anima con el ritmo de la jugada: primero el bloqueo, luego quien lo usa, luego el pase. <b>Fase siguiente ▸</b> arranca desde donde han llegado. <b>Mover</b> ajusta las posiciones de partida. Espacio reproduce, ← → cambian de fase, ⌘Z deshace, Esc vuelve a Mover.",
  "VDM": "VDM",
  "MOTORE": "MOTOR",
  "Chiudi": "Cerrar",
  "💾 Salva nel playbook": "💾 Guardar en el playbook",
  "▶ Riproduci": "▶ Reproducir",
  "Tempo dopo ▸": "Fase siguiente ▸",
  "🎥 Video": "🎥 Video",
  "Velocità": "Velocidad",
  "Lenta": "Lenta",
  "Normale": "Normal",
  "Veloce": "Rápida",
  "ciclo": "bucle",
  "Campo": "Cancha",
  "Metà campo": "Media cancha",
  "Campo intero": "Cancha completa",
  "Vista": "Vista",
  "Dall'alto": "Desde arriba",
  "3D forte": "3D inclinado",
  "Ruota": "Girar",
  "difesa": "defensa",
  "propaga": "propagar",
  "Sposta": "Mover",
  "Taglio": "Corte",
  "Palleggio": "Bote",
  "Blocco": "Bloqueo",
  "Passaggio": "Pase",
  "Palla": "Balón",
  "Tiro": "Tiro",
  "Gomma": "Borrador",
  "▭ Zona": "▭ Zona",
  "╱ Linea": "╱ Línea",
  "◎ Evidenzia": "◎ Resaltar",
  "T Scritta": "T Texto",
  "↔ Misura": "↔ Medir",
  "+ Aggiungi…": "+ Añadir…",
  "↶ Annulla": "↶ Deshacer",
  "Fine": "Listo",
  "Annulla": "Cancelar",
  "Passaggio nella partenza?": "¿Pase en la posición de partida?",
  "La fase 1 è la posizione di partenza: se questo è il primo passaggio, va in una fase nuova.": "La fase 1 es la posición de partida: si este es el primer pase, va en una fase nueva.",
  "Fallo diventare un passaggio": "Convertirlo en pase",
  "Va bene così": "Dejarlo así",
  "Giocatrice": "Jugadora",
  "◯ Dai la palla": "◯ Darle el balón",
  "Azione in questa fase": "Acción en esta fase",
  "automatica": "automática",
  "taglio": "corte",
  "palleggio": "bote",
  "blocco": "bloqueo",
  "Togli i passaggi intermedi": "Quitar los pases intermedios",
  "↻ Ruota": "↻ Girar",
  "Togli da questa fase in poi": "Quitar desde esta fase en adelante",
  "Elimina da tutte le fasi": "Eliminar de todas las fases",
  "Zona": "Zona",
  "Piena": "Relleno",
  "Rigata": "Rayado",
  "Contorno": "Contorno",
  "Elimina": "Eliminar",
  "Linea": "Línea",
  "Continua": "Continua",
  "Tratteggiata": "Discontinua",
  "forma chiusa": "forma cerrada",
  "Evidenza": "Resaltado",
  "Anello": "Anillo",
  "Luce": "Brillo",
  "Quadrato": "Cuadrado",
  "Ellisse": "Elipse",
  "Scritta": "Texto",
  "Fumetto": "Bocadillo",
  "Grande": "Grande",
  "Semplice": "Simple",
  "Misura": "Medida",
  "▣ Aggiungi un cartello prima di questa fase": "▣ Añadir un rótulo antes de esta fase",
  "Cartello": "Rótulo",
  "Anteprima": "Vista previa",
  "Togli": "Quitar",
  "OK": "OK",
  "Gioco animato": "Jugada animada",
  "Sezione del playbook": "Sección del playbook",
  "Squadra (opzionale)": "Equipo (opcional)",
  "Il tempo dopo parte da dove sono arrivate": "La fase siguiente arranca desde donde han llegado",
  "Gira il campo per guardarlo da un altro lato": "Gira la cancha para verla desde otro lado",
  "Gira a sinistra": "Girar a la izquierda",
  "Gira a destra": "Girar a la derecha",
  "Torna di fronte": "Volver a la vista frontal",
  "Spostando una giocatrice, si sposta anche nelle fasi dopo dove non l'hai ancora mossa": "Al mover una jugadora, también se mueve en las fases siguientes donde aún no la has movido",
  "Azioni": "Acciones",
  "Sposta giocatrici e palla (Esc)": "Mover jugadoras y balón (Esc)",
  "Taglio: trascina la giocatrice dove taglia": "Corte: arrastra a la jugadora hacia donde corta",
  "Palleggio: trascina chi ha la palla": "Bote: arrastra a quien tiene el balón",
  "Blocco: trascina chi va a bloccare, oppure clicca chi blocca da ferma": "Bloqueo: arrastra a la bloqueadora, o haz clic en una jugadora que bloquea parada",
  "Passaggio: clicca chi riceve la palla (più clic = più passaggi)": "Pase: haz clic en quien recibe el balón (más clics = más pases)",
  "Palla: clic su un numero per cerchiarlo (ha la palla)": "Balón: clic en un número para rodearlo con un círculo (tiene el balón)",
  "Tiro: clicca chi tira": "Tiro: haz clic en quien tira",
  "Gomma: clic su una giocatrice per togliere le sue azioni in questo tempo": "Borrador: clic en una jugadora para quitar sus acciones en esta fase",
  "Trascina sul campo per disegnare una zona": "Arrastra sobre la cancha para dibujar una zona",
  "Unisci giocatrici con una linea": "Une jugadoras con una línea",
  "Evidenzia una o più giocatrici": "Resalta una o más jugadoras",
  "Scritta sul campo o sopra una giocatrice": "Texto en la cancha o encima de una jugadora",
  "Distanza in metri": "Distancia en metros",
  "Aggiungi sul campo": "Añadir a la cancha",
  "Annulla (⌘Z)": "Deshacer (⌘Z)",
  "n.": "n.º",
  "Numero o sigla (es. 4, X2)": "Número o sigla (ej. 4, X2)",
  "All'inizio di questo tempo la palla ce l'ha lei": "Al inicio de esta fase tiene ella el balón",
  "Etichetta (es. Lato debole)": "Etiqueta (ej. Lado débil)",
  "Testo": "Texto",
  "Nota (es. distanza fra le linee)": "Nota (ej. espacio entre las líneas)",
  "Titolo (es. Pick and roll centrale)": "Título (ej. Bloqueo directo central)",
  "Cosa guardare in questa fase": "Qué mirar en esta fase",
  "Descrizione": "Descripción",
  "Note": "Notas",
  "Partenza": "Partida",
  "fase {a} → {b}": "fase {a} → {b}",
  "fase {n} di {tot}": "fase {n} de {tot}",
  "Attenzione:": "Atención:",
  "✔ Fine tratto": "✔ Terminar trazo",
  "tempo {n}": "fase {n}",
  "Esc per Sposta": "Esc para Mover",
  "<strong>Aggiungi:</strong> clicca sul campo per mettere {cosa}, anche più volte · Esc o Fine per smettere": "<strong>Añadir:</strong> haz clic en la cancha para colocar {cosa}, todas las veces que quieras · Esc o Listo para terminar",
  "<strong>Linea:</strong> clicca le giocatrici da unire, nell'ordine · clic sulla prima per chiudere · Invio per finire": "<strong>Línea:</strong> haz clic en las jugadoras que quieres unir, en orden · clic en la primera para cerrar · Intro para terminar",
  "<strong>Evidenzia:</strong> clicca una o più giocatrici (di nuovo per toglierla) · Invio per finire": "<strong>Resaltar:</strong> haz clic en una o más jugadoras (otra vez para quitarla) · Intro para terminar",
  "Ha un cartello prima": "Tiene un rótulo antes",
  "Doppio clic per cambiare nome": "Doble clic para cambiar el nombre",
  "Nome della fase": "Nombre de la fase",
  "es. Blocco del 5 per l'1": "ej. Bloqueo del 5 para el 1",
  "elimina la fase": "eliminar la fase",
  "Tempo {n}": "Fase {n}",
  "Primo passaggio": "Primer pase",
  "Cartello prima della fase {n}": "Rótulo antes de la fase {n}",
  "Oggetto": "Objeto",
  "Togli i passaggi intermedi ({n})": "Quitar los pases intermedios ({n})",
  "Cambiando campo il gioco riparte dalla posizione di partenza: le fasi disegnate finora si perdono.": "Al cambiar de cancha la jugada vuelve a la posición de partida: las fases dibujadas hasta ahora se pierden.",
  "Cambia campo": "Cambiar cancha",
  "■ Ferma": "■ Detener",
  "Questo browser non riesce a creare il video. Prova con Chrome o con Safari aggiornato.": "Este ordenador no puede crear el vídeo. Prueba a actualizar la app.",
  "Gioco": "Jugada",
  "Preparo il video… {p}%": "Preparando el vídeo… {p}%",
  "video pronto: controlla i download": "vídeo listo: revisa tus descargas",
  "Il video non è riuscito: ": "El vídeo ha fallado: ",
  "Chiudere senza salvare? Le modifiche a questo gioco si perdono.": "¿Cerrar sin guardar? Los cambios en esta jugada se perderán.",
  "Chiudi senza salvare": "Cerrar sin guardar",
  "Dai un nome al gioco prima di salvare.": "Ponle un nombre a la jugada antes de guardar.",
  "Salvo…": "Guardando…",
  "Non sono riuscito a salvare: ": "No se ha podido guardar: ",
  "▶ Anima": "▶ Animar",
  "motore VDM": "motor VDM",
  "↺ Di nuovo": "↺ Otra vez",
  "Conferma": "Confirmar",
  "Servono almeno due fasi per fare un video.": "Se necesitan al menos dos fases para hacer un vídeo.",
  "Questo computer non riesce a creare video H.264.": "Este ordenador no puede crear vídeo H.264.",
  "Questo computer non riesce a fare il video con il campo inclinato (WebGL non disponibile).": "Este ordenador no puede hacer el vídeo con la cancha inclinada (WebGL no disponible).",
  "Fase {n} di {tot}": "Fase {n} de {tot}",
  "<strong>Taglio:</strong> clic sulla giocatrice, poi clic sul percorso (i punti in mezzo fanno la curva) · doppio clic per finire": "<strong>Corte:</strong> clic en la jugadora y luego clic a lo largo del recorrido (los puntos intermedios hacen la curva) · doble clic para terminar",
  "<strong>Palleggio:</strong> clic sul numero cerchiato, poi clic sul percorso · doppio clic per finire": "<strong>Bote:</strong> clic en el número en círculo y luego clic a lo largo del recorrido · doble clic para terminar",
  "<strong>Blocco:</strong> clic sulla giocatrice, poi dove va a bloccare · doppio clic per finire · doppio clic sul numero = blocco da ferma · dopo il blocco, Taglio sulla stessa giocatrice = si butta dentro o si apre": "<strong>Bloqueo:</strong> clic en la jugadora y luego donde pone el bloqueo · doble clic para terminar · doble clic en el número = bloqueo parada · tras el bloqueo, Corte sobre la misma jugadora = continuación o abrirse",
  "<strong>Gomma:</strong> clic su una giocatrice per togliere le sue azioni in questo tempo": "<strong>Borrador:</strong> clic en una jugadora para quitar sus acciones en esta fase",
  "<strong>Passaggio:</strong> clic sul numero cerchiato, poi clic su chi riceve": "<strong>Pase:</strong> clic en el número en círculo y luego clic en quien recibe",
  "<strong>Tiro:</strong> clicca chi tira": "<strong>Tiro:</strong> haz clic en quien tira",
  "<strong>Palla:</strong> clic su un numero: lo cerchia, all'inizio del tempo la palla ce l'ha lei": "<strong>Balón:</strong> clic en un número para rodearlo con un círculo: tiene el balón al inicio de la fase",
  "chi ha la palla (numero cerchiato) non blocca: palleggia o passa": "quien tiene el balón (número en círculo) no bloquea: bota o pasa",
  "palleggia solo chi ha la palla (numero cerchiato): questo è diventato un taglio": "solo bota quien tiene el balón (número en círculo): esto se ha convertido en un corte",
  "passa solo chi ha la palla: parti dal numero cerchiato": "solo pasa quien tiene el balón: empieza desde el número en círculo",
  "palleggia solo chi ha la palla (numero cerchiato): questo è un taglio": "solo bota quien tiene el balón (número en círculo): esto es un corte",
  "nessuna ha la palla: clicca una giocatrice e «Dai la palla»": "ninguna tiene el balón: haz clic en una jugadora y «Darle el balón»",
  "prima disegna almeno un'azione in questo tempo": "primero dibuja al menos una acción en esta fase",
  "parti da chi ha la palla: il numero cerchiato o la fine del suo palleggio": "empieza desde quien tiene el balón: el número en círculo o el final de su bote",
  "parti da una giocatrice: clic sul suo numero": "empieza desde una jugadora: clic en su número",
  "Attaccante": "Atacante",
  "Difensore": "Defensora",
  "Cono": "Cono",
  "Allenatore": "Entrenador",
  "attaccata alla giocatrice": "pegada a la jugadora",
  "ferma sul campo": "fija en la cancha",
  "giallo": "amarillo",
  "ciano": "cian",
  "rosso": "rojo",
  "verde": "verde",
  "bianco": "blanco",
  "{n} fase": "{n} fase",
  "{n} fasi": "{n} fases",
  "video pronto: è anche fra le clip (Video)": "vídeo listo: también está en tus clips (Video)"
 },
 fr: { // francese
  "<strong>Ricostruito dal disegno originale.</strong> Le posizioni vengono dallo schema disegnato a mano, i movimenti dalle frecce: controlla le fasi e sistema quello che non torna, poi salva. Il disegno originale resta: si puo' sempre tornare indietro dalla card.": "<strong>Reconstruit à partir de ton schéma du Playbook.</strong> Les positions viennent du schéma, les déplacements des flèches : vérifie les étapes, corrige ce qui ne va pas, puis enregistre. Ton schéma d'origine n'est pas modifié.",
  "Come sul playbook: le giocatrici stanno dove partono e sopra disegni i simboli. Il <b>numero cerchiato</b> ha la palla: può palleggiare o passare. Le altre tagliano o bloccano. Dai simboli il motore ricava dove arrivano e lo anima, col ritmo del gioco: prima il blocco, poi chi lo usa, poi il passaggio. <b>Tempo dopo ▸</b> riparte da dove sono arrivate. <b>Sposta</b> sistema le posizioni di partenza. Spazio riproduce, ← → cambiano tempo, ⌘Z annulla, Esc torna a Sposta.": "Comme sur le playbook : les joueuses sont à leur position de départ et tu dessines les symboles par-dessus. Le <b>numéro entouré</b> a le ballon : elle peut dribbler ou passer. Les autres coupent ou posent des écrans. À partir des symboles, le moteur calcule où chacune arrive et l'anime au rythme du jeu : d'abord l'écran, puis la joueuse qui l'utilise, puis la passe. <b>Étape suivante ▸</b> repart de là où elles sont arrivées. <b>Déplacer</b> ajuste les positions de départ. Espace lance la lecture, ← → changent d'étape, ⌘Z annule, Esc revient à Déplacer.",
  "VDM": "VDM",
  "MOTORE": "MOTEUR",
  "Chiudi": "Fermer",
  "💾 Salva nel playbook": "💾 Enregistrer dans le playbook",
  "▶ Riproduci": "▶ Lire",
  "Tempo dopo ▸": "Étape suivante ▸",
  "🎥 Video": "🎥 Vidéo",
  "Velocità": "Vitesse",
  "Lenta": "Lente",
  "Normale": "Normale",
  "Veloce": "Rapide",
  "ciclo": "boucle",
  "Campo": "Terrain",
  "Metà campo": "Demi-terrain",
  "Campo intero": "Terrain complet",
  "Vista": "Vue",
  "Dall'alto": "Du dessus",
  "3D forte": "3D plongeante",
  "Ruota": "Tourner",
  "difesa": "défense",
  "propaga": "reporter",
  "Sposta": "Déplacer",
  "Taglio": "Coupe",
  "Palleggio": "Dribble",
  "Blocco": "Écran",
  "Passaggio": "Passe",
  "Palla": "Ballon",
  "Tiro": "Tir",
  "Gomma": "Gomme",
  "▭ Zona": "▭ Zone",
  "╱ Linea": "╱ Ligne",
  "◎ Evidenzia": "◎ Surligner",
  "T Scritta": "T Texte",
  "↔ Misura": "↔ Mesure",
  "+ Aggiungi…": "+ Ajouter…",
  "↶ Annulla": "↶ Annuler",
  "Fine": "Terminé",
  "Annulla": "Annuler",
  "Passaggio nella partenza?": "Passe dans la position de départ ?",
  "La fase 1 è la posizione di partenza: se questo è il primo passaggio, va in una fase nuova.": "L'étape 1 est la position de départ : si c'est la première passe, elle va dans une nouvelle étape.",
  "Fallo diventare un passaggio": "En faire une passe",
  "Va bene così": "Laisser ainsi",
  "Giocatrice": "Joueuse",
  "◯ Dai la palla": "◯ Lui donner le ballon",
  "Azione in questa fase": "Action dans cette étape",
  "automatica": "automatique",
  "taglio": "coupe",
  "palleggio": "dribble",
  "blocco": "écran",
  "Togli i passaggi intermedi": "Retirer les passes intermédiaires",
  "↻ Ruota": "↻ Tourner",
  "Togli da questa fase in poi": "Retirer à partir de cette étape",
  "Elimina da tutte le fasi": "Supprimer de toutes les étapes",
  "Zona": "Zone",
  "Piena": "Pleine",
  "Rigata": "Rayée",
  "Contorno": "Contour",
  "Elimina": "Supprimer",
  "Linea": "Ligne",
  "Continua": "Continue",
  "Tratteggiata": "Pointillée",
  "forma chiusa": "forme fermée",
  "Evidenza": "Surlignage",
  "Anello": "Anneau",
  "Luce": "Halo",
  "Quadrato": "Carré",
  "Ellisse": "Ellipse",
  "Scritta": "Texte",
  "Fumetto": "Bulle",
  "Grande": "Grand",
  "Semplice": "Simple",
  "Misura": "Mesure",
  "▣ Aggiungi un cartello prima di questa fase": "▣ Ajouter un carton avant cette étape",
  "Cartello": "Carton",
  "Anteprima": "Aperçu",
  "Togli": "Retirer",
  "OK": "OK",
  "Gioco animato": "Système animé",
  "Sezione del playbook": "Section du playbook",
  "Squadra (opzionale)": "Équipe (facultatif)",
  "Il tempo dopo parte da dove sono arrivate": "L'étape suivante part de là où elles sont arrivées",
  "Gira il campo per guardarlo da un altro lato": "Tourne le terrain pour le voir d'un autre côté",
  "Gira a sinistra": "Tourner à gauche",
  "Gira a destra": "Tourner à droite",
  "Torna di fronte": "Revenir de face",
  "Spostando una giocatrice, si sposta anche nelle fasi dopo dove non l'hai ancora mossa": "Si tu déplaces une joueuse, elle se déplace aussi dans les étapes suivantes où tu ne l'as pas encore bougée",
  "Azioni": "Actions",
  "Sposta giocatrici e palla (Esc)": "Déplacer joueuses et ballon (Esc)",
  "Taglio: trascina la giocatrice dove taglia": "Coupe : fais glisser la joueuse là où elle coupe",
  "Palleggio: trascina chi ha la palla": "Dribble : fais glisser la porteuse du ballon",
  "Blocco: trascina chi va a bloccare, oppure clicca chi blocca da ferma": "Écran : fais glisser la joueuse qui va poser l'écran, ou clique sur celle qui fait écran sur place",
  "Passaggio: clicca chi riceve la palla (più clic = più passaggi)": "Passe : clique sur celle qui reçoit le ballon (plus de clics = plus de passes)",
  "Palla: clic su un numero per cerchiarlo (ha la palla)": "Ballon : clique sur un numéro pour l'entourer (elle a le ballon)",
  "Tiro: clicca chi tira": "Tir : clique sur la tireuse",
  "Gomma: clic su una giocatrice per togliere le sue azioni in questo tempo": "Gomme : clique sur une joueuse pour retirer ses actions dans cette étape",
  "Trascina sul campo per disegnare una zona": "Fais glisser sur le terrain pour dessiner une zone",
  "Unisci giocatrici con una linea": "Relier des joueuses par une ligne",
  "Evidenzia una o più giocatrici": "Surligner une ou plusieurs joueuses",
  "Scritta sul campo o sopra una giocatrice": "Texte sur le terrain ou au-dessus d'une joueuse",
  "Distanza in metri": "Distance en mètres",
  "Aggiungi sul campo": "Ajouter sur le terrain",
  "Annulla (⌘Z)": "Annuler (⌘Z)",
  "n.": "n°",
  "Numero o sigla (es. 4, X2)": "Numéro ou sigle (ex. 4, X2)",
  "All'inizio di questo tempo la palla ce l'ha lei": "C'est elle qui a le ballon au début de cette étape",
  "Etichetta (es. Lato debole)": "Étiquette (ex. Côté faible)",
  "Testo": "Texte",
  "Nota (es. distanza fra le linee)": "Note (ex. espacement entre les lignes)",
  "Titolo (es. Pick and roll centrale)": "Titre (ex. Pick and roll central)",
  "Cosa guardare in questa fase": "Ce qu'il faut regarder dans cette étape",
  "Descrizione": "Description",
  "Note": "Notes",
  "Partenza": "Départ",
  "fase {a} → {b}": "étape {a} → {b}",
  "fase {n} di {tot}": "étape {n} sur {tot}",
  "Attenzione:": "Attention :",
  "✔ Fine tratto": "✔ Fin du tracé",
  "tempo {n}": "étape {n}",
  "Esc per Sposta": "Esc pour Déplacer",
  "<strong>Aggiungi:</strong> clicca sul campo per mettere {cosa}, anche più volte · Esc o Fine per smettere": "<strong>Ajouter :</strong> clique sur le terrain pour placer {cosa}, autant de fois que tu veux · Esc ou Terminé pour arrêter",
  "<strong>Linea:</strong> clicca le giocatrici da unire, nell'ordine · clic sulla prima per chiudere · Invio per finire": "<strong>Ligne :</strong> clique sur les joueuses à relier, dans l'ordre · clique sur la première pour fermer · Entrée pour terminer",
  "<strong>Evidenzia:</strong> clicca una o più giocatrici (di nuovo per toglierla) · Invio per finire": "<strong>Surligner :</strong> clique sur une ou plusieurs joueuses (à nouveau pour retirer) · Entrée pour terminer",
  "Ha un cartello prima": "A un carton avant",
  "Doppio clic per cambiare nome": "Double-clic pour renommer",
  "Nome della fase": "Nom de l'étape",
  "es. Blocco del 5 per l'1": "ex. Écran du 5 pour le 1",
  "elimina la fase": "supprimer l'étape",
  "Tempo {n}": "Étape {n}",
  "Primo passaggio": "Première passe",
  "Cartello prima della fase {n}": "Carton avant l'étape {n}",
  "Oggetto": "Objet",
  "Togli i passaggi intermedi ({n})": "Retirer les passes intermédiaires ({n})",
  "Cambiando campo il gioco riparte dalla posizione di partenza: le fasi disegnate finora si perdono.": "Changer de terrain fait repartir le système de la position de départ : les étapes dessinées jusqu'ici seront perdues.",
  "Cambia campo": "Changer de terrain",
  "■ Ferma": "■ Arrêter",
  "Questo browser non riesce a creare il video. Prova con Chrome o con Safari aggiornato.": "Cet ordinateur n'arrive pas à créer la vidéo. Essaie de mettre l'app à jour.",
  "Gioco": "Système",
  "Preparo il video… {p}%": "Je prépare la vidéo… {p}%",
  "video pronto: controlla i download": "vidéo prête : regarde dans tes téléchargements",
  "Il video non è riuscito: ": "La vidéo a échoué : ",
  "Chiudere senza salvare? Le modifiche a questo gioco si perdono.": "Fermer sans enregistrer ? Les modifications de ce système seront perdues.",
  "Chiudi senza salvare": "Fermer sans enregistrer",
  "Dai un nome al gioco prima di salvare.": "Donne un nom au système avant d'enregistrer.",
  "Salvo…": "Enregistrement…",
  "Non sono riuscito a salvare: ": "Impossible d'enregistrer : ",
  "▶ Anima": "▶ Animer",
  "motore VDM": "moteur VDM",
  "↺ Di nuovo": "↺ Encore",
  "Conferma": "Confirmer",
  "Servono almeno due fasi per fare un video.": "Il faut au moins deux étapes pour faire une vidéo.",
  "Questo computer non riesce a creare video H.264.": "Cet ordinateur n'arrive pas à créer de vidéo H.264.",
  "Questo computer non riesce a fare il video con il campo inclinato (WebGL non disponibile).": "Cet ordinateur n'arrive pas à faire la vidéo avec le terrain incliné (WebGL non disponible).",
  "Fase {n} di {tot}": "Étape {n} sur {tot}",
  "<strong>Taglio:</strong> clic sulla giocatrice, poi clic sul percorso (i punti in mezzo fanno la curva) · doppio clic per finire": "<strong>Coupe :</strong> clique sur la joueuse, puis clique le long du trajet (les points intermédiaires font la courbe) · double-clic pour terminer",
  "<strong>Palleggio:</strong> clic sul numero cerchiato, poi clic sul percorso · doppio clic per finire": "<strong>Dribble :</strong> clique sur le numéro entouré, puis clique le long du trajet · double-clic pour terminer",
  "<strong>Blocco:</strong> clic sulla giocatrice, poi dove va a bloccare · doppio clic per finire · doppio clic sul numero = blocco da ferma · dopo il blocco, Taglio sulla stessa giocatrice = si butta dentro o si apre": "<strong>Écran :</strong> clique sur la joueuse, puis là où elle pose l'écran · double-clic pour terminer · double-clic sur le numéro = écran sur place · après l'écran, Coupe sur la même joueuse = roll ou pop",
  "<strong>Gomma:</strong> clic su una giocatrice per togliere le sue azioni in questo tempo": "<strong>Gomme :</strong> clique sur une joueuse pour retirer ses actions dans cette étape",
  "<strong>Passaggio:</strong> clic sul numero cerchiato, poi clic su chi riceve": "<strong>Passe :</strong> clique sur le numéro entouré, puis sur celle qui reçoit",
  "<strong>Tiro:</strong> clicca chi tira": "<strong>Tir :</strong> clique sur la tireuse",
  "<strong>Palla:</strong> clic su un numero: lo cerchia, all'inizio del tempo la palla ce l'ha lei": "<strong>Ballon :</strong> clique sur un numéro pour l'entourer : elle a le ballon au début de l'étape",
  "chi ha la palla (numero cerchiato) non blocca: palleggia o passa": "la porteuse du ballon (numéro entouré) ne pose pas d'écran : elle dribble ou passe",
  "palleggia solo chi ha la palla (numero cerchiato): questo è diventato un taglio": "seule la porteuse du ballon (numéro entouré) dribble : c'est devenu une coupe",
  "passa solo chi ha la palla: parti dal numero cerchiato": "seule la porteuse du ballon passe : pars du numéro entouré",
  "palleggia solo chi ha la palla (numero cerchiato): questo è un taglio": "seule la porteuse du ballon (numéro entouré) dribble : ceci est une coupe",
  "nessuna ha la palla: clicca una giocatrice e «Dai la palla»": "personne n'a le ballon : clique sur une joueuse puis « Lui donner le ballon »",
  "prima disegna almeno un'azione in questo tempo": "dessine d'abord au moins une action dans cette étape",
  "parti da chi ha la palla: il numero cerchiato o la fine del suo palleggio": "pars de la porteuse du ballon : le numéro entouré ou la fin de son dribble",
  "parti da una giocatrice: clic sul suo numero": "pars d'une joueuse : clique sur son numéro",
  "Attaccante": "Attaquante",
  "Difensore": "Défenseuse",
  "Cono": "Plot",
  "Allenatore": "Entraîneur",
  "attaccata alla giocatrice": "attachée à la joueuse",
  "ferma sul campo": "fixe sur le terrain",
  "giallo": "jaune",
  "ciano": "cyan",
  "rosso": "rouge",
  "verde": "vert",
  "bianco": "blanc",
  "{n} fase": "{n} étape",
  "{n} fasi": "{n} étapes",
  "video pronto: è anche fra le clip (Video)": "vidéo prête : elle est aussi dans tes séquences (Vidéo)"
 },
 zh: { // cinese
  "<strong>Ricostruito dal disegno originale.</strong> Le posizioni vengono dallo schema disegnato a mano, i movimenti dalle frecce: controlla le fasi e sistema quello che non torna, poi salva. Il disegno originale resta: si puo' sempre tornare indietro dalla card.": "<strong>已根据你的战术板图重建。</strong>位置来自战术图，移动来自箭头：检查各个步骤，修正不对的地方，然后保存。原来的战术图不会改变。",
  "Come sul playbook: le giocatrici stanno dove partono e sopra disegni i simboli. Il <b>numero cerchiato</b> ha la palla: può palleggiare o passare. Le altre tagliano o bloccano. Dai simboli il motore ricava dove arrivano e lo anima, col ritmo del gioco: prima il blocco, poi chi lo usa, poi il passaggio. <b>Tempo dopo ▸</b> riparte da dove sono arrivate. <b>Sposta</b> sistema le posizioni di partenza. Spazio riproduce, ← → cambiano tempo, ⌘Z annulla, Esc torna a Sposta.": "和战术板一样：球员站在起始位置，你在上面画符号。<b>画圈的号码</b>持球：可以运球或传球。其他人空切或掩护。引擎根据符号算出每个人最后到达的位置，并按比赛的节奏做成动画：先掩护，再是利用掩护的球员，然后传球。<b>下一步 ▸</b>从大家到达的位置接着开始。<b>移动</b>用来调整起始位置。空格键播放，← → 切换步骤，⌘Z 撤销，Esc 回到移动。",
  "VDM": "VDM",
  "MOTORE": "引擎",
  "Chiudi": "关闭",
  "💾 Salva nel playbook": "💾 保存到战术板",
  "▶ Riproduci": "▶ 播放",
  "Tempo dopo ▸": "下一步 ▸",
  "🎥 Video": "🎥 视频",
  "Velocità": "速度",
  "Lenta": "慢",
  "Normale": "正常",
  "Veloce": "快",
  "ciclo": "循环",
  "Campo": "球场",
  "Metà campo": "半场",
  "Campo intero": "全场",
  "Vista": "视角",
  "Dall'alto": "俯视",
  "3D forte": "3D 大角度",
  "Ruota": "旋转",
  "difesa": "防守",
  "propaga": "延续到后续",
  "Sposta": "移动",
  "Taglio": "空切",
  "Palleggio": "运球",
  "Blocco": "掩护",
  "Passaggio": "传球",
  "Palla": "球",
  "Tiro": "投篮",
  "Gomma": "橡皮擦",
  "▭ Zona": "▭ 区域",
  "╱ Linea": "╱ 连线",
  "◎ Evidenzia": "◎ 高亮",
  "T Scritta": "T 文字",
  "↔ Misura": "↔ 测距",
  "+ Aggiungi…": "+ 添加…",
  "↶ Annulla": "↶ 撤销",
  "Fine": "完成",
  "Annulla": "取消",
  "Passaggio nella partenza?": "在起始位置传球？",
  "La fase 1 è la posizione di partenza: se questo è il primo passaggio, va in una fase nuova.": "第 1 步是起始位置：如果这是第一次传球，它应放在一个新步骤里。",
  "Fallo diventare un passaggio": "改为传球",
  "Va bene così": "保持不变",
  "Giocatrice": "球员",
  "◯ Dai la palla": "◯ 给球",
  "Azione in questa fase": "本步骤的动作",
  "automatica": "自动",
  "taglio": "空切",
  "palleggio": "运球",
  "blocco": "掩护",
  "Togli i passaggi intermedi": "去掉中间的传球",
  "↻ Ruota": "↻ 旋转",
  "Togli da questa fase in poi": "从本步骤起去掉",
  "Elimina da tutte le fasi": "从所有步骤中删除",
  "Zona": "区域",
  "Piena": "填充",
  "Rigata": "斜线",
  "Contorno": "轮廓",
  "Elimina": "删除",
  "Linea": "连线",
  "Continua": "实线",
  "Tratteggiata": "虚线",
  "forma chiusa": "闭合图形",
  "Evidenza": "高亮",
  "Anello": "圆环",
  "Luce": "光晕",
  "Quadrato": "方形",
  "Ellisse": "椭圆",
  "Scritta": "文字",
  "Fumetto": "气泡",
  "Grande": "大",
  "Semplice": "简洁",
  "Misura": "测距",
  "▣ Aggiungi un cartello prima di questa fase": "▣ 在本步骤前添加标题卡",
  "Cartello": "标题卡",
  "Anteprima": "预览",
  "Togli": "去掉",
  "OK": "确定",
  "Gioco animato": "动画战术",
  "Sezione del playbook": "战术板分组",
  "Squadra (opzionale)": "球队（可选）",
  "Il tempo dopo parte da dove sono arrivate": "下一步从大家到达的位置开始",
  "Gira il campo per guardarlo da un altro lato": "转动球场，从另一侧观看",
  "Gira a sinistra": "向左转",
  "Gira a destra": "向右转",
  "Torna di fronte": "回到正面",
  "Spostando una giocatrice, si sposta anche nelle fasi dopo dove non l'hai ancora mossa": "移动一名球员时，该球员在后续尚未移动过的步骤中也会一起移动",
  "Azioni": "动作",
  "Sposta giocatrici e palla (Esc)": "移动球员和球（Esc）",
  "Taglio: trascina la giocatrice dove taglia": "空切：把球员拖到空切的位置",
  "Palleggio: trascina chi ha la palla": "运球：拖动持球球员",
  "Blocco: trascina chi va a bloccare, oppure clicca chi blocca da ferma": "掩护：拖动去做掩护的球员，或点击原地掩护的球员",
  "Passaggio: clicca chi riceve la palla (più clic = più passaggi)": "传球：点击接球的球员（点多次 = 多次传球）",
  "Palla: clic su un numero per cerchiarlo (ha la palla)": "球：点击一个号码给它画圈（该球员持球）",
  "Tiro: clicca chi tira": "投篮：点击投篮的球员",
  "Gomma: clic su una giocatrice per togliere le sue azioni in questo tempo": "橡皮擦：点击一名球员，去掉该球员在本步骤的动作",
  "Trascina sul campo per disegnare una zona": "在球场上拖动来画一个区域",
  "Unisci giocatrici con una linea": "用连线连接球员",
  "Evidenzia una o più giocatrici": "高亮一名或多名球员",
  "Scritta sul campo o sopra una giocatrice": "在球场上或球员上方添加文字",
  "Distanza in metri": "距离（米）",
  "Aggiungi sul campo": "添加到球场",
  "Annulla (⌘Z)": "撤销（⌘Z）",
  "n.": "号",
  "Numero o sigla (es. 4, X2)": "号码或标记（如 4、X2）",
  "All'inizio di questo tempo la palla ce l'ha lei": "本步骤开始时由该球员持球",
  "Etichetta (es. Lato debole)": "标签（如 弱侧）",
  "Testo": "文字",
  "Nota (es. distanza fra le linee)": "备注（如 两条线之间的距离）",
  "Titolo (es. Pick and roll centrale)": "标题（如 中路挡拆）",
  "Cosa guardare in questa fase": "本步骤要看什么",
  "Descrizione": "描述",
  "Note": "备注",
  "Partenza": "起始",
  "fase {a} → {b}": "第 {a} → {b} 步",
  "fase {n} di {tot}": "第 {n} 步，共 {tot} 步",
  "Attenzione:": "注意：",
  "✔ Fine tratto": "✔ 结束线路",
  "tempo {n}": "第 {n} 步",
  "Esc per Sposta": "Esc 回到移动",
  "<strong>Aggiungi:</strong> clicca sul campo per mettere {cosa}, anche più volte · Esc o Fine per smettere": "<strong>添加：</strong>点击球场放置{cosa}，可以放多个 · 按 Esc 或“完成”停止",
  "<strong>Linea:</strong> clicca le giocatrici da unire, nell'ordine · clic sulla prima per chiudere · Invio per finire": "<strong>连线：</strong>按顺序点击要连接的球员 · 点击第一名球员可闭合 · 按回车键完成",
  "<strong>Evidenzia:</strong> clicca una o più giocatrici (di nuovo per toglierla) · Invio per finire": "<strong>高亮：</strong>点击一名或多名球员（再点一次取消） · 按回车键完成",
  "Ha un cartello prima": "前面有标题卡",
  "Doppio clic per cambiare nome": "双击重命名",
  "Nome della fase": "步骤名称",
  "es. Blocco del 5 per l'1": "如 5 号为 1 号做掩护",
  "elimina la fase": "删除此步骤",
  "Tempo {n}": "第 {n} 步",
  "Primo passaggio": "第一次传球",
  "Cartello prima della fase {n}": "第 {n} 步前的标题卡",
  "Oggetto": "对象",
  "Togli i passaggi intermedi ({n})": "去掉中间的传球（{n}）",
  "Cambiando campo il gioco riparte dalla posizione di partenza: le fasi disegnate finora si perdono.": "更换球场后，战术将从起始位置重新开始：目前画好的步骤会丢失。",
  "Cambia campo": "更换球场",
  "■ Ferma": "■ 停止",
  "Questo browser non riesce a creare il video. Prova con Chrome o con Safari aggiornato.": "这台电脑无法生成视频。请尝试更新应用。",
  "Gioco": "战术",
  "Preparo il video… {p}%": "正在生成视频… {p}%",
  "video pronto: controlla i download": "视频已生成：请查看下载文件夹",
  "Il video non è riuscito: ": "视频生成失败：",
  "Chiudere senza salvare? Le modifiche a questo gioco si perdono.": "不保存就关闭？对这个战术的修改将会丢失。",
  "Chiudi senza salvare": "不保存并关闭",
  "Dai un nome al gioco prima di salvare.": "保存前请先给战术命名。",
  "Salvo…": "正在保存…",
  "Non sono riuscito a salvare: ": "保存失败：",
  "▶ Anima": "▶ 动画",
  "motore VDM": "VDM 引擎",
  "↺ Di nuovo": "↺ 再来一次",
  "Conferma": "确认",
  "Servono almeno due fasi per fare un video.": "至少需要两个步骤才能生成视频。",
  "Questo computer non riesce a creare video H.264.": "这台电脑无法生成 H.264 视频。",
  "Questo computer non riesce a fare il video con il campo inclinato (WebGL non disponibile).": "这台电脑无法生成倾斜球场的视频（WebGL 不可用）。",
  "Fase {n} di {tot}": "第 {n} 步，共 {tot} 步",
  "<strong>Taglio:</strong> clic sulla giocatrice, poi clic sul percorso (i punti in mezzo fanno la curva) · doppio clic per finire": "<strong>空切：</strong>点击球员，再沿路线点击（中间的点形成弧线） · 双击完成",
  "<strong>Palleggio:</strong> clic sul numero cerchiato, poi clic sul percorso · doppio clic per finire": "<strong>运球：</strong>点击画圈的号码，再沿路线点击 · 双击完成",
  "<strong>Blocco:</strong> clic sulla giocatrice, poi dove va a bloccare · doppio clic per finire · doppio clic sul numero = blocco da ferma · dopo il blocco, Taglio sulla stessa giocatrice = si butta dentro o si apre": "<strong>掩护：</strong>点击球员，再点击掩护的位置 · 双击完成 · 双击号码 = 原地掩护 · 掩护之后，对同一球员使用“空切” = 顺下或外弹",
  "<strong>Gomma:</strong> clic su una giocatrice per togliere le sue azioni in questo tempo": "<strong>橡皮擦：</strong>点击一名球员，去掉该球员在本步骤的动作",
  "<strong>Passaggio:</strong> clic sul numero cerchiato, poi clic su chi riceve": "<strong>传球：</strong>点击画圈的号码，再点击接球的球员",
  "<strong>Tiro:</strong> clicca chi tira": "<strong>投篮：</strong>点击投篮的球员",
  "<strong>Palla:</strong> clic su un numero: lo cerchia, all'inizio del tempo la palla ce l'ha lei": "<strong>球：</strong>点击一个号码给它画圈：本步骤开始时由该球员持球",
  "chi ha la palla (numero cerchiato) non blocca: palleggia o passa": "持球球员（画圈的号码）不做掩护：应运球或传球",
  "palleggia solo chi ha la palla (numero cerchiato): questo è diventato un taglio": "只有持球球员（画圈的号码）才能运球：这里已改为空切",
  "passa solo chi ha la palla: parti dal numero cerchiato": "只有持球球员才能传球：从画圈的号码开始",
  "palleggia solo chi ha la palla (numero cerchiato): questo è un taglio": "只有持球球员（画圈的号码）才能运球：这是空切",
  "nessuna ha la palla: clicca una giocatrice e «Dai la palla»": "没有人持球：点击一名球员，再点「给球」",
  "prima disegna almeno un'azione in questo tempo": "请先在本步骤中至少画一个动作",
  "parti da chi ha la palla: il numero cerchiato o la fine del suo palleggio": "从持球球员开始：画圈的号码或其运球的终点",
  "parti da una giocatrice: clic sul suo numero": "从一名球员开始：点击其号码",
  "Attaccante": "进攻球员",
  "Difensore": "防守球员",
  "Cono": "锥筒",
  "Allenatore": "教练",
  "attaccata alla giocatrice": "附在球员身上",
  "ferma sul campo": "固定在球场上",
  "giallo": "黄色",
  "ciano": "青色",
  "rosso": "红色",
  "verde": "绿色",
  "bianco": "白色",
  "{n} fase": "{n} 步",
  "{n} fasi": "{n} 步",
  "video pronto: è anche fra le clip (Video)": "视频已生成：也已加入片段（视频）"
 },
 ru: { // russo
  "<strong>Ricostruito dal disegno originale.</strong> Le posizioni vengono dallo schema disegnato a mano, i movimenti dalle frecce: controlla le fasi e sistema quello che non torna, poi salva. Il disegno originale resta: si puo' sempre tornare indietro dalla card.": "<strong>Восстановлено по схеме из Плейбука.</strong> Позиции взяты со схемы, движения — со стрелок: проверь шаги, исправь то, что не так, и сохрани. Исходная схема не меняется.",
  "Come sul playbook: le giocatrici stanno dove partono e sopra disegni i simboli. Il <b>numero cerchiato</b> ha la palla: può palleggiare o passare. Le altre tagliano o bloccano. Dai simboli il motore ricava dove arrivano e lo anima, col ritmo del gioco: prima il blocco, poi chi lo usa, poi il passaggio. <b>Tempo dopo ▸</b> riparte da dove sono arrivate. <b>Sposta</b> sistema le posizioni di partenza. Spazio riproduce, ← → cambiano tempo, ⌘Z annulla, Esc torna a Sposta.": "Как в плейбуке: игроки стоят на стартовых позициях, а сверху ты рисуешь символы. У <b>обведённого номера</b> мяч: она может вести или передать. Остальные делают рывок или ставят заслон. По символам движок вычисляет, где все окажутся, и анимирует это в ритме розыгрыша: сначала заслон, потом та, кто им пользуется, потом передача. <b>Следующий шаг ▸</b> начинается оттуда, где они оказались. <b>Перемещение</b> поправляет стартовые позиции. Пробел — воспроизведение, ← → — смена шага, ⌘Z — отмена, Esc — возврат к Перемещению.",
  "VDM": "VDM",
  "MOTORE": "ДВИЖОК",
  "Chiudi": "Закрыть",
  "💾 Salva nel playbook": "💾 Сохранить в плейбук",
  "▶ Riproduci": "▶ Воспроизвести",
  "Tempo dopo ▸": "Следующий шаг ▸",
  "🎥 Video": "🎥 Видео",
  "Velocità": "Скорость",
  "Lenta": "Медленно",
  "Normale": "Обычно",
  "Veloce": "Быстро",
  "ciclo": "повтор",
  "Campo": "Площадка",
  "Metà campo": "Половина площадки",
  "Campo intero": "Вся площадка",
  "Vista": "Вид",
  "Dall'alto": "Сверху",
  "3D forte": "Сильный 3D",
  "Ruota": "Повернуть",
  "difesa": "защита",
  "propaga": "переносить",
  "Sposta": "Перемещение",
  "Taglio": "Рывок",
  "Palleggio": "Ведение",
  "Blocco": "Заслон",
  "Passaggio": "Передача",
  "Palla": "Мяч",
  "Tiro": "Бросок",
  "Gomma": "Ластик",
  "▭ Zona": "▭ Зона",
  "╱ Linea": "╱ Линия",
  "◎ Evidenzia": "◎ Выделить",
  "T Scritta": "T Надпись",
  "↔ Misura": "↔ Измерить",
  "+ Aggiungi…": "+ Добавить…",
  "↶ Annulla": "↶ Отменить",
  "Fine": "Готово",
  "Annulla": "Отмена",
  "Passaggio nella partenza?": "Передача на старте?",
  "La fase 1 è la posizione di partenza: se questo è il primo passaggio, va in una fase nuova.": "Шаг 1 — стартовая позиция: если это первая передача, она переходит в новый шаг.",
  "Fallo diventare un passaggio": "Сделать передачей",
  "Va bene così": "Оставить так",
  "Giocatrice": "Игрок",
  "◯ Dai la palla": "◯ Дать ей мяч",
  "Azione in questa fase": "Действие в этом шаге",
  "automatica": "автоматически",
  "taglio": "рывок",
  "palleggio": "ведение",
  "blocco": "заслон",
  "Togli i passaggi intermedi": "Убрать промежуточные передачи",
  "↻ Ruota": "↻ Повернуть",
  "Togli da questa fase in poi": "Убрать с этого шага и дальше",
  "Elimina da tutte le fasi": "Удалить из всех шагов",
  "Zona": "Зона",
  "Piena": "Заливка",
  "Rigata": "Штриховка",
  "Contorno": "Контур",
  "Elimina": "Удалить",
  "Linea": "Линия",
  "Continua": "Сплошная",
  "Tratteggiata": "Пунктир",
  "forma chiusa": "замкнутая фигура",
  "Evidenza": "Выделение",
  "Anello": "Кольцо",
  "Luce": "Свечение",
  "Quadrato": "Квадрат",
  "Ellisse": "Эллипс",
  "Scritta": "Надпись",
  "Fumetto": "Выноска",
  "Grande": "Крупная",
  "Semplice": "Простая",
  "Misura": "Измерение",
  "▣ Aggiungi un cartello prima di questa fase": "▣ Добавить заставку перед этим шагом",
  "Cartello": "Заставка",
  "Anteprima": "Просмотр",
  "Togli": "Убрать",
  "OK": "OK",
  "Gioco animato": "Анимированная комбинация",
  "Sezione del playbook": "Раздел плейбука",
  "Squadra (opzionale)": "Команда (необязательно)",
  "Il tempo dopo parte da dove sono arrivate": "Следующий шаг начинается оттуда, где они оказались",
  "Gira il campo per guardarlo da un altro lato": "Повернуть площадку, чтобы посмотреть с другой стороны",
  "Gira a sinistra": "Повернуть влево",
  "Gira a destra": "Повернуть вправо",
  "Torna di fronte": "Вернуть вид спереди",
  "Spostando una giocatrice, si sposta anche nelle fasi dopo dove non l'hai ancora mossa": "Если сдвинуть игрока, она сдвинется и в следующих шагах, где её ещё не перемещали",
  "Azioni": "Действия",
  "Sposta giocatrici e palla (Esc)": "Переместить игроков и мяч (Esc)",
  "Taglio: trascina la giocatrice dove taglia": "Рывок: перетащи игрока туда, куда она делает рывок",
  "Palleggio: trascina chi ha la palla": "Ведение: перетащи игрока с мячом",
  "Blocco: trascina chi va a bloccare, oppure clicca chi blocca da ferma": "Заслон: перетащи ту, кто ставит заслон, или нажми на игрока, который ставит заслон на месте",
  "Passaggio: clicca chi riceve la palla (più clic = più passaggi)": "Передача: нажми на ту, кто получает мяч (больше нажатий = больше передач)",
  "Palla: clic su un numero per cerchiarlo (ha la palla)": "Мяч: нажми на номер, чтобы обвести его (у неё мяч)",
  "Tiro: clicca chi tira": "Бросок: нажми на ту, кто бросает",
  "Gomma: clic su una giocatrice per togliere le sue azioni in questo tempo": "Ластик: нажми на игрока, чтобы убрать её действия в этом шаге",
  "Trascina sul campo per disegnare una zona": "Проведи по площадке, чтобы нарисовать зону",
  "Unisci giocatrici con una linea": "Соединить игроков линией",
  "Evidenzia una o più giocatrici": "Выделить одного или нескольких игроков",
  "Scritta sul campo o sopra una giocatrice": "Надпись на площадке или над игроком",
  "Distanza in metri": "Расстояние в метрах",
  "Aggiungi sul campo": "Добавить на площадку",
  "Annulla (⌘Z)": "Отменить (⌘Z)",
  "n.": "№",
  "Numero o sigla (es. 4, X2)": "Номер или обозначение (напр. 4, X2)",
  "All'inizio di questo tempo la palla ce l'ha lei": "В начале этого шага мяч у неё",
  "Etichetta (es. Lato debole)": "Подпись (напр. Слабая сторона)",
  "Testo": "Текст",
  "Nota (es. distanza fra le linee)": "Заметка (напр. расстояние между линиями)",
  "Titolo (es. Pick and roll centrale)": "Заголовок (напр. Заслон и выход в центре)",
  "Cosa guardare in questa fase": "На что смотреть в этом шаге",
  "Descrizione": "Описание",
  "Note": "Заметки",
  "Partenza": "Старт",
  "fase {a} → {b}": "шаг {a} → {b}",
  "fase {n} di {tot}": "шаг {n} из {tot}",
  "Attenzione:": "Внимание:",
  "✔ Fine tratto": "✔ Закончить линию",
  "tempo {n}": "шаг {n}",
  "Esc per Sposta": "Esc — Перемещение",
  "<strong>Aggiungi:</strong> clicca sul campo per mettere {cosa}, anche più volte · Esc o Fine per smettere": "<strong>Добавить:</strong> нажимай на площадку, чтобы поставить {cosa}, сколько угодно раз · Esc или Готово — закончить",
  "<strong>Linea:</strong> clicca le giocatrici da unire, nell'ordine · clic sulla prima per chiudere · Invio per finire": "<strong>Линия:</strong> нажимай на игроков по порядку · нажми на первого, чтобы замкнуть · Enter — закончить",
  "<strong>Evidenzia:</strong> clicca una o più giocatrici (di nuovo per toglierla) · Invio per finire": "<strong>Выделить:</strong> нажми на одного или нескольких игроков (повторно — снять) · Enter — закончить",
  "Ha un cartello prima": "Перед ним есть заставка",
  "Doppio clic per cambiare nome": "Двойной щелчок — переименовать",
  "Nome della fase": "Название шага",
  "es. Blocco del 5 per l'1": "напр. 5 ставит заслон для 1",
  "elimina la fase": "удалить шаг",
  "Tempo {n}": "Шаг {n}",
  "Primo passaggio": "Первая передача",
  "Cartello prima della fase {n}": "Заставка перед шагом {n}",
  "Oggetto": "Объект",
  "Togli i passaggi intermedi ({n})": "Убрать промежуточные передачи ({n})",
  "Cambiando campo il gioco riparte dalla posizione di partenza: le fasi disegnate finora si perdono.": "При смене площадки розыгрыш начнётся заново со стартовой позиции: нарисованные шаги будут потеряны.",
  "Cambia campo": "Сменить площадку",
  "■ Ferma": "■ Стоп",
  "Questo browser non riesce a creare il video. Prova con Chrome o con Safari aggiornato.": "Этот компьютер не может создать видео. Попробуй обновить приложение.",
  "Gioco": "Комбинация",
  "Preparo il video… {p}%": "Готовлю видео… {p}%",
  "video pronto: controlla i download": "видео готово: проверь папку «Загрузки»",
  "Il video non è riuscito: ": "Не удалось создать видео: ",
  "Chiudere senza salvare? Le modifiche a questo gioco si perdono.": "Закрыть без сохранения? Изменения в этой комбинации будут потеряны.",
  "Chiudi senza salvare": "Закрыть без сохранения",
  "Dai un nome al gioco prima di salvare.": "Дай название комбинации перед сохранением.",
  "Salvo…": "Сохраняю…",
  "Non sono riuscito a salvare: ": "Не удалось сохранить: ",
  "▶ Anima": "▶ Анимировать",
  "motore VDM": "движок VDM",
  "↺ Di nuovo": "↺ Ещё раз",
  "Conferma": "Подтвердить",
  "Servono almeno due fasi per fare un video.": "Для видео нужно хотя бы два шага.",
  "Questo computer non riesce a creare video H.264.": "Этот компьютер не может создавать видео H.264.",
  "Questo computer non riesce a fare il video con il campo inclinato (WebGL non disponibile).": "Этот компьютер не может сделать видео с наклонной площадкой (WebGL недоступен).",
  "Fase {n} di {tot}": "Шаг {n} из {tot}",
  "<strong>Taglio:</strong> clic sulla giocatrice, poi clic sul percorso (i punti in mezzo fanno la curva) · doppio clic per finire": "<strong>Рывок:</strong> нажми на игрока, затем нажимай вдоль пути (промежуточные точки задают изгиб) · двойной щелчок — закончить",
  "<strong>Palleggio:</strong> clic sul numero cerchiato, poi clic sul percorso · doppio clic per finire": "<strong>Ведение:</strong> нажми на обведённый номер, затем нажимай вдоль пути · двойной щелчок — закончить",
  "<strong>Blocco:</strong> clic sulla giocatrice, poi dove va a bloccare · doppio clic per finire · doppio clic sul numero = blocco da ferma · dopo il blocco, Taglio sulla stessa giocatrice = si butta dentro o si apre": "<strong>Заслон:</strong> нажми на игрока, затем туда, где она ставит заслон · двойной щелчок — закончить · двойной щелчок по номеру = заслон на месте · после заслона Рывок того же игрока = выход к кольцу (roll) или наружу (pop)",
  "<strong>Gomma:</strong> clic su una giocatrice per togliere le sue azioni in questo tempo": "<strong>Ластик:</strong> нажми на игрока, чтобы убрать её действия в этом шаге",
  "<strong>Passaggio:</strong> clic sul numero cerchiato, poi clic su chi riceve": "<strong>Передача:</strong> нажми на обведённый номер, затем на ту, кто получает",
  "<strong>Tiro:</strong> clicca chi tira": "<strong>Бросок:</strong> нажми на ту, кто бросает",
  "<strong>Palla:</strong> clic su un numero: lo cerchia, all'inizio del tempo la palla ce l'ha lei": "<strong>Мяч:</strong> нажми на номер, чтобы обвести его: в начале шага мяч у неё",
  "chi ha la palla (numero cerchiato) non blocca: palleggia o passa": "игрок с мячом (обведённый номер) не ставит заслон: она ведёт или передаёт",
  "palleggia solo chi ha la palla (numero cerchiato): questo è diventato un taglio": "вести мяч может только игрок с мячом (обведённый номер): это стало рывком",
  "passa solo chi ha la palla: parti dal numero cerchiato": "передавать может только игрок с мячом: начни с обведённого номера",
  "palleggia solo chi ha la palla (numero cerchiato): questo è un taglio": "вести мяч может только игрок с мячом (обведённый номер): это рывок",
  "nessuna ha la palla: clicca una giocatrice e «Dai la palla»": "мяча нет ни у кого: нажми на игрока и «Дать ей мяч»",
  "prima disegna almeno un'azione in questo tempo": "сначала нарисуй хотя бы одно действие в этом шаге",
  "parti da chi ha la palla: il numero cerchiato o la fine del suo palleggio": "начни с игрока с мячом: с обведённого номера или с конца её ведения",
  "parti da una giocatrice: clic sul suo numero": "начни с игрока: нажми на её номер",
  "Attaccante": "Игрок атаки",
  "Difensore": "Игрок защиты",
  "Cono": "Конус",
  "Allenatore": "Тренер",
  "attaccata alla giocatrice": "привязана к игроку",
  "ferma sul campo": "закреплена на площадке",
  "giallo": "жёлтый",
  "ciano": "голубой",
  "rosso": "красный",
  "verde": "зелёный",
  "bianco": "белый",
  "{n} fase": "Шагов: {n}",
  "{n} fasi": "Шагов: {n}",
  "video pronto: è anche fra le clip (Video)": "видео готово: оно также есть среди фрагментов (Видео)"
 },
 de: { // tedesco
  "<strong>Ricostruito dal disegno originale.</strong> Le posizioni vengono dallo schema disegnato a mano, i movimenti dalle frecce: controlla le fasi e sistema quello che non torna, poi salva. Il disegno originale resta: si puo' sempre tornare indietro dalla card.": "<strong>Aus deinem Playbook-Diagramm nachgebaut.</strong> Die Positionen kommen aus dem Diagramm, die Bewegungen aus den Pfeilen: prüf die Phasen, korrigier, was nicht stimmt, und speichere dann. Dein Originaldiagramm bleibt unverändert.",
  "Come sul playbook: le giocatrici stanno dove partono e sopra disegni i simboli. Il <b>numero cerchiato</b> ha la palla: può palleggiare o passare. Le altre tagliano o bloccano. Dai simboli il motore ricava dove arrivano e lo anima, col ritmo del gioco: prima il blocco, poi chi lo usa, poi il passaggio. <b>Tempo dopo ▸</b> riparte da dove sono arrivate. <b>Sposta</b> sistema le posizioni di partenza. Spazio riproduce, ← → cambiano tempo, ⌘Z annulla, Esc torna a Sposta.": "Wie im Playbook: Die Spielerinnen stehen auf ihren Startpositionen und du zeichnest die Symbole darauf. Die <b>eingekreiste Nummer</b> hat den Ball: sie kann dribbeln oder passen. Die anderen schneiden oder stellen Blocks. Aus den Symbolen berechnet der Motor, wo alle ankommen, und animiert es im Rhythmus des Spielzugs: erst der Block, dann die Spielerin, die ihn nutzt, dann der Pass. <b>Nächste Phase ▸</b> startet dort, wo sie angekommen sind. <b>Verschieben</b> passt die Startpositionen an. Leertaste spielt ab, ← → wechseln die Phase, ⌘Z macht rückgängig, Esc geht zurück zu Verschieben.",
  "VDM": "VDM",
  "MOTORE": "MOTOR",
  "Chiudi": "Schließen",
  "💾 Salva nel playbook": "💾 Im Playbook speichern",
  "▶ Riproduci": "▶ Abspielen",
  "Tempo dopo ▸": "Nächste Phase ▸",
  "🎥 Video": "🎥 Video",
  "Velocità": "Tempo",
  "Lenta": "Langsam",
  "Normale": "Normal",
  "Veloce": "Schnell",
  "ciclo": "Schleife",
  "Campo": "Feld",
  "Metà campo": "Halbfeld",
  "Campo intero": "Ganzes Feld",
  "Vista": "Ansicht",
  "Dall'alto": "Von oben",
  "3D forte": "3D steil",
  "Ruota": "Drehen",
  "difesa": "Verteidigung",
  "propaga": "übernehmen",
  "Sposta": "Verschieben",
  "Taglio": "Schnitt",
  "Palleggio": "Dribbling",
  "Blocco": "Block",
  "Passaggio": "Pass",
  "Palla": "Ball",
  "Tiro": "Wurf",
  "Gomma": "Radierer",
  "▭ Zona": "▭ Zone",
  "╱ Linea": "╱ Linie",
  "◎ Evidenzia": "◎ Hervorheben",
  "T Scritta": "T Text",
  "↔ Misura": "↔ Messen",
  "+ Aggiungi…": "+ Hinzufügen…",
  "↶ Annulla": "↶ Rückgängig",
  "Fine": "Fertig",
  "Annulla": "Abbrechen",
  "Passaggio nella partenza?": "Pass in der Startposition?",
  "La fase 1 è la posizione di partenza: se questo è il primo passaggio, va in una fase nuova.": "Phase 1 ist die Startposition: Wenn das der erste Pass ist, kommt er in eine neue Phase.",
  "Fallo diventare un passaggio": "Zum Pass machen",
  "Va bene così": "So lassen",
  "Giocatrice": "Spielerin",
  "◯ Dai la palla": "◯ Ball geben",
  "Azione in questa fase": "Aktion in dieser Phase",
  "automatica": "automatisch",
  "taglio": "Schnitt",
  "palleggio": "Dribbling",
  "blocco": "Block",
  "Togli i passaggi intermedi": "Zwischenpässe entfernen",
  "↻ Ruota": "↻ Drehen",
  "Togli da questa fase in poi": "Ab dieser Phase entfernen",
  "Elimina da tutte le fasi": "Aus allen Phasen löschen",
  "Zona": "Zone",
  "Piena": "Gefüllt",
  "Rigata": "Gestreift",
  "Contorno": "Umriss",
  "Elimina": "Löschen",
  "Linea": "Linie",
  "Continua": "Durchgezogen",
  "Tratteggiata": "Gestrichelt",
  "forma chiusa": "geschlossene Form",
  "Evidenza": "Hervorhebung",
  "Anello": "Ring",
  "Luce": "Leuchten",
  "Quadrato": "Quadrat",
  "Ellisse": "Ellipse",
  "Scritta": "Text",
  "Fumetto": "Sprechblase",
  "Grande": "Groß",
  "Semplice": "Einfach",
  "Misura": "Messen",
  "▣ Aggiungi un cartello prima di questa fase": "▣ Titeltafel vor dieser Phase einfügen",
  "Cartello": "Titeltafel",
  "Anteprima": "Vorschau",
  "Togli": "Entfernen",
  "OK": "OK",
  "Gioco animato": "Animierter Spielzug",
  "Sezione del playbook": "Playbook-Bereich",
  "Squadra (opzionale)": "Team (optional)",
  "Il tempo dopo parte da dove sono arrivate": "Die nächste Phase startet dort, wo sie angekommen sind",
  "Gira il campo per guardarlo da un altro lato": "Dreh das Feld, um es von einer anderen Seite zu sehen",
  "Gira a sinistra": "Nach links drehen",
  "Gira a destra": "Nach rechts drehen",
  "Torna di fronte": "Zurück zur Frontansicht",
  "Spostando una giocatrice, si sposta anche nelle fasi dopo dove non l'hai ancora mossa": "Verschiebst du eine Spielerin, wird sie auch in den späteren Phasen verschoben, in denen du sie noch nicht bewegt hast",
  "Azioni": "Aktionen",
  "Sposta giocatrici e palla (Esc)": "Spielerinnen und Ball verschieben (Esc)",
  "Taglio: trascina la giocatrice dove taglia": "Schnitt: zieh die Spielerin dorthin, wo sie schneidet",
  "Palleggio: trascina chi ha la palla": "Dribbling: zieh die Ballführende",
  "Blocco: trascina chi va a bloccare, oppure clicca chi blocca da ferma": "Block: zieh die Blockstellerin, oder klick eine Spielerin an, die im Stand blockt",
  "Passaggio: clicca chi riceve la palla (più clic = più passaggi)": "Pass: klick an, wer den Ball bekommt (mehr Klicks = mehr Pässe)",
  "Palla: clic su un numero per cerchiarlo (ha la palla)": "Ball: klick auf eine Nummer, um sie einzukreisen (sie hat den Ball)",
  "Tiro: clicca chi tira": "Wurf: klick die Werferin an",
  "Gomma: clic su una giocatrice per togliere le sue azioni in questo tempo": "Radierer: klick auf eine Spielerin, um ihre Aktionen in dieser Phase zu entfernen",
  "Trascina sul campo per disegnare una zona": "Zieh auf dem Feld, um eine Zone zu zeichnen",
  "Unisci giocatrici con una linea": "Spielerinnen mit einer Linie verbinden",
  "Evidenzia una o più giocatrici": "Eine oder mehrere Spielerinnen hervorheben",
  "Scritta sul campo o sopra una giocatrice": "Text auf dem Feld oder über einer Spielerin",
  "Distanza in metri": "Abstand in Metern",
  "Aggiungi sul campo": "Aufs Feld setzen",
  "Annulla (⌘Z)": "Rückgängig (⌘Z)",
  "n.": "Nr.",
  "Numero o sigla (es. 4, X2)": "Nummer oder Kürzel (z. B. 4, X2)",
  "All'inizio di questo tempo la palla ce l'ha lei": "Sie hat den Ball zu Beginn dieser Phase",
  "Etichetta (es. Lato debole)": "Beschriftung (z. B. Schwache Seite)",
  "Testo": "Text",
  "Nota (es. distanza fra le linee)": "Notiz (z. B. Abstand zwischen den Linien)",
  "Titolo (es. Pick and roll centrale)": "Titel (z. B. Pick and Roll Mitte)",
  "Cosa guardare in questa fase": "Worauf in dieser Phase zu achten ist",
  "Descrizione": "Beschreibung",
  "Note": "Notizen",
  "Partenza": "Start",
  "fase {a} → {b}": "Phase {a} → {b}",
  "fase {n} di {tot}": "Phase {n} von {tot}",
  "Attenzione:": "Achtung:",
  "✔ Fine tratto": "✔ Linie beenden",
  "tempo {n}": "Phase {n}",
  "Esc per Sposta": "Esc für Verschieben",
  "<strong>Aggiungi:</strong> clicca sul campo per mettere {cosa}, anche più volte · Esc o Fine per smettere": "<strong>Hinzufügen:</strong> klick aufs Feld, um {cosa} zu platzieren, so oft du willst · Esc oder Fertig zum Beenden",
  "<strong>Linea:</strong> clicca le giocatrici da unire, nell'ordine · clic sulla prima per chiudere · Invio per finire": "<strong>Linie:</strong> klick die zu verbindenden Spielerinnen der Reihe nach an · klick auf die erste zum Schließen · Enter zum Beenden",
  "<strong>Evidenzia:</strong> clicca una o più giocatrici (di nuovo per toglierla) · Invio per finire": "<strong>Hervorheben:</strong> klick eine oder mehrere Spielerinnen an (nochmal zum Entfernen) · Enter zum Beenden",
  "Ha un cartello prima": "Hat davor eine Titeltafel",
  "Doppio clic per cambiare nome": "Doppelklick zum Umbenennen",
  "Nome della fase": "Name der Phase",
  "es. Blocco del 5 per l'1": "z. B. Block der 5 für die 1",
  "elimina la fase": "Phase löschen",
  "Tempo {n}": "Phase {n}",
  "Primo passaggio": "Erster Pass",
  "Cartello prima della fase {n}": "Titeltafel vor Phase {n}",
  "Oggetto": "Objekt",
  "Togli i passaggi intermedi ({n})": "Zwischenpässe entfernen ({n})",
  "Cambiando campo il gioco riparte dalla posizione di partenza: le fasi disegnate finora si perdono.": "Beim Feldwechsel startet der Spielzug wieder bei der Startposition: die bisher gezeichneten Phasen gehen verloren.",
  "Cambia campo": "Feld wechseln",
  "■ Ferma": "■ Stopp",
  "Questo browser non riesce a creare il video. Prova con Chrome o con Safari aggiornato.": "Dieser Computer kann das Video nicht erstellen. Versuch, die App zu aktualisieren.",
  "Gioco": "Spielzug",
  "Preparo il video… {p}%": "Video wird erstellt… {p}%",
  "video pronto: controlla i download": "Video fertig: schau in deine Downloads",
  "Il video non è riuscito: ": "Das Video ist fehlgeschlagen: ",
  "Chiudere senza salvare? Le modifiche a questo gioco si perdono.": "Ohne Speichern schließen? Die Änderungen an diesem Spielzug gehen verloren.",
  "Chiudi senza salvare": "Ohne Speichern schließen",
  "Dai un nome al gioco prima di salvare.": "Gib dem Spielzug vor dem Speichern einen Namen.",
  "Salvo…": "Speichern…",
  "Non sono riuscito a salvare: ": "Speichern fehlgeschlagen: ",
  "▶ Anima": "▶ Animieren",
  "motore VDM": "VDM-Motor",
  "↺ Di nuovo": "↺ Nochmal",
  "Conferma": "Bestätigen",
  "Servono almeno due fasi per fare un video.": "Für ein Video brauchst du mindestens zwei Phasen.",
  "Questo computer non riesce a creare video H.264.": "Dieser Computer kann kein H.264-Video erstellen.",
  "Questo computer non riesce a fare il video con il campo inclinato (WebGL non disponibile).": "Dieser Computer kann das Video mit geneigtem Feld nicht erstellen (WebGL nicht verfügbar).",
  "Fase {n} di {tot}": "Phase {n} von {tot}",
  "<strong>Taglio:</strong> clic sulla giocatrice, poi clic sul percorso (i punti in mezzo fanno la curva) · doppio clic per finire": "<strong>Schnitt:</strong> klick die Spielerin an, dann entlang des Wegs (Punkte dazwischen ergeben die Kurve) · Doppelklick zum Beenden",
  "<strong>Palleggio:</strong> clic sul numero cerchiato, poi clic sul percorso · doppio clic per finire": "<strong>Dribbling:</strong> klick die eingekreiste Nummer an, dann entlang des Wegs · Doppelklick zum Beenden",
  "<strong>Blocco:</strong> clic sulla giocatrice, poi dove va a bloccare · doppio clic per finire · doppio clic sul numero = blocco da ferma · dopo il blocco, Taglio sulla stessa giocatrice = si butta dentro o si apre": "<strong>Block:</strong> klick die Spielerin an, dann dorthin, wo sie den Block stellt · Doppelklick zum Beenden · Doppelklick auf die Nummer = Block im Stand · nach dem Block, Schnitt mit derselben Spielerin = Roll oder Pop",
  "<strong>Gomma:</strong> clic su una giocatrice per togliere le sue azioni in questo tempo": "<strong>Radierer:</strong> klick auf eine Spielerin, um ihre Aktionen in dieser Phase zu entfernen",
  "<strong>Passaggio:</strong> clic sul numero cerchiato, poi clic su chi riceve": "<strong>Pass:</strong> klick die eingekreiste Nummer an, dann die Empfängerin",
  "<strong>Tiro:</strong> clicca chi tira": "<strong>Wurf:</strong> klick die Werferin an",
  "<strong>Palla:</strong> clic su un numero: lo cerchia, all'inizio del tempo la palla ce l'ha lei": "<strong>Ball:</strong> klick auf eine Nummer, um sie einzukreisen: sie hat den Ball zu Beginn der Phase",
  "chi ha la palla (numero cerchiato) non blocca: palleggia o passa": "die Ballführende (eingekreiste Nummer) stellt keinen Block: sie dribbelt oder passt",
  "palleggia solo chi ha la palla (numero cerchiato): questo è diventato un taglio": "nur die Ballführende (eingekreiste Nummer) dribbelt: das ist jetzt ein Schnitt",
  "passa solo chi ha la palla: parti dal numero cerchiato": "nur die Ballführende passt: starte bei der eingekreisten Nummer",
  "palleggia solo chi ha la palla (numero cerchiato): questo è un taglio": "nur die Ballführende (eingekreiste Nummer) dribbelt: das ist ein Schnitt",
  "nessuna ha la palla: clicca una giocatrice e «Dai la palla»": "niemand hat den Ball: klick eine Spielerin an und dann «Ball geben»",
  "prima disegna almeno un'azione in questo tempo": "zeichne zuerst mindestens eine Aktion in dieser Phase",
  "parti da chi ha la palla: il numero cerchiato o la fine del suo palleggio": "starte bei der Ballführenden: der eingekreisten Nummer oder dem Ende ihres Dribblings",
  "parti da una giocatrice: clic sul suo numero": "starte bei einer Spielerin: klick auf ihre Nummer",
  "Attaccante": "Angreiferin",
  "Difensore": "Verteidigerin",
  "Cono": "Hütchen",
  "Allenatore": "Trainer",
  "attaccata alla giocatrice": "an der Spielerin befestigt",
  "ferma sul campo": "fest auf dem Feld",
  "giallo": "gelb",
  "ciano": "cyan",
  "rosso": "rot",
  "verde": "grün",
  "bianco": "weiß",
  "{n} fase": "{n} Phase",
  "{n} fasi": "{n} Phasen",
  "video pronto: è anche fra le clip (Video)": "Video fertig: es ist auch bei deinen Clips (Video)"
 },
 lt: { // lituano
  "<strong>Ricostruito dal disegno originale.</strong> Le posizioni vengono dallo schema disegnato a mano, i movimenti dalle frecce: controlla le fasi e sistema quello che non torna, poi salva. Il disegno originale resta: si puo' sempre tornare indietro dalla card.": "<strong>Atkurta iš jūsų žaidimų knygos schemos.</strong> Pozicijos paimtos iš schemos, judėjimai – iš rodyklių: patikrinkite žingsnius, pataisykite, kas atrodo netaip, ir išsaugokite. Jūsų originali schema nepakeičiama.",
  "Come sul playbook: le giocatrici stanno dove partono e sopra disegni i simboli. Il <b>numero cerchiato</b> ha la palla: può palleggiare o passare. Le altre tagliano o bloccano. Dai simboli il motore ricava dove arrivano e lo anima, col ritmo del gioco: prima il blocco, poi chi lo usa, poi il passaggio. <b>Tempo dopo ▸</b> riparte da dove sono arrivate. <b>Sposta</b> sistema le posizioni di partenza. Spazio riproduce, ← → cambiano tempo, ⌘Z annulla, Esc torna a Sposta.": "Kaip žaidimų knygoje: žaidėjos stovi ten, kur pradeda, o ant viršaus piešiate simbolius. <b>Apibrauktas numeris</b> turi kamuolį: ji gali vesti arba perduoti. Kitos kerta arba užstoja. Pagal simbolius variklis apskaičiuoja, kur visos atsiduria, ir tai animuoja derinio ritmu: pirma užstojimas, tada juo besinaudojanti žaidėja, tada perdavimas. <b>Kitas žingsnis ▸</b> prasideda ten, kur jos atsidūrė. <b>Perkelti</b> koreguoja pradines pozicijas. Tarpas – paleisti, ← → – keisti žingsnį, ⌘Z – anuliuoti, Esc – grįžti į Perkelti.",
  "VDM": "VDM",
  "MOTORE": "VARIKLIS",
  "Chiudi": "Uždaryti",
  "💾 Salva nel playbook": "💾 Išsaugoti žaidimų knygoje",
  "▶ Riproduci": "▶ Paleisti",
  "Tempo dopo ▸": "Kitas žingsnis ▸",
  "🎥 Video": "🎥 Vaizdo įrašas",
  "Velocità": "Greitis",
  "Lenta": "Lėtai",
  "Normale": "Įprastai",
  "Veloce": "Greitai",
  "ciclo": "kartoti",
  "Campo": "Aikštė",
  "Metà campo": "Pusė aikštės",
  "Campo intero": "Visa aikštė",
  "Vista": "Vaizdas",
  "Dall'alto": "Iš viršaus",
  "3D forte": "3D status",
  "Ruota": "Pasukti",
  "difesa": "gynyba",
  "propaga": "perkelti toliau",
  "Sposta": "Perkelti",
  "Taglio": "Kirtimas",
  "Palleggio": "Vedimas",
  "Blocco": "Užstojimas",
  "Passaggio": "Perdavimas",
  "Palla": "Kamuolys",
  "Tiro": "Metimas",
  "Gomma": "Trintukas",
  "▭ Zona": "▭ Zona",
  "╱ Linea": "╱ Linija",
  "◎ Evidenzia": "◎ Paryškinti",
  "T Scritta": "T Tekstas",
  "↔ Misura": "↔ Matuoti",
  "+ Aggiungi…": "+ Pridėti…",
  "↶ Annulla": "↶ Anuliuoti",
  "Fine": "Baigti",
  "Annulla": "Atšaukti",
  "Passaggio nella partenza?": "Perdavimas pradinėje pozicijoje?",
  "La fase 1 è la posizione di partenza: se questo è il primo passaggio, va in una fase nuova.": "1 žingsnis yra pradinė pozicija: jei tai pirmas perdavimas, jis perkeliamas į naują žingsnį.",
  "Fallo diventare un passaggio": "Paversti perdavimu",
  "Va bene così": "Palikti kaip yra",
  "Giocatrice": "Žaidėja",
  "◯ Dai la palla": "◯ Duoti jai kamuolį",
  "Azione in questa fase": "Veiksmas šiame žingsnyje",
  "automatica": "automatinis",
  "taglio": "kirtimas",
  "palleggio": "vedimas",
  "blocco": "užstojimas",
  "Togli i passaggi intermedi": "Pašalinti tarpinius perdavimus",
  "↻ Ruota": "↻ Pasukti",
  "Togli da questa fase in poi": "Pašalinti nuo šio žingsnio",
  "Elimina da tutte le fasi": "Ištrinti iš visų žingsnių",
  "Zona": "Zona",
  "Piena": "Užpildyta",
  "Rigata": "Brūkšniuota",
  "Contorno": "Kontūras",
  "Elimina": "Ištrinti",
  "Linea": "Linija",
  "Continua": "Ištisinė",
  "Tratteggiata": "Punktyrinė",
  "forma chiusa": "uždara figūra",
  "Evidenza": "Paryškinimas",
  "Anello": "Žiedas",
  "Luce": "Švytėjimas",
  "Quadrato": "Kvadratas",
  "Ellisse": "Elipsė",
  "Scritta": "Tekstas",
  "Fumetto": "Debesėlis",
  "Grande": "Didelis",
  "Semplice": "Paprastas",
  "Misura": "Matas",
  "▣ Aggiungi un cartello prima di questa fase": "▣ Pridėti titulinę kortelę prieš šį žingsnį",
  "Cartello": "Titulinė kortelė",
  "Anteprima": "Peržiūra",
  "Togli": "Pašalinti",
  "OK": "Gerai",
  "Gioco animato": "Animuotas derinys",
  "Sezione del playbook": "Žaidimų knygos skyrius",
  "Squadra (opzionale)": "Komanda (neprivaloma)",
  "Il tempo dopo parte da dove sono arrivate": "Kitas žingsnis prasideda ten, kur jos atsidūrė",
  "Gira il campo per guardarlo da un altro lato": "Pasukite aikštę, kad pažiūrėtumėte iš kitos pusės",
  "Gira a sinistra": "Pasukti į kairę",
  "Gira a destra": "Pasukti į dešinę",
  "Torna di fronte": "Grįžti į priekinį vaizdą",
  "Spostando una giocatrice, si sposta anche nelle fasi dopo dove non l'hai ancora mossa": "Perkėlus žaidėją, ji perkeliama ir vėlesniuose žingsniuose, kuriuose jos dar nejudinote",
  "Azioni": "Veiksmai",
  "Sposta giocatrici e palla (Esc)": "Perkelti žaidėjas ir kamuolį (Esc)",
  "Taglio: trascina la giocatrice dove taglia": "Kirtimas: vilkite žaidėją ten, kur ji kerta",
  "Palleggio: trascina chi ha la palla": "Vedimas: vilkite kamuolį turinčią žaidėją",
  "Blocco: trascina chi va a bloccare, oppure clicca chi blocca da ferma": "Užstojimas: vilkite užstojančią žaidėją arba spustelėkite žaidėją, kuri užstoja stovėdama vietoje",
  "Passaggio: clicca chi riceve la palla (più clic = più passaggi)": "Perdavimas: spustelėkite, kas gauna kamuolį (daugiau spustelėjimų = daugiau perdavimų)",
  "Palla: clic su un numero per cerchiarlo (ha la palla)": "Kamuolys: spustelėkite numerį, kad jį apibrauktumėte (ji turi kamuolį)",
  "Tiro: clicca chi tira": "Metimas: spustelėkite metančią žaidėją",
  "Gomma: clic su una giocatrice per togliere le sue azioni in questo tempo": "Trintukas: spustelėkite žaidėją, kad pašalintumėte jos veiksmus šiame žingsnyje",
  "Trascina sul campo per disegnare una zona": "Vilkite aikštėje, kad nupieštumėte zoną",
  "Unisci giocatrici con una linea": "Sujungti žaidėjas linija",
  "Evidenzia una o più giocatrici": "Paryškinti vieną ar kelias žaidėjas",
  "Scritta sul campo o sopra una giocatrice": "Tekstas aikštėje arba virš žaidėjos",
  "Distanza in metri": "Atstumas metrais",
  "Aggiungi sul campo": "Pridėti į aikštę",
  "Annulla (⌘Z)": "Anuliuoti (⌘Z)",
  "n.": "nr.",
  "Numero o sigla (es. 4, X2)": "Numeris arba žymė (pvz. 4, X2)",
  "All'inizio di questo tempo la palla ce l'ha lei": "Šio žingsnio pradžioje kamuolį turi ji",
  "Etichetta (es. Lato debole)": "Žymė (pvz. Silpnoji pusė)",
  "Testo": "Tekstas",
  "Nota (es. distanza fra le linee)": "Pastaba (pvz. atstumas tarp linijų)",
  "Titolo (es. Pick and roll centrale)": "Pavadinimas (pvz. Centrinis pick and roll)",
  "Cosa guardare in questa fase": "Į ką žiūrėti šiame žingsnyje",
  "Descrizione": "Aprašymas",
  "Note": "Pastabos",
  "Partenza": "Pradžia",
  "fase {a} → {b}": "žingsnis {a} → {b}",
  "fase {n} di {tot}": "žingsnis {n} iš {tot}",
  "Attenzione:": "Dėmesio:",
  "✔ Fine tratto": "✔ Baigti liniją",
  "tempo {n}": "žingsnis {n}",
  "Esc per Sposta": "Esc – Perkelti",
  "<strong>Aggiungi:</strong> clicca sul campo per mettere {cosa}, anche più volte · Esc o Fine per smettere": "<strong>Pridėti:</strong> spustelėkite aikštėje, kad padėtumėte {cosa}, kiek norite kartų · Esc arba Baigti, kad sustotumėte",
  "<strong>Linea:</strong> clicca le giocatrici da unire, nell'ordine · clic sulla prima per chiudere · Invio per finire": "<strong>Linija:</strong> spustelėkite jungiamas žaidėjas eilės tvarka · spustelėkite pirmąją, kad uždarytumėte · Enter, kad baigtumėte",
  "<strong>Evidenzia:</strong> clicca una o più giocatrici (di nuovo per toglierla) · Invio per finire": "<strong>Paryškinti:</strong> spustelėkite vieną ar kelias žaidėjas (dar kartą – pašalinti) · Enter, kad baigtumėte",
  "Ha un cartello prima": "Prieš jį yra titulinė kortelė",
  "Doppio clic per cambiare nome": "Dukart spustelėkite, kad pervadintumėte",
  "Nome della fase": "Žingsnio pavadinimas",
  "es. Blocco del 5 per l'1": "pvz. 5 užstoja 1",
  "elimina la fase": "ištrinti žingsnį",
  "Tempo {n}": "Žingsnis {n}",
  "Primo passaggio": "Pirmas perdavimas",
  "Cartello prima della fase {n}": "Titulinė kortelė prieš {n} žingsnį",
  "Oggetto": "Objektas",
  "Togli i passaggi intermedi ({n})": "Pašalinti tarpinius perdavimus ({n})",
  "Cambiando campo il gioco riparte dalla posizione di partenza: le fasi disegnate finora si perdono.": "Pakeitus aikštę, derinys pradedamas iš pradinės pozicijos: iki šiol nupiešti žingsniai bus prarasti.",
  "Cambia campo": "Keisti aikštę",
  "■ Ferma": "■ Sustabdyti",
  "Questo browser non riesce a creare il video. Prova con Chrome o con Safari aggiornato.": "Šis kompiuteris negali sukurti vaizdo įrašo. Pabandykite atnaujinti programą.",
  "Gioco": "Derinys",
  "Preparo il video… {p}%": "Kuriamas vaizdo įrašas… {p}%",
  "video pronto: controlla i download": "vaizdo įrašas paruoštas: patikrinkite atsisiuntimus",
  "Il video non è riuscito: ": "Vaizdo įrašo sukurti nepavyko: ",
  "Chiudere senza salvare? Le modifiche a questo gioco si perdono.": "Uždaryti neišsaugojus? Šio derinio pakeitimai bus prarasti.",
  "Chiudi senza salvare": "Uždaryti neišsaugojus",
  "Dai un nome al gioco prima di salvare.": "Prieš išsaugodami suteikite deriniui pavadinimą.",
  "Salvo…": "Išsaugoma…",
  "Non sono riuscito a salvare: ": "Nepavyko išsaugoti: ",
  "▶ Anima": "▶ Animuoti",
  "motore VDM": "VDM variklis",
  "↺ Di nuovo": "↺ Dar kartą",
  "Conferma": "Patvirtinti",
  "Servono almeno due fasi per fare un video.": "Vaizdo įrašui reikia bent dviejų žingsnių.",
  "Questo computer non riesce a creare video H.264.": "Šis kompiuteris negali sukurti H.264 vaizdo įrašo.",
  "Questo computer non riesce a fare il video con il campo inclinato (WebGL non disponibile).": "Šis kompiuteris negali sukurti vaizdo įrašo su pasvirusia aikšte (WebGL nepasiekiamas).",
  "Fase {n} di {tot}": "Žingsnis {n} iš {tot}",
  "<strong>Taglio:</strong> clic sulla giocatrice, poi clic sul percorso (i punti in mezzo fanno la curva) · doppio clic per finire": "<strong>Kirtimas:</strong> spustelėkite žaidėją, tada spustelėkite kelyje (tarpiniai taškai sudaro kreivę) · dukart spustelėkite, kad baigtumėte",
  "<strong>Palleggio:</strong> clic sul numero cerchiato, poi clic sul percorso · doppio clic per finire": "<strong>Vedimas:</strong> spustelėkite apibrauktą numerį, tada spustelėkite kelyje · dukart spustelėkite, kad baigtumėte",
  "<strong>Blocco:</strong> clic sulla giocatrice, poi dove va a bloccare · doppio clic per finire · doppio clic sul numero = blocco da ferma · dopo il blocco, Taglio sulla stessa giocatrice = si butta dentro o si apre": "<strong>Užstojimas:</strong> spustelėkite žaidėją, tada vietą, kur ji užstoja · dukart spustelėkite, kad baigtumėte · dukart spustelėkite numerį = užstojimas stovint vietoje · po užstojimo Kirtimas su ta pačia žaidėja = roll arba pop",
  "<strong>Gomma:</strong> clic su una giocatrice per togliere le sue azioni in questo tempo": "<strong>Trintukas:</strong> spustelėkite žaidėją, kad pašalintumėte jos veiksmus šiame žingsnyje",
  "<strong>Passaggio:</strong> clic sul numero cerchiato, poi clic su chi riceve": "<strong>Perdavimas:</strong> spustelėkite apibrauktą numerį, tada spustelėkite gavėją",
  "<strong>Tiro:</strong> clicca chi tira": "<strong>Metimas:</strong> spustelėkite metančią žaidėją",
  "<strong>Palla:</strong> clic su un numero: lo cerchia, all'inizio del tempo la palla ce l'ha lei": "<strong>Kamuolys:</strong> spustelėkite numerį, kad jį apibrauktumėte: žingsnio pradžioje kamuolį turi ji",
  "chi ha la palla (numero cerchiato) non blocca: palleggia o passa": "kamuolį turinti žaidėja (apibrauktas numeris) neužstoja: ji veda arba perduoda",
  "palleggia solo chi ha la palla (numero cerchiato): questo è diventato un taglio": "veda tik kamuolį turinti žaidėja (apibrauktas numeris): tai tapo kirtimu",
  "passa solo chi ha la palla: parti dal numero cerchiato": "perduoda tik kamuolį turinti žaidėja: pradėkite nuo apibraukto numerio",
  "palleggia solo chi ha la palla (numero cerchiato): questo è un taglio": "veda tik kamuolį turinti žaidėja (apibrauktas numeris): tai yra kirtimas",
  "nessuna ha la palla: clicca una giocatrice e «Dai la palla»": "niekas neturi kamuolio: spustelėkite žaidėją ir «Duoti jai kamuolį»",
  "prima disegna almeno un'azione in questo tempo": "pirmiausia nupieškite bent vieną veiksmą šiame žingsnyje",
  "parti da chi ha la palla: il numero cerchiato o la fine del suo palleggio": "pradėkite nuo kamuolį turinčios žaidėjos: apibraukto numerio arba jos vedimo pabaigos",
  "parti da una giocatrice: clic sul suo numero": "pradėkite nuo žaidėjos: spustelėkite jos numerį",
  "Attaccante": "Puolėja",
  "Difensore": "Gynėja",
  "Cono": "Kūgis",
  "Allenatore": "Treneris",
  "attaccata alla giocatrice": "pritvirtinta prie žaidėjos",
  "ferma sul campo": "nejudanti aikštėje",
  "giallo": "geltona",
  "ciano": "žydra",
  "rosso": "raudona",
  "verde": "žalia",
  "bianco": "balta",
  "{n} fase": "Žingsniai: {n}",
  "{n} fasi": "Žingsniai: {n}",
  "video pronto: è anche fra le clip (Video)": "vaizdo įrašas paruoštas: jis taip pat yra tarp jūsų klipų (Vaizdo įrašas)"
 },
 pl: { // polacco
  "<strong>Ricostruito dal disegno originale.</strong> Le posizioni vengono dallo schema disegnato a mano, i movimenti dalle frecce: controlla le fasi e sistema quello che non torna, poi salva. Il disegno originale resta: si puo' sempre tornare indietro dalla card.": "<strong>Odtworzono z Twojego schematu.</strong> Pozycje pochodzą ze schematu, ruchy ze strzałek: sprawdź kroki, popraw to, co się nie zgadza, i zapisz. Oryginalny schemat się nie zmienia.",
  "Come sul playbook: le giocatrici stanno dove partono e sopra disegni i simboli. Il <b>numero cerchiato</b> ha la palla: può palleggiare o passare. Le altre tagliano o bloccano. Dai simboli il motore ricava dove arrivano e lo anima, col ritmo del gioco: prima il blocco, poi chi lo usa, poi il passaggio. <b>Tempo dopo ▸</b> riparte da dove sono arrivate. <b>Sposta</b> sistema le posizioni di partenza. Spazio riproduce, ← → cambiano tempo, ⌘Z annulla, Esc torna a Sposta.": "Tak jak w schematach gry: zawodniczki stoją na pozycjach startowych, a na nich rysujesz symbole. <b>Numer w kółku</b> ma piłkę: może kozłować albo podać. Pozostałe ścinają albo stawiają zasłony. Z symboli silnik wylicza, gdzie wszystkie się znajdą, i animuje to w rytmie akcji: najpierw zasłona, potem zawodniczka, która z niej korzysta, potem podanie. <b>Następny krok ▸</b> zaczyna się tam, gdzie skończyły. <b>Przesuń</b> poprawia pozycje startowe. Spacja odtwarza, ← → zmieniają krok, ⌘Z cofa, Esc wraca do Przesuń.",
  "VDM": "VDM",
  "MOTORE": "SILNIK",
  "Chiudi": "Zamknij",
  "💾 Salva nel playbook": "💾 Zapisz w schematach gry",
  "▶ Riproduci": "▶ Odtwórz",
  "Tempo dopo ▸": "Następny krok ▸",
  "🎥 Video": "🎥 Wideo",
  "Velocità": "Prędkość",
  "Lenta": "Wolno",
  "Normale": "Normalnie",
  "Veloce": "Szybko",
  "ciclo": "pętla",
  "Campo": "Boisko",
  "Metà campo": "Połowa boiska",
  "Campo intero": "Całe boisko",
  "Vista": "Widok",
  "Dall'alto": "Z góry",
  "3D forte": "Mocne 3D",
  "Ruota": "Obróć",
  "difesa": "obrona",
  "propaga": "przenoś",
  "Sposta": "Przesuń",
  "Taglio": "Ścięcie",
  "Palleggio": "Kozłowanie",
  "Blocco": "Zasłona",
  "Passaggio": "Podanie",
  "Palla": "Piłka",
  "Tiro": "Rzut",
  "Gomma": "Gumka",
  "▭ Zona": "▭ Strefa",
  "╱ Linea": "╱ Linia",
  "◎ Evidenzia": "◎ Wyróżnij",
  "T Scritta": "T Napis",
  "↔ Misura": "↔ Zmierz",
  "+ Aggiungi…": "+ Dodaj…",
  "↶ Annulla": "↶ Cofnij",
  "Fine": "Gotowe",
  "Annulla": "Anuluj",
  "Passaggio nella partenza?": "Podanie w pozycji startowej?",
  "La fase 1 è la posizione di partenza: se questo è il primo passaggio, va in una fase nuova.": "Krok 1 to pozycja startowa: jeśli to pierwsze podanie, trafi do nowego kroku.",
  "Fallo diventare un passaggio": "Zamień na podanie",
  "Va bene così": "Zostaw tak",
  "Giocatrice": "Zawodniczka",
  "◯ Dai la palla": "◯ Daj jej piłkę",
  "Azione in questa fase": "Akcja w tym kroku",
  "automatica": "automatyczna",
  "taglio": "ścięcie",
  "palleggio": "kozłowanie",
  "blocco": "zasłona",
  "Togli i passaggi intermedi": "Usuń podania pośrednie",
  "↻ Ruota": "↻ Obróć",
  "Togli da questa fase in poi": "Usuń od tego kroku dalej",
  "Elimina da tutte le fasi": "Usuń ze wszystkich kroków",
  "Zona": "Strefa",
  "Piena": "Wypełniona",
  "Rigata": "Kreskowana",
  "Contorno": "Obrys",
  "Elimina": "Usuń",
  "Linea": "Linia",
  "Continua": "Ciągła",
  "Tratteggiata": "Przerywana",
  "forma chiusa": "kształt zamknięty",
  "Evidenza": "Wyróżnienie",
  "Anello": "Pierścień",
  "Luce": "Poświata",
  "Quadrato": "Kwadrat",
  "Ellisse": "Elipsa",
  "Scritta": "Napis",
  "Fumetto": "Dymek",
  "Grande": "Duży",
  "Semplice": "Zwykły",
  "Misura": "Pomiar",
  "▣ Aggiungi un cartello prima di questa fase": "▣ Dodaj planszę przed tym krokiem",
  "Cartello": "Plansza",
  "Anteprima": "Podgląd",
  "Togli": "Usuń",
  "OK": "OK",
  "Gioco animato": "Animowana zagrywka",
  "Sezione del playbook": "Sekcja schematów gry",
  "Squadra (opzionale)": "Drużyna (opcjonalnie)",
  "Il tempo dopo parte da dove sono arrivate": "Następny krok zaczyna się tam, gdzie skończyły",
  "Gira il campo per guardarlo da un altro lato": "Obróć boisko, żeby zobaczyć je z innej strony",
  "Gira a sinistra": "Obróć w lewo",
  "Gira a destra": "Obróć w prawo",
  "Torna di fronte": "Wróć do widoku z przodu",
  "Spostando una giocatrice, si sposta anche nelle fasi dopo dove non l'hai ancora mossa": "Przesunięta zawodniczka przesuwa się też w kolejnych krokach, w których nie była jeszcze przesuwana",
  "Azioni": "Akcje",
  "Sposta giocatrici e palla (Esc)": "Przesuń zawodniczki i piłkę (Esc)",
  "Taglio: trascina la giocatrice dove taglia": "Ścięcie: przeciągnij zawodniczkę tam, gdzie ścina",
  "Palleggio: trascina chi ha la palla": "Kozłowanie: przeciągnij zawodniczkę z piłką",
  "Blocco: trascina chi va a bloccare, oppure clicca chi blocca da ferma": "Zasłona: przeciągnij stawiającą zasłonę albo kliknij zawodniczkę, która stawia zasłonę w miejscu",
  "Passaggio: clicca chi riceve la palla (più clic = più passaggi)": "Podanie: kliknij tę, która dostaje piłkę (więcej kliknięć = więcej podań)",
  "Palla: clic su un numero per cerchiarlo (ha la palla)": "Piłka: kliknij numer, żeby otoczyć go kółkiem (ona ma piłkę)",
  "Tiro: clicca chi tira": "Rzut: kliknij rzucającą",
  "Gomma: clic su una giocatrice per togliere le sue azioni in questo tempo": "Gumka: kliknij zawodniczkę, żeby usunąć jej akcje w tym kroku",
  "Trascina sul campo per disegnare una zona": "Przeciągnij po boisku, żeby narysować strefę",
  "Unisci giocatrici con una linea": "Połącz zawodniczki linią",
  "Evidenzia una o più giocatrici": "Wyróżnij jedną lub więcej zawodniczek",
  "Scritta sul campo o sopra una giocatrice": "Napis na boisku albo nad zawodniczką",
  "Distanza in metri": "Odległość w metrach",
  "Aggiungi sul campo": "Dodaj na boisko",
  "Annulla (⌘Z)": "Cofnij (⌘Z)",
  "n.": "nr",
  "Numero o sigla (es. 4, X2)": "Numer lub oznaczenie (np. 4, X2)",
  "All'inizio di questo tempo la palla ce l'ha lei": "Na początku tego kroku piłkę ma ona",
  "Etichetta (es. Lato debole)": "Etykieta (np. Słaba strona)",
  "Testo": "Tekst",
  "Nota (es. distanza fra le linee)": "Notatka (np. odstęp między liniami)",
  "Titolo (es. Pick and roll centrale)": "Tytuł (np. Pick and roll środkiem)",
  "Cosa guardare in questa fase": "Na co patrzeć w tym kroku",
  "Descrizione": "Opis",
  "Note": "Notatki",
  "Partenza": "Start",
  "fase {a} → {b}": "krok {a} → {b}",
  "fase {n} di {tot}": "krok {n} z {tot}",
  "Attenzione:": "Uwaga:",
  "✔ Fine tratto": "✔ Zakończ linię",
  "tempo {n}": "krok {n}",
  "Esc per Sposta": "Esc – Przesuń",
  "<strong>Aggiungi:</strong> clicca sul campo per mettere {cosa}, anche più volte · Esc o Fine per smettere": "<strong>Dodaj:</strong> klikaj na boisku, żeby postawić {cosa}, ile razy chcesz · Esc lub Gotowe, żeby skończyć",
  "<strong>Linea:</strong> clicca le giocatrici da unire, nell'ordine · clic sulla prima per chiudere · Invio per finire": "<strong>Linia:</strong> klikaj po kolei zawodniczki do połączenia · kliknij pierwszą, żeby zamknąć · Enter, żeby skończyć",
  "<strong>Evidenzia:</strong> clicca una o più giocatrici (di nuovo per toglierla) · Invio per finire": "<strong>Wyróżnij:</strong> kliknij jedną lub więcej zawodniczek (ponownie, żeby usunąć) · Enter, żeby skończyć",
  "Ha un cartello prima": "Ma planszę przed sobą",
  "Doppio clic per cambiare nome": "Kliknij dwukrotnie, żeby zmienić nazwę",
  "Nome della fase": "Nazwa kroku",
  "es. Blocco del 5 per l'1": "np. 5 stawia zasłonę dla 1",
  "elimina la fase": "usuń krok",
  "Tempo {n}": "Krok {n}",
  "Primo passaggio": "Pierwsze podanie",
  "Cartello prima della fase {n}": "Plansza przed krokiem {n}",
  "Oggetto": "Obiekt",
  "Togli i passaggi intermedi ({n})": "Usuń podania pośrednie ({n})",
  "Cambiando campo il gioco riparte dalla posizione di partenza: le fasi disegnate finora si perdono.": "Zmiana boiska uruchamia zagrywkę od pozycji startowej: dotąd narysowane kroki zostaną utracone.",
  "Cambia campo": "Zmień boisko",
  "■ Ferma": "■ Stop",
  "Questo browser non riesce a creare il video. Prova con Chrome o con Safari aggiornato.": "Ten komputer nie może utworzyć wideo. Spróbuj zaktualizować aplikację.",
  "Gioco": "Zagrywka",
  "Preparo il video… {p}%": "Tworzę wideo… {p}%",
  "video pronto: controlla i download": "wideo gotowe: sprawdź folder Pobrane",
  "Il video non è riuscito: ": "Nie udało się utworzyć wideo: ",
  "Chiudere senza salvare? Le modifiche a questo gioco si perdono.": "Zamknąć bez zapisywania? Zmiany w tej zagrywce zostaną utracone.",
  "Chiudi senza salvare": "Zamknij bez zapisywania",
  "Dai un nome al gioco prima di salvare.": "Nadaj zagrywce nazwę przed zapisaniem.",
  "Salvo…": "Zapisuję…",
  "Non sono riuscito a salvare: ": "Nie udało się zapisać: ",
  "▶ Anima": "▶ Animuj",
  "motore VDM": "silnik VDM",
  "↺ Di nuovo": "↺ Jeszcze raz",
  "Conferma": "Potwierdź",
  "Servono almeno due fasi per fare un video.": "Do wideo potrzebne są co najmniej dwa kroki.",
  "Questo computer non riesce a creare video H.264.": "Ten komputer nie może tworzyć wideo H.264.",
  "Questo computer non riesce a fare il video con il campo inclinato (WebGL non disponibile).": "Ten komputer nie może zrobić wideo z pochylonym boiskiem (WebGL niedostępny).",
  "Fase {n} di {tot}": "Krok {n} z {tot}",
  "<strong>Taglio:</strong> clic sulla giocatrice, poi clic sul percorso (i punti in mezzo fanno la curva) · doppio clic per finire": "<strong>Ścięcie:</strong> kliknij zawodniczkę, potem klikaj wzdłuż drogi (punkty pośrednie tworzą łuk) · dwuklik, żeby skończyć",
  "<strong>Palleggio:</strong> clic sul numero cerchiato, poi clic sul percorso · doppio clic per finire": "<strong>Kozłowanie:</strong> kliknij numer w kółku, potem klikaj wzdłuż drogi · dwuklik, żeby skończyć",
  "<strong>Blocco:</strong> clic sulla giocatrice, poi dove va a bloccare · doppio clic per finire · doppio clic sul numero = blocco da ferma · dopo il blocco, Taglio sulla stessa giocatrice = si butta dentro o si apre": "<strong>Zasłona:</strong> kliknij zawodniczkę, potem miejsce, gdzie stawia zasłonę · dwuklik, żeby skończyć · dwuklik na numerze = zasłona w miejscu · po zasłonie Ścięcie tej samej zawodniczki = roll albo pop",
  "<strong>Gomma:</strong> clic su una giocatrice per togliere le sue azioni in questo tempo": "<strong>Gumka:</strong> kliknij zawodniczkę, żeby usunąć jej akcje w tym kroku",
  "<strong>Passaggio:</strong> clic sul numero cerchiato, poi clic su chi riceve": "<strong>Podanie:</strong> kliknij numer w kółku, potem odbierającą",
  "<strong>Tiro:</strong> clicca chi tira": "<strong>Rzut:</strong> kliknij rzucającą",
  "<strong>Palla:</strong> clic su un numero: lo cerchia, all'inizio del tempo la palla ce l'ha lei": "<strong>Piłka:</strong> kliknij numer, żeby otoczyć go kółkiem: na początku kroku piłkę ma ona",
  "chi ha la palla (numero cerchiato) non blocca: palleggia o passa": "zawodniczka z piłką (numer w kółku) nie stawia zasłony: kozłuje albo podaje",
  "palleggia solo chi ha la palla (numero cerchiato): questo è diventato un taglio": "kozłuje tylko zawodniczka z piłką (numer w kółku): to zmieniło się w ścięcie",
  "passa solo chi ha la palla: parti dal numero cerchiato": "podaje tylko zawodniczka z piłką: zacznij od numeru w kółku",
  "palleggia solo chi ha la palla (numero cerchiato): questo è un taglio": "kozłuje tylko zawodniczka z piłką (numer w kółku): to jest ścięcie",
  "nessuna ha la palla: clicca una giocatrice e «Dai la palla»": "nikt nie ma piłki: kliknij zawodniczkę i «Daj jej piłkę»",
  "prima disegna almeno un'azione in questo tempo": "najpierw narysuj co najmniej jedną akcję w tym kroku",
  "parti da chi ha la palla: il numero cerchiato o la fine del suo palleggio": "zacznij od zawodniczki z piłką: od numeru w kółku albo końca jej kozłowania",
  "parti da una giocatrice: clic sul suo numero": "zacznij od zawodniczki: kliknij jej numer",
  "Attaccante": "Atakująca",
  "Difensore": "Broniąca",
  "Cono": "Pachołek",
  "Allenatore": "Trener",
  "attaccata alla giocatrice": "przypięty do zawodniczki",
  "ferma sul campo": "stały na boisku",
  "giallo": "żółty",
  "ciano": "cyjan",
  "rosso": "czerwony",
  "verde": "zielony",
  "bianco": "biały",
  "{n} fase": "Kroki: {n}",
  "{n} fasi": "Kroki: {n}",
  "video pronto: è anche fra le clip (Video)": "wideo gotowe: jest też wśród klipów (Wideo)"
 },
 ja: { // giapponese
  "<strong>Ricostruito dal disegno originale.</strong> Le posizioni vengono dallo schema disegnato a mano, i movimenti dalle frecce: controlla le fasi e sistema quello che non torna, poi salva. Il disegno originale resta: si puo' sempre tornare indietro dalla card.": "<strong>プレイブックの図から再構成しました。</strong>位置は図から、動きは矢印から取っています。ステップを確認し、おかしいところを直してから保存してください。元の図は変更されません。",
  "Come sul playbook: le giocatrici stanno dove partono e sopra disegni i simboli. Il <b>numero cerchiato</b> ha la palla: può palleggiare o passare. Le altre tagliano o bloccano. Dai simboli il motore ricava dove arrivano e lo anima, col ritmo del gioco: prima il blocco, poi chi lo usa, poi il passaggio. <b>Tempo dopo ▸</b> riparte da dove sono arrivate. <b>Sposta</b> sistema le posizioni di partenza. Spazio riproduce, ← → cambiano tempo, ⌘Z annulla, Esc torna a Sposta.": "プレイブックと同じです。選手はスタート位置に立ち、その上に記号を描きます。<b>丸で囲んだ番号</b>がボールを持っています。ドリブルかパスができます。ほかの選手はカットかスクリーンをします。記号からエンジンが各選手の到達位置を計算し、プレーのリズムでアニメーションにします。まずスクリーン、次にそれを使う選手、そしてパスです。<b>次のステップ ▸</b>は到達した位置から始まります。<b>移動</b>でスタート位置を調整します。スペースで再生、← → でステップ切り替え、⌘Z で元に戻す、Esc で移動に戻ります。",
  "VDM": "VDM",
  "MOTORE": "エンジン",
  "Chiudi": "閉じる",
  "💾 Salva nel playbook": "💾 プレイブックに保存",
  "▶ Riproduci": "▶ 再生",
  "Tempo dopo ▸": "次のステップ ▸",
  "🎥 Video": "🎥 ビデオ",
  "Velocità": "速度",
  "Lenta": "遅い",
  "Normale": "標準",
  "Veloce": "速い",
  "ciclo": "ループ",
  "Campo": "コート",
  "Metà campo": "ハーフコート",
  "Campo intero": "フルコート",
  "Vista": "視点",
  "Dall'alto": "真上から",
  "3D forte": "3D 急角度",
  "Ruota": "回転",
  "difesa": "ディフェンス",
  "propaga": "以降に反映",
  "Sposta": "移動",
  "Taglio": "カット",
  "Palleggio": "ドリブル",
  "Blocco": "スクリーン",
  "Passaggio": "パス",
  "Palla": "ボール",
  "Tiro": "シュート",
  "Gomma": "消しゴム",
  "▭ Zona": "▭ ゾーン",
  "╱ Linea": "╱ ライン",
  "◎ Evidenzia": "◎ ハイライト",
  "T Scritta": "T テキスト",
  "↔ Misura": "↔ 距離",
  "+ Aggiungi…": "+ 追加…",
  "↶ Annulla": "↶ 元に戻す",
  "Fine": "完了",
  "Annulla": "キャンセル",
  "Passaggio nella partenza?": "スタート位置でパス？",
  "La fase 1 è la posizione di partenza: se questo è il primo passaggio, va in una fase nuova.": "ステップ 1 はスタート位置です。これが最初のパスなら、新しいステップに入れます。",
  "Fallo diventare un passaggio": "パスにする",
  "Va bene così": "このままにする",
  "Giocatrice": "選手",
  "◯ Dai la palla": "◯ ボールを渡す",
  "Azione in questa fase": "このステップの動き",
  "automatica": "自動",
  "taglio": "カット",
  "palleggio": "ドリブル",
  "blocco": "スクリーン",
  "Togli i passaggi intermedi": "途中のパスを削除",
  "↻ Ruota": "↻ 回転",
  "Togli da questa fase in poi": "このステップ以降から削除",
  "Elimina da tutte le fasi": "全ステップから削除",
  "Zona": "ゾーン",
  "Piena": "塗りつぶし",
  "Rigata": "斜線",
  "Contorno": "輪郭",
  "Elimina": "削除",
  "Linea": "ライン",
  "Continua": "実線",
  "Tratteggiata": "破線",
  "forma chiusa": "閉じた図形",
  "Evidenza": "ハイライト",
  "Anello": "リング",
  "Luce": "光彩",
  "Quadrato": "四角",
  "Ellisse": "楕円",
  "Scritta": "テキスト",
  "Fumetto": "吹き出し",
  "Grande": "大",
  "Semplice": "シンプル",
  "Misura": "距離",
  "▣ Aggiungi un cartello prima di questa fase": "▣ このステップの前にタイトルカードを追加",
  "Cartello": "タイトルカード",
  "Anteprima": "プレビュー",
  "Togli": "外す",
  "OK": "OK",
  "Gioco animato": "アニメーションプレー",
  "Sezione del playbook": "プレイブックのカテゴリー",
  "Squadra (opzionale)": "チーム（任意）",
  "Il tempo dopo parte da dove sono arrivate": "次のステップは到達した位置から始まります",
  "Gira il campo per guardarlo da un altro lato": "コートを回して別の側から見る",
  "Gira a sinistra": "左に回す",
  "Gira a destra": "右に回す",
  "Torna di fronte": "正面に戻す",
  "Spostando una giocatrice, si sposta anche nelle fasi dopo dove non l'hai ancora mossa": "選手を動かすと、まだ動かしていない以降のステップでも一緒に動きます",
  "Azioni": "動き",
  "Sposta giocatrici e palla (Esc)": "選手とボールを移動（Esc）",
  "Taglio: trascina la giocatrice dove taglia": "カット：選手をカットする位置までドラッグ",
  "Palleggio: trascina chi ha la palla": "ドリブル：ボール保持者をドラッグ",
  "Blocco: trascina chi va a bloccare, oppure clicca chi blocca da ferma": "スクリーン：スクリーンに行く選手をドラッグ、またはその場でスクリーンする選手をクリック",
  "Passaggio: clicca chi riceve la palla (più clic = più passaggi)": "パス：ボールを受ける選手をクリック（複数クリック = 複数パス）",
  "Palla: clic su un numero per cerchiarlo (ha la palla)": "ボール：番号をクリックして丸で囲む（ボール保持者）",
  "Tiro: clicca chi tira": "シュート：シュートする選手をクリック",
  "Gomma: clic su una giocatrice per togliere le sue azioni in questo tempo": "消しゴム：選手をクリックして、このステップでの動きを削除",
  "Trascina sul campo per disegnare una zona": "コート上をドラッグしてゾーンを描く",
  "Unisci giocatrici con una linea": "選手をラインでつなぐ",
  "Evidenzia una o più giocatrici": "1人または複数の選手をハイライト",
  "Scritta sul campo o sopra una giocatrice": "コート上または選手の上にテキスト",
  "Distanza in metri": "距離（メートル）",
  "Aggiungi sul campo": "コートに追加",
  "Annulla (⌘Z)": "元に戻す（⌘Z）",
  "n.": "No.",
  "Numero o sigla (es. 4, X2)": "番号または記号（例：4、X2）",
  "All'inizio di questo tempo la palla ce l'ha lei": "このステップの開始時にこの選手がボールを持つ",
  "Etichetta (es. Lato debole)": "ラベル（例：ウィークサイド）",
  "Testo": "テキスト",
  "Nota (es. distanza fra le linee)": "メモ（例：ライン間の距離）",
  "Titolo (es. Pick and roll centrale)": "タイトル（例：ミドルのピック&ロール）",
  "Cosa guardare in questa fase": "このステップで見るポイント",
  "Descrizione": "説明",
  "Note": "メモ",
  "Partenza": "スタート",
  "fase {a} → {b}": "ステップ {a} → {b}",
  "fase {n} di {tot}": "ステップ {n} / {tot}",
  "Attenzione:": "注意：",
  "✔ Fine tratto": "✔ 線を確定",
  "tempo {n}": "ステップ {n}",
  "Esc per Sposta": "Esc で移動",
  "<strong>Aggiungi:</strong> clicca sul campo per mettere {cosa}, anche più volte · Esc o Fine per smettere": "<strong>追加：</strong>コートをクリックして{cosa}を置きます。何度でも置けます · Esc または「完了」で終了",
  "<strong>Linea:</strong> clicca le giocatrici da unire, nell'ordine · clic sulla prima per chiudere · Invio per finire": "<strong>ライン：</strong>つなぐ選手を順番にクリック · 最初の選手をクリックすると閉じます · Enter で終了",
  "<strong>Evidenzia:</strong> clicca una o più giocatrici (di nuovo per toglierla) · Invio per finire": "<strong>ハイライト：</strong>1人または複数の選手をクリック（もう一度で解除） · Enter で終了",
  "Ha un cartello prima": "前にタイトルカードあり",
  "Doppio clic per cambiare nome": "ダブルクリックで名前を変更",
  "Nome della fase": "ステップ名",
  "es. Blocco del 5 per l'1": "例：5番が1番にスクリーン",
  "elimina la fase": "ステップを削除",
  "Tempo {n}": "ステップ {n}",
  "Primo passaggio": "最初のパス",
  "Cartello prima della fase {n}": "ステップ {n} の前のタイトルカード",
  "Oggetto": "オブジェクト",
  "Togli i passaggi intermedi ({n})": "途中のパスを削除（{n}）",
  "Cambiando campo il gioco riparte dalla posizione di partenza: le fasi disegnate finora si perdono.": "コートを変更すると、プレーはスタート位置からやり直しになります。これまでに描いたステップは失われます。",
  "Cambia campo": "コートを変更",
  "■ Ferma": "■ 停止",
  "Questo browser non riesce a creare il video. Prova con Chrome o con Safari aggiornato.": "このコンピュータではビデオを作成できません。アプリを更新してみてください。",
  "Gioco": "プレー",
  "Preparo il video… {p}%": "ビデオを作成中… {p}%",
  "video pronto: controlla i download": "ビデオ完成：ダウンロードを確認してください",
  "Il video non è riuscito: ": "ビデオの作成に失敗しました：",
  "Chiudere senza salvare? Le modifiche a questo gioco si perdono.": "保存せずに閉じますか？このプレーへの変更は失われます。",
  "Chiudi senza salvare": "保存せずに閉じる",
  "Dai un nome al gioco prima di salvare.": "保存する前にプレーに名前を付けてください。",
  "Salvo…": "保存中…",
  "Non sono riuscito a salvare: ": "保存できませんでした：",
  "▶ Anima": "▶ アニメーション",
  "motore VDM": "VDM エンジン",
  "↺ Di nuovo": "↺ もう一度",
  "Conferma": "確定",
  "Servono almeno due fasi per fare un video.": "ビデオを作るには2つ以上のステップが必要です。",
  "Questo computer non riesce a creare video H.264.": "このコンピュータでは H.264 ビデオを作成できません。",
  "Questo computer non riesce a fare il video con il campo inclinato (WebGL non disponibile).": "このコンピュータでは傾けたコートのビデオを作成できません（WebGL が使用できません）。",
  "Fase {n} di {tot}": "ステップ {n} / {tot}",
  "<strong>Taglio:</strong> clic sulla giocatrice, poi clic sul percorso (i punti in mezzo fanno la curva) · doppio clic per finire": "<strong>カット：</strong>選手をクリックし、次に経路に沿ってクリック（途中の点でカーブになります） · ダブルクリックで終了",
  "<strong>Palleggio:</strong> clic sul numero cerchiato, poi clic sul percorso · doppio clic per finire": "<strong>ドリブル：</strong>丸で囲んだ番号をクリックし、次に経路に沿ってクリック · ダブルクリックで終了",
  "<strong>Blocco:</strong> clic sulla giocatrice, poi dove va a bloccare · doppio clic per finire · doppio clic sul numero = blocco da ferma · dopo il blocco, Taglio sulla stessa giocatrice = si butta dentro o si apre": "<strong>スクリーン：</strong>選手をクリックし、次にスクリーンをセットする位置をクリック · ダブルクリックで終了 · 番号をダブルクリック = その場でスクリーン · スクリーンの後、同じ選手に「カット」= ロールまたはポップ",
  "<strong>Gomma:</strong> clic su una giocatrice per togliere le sue azioni in questo tempo": "<strong>消しゴム：</strong>選手をクリックして、このステップでの動きを削除",
  "<strong>Passaggio:</strong> clic sul numero cerchiato, poi clic su chi riceve": "<strong>パス：</strong>丸で囲んだ番号をクリックし、次にパスを受ける選手をクリック",
  "<strong>Tiro:</strong> clicca chi tira": "<strong>シュート：</strong>シュートする選手をクリック",
  "<strong>Palla:</strong> clic su un numero: lo cerchia, all'inizio del tempo la palla ce l'ha lei": "<strong>ボール：</strong>番号をクリックして丸で囲む：ステップの開始時にその選手がボールを持ちます",
  "chi ha la palla (numero cerchiato) non blocca: palleggia o passa": "ボール保持者（丸で囲んだ番号）はスクリーンしません：ドリブルかパスをします",
  "palleggia solo chi ha la palla (numero cerchiato): questo è diventato un taglio": "ドリブルできるのはボール保持者（丸で囲んだ番号）だけです：これはカットに変わりました",
  "passa solo chi ha la palla: parti dal numero cerchiato": "パスできるのはボール保持者だけです：丸で囲んだ番号から始めてください",
  "palleggia solo chi ha la palla (numero cerchiato): questo è un taglio": "ドリブルできるのはボール保持者（丸で囲んだ番号）だけです：これはカットです",
  "nessuna ha la palla: clicca una giocatrice e «Dai la palla»": "誰もボールを持っていません：選手をクリックして「ボールを渡す」",
  "prima disegna almeno un'azione in questo tempo": "まずこのステップで少なくとも1つ動きを描いてください",
  "parti da chi ha la palla: il numero cerchiato o la fine del suo palleggio": "ボール保持者から始めてください：丸で囲んだ番号か、そのドリブルの終点",
  "parti da una giocatrice: clic sul suo numero": "選手から始めてください：その番号をクリック",
  "Attaccante": "オフェンスの選手",
  "Difensore": "ディフェンスの選手",
  "Cono": "コーン",
  "Allenatore": "コーチ",
  "attaccata alla giocatrice": "選手に付ける",
  "ferma sul campo": "コートに固定",
  "giallo": "黄",
  "ciano": "シアン",
  "rosso": "赤",
  "verde": "緑",
  "bianco": "白",
  "{n} fase": "{n} ステップ",
  "{n} fasi": "{n} ステップ",
  "video pronto: è anche fra le clip (Video)": "ビデオ完成：クリップ（ビデオ）にも入っています"
 },
 pt: { // portoghese
  "<strong>Ricostruito dal disegno originale.</strong> Le posizioni vengono dallo schema disegnato a mano, i movimenti dalle frecce: controlla le fasi e sistema quello che non torna, poi salva. Il disegno originale resta: si puo' sempre tornare indietro dalla card.": "<strong>Reconstruído a partir do seu esquema do Plano de Jogo.</strong> As posições vêm do esquema e os movimentos das setas: verifique as fases, corrija o que não estiver certo e depois guarde. O seu esquema original não é alterado.",
  "Come sul playbook: le giocatrici stanno dove partono e sopra disegni i simboli. Il <b>numero cerchiato</b> ha la palla: può palleggiare o passare. Le altre tagliano o bloccano. Dai simboli il motore ricava dove arrivano e lo anima, col ritmo del gioco: prima il blocco, poi chi lo usa, poi il passaggio. <b>Tempo dopo ▸</b> riparte da dove sono arrivate. <b>Sposta</b> sistema le posizioni di partenza. Spazio riproduce, ← → cambiano tempo, ⌘Z annulla, Esc torna a Sposta.": "Tal como no plano de jogo: as jogadoras estão onde começam e por cima desenha os símbolos. O <b>número com círculo</b> tem a bola: pode driblar ou passar. As outras fazem corte ou bloqueio. A partir dos símbolos o motor calcula onde cada uma chega e anima-o com o ritmo da jogada: primeiro o bloqueio, depois quem o usa, depois o passe. <b>Fase seguinte ▸</b> recomeça de onde chegaram. <b>Mover</b> ajusta as posições de partida. Espaço reproduz, ← → mudam de fase, ⌘Z desfaz, Esc volta a Mover.",
  "VDM": "VDM",
  "MOTORE": "MOTOR",
  "Chiudi": "Fechar",
  "💾 Salva nel playbook": "💾 Guardar no plano de jogo",
  "▶ Riproduci": "▶ Reproduzir",
  "Tempo dopo ▸": "Fase seguinte ▸",
  "🎥 Video": "🎥 Vídeo",
  "Velocità": "Velocidade",
  "Lenta": "Lenta",
  "Normale": "Normal",
  "Veloce": "Rápida",
  "ciclo": "ciclo",
  "Campo": "Campo",
  "Metà campo": "Meio campo",
  "Campo intero": "Campo inteiro",
  "Vista": "Vista",
  "Dall'alto": "De cima",
  "3D forte": "3D inclinado",
  "Ruota": "Rodar",
  "difesa": "defesa",
  "propaga": "propagar",
  "Sposta": "Mover",
  "Taglio": "Corte",
  "Palleggio": "Drible",
  "Blocco": "Bloqueio",
  "Passaggio": "Passe",
  "Palla": "Bola",
  "Tiro": "Lançamento",
  "Gomma": "Borracha",
  "▭ Zona": "▭ Zona",
  "╱ Linea": "╱ Linha",
  "◎ Evidenzia": "◎ Destacar",
  "T Scritta": "T Texto",
  "↔ Misura": "↔ Medir",
  "+ Aggiungi…": "+ Adicionar…",
  "↶ Annulla": "↶ Desfazer",
  "Fine": "Concluir",
  "Annulla": "Cancelar",
  "Passaggio nella partenza?": "Passe na posição de partida?",
  "La fase 1 è la posizione di partenza: se questo è il primo passaggio, va in una fase nuova.": "A fase 1 é a posição de partida: se este é o primeiro passe, vai para uma fase nova.",
  "Fallo diventare un passaggio": "Transformar em passe",
  "Va bene così": "Deixar assim",
  "Giocatrice": "Jogadora",
  "◯ Dai la palla": "◯ Dar-lhe a bola",
  "Azione in questa fase": "Ação nesta fase",
  "automatica": "automática",
  "taglio": "corte",
  "palleggio": "drible",
  "blocco": "bloqueio",
  "Togli i passaggi intermedi": "Remover os passes intermédios",
  "↻ Ruota": "↻ Rodar",
  "Togli da questa fase in poi": "Remover desta fase em diante",
  "Elimina da tutte le fasi": "Eliminar de todas as fases",
  "Zona": "Zona",
  "Piena": "Preenchida",
  "Rigata": "Riscada",
  "Contorno": "Contorno",
  "Elimina": "Eliminar",
  "Linea": "Linha",
  "Continua": "Contínua",
  "Tratteggiata": "Tracejada",
  "forma chiusa": "forma fechada",
  "Evidenza": "Destaque",
  "Anello": "Anel",
  "Luce": "Brilho",
  "Quadrato": "Quadrado",
  "Ellisse": "Elipse",
  "Scritta": "Texto",
  "Fumetto": "Balão",
  "Grande": "Grande",
  "Semplice": "Simples",
  "Misura": "Medida",
  "▣ Aggiungi un cartello prima di questa fase": "▣ Adicionar um cartão antes desta fase",
  "Cartello": "Cartão",
  "Anteprima": "Pré-visualizar",
  "Togli": "Remover",
  "OK": "OK",
  "Gioco animato": "Jogada animada",
  "Sezione del playbook": "Secção do plano de jogo",
  "Squadra (opzionale)": "Equipa (opcional)",
  "Il tempo dopo parte da dove sono arrivate": "A fase seguinte recomeça de onde chegaram",
  "Gira il campo per guardarlo da un altro lato": "Rode o campo para o ver de outro lado",
  "Gira a sinistra": "Rodar para a esquerda",
  "Gira a destra": "Rodar para a direita",
  "Torna di fronte": "Voltar à vista frontal",
  "Spostando una giocatrice, si sposta anche nelle fasi dopo dove non l'hai ancora mossa": "Ao mover uma jogadora, ela move-se também nas fases seguintes onde ainda não a moveu",
  "Azioni": "Ações",
  "Sposta giocatrici e palla (Esc)": "Mover jogadoras e bola (Esc)",
  "Taglio: trascina la giocatrice dove taglia": "Corte: arraste a jogadora para onde corta",
  "Palleggio: trascina chi ha la palla": "Drible: arraste quem tem a bola",
  "Blocco: trascina chi va a bloccare, oppure clicca chi blocca da ferma": "Bloqueio: arraste quem vai bloquear, ou clique numa jogadora que bloqueia parada",
  "Passaggio: clicca chi riceve la palla (più clic = più passaggi)": "Passe: clique em quem recebe a bola (mais cliques = mais passes)",
  "Palla: clic su un numero per cerchiarlo (ha la palla)": "Bola: clique num número para o circundar (tem a bola)",
  "Tiro: clicca chi tira": "Lançamento: clique em quem lança",
  "Gomma: clic su una giocatrice per togliere le sue azioni in questo tempo": "Borracha: clique numa jogadora para remover as suas ações nesta fase",
  "Trascina sul campo per disegnare una zona": "Arraste no campo para desenhar uma zona",
  "Unisci giocatrici con una linea": "Unir jogadoras com uma linha",
  "Evidenzia una o più giocatrici": "Destacar uma ou mais jogadoras",
  "Scritta sul campo o sopra una giocatrice": "Texto no campo ou por cima de uma jogadora",
  "Distanza in metri": "Distância em metros",
  "Aggiungi sul campo": "Adicionar ao campo",
  "Annulla (⌘Z)": "Desfazer (⌘Z)",
  "n.": "n.º",
  "Numero o sigla (es. 4, X2)": "Número ou sigla (ex. 4, X2)",
  "All'inizio di questo tempo la palla ce l'ha lei": "No início desta fase é ela que tem a bola",
  "Etichetta (es. Lato debole)": "Etiqueta (ex. Lado fraco)",
  "Testo": "Texto",
  "Nota (es. distanza fra le linee)": "Nota (ex. espaçamento entre as linhas)",
  "Titolo (es. Pick and roll centrale)": "Título (ex. Pick and roll central)",
  "Cosa guardare in questa fase": "O que observar nesta fase",
  "Descrizione": "Descrição",
  "Note": "Notas",
  "Partenza": "Partida",
  "fase {a} → {b}": "fase {a} → {b}",
  "fase {n} di {tot}": "fase {n} de {tot}",
  "Attenzione:": "Atenção:",
  "✔ Fine tratto": "✔ Terminar traço",
  "tempo {n}": "fase {n}",
  "Esc per Sposta": "Esc para Mover",
  "<strong>Aggiungi:</strong> clicca sul campo per mettere {cosa}, anche più volte · Esc o Fine per smettere": "<strong>Adicionar:</strong> clique no campo para colocar {cosa}, quantas vezes quiser · Esc ou Concluir para parar",
  "<strong>Linea:</strong> clicca le giocatrici da unire, nell'ordine · clic sulla prima per chiudere · Invio per finire": "<strong>Linha:</strong> clique nas jogadoras a unir, por ordem · clique na primeira para fechar · Enter para terminar",
  "<strong>Evidenzia:</strong> clicca una o più giocatrici (di nuovo per toglierla) · Invio per finire": "<strong>Destacar:</strong> clique numa ou mais jogadoras (de novo para remover) · Enter para terminar",
  "Ha un cartello prima": "Tem um cartão antes",
  "Doppio clic per cambiare nome": "Duplo clique para mudar o nome",
  "Nome della fase": "Nome da fase",
  "es. Blocco del 5 per l'1": "ex. Bloqueio do 5 para o 1",
  "elimina la fase": "eliminar a fase",
  "Tempo {n}": "Fase {n}",
  "Primo passaggio": "Primeiro passe",
  "Cartello prima della fase {n}": "Cartão antes da fase {n}",
  "Oggetto": "Objeto",
  "Togli i passaggi intermedi ({n})": "Remover os passes intermédios ({n})",
  "Cambiando campo il gioco riparte dalla posizione di partenza: le fasi disegnate finora si perdono.": "Ao mudar de campo, a jogada volta à posição de partida: as fases desenhadas até agora perdem-se.",
  "Cambia campo": "Mudar campo",
  "■ Ferma": "■ Parar",
  "Questo browser non riesce a creare il video. Prova con Chrome o con Safari aggiornato.": "Este computador não consegue criar o vídeo. Experimente atualizar a app.",
  "Gioco": "Jogada",
  "Preparo il video… {p}%": "A preparar o vídeo… {p}%",
  "video pronto: controlla i download": "vídeo pronto: veja as suas transferências",
  "Il video non è riuscito: ": "O vídeo falhou: ",
  "Chiudere senza salvare? Le modifiche a questo gioco si perdono.": "Fechar sem guardar? As alterações a esta jogada perdem-se.",
  "Chiudi senza salvare": "Fechar sem guardar",
  "Dai un nome al gioco prima di salvare.": "Dê um nome à jogada antes de guardar.",
  "Salvo…": "A guardar…",
  "Non sono riuscito a salvare: ": "Não foi possível guardar: ",
  "▶ Anima": "▶ Animar",
  "motore VDM": "motor VDM",
  "↺ Di nuovo": "↺ De novo",
  "Conferma": "Confirmar",
  "Servono almeno due fasi per fare un video.": "São precisas pelo menos duas fases para fazer um vídeo.",
  "Questo computer non riesce a creare video H.264.": "Este computador não consegue criar vídeo H.264.",
  "Questo computer non riesce a fare il video con il campo inclinato (WebGL non disponibile).": "Este computador não consegue fazer o vídeo com o campo inclinado (WebGL não disponível).",
  "Fase {n} di {tot}": "Fase {n} de {tot}",
  "<strong>Taglio:</strong> clic sulla giocatrice, poi clic sul percorso (i punti in mezzo fanno la curva) · doppio clic per finire": "<strong>Corte:</strong> clique na jogadora e depois ao longo do percurso (os pontos intermédios fazem a curva) · duplo clique para terminar",
  "<strong>Palleggio:</strong> clic sul numero cerchiato, poi clic sul percorso · doppio clic per finire": "<strong>Drible:</strong> clique no número com círculo e depois ao longo do percurso · duplo clique para terminar",
  "<strong>Blocco:</strong> clic sulla giocatrice, poi dove va a bloccare · doppio clic per finire · doppio clic sul numero = blocco da ferma · dopo il blocco, Taglio sulla stessa giocatrice = si butta dentro o si apre": "<strong>Bloqueio:</strong> clique na jogadora e depois onde faz o bloqueio · duplo clique para terminar · duplo clique no número = bloqueio parada · depois do bloqueio, Corte na mesma jogadora = roll ou pop",
  "<strong>Gomma:</strong> clic su una giocatrice per togliere le sue azioni in questo tempo": "<strong>Borracha:</strong> clique numa jogadora para remover as suas ações nesta fase",
  "<strong>Passaggio:</strong> clic sul numero cerchiato, poi clic su chi riceve": "<strong>Passe:</strong> clique no número com círculo e depois em quem recebe",
  "<strong>Tiro:</strong> clicca chi tira": "<strong>Lançamento:</strong> clique em quem lança",
  "<strong>Palla:</strong> clic su un numero: lo cerchia, all'inizio del tempo la palla ce l'ha lei": "<strong>Bola:</strong> clique num número para o circundar: tem a bola no início da fase",
  "chi ha la palla (numero cerchiato) non blocca: palleggia o passa": "quem tem a bola (número com círculo) não bloqueia: dribla ou passa",
  "palleggia solo chi ha la palla (numero cerchiato): questo è diventato un taglio": "só dribla quem tem a bola (número com círculo): isto passou a ser um corte",
  "passa solo chi ha la palla: parti dal numero cerchiato": "só passa quem tem a bola: comece pelo número com círculo",
  "palleggia solo chi ha la palla (numero cerchiato): questo è un taglio": "só dribla quem tem a bola (número com círculo): isto é um corte",
  "nessuna ha la palla: clicca una giocatrice e «Dai la palla»": "nenhuma tem a bola: clique numa jogadora e em «Dar-lhe a bola»",
  "prima disegna almeno un'azione in questo tempo": "primeiro desenhe pelo menos uma ação nesta fase",
  "parti da chi ha la palla: il numero cerchiato o la fine del suo palleggio": "comece por quem tem a bola: o número com círculo ou o fim do seu drible",
  "parti da una giocatrice: clic sul suo numero": "comece por uma jogadora: clique no número dela",
  "Attaccante": "Atacante",
  "Difensore": "Defensora",
  "Cono": "Cone",
  "Allenatore": "Treinador",
  "attaccata alla giocatrice": "presa à jogadora",
  "ferma sul campo": "fixa no campo",
  "giallo": "amarelo",
  "ciano": "ciano",
  "rosso": "vermelho",
  "verde": "verde",
  "bianco": "branco",
  "{n} fase": "{n} fase",
  "{n} fasi": "{n} fases",
  "video pronto: è anche fra le clip (Video)": "vídeo pronto: também está nos seus clips (Vídeo)"
 },
 ko: { // coreano
  "<strong>Ricostruito dal disegno originale.</strong> Le posizioni vengono dallo schema disegnato a mano, i movimenti dalle frecce: controlla le fasi e sistema quello che non torna, poi salva. Il disegno originale resta: si puo' sempre tornare indietro dalla card.": "<strong>전술판 다이어그램에서 다시 만들었어요.</strong> 위치는 다이어그램에서, 움직임은 화살표에서 가져왔어요: 단계를 확인하고 이상한 부분을 고친 다음 저장하세요. 원래 다이어그램은 바뀌지 않아요.",
  "Come sul playbook: le giocatrici stanno dove partono e sopra disegni i simboli. Il <b>numero cerchiato</b> ha la palla: può palleggiare o passare. Le altre tagliano o bloccano. Dai simboli il motore ricava dove arrivano e lo anima, col ritmo del gioco: prima il blocco, poi chi lo usa, poi il passaggio. <b>Tempo dopo ▸</b> riparte da dove sono arrivate. <b>Sposta</b> sistema le posizioni di partenza. Spazio riproduce, ← → cambiano tempo, ⌘Z annulla, Esc torna a Sposta.": "전술판과 똑같아요: 선수는 시작 위치에 서 있고, 그 위에 기호를 그리면 돼요. <b>동그라미 친 번호</b>가 공을 가진 선수예요: 드리블하거나 패스할 수 있어요. 다른 선수들은 컷하거나 스크린을 걸어요. 엔진이 기호를 보고 각 선수가 도착할 위치를 계산해 플레이의 리듬대로 애니메이션해요: 먼저 스크린, 그다음 스크린을 이용하는 선수, 그다음 패스. <b>다음 단계 ▸</b>는 선수들이 도착한 위치에서 시작해요. <b>이동</b>으로 시작 위치를 조정해요. 스페이스는 재생, ← →는 단계 변경, ⌘Z는 실행 취소, Esc는 이동으로 돌아가요.",
  "VDM": "VDM",
  "MOTORE": "엔진",
  "Chiudi": "닫기",
  "💾 Salva nel playbook": "💾 전술판에 저장",
  "▶ Riproduci": "▶ 재생",
  "Tempo dopo ▸": "다음 단계 ▸",
  "🎥 Video": "🎥 영상",
  "Velocità": "속도",
  "Lenta": "느리게",
  "Normale": "보통",
  "Veloce": "빠르게",
  "ciclo": "반복",
  "Campo": "코트",
  "Metà campo": "하프 코트",
  "Campo intero": "풀 코트",
  "Vista": "시점",
  "Dall'alto": "위에서",
  "3D forte": "3D 급경사",
  "Ruota": "회전",
  "difesa": "수비",
  "propaga": "이후 단계에 적용",
  "Sposta": "이동",
  "Taglio": "컷",
  "Palleggio": "드리블",
  "Blocco": "스크린",
  "Passaggio": "패스",
  "Palla": "공",
  "Tiro": "슛",
  "Gomma": "지우개",
  "▭ Zona": "▭ 구역",
  "╱ Linea": "╱ 선",
  "◎ Evidenzia": "◎ 강조",
  "T Scritta": "T 텍스트",
  "↔ Misura": "↔ 거리 측정",
  "+ Aggiungi…": "+ 추가…",
  "↶ Annulla": "↶ 실행 취소",
  "Fine": "완료",
  "Annulla": "취소",
  "Passaggio nella partenza?": "시작 위치에서 패스할까요?",
  "La fase 1 è la posizione di partenza: se questo è il primo passaggio, va in una fase nuova.": "1단계는 시작 위치예요: 이것이 첫 패스라면 새 단계로 들어가요.",
  "Fallo diventare un passaggio": "패스로 바꾸기",
  "Va bene così": "그대로 두기",
  "Giocatrice": "선수",
  "◯ Dai la palla": "◯ 공 주기",
  "Azione in questa fase": "이 단계의 동작",
  "automatica": "자동",
  "taglio": "컷",
  "palleggio": "드리블",
  "blocco": "스크린",
  "Togli i passaggi intermedi": "중간 패스 삭제",
  "↻ Ruota": "↻ 회전",
  "Togli da questa fase in poi": "이 단계부터 삭제",
  "Elimina da tutte le fasi": "모든 단계에서 삭제",
  "Zona": "구역",
  "Piena": "채우기",
  "Rigata": "빗금",
  "Contorno": "윤곽선",
  "Elimina": "삭제",
  "Linea": "선",
  "Continua": "실선",
  "Tratteggiata": "점선",
  "forma chiusa": "닫힌 도형",
  "Evidenza": "강조",
  "Anello": "링",
  "Luce": "빛",
  "Quadrato": "사각형",
  "Ellisse": "타원",
  "Scritta": "텍스트",
  "Fumetto": "말풍선",
  "Grande": "크게",
  "Semplice": "기본",
  "Misura": "거리 측정",
  "▣ Aggiungi un cartello prima di questa fase": "▣ 이 단계 앞에 타이틀 카드 추가",
  "Cartello": "타이틀 카드",
  "Anteprima": "미리보기",
  "Togli": "삭제",
  "OK": "확인",
  "Gioco animato": "애니메이션 플레이",
  "Sezione del playbook": "전술판 분류",
  "Squadra (opzionale)": "팀 (선택 사항)",
  "Il tempo dopo parte da dove sono arrivate": "다음 단계는 선수들이 도착한 위치에서 시작해요",
  "Gira il campo per guardarlo da un altro lato": "코트를 돌려 다른 쪽에서 보기",
  "Gira a sinistra": "왼쪽으로 돌리기",
  "Gira a destra": "오른쪽으로 돌리기",
  "Torna di fronte": "정면 보기로 돌아가기",
  "Spostando una giocatrice, si sposta anche nelle fasi dopo dove non l'hai ancora mossa": "선수를 옮기면 아직 움직이지 않은 이후 단계에서도 함께 옮겨져요",
  "Azioni": "동작",
  "Sposta giocatrici e palla (Esc)": "선수와 공 이동 (Esc)",
  "Taglio: trascina la giocatrice dove taglia": "컷: 선수를 컷할 위치로 드래그",
  "Palleggio: trascina chi ha la palla": "드리블: 공을 가진 선수를 드래그",
  "Blocco: trascina chi va a bloccare, oppure clicca chi blocca da ferma": "스크린: 스크리너를 드래그하거나, 제자리에서 스크린을 거는 선수를 클릭",
  "Passaggio: clicca chi riceve la palla (più clic = più passaggi)": "패스: 공을 받을 선수를 클릭 (여러 번 클릭 = 여러 번 패스)",
  "Palla: clic su un numero per cerchiarlo (ha la palla)": "공: 번호를 클릭해 동그라미 표시 (공을 가진 선수)",
  "Tiro: clicca chi tira": "슛: 슛하는 선수를 클릭",
  "Gomma: clic su una giocatrice per togliere le sue azioni in questo tempo": "지우개: 선수를 클릭해 이 단계의 동작 삭제",
  "Trascina sul campo per disegnare una zona": "코트에서 드래그해 구역 그리기",
  "Unisci giocatrici con una linea": "선수를 선으로 연결",
  "Evidenzia una o più giocatrici": "선수 한 명 이상 강조",
  "Scritta sul campo o sopra una giocatrice": "코트 위 또는 선수 위에 텍스트",
  "Distanza in metri": "거리 (미터)",
  "Aggiungi sul campo": "코트에 추가",
  "Annulla (⌘Z)": "실행 취소 (⌘Z)",
  "n.": "번호",
  "Numero o sigla (es. 4, X2)": "번호 또는 표시 (예: 4, X2)",
  "All'inizio di questo tempo la palla ce l'ha lei": "이 단계 시작 시 이 선수가 공을 가지고 있어요",
  "Etichetta (es. Lato debole)": "라벨 (예: 위크 사이드)",
  "Testo": "텍스트",
  "Nota (es. distanza fra le linee)": "메모 (예: 선 사이 간격)",
  "Titolo (es. Pick and roll centrale)": "제목 (예: 가운데 픽앤롤)",
  "Cosa guardare in questa fase": "이 단계에서 볼 포인트",
  "Descrizione": "설명",
  "Note": "메모",
  "Partenza": "시작",
  "fase {a} → {b}": "단계 {a} → {b}",
  "fase {n} di {tot}": "단계 {n}/{tot}",
  "Attenzione:": "참고:",
  "✔ Fine tratto": "✔ 선 완료",
  "tempo {n}": "단계 {n}",
  "Esc per Sposta": "Esc: 이동",
  "<strong>Aggiungi:</strong> clicca sul campo per mettere {cosa}, anche più volte · Esc o Fine per smettere": "<strong>추가:</strong> 코트를 클릭해 {cosa} 배치, 원하는 만큼 여러 번 · Esc 또는 완료로 종료",
  "<strong>Linea:</strong> clicca le giocatrici da unire, nell'ordine · clic sulla prima per chiudere · Invio per finire": "<strong>선:</strong> 연결할 선수를 순서대로 클릭 · 첫 번째 선수를 클릭하면 닫힘 · Enter로 완료",
  "<strong>Evidenzia:</strong> clicca una o più giocatrici (di nuovo per toglierla) · Invio per finire": "<strong>강조:</strong> 선수를 한 명 이상 클릭 (다시 클릭하면 해제) · Enter로 완료",
  "Ha un cartello prima": "앞에 타이틀 카드가 있음",
  "Doppio clic per cambiare nome": "더블클릭해 이름 변경",
  "Nome della fase": "단계 이름",
  "es. Blocco del 5 per l'1": "예: 5번이 1번에게 스크린",
  "elimina la fase": "단계 삭제",
  "Tempo {n}": "단계 {n}",
  "Primo passaggio": "첫 패스",
  "Cartello prima della fase {n}": "단계 {n} 앞의 타이틀 카드",
  "Oggetto": "오브젝트",
  "Togli i passaggi intermedi ({n})": "중간 패스 삭제 ({n})",
  "Cambiando campo il gioco riparte dalla posizione di partenza: le fasi disegnate finora si perdono.": "코트를 바꾸면 플레이가 시작 위치부터 다시 시작돼요: 지금까지 그린 단계는 사라져요.",
  "Cambia campo": "코트 변경",
  "■ Ferma": "■ 정지",
  "Questo browser non riesce a creare il video. Prova con Chrome o con Safari aggiornato.": "이 컴퓨터에서는 영상을 만들 수 없어요. 앱을 업데이트해 보세요.",
  "Gioco": "플레이",
  "Preparo il video… {p}%": "영상 만드는 중… {p}%",
  "video pronto: controlla i download": "영상 준비 완료: 다운로드 폴더를 확인하세요",
  "Il video non è riuscito: ": "영상을 만들지 못했어요: ",
  "Chiudere senza salvare? Le modifiche a questo gioco si perdono.": "저장하지 않고 닫을까요? 이 플레이의 변경 사항이 사라져요.",
  "Chiudi senza salvare": "저장하지 않고 닫기",
  "Dai un nome al gioco prima di salvare.": "저장하기 전에 플레이 이름을 입력하세요.",
  "Salvo…": "저장 중…",
  "Non sono riuscito a salvare: ": "저장하지 못했어요: ",
  "▶ Anima": "▶ 애니메이션",
  "motore VDM": "VDM 엔진",
  "↺ Di nuovo": "↺ 다시",
  "Conferma": "확인",
  "Servono almeno due fasi per fare un video.": "영상을 만들려면 최소 두 단계가 필요해요.",
  "Questo computer non riesce a creare video H.264.": "이 컴퓨터에서는 H.264 영상을 만들 수 없어요.",
  "Questo computer non riesce a fare il video con il campo inclinato (WebGL non disponibile).": "이 컴퓨터에서는 기울어진 코트로 영상을 만들 수 없어요 (WebGL 사용 불가).",
  "Fase {n} di {tot}": "단계 {n}/{tot}",
  "<strong>Taglio:</strong> clic sulla giocatrice, poi clic sul percorso (i punti in mezzo fanno la curva) · doppio clic per finire": "<strong>컷:</strong> 선수를 클릭한 다음 경로를 따라 클릭 (중간 점이 곡선을 만들어요) · 더블클릭으로 완료",
  "<strong>Palleggio:</strong> clic sul numero cerchiato, poi clic sul percorso · doppio clic per finire": "<strong>드리블:</strong> 동그라미 친 번호를 클릭한 다음 경로를 따라 클릭 · 더블클릭으로 완료",
  "<strong>Blocco:</strong> clic sulla giocatrice, poi dove va a bloccare · doppio clic per finire · doppio clic sul numero = blocco da ferma · dopo il blocco, Taglio sulla stessa giocatrice = si butta dentro o si apre": "<strong>스크린:</strong> 선수를 클릭한 다음 스크린 걸 위치를 클릭 · 더블클릭으로 완료 · 번호를 더블클릭 = 제자리 스크린 · 스크린 후 같은 선수에게 컷 = 롤 또는 팝",
  "<strong>Gomma:</strong> clic su una giocatrice per togliere le sue azioni in questo tempo": "<strong>지우개:</strong> 선수를 클릭해 이 단계의 동작 삭제",
  "<strong>Passaggio:</strong> clic sul numero cerchiato, poi clic su chi riceve": "<strong>패스:</strong> 동그라미 친 번호를 클릭한 다음 받을 선수를 클릭",
  "<strong>Tiro:</strong> clicca chi tira": "<strong>슛:</strong> 슛하는 선수를 클릭",
  "<strong>Palla:</strong> clic su un numero: lo cerchia, all'inizio del tempo la palla ce l'ha lei": "<strong>공:</strong> 번호를 클릭해 동그라미 표시: 단계 시작 시 이 선수가 공을 가져요",
  "chi ha la palla (numero cerchiato) non blocca: palleggia o passa": "공을 가진 선수(동그라미 친 번호)는 스크린을 걸지 않아요: 드리블하거나 패스해요",
  "palleggia solo chi ha la palla (numero cerchiato): questo è diventato un taglio": "공을 가진 선수(동그라미 친 번호)만 드리블해요: 컷으로 바뀌었어요",
  "passa solo chi ha la palla: parti dal numero cerchiato": "공을 가진 선수만 패스해요: 동그라미 친 번호에서 시작하세요",
  "palleggia solo chi ha la palla (numero cerchiato): questo è un taglio": "공을 가진 선수(동그라미 친 번호)만 드리블해요: 이것은 컷이에요",
  "nessuna ha la palla: clicca una giocatrice e «Dai la palla»": "공을 가진 선수가 없어요: 선수를 클릭하고 «공 주기»를 누르세요",
  "prima disegna almeno un'azione in questo tempo": "먼저 이 단계에서 동작을 하나 이상 그리세요",
  "parti da chi ha la palla: il numero cerchiato o la fine del suo palleggio": "공을 가진 선수에서 시작하세요: 동그라미 친 번호 또는 드리블이 끝난 지점",
  "parti da una giocatrice: clic sul suo numero": "선수에서 시작하세요: 번호를 클릭",
  "Attaccante": "공격 선수",
  "Difensore": "수비 선수",
  "Cono": "콘",
  "Allenatore": "코치",
  "attaccata alla giocatrice": "선수에 붙임",
  "ferma sul campo": "코트에 고정",
  "giallo": "노랑",
  "ciano": "청록",
  "rosso": "빨강",
  "verde": "초록",
  "bianco": "흰색",
  "{n} fase": "{n}단계",
  "{n} fasi": "{n}단계",
  "video pronto: è anche fra le clip (Video)": "영상 준비 완료: 클립에도 있어요 (영상)"
 }
};

/* le scritte della sezione e delle card (le chiavi come in innesto.js) */
const SEZIONE_LINGUE = {
 es: {
  "titolo": "🎬 Playbook animado 3D",
  "vai": "🎬 Playbook animado 3D",
  "vaiTitolo": "Tus jugadas animadas, en 2D y 3D",
  "nuovo": "+ Nueva jugada animada",
  "spiega": "Las jugadas de tu Playbook, animadas: jugadoras en 3D, canasta, cortes, botes, bloqueos y pases en movimiento, y un vídeo para enviar a tu equipo. El Playbook y sus impresiones quedan como están.",
  "vuoto": "Aún no hay jugadas animadas. Crea una nueva, o abre un esquema del Playbook y pulsa «✨ Animar en 3D».",
  "anima": "✨ Animar en 3D",
  "animaTitolo": "Abre las 4 casillas de esta jugada en el Playbook animado 3D (tu dibujo no cambia)",
  "modifica": "✏️ Editar",
  "schema": "↩︎ Esquema del Playbook",
  "rifai": "🔄 Rehacer desde el esquema",
  "elimina": "🗑",
  "eliminaDomanda": "¿Eliminar la jugada animada \"{nome}\"? El esquema del Playbook se mantiene.",
  "rifaiDomanda": "¿Rehacer \"{nome}\" desde las casillas del Playbook? Los cambios hechos en la jugada animada se perderán.",
  "senzaDisegno": "Esta jugada aún no tiene jugadoras dibujadas: dibuja la primera casilla e inténtalo de nuevo.",
  "attacco": "⚡ Ataque",
  "difesa": "🛡️ Defensa",
  "senzaNome": "(sin nombre)",
  "tempi": "{n} fases",
  "daSchema": "del Playbook",
  "clipFatta": "🎥 «{nome}» ya está en tus clips (sección Video)"
 },
 fr: {
  "titolo": "🎬 Playbook animé 3D",
  "vai": "🎬 Playbook animé 3D",
  "vaiTitolo": "Tes systèmes animés, en 2D et en 3D",
  "nuovo": "+ Nouveau système animé",
  "spiega": "Les systèmes de ton Playbook, animés : joueuses en 3D, panier, coupes, dribbles, écrans et passes en mouvement, et une vidéo à envoyer à ton équipe. Le Playbook et ses impressions restent tels quels.",
  "vuoto": "Aucun système animé pour l'instant. Crées-en un nouveau, ou ouvre un schéma du Playbook et appuie sur « ✨ Animer en 3D ».",
  "anima": "✨ Animer en 3D",
  "animaTitolo": "Ouvre les 4 cases de ce système dans le Playbook animé 3D (ton dessin n'est pas modifié)",
  "modifica": "✏️ Modifier",
  "schema": "↩︎ Schéma du Playbook",
  "rifai": "🔄 Refaire depuis le schéma",
  "elimina": "🗑",
  "eliminaDomanda": "Supprimer le système animé \"{nome}\" ? Le schéma du Playbook reste.",
  "rifaiDomanda": "Refaire \"{nome}\" à partir des cases du Playbook ? Les modifications faites dans le système animé seront perdues.",
  "senzaDisegno": "Ce système n'a pas encore de joueuses dessinées : dessine la première case et réessaie.",
  "attacco": "⚡ Attaque",
  "difesa": "🛡️ Défense",
  "senzaNome": "(sans nom)",
  "tempi": "{n} étapes",
  "daSchema": "du Playbook",
  "clipFatta": "🎥 « {nome} » est maintenant dans tes séquences (section Vidéo)"
 },
 zh: {
  "titolo": "🎬 3D 动画战术板",
  "vai": "🎬 3D 动画战术板",
  "vaiTitolo": "你的动画战术，2D 和 3D",
  "nuovo": "+ 新建动画战术",
  "spiega": "让战术板里的战术动起来：3D 球员、篮筐，空切、运球、掩护和传球都在移动，还能生成视频发给球队。战术板和打印稿保持不变。",
  "vuoto": "还没有动画战术。新建一个，或打开一张战术板的战术图并点击「✨ 3D 动画」。",
  "anima": "✨ 3D 动画",
  "animaTitolo": "在 3D 动画战术板中打开这个战术的 4 个格子（原图不会改变）",
  "modifica": "✏️ 编辑",
  "schema": "↩︎ 战术板战术图",
  "rifai": "🔄 根据战术图重建",
  "elimina": "🗑",
  "eliminaDomanda": "删除动画战术“{nome}”？战术板里的战术图会保留。",
  "rifaiDomanda": "根据战术板的格子重建“{nome}”？在动画战术中做的修改将会丢失。",
  "senzaDisegno": "这个战术还没有画上球员：先画第一个格子，再试一次。",
  "attacco": "⚡ 进攻",
  "difesa": "🛡️ 防守",
  "senzaNome": "（未命名）",
  "tempi": "{n} 步",
  "daSchema": "来自战术板",
  "clipFatta": "🎥 “{nome}”已加入片段（视频板块）"
 },
 ru: {
  "titolo": "🎬 Анимированный 3D-плейбук",
  "vai": "🎬 Анимированный 3D-плейбук",
  "vaiTitolo": "Твои анимированные комбинации в 2D и 3D",
  "nuovo": "+ Новая анимированная комбинация",
  "spiega": "Комбинации из Плейбука в движении: игроки в 3D, кольцо, рывки, ведение, заслоны и передачи, а также видео для команды. Плейбук и его распечатки остаются без изменений.",
  "vuoto": "Пока нет анимированных комбинаций. Создай новую или открой схему в Плейбуке и нажми «✨ Анимировать в 3D».",
  "anima": "✨ Анимировать в 3D",
  "animaTitolo": "Открывает 4 клетки этой комбинации в Анимированном 3D-плейбуке (твой рисунок не меняется)",
  "modifica": "✏️ Редактировать",
  "schema": "↩︎ Схема в Плейбуке",
  "rifai": "🔄 Пересоздать по схеме",
  "elimina": "🗑",
  "eliminaDomanda": "Удалить анимированную комбинацию «{nome}»? Схема в Плейбуке останется.",
  "rifaiDomanda": "Пересоздать «{nome}» по клеткам Плейбука? Изменения в анимированной комбинации будут потеряны.",
  "senzaDisegno": "В этой комбинации ещё нет нарисованных игроков: нарисуй первую клетку и попробуй снова.",
  "attacco": "⚡ Атака",
  "difesa": "🛡️ Защита",
  "senzaNome": "(без названия)",
  "tempi": "Шагов: {n}",
  "daSchema": "из Плейбука",
  "clipFatta": "🎥 «{nome}» теперь среди фрагментов в разделе Видео"
 },
 de: {
  "titolo": "🎬 Animiertes 3D-Playbook",
  "vai": "🎬 Animiertes 3D-Playbook",
  "vaiTitolo": "Deine animierten Spielzüge, in 2D und 3D",
  "nuovo": "+ Neuer animierter Spielzug",
  "spiega": "Die Spielzüge aus deinem Playbook, animiert: Spielerinnen in 3D, Korb, Schnitte, Dribblings, Blocks und Pässe in Bewegung, und ein Video für dein Team. Das Playbook und seine Ausdrucke bleiben, wie sie sind.",
  "vuoto": "Noch keine animierten Spielzüge. Leg einen neuen an oder öffne ein Playbook-Diagramm und drück «✨ In 3D animieren».",
  "anima": "✨ In 3D animieren",
  "animaTitolo": "Öffnet die 4 Kästchen dieses Spielzugs im animierten 3D-Playbook (deine Zeichnung bleibt unverändert)",
  "modifica": "✏️ Bearbeiten",
  "schema": "↩︎ Playbook-Diagramm",
  "rifai": "🔄 Aus Diagramm neu erstellen",
  "elimina": "🗑",
  "eliminaDomanda": "Animierten Spielzug \"{nome}\" löschen? Das Playbook-Diagramm bleibt erhalten.",
  "rifaiDomanda": "\"{nome}\" aus den Playbook-Kästchen neu erstellen? Die Änderungen im animierten Spielzug gehen verloren.",
  "senzaDisegno": "Dieser Spielzug hat noch keine gezeichneten Spielerinnen: zeichne das erste Kästchen und versuch es nochmal.",
  "attacco": "⚡ Angriff",
  "difesa": "🛡️ Verteidigung",
  "senzaNome": "(ohne Namen)",
  "tempi": "{n} Phasen",
  "daSchema": "aus dem Playbook",
  "clipFatta": "🎥 „{nome}“ ist jetzt bei deinen Clips (Bereich Video)"
 },
 lt: {
  "titolo": "🎬 Animuota 3D žaidimų knyga",
  "vai": "🎬 Animuota 3D žaidimų knyga",
  "vaiTitolo": "Jūsų animuoti deriniai, 2D ir 3D",
  "nuovo": "+ Naujas animuotas derinys",
  "spiega": "Jūsų žaidimų knygos deriniai, animuoti: 3D žaidėjos, krepšys, kirtimai, vedimai, užstojimai ir perdavimai judesyje, ir vaizdo įrašas, kurį galite nusiųsti komandai. Žaidimų knyga ir jos spaudiniai lieka tokie, kokie yra.",
  "vuoto": "Animuotų derinių dar nėra. Sukurkite naują arba atidarykite žaidimų knygos schemą ir paspauskite «✨ Animuoti 3D».",
  "anima": "✨ Animuoti 3D",
  "animaTitolo": "Atidaro 4 šio derinio langelius animuotoje 3D žaidimų knygoje (jūsų piešinys nepakeičiamas)",
  "modifica": "✏️ Redaguoti",
  "schema": "↩︎ Žaidimų knygos schema",
  "rifai": "🔄 Atkurti iš schemos",
  "elimina": "🗑",
  "eliminaDomanda": "Ištrinti animuotą derinį \"{nome}\"? Žaidimų knygos schema lieka.",
  "rifaiDomanda": "Atkurti \"{nome}\" iš žaidimų knygos langelių? Animuotame derinyje atlikti pakeitimai bus prarasti.",
  "senzaDisegno": "Šiame derinyje dar nėra nupieštų žaidėjų: nupieškite pirmą langelį ir bandykite dar kartą.",
  "attacco": "⚡ Puolimas",
  "difesa": "🛡️ Gynyba",
  "senzaNome": "(be pavadinimo)",
  "tempi": "Žingsniai: {n}",
  "daSchema": "iš žaidimų knygos",
  "clipFatta": "🎥 «{nome}» dabar yra tarp jūsų klipų (skyrius Vaizdo įrašas)"
 },
 pl: {
  "titolo": "🎬 Animowane schematy gry 3D",
  "vai": "🎬 Animowane schematy gry 3D",
  "vaiTitolo": "Twoje animowane zagrywki w 2D i 3D",
  "nuovo": "+ Nowa animowana zagrywka",
  "spiega": "Zagrywki ze Schematów gry w ruchu: zawodniczki w 3D, kosz, ścięcia, kozłowanie, zasłony i podania, a do tego wideo do wysłania drużynie. Schematy gry i ich wydruki zostają bez zmian.",
  "vuoto": "Brak animowanych zagrywek. Utwórz nową albo otwórz schemat w Schematach gry i naciśnij «✨ Animuj w 3D».",
  "anima": "✨ Animuj w 3D",
  "animaTitolo": "Otwiera 4 pola tej zagrywki w Animowanych schematach gry 3D (Twój rysunek się nie zmienia)",
  "modifica": "✏️ Edytuj",
  "schema": "↩︎ Schemat gry",
  "rifai": "🔄 Utwórz ponownie ze schematu",
  "elimina": "🗑",
  "eliminaDomanda": "Usunąć animowaną zagrywkę «{nome}»? Schemat w Schematach gry zostaje.",
  "rifaiDomanda": "Utworzyć «{nome}» ponownie z pól schematu? Zmiany wprowadzone w animowanej zagrywce zostaną utracone.",
  "senzaDisegno": "Ta zagrywka nie ma jeszcze narysowanych zawodniczek: narysuj pierwsze pole i spróbuj ponownie.",
  "attacco": "⚡ Atak",
  "difesa": "🛡️ Obrona",
  "senzaNome": "(bez nazwy)",
  "tempi": "Kroki: {n}",
  "daSchema": "ze Schematów gry",
  "clipFatta": "🎥 «{nome}» jest już wśród klipów w sekcji Wideo"
 },
 ja: {
  "titolo": "🎬 3D アニメーションプレイブック",
  "vai": "🎬 3D アニメーションプレイブック",
  "vaiTitolo": "アニメーションプレー（2D・3D）",
  "nuovo": "+ 新しいアニメーションプレー",
  "spiega": "プレイブックのプレーをアニメーションに：3Dの選手、ゴール、カット・ドリブル・スクリーン・パスが動き、チームに送るビデオも作れます。プレイブックと印刷物はそのままです。",
  "vuoto": "アニメーションプレーはまだありません。新しく作るか、プレイブックの図を開いて「✨ 3D アニメーション」を押してください。",
  "anima": "✨ 3D アニメーション",
  "animaTitolo": "このプレーの4つのマスを 3D アニメーションプレイブックで開きます（元の図は変更されません）",
  "modifica": "✏️ 編集",
  "schema": "↩︎ プレイブックの図",
  "rifai": "🔄 図から作り直す",
  "elimina": "🗑",
  "eliminaDomanda": "アニメーションプレー「{nome}」を削除しますか？プレイブックの図は残ります。",
  "rifaiDomanda": "プレイブックのマスから「{nome}」を作り直しますか？アニメーションプレーで行った変更は失われます。",
  "senzaDisegno": "このプレーにはまだ選手が描かれていません。最初のマスを描いてから、もう一度試してください。",
  "attacco": "⚡ オフェンス",
  "difesa": "🛡️ ディフェンス",
  "senzaNome": "（名前なし）",
  "tempi": "{n} ステップ",
  "daSchema": "プレイブックから",
  "clipFatta": "🎥 「{nome}」をクリップに追加しました（ビデオ）"
 },
 pt: {
  "titolo": "🎬 Plano de Jogo animado 3D",
  "vai": "🎬 Plano de Jogo animado 3D",
  "vaiTitolo": "As suas jogadas animadas, em 2D e 3D",
  "nuovo": "+ Nova jogada animada",
  "spiega": "As jogadas do seu Plano de Jogo, animadas: jogadoras em 3D, cesto, cortes, dribles, bloqueios e passes em movimento, e um vídeo para enviar à equipa. O Plano de Jogo e as impressões ficam como estão.",
  "vuoto": "Ainda não há jogadas animadas. Crie uma nova, ou abra um esquema do Plano de Jogo e carregue em «✨ Animar em 3D».",
  "anima": "✨ Animar em 3D",
  "animaTitolo": "Abre as 4 casas desta jogada no Plano de Jogo animado 3D (o seu desenho não é alterado)",
  "modifica": "✏️ Editar",
  "schema": "↩︎ Esquema do Plano de Jogo",
  "rifai": "🔄 Refazer a partir do esquema",
  "elimina": "🗑",
  "eliminaDomanda": "Eliminar a jogada animada \"{nome}\"? O esquema do Plano de Jogo mantém-se.",
  "rifaiDomanda": "Refazer \"{nome}\" a partir das casas do Plano de Jogo? As alterações feitas na jogada animada perdem-se.",
  "senzaDisegno": "Esta jogada ainda não tem jogadoras desenhadas: desenhe a primeira casa e tente de novo.",
  "attacco": "⚡ Ataque",
  "difesa": "🛡️ Defesa",
  "senzaNome": "(sem nome)",
  "tempi": "{n} fases",
  "daSchema": "do Plano de Jogo",
  "clipFatta": "🎥 «{nome}» já está nos seus clips (secção Vídeo)"
 },
 ko: {
  "titolo": "🎬 3D 애니메이션 전술판",
  "vai": "🎬 3D 애니메이션 전술판",
  "vaiTitolo": "애니메이션 플레이, 2D와 3D로",
  "nuovo": "+ 새 애니메이션 플레이",
  "spiega": "전술판의 플레이를 애니메이션으로: 3D 선수, 골대, 컷, 드리블, 스크린, 패스가 움직이고, 팀에 보낼 영상도 만들 수 있어요. 전술판과 인쇄물은 그대로 유지돼요.",
  "vuoto": "아직 애니메이션 플레이가 없어요. 새로 만들거나, 전술판 다이어그램을 열고 «✨ 3D 애니메이션»을 누르세요.",
  "anima": "✨ 3D 애니메이션",
  "animaTitolo": "이 플레이의 4칸을 3D 애니메이션 전술판에서 열어요 (그림은 바뀌지 않아요)",
  "modifica": "✏️ 편집",
  "schema": "↩︎ 전술판 다이어그램",
  "rifai": "🔄 다이어그램에서 다시 만들기",
  "elimina": "🗑",
  "eliminaDomanda": "애니메이션 플레이 \"{nome}\"을(를) 삭제할까요? 전술판 다이어그램은 남아요.",
  "rifaiDomanda": "전술판 칸에서 \"{nome}\"을(를) 다시 만들까요? 애니메이션 플레이에서 바꾼 내용은 사라져요.",
  "senzaDisegno": "이 플레이에는 아직 그려진 선수가 없어요: 첫 번째 칸을 그린 후 다시 시도하세요.",
  "attacco": "⚡ 공격",
  "difesa": "🛡️ 수비",
  "senzaNome": "(이름 없음)",
  "tempi": "{n}단계",
  "daSchema": "전술판에서",
  "clipFatta": "🎥 «{nome}»이(가) 영상 섹션의 클립에 추가됐어요"
 }
};

return { INGLESE, ALTRE_LINGUE, SEZIONE_LINGUE };
})();
/* ---- integrazioni/vdm-basket/innesto.js ---- */
/* ---- il ponte per il VIDEO PLAYBOOK (6 ottobre 2026) ----
 * Vince: «il motore che funziona e' quello del playbook animato, non quello
 * che stai usando ora» — ma disegnato piatto, non in 3D.
 * Qui si mettono a disposizione le TRE cose che servono per muovere i
 * giocatori come li muove il Playbook animato, senza portarsi dietro il suo
 * campo: la conversione di una riga in fasi, l'interpolazione fra due fasi
 * (curve lungo le frecce, palla che anticipa, dissolvenze) e il ritmo, che
 * dice a ogni azione in quale pezzo del tempo succede.
 * Non cambia niente di quello che il motore faceva prima: aggiunge e basta. */
window.MotoreGioco = {
  convertiRiga: __vdm_integrazioni_vdm_basket_converti_js.convertiRiga,
  interpola: __vdm_src_renderer_core_animazione_js.interpola,
  ritmo: __vdm_src_renderer_sport_basket_js.ritmo,
  UNITA_PER_METRO: __vdm_src_renderer_sport_basket_js.UNITA_PER_METRO
};

const __vdm_integrazioni_vdm_basket_innesto_js = (function(){
/* Il collante con VDM Basketball Coach: il «Playbook animato 3D».
 *
 * VDM Basketball e' un programma in vendita: il suo Playbook e le sue stampe
 * non si toccano. Il motore entra da fuori, con un file suo
 * (src/renderer/vdm-motore.js) e una riga sola in index.html:
 *  - sotto il Playbook compare una sezione nuova, «Playbook animato 3D», con
 *    i giochi animati (anteprima, modifica, elimina);
 *  - in cima al Playbook un pulsante porta a quella sezione;
 *  - nell'editor di uno schema, «✨ Anima in 3D» prende le 4 caselle del
 *    gioco e le apre nel motore come gioco animato; il disegno resta com'e'.
 *
 * I giochi animati stanno accanto alle righe del Playbook: team.playbook3D
 * (o DB.scratchPlaybook3D senza squadra), con origine = id della riga da
 * cui vengono. Viaggiano da soli nel salvataggio, nel file .vdm, in
 * esporta/importa e nella cartella condivisa. La stampa non li legge. */

const { Lavagna } = __vdm_integrazioni_italbasket_lavagna_js;
const { montaAnteprima } = __vdm_integrazioni_italbasket_anteprima_js;
const { convertiRiga } = __vdm_integrazioni_vdm_basket_converti_js;
const { impostaLingua } = __vdm_src_renderer_core_lingua_js;
const { INGLESE, ALTRE_LINGUE, SEZIONE_LINGUE } = __vdm_integrazioni_vdm_basket_lingue_js;

/* la lavagna parla la lingua dell'app (le 12 dell'app; se manca una frase: inglese) */
function linguaDellApp(){
  let l = 'en';
  try { if (typeof currentLang !== 'undefined' && currentLang) l = currentLang; } catch (e) {}
  impostaLingua(l, Object.assign({en: INGLESE}, ALTRE_LINGUE));
}

/* ---------- le scritte: italiano e inglese qui, le altre lingue in lingue.js ---------- */
const SCRITTE = {
  it: {
    titolo: '🎬 Playbook animato 3D',
    vai: '🎬 Playbook animato 3D',
    vaiTitolo: 'I giochi animati, in 2D e in 3D',
    nuovo: '+ Nuovo gioco animato',
    spiega: 'I giochi del Playbook, animati: giocatrici in 3D, canestro, tagli, palleggi, blocchi e passaggi in movimento, e il video da mandare alla squadra. Il Playbook e le stampe restano come sono.',
    vuoto: 'Nessun gioco animato. Crea un gioco nuovo, oppure apri uno schema del Playbook e premi «✨ Anima in 3D».',
    anima: '✨ Anima in 3D',
    animaTitolo: 'Apre le 4 caselle di questo gioco nel Playbook animato 3D (il disegno resta com\'e\')',
    modifica: '✏️ Modifica',
    schema: '↩︎ Schema del Playbook',
    rifai: '🔄 Rifai dallo schema',
    elimina: '🗑',
    eliminaDomanda: 'Eliminare il gioco animato "{nome}"? Lo schema del Playbook resta.',
    rifaiDomanda: 'Rifare "{nome}" dalle caselle del Playbook? Le modifiche fatte nel gioco animato si perdono.',
    senzaDisegno: 'Questo gioco non ha ancora giocatrici disegnate: disegna la prima casella e riprova.',
    attacco: '⚡ Attacco', difesa: '🛡️ Difesa',
    senzaNome: '(senza nome)',
    tempi: '{n} tempi',
    daSchema: 'dal Playbook',
    clipFatta: '🎥 «{nome}» è fra le clip nella sezione Video'
  },
  en: {
    titolo: '🎬 Animated 3D Playbook',
    vai: '🎬 Animated 3D Playbook',
    vaiTitolo: 'Your animated plays, in 2D and 3D',
    nuovo: '+ New animated play',
    spiega: 'Your Playbook plays, animated: 3D players, basket, cuts, dribbles, screens and passes in motion, and a video to send to your team. The Playbook and its printouts stay as they are.',
    vuoto: 'No animated plays yet. Create a new one, or open a Playbook diagram and press «✨ Animate in 3D».',
    anima: '✨ Animate in 3D',
    animaTitolo: 'Opens the 4 boxes of this play in the Animated 3D Playbook (your drawing is not changed)',
    modifica: '✏️ Edit',
    schema: '↩︎ Playbook diagram',
    rifai: '🔄 Rebuild from diagram',
    elimina: '🗑',
    eliminaDomanda: 'Delete the animated play "{nome}"? The Playbook diagram stays.',
    rifaiDomanda: 'Rebuild "{nome}" from the Playbook boxes? Changes made in the animated play will be lost.',
    senzaDisegno: 'This play has no players drawn yet: draw the first box and try again.',
    attacco: '⚡ Offense', difesa: '🛡️ Defense',
    senzaNome: '(untitled)',
    tempi: '{n} steps',
    daSchema: 'from Playbook',
    clipFatta: '🎥 "{nome}" is now in your clips (Video section)'
  }
};
function scritta(chiave, valori){
  let lingua = 'en';
  try { if (typeof currentLang !== 'undefined' && currentLang) lingua = currentLang; } catch (e) {}
  const d = SCRITTE[lingua] || SEZIONE_LINGUE[lingua] || {};
  let s = d[chiave] || SCRITTE.en[chiave] || chiave;
  Object.keys(valori || {}).forEach(function(k){ s = s.split('{' + k + '}').join(valori[k]); });
  return s;
}
function testo(s){ const d = document.createElement('div'); d.textContent = s == null ? '' : String(s); return d.innerHTML; }

/* ---------- l'app: solo letture e il salvataggio ---------- */
function squadra(){ try { return typeof activeTeam === 'function' ? activeTeam() : null; } catch (e) { return null; } }
function giochi(crea){
  const t = squadra();
  if (t){
    if (!Array.isArray(t.playbook3D)){ if (!crea) return []; t.playbook3D = []; }
    return t.playbook3D;
  }
  if (typeof DB === 'undefined' || !DB) return [];
  if (!Array.isArray(DB.scratchPlaybook3D)){ if (!crea) return []; DB.scratchPlaybook3D = []; }
  return DB.scratchPlaybook3D;
}
function righe(){ try { return typeof activePlaybookRows === 'function' ? activePlaybookRows() : []; } catch (e) { return []; } }
function salva(){ try { if (typeof scheduleAutosave === 'function') scheduleAutosave(); } catch (e) {} }
function avvisa(msg){ try { if (typeof toast === 'function') { toast(msg); return; } } catch (e) {} alert(msg); }
function nuovoId(){ return 'pb3d_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }

/* Il video del gioco animato diventa anche una clip di VDM Basketball
 * (sezione Video / Edit Video), come un video aggiunto da fuori
 * (aggiungiClipEsterna): stessa sessione, stessa squadra, un tag che copre
 * tutto il filmato col nome del gioco. Nell'app installata il file va nella
 * cartella dei video di VDM; nel browser, nel suo archivio. */
async function salvaComeClip(blob, file){
  if (typeof vt === 'undefined' || !vt || !Array.isArray(vt.clips)) return false;
  try {
    if (typeof limite === 'function' && vt.clips.length >= limite('video')){
      if (typeof bloccoBeta === 'function' && typeof LIMITI_BETA !== 'undefined') bloccoBeta(t('beta.limitVideos', {n: LIMITI_BETA.video}));
      return false;
    }
  } catch (e) {}
  const nativo = typeof NATIVO !== 'undefined' && NATIVO;
  const team = squadra();
  sistemaSessioni();
  if (!sessioneAttiva() || sessioneAttiva().archiviata) nuovaSessione('', team ? team.id : null);
  const ses = sessioneAttiva();
  const clipId = nextId('clip'), tagId = nextId('tag');
  const clip = {
    id: clipId, name: file, url: '', percorsoDisco: '',
    teamId: team ? team.id : null, lastPosition: 0, duration: 0,
    sessionId: ses ? ses.id : null, playbook3D: true,
    tags: []
  };
  vt.clips.push(clip);
  let ok = false;
  try {
    ok = await videoBlobDbSave(clipId, blob, file);
    if (ok && nativo){
      const percorso = await window.VDM.video.percorso(clipId);
      if (percorso){ clip.percorsoDisco = percorso; clip.url = urlDaPercorso(percorso); }
      else ok = false;
    } else if (ok){
      clip.url = URL.createObjectURL(blob);
    }
    const durata = ok ? await pvDurataVideo(clip.url) : 0;
    if (!durata) ok = false;
    clip.duration = durata || 0;
    clip.tags.push({id: tagId, start: 0, end: durata, side: (document.getElementById('vlSezione') || {}).value === '1' ? 'difesa' : 'attacco',
                    label: String(file).replace(/\.[^.]+$/, ''), playerId: null, playerLabel: '', indiv: true, fx: []});
  } catch (e) { console.error('clip del gioco animato:', e); ok = false; }
  if (!ok){
    const i = vt.clips.indexOf(clip);
    if (i >= 0) vt.clips.splice(i, 1);
    return false;
  }
  salva();
  avvisa(scritta('clipFatta', {nome: String(file).replace(/\.[^.]+$/, '')}));
  return true;
}

const lavagna = Lavagna({marchio: 'VDM BASKETBALL COACH', alVideo: salvaComeClip});
const SEZIONI = function(){ return [scritta('attacco'), scritta('difesa')]; };

function apri(voce, gioco){
  linguaDellApp();
  lavagna.apri({
    nome: voce ? voce.nome || '' : '', descrizione: voce ? voce.descrizione || '' : '', note: voce ? voce.note || '' : '',
    sezioni: SEZIONI(), sezione: voce && voce.gruppo === 'difesa' ? 1 : 0, squadre: [],
    gioco: gioco || (voce && voce.gioco) || null,
    alSalva: function(r){
      const elenco = giochi(true);
      let qui = voce ? elenco.find(function(v){ return v.id === voce.id; }) : null;
      if (!qui){
        qui = {id: voce && voce.id || nuovoId(), creato: Date.now()};
        if (voce && voce.origine) qui.origine = voce.origine;
        elenco.push(qui);
      }
      /* le immagini dei tempi (r.diagrammi) non si tengono: peserebbero sul
         salvataggio, e l'anteprima si ridisegna dal gioco */
      Object.assign(qui, {nome: r.nome, descrizione: r.descrizione, note: r.note,
                          gruppo: r.sezione === 1 ? 'difesa' : 'attacco', gioco: r.gioco, modificato: Date.now()});
      voce = qui;
      salva();
      disegnaSezione();
    }
  });
}

/* dall'editor del Playbook: il gioco (riga) aperto adesso */
function animaRigaAperta(){
  let rigaId = null;
  try { rigaId = typeof pbEditingRowId !== 'undefined' ? pbEditingRowId : null; } catch (e) {}
  const riga = righe().find(function(r){ return r.id === rigaId; });
  if (!riga) return;
  const gia = giochi(false).find(function(v){ return v.origine === riga.id; });
  if (gia){ apri(gia); return; }
  linguaDellApp();
  const gioco = convertiRiga(riga);
  if (!gioco){ avvisa(scritta('senzaDisegno')); return; }
  apri({id: nuovoId(), nome: riga.nome || '', gruppo: riga.gruppo === 'difesa' ? 'difesa' : 'attacco', origine: riga.id}, gioco);
}

/* DALLA LIBRERIA DEI GIOCHI (17/12/2026, chiesto da Vince).
 * Come animaRigaAperta, ma per una riga qualunque: dall'elenco si preme ▶
 * e il gioco parte, senza prima doverlo aprire nell'editor. La riga puo'
 * essere di un'altra squadra (la libreria le mostra tutte): allora si cerca
 * in tutta la lega. Non tocca il Playbook: legge e basta. */
function animaRigaPerId(rigaId){
  let riga = righe().find(function(r){ return r.id === rigaId; });
  if (!riga){
    try {
      (DB.leagues || []).forEach(function(lg){ (lg.teams || []).forEach(function(tm){
        (tm.playbookRows || []).forEach(function(r){ if (r.id === rigaId) riga = r; });
      }); });
      (DB.scratchPlaybookRows || []).forEach(function(r){ if (r.id === rigaId) riga = r; });
    } catch (e) {}
  }
  if (!riga) return;
  const gia = giochi(false).find(function(v){ return v.origine === riga.id; });
  if (gia){ apri(gia); return; }
  linguaDellApp();
  const gioco = convertiRiga(riga);
  if (!gioco){ avvisa(scritta('senzaDisegno')); return; }
  apri({id: nuovoId(), nome: riga.nome || '', gruppo: riga.gruppo === 'difesa' ? 'difesa' : 'attacco', origine: riga.id}, gioco);
}
window.PlaybookAnimato = { animaRiga: animaRigaPerId };

function vaiAlloSchema(rigaId){
  try {
    if (typeof togglePlaybookSlotExpand === 'function'){ togglePlaybookSlotExpand(rigaId, 0); return; }
  } catch (e) { console.error(e); }
  const el = document.querySelector('.pb-row[data-row-id="' + rigaId + '"]');
  if (el) el.scrollIntoView({block: 'start'});
}

/* ---------- la sezione «Playbook animato 3D» ---------- */
function carta(){
  let c = document.getElementById('vdm3dCard');
  if (c) return c;
  const sezione = document.getElementById('playbookSection');
  const prima = sezione && sezione.querySelector(':scope > .card');
  if (!prima) return null;
  c = document.createElement('div');
  c.className = 'card vdm3d-card';
  c.id = 'vdm3dCard';
  prima.insertAdjacentElement('afterend', c);
  return c;
}

function disegnaSezione(){
  linguaDellApp();
  const c = carta();
  if (!c) return;
  const elenco = giochi(false);
  const tutte = righe();
  let html = '<div class="vdm3d-testa"><h2>' + testo(scritta('titolo')) + '</h2>' +
    '<button class="btn small primary vdm3d-nuovo" type="button">' + testo(scritta('nuovo')) + '</button></div>' +
    '<div class="diagram-hint vdm3d-spiega">' + testo(scritta('spiega')) + '</div>';
  if (!elenco.length){
    html += '<div class="vdm3d-vuoto">' + testo(scritta('vuoto')) + '</div>';
  } else {
    html += '<div class="vdm3d-griglia">' + elenco.map(function(v){
      const riga = v.origine ? tutte.find(function(r){ return r.id === v.origine; }) : null;
      const n = v.gioco && v.gioco.fasi ? v.gioco.fasi.length : 0;
      return '<div class="vdm3d-gioco" data-id="' + testo(v.id) + '">' +
        '<div class="vdm3d-nome"><span class="vdm3d-tag vdm3d-' + (v.gruppo === 'difesa' ? 'dif' : 'att') + '">' +
          testo(scritta(v.gruppo === 'difesa' ? 'difesa' : 'attacco')) + '</span> <b>' + testo(v.nome || scritta('senzaNome')) + '</b>' +
          ' <span class="vdm3d-info">' + testo(scritta('tempi', {n: n})) + (riga ? ' · ' + testo(scritta('daSchema')) : '') + '</span></div>' +
        '<div class="vdm3d-anteprima"></div>' +
        '<div class="vdm3d-bottoni">' +
          '<button class="btn small" type="button" data-fai="modifica">' + testo(scritta('modifica')) + '</button>' +
          (riga ? '<button class="btn small" type="button" data-fai="schema">' + testo(scritta('schema')) + '</button>' +
                  '<button class="btn small" type="button" data-fai="rifai">' + testo(scritta('rifai')) + '</button>' : '') +
          '<button class="btn small danger" type="button" data-fai="elimina" title="' + testo(scritta('elimina')) + '">' + testo(scritta('elimina')) + '</button>' +
        '</div></div>';
    }).join('') + '</div>';
  }
  c.innerHTML = html;
  c.querySelector('.vdm3d-nuovo').onclick = function(){ apri(null, null); };
  c.querySelectorAll('.vdm3d-gioco').forEach(function(box){
    const v = elenco.find(function(x){ return x.id === box.dataset.id; });
    if (!v) return;
    try { montaAnteprima(box.querySelector('.vdm3d-anteprima'), v.gioco); } catch (e) { console.error(e); }
    box.querySelectorAll('[data-fai]').forEach(function(b){
      b.onclick = function(){
        const fai = b.dataset.fai;
        if (fai === 'modifica') apri(v);
        else if (fai === 'schema') vaiAlloSchema(v.origine);
        else if (fai === 'rifai'){
          const riga = righe().find(function(r){ return r.id === v.origine; });
          const gioco = riga ? convertiRiga(riga) : null;
          if (!gioco){ avvisa(scritta('senzaDisegno')); return; }
          if (!confirm(scritta('rifaiDomanda', {nome: v.nome || scritta('senzaNome')}))) return;
          if (v.gioco && v.gioco.vista) gioco.vista = v.gioco.vista;
          apri(v, gioco);
        } else if (fai === 'elimina'){
          if (!confirm(scritta('eliminaDomanda', {nome: v.nome || scritta('senzaNome')}))) return;
          const lista = giochi(false);
          const i = lista.indexOf(v);
          if (i >= 0) lista.splice(i, 1);
          salva();
          disegnaSezione();
        }
      };
    });
  });
}

/* ---------- i due pulsanti nel Playbook ---------- */
function pulsanti(){
  const sezione = document.getElementById('playbookSection');
  if (!sezione) return;
  if (!document.getElementById('vdm3dVai')){
    const stampa = sezione.querySelector('button[onclick="printPlaybookSheet()"]');
    if (stampa){
      const b = document.createElement('button');
      b.id = 'vdm3dVai'; b.type = 'button'; b.className = 'btn small vdm3d-vai';
      b.onclick = function(){ const c = carta(); if (c) c.scrollIntoView({block: 'start', behavior: 'smooth'}); };
      stampa.insertAdjacentElement('afterend', b);
    }
  }
  const vai = document.getElementById('vdm3dVai');
  if (vai){ vai.textContent = scritta('vai'); vai.title = scritta('vaiTitolo'); }
  if (!document.getElementById('vdm3dAnima')){
    const testa = document.querySelector('#pbEditorPanel .pb-editor-head');
    const chiudi = testa && testa.querySelector('button[onclick="collapsePlaybookEditor()"]');
    if (testa){
      const b = document.createElement('button');
      b.id = 'vdm3dAnima'; b.type = 'button'; b.className = 'btn small vdm3d-anima';
      b.onclick = animaRigaAperta;
      if (chiudi) chiudi.insertAdjacentElement('beforebegin', b); else testa.appendChild(b);
    }
  }
  const anima = document.getElementById('vdm3dAnima');
  if (anima){ anima.textContent = scritta('anima'); anima.title = scritta('animaTitolo'); }
}

function aggiorna(){
  try { pulsanti(); disegnaSezione(); } catch (e) { console.error('Playbook animato 3D:', e); }
}

/* il Playbook si ridisegna quando cambia (squadra, righe, lingua): la sezione
   3D va dietro, dopo di lui e senza toccarlo */
function agganciaRidisegno(){
  const originale = window.renderPlaybookSection;
  if (typeof originale !== 'function' || originale.__vdm3d) return;
  const avvolta = function(){
    const r = originale.apply(this, arguments);
    aggiorna();
    return r;
  };
  avvolta.__vdm3d = true;
  window.renderPlaybookSection = avvolta;
}

function avvio(){
  agganciaRidisegno();
  aggiorna();
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', avvio);
else avvio();

return {  };
})();
})();
