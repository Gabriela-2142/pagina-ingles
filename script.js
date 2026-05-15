/* =====================
   VOCABULARY DATA
   ===================== */
const words = [
  { es:'Demasiado', en:'too much',   cat:'excess',   tag:'exceso',           ex:'I ate <b>too much</b> — my stomach hurts.' },
  { es:'Muy',       en:'very',       cat:'degree',   tag:'grado',            ex:'She is <b>very</b> good at math.' },
  { es:'Más',       en:'more',       cat:'more',     tag:'comparativo',      ex:'I need <b>more</b> time to finish.' },
  { es:'Poco',      en:'little bit', cat:'little',   tag:'pequeña cantidad', ex:'Add a <b>little bit</b> of salt.' },
  { es:'Escaso',    en:'little',     cat:'little',   tag:'pequeña cantidad', ex:'There is <b>little</b> water left.' },
  { es:'Apenas',    en:'barely',     cat:'negative', tag:'casi nada',        ex:'She <b>barely</b> slept last night.' },
  { es:'Bastante',  en:'quite',      cat:'degree',   tag:'grado',            ex:'It is <b>quite</b> cold outside today.' },
  { es:'Mucho',     en:'much',       cat:'more',     tag:'gran cantidad',    ex:"There isn't <b>much</b> sugar left." },
  { es:'Menos',     en:'less',       cat:'more',     tag:'comparativo',      ex:'Try to eat <b>less</b> junk food.' },
  { es:'Nada',      en:'nothing',    cat:'negative', tag:'negativo',         ex:'There is <b>nothing</b> to eat here.' },
  { es:'Algo',      en:'something',  cat:'positive', tag:'positivo',         ex:'I need <b>something</b> to drink.' },
  { es:'Todo',      en:'everything', cat:'total',    tag:'total',            ex:'She knows <b>everything</b> about it.' },
];

const tagColors = {
  excess:'tag-excess', degree:'tag-degree', more:'tag-more',
  little:'tag-little', negative:'tag-negative', positive:'tag-positive', total:'tag-total',
};

/* =====================
   BUILD: VOCABULARY CARDS
   ===================== */
function buildVocab() {
  const grid = document.getElementById('nbgrid');
  if (grid.children.length) return;
  words.forEach(w => {
    const d = document.createElement('div');
    d.className = 'nb-card';
    d.dataset.cat = w.cat;
    d.innerHTML = `
      <div class="es">${w.es}</div>
      <div class="en">${w.en}</div>
      <span class="tag ${tagColors[w.cat]}">${w.tag}</span>
      <div class="ex">${w.ex}</div>`;
    d.onclick = () => d.classList.toggle('open');
    grid.appendChild(d);
  });
}

/* =====================
   BUILD: FLASHCARDS
   ===================== */
function buildFlip() {
  const fg = document.getElementById('flipgrid');
  if (fg.children.length) return;
  const allWords = [
    ...words,
    { es:'Demasiado (contable)', en:'too many' },
    { es:'Suficiente',           en:'enough'   },
    { es:'Muy / Bastante',       en:'very / quite' },
  ];
  allWords.forEach(w => {
    const wrap = document.createElement('div');
    wrap.className = 'flip-wrap';
    wrap.innerHTML = `
      <div class="flip-inner">
        <div class="flip-front">
          <div class="flabel">Español</div>
          <div class="fword">${w.es}</div>
        </div>
        <div class="flip-back">
          <div class="fword">${w.en}</div>
          <div class="flabel">English</div>
        </div>
      </div>`;
    wrap.onclick = () => wrap.classList.toggle('flipped');
    fg.appendChild(wrap);
  });
}

/* =====================
   QUIZ DATA & LOGIC
   ===================== */
