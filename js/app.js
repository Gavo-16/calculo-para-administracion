// Aplicación: rutas, vistas, ejercicios, laboratorios interactivos
(function () {
  'use strict';
  const { UNITS, SCHEDULE } = window.CalcContent;
  const M = window.CalcMath, GENS = window.CalcGens;
  const R = String.raw;
  const app = document.getElementById('app');
  const byId = Object.fromEntries(UNITS.map((u) => [u.id, u]));

  // ------------------------------------------------------------ estado
  const KEY = 'calc-adm-v1';
  let S;
  try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { S = {}; }
  S.done = S.done || {};
  S.prac = S.prac || { ok: 0, total: 0, streak: 0, best: 0 };
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* sin almacenamiento */ } };

  // ------------------------------------------------------------ utilidades
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // "\$" fuera de las fórmulas se muestra como "$"
  const fx = (html) => String(html).split(/(\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\])/).map((p, i) => (i % 2 ? p : p.replace(/\\\$/g, '$'))).join('');
  function typeset(el) {
    if (!window.renderMathInElement) return;
    try {
      window.renderMathInElement(el, {
        delimiters: [{ left: '\\[', right: '\\]', display: true }, { left: '\\(', right: '\\)', display: false }],
        throwOnError: false, strict: 'ignore'
      });
    } catch (e) { /* deja el texto tal cual */ }
  }
  function tex(s, el, display) {
    if (window.katex) { try { window.katex.render(s, el, { throwOnError: false, strict: 'ignore', displayMode: !!display }); return; } catch (e) { /* abajo */ } }
    el.textContent = s;
  }
  const html = (el, s) => { el.innerHTML = fx(s); typeset(el); return el; };
  const fmt = M.fmt;
  const DAYS = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];
  const MONS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  const parseD = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const fmtD = (d) => `${DAYS[d.getDay()]} ${d.getDate()} ${MONS[d.getMonth()]}`;
  const today = (() => { const n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); })();
  const dayDiff = (d) => Math.round((d - today) / 86400000);
  function observe(svg, draw) {
    const ro = new ResizeObserver(() => draw());
    ro.observe(svg);
    return ro;
  }
  let observers = [];

  // expresión → TeX (vista previa de lo que escribe el estudiante)
  function toTeX(n) {
    const w = (s) => R`\left(${s}\right)`;
    const startsNum = (m) => m.o === 'num' || m.o === 'neg' || (m.o === '^' && startsNum(m.a)) || ((m.o === '*' || m.o === '/') && m.o === '*' && startsNum(m.a));
    switch (n.o) {
      case 'num': return n.v === Math.E ? 'e' : n.v === Math.PI ? R`\pi` : String(+n.v.toFixed(6));
      case 'var': return n.v;
      case '+': return n.b.o === 'neg' ? `${toTeX(n.a)}-${toTeX(n.b.a)}` : `${toTeX(n.a)}+${toTeX(n.b)}`;
      case '-': return `${toTeX(n.a)}-${['+', '-', 'neg'].includes(n.b.o) ? w(toTeX(n.b)) : toTeX(n.b)}`;
      case '*': {
        const a = ['+', '-'].includes(n.a.o) ? w(toTeX(n.a)) : toTeX(n.a);
        const b = ['+', '-', 'neg'].includes(n.b.o) ? w(toTeX(n.b)) : toTeX(n.b);
        const dot = startsNum(n.b) && !['+', '-', 'neg'].includes(n.b.o);
        return a + (dot ? R`\cdot ` : ' ') + b;
      }
      case '/': return R`\frac{${toTeX(n.a)}}{${toTeX(n.b)}}`;
      case 'neg': return '-' + (['+', '-'].includes(n.a.o) ? w(toTeX(n.a)) : toTeX(n.a));
      case '^': {
        const simple = n.a.o === 'var' || (n.a.o === 'num' && n.a.v >= 0) || n.a.o === 'fn';
        return `{${simple ? toTeX(n.a) : w(toTeX(n.a))}}^{${toTeX(n.b)}}`;
      }
      case 'fn': {
        const a = toTeX(n.a);
        if (n.f === 'sqrt' || n.f === 'raiz') return R`\sqrt{${a}}`;
        if (n.f === 'exp') return `e^{${a}}`;
        if (n.f === 'abs') return R`\left|${a}\right|`;
        const nm = { ln: R`\ln`, log: R`\log`, sin: R`\sin`, sen: R`\operatorname{sen}`, cos: R`\cos`, tan: R`\tan` }[n.f];
        return nm + w(a);
      }
    }
    return '';
  }

  // ------------------------------------------------------------ tarjeta de ejercicio
  function solHTML(sol) {
    if (Array.isArray(sol)) return `<ol class="stepslist">${sol.map((s) => `<li><div>${s}</div></li>`).join('')}</ol>`;
    return sol || '';
  }

  function exCard(ex, id, title, onResult, doneFlag) {
    const box = document.createElement('div');
    box.className = 'box';
    let body = '';
    if (ex.type === 'num') {
      body = `<div class="ans"><input type="text" id="${id}-in" placeholder="Tu respuesta" autocomplete="off" spellcheck="false" aria-label="Respuesta"></div>
        <p class="help">Acepta decimales, fracciones (<code>-1/4</code>), <code>e^(2)</code>, <code>sqrt(2)</code>, <code>inf</code>, <code>-inf</code> o <code>NE</code> (no existe).</p>`;
    } else if (ex.type === 'expr') {
      const xy = (ex.vars || ['x']).includes('y');
      body = `<div class="ans"><label for="${id}-in">${esc(ex.pre || '')}</label><input type="text" id="${id}-in" placeholder="Escribe la expresión" autocomplete="off" spellcheck="false" autocapitalize="off"></div>
        <div class="preview" id="${id}-pv" aria-live="polite"></div>
        <p class="help">Escribe con el teclado: <code>3x^2 - 2/x</code>, <code>e^(2x)</code>, <code>ln(x+1)</code>, <code>sqrt(x)</code>, <code>(x+1)/(x-1)^2</code>${xy ? ', <code>2xy^3</code>' : ''}. No hace falta simplificar.</p>`;
    } else if (ex.type === 'mc') {
      body = `<div class="opts" role="radiogroup">${ex.opts.map((o, i) => `<label class="opt"><input type="radio" name="${id}-mc" value="${i}"><span>${o}</span></label>`).join('')}</div>`;
    } else if (ex.type === 'multi') {
      body = `<div class="fields">${ex.fields.map((f, i) => f.opts
        ? `<label class="f"><span>${f.label}</span><select id="${id}-f${i}"><option value="">Elige…</option>${f.opts.map((o, j) => `<option value="${j}">${esc(o)}</option>`).join('')}</select></label>`
        : `<label class="f${f.set ? ' wide' : ''}"><span>${f.label}</span><input type="text" id="${id}-f${i}" autocomplete="off" spellcheck="false" placeholder="${f.set ? 'ej.: -2; 3' : '…'}"></label>`).join('')}</div>
        <p class="help">${ex.fields.some((f) => f.set) ? 'Si hay varios valores, sepáralos con punto y coma: <code>-2; 3</code>. El orden no importa. ' : ''}Acepta decimales, fracciones o expresiones como <code>e^(-1)</code>. Escribe <code>NE</code> si no existe.</p>`;
    }
    html(box, `<h3><span class="n">${title}</span>${doneFlag ? '<span class="done-tag">✓ resuelto</span>' : ''}</h3>
      <div class="q">${ex.q}</div>${body}
      <div class="row-btns"><button class="btn sm" data-a="check">Comprobar</button><button class="btn sm ghost" data-a="hint">Pista</button><button class="btn sm ghost" data-a="sol">Ver solución</button></div>
      <div class="fb" aria-live="polite"></div><div class="hint">${ex.hint || ''}</div><div class="sol">${solHTML(ex.sol)}</div>`);
    const fb = box.querySelector('.fb');
    const say = (ok, msg) => { fb.className = 'fb ' + (ok ? 'ok' : 'no'); fb.textContent = msg; };

    if (ex.type === 'expr') {
      const inp = box.querySelector(`#${CSS.escape(id)}-in`), pv = box.querySelector(`#${CSS.escape(id)}-pv`);
      inp.addEventListener('input', () => {
        const v = inp.value.trim();
        if (!v) { pv.textContent = ''; return; }
        try { tex(`${ex.pre ? ex.pre.replace(/^f_(\w+)/, 'f_{$1}').replace('=', '') + '=' : ''}${toTeX(M.parse(v, ex.vars || ['x']))}`, pv); }
        catch (e) { pv.textContent = 'Todavía no entiendo: ' + e.message; }
      });
    }

    let solved = !!doneFlag;
    function check() {
      let ok = false, msg = '';
      if (ex.type === 'num') {
        const v = box.querySelector('input').value;
        if (!v.trim()) return say(false, 'Escribe una respuesta primero.');
        if (M.readNumber(v) === null) return say(false, 'No pude leer ese número. Prueba con 0.25, 1/4, inf o NE.');
        ok = M.matchNumber(v, ex.ans, ex.tol);
      } else if (ex.type === 'expr') {
        const v = box.querySelector('input').value;
        if (!v.trim()) return say(false, 'Escribe una expresión primero.');
        const r = M.sameExpr(v, ex.ans, { vars: ex.vars || ['x'], lo: ex.lo, hi: ex.hi });
        if (r.err) return say(false, 'No entendí la expresión: ' + r.err);
        ok = r.ok;
      } else if (ex.type === 'mc') {
        const c = box.querySelector('input[type=radio]:checked');
        if (!c) return say(false, 'Elige una opción.');
        ok = +c.value === ex.ans;
      } else {
        let good = 0;
        ex.fields.forEach((f, i) => {
          const el = box.querySelector(`#${CSS.escape(id)}-f${i}`);
          const g = f.opts ? (el.value !== '' && +el.value === f.ans) : f.set ? M.matchSet(el.value, f.set, f.tol) : M.matchNumber(el.value, f.ans, f.tol);
          el.style.borderColor = el.value === '' ? '' : (g ? 'var(--ok)' : 'var(--acc)');
          if (g) good++;
        });
        ok = good === ex.fields.length;
        if (!ok) msg = `${good} de ${ex.fields.length} correctos. Revisa los marcados en naranja.`;
      }
      if (ok) {
        say(true, pick(['¡Correcto!', '¡Bien hecho!', '¡Exacto!', '¡Así es!']));
        if (!solved) { solved = true; const h = box.querySelector('h3'); if (!h.querySelector('.done-tag')) h.insertAdjacentHTML('beforeend', '<span class="done-tag">✓ resuelto</span>'); }
      } else say(false, msg || 'Todavía no. Revisa el procedimiento o pide una pista.');
      if (onResult) onResult(ok);
    }
    box.addEventListener('click', (e) => {
      const a = e.target.closest('[data-a]');
      if (!a) return;
      if (a.dataset.a === 'check') check();
      else box.querySelector('.' + a.dataset.a).classList.toggle('show');
    });
    box.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.matches('input[type=text]')) check(); });
    return box;
  }
  const pick = (a) => a[Math.floor(Math.random() * a.length)];

  // ------------------------------------------------------------ página única
  const obsBy = {};
  function useObs(key) { (obsBy[key] || []).forEach((o) => o.disconnect()); observers = obsBy[key] = []; }
  let GN = 0; // contador global de tarjetas generadas
  const smooth = () => (matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth');
  const goTo = (id) => { const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: smooth(), block: 'start' }); };

  // si el contenido de una unidad cambia (u.ver), su progreso empieza de nuevo
  const doneKey = (u, i) => `${u.id}${u.ver ? '.' + u.ver : ''}-${i}`;
  function progressOf(u) {
    const n = u.exercises.length;
    const d = u.exercises.filter((_, i) => S.done[doneKey(u, i)]).length;
    return { n, d, pct: Math.round(100 * d / n) };
  }
  function unitCards() {
    return UNITS.map((u) => {
      const p = progressOf(u);
      return `<a class="unit" href="#${u.id}"><span class="num">${u.n}</span><h3>${u.title}</h3><p>${u.blurb}</p>
        <div class="bar" aria-hidden="true"><i style="width:${p.pct}%"></i></div><small>${p.d} de ${p.n} ejercicios resueltos · ${esc(u.evals)}</small></a>`;
    }).join('');
  }
  const refreshCards = () => { const g = document.getElementById('units-grid'); if (g) g.innerHTML = unitCards(); };

  const TABS = [['teoria', 'Teoría'], ['ejemplos', 'Ejemplos'], ['interactivo', 'Interactivo'], ['ejercicios', 'Ejercicios'], ['practica', 'Práctica ilimitada']];

  function build() {
    const upcoming = SCHEDULE.filter((e) => parseD(e.end || e.d) >= today);
    const nu = byId[(upcoming.find((e) => e.u) || {}).u || 'u1'];
    const evs = upcoming.filter((e) => e.k !== 'libre').slice(0, 3).map((e) => {
      const d0 = parseD(e.d), d1 = parseD(e.end || e.d), dd = dayDiff(d0);
      const running = d0 <= today && d1 >= today && e.end;
      const when = running ? 'en curso' : dd === 0 ? 'hoy' : dd === 1 ? 'mañana' : `en ${dd} días`;
      const big = running ? 'Ahora' : dd === 0 ? 'Hoy' : dd === 1 ? '1 día' : `${dd} días`;
      return `<div class="ev ${e.k === 'parcial' || e.k === 'tarea' ? 'hot' : ''}"><b>${big}</b><div>${esc(e.t)}</div><small>${fmtD(d0)}${e.end ? ' – ' + fmtD(d1) : ''} · ${when}</small></div>`;
    }).join('') || '<p>El curso ya terminó. Puedes seguir practicando con cualquier unidad.</p>';
    const tl = SCHEDULE.map((e) => {
      const d0 = parseD(e.d), d1 = parseD(e.end || e.d);
      const cls = d1 < today ? 'past' : (d0 <= today && d1 >= today ? 'now' : '');
      const chip = { clase: 'Clases', tarea: 'Entrega', parcial: 'Examen', libre: 'Libre' }[e.k];
      const label = e.u && e.k === 'clase' ? `<a href="#${e.u}">${esc(e.t)}</a>` : esc(e.t);
      return `<div class="row ${cls}"><span class="d">${fmtD(d0)}${e.end ? ' – ' + fmtD(d1) : ''}</span><span>${label}</span><span class="chip ${e.k}">${chip}</span></div>`;
    }).join('');
    const unitSecs = UNITS.map((u) => `<section id="${u.id}" class="usec">
      <div class="band uhead"><div class="wrap">
        <div class="kicker">Unidad ${u.n}</div><h2 class="uh">${u.title}</h2><p>${u.blurb}</p><p style="opacity:.85">${esc(u.evals)}</p>
        <div class="tabs" role="tablist" id="${u.id}-tabs">${TABS.map(([k, t]) => `<button role="tab" data-t="${k}">${t}</button>`).join('')}</div>
      </div></div>
      <div class="band"><div class="wrap" id="${u.id}-tabc"></div></div></section>`).join('');

    html(app, `
    <section class="band hero" id="inicio"><div class="wrap">
      <div>
        <h1>Cálculo para Administración</h1>
        <p class="lead">Aprende cada tema con explicaciones cortas, ejemplos resueltos paso a paso y gráficas que puedes mover. Luego practica con ejercicios que se corrigen solos y generadores que crean problemas nuevos cada vez.</p>
        <div class="cta"><a class="btn" href="#${nu.id}">Ir a la unidad ${nu.n}: ${esc(nu.title)}</a><a class="btn ghost" href="#practica">Práctica ilimitada</a></div>
      </div>
      <div class="card" id="hero-lab"></div>
    </div></section>
    <section class="band"><div class="wrap"><h2>Lo que viene</h2><div class="next">${evs}</div></div></section>
    <section class="band" style="padding-top:0"><div class="wrap"><h2>Unidades del curso</h2><div class="units" id="units-grid">${unitCards()}</div></div></section>
    <section class="band" style="background:var(--bg2)"><div class="wrap"><h2>Cómo estudiar con esta página</h2><div class="steps4">
      <div><b>Lee la teoría</b>Cada unidad resume las definiciones, reglas y procedimientos que se usan en clase.</div>
      <div><b>Sigue los ejemplos</b>Intenta cada ejemplo antes de abrirlo y revela la solución paso a paso.</div>
      <div><b>Experimenta</b>En “Interactivo” mueves gráficas para ver el límite, la tangente o el máximo.</div>
      <div><b>Practica hasta dominarlo</b>Ejercicios con corrección inmediata, pista y solución, y generadores sin límite.</div>
    </div></div></section>
    ${unitSecs}
    <section id="practica">
      <div class="band uhead" style="padding-bottom:clamp(28px,4vw,56px)"><div class="wrap"><div class="kicker">Todo el curso</div><h2 class="uh">Práctica ilimitada</h2>
      <p>Problemas generados al azar con corrección inmediata y solución paso a paso. Las derivadas se comprueban aunque las escribas de otra forma equivalente.</p></div></div>
      <div class="band"><div class="wrap narrow" id="prac-gp"></div></div></section>
    <section id="formulario">
      <div class="band uhead" style="padding-bottom:clamp(28px,4vw,56px)"><div class="wrap"><div class="kicker">Repaso rápido</div><h2 class="uh">Formulario</h2><p>Todo lo esencial del curso en un vistazo. Se imprime bien (Ctrl + P).</p></div></div>
      <div class="band"><div class="wrap"><div class="fgrid">${FORMULAS.map((f) => `<div class="box"><h3><span class="n">${byId[f.u].n}</span><a href="#${f.u}" style="color:inherit">${byId[f.u].title}</a></h3><ul>${f.items.map((i) => `<li>${i}</li>`).join('')}</ul></div>`).join('')}</div></div></div></section>
    <section class="band" id="cronograma"><div class="wrap narrow"><h2>Cronograma</h2><p class="muted">Clases martes a jueves, exámenes los lunes y entregas de tarea los domingos (11:59 p. m.).</p><div class="tl">${tl}</div></div></section>`);

    useObs('hero');
    tangentLab(document.getElementById('hero-lab'), true);
    UNITS.forEach((u) => {
      document.getElementById(`${u.id}-tabs`).addEventListener('click', (e) => {
        const b = e.target.closest('[data-t]');
        if (b) showTab(u, b.dataset.t);
      });
      showTab(u, 'teoria');
    });
    genPanel(document.getElementById('prac-gp'), UNITS.flatMap((u) => u.gens), true);
    spy();
  }

  function showTab(u, tab, scroll) {
    if (!TABS.some((t) => t[0] === tab)) tab = 'teoria';
    document.querySelectorAll(`#${u.id}-tabs [data-t]`).forEach((b) => { const on = b.dataset.t === tab; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
    useObs(u.id);
    const c = document.getElementById(`${u.id}-tabc`);
    ({ teoria: theoryTab, ejemplos: examplesTab, interactivo: labsTab, ejercicios: exercisesTab, practica: unitPracticeTab })[tab](u, c);
    if (scroll) goTo(`${u.id}-tabs`);
  }
  // botones "ir a otra pestaña" dentro del contenido de una unidad
  app.addEventListener('click', (e) => {
    const b = e.target.closest('[data-go]');
    if (!b) return;
    const [uid, tab] = b.dataset.go.split(':');
    showTab(byId[uid], tab, true);
  });

  // resalta en el menú la sección visible
  function spy() {
    const ids = ['inicio', ...UNITS.map((u) => u.id), 'practica', 'formulario', 'cronograma'];
    const nav = document.getElementById('nav');
    const links = [...nav.querySelectorAll('a')];
    const set = (id) => links.forEach((l) => {
      const on = l.dataset.r === id;
      l.classList.toggle('on', on);
      if (on && (l.offsetLeft < nav.scrollLeft || l.offsetLeft + l.offsetWidth > nav.scrollLeft + nav.clientWidth)) nav.scrollTo({ left: l.offsetLeft - 16, behavior: 'auto' });
    });
    const io = new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting) set(en.target.id); }), { rootMargin: '-40% 0px -55% 0px' });
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
  }

  // encabezado de parte cuando cambia (unidades organizadas por partes)
  const partHead = (u, list, i) => (u.parts && list[i].part && (i === 0 || list[i - 1].part !== list[i].part) ? `<h3 class="part">${u.parts[list[i].part]}</h3>` : '');
  function theoryTab(u, c) {
    const nav = u.parts
      ? Object.keys(u.parts).map((p) => `<div class="secgrp"><small>${u.parts[p].split(' · ')[0]}</small>${u.theory.map((s, i) => (s.part === p ? `<button type="button" data-s="${i}">${s.t}</button>` : '')).join('')}</div>`).join('')
      : u.theory.map((s, i) => `<button type="button" data-s="${i}">${s.t}</button>`).join('');
    html(c, `<div class="narrow theory">${u.notes ? `<p class="muted">${u.notes}</p>` : ''}
      <div class="secnav scroll${u.parts ? ' grouped' : ''}">${nav}</div>
      ${u.theory.map((s, i) => `${partHead(u, u.theory, i)}<article id="${u.id}-s${i}"><h3 class="th">${s.t}</h3>${s.h}</article>`).join('')}
      <div class="row-btns" style="margin-top:20px"><button class="btn" data-go="${u.id}:ejemplos">Ver ejemplos resueltos</button><button class="btn ghost" data-go="${u.id}:ejercicios">Ir a los ejercicios</button></div>
    </div>`);
    c.querySelector('.secnav').addEventListener('click', (e) => {
      const a = e.target.closest('[data-s]');
      if (a) goTo(`${u.id}-s${a.dataset.s}`);
    });
  }

  function examplesTab(u, c) {
    html(c, `<div class="narrow"><p>Intenta cada ejemplo por tu cuenta y luego revela los pasos uno por uno para comparar.</p><div class="list"></div>
      <div class="row-btns" style="margin-top:20px"><button class="btn" data-go="${u.id}:interactivo">Ver el interactivo</button><button class="btn ghost" data-go="${u.id}:ejercicios">Ir a los ejercicios</button></div></div>`);
    const list = c.querySelector('.list');
    u.examples.forEach((ex, i) => {
      const box = document.createElement('div');
      box.className = 'box';
      const ph = partHead(u, u.examples, i);
      if (ph) list.insertAdjacentHTML('beforeend', ph);
      html(box, `<h3><span class="n">Ejemplo ${i + 1}</span><span>${ex.t}</span></h3><div class="q">${ex.q}</div>
        <ol class="stepslist"></ol><div class="final" hidden>${ex.r}</div>
        <div class="row-btns"><button class="btn sm" data-a="next">Mostrar primer paso</button><button class="btn sm ghost" data-a="all">Ver todo</button></div>`);
      const ol = box.querySelector('ol'), fin = box.querySelector('.final'), bn = box.querySelector('[data-a=next]'), ba = box.querySelector('[data-a=all]');
      let k = 0;
      const step = () => {
        if (k < ex.s.length) {
          const li = document.createElement('li');
          html(li, `<div>${ex.s[k]}</div>`);
          ol.appendChild(li); k++;
        }
        if (k >= ex.s.length) { fin.hidden = false; bn.hidden = true; ba.hidden = true; }
        else bn.textContent = 'Siguiente paso';
      };
      bn.onclick = step;
      ba.onclick = () => { while (k < ex.s.length) step(); };
      list.appendChild(box);
    });
  }

  function exercisesTab(u, c) {
    const p = progressOf(u);
    html(c, `<div class="narrow"><p>Resuelve en papel y escribe tu respuesta. <b class="prog">${p.d} de ${p.n}</b> resueltos en esta unidad.</p><div class="bar" style="margin-bottom:20px"><i class="progbar" style="width:${p.pct}%"></i></div><div class="list"></div>
      <div class="row-btns" style="margin-top:20px"><button class="btn" data-go="${u.id}:practica">Seguir con práctica ilimitada</button></div></div>`);
    const list = c.querySelector('.list');
    u.exercises.forEach((ex, i) => {
      const ph = partHead(u, u.exercises, i);
      if (ph) list.insertAdjacentHTML('beforeend', ph);
      const id = doneKey(u, i);
      list.appendChild(exCard(ex, `ex-${u.id}-${i}`, `Ejercicio ${i + 1}`, (ok) => {
        if (ok && !S.done[id]) {
          S.done[id] = true; save();
          const q = progressOf(u);
          c.querySelector('.prog').textContent = `${q.d} de ${q.n}`;
          c.querySelector('.progbar').style.width = q.pct + '%';
          refreshCards();
        }
      }, S.done[id]));
    });
  }

  function unitPracticeTab(u, c) {
    html(c, `<div class="narrow"><p>Cada vez que pidas otro, el ejercicio cambia. Elige un tema:</p><div class="gp"></div></div>`);
    genPanel(c.querySelector('.gp'), u.gens);
  }

  // ------------------------------------------------------------ práctica ilimitada
  const statEls = [];
  function genPanel(c, keys, grouped) {
    let sel = keys[0];
    let mix = false;
    const chips = grouped
      ? UNITS.map((u) => `<div class="grp">Unidad ${u.n} · ${u.title}</div><div class="chips">${u.gens.map((k) => `<button data-k="${k}">${GENS[k].t}</button>`).join('')}</div>`).join('') + `<div class="grp">Todo el curso</div><div class="chips"><button data-k="__mix">Mezcla aleatoria</button></div>`
      : `<div class="chips">${keys.map((k) => `<button data-k="${k}">${GENS[k].t}</button>`).join('')}<button data-k="__mix">Mezcla</button></div>`;
    html(c, `${chips}
      <div class="stats"><div><b data-st="ok"></b><small>aciertos</small></div><div><b data-st="total"></b><small>intentos</small></div><div><b data-st="streak"></b><small>racha actual</small></div><div><b data-st="best"></b><small>mejor racha</small></div></div>
      <div class="gcard"></div>
      <div class="row-btns"><button class="btn acc" data-gnext>Otro ejercicio</button></div>`);
    statEls.push(c);
    const upd = () => statEls.forEach((p) => p.isConnected && p.querySelectorAll('[data-st]').forEach((b) => { b.textContent = S.prac[b.dataset.st]; }));
    upd();
    const mark = () => c.querySelectorAll('[data-k]').forEach((b) => b.classList.toggle('on', mix ? b.dataset.k === '__mix' : b.dataset.k === sel));
    let n = 0;
    function gen() {
      const k = mix ? pick(keys) : sel;
      const ex = GENS[k].f();
      n++;
      let counted = false;
      const card = exCard(ex, `g${++GN}`, GENS[k].t, (ok) => {
        if (counted) return;
        counted = true;
        S.prac.total++;
        if (ok) { S.prac.ok++; S.prac.streak++; S.prac.best = Math.max(S.prac.best, S.prac.streak); } else S.prac.streak = 0;
        save(); upd();
      });
      const host = c.querySelector('.gcard');
      host.innerHTML = '';
      host.appendChild(card);
      const first = card.querySelector('input[type=text]');
      if (first && n > 1) first.focus({ preventScroll: true });
    }
    c.addEventListener('click', (e) => {
      const b = e.target.closest('[data-k]');
      if (!b) return;
      if (b.dataset.k === '__mix') mix = true; else { mix = false; sel = b.dataset.k; }
      mark(); gen();
    });
    c.querySelector('[data-gnext]').onclick = gen;
    mark(); gen();
  }

  // ------------------------------------------------------------ formulario
  const FORMULAS = [
    { u: 'u1', items: [
      R`Bilateral: \(\lim_{x\to a}f=L \iff \lim_{x\to a^-}f=\lim_{x\to a^+}f=L\)`,
      R`Sustituir primero. \(\frac{0}{0}\): factor común, diferencia de cuadrados, inspección o conjugado`,
      R`\(\frac{c}{0^\pm}\) con \(c\neq0\): \(\pm\infty\) según los signos; \(\frac{c}{\pm\infty}=0\)`,
      R`\(x\to\pm\infty\): solo términos dominantes, \(\frac{a_nx^n}{b_mx^m}=\frac{a_n}{b_m}x^{n-m}\)`,
      R`\(\sqrt[n]{x^n}=|x|\) si \(n\) es par y \(=x\) si es impar; con \(x\to-\infty\), \(|x|=-x\)`,
      R`\(a^x\) con \(a\gt1\): \(\to\infty\) si \(x\to\infty\), \(\to0\) si \(x\to-\infty\); con \(0\lt a\lt1\), al revés; \(a^{-x}=(\frac1a)^x\)`,
      R`\(\ln h\): \(h\to L\gt0\Rightarrow\ln L\); \(h\to0^+\Rightarrow-\infty\); \(h\to\infty\Rightarrow\infty\). Base entre 0 y 1: se invierten`,
      R`Continua en \(c\): \(\lim_{x\to c^-}f=\lim_{x\to c^+}f=f(c)\). Discontinuidad removible, de salto o infinita`,
      R`Parámetros: igualar los trozos en la unión (fija o \(x=a\)); si sale cuadrática, buscar todas las raíces`] },
    { u: 'u2', items: [
      R`\(f'(a)=\lim_{x\to a}\frac{f(x)-f(a)}{x-a}\qquad f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}{h}\)`,
      R`Tangente: \(y=f(a)+f'(a)(x-a)\)`,
      R`\((x^n)'=nx^{n-1}\), \((e^x)'=e^x\), \((a^x)'=a^x\ln a\), \((\ln x)'=\frac1x\), \((\log_a x)'=\frac{1}{x\ln a}\)`,
      R`\((fg)'=f'g+fg'\qquad \left(\frac fg\right)'=\frac{f'g-fg'}{g^2}\)`,
      R`Cadena: \([f(g(x))]'=f'(g(x))\,g'(x)\); \((e^u)'=e^uu'\), \((\ln u)'=\frac{u'}{u}\), \((\sqrt u)'=\frac{u'}{2\sqrt u}\)`,
      R`\(\ln(AB)=\ln A+\ln B\), \(\ln\frac AB=\ln A-\ln B\), \(\ln A^n=n\ln A\)`] },
    { u: 'u3', items: [
      R`Costo marginal \(C'(q)\approx C(q+1)-C(q)\); promedio \(\overline C=\frac{C}{q}\); \(U=I-C\), \(I=pq\)`,
      R`L’Hôpital (\(\frac00,\frac\infty\infty\)): \(\lim\frac fg=\lim\frac{f'}{g'}\)`,
      R`\(1^\infty,0^0,\infty^0\): \(\ln y=g\ln f\to L\Rightarrow y\to e^L\); \(\lim(1+\frac kx)^{mx}=e^{km}\)`,
      R`\(f'\gt0\) crece, \(f'\lt0\) decrece. Críticos: \(f'(c)=0\) o no existe`,
      R`1.ª derivada: \(+\to-\) máximo, \(-\to+\) mínimo. 2.ª: \(f''(c)\lt0\) máx, \(f''(c)\gt0\) mín`,
      R`Pedidos: \(C(x)=h\frac x2+K\frac Dx\)`,
      R`Interés continuo: \(A=Pe^{rt}\); tasa efectiva \(e^r-1\); \(t=\frac{\ln(A/P)}{r}\)`] },
    { u: 'u4', items: [
      R`\(f_x\): derivar en \(x\) con \(y\) constante; \(f_y\) al revés; \(f_{xy}=f_{yx}\)`,
      R`Competitivos: \(\frac{\partial q_1}{\partial p_2}\gt0\) y \(\frac{\partial q_2}{\partial p_1}\gt0\). Complementarios: ambas \(\lt0\)`,
      R`Críticos: \(f_x=f_y=0\). \(\Delta=f_{xx}f_{yy}-f_{xy}^2\)`,
      R`\(\Delta\gt0,f_{xx}\lt0\): máx · \(\Delta\gt0,f_{xx}\gt0\): mín · \(\Delta\lt0\): silla`,
      R`\(b=\frac{n\sum xy-\sum x\sum y}{n\sum x^2-(\sum x)^2}\qquad a=\frac{\sum y-b\sum x}{n}\)`,
      R`Dos productos: \(I=p_1q_1+p_2q_2\); \(U=(p_1-c_1)q_1+(p_2-c_2)q_2\)`] }
  ];
  // ------------------------------------------------------------ laboratorios
  function labsTab(u, c) {
    html(c, '<div class="labs"></div>');
    const host = c.querySelector('.labs');
    const mk = (title, intro) => {
      const b = document.createElement('div');
      b.className = 'box';
      html(b, `<h3>${title}</h3><p class="muted">${intro}</p><div class="lab-body"></div>`);
      host.appendChild(b);
      return b.querySelector('.lab-body');
    };
    if (u.id === 'u1') limitLab(mk('Explorador de límites', 'Acerca \\(x\\) al punto desde ambos lados y observa a qué valor se acercan las salidas.'));
    if (u.id === 'u2') tangentLab(mk('De la secante a la tangente', 'Achica \\(h\\): la recta secante se convierte en la tangente y su pendiente en la derivada.'), false);
    if (u.id === 'u3') {
      analyzerLab(mk('Analizador de crecimiento y extremos', 'Donde \\(f\'\\gt0\\) la función crece (azul); donde \\(f\'\\lt0\\), decrece (naranja). Los extremos están donde cambia el signo.'));
      revenueLab(mk('¿Qué precio maximiza el ingreso?', 'Mueve el precio y observa el ingreso \\(I(p)=p\\cdot q(p)\\). En el máximo, \\(I\'(p)=0\\).'));
      interestLab(mk('Calculadora de interés continuo', 'Compara la capitalización continua con la anual, mensual y diaria.'));
    }
    if (u.id === 'u4') {
      surfaceLab(mk('Mapa de una función de dos variables', 'Colores fríos son valores bajos y cálidos, altos. Pasa el cursor para leer \\(f(x,y)\\).'));
      regressionLab(mk('Recta de mínimos cuadrados', 'Toca el gráfico para agregar puntos. La recta minimiza la suma de los cuadrados de los errores (líneas punteadas).'));
    }
  }

  const range = (id, label, min, max, step, val) => `<label for="${id}">${label}<input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}"></label>`;
  const readout = (items) => `<div class="read">${items.map(([id, l]) => `<div><small>${l}</small><b id="${id}">–</b></div>`).join('')}</div>`;

  // --- Unidad 1: límites
  function limitLab(c) {
    const L = [
      { n: '(x² + x − 6)/(x − 2), x → 2', t: R`\lim_{x\to2}\frac{x^2+x-6}{x-2}`, f: (x) => (x * x + x - 6) / (x - 2), a: 2, v: [-1, 5, -1, 8.5], pts: [{ x: 2, y: 5, open: true }], lim: ['5', '5', '5'] },
      { n: 'Función a trozos, x → 1', t: R`f(x)=\begin{cases}x^2+1 & x\lt1\\ 3 & x=1\\ 3x-1 & x\gt1\end{cases}`, f: (x) => (x < 1 ? x * x + 1 : x === 1 ? 3 : 3 * x - 1), pieces: [{ f: (x) => x * x + 1, domain: [-2, 1] }, { f: (x) => 3 * x - 1, domain: [1, 4] }], a: 1, v: [-1.5, 3, -1, 8], pts: [{ x: 1, y: 2, open: true }, { x: 1, y: 3 }], lim: ['2', '2', '2 (pero f(1) = 3)'] },
      { n: 'Salto: x² − 1 y 7 − x, x → 2', t: R`g(x)=\begin{cases}x^2-1 & x\lt2\\ 7-x & x\ge2\end{cases}`, f: (x) => (x < 2 ? x * x - 1 : 7 - x), pieces: [{ f: (x) => x * x - 1, domain: [-1, 2] }, { f: (x) => 7 - x, domain: [2, 5] }], a: 2, v: [-1, 4.5, -1.5, 6.5], pts: [{ x: 2, y: 3, open: true }, { x: 2, y: 5 }], lim: ['3', '5', 'no existe'] },
      { n: '(2x + 1)/(x − 3), x → 3', t: R`\lim_{x\to3}\frac{2x+1}{x-3}`, f: (x) => (2 * x + 1) / (x - 3), a: 3, v: [-2, 8, -30, 30], vl: [{ x: 3 }], lim: ['−∞', '+∞', 'no existe'] },
      { n: '−3/(x − 1)², x → 1', t: R`\lim_{x\to1}\frac{-3}{(x-1)^2}`, f: (x) => -3 / ((x - 1) * (x - 1)), a: 1, v: [-2, 4, -40, 5], vl: [{ x: 1 }], lim: ['−∞', '−∞', '−∞'] },
      { n: '(√(x+4) − 3)/(x − 5), x → 5', t: R`\lim_{x\to5}\frac{\sqrt{x+4}-3}{x-5}`, f: (x) => (Math.sqrt(x + 4) - 3) / (x - 5), a: 5, v: [-4, 14, 0, 0.42], pts: [{ x: 5, y: 1 / 6, open: true }], lim: ['1/6', '1/6', '1/6 ≈ 0.1667'] },
      { n: '(3x² − x)/(x² + 1), x → ∞', t: R`\lim_{x\to\infty}\frac{3x^2-x}{x^2+1}`, f: (x) => (3 * x * x - x) / (x * x + 1), a: Infinity, v: [0, 40, -0.5, 4], hl: 3, lim: ['', '', '3'] }
    ];
    html(c, `<div class="lab"><div><div id="lim-t" style="margin-bottom:6px"></div><svg class="plot" id="lim-svg" role="img" aria-label="Gráfica de la función"></svg></div>
      <div class="ctrl"><label for="lim-sel">Función<select id="lim-sel">${L.map((o, i) => `<option value="${i}">${esc(o.n)}</option>`).join('')}</select></label>
      ${range('lim-d', '<span id="lim-dl">Distancia al punto</span>', 0, 100, 1, 10)}
      ${readout([['lim-l', 'por la izquierda'], ['lim-r', 'por la derecha']])}
      <div class="key" id="lim-c" style="margin:0"></div></div></div>
      <div class="scroll" style="margin-top:14px"><table class="num" id="lim-tab"></table></div>`);
    const svg = c.querySelector('#lim-svg'), sel = c.querySelector('#lim-sel'), sl = c.querySelector('#lim-d');
    function draw() {
      const o = L[+sel.value], v = +sl.value;
      const inf = o.a === Infinity;
      const fns = o.pieces ? o.pieces.map((p) => ({ f: p.f, domain: p.domain })) : [{ f: o.f }];
      let pts = (o.pts || []).map((p) => ({ ...p }));
      let segs = [];
      if (inf) {
        const x = Math.pow(10, 1 + 3 * v / 100);
        c.querySelector('#lim-dl').textContent = `x = ${fmt(x, 1)}`;
        c.querySelector('#lim-l').textContent = 'x = ' + fmt(x, 0);
        c.querySelector('#lim-r').textContent = 'f(x) = ' + fmt(o.f(x), 5);
        if (x <= o.v[1]) pts.push({ x, y: o.f(x), color: 'var(--acc)', label: fmt(o.f(x), 3) });
        segs.push({ x1: o.v[0], y1: o.hl, x2: o.v[1], y2: o.hl, color: 'var(--acc)', dash: '6 5' });
        const xs = [10, 100, 1000, 10000, 100000];
        html(c.querySelector('#lim-tab'), `<thead><tr><th>\\(x\\)</th>${xs.map((q) => `<td>${q.toLocaleString('es')}</td>`).join('')}</tr></thead><tbody><tr><th>\\(f(x)\\)</th>${xs.map((q) => `<td>${fmt(o.f(q), 5)}</td>`).join('')}</tr></tbody>`);
      } else {
        const d = Math.pow(10, -3 * v / 100);
        c.querySelector('#lim-dl').textContent = `Distancia al punto: ${fmt(d, 4)}`;
        const xl = o.a - d, xr = o.a + d, yl = o.f(xl), yr = o.f(xr);
        c.querySelector('#lim-l').textContent = `f(${fmt(xl, 4)}) = ${fmt(yl, 4)}`;
        c.querySelector('#lim-r').textContent = `f(${fmt(xr, 4)}) = ${fmt(yr, 4)}`;
        const clamp = (y) => Math.max(o.v[2], Math.min(o.v[3], y));
        pts.push({ x: xl, y: clamp(yl), color: 'var(--acc)' }, { x: xr, y: clamp(yr), color: 'var(--acc)' });
        segs.push({ x1: xl, y1: 0, x2: xl, y2: clamp(yl), color: 'var(--acc)', dash: '3 4' }, { x1: xr, y1: 0, x2: xr, y2: clamp(yr), color: 'var(--acc)', dash: '3 4' });
        const xs = [-0.1, -0.01, -0.001, 0, 0.001, 0.01, 0.1].map((h) => +(o.a + h).toFixed(3));
        html(c.querySelector('#lim-tab'), `<thead><tr><th>\\(x\\)</th>${xs.map((q) => `<td>${fmt(q, 3)}</td>`).join('')}</tr></thead><tbody><tr><th>\\(f(x)\\)</th>${xs.map((q) => `<td>${q === o.a && (o.pts || []).every((p) => p.open) ? '∄' : fmt(o.f(q), 4)}</td>`).join('')}</tr></tbody>`);
      }
      M.plot(svg, { xmin: o.v[0], xmax: o.v[1], ymin: o.v[2], ymax: o.v[3], fns, pts, segs, vlines: o.vl });
    }
    function setFn() {
      const o = L[+sel.value];
      tex(o.t, c.querySelector('#lim-t'));
      const inf = o.a === Infinity;
      html(c.querySelector('#lim-c'), inf
        ? `Cuando \\(x\\) crece sin parar, \\(f(x)\\to ${o.lim[2]}\\). Términos dominantes: \\(\\frac{3x^2}{x^2}=3\\). La recta \\(y=3\\) es asíntota horizontal.`
        : `Izquierda: <b>${o.lim[0]}</b> · Derecha: <b>${o.lim[1]}</b><br>Límite bilateral: <b>${o.lim[2]}</b>`);
      draw();
    }
    sel.onchange = setFn; sl.oninput = draw;
    setFn();
    observers.push(observe(svg, draw));
  }

  // --- Unidad 2 (y portada): tangente
  function tangentLab(c, hero) {
    const F = [
      { n: 'x³ − 3x', t: 'x^3-3x', f: (x) => x ** 3 - 3 * x, d: (x) => 3 * x * x - 3, v: [-2.6, 2.6, -4, 4], r: [-2.3, 2.3], a0: -1.6 },
      { n: 'x²', t: 'x^2', f: (x) => x * x, d: (x) => 2 * x, v: [-3, 3, -1, 9], r: [-2.8, 2.8], a0: 1 },
      { n: 'eˣ', t: 'e^x', f: Math.exp, d: Math.exp, v: [-3, 2.5, -1, 8], r: [-2.8, 2], a0: 0.5 },
      { n: 'ln x', t: R`\ln x`, f: Math.log, d: (x) => 1 / x, v: [-0.5, 6, -3, 2.5], r: [0.25, 5.8], a0: 1 },
      { n: '√x', t: R`\sqrt{x}`, f: Math.sqrt, d: (x) => 0.5 / Math.sqrt(x), v: [-0.5, 9, -0.5, 3.5], r: [0.15, 8.5], a0: 4 },
      { n: 'x·e^(−x)', t: 'xe^{-x}', f: (x) => x * Math.exp(-x), d: (x) => Math.exp(-x) * (1 - x), v: [-1, 6, -1.2, 0.8], r: [-0.8, 5.8], a0: 2.5 }
    ];
    const p = hero ? 'h' : 't';
    html(c, hero
      ? `<div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:baseline"><b>La derivada es la pendiente de la tangente</b><span class="muted">\\(f(x)=x^3-3x\\)</span></div>
         <svg class="plot" id="${p}-svg" role="img" aria-label="Gráfica de f con su recta tangente"></svg>
         ${range(`${p}-a`, 'Mueve el punto de tangencia', -2.3, 2.3, 0.01, -1.6)}
         ${readout([[`${p}-fa`, 'punto (a, f(a))'], [`${p}-m`, "pendiente f′(a)"]])}<p class="muted" id="${p}-msg" style="margin:8px 0 0"></p>`
      : `<div class="lab"><div><svg class="plot" id="${p}-svg" role="img" aria-label="Gráfica con recta secante y tangente"></svg>
           <div class="legend"><span style="--k:var(--c1)">f(x)</span><span style="--k:var(--acc)">tangente</span><span style="--k:var(--muted)">secante</span></div></div>
         <div class="ctrl"><label for="${p}-sel">Función<select id="${p}-sel">${F.map((o, i) => `<option value="${i}">${esc(o.n)}</option>`).join('')}</select></label>
           ${range(`${p}-a`, '<span id="t-al">a</span>', -2.3, 2.3, 0.01, -1.6)}
           ${range(`${p}-h`, '<span id="t-hl">h</span>', 0, 100, 1, 30)}
           ${readout([[`${p}-fa`, 'punto (a, f(a))'], [`${p}-sec`, 'pendiente secante'], [`${p}-m`, "derivada f′(a)"], [`${p}-eq`, 'tangente']])}
           <p class="muted" id="${p}-msg" style="margin:0"></p></div></div>`);
    const svg = c.querySelector(`#${p}-svg`), sa = c.querySelector(`#${p}-a`), sh = c.querySelector(`#${p}-h`), sel = c.querySelector(`#${p}-sel`);
    let o = F[0];
    function draw() {
      const a = +sa.value, fa = o.f(a), m = o.d(a);
      const pts = [{ x: a, y: fa, color: 'var(--acc)' }];
      const fns = [{ f: o.f, color: 'var(--c1)' }, { f: (x) => fa + m * (x - a), color: 'var(--acc)', width: 2.2 }];
      if (!hero) {
        const h = 2 * Math.pow(10, -2.3 * (100 - +sh.value) / 100) + 0;
        const hh = Math.min(h, o.v[1] - a - 0.01) > 0.001 ? Math.min(h, o.v[1] - a - 0.01) : h;
        const fb = o.f(a + hh), ms = (fb - fa) / hh;
        fns.push({ f: (x) => fa + ms * (x - a), color: 'var(--muted)', dash: '6 5', width: 1.8 });
        pts.push({ x: a + hh, y: fb, color: 'var(--muted)' });
        c.querySelector('#t-hl').textContent = `h = ${fmt(hh, 4)}`;
        c.querySelector('#t-al').textContent = `a = ${fmt(a, 2)}`;
        c.querySelector(`#${p}-sec`).textContent = fmt(ms, 4);
        const b = fa - m * a;
        c.querySelector(`#${p}-eq`).textContent = `y = ${fmt(m, 3)}x ${b < 0 ? '−' : '+'} ${fmt(Math.abs(b), 3)}`;
      }
      c.querySelector(`#${p}-fa`).textContent = `(${fmt(a, 2)}, ${fmt(fa, 2)})`;
      c.querySelector(`#${p}-m`).textContent = fmt(m, 3);
      c.querySelector(`#${p}-msg`).textContent = Math.abs(m) < 0.06 ? 'Pendiente casi 0: tangente horizontal. Aquí hay un posible máximo o mínimo.' : m > 0 ? 'Pendiente positiva: la función crece en este punto.' : 'Pendiente negativa: la función decrece en este punto.';
      M.plot(svg, { xmin: o.v[0], xmax: o.v[1], ymin: o.v[2], ymax: o.v[3], fns, pts, height: hero ? undefined : undefined });
    }
    function setFn() {
      o = F[sel ? +sel.value : 0];
      sa.min = o.r[0]; sa.max = o.r[1]; sa.value = o.a0;
      draw();
    }
    if (sel) sel.onchange = setFn;
    sa.oninput = draw; if (sh) sh.oninput = draw;
    setFn();
    observers.push(observe(svg, draw));
  }

  // --- Unidad 3: analizador
  function critPoints(d, a, b) {
    const N = 3000, out = [];
    let px = null, ps = 0;
    for (let i = 0; i <= N; i++) {
      const x = a + (b - a) * i / N, v = d(x);
      if (isNaN(v)) { px = null; continue; }
      const s = v > 0 ? 1 : v < 0 ? -1 : 0;
      if (px !== null && s !== 0 && ps !== 0 && s !== ps) {
        let lo = px, hi = x;
        for (let k = 0; k < 60; k++) { const mid = (lo + hi) / 2, sm = Math.sign(d(mid)); if (sm === ps) lo = mid; else hi = mid; }
        out.push({ x: (lo + hi) / 2, type: ps > 0 ? 'máx' : 'mín' });
      }
      if (s !== 0) { px = x; ps = s; }
    }
    return out;
  }
  function analyzerLab(c) {
    const F = [
      { n: 'x³ − 6x² + 9x + 1', t: 'f(x)=x^3-6x^2+9x+1', dt: "f'(x)=3(x-1)(x-3)", f: (x) => x ** 3 - 6 * x * x + 9 * x + 1, d: (x) => 3 * x * x - 12 * x + 9, v: [-1, 5, -4, 8], dv: [-6, 12] },
      { n: '¼x⁴ − 2x²', t: R`f(x)=\tfrac14x^4-2x^2`, dt: "f'(x)=x^3-4x=x(x-2)(x+2)", f: (x) => 0.25 * x ** 4 - 2 * x * x, d: (x) => x ** 3 - 4 * x, v: [-3.2, 3.2, -5, 4], dv: [-8, 8] },
      { n: 'x·e^(−x)', t: 'f(x)=xe^{-x}', dt: "f'(x)=e^{-x}(1-x)", f: (x) => x * Math.exp(-x), d: (x) => Math.exp(-x) * (1 - x), v: [-1, 6, -1.5, 0.7], dv: [-1.5, 3] },
      { n: 'ln(x)/x', t: R`f(x)=\frac{\ln x}{x}`, dt: R`f'(x)=\frac{1-\ln x}{x^2}`, f: (x) => (x > 0 ? Math.log(x) / x : NaN), d: (x) => (x > 0 ? (1 - Math.log(x)) / (x * x) : NaN), v: [-0.5, 12, -1.5, 0.6], dv: [-0.3, 1.5] },
      { n: 'x/(x² + 1)', t: R`f(x)=\frac{x}{x^2+1}`, dt: R`f'(x)=\frac{1-x^2}{(x^2+1)^2}`, f: (x) => x / (x * x + 1), d: (x) => (1 - x * x) / (x * x + 1) ** 2, v: [-6, 6, -0.7, 0.7], dv: [-0.3, 1.1] },
      { n: 'x^(2/3)', t: 'f(x)=x^{2/3}', dt: R`f'(x)=\frac{2}{3\sqrt[3]{x}}`, f: (x) => Math.cbrt(x) ** 2, d: (x) => (x === 0 ? Infinity : 2 / (3 * Math.cbrt(x))), v: [-3, 3, -0.5, 2.5], dv: [-3, 3] }
    ];
    html(c, `<label for="an-sel" style="display:grid;gap:6px;max-width:340px;margin-bottom:10px">Función<select id="an-sel">${F.map((o, i) => `<option value="${i}">${esc(o.n)}</option>`).join('')}</select></label>
      <div class="lab"><div><div id="an-t"></div><svg class="plot" id="an-f" role="img" aria-label="Gráfica de f"></svg><div id="an-dt" style="margin-top:10px"></div><svg class="plot" id="an-d" role="img" aria-label="Gráfica de la derivada"></svg></div>
      <div><b>Tabla de signos de \\(f'\\)</b><div class="scroll"><table class="signs" id="an-tab"></table></div><div id="an-sum"></div></div></div>`);
    const sel = c.querySelector('#an-sel'), sf = c.querySelector('#an-f'), sd = c.querySelector('#an-d');
    let o, cps, bands;
    function compute() {
      o = F[+sel.value];
      cps = critPoints(o.d, o.v[0], o.v[1]);
      const edges = [o.v[0], ...cps.map((p) => p.x), o.v[1]];
      bands = [];
      for (let i = 0; i < edges.length - 1; i++) {
        const mid = (edges[i] + edges[i + 1]) / 2, s = o.d(mid);
        let a = edges[i];
        if (isNaN(s)) continue;
        if (i === 0 && isNaN(o.d(a + 1e-9))) { let lo = a, hi = mid; for (let k = 0; k < 50; k++) { const m = (lo + hi) / 2; if (isNaN(o.d(m))) lo = m; else hi = m; } a = hi; }
        bands.push({ a, b: edges[i + 1], up: s > 0 });
      }
      tex(o.t, c.querySelector('#an-t'));
      tex(o.dt, c.querySelector('#an-dt'));
      const iv = (b) => `(${b.a <= o.v[0] + 1e-6 ? '-\\infty' : fmt(b.a, 3)},\\ ${b.b >= o.v[1] - 1e-6 ? '\\infty' : fmt(b.b, 3)})`;
      const ivs = bands.map((b) => `<td>\\(${iv(b)}\\)</td>`);
      html(c.querySelector('#an-tab'), `<thead><tr><th>Intervalo</th>${ivs.join('')}</tr></thead><tbody><tr><th>\\(f'\\)</th>${bands.map((b) => `<td>${b.up ? '+' : '−'}</td>`).join('')}</tr><tr><th>\\(f\\)</th>${bands.map((b) => `<td>${b.up ? 'crece' : 'decrece'}</td>`).join('')}</tr></tbody>`);
      html(c.querySelector('#an-sum'), cps.length
        ? `<ul>${cps.map((p) => `<li>${p.type === 'máx' ? 'Máximo' : 'Mínimo'} local en \\(x=${fmt(p.x, 3)}\\), con \\(f=${fmt(o.f(p.x), 4)}\\): \\(f'\\) pasa de ${p.type === 'máx' ? '+ a −' : '− a +'}.</li>`).join('')}</ul>`
        : '<p>Sin extremos locales en este intervalo.</p>');
      draw();
    }
    function draw() {
      const bs = bands.map((b) => ({ a: b.a, b: b.b, color: b.up ? 'var(--c1)' : 'var(--acc)', opacity: 0.13 }));
      M.plot(sf, { xmin: o.v[0], xmax: o.v[1], ymin: o.v[2], ymax: o.v[3], bands: bs, fns: [{ f: o.f, color: 'var(--ink)' }],
        pts: cps.map((p) => ({ x: p.x, y: o.f(p.x), color: p.type === 'máx' ? 'var(--accink)' : 'var(--c1)', label: `${p.type} (${fmt(p.x, 2)}, ${fmt(o.f(p.x), 2)})` })) });
      M.plot(sd, { xmin: o.v[0], xmax: o.v[1], ymin: o.dv[0], ymax: o.dv[1], height: 170, bands: bs, fns: [{ f: o.d, color: 'var(--muted)' }],
        pts: cps.map((p) => ({ x: p.x, y: 0, r: 4.5, color: 'var(--ink)' })) });
    }
    sel.onchange = compute;
    compute();
    observers.push(observe(sf, draw));
  }

  function revenueLab(c) {
    const MOD = [
      { n: 'Lineal: q = 1000 − 20p', t: R`I(p)=p(1000-20p)`, q: (p) => 1000 - 20 * p, I: (p) => p * (1000 - 20 * p), dI: (p) => 1000 - 40 * p, pr: [0, 50], p0: 10, opt: 25, why: R`I'(p)=1000-40p=0\Rightarrow p=25` },
      { n: 'Exponencial: q = 2000e^(−0.05p)', t: R`I(p)=2000p\,e^{-0.05p}`, q: (p) => 2000 * Math.exp(-0.05 * p), I: (p) => 2000 * p * Math.exp(-0.05 * p), dI: (p) => 2000 * Math.exp(-0.05 * p) * (1 - 0.05 * p), pr: [0, 80], p0: 8, opt: 20, why: R`I'(p)=2000e^{-0.05p}(1-0.05p)=0\Rightarrow p=20` }
    ];
    html(c, `<div class="lab"><div><div id="rv-t"></div><svg class="plot" id="rv-svg" role="img" aria-label="Ingreso en función del precio"></svg></div>
      <div class="ctrl"><label for="rv-sel">Modelo de demanda<select id="rv-sel">${MOD.map((m, i) => `<option value="${i}">${esc(m.n)}</option>`).join('')}</select></label>
      ${range('rv-p', '<span id="rv-pl">Precio</span>', 0, 50, 0.5, 10)}
      ${readout([['rv-q', 'cantidad vendida q'], ['rv-i', 'ingreso I(p)'], ['rv-d', "I′(p)"]])}
      <p class="muted" id="rv-msg" style="margin:0"></p>
      <button class="btn sm ghost" id="rv-opt">Mostrar el óptimo</button><div id="rv-why"></div></div></div>`);
    const sel = c.querySelector('#rv-sel'), sp = c.querySelector('#rv-p'), svg = c.querySelector('#rv-svg');
    let m = MOD[0], show = false;
    function draw() {
      const p = +sp.value, I = m.I(p), Imax = m.I(m.opt);
      c.querySelector('#rv-pl').textContent = `Precio p = ${fmt(p, 1)}`;
      c.querySelector('#rv-q').textContent = fmt(m.q(p), 1);
      c.querySelector('#rv-i').textContent = fmt(I, 0);
      const d = m.dI(p);
      c.querySelector('#rv-d').textContent = fmt(d, 1);
      c.querySelector('#rv-msg').textContent = Math.abs(d) < 10 ? 'I′(p) ≈ 0: estás en el precio óptimo.' : d > 0 ? 'I′(p) > 0: subir el precio todavía aumenta el ingreso.' : 'I′(p) < 0: el precio es demasiado alto; bajarlo aumenta el ingreso.';
      const pts = [{ x: p, y: I, color: 'var(--acc)', label: fmt(I, 0) }];
      if (show) pts.push({ x: m.opt, y: Imax, color: 'var(--ink)', label: `máximo en p = ${m.opt}` });
      M.plot(svg, { xmin: m.pr[0], xmax: m.pr[1], ymin: -Imax * 0.06, ymax: Imax * 1.18, fns: [{ f: m.I, color: 'var(--c1)' }], pts, vlines: show ? [{ x: m.opt }] : [] });
    }
    function setM() {
      m = MOD[+sel.value]; show = false;
      sp.min = m.pr[0]; sp.max = m.pr[1]; sp.value = m.p0;
      tex(m.t, c.querySelector('#rv-t'));
      c.querySelector('#rv-why').innerHTML = '';
      draw();
    }
    sel.onchange = setM; sp.oninput = draw;
    c.querySelector('#rv-opt').onclick = () => { show = true; tex(m.why, c.querySelector('#rv-why')); draw(); };
    setM();
    observers.push(observe(svg, draw));
  }

  function interestLab(c) {
    html(c, `<div class="lab"><div><svg class="plot" id="in-svg" role="img" aria-label="Crecimiento de la inversión"></svg>
      <div class="scroll"><table id="in-tab"></table></div></div>
      <div class="ctrl"><label for="in-p">Inversión inicial P<input type="text" id="in-p" value="10000" inputmode="decimal"></label>
      <label for="in-r">Tasa anual r (%)<input type="text" id="in-r" value="6" inputmode="decimal"></label>
      <label for="in-t">Años t<input type="text" id="in-t" value="5" inputmode="decimal"></label>
      ${readout([['in-a', 'monto A = Pe^(rt)'], ['in-i', 'interés ganado'], ['in-e', 'tasa efectiva'], ['in-d', 'años para duplicar']])}</div></div>`);
    const g = (id) => parseFloat(String(c.querySelector('#' + id).value).replace(',', '.'));
    const svg = c.querySelector('#in-svg');
    const money = (v) => isFinite(v) ? v.toLocaleString('es', { maximumFractionDigits: 2, minimumFractionDigits: 2 }) : '–';
    function draw() {
      const P = g('in-p'), r = g('in-r') / 100, t = g('in-t');
      if (!(P > 0) || !(r > 0) || !(t > 0)) return;
      const A = P * Math.exp(r * t);
      c.querySelector('#in-a').textContent = money(A);
      c.querySelector('#in-i').textContent = money(A - P);
      c.querySelector('#in-e').textContent = fmt((Math.exp(r) - 1) * 100, 3) + ' %';
      c.querySelector('#in-d').textContent = fmt(Math.log(2) / r, 2);
      const rows = [['Anual (n = 1)', P * Math.pow(1 + r, t)], ['Mensual (n = 12)', P * Math.pow(1 + r / 12, 12 * t)], ['Diaria (n = 360)', P * Math.pow(1 + r / 360, 360 * t)], ['Continua (n → ∞)', A]];
      html(c.querySelector('#in-tab'), `<thead><tr><th>Capitalización</th><th>Monto a los ${fmt(t, 2)} años</th></tr></thead><tbody>${rows.map(([n, v], i) => `<tr><td>${n}</td><td${i === 3 ? ' style="font-weight:600;color:var(--accink)"' : ''}>${money(v)}</td></tr>`).join('')}</tbody>`);
      M.plot(svg, { xmin: 0, xmax: t * 1.05, ymin: 0, ymax: A * 1.15, height: 240, fns: [{ f: (x) => P * Math.exp(r * x), color: 'var(--c1)' }, { f: (x) => P * Math.pow(1 + r, Math.floor(x)), color: 'var(--muted)', dash: '4 4', width: 1.6 }], pts: [{ x: t, y: A, color: 'var(--acc)', label: money(A) }] });
    }
    c.querySelectorAll('input').forEach((i) => { i.oninput = draw; });
    draw();
    observers.push(observe(svg, draw));
  }

  // --- Unidad 4: mapa de calor y regresión
  function surfaceLab(c) {
    const F = [
      { n: 'x² + 2y² − 2xy − 4y + 5', t: 'f(x,y)=x^2+2y^2-2xy-4y+5', f: (x, y) => x * x + 2 * y * y - 2 * x * y - 4 * y + 5, r: [-1, 5, -1, 5], cp: [{ x: 2, y: 2, l: 'mínimo' }],
        info: R`f_x=2x-2y,\ f_y=4y-2x-4\Rightarrow(2,2).\ \ \Delta=2\cdot4-(-2)^2=4\gt0,\ f_{xx}\gt0:\ \text{mínimo},\ f=1` },
      { n: 'x³ − 3x + y² − 2y', t: 'g(x,y)=x^3-3x+y^2-2y', f: (x, y) => x ** 3 - 3 * x + y * y - 2 * y, r: [-2.2, 2.2, -1.3, 3.3], cp: [{ x: 1, y: 1, l: 'mínimo' }, { x: -1, y: 1, l: 'silla' }],
        info: R`g_x=3x^2-3,\ g_y=2y-2\Rightarrow(\pm1,1).\ \ \Delta=12x:\ (1,1)\ \text{mínimo},\ (-1,1)\ \text{silla}` },
      { n: '−x² − y² + 2x + 4y', t: 'h(x,y)=-x^2-y^2+2x+4y', f: (x, y) => -x * x - y * y + 2 * x + 4 * y, r: [-2, 4, -1, 5], cp: [{ x: 1, y: 2, l: 'máximo' }],
        info: R`h_x=-2x+2,\ h_y=-2y+4\Rightarrow(1,2).\ \ \Delta=4\gt0,\ h_{xx}\lt0:\ \text{máximo},\ h=5` }
    ];
    html(c, `<div class="lab"><div><div id="sf-t" style="margin-bottom:6px"></div><canvas class="heat" id="sf-c" style="color:var(--ink)" aria-label="Mapa de colores de la función"></canvas><p class="muted" id="sf-h" style="margin:6px 0 0">Pasa el cursor o toca el mapa.</p></div>
      <div class="ctrl"><label for="sf-sel">Función<select id="sf-sel">${F.map((o, i) => `<option value="${i}">${esc(o.n)}</option>`).join('')}</select></label><div class="key" id="sf-i" style="margin:0"></div>
      <div class="legend"><span style="--k:#0b4f85">valores bajos</span><span style="--k:#ff7a1a">valores altos</span></div></div></div>`);
    const cv = c.querySelector('#sf-c'), sel = c.querySelector('#sf-sel');
    const stops = [[11, 79, 133], [79, 179, 232], [238, 244, 248], [255, 178, 122], [255, 122, 26]];
    const col = (t) => { t = Math.max(0, Math.min(1, t)) * 4; const i = Math.min(3, Math.floor(t)), k = t - i; return stops[i].map((v, j) => v + (stops[i + 1][j] - v) * k); };
    let o = F[0];
    function draw() {
      const W = Math.max(240, Math.round(cv.clientWidth)), H = Math.round(W * 0.75);
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.width = W * dpr; cv.height = H * dpr;
      const ctx = cv.getContext('2d');
      const w = Math.round(W / 2), h = Math.round(H / 2);
      const img = ctx.createImageData(w, h);
      const [x0, x1, y0, y1] = o.r;
      const vals = new Float64Array(w * h);
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) vals[j * w + i] = o.f(x0 + (x1 - x0) * i / (w - 1), y1 - (y1 - y0) * j / (h - 1));
      const sorted = Array.from(vals).sort((a, b) => a - b);
      const lo = sorted[Math.floor(sorted.length * 0.02)], hi = sorted[Math.floor(sorted.length * 0.98)];
      for (let k = 0; k < vals.length; k++) {
        const t = (vals[k] - lo) / (hi - lo);
        let [r, g, b] = col(t);
        const band = (t * 12) % 1;
        if (band < 0.07 || band > 0.97) { r *= 0.7; g *= 0.7; b *= 0.7; }
        img.data.set([r, g, b, 255], k * 4);
      }
      const off = document.createElement('canvas');
      off.width = w; off.height = h;
      off.getContext('2d').putImageData(img, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(off, 0, 0, cv.width, cv.height);
      ctx.scale(dpr, dpr);
      const X = (x) => (x - x0) / (x1 - x0) * W, Y = (y) => (y1 - y) / (y1 - y0) * H;
      ctx.strokeStyle = 'rgba(16,34,58,.45)'; ctx.lineWidth = 1;
      if (x0 < 0 && x1 > 0) { ctx.beginPath(); ctx.moveTo(X(0), 0); ctx.lineTo(X(0), H); ctx.stroke(); }
      if (y0 < 0 && y1 > 0) { ctx.beginPath(); ctx.moveTo(0, Y(0)); ctx.lineTo(W, Y(0)); ctx.stroke(); }
      ctx.font = '600 14px Inter, sans-serif';
      o.cp.forEach((p) => {
        ctx.fillStyle = '#10223a'; ctx.beginPath(); ctx.arc(X(p.x), Y(p.y), 6, 0, 7); ctx.fill();
        ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke();
        const label = `${p.l} (${p.x}, ${p.y})`;
        ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.strokeText(label, X(p.x) + 10, Y(p.y) - 8);
        ctx.fillText(label, X(p.x) + 10, Y(p.y) - 8);
      });
      cv._map = { X0: x0, X1: x1, Y0: y0, Y1: y1, W, H };
    }
    cv.addEventListener('pointermove', (e) => {
      const m = cv._map; if (!m) return;
      const r = cv.getBoundingClientRect();
      const x = m.X0 + (e.clientX - r.left) / r.width * (m.X1 - m.X0), y = m.Y1 - (e.clientY - r.top) / r.height * (m.Y1 - m.Y0);
      c.querySelector('#sf-h').textContent = `x = ${fmt(x, 2)}, y = ${fmt(y, 2)}  →  f(x, y) = ${fmt(o.f(x, y), 3)}`;
    });
    function setF() { o = F[+sel.value]; tex(o.t, c.querySelector('#sf-t')); tex(o.info, c.querySelector('#sf-i')); draw(); }
    sel.onchange = setF;
    setF();
    observers.push(observe(cv, draw));
  }

  function regressionLab(c) {
    const sample = [[1, 3], [2, 5], [3, 6], [4, 8], [5, 11]];
    let pts = sample.map((p) => p.slice());
    html(c, `<div class="lab"><div><svg class="plot" id="rg-svg" role="img" aria-label="Datos y recta de regresión" style="cursor:crosshair"></svg>
      <div class="row-btns"><button class="btn sm ghost" id="rg-undo">Quitar último</button><button class="btn sm ghost" id="rg-clr">Borrar todo</button><button class="btn sm ghost" id="rg-ex">Datos de ejemplo</button></div></div>
      <div class="ctrl"><div id="rg-eq" class="key" style="margin:0"></div>${readout([['rg-n', 'n'], ['rg-sce', 'SCE (error)']])}
      <label for="rg-x">Predecir: valor de x<input type="text" id="rg-x" value="6" inputmode="decimal"></label><div id="rg-pred"></div></div></div>
      <div class="scroll" style="margin-top:14px"><table class="num" id="rg-tab"></table></div>`);
    const svg = c.querySelector('#rg-svg');
    const V = [0, 10, 0, 20];
    function fit() {
      const n = pts.length;
      if (n < 2) return null;
      let Sx = 0, Sy = 0, Sxy = 0, Sxx = 0;
      pts.forEach(([x, y]) => { Sx += x; Sy += y; Sxy += x * y; Sxx += x * x; });
      const den = n * Sxx - Sx * Sx;
      if (Math.abs(den) < 1e-12) return null;
      const b = (n * Sxy - Sx * Sy) / den, a = (Sy - b * Sx) / n;
      const sce = pts.reduce((s, [x, y]) => s + (a + b * x - y) ** 2, 0);
      return { n, Sx, Sy, Sxy, Sxx, a, b, sce };
    }
    function draw() {
      const F = fit();
      const segs = F ? pts.map(([x, y]) => ({ x1: x, y1: y, x2: x, y2: F.a + F.b * x, color: 'var(--acc)', dash: '3 3' })) : [];
      M.plot(svg, { xmin: V[0], xmax: V[1], ymin: V[2], ymax: V[3], fns: F ? [{ f: (x) => F.a + F.b * x, color: 'var(--c1)' }] : [], segs,
        pts: pts.map(([x, y]) => ({ x, y, color: 'var(--ink)', r: 5 })), onClick: (p) => { pts.push([Math.round(p.x * 10) / 10, Math.round(p.y * 10) / 10]); update(); } });
    }
    function update() {
      const F = fit();
      c.querySelector('#rg-n').textContent = pts.length;
      if (!F) {
        c.querySelector('#rg-eq').textContent = 'Agrega al menos dos puntos con distinta x.';
        c.querySelector('#rg-sce').textContent = '–'; c.querySelector('#rg-pred').innerHTML = '';
      } else {
        tex(R`y=${fmt(F.a, 4)}${F.b < 0 ? '-' : '+'}${fmt(Math.abs(F.b), 4)}\,x`.replace(/−/g, '-'), c.querySelector('#rg-eq'), true);
        c.querySelector('#rg-sce').textContent = fmt(F.sce, 3);
        const x = parseFloat(String(c.querySelector('#rg-x').value).replace(',', '.'));
        if (isFinite(x)) tex(R`\hat y(${fmt(x, 3).replace('−', '-')})=${fmt(F.a + F.b * x, 4).replace('−', '-')}`, c.querySelector('#rg-pred'));
      }
      const rows = pts.map(([x, y]) => `<tr><td>${fmt(x, 2)}</td><td>${fmt(y, 2)}</td><td>${fmt(x * y, 2)}</td><td>${fmt(x * x, 2)}</td></tr>`).join('');
      html(c.querySelector('#rg-tab'), `<thead><tr><th>\\(x\\)</th><th>\\(y\\)</th><th>\\(xy\\)</th><th>\\(x^2\\)</th></tr></thead><tbody>${rows}</tbody>${F ? `<tfoot><tr><th>\\(\\sum x=${fmt(F.Sx, 2)}\\)</th><th>\\(\\sum y=${fmt(F.Sy, 2)}\\)</th><th>\\(\\sum xy=${fmt(F.Sxy, 2)}\\)</th><th>\\(\\sum x^2=${fmt(F.Sxx, 2)}\\)</th></tr></tfoot>` : ''}`);
      draw();
    }
    c.querySelector('#rg-undo').onclick = () => { pts.pop(); update(); };
    c.querySelector('#rg-clr').onclick = () => { pts = []; update(); };
    c.querySelector('#rg-ex').onclick = () => { pts = sample.map((p) => p.slice()); update(); };
    c.querySelector('#rg-x').oninput = update;
    update();
    observers.push(observe(svg, draw));
  }

  if ('scrollRestoration' in history && location.hash.length > 1) history.scrollRestoration = 'manual';
  build();
  const ready = Promise.all([document.fonts ? document.fonts.ready : 0, new Promise((r) => setTimeout(r, 300))]);
  const legacy = location.hash.match(/^#\/(u[1-4]|practica|formulario)(?:\/(\w+))?/);
  if (legacy) {
    if (byId[legacy[1]] && legacy[2]) showTab(byId[legacy[1]], legacy[2]);
    history.replaceState(null, '', '#' + legacy[1]);
    ready.then(() => document.getElementById(legacy[1]).scrollIntoView({ behavior: 'auto' }));
  } else if (location.hash.length > 1) {
    const t = document.getElementById(location.hash.slice(1));
    if (t) ready.then(() => t.scrollIntoView({ behavior: 'auto' }));
  }
})();
