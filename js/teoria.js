/* Kuatriaden teoria / Teoría de las cuatríadas */
(function () {
  'use strict';
  const { LETTERS, TYPES, CHORDS } = window.Akordeak, G = window.Glifoak;
  const $ = id => document.getElementById(id);
  const acc = a => a ? `<span class="acc">${a > 0 ? '♯' : '♭'}</span>` : '';
  // {Sol♯} motako testua notekin / texto con alteraciones
  const mus = s => s.replace(/(?:Do|Re|Mi|Fa|Sol|La|Si)[♯♭]?(?:–(?:Do|Re|Mi|Fa|Sol|La|Si)[♯♭]?)+/g, c => `<span class="nw">${c}</span>`).replace(/[♯♭]/g, c => `<span class="acc">${c}</span>`);

  /* ================= Testuak / Textos ================= */
  const T = {
    eu: {
      title: 'Kuatriadak harmonia tonalean',
      buildTitle: 'Nola eraikitzen dira?',
      build1: 'Kuatriada bat lau notako akordea da, hirudunka eraikia: oinarrizko notaren gainean hiru hirudun jartzen dira, bata bestearen gainean. Hirudun horiek maiorrak ala minorrak izan, akorde mota bat edo beste sortzen da.',
      build2: 'Beste modu honetan ere uler daiteke: triada bat da, eta zazpidun bat gehitzen zaio. Triadak (maiorra, minorra edo gutxitua) eta zazpidunak (maiorra, minorra edo gutxitua) ematen diote izena akordeari.',
      buildKey: 'Ezkerrean, triada eta zazpiduna. Eskuinean, hirudunak: 3M = hirudun maiorra, 3m = hirudun minorra.',
      tri: { M: 'Triada maiorra', m: 'Triada minorra', dim: 'Triada gutxitua' }, sev: { '7m': 'zazpidun minorra', '7M': 'zazpidun maiorra', '7dim': 'zazpidun gutxitua' },
      labTitle: 'Akordeak eta alderanzketak', root: 'Aukeratu oinarrizko nota', type: 'Aukeratu kuatriada', inv: 'Aukeratu alderanzketa',
      invs: ['Oinarrizko egoera', '1. alderanzketa', '2. alderanzketa', '3. alderanzketa'], play: 'Entzun',
      rootMark: 'Oinarrizko nota', members: '1, 3, 5, 7 = oinarrizkoa, hiruduna, bostduna, zazpiduna',
      swap: (a, b) => `${a} idazteko alterazio bikoitzak beharko lirateke. Horregatik, soinu bera duen ${b} agertzen da.`,
      altStaff: 'Akordea pentagraman', altKbd: 'Akordea teklatuan',
      funTitle: 'Ze funtzio izan ohi dute?',
      funLead: 'Taula honetan kuatriada bakoitzaren funtzio ohikoenak agertzen dira, baina ez dira bete ditzaketen bakarrak. Harmonia tonal funtzional klasikoaren testuingurura mugatuko gara.',
      funKey: 'T, S, D = tonika, subdominantea, dominantea. Letra larriz, akorde maiorrak; letra xehez, minorrak.',
      heads: ['Akordea', 'Funtzio nagusia', 'Beste funtzio batzuk', 'Adibideak'],
      rows: {
        '7': ['Zazpidun dominanteko akordea', '', ['Sistema osoko kuatriadarik garrantzitsuena da. Bere funtzio nagusia <b>dominantea</b> da: tonikara ebazteko tentsioa sortzen du.'],
          ['Modo minorrean, <b>subdominante maiorra</b> izan daiteke (S), eskala minor melodikotik datorrena.', 'Enarmonizatuz gero, <b>alemaniar seiduneko akorde</b> bihur daiteke.', 'Bostdunen zirkuluan, modo minorreko DVII ere mota honetakoa da.'],
          ['Do maiorra, D: Sol–Si–Re–Fa', 'La minorra, S: Re–Fa♯–La–Do', 'Enarmonia: Sol–Si–Re–Fa Do-ren dominantea da; Sol–Si–Re–Mi♯, berriz, Si maiorraren edo Si minorraren alemaniar seiduna.']],
        maj7: ['Zazpidun maiorreko akordea', '', ['Ez da oso ohikoa harmonia mota honetan. Gradu maiorretan agertu ohi da: <b>T</b> edo <b>S</b> modo maiorrean, eta <b>TIII</b> edo <b>SVI</b> modo minorrean.', 'Kuatriada gisa, bostdunen zirkulu batean agertu ohi da.'],
          ['—'],
          ['Do maiorra, T: Do–Mi–Sol–Si', 'Do maiorra, S: Fa–La–Do–Mi', 'La minorra, SVI: Fa–La–Do–Mi']],
        m7: ['Zazpidun minorreko akordea', '', ['Gradu minorren zazpiduna izan ohi da. Guztien artean ohikoena modo maiorreko bigarren gradua da, <b>sII</b>, eta gehienetan lehen alderanzketan agertzen da (<span class="fb" role="img" aria-label="6 5"><span>6</span><span>5</span></span>).'],
          ['Modo maiorrean, <b>dIII</b> eta <b>tVI</b>. Modo minorrean, <b>t</b> eta <b>s</b>.', 'Hedaduraz, <b>subdominante sekundarioa</b> ere bada, gradu maior baterantz <span class="nw">(sII D<span class="fb" role="img" aria-label="7 +"><span>7</span><span>+</span></span>) →</span> egiten denean.'],
          ['Do maiorra, sII: Re–Fa–La–Do', 'Alderanzketan, <span class="fb" role="img" aria-label="6 5"><span>6</span><span>5</span></span>: Fa–La–Do–Re', '<span class="nw">(sII D<span class="fb" role="img" aria-label="7 +"><span>7</span><span>+</span></span>) →</span> Fa maiorra: Sol–Si♭–Re–Fa, Do–Mi–Sol–Si♭']],
        m7b5: ['Zazpidun sentsibleko akordea', 'edo erdigutxitua', ['Bi funtzio ditu ohikoenak: modo maiorreko <b>sentsiblea</b> eta modo minorreko <b>bigarren gradua</b>.'],
          ['Hedaduraz, akorde sekundario gisa: gradu maior baten <b>sentsiblea</b> edo gradu minor baten <b>bigarrena</b>.'],
          ['Do maiorreko sentsiblea eta La minorreko bigarrena: Si–Re–Fa–La', 'Sol maiorraren sentsiblea: Fa♯–La–Do–Mi', 'Re minorraren bigarrena: Mi–Sol–Si♭–Re']],
        dim7: ['Zazpidun gutxituko akordea', 'edo akorde gutxitua', ['<b>Sentsiblea</b> izan daiteke bi modoetan eta, hedaduraz, edozein gradutako sentsiblea.'],
          ['Bigarren aukera gisa, <b>supertonika</b> edo <b>superdominante goratuak</b>.'],
          ['La minorraren sentsiblea: Sol♯–Si–Re–Fa', 'Do maiorra, supertonika goratua: Re♯–Fa♯–La–Do', 'Do maiorra, superdominante goratua: La♯–Do♯–Mi–Sol']]
      },
      enh: '<b>Hiru akorde besterik ez.</b> Lau notak distantzia berera daudenez, enarmonizatzean mota honetako hiru akorde bakarrik aurkitzen ditugu. Adibidez, Si–Re–Mi♯–Sol♯ lau modutan idatz daiteke: teklak beti berdinak dira, baina sentsiblea aldatzen da, eta harekin batera helmuga.',
      leads: (a, b) => `<b>${a}</b> sentsible<br>→ ${b}`
    },
    es: {
      title: 'Las cuatríadas en la armonía tonal',
      buildTitle: '¿Cómo se construyen?',
      build1: 'Una cuatríada es un acorde de cuatro notas construido por terceras: sobre la fundamental se colocan tres terceras, una encima de otra. Según sean mayores o menores, resulta un tipo de acorde u otro.',
      build2: 'También se puede entender de otra manera: es una tríada a la que se añade una séptima. La tríada (mayor, menor o disminuida) y la séptima (mayor, menor o disminuida) son las que dan nombre al acorde.',
      buildKey: 'A la izquierda, la tríada y la séptima. A la derecha, las terceras: 3M = tercera mayor, 3m = tercera menor.',
      tri: { M: 'Tríada mayor', m: 'Tríada menor', dim: 'Tríada disminuida' }, sev: { '7m': 'séptima menor', '7M': 'séptima mayor', '7dim': 'séptima disminuida' },
      labTitle: 'Los acordes y sus inversiones', root: 'Elige la fundamental', type: 'Elige la cuatríada', inv: 'Elige la inversión',
      invs: ['Estado fundamental', '1.ª inversión', '2.ª inversión', '3.ª inversión'], play: 'Escuchar',
      rootMark: 'Fundamental', members: '1, 3, 5, 7 = fundamental, tercera, quinta, séptima',
      swap: (a, b) => `${a} necesitaría dobles alteraciones. Por eso aparece ${b}, que suena igual.`,
      altStaff: 'Acorde en el pentagrama', altKbd: 'Acorde en el teclado',
      funTitle: '¿Qué función suelen tener?',
      funLead: 'Esta tabla recoge las funciones más comunes de cada cuatríada, pero no son las únicas que pueden desempeñar. Nos circunscribimos al contexto de la armonía tonal funcional clásica.',
      funKey: 'T, S, D = tónica, subdominante, dominante. En mayúscula, los acordes mayores; en minúscula, los menores.',
      heads: ['Acorde', 'Función principal', 'Otras funciones', 'Ejemplos'],
      rows: {
        '7': ['Acorde de séptima de dominante', '', ['Es la cuatríada más importante del sistema. Su función principal es la de <b>dominante</b>: crea la tensión que resuelve en la tónica.'],
          ['En el modo menor puede ser una <b>subdominante mayor</b> (S), que viene de la escala menor melódica.', 'Si se enarmoniza, puede ser un acorde de <b>sexta alemana</b>.', 'En el círculo de quintas, el DVII del modo menor también es de este tipo.'],
          ['Do mayor, D: Sol–Si–Re–Fa', 'La menor, S: Re–Fa♯–La–Do', 'Enarmonía: Sol–Si–Re–Fa es la dominante de Do; Sol–Si–Re–Mi♯, en cambio, es la sexta alemana de Si mayor o Si menor.']],
        maj7: ['Acorde de séptima mayor', '', ['No es muy común en este tipo de armonía. Suele ser propio de los grados mayores: <b>T</b> o <b>S</b> en el modo mayor, y <b>TIII</b> o <b>SVI</b> en el modo menor.', 'Suele aparecer como cuatríada cuando forma parte de un círculo de quintas.'],
          ['—'],
          ['Do mayor, T: Do–Mi–Sol–Si', 'Do mayor, S: Fa–La–Do–Mi', 'La menor, SVI: Fa–La–Do–Mi']],
        m7: ['Acorde menor con séptima menor', '', ['Suele aparecer como séptima de los grados menores. El más común de todos es el segundo grado del modo mayor, <b>sII</b>, que se encuentra sobre todo en primera inversión (<span class="fb" role="img" aria-label="6 5"><span>6</span><span>5</span></span>).'],
          ['En el modo mayor, <b>dIII</b> y <b>tVI</b>. En el modo menor, <b>t</b> y <b>s</b>.', 'Por extensión, también aparece como <b>subdominante secundaria</b> al hacer <span class="nw">(sII D<span class="fb" role="img" aria-label="7 +"><span>7</span><span>+</span></span>) →</span> hacia un grado mayor.'],
          ['Do mayor, sII: Re–Fa–La–Do', 'En inversión, <span class="fb" role="img" aria-label="6 5"><span>6</span><span>5</span></span>: Fa–La–Do–Re', '<span class="nw">(sII D<span class="fb" role="img" aria-label="7 +"><span>7</span><span>+</span></span>) →</span> Fa mayor: Sol–Si♭–Re–Fa, Do–Mi–Sol–Si♭']],
        m7b5: ['Acorde de séptima de sensible', 'o semidisminuido', ['Sus dos funciones más comunes son <b>sensible</b> del modo mayor y <b>segundo grado</b> del modo menor.'],
          ['Por extensión, como acorde secundario: <b>sensible</b> de un grado mayor o <b>segundo</b> de un grado menor.'],
          ['Sensible de Do mayor y segundo de La menor: Si–Re–Fa–La', 'Sensible de Sol mayor: Fa♯–La–Do–Mi', 'Segundo de Re menor: Mi–Sol–Si♭–Re']],
        dim7: ['Acorde de séptima disminuida', 'o disminuido', ['Puede ser <b>sensible</b> en ambos modos y, por extensión, sensible de cualquier grado.'],
          ['Como segunda opción, <b>supertónica</b> o <b>superdominante elevadas</b>.'],
          ['Sensible de La menor: Sol♯–Si–Re–Fa', 'Do mayor, supertónica elevada: Re♯–Fa♯–La–Do', 'Do mayor, superdominante elevada: La♯–Do♯–Mi–Sol']]
      },
      enh: '<b>Solo hay tres.</b> Como sus cuatro notas están a la misma distancia, al enarmonizar solo encontramos tres acordes de este tipo. Por ejemplo, Si–Re–Mi♯–Sol♯ se puede escribir de cuatro maneras: las teclas son siempre las mismas, pero cambia la sensible y, con ella, el destino.',
      leads: (a, b) => `<b>${a}</b> sensible<br>→ ${b}`
    }
  };
  const load = (k, d) => { try { return localStorage.getItem('kuatriaden-teoria-' + k) || d; } catch (e) { return d; } };
  const save = (k, v) => { try { localStorage.setItem('kuatriaden-teoria-' + k, v); } catch (e) {} };
  let lang = load('lang', 'eu') === 'es' ? 'es' : 'eu';
  const t = k => T[lang][k];

  /* ================= Zifratuak / Cifrados ================= */
  const TRI = '<svg viewBox="0 0 22 20" aria-hidden="true"><path d="M11 2.5 20 18H2z" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linejoin="round"/></svg>';
  const HALF = '<svg viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="11" r="7.5" fill="none" stroke="currentColor" stroke-width="2.7"/><path d="M3 19 19 3" stroke="currentColor" stroke-width="2.7" stroke-linecap="round"/></svg>';
  const DEG = '<svg class="deg" viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="4.3" fill="none" stroke="currentColor" stroke-width="2.2"/></svg>';
  const SYM = { '7': '7', maj7: TRI, m7: '−7', m7b5: HALF, dim7: DEG + '7' }, LABEL = { '7': '7', maj7: 'Maj7', m7: 'm7', m7b5: 'm7♭5', dim7: 'dim7' };
  const sym = id => `<span class="sym" role="img" aria-label="${LABEL[id]}">${SYM[id]}</span>`;
  const typeOf = id => TYPES.find(x => x.id === id);
  const FIG = [['7'], ['6', '5'], ['4', '3'], ['2']];

  /* ================= Egoera / Estado ================= */
  const NAT = [0, 2, 4, 5, 7, 9, 11], ROLE = [1, 3, 5, 7];
  const find = (l, a, ty) => CHORDS.find(c => c.letter === l && c.acc === a && c.type === ty);
  const midiOf = n => 60 + 12 * Math.floor(n.step / 7) + NAT[((n.step % 7) + 7) % 7] + n.acc;
  let cur = find(0, 0, '7'), inv = 0, swapped = null;
  function voiced(c, i) {   // baxua Si3 eta La4 artean / bajo entre Si3 y La4
    const v = c.notes.map((n, k) => ({ step: n.step + (k < i ? 7 : 0), acc: n.acc, role: ROLE[k] }));
    v.sort((a, b) => a.step - b.step);
    while (v[0].step > 5) v.forEach(n => { n.step -= 7; });
    while (v[0].step < -1) v.forEach(n => { n.step += 7; });
    return v;
  }
  const nm = n => LETTERS[((n.step % 7) + 7) % 7] + acc(n.acc);

  /* ================= Pentagrama ================= */
  function staff(notes, full) {
    const S = 10, yb = 80, INK = '#261e16', RED = '#a23f27', x0 = 92, HW = 16.9, W = full ? 210 : 132, y = p => yb - p * S / 2;
    const ps = notes.map(n => n.step - 2), lo = Math.min(...ps), hi = Math.max(...ps);
    let o = '', hd = '';
    for (let i = 0; i < 5; i++) o += `<path d="M4 ${yb - i * S}H${full ? x0 + 2 * HW + 10 : W - 4}" stroke="${INK}" stroke-width="1.1"/>`;
    o += `<path transform="translate(8 ${y(2)})" d="${G.clef}" fill="${INK}"/>`;
    const off = []; ps.forEach((p, i) => { off[i] = i && p - ps[i - 1] === 1 && !off[i - 1] ? HW - 1 : 0; });
    for (let q = -2; q >= lo; q -= 2) o += `<path d="M${x0 - 4} ${y(q)}h${HW + 8 + (off.some((f, i) => f && ps[i] <= q) ? HW : 0)}" stroke="${INK}" stroke-width="1.5"/>`;
    for (let q = 10; q <= hi; q += 2) o += `<path d="M${x0 - 4} ${y(q)}h${HW + 8}" stroke="${INK}" stroke-width="1.5"/>`;
    const cols = [];
    [3, 0, 2, 1].forEach(i => {
      const a = notes[i].acc; if (!a) return;
      let k = cols.findIndex(c => c.every(q => Math.abs(q - ps[i]) >= 6)); if (k < 0) { cols.push([]); k = cols.length - 1; }
      cols[k].push(ps[i]);
      hd += `<path transform="translate(${x0 - 4 - k * 11.5 - (a > 0 ? 10 : 9)} ${y(ps[i])})" d="${a > 0 ? G.sharp : G.flat}" fill="${notes[i].role === 1 ? RED : INK}"/>`;
    });
    notes.forEach((n, i) => { hd += `<path transform="translate(${x0 + off[i]} ${y(ps[i])})" d="${G.whole}" fill="${n.role === 1 ? RED : INK}"/>`; });
    if (full) {   // etiketak, elkar zapaldu gabe / etiquetas sin pisarse
      const ly = ps.map(y); for (let i = 1; i < 4; i++) ly[i] = Math.min(ly[i], ly[i - 1] - 12.5);
      const sh = (ps.reduce((a, p) => a + y(p), 0) - ly.reduce((a, b) => a + b, 0)) / 4;
      notes.forEach((n, i) => {
        const yy = ly[i] + sh, c = n.role === 1 ? RED : INK, pl = LETTERS[((n.step % 7) + 7) % 7] + (n.acc ? `<tspan dy="-4" style="font-family:Alterazioak">${n.acc > 0 ? '♯' : '♭'}</tspan>` : '');
        o += `<path d="M${x0 + HW + off[i] + 3} ${y(ps[i])}L${x0 + 2 * HW + 22} ${yy}" stroke="#a89a86" stroke-width=".8"/>`;
        hd += `<text x="${x0 + 2 * HW + 25}" y="${yy + 4}" style="fill:${c}">${n.role} · ${pl}</text>`;
      });
      FIG[inv].forEach((f, i) => { hd += `<text class="fig" x="${x0 + HW / 2}" y="${yb + 44 + i * 14}">${f}</text>`; });
    }
    return `<svg class="staff" viewBox="0 ${full ? 18 : 10} ${W} ${full ? 122 : 100}" role="img" aria-label="${t('altStaff')}">${o}${hd}</svg>`;
  }

  /* ================= Teklatua / Teclado ================= */
  const LO = 57, HI = 83, isBlack = m => [1, 3, 6, 8, 10].includes(m % 12);
  function keyboard(notes) {
    const on = new Map(notes.map(n => [midiOf(n), n.role])), ww = 30, h = 120; let x = 0, w = '', b = '';
    for (let m = LO; m <= HI; m++) {
      const r = on.get(m), col = r === 1 ? '#a23f27' : '#c48a2c', txt = (cx, cy) => r ? `<text x="${cx}" y="${cy}" ${r === 1 ? 'style="fill:#fff"' : ''}>${r}</text>` : '';
      if (isBlack(m)) b += `<rect x="${x - 9.5}" y="1" width="19" height="74" rx="3" fill="${r ? col : '#261e16'}" stroke="#261e16" stroke-width="1.5"/>${txt(x, 66)}`;
      else { w += `<rect x="${x + 1}" y="1" width="${ww}" height="${h}" rx="4" fill="${r ? col : '#fff'}" stroke="#261e16" stroke-width="1.5"/>${txt(x + 1 + ww / 2, 110)}`; x += ww; }
    }
    return `<svg viewBox="0 0 ${x + 2} ${h + 2}" role="img" aria-label="${t('altKbd')}">${w}${b}</svg>`;
  }

  /* ================= Soinua / Sonido ================= */
  let ac = null, wave, out, bus = null;
  function piano(midi, t0, dur, vol) {
    const f = 440 * Math.pow(2, (midi - 69) / 12), g = ac.createGain(), lp = ac.createBiquadFilter();
    lp.type = 'lowpass'; lp.frequency.setValueAtTime(f * 7, t0); lp.frequency.exponentialRampToValueAtTime(f * 2, t0 + dur * .7);
    g.gain.setValueAtTime(.0001, t0); g.gain.linearRampToValueAtTime(vol, t0 + .008); g.gain.exponentialRampToValueAtTime(vol * .4, t0 + .35); g.gain.exponentialRampToValueAtTime(.0001, t0 + dur);
    lp.connect(g); g.connect(bus);
    [-2, 2].forEach(d => { const o = ac.createOscillator(); o.setPeriodicWave(wave); o.frequency.value = f; o.detune.value = d; o.connect(lp); o.start(t0); o.stop(t0 + dur + .05); });
  }
  function hush() { if (bus) { bus.gain.setTargetAtTime(0, ac.currentTime, .03); bus = null; } }
  function play() {   // notaz nota eta gero batera / nota a nota y luego a la vez
    try {
      if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); wave = ac.createPeriodicWave(new Float32Array(9), new Float32Array([0, 1, .5, .28, .16, .1, .06, .04, .02])); out = ac.createDynamicsCompressor(); out.connect(ac.destination); }
      ac.resume();
    } catch (e) { return; }
    hush(); bus = ac.createGain(); bus.connect(out);
    const m = voiced(cur, inv).map(midiOf), t0 = ac.currentTime + .05;
    m.forEach((k, i) => { piano(k, t0 + i * .5, .9, .2); piano(k, t0 + 2.2, 3.2, .12); });
  }

  /* ================= Marrazkiak / Dibujo ================= */
  function diagram(ty) {
    const base = 134, ys = [base]; ty.thirds.forEach(s => ys.push(ys[ys.length - 1] - s * 11));
    const br = (x, a, b) => `<path d="M${x + 7} ${a}H${x}V${b}H${x + 7}" fill="none" stroke="#261e16" stroke-width="2"/>`, mid = (a, b) => (a + b) / 2 + 4;
    return `<svg class="dia" viewBox="0 0 168 144" role="img" aria-label="${ty.thirds.map(s => s === 4 ? '3M' : '3m').join(' - ')}">${br(37, ys[0], ys[3])}<text x="33" y="${mid(ys[0], ys[3])}" text-anchor="end">${ty.seventh}</text>${br(70, ys[0], ys[2])}<text x="66" y="${mid(ys[0], ys[2])}" text-anchor="end">${ty.triad}</text>${ys.map(y => `<rect x="82" y="${y - 4}" width="44" height="8" rx="4" fill="#80520e"/>`).join('')}${ty.thirds.map((s, i) => `<path d="M132 ${ys[i] - 5}V${ys[i + 1] + 5}" stroke="#261e16" stroke-width="2"/><text x="139" y="${mid(ys[i], ys[i + 1])}">${s === 4 ? '3M' : '3m'}</text>`).join('')}</svg>`;
  }
  const recipe = ty => `${t('tri')[ty.triad]} + ${t('sev')[ty.seventh]}`;
  function select(l, a, ty) {
    hush(); swapped = null; let c = find(l, a, ty);
    if (!c) { const pc = (NAT[l] + a + 12) % 12; c = CHORDS.filter(x => x.type === ty && x.notes[0].midi % 12 === pc).sort((x, y) => x.n - y.n)[0]; swapped = [l, a]; }
    cur = c; draw();
  }
  function draw() {
    $('roots').innerHTML = [1, 0, -1].map(a => LETTERS.map((L, l) => `<button type="button" data-l="${l}" data-a="${a}" aria-pressed="${l === cur.letter && a === cur.acc}" ${find(l, a, cur.type) ? '' : 'disabled'}>${L}${acc(a)}</button>`).join('')).join('');
    $('kinds').innerHTML = TYPES.map(x => `<button type="button" data-k="${x.id}" aria-pressed="${x.id === cur.type}">${sym(x.id)}</button>`).join('');
    $('invs').innerHTML = t('invs').map((x, i) => `<button type="button" data-i="${i}" aria-pressed="${i === inv}">${x}</button>`).join('');
    const v = voiced(cur, inv);
    $('name').innerHTML = `${LETTERS[cur.letter]}${acc(cur.acc)} ${sym(cur.type)}`;
    $('desc').innerHTML = `${recipe(typeOf(cur.type))}. ${v.map(nm).join(' – ')}`;
    $('swap').hidden = !swapped;
    if (swapped) $('swap').innerHTML = t('swap')(`${LETTERS[swapped[0]]}${acc(swapped[1])} ${sym(cur.type)}`, `${LETTERS[cur.letter]}${acc(cur.acc)} ${sym(cur.type)}`);
    $('staff').innerHTML = staff(v, true); $('kbd').innerHTML = keyboard(v);
  }
  // Si–Re–Mi♯–Sol♯: tekla berak, lau idazkera / mismas teclas, cuatro escrituras. [step, acc] behetik gora
  const ENH = [
    { n: [[-1, 0], [1, 0], [2, 1], [4, 1]], root: 2, to: 'Fa♯' }, { n: [[-1, 0], [1, 0], [3, 0], [4, 1]], root: 3, to: 'La' },
    { n: [[-1, 0], [1, 0], [3, 0], [5, -1]], root: 0, to: 'Do' }, { n: [[0, -1], [1, 0], [3, 0], [5, -1]], root: 1, to: 'Mi♭' }];
  function table() {
    const H = t('heads'), ps = a => a.map(x => `<p>${mus(x)}</p>`).join('');
    $('fun').innerHTML = `<thead><tr>${H.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${TYPES.map(ty => {
      const [name, alt, main, other, ex] = t('rows')[ty.id];
      return `<tr><th scope="row">${sym(ty.id)}${name}${alt ? `<small>${alt}</small>` : ''}</th><td data-l="${H[1]}">${ps(main)}</td><td data-l="${H[2]}">${ps(other)}</td><td class="ex" data-l="${H[3]}">${ps(ex)}</td></tr>`;
    }).join('')}<tr class="enh"><td colspan="4"><p>${mus(t('enh'))}</p><ul>${ENH.map(e => {
      const v = e.n.map(([step, a], i) => ({ step, acc: a, role: i === e.root ? 1 : 0 }));
      return `<li>${staff(v, false)}<div>${t('leads')(nm(v[e.root]), mus(e.to))}</div></li>`;
    }).join('')}</ul></td></tr></tbody>`;
  }
  function applyLang() {
    document.documentElement.lang = lang; document.title = t('title');
    document.querySelectorAll('[data-t]').forEach(e => { e.textContent = t(e.dataset.t); });
    document.querySelectorAll('.lang button').forEach(b => { const on = b.dataset.lang === lang; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    $('types').innerHTML = TYPES.map(ty => `<div class="type">${sym(ty.id)}<b>${ty.triad}+${ty.seventh}</b><p>${recipe(ty)}</p>${diagram(ty)}</div>`).join('');
    table(); draw();
  }
  const on = (id, f) => $(id).addEventListener('click', e => { const b = e.target.closest('button'); if (b) { f(b.dataset); $(id).querySelector('[aria-pressed=true]').focus(); } });
  on('roots', d => select(+d.l, +d.a, cur.type));
  on('kinds', d => select(cur.letter, cur.acc, d.k));
  on('invs', d => { hush(); inv = +d.i; draw(); });
  $('play').addEventListener('click', play);
  document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => { lang = b.dataset.lang; save('lang', lang); applyLang(); }));
  applyLang();
})();