const qs = [
  { s:'She is ___ happy today — she got an A!',      ans:'very',       opts:['very','barely','nothing','less'],           e:'"Muy feliz" = very happy' },
  { s:'There is ___ water — the bottle is empty.',   ans:'nothing',    opts:['something','nothing','much','barely'],      e:'"Nada de agua" = nothing' },
  { s:'I ate ___ pizza and feel sick.',              ans:'too much',   opts:['too many','too much','barely','less'],      e:'"Demasiada pizza" = too much (incontable)' },
  { s:'There are ___ people — we need more chairs.', ans:'too many',   opts:['too much','very','too many','enough'],      e:'"Demasiadas personas" = too many (contable)' },
  { s:'We have ___ food — exactly the right amount.',ans:'enough',     opts:['too much','barely','enough','less'],        e:'"Suficiente comida" = enough' },
  { s:'She ___ studied — she only read one page.',   ans:'barely',     opts:['barely','very','quite','more'],             e:'"Apenas estudió" = barely studied' },
  { s:'I need ___ time to finish this project.',     ans:'more',       opts:['less','more','nothing','barely'],           e:'"Más tiempo" = more time' },
  { s:'The coffee is ___ hot — be careful!',         ans:'very',       opts:['barely','very','less','nothing'],           e:'"Muy caliente" = very hot' },
  { s:"He ate ___ and now he's still hungry.",       ans:'little bit', opts:['little bit','too much','everything','quite'],e:'"Poco" = little bit' },
  { s:'She knows ___ about science.',                ans:'everything', opts:['nothing','something','everything','barely'],e:'"Todo" = everything' },
  { s:"I want ___ to eat — just a small snack.",     ans:'something',  opts:['nothing','something','everything','very'],  e:'"Algo de comer" = something to eat' },
  { s:"Try to drink ___ soda — it's not healthy.",   ans:'less',       opts:['more','less','very','quite'],               e:'"Menos refresco" = less soda' },
];

let qans = [], qscore = 0;

function buildQuiz() {
  qans = new Array(qs.length).fill(false);
  qscore = 0;
  updQ();
  document.getElementById('qcont').innerHTML = qs.map((q, i) => `
    <div class="qcard" id="qc${i}">
      <div class="qnum">Pregunta ${i + 1} de ${qs.length}</div>
      <div class="qsent">${q.s.replace('___', `<span class="qblank" id="qbl${i}">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>`)}</div>
      <div class="qopts">${q.opts.map((o, oi) => `<button class="qbtn" onclick="ansQ(${i},${oi})">${o}</button>`).join('')}</div>
      <div class="qfb" id="qfb${i}"></div>
    </div>`).join('');
}

function ansQ(qi, ci) {
  if (qans[qi]) return;
  qans[qi] = true;
  const q = qs[qi], cor = q.opts.indexOf(q.ans);
  document.querySelectorAll(`#qc${qi} .qbtn`).forEach((b, i) => {
    if (i === cor) b.classList.add('ok');
    else if (i === ci && ci !== cor) b.classList.add('no');
    b.disabled = true;
  });
  document.getElementById('qbl' + qi).textContent = q.ans;
  const fb = document.getElementById('qfb' + qi);
  if (ci === cor) {
    qscore++;
    fb.style.color = '#085041';
    fb.innerHTML = '<i class="ti ti-check"></i> ¡Correcto! ' + q.e;
  } else {
    fb.style.color = '#791F1F';
    fb.innerHTML = '<i class="ti ti-x"></i> ' + q.e;
  }
  updQ();
  if (qans.every(Boolean)) {
    setTimeout(() => {
      const pct = Math.round(qscore / qs.length * 100);
      const msg = pct === 100 ? '¡Perfecto! 🏆' : pct >= 80 ? '¡Excelente! ⭐' : pct >= 60 ? '¡Bien hecho! 👍' : '¡Sigue practicando! 📚';
      document.getElementById('qcont').insertAdjacentHTML('afterbegin', `
        <div class="qdone">
          <h3>${msg}</h3>
          <p>Obtuviste <strong>${qscore} de ${qs.length}</strong> (${pct}%)</p>
          <button class="btn-r" onclick="buildQuiz()">Intentar de nuevo</button>
        </div>`);
    }, 500);
  }
}

function updQ() {
  document.getElementById('qsc').textContent = qscore;
  const done = qans.filter(Boolean).length;
  document.getElementById('qpf').style.width = (done / qs.length * 100) + '%';
}

/* =====================
   NAV SWITCH
   ===================== */
function show(id, el) {
  document.querySelectorAll('.sec').forEach(s => s.classList.remove('show'));
  document.querySelectorAll('.nbtn').forEach(b => b.classList.remove('on'));
  document.getElementById('sec-' + id).classList.add('show');
  el.classList.add('on');
  if (id === 'flip') buildFlip();
}

/* =====================
   INIT
   ===================== */
buildVocab();
buildQuiz();