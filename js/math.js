// Analizador de expresiones, comprobación numérica y graficador SVG
(function (G) {
  'use strict';

  // ---------- Tokenizador / parser ----------
  const FN = {
    ln: Math.log, log: Math.log10, exp: Math.exp, sqrt: Math.sqrt, raiz: Math.sqrt,
    abs: Math.abs, sin: Math.sin, cos: Math.cos, tan: Math.tan, sen: Math.sin
  };
  const CONST = { e: Math.E, pi: Math.PI };

  function normalize(s) {
    return String(s)
      .toLowerCase()
      .replace(/[−–—]/g, '-')
      .replace(/[·×∙]/g, '*')
      .replace(/÷/g, '/')
      .replace(/√/g, 'sqrt')
      .replace(/π/g, 'pi')
      .replace(/²/g, '^2').replace(/³/g, '^3')
      .replace(/\*\*/g, '^')
      .replace(/,/g, '.')
      .replace(/\s+/g, '');
  }

  function tokenize(src, vars) {
    const s = normalize(src);
    const out = [];
    let i = 0;
    while (i < s.length) {
      const c = s[i];
      if (/[0-9.]/.test(c)) {
        let j = i;
        while (j < s.length && /[0-9.]/.test(s[j])) j++;
        const v = parseFloat(s.slice(i, j));
        if (isNaN(v)) throw new Error('Número inválido');
        out.push({ t: 'num', v });
        i = j;
      } else if (/[a-z]/.test(c)) {
        let j = i;
        while (j < s.length && /[a-z]/.test(s[j])) j++;
        let word = s.slice(i, j);
        // separar palabras como "xy", "xln", "ex" en piezas conocidas
        while (word.length) {
          let found = null;
          for (const k of Object.keys(FN).sort((a, b) => b.length - a.length)) {
            if (word.startsWith(k)) { found = { t: 'fn', v: k }; break; }
          }
          if (!found && word.startsWith('pi')) found = { t: 'const', v: 'pi', len: 2 };
          if (!found && vars.includes(word[0])) found = { t: 'var', v: word[0], len: 1 };
          if (!found && word[0] === 'e') found = { t: 'const', v: 'e', len: 1 };
          if (!found) throw new Error('No reconozco "' + word + '"');
          out.push(found);
          word = word.slice(found.len || found.v.length);
        }
        i = j;
      } else if ('+-*/^()'.includes(c)) {
        out.push({ t: 'op', v: c });
        i++;
      } else if (c === '[' || c === '{') { out.push({ t: 'op', v: '(' }); i++; }
      else if (c === ']' || c === '}') { out.push({ t: 'op', v: ')' }); i++; }
      else throw new Error('Carácter no válido: ' + c);
    }
    // multiplicación implícita
    const res = [];
    for (let k = 0; k < out.length; k++) {
      const a = res[res.length - 1], b = out[k];
      const endsVal = a && (a.t === 'num' || a.t === 'var' || a.t === 'const' || (a.t === 'op' && a.v === ')'));
      const startsVal = b.t === 'num' || b.t === 'var' || b.t === 'const' || b.t === 'fn' || (b.t === 'op' && b.v === '(');
      if (endsVal && startsVal) res.push({ t: 'op', v: '*' });
      res.push(b);
    }
    return res;
  }

  // Gramática: expr = term (('+'|'-') term)* ; term = unary (('*'|'/') unary)*
  // unary = '-' unary | power ; power = atom ('^' unary)?
  function parse(src, vars) {
    vars = vars || ['x'];
    const tk = tokenize(src, vars);
    let p = 0;
    const peek = () => tk[p];
    const isOp = (v) => tk[p] && tk[p].t === 'op' && tk[p].v === v;
    function expr() {
      let n = term();
      while (isOp('+') || isOp('-')) { const o = tk[p++].v; const r = term(); n = { o, a: n, b: r }; }
      return n;
    }
    function term() {
      let n = unary();
      while (isOp('*') || isOp('/')) { const o = tk[p++].v; const r = unary(); n = { o, a: n, b: r }; }
      return n;
    }
    function unary() {
      if (isOp('-')) { p++; return { o: 'neg', a: unary() }; }
      if (isOp('+')) { p++; return unary(); }
      return power();
    }
    function power() {
      const base = atom();
      if (isOp('^')) { p++; return { o: '^', a: base, b: unary() }; }
      return base;
    }
    function atom() {
      const t = peek();
      if (!t) throw new Error('Expresión incompleta');
      if (t.t === 'num') { p++; return { o: 'num', v: t.v }; }
      if (t.t === 'const') { p++; return { o: 'num', v: CONST[t.v] }; }
      if (t.t === 'var') { p++; return { o: 'var', v: t.v }; }
      if (t.t === 'fn') {
        p++;
        let arg;
        if (isOp('(')) { p++; arg = expr(); if (!isOp(')')) throw new Error('Falta ")"'); p++; }
        else arg = power();
        // permitir ln x^2  -> ln(x^2) se maneja arriba; ln(x)^2 -> (ln x)^2
        let node = { o: 'fn', f: t.v, a: arg };
        if (isOp('^')) { p++; node = { o: '^', a: node, b: unary() }; }
        return node;
      }
      if (isOp('(')) {
        p++; const n = expr();
        if (!isOp(')')) throw new Error('Falta ")"');
        p++; return n;
      }
      throw new Error('Símbolo inesperado');
    }
    const tree = expr();
    if (p < tk.length) throw new Error('Sobra algo al final');
    return tree;
  }

  function evalTree(n, env) {
    switch (n.o) {
      case 'num': return n.v;
      case 'var': return env[n.v];
      case 'neg': return -evalTree(n.a, env);
      case '+': return evalTree(n.a, env) + evalTree(n.b, env);
      case '-': return evalTree(n.a, env) - evalTree(n.b, env);
      case '*': return evalTree(n.a, env) * evalTree(n.b, env);
      case '/': return evalTree(n.a, env) / evalTree(n.b, env);
      case '^': {
        const a = evalTree(n.a, env), b = evalTree(n.b, env);
        if (a < 0 && !Number.isInteger(b)) {
          // raíces impares de negativos: (−8)^(1/3)
          const inv = 1 / b;
          if (Math.abs(inv - Math.round(inv)) < 1e-9 && Math.round(inv) % 2 !== 0) return -Math.pow(-a, b);
        }
        return Math.pow(a, b);
      }
      case 'fn': return FN[n.f](evalTree(n.a, env));
    }
    return NaN;
  }

  function compile(src, vars) {
    const tree = parse(src, vars);
    return (env) => evalTree(tree, typeof env === 'number' ? { x: env } : env);
  }

  // Compara dos expresiones en puntos aleatorios del dominio
  function sameExpr(user, ref, opts) {
    opts = opts || {};
    const vars = opts.vars || ['x'];
    let fu, fr;
    try { fu = compile(user, vars); } catch (e) { return { ok: false, err: e.message }; }
    fr = typeof ref === 'function' ? ref : compile(ref, vars);
    const lo = opts.lo != null ? opts.lo : -3, hi = opts.hi != null ? opts.hi : 3;
    let valid = 0, tries = 0;
    let seed = 12345;
    const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    while (valid < 8 && tries < 200) {
      tries++;
      const env = {};
      vars.forEach((v) => { env[v] = +(lo + (hi - lo) * rnd()).toFixed(4); });
      const r = fr(env);
      if (!isFinite(r) || Math.abs(r) > 1e8) continue;
      const u = fu(env);
      if (!isFinite(u)) return { ok: false };
      if (Math.abs(u - r) > 1e-5 * Math.max(1, Math.abs(r))) return { ok: false };
      valid++;
    }
    return { ok: valid >= 3 };
  }

  // Lee una respuesta numérica: admite fracciones, "inf", "no existe", e, raíces...
  function readNumber(s) {
    const t = normalize(s);
    if (!t) return null;
    if (/^(ne|noexiste|nohay|∄|dne)$/.test(t)) return 'NE';
    if (/^(\+?inf|\+?infinito|\+?∞|oo|\+oo)$/.test(t)) return Infinity;
    if (/^(-inf|-infinito|-∞|-oo)$/.test(t)) return -Infinity;
    try {
      const v = compile(t, [])({});
      return isFinite(v) ? v : null;
    } catch (e) { return null; }
  }

  function matchNumber(user, ans, tol) {
    const u = readNumber(user);
    if (u === null) return false;
    if (ans === 'NE' || u === 'NE') return u === ans;
    if (!isFinite(ans) || !isFinite(u)) return u === ans;
    tol = tol != null ? tol : 0.01;
    return Math.abs(u - ans) <= tol * Math.max(1, Math.abs(ans)) || Math.abs(u - ans) < 0.0051;
  }

  // lista de valores ("-2; 3", "-2, 3", "a = 1 y a = 3"): en una lista la coma separa valores
  function readList(s) {
    const t = String(s).replace(/[{}]/g, ' ').replace(/\b[a-z]\s*=/gi, ' ').trim();
    if (!t) return null;
    const parts = (t.includes(';') ? t.split(';') : t.split(/,|\s+[yo]\s+/i)).map((q) => q.trim()).filter(Boolean);
    const vals = parts.map(readNumber);
    if (!vals.length || vals.some((v) => typeof v !== 'number' || !isFinite(v))) return null;
    return vals;
  }
  // mismo conjunto de números, sin importar orden ni repeticiones
  function matchSet(user, set, tol) {
    const v = readList(user);
    if (!v) return false;
    tol = tol != null ? tol : 0.01;
    const close = (a, b) => Math.abs(a - b) <= tol * Math.max(1, Math.abs(b)) || Math.abs(a - b) < 0.0051;
    const uniq = (arr) => arr.reduce((o, x) => (o.some((y) => close(x, y)) ? o : o.concat([x])), []);
    const u = uniq(v), w = uniq(set);
    return u.length === w.length && w.every((x) => u.some((y) => close(y, x)));
  }

  // ---------- Graficador SVG ----------
  const NS = 'http://www.w3.org/2000/svg';
  function el(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  function niceStep(range, px) {
    const target = range / Math.max(2, px / 70);
    const p = Math.pow(10, Math.floor(Math.log10(target)));
    const m = target / p;
    return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p;
  }
  const fmtTick = (v) => {
    const r = Math.round(v * 1e6) / 1e6;
    return Math.abs(r) >= 1e4 ? r.toExponential(0) : String(r);
  };

  // cfg: {xmin,xmax,ymin,ymax, fns:[{f,color,dash,width,domain:[a,b]}], pts:[{x,y,open,color,label}], vlines:[{x,color}], hgrid:true, onClick}
  function plot(svg, cfg) {
    const W = Math.max(200, svg.clientWidth || svg.parentNode.clientWidth || 400);
    const H = cfg.height || Math.round(Math.min(380, Math.max(220, W * 0.62)));
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.setAttribute('height', H);
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    const { xmin, xmax, ymin, ymax } = cfg;
    const pad = 4;
    const X = (x) => pad + (x - xmin) / (xmax - xmin) * (W - 2 * pad);
    const Y = (y) => H - pad - (y - ymin) / (ymax - ymin) * (H - 2 * pad);
    svg._X = X; svg._Y = Y;
    svg._inv = (px, py) => ({ x: xmin + (px - pad) / (W - 2 * pad) * (xmax - xmin), y: ymin + (H - pad - py) / (H - 2 * pad) * (ymax - ymin) });
    const g = el('g', {}, svg);
    // rejilla
    const sx = niceStep(xmax - xmin, W), sy = niceStep(ymax - ymin, H);
    for (let x = Math.ceil(xmin / sx) * sx; x <= xmax + 1e-9; x += sx) {
      el('line', { x1: X(x), x2: X(x), y1: 0, y2: H, class: 'grid' }, g);
      if (Math.abs(x) > 1e-9) {
        const t = el('text', { x: X(x) + 3, y: Math.min(H - 6, Math.max(12, Y(0) + 14)), class: 'tick' }, g);
        t.textContent = fmtTick(x);
      }
    }
    for (let y = Math.ceil(ymin / sy) * sy; y <= ymax + 1e-9; y += sy) {
      el('line', { x1: 0, x2: W, y1: Y(y), y2: Y(y), class: 'grid' }, g);
      if (Math.abs(y) > 1e-9) {
        const t = el('text', { x: Math.min(W - 40, Math.max(4, X(0) + 4)), y: Y(y) - 3, class: 'tick' }, g);
        t.textContent = fmtTick(y);
      }
    }
    if (ymin <= 0 && ymax >= 0) el('line', { x1: 0, x2: W, y1: Y(0), y2: Y(0), class: 'axis' }, g);
    if (xmin <= 0 && xmax >= 0) el('line', { x1: X(0), x2: X(0), y1: 0, y2: H, class: 'axis' }, g);

    (cfg.bands || []).forEach((b) => {
      el('rect', { x: X(b.a), y: 0, width: Math.max(0, X(b.b) - X(b.a)), height: H, fill: b.color, opacity: b.opacity || 0.12 }, g);
    });
    (cfg.vlines || []).forEach((v) => {
      el('line', { x1: X(v.x), x2: X(v.x), y1: 0, y2: H, stroke: v.color || 'var(--muted)', 'stroke-dasharray': '4 4', 'stroke-width': 1.5 }, g);
    });

    const N = Math.round(W * 1.5);
    (cfg.fns || []).forEach((fn) => {
      const a = fn.domain ? Math.max(xmin, fn.domain[0]) : xmin;
      const b = fn.domain ? Math.min(xmax, fn.domain[1]) : xmax;
      let d = '', pen = false, prevY = null;
      const span = ymax - ymin;
      for (let i = 0; i <= N; i++) {
        let x = a + (b - a) * i / N;
        if (fn.domain && fn.open) {
          if (i === 0 && fn.open[0]) x += 1e-9;
          if (i === N && fn.open[1]) x -= 1e-9;
        }
        let y;
        try { y = fn.f(x); } catch (e) { y = NaN; }
        if (!isFinite(y) || y > ymax + span * 4 || y < ymin - span * 4 || (prevY !== null && Math.abs(y - prevY) > span * 1.5)) {
          pen = false; prevY = isFinite(y) ? y : null; continue;
        }
        d += (pen ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(y).toFixed(1);
        pen = true; prevY = y;
      }
      el('path', { d, fill: 'none', stroke: fn.color || 'var(--c1)', 'stroke-width': fn.width || 2.6, 'stroke-dasharray': fn.dash || '', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
    });

    (cfg.segs || []).forEach((s) => {
      el('line', { x1: X(s.x1), y1: Y(s.y1), x2: X(s.x2), y2: Y(s.y2), stroke: s.color || 'var(--muted)', 'stroke-width': s.width || 1.5, 'stroke-dasharray': s.dash || '' }, g);
    });

    (cfg.pts || []).forEach((pt) => {
      if (!isFinite(pt.y)) return;
      el('circle', { cx: X(pt.x), cy: Y(pt.y), r: pt.r || 5.5, fill: pt.open ? 'var(--bg)' : (pt.color || 'var(--c1)'), stroke: pt.color || 'var(--c1)', 'stroke-width': 2.2 }, g);
      if (pt.label) {
        const right = X(pt.x) < W - 120;
        const t = el('text', { x: X(pt.x) + (right ? 9 : -9), y: Y(pt.y) - 9, class: 'plabel', 'text-anchor': right ? 'start' : 'end' }, g);
        t.textContent = pt.label;
      }
    });
    if (cfg.onClick) {
      svg.onclick = (ev) => {
        const r = svg.getBoundingClientRect();
        const px = (ev.clientX - r.left) * (W / r.width), py = (ev.clientY - r.top) * (H / r.height);
        cfg.onClick(svg._inv(px, py));
      };
    }
  }

  // Formateo de números en español
  function fmt(v, d) {
    if (v === Infinity) return '∞';
    if (v === -Infinity) return '−∞';
    if (!isFinite(v)) return '∄';
    d = d == null ? 4 : d;
    const r = Math.round(v * Math.pow(10, d)) / Math.pow(10, d);
    return String(r).replace('-', '−');
  }

  G.CalcMath = { parse, compile, sameExpr, readNumber, matchNumber, readList, matchSet, plot, fmt, normalize };
})(typeof window !== 'undefined' ? window : globalThis);
