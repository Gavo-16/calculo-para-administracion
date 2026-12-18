// Generadores de ejercicios aleatorios (práctica ilimitada)
(function (G) {
  'use strict';
  const R = String.raw;

  const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const nz = (a, b) => { let v = 0; while (v === 0) v = ri(a, b); return v; };
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  const r4 = (v) => Math.round(v * 1e4) / 1e4;

  // fracción reducida en TeX
  function fr(n, d) {
    if (d < 0) { n = -n; d = -d; }
    const g = gcd(n, d); n /= g; d /= g;
    if (d === 1) return String(n);
    return (n < 0 ? '-' : '') + R`\frac{${Math.abs(n)}}{${d}}`;
  }
  // coeficiente delante de algo (1 → "", -1 → "-")
  function cf(c, first) {
    const s = c < 0 ? '-' : (first ? '' : '+');
    const a = Math.abs(c);
    return s + (a === 1 ? '' : a);
  }
  function num(c, first) { return (c < 0 ? '-' : (first ? '' : '+')) + Math.abs(c); }
  function xp(e, v) { v = v || 'x'; return e === 0 ? '' : e === 1 ? v : v + '^{' + e + '}'; }
  // polinomio desde lista de [coef, exp] (exp descendentes)
  function polyTeX(terms, v) {
    let s = '', first = true;
    terms.forEach(([c, e]) => {
      if (c === 0) return;
      s += e === 0 ? num(c, first) : cf(c, first) + xp(e, v);
      first = false;
    });
    return s || '0';
  }
  function polyStr(terms, v) {
    v = v || 'x';
    return terms.filter(([c]) => c !== 0).map(([c, e]) => `(${c})*${v}^${e}`).join('+') || '0';
  }
  const evalPoly = (terms, x) => terms.reduce((s, [c, e]) => s + c * Math.pow(x, e), 0);

  // ---------------------------------------------------------------- Unidad 1
  // factor lineal (x − r) en TeX: r = 0 → "x"
  const lin = (r, v) => { v = v || 'x'; return r === 0 ? v : (r > 0 ? `(${v}-${r})` : `(${v}+${-r})`); };
  const ops = (s) => (s > 0 ? '+' : '-');
  const typeOpts = ['removible', 'salto', 'infinita'];
  // producto (x−a)(x−b) escribiendo primero el factor x si alguna raíz es 0
  const zeroFirst = (a, b) => (b === 0 ? lin(b) + lin(a) : lin(a) + lin(b));

  // 0/0 con las tres técnicas del curso: factor común, diferencia de cuadrados e inspección
  function limFact() {
    let a, b, c;
    do { a = ri(-4, 4); b = ri(-5, 5); c = ri(-5, 5); } while (b === a || c === a || b === c);
    const k = pick([1, 1, 1, 2, -1, 3]);
    const N = [[k, 2], [-k * (a + b), 1], [k * a * b, 0]];
    const D = [[1, 2], [-(a + c), 1], [a * c, 0]];
    const ans = k * (a - b) / (a - c);
    const kk = k === 1 ? '' : k === -1 ? '-' : k;
    const _t = { f: `(${polyStr(N)})/(${polyStr(D)})`, at: a };
    const how = (r, s) => (r === 0 || s === 0 ? 'factor común' : r === -s ? 'diferencia de cuadrados' : 'inspección');
    return {
      type: 'num', ans, _t,
      q: R`\(\displaystyle\lim_{x\to ${a}}\frac{${polyTeX(N)}}{${polyTeX(D)}}\)`,
      hint: R`Al sustituir \(x=${a}\) da \(\frac00\): \(${lin(a)}\) es factor de ambos. Use factor común, diferencia de cuadrados o inspección.`,
      sol: [
        R`Sustituir da \(\frac00\). Arriba: ${k !== 1 ? 'factor común ' + k + ' y ' : ''}${how(a, b)}; abajo: ${how(a, c)}.`,
        R`\(\displaystyle\frac{${kk}${lin(a)}${lin(b)}}{${lin(a)}${lin(c)}}=\frac{${kk}${lin(b)}}{${lin(c)}}\)`,
        R`Sustituyendo \(x=${a}\): \(\displaystyle\frac{${k * (a - b)}}{${a - c}}=${fr(k * (a - b), a - c)}\)`]
    };
  }

  // 0/0 con raíces: multiplicar por el conjugado arriba o abajo
  function limRac() {
    const s = ri(1, 5), k = pick([1, 1, 2, 3]), a = ri(-3, 6);
    const p = s * s - k * a;
    const rad = polyTeX([[k, 1], [p, 0]]), xa = polyTeX([[1, 1], [-a, 0]]);
    const kxa = k === 1 ? xa : `${k}${lin(a)}`;
    const top = Math.random() < 0.55;
    const conj = R`\sqrt{${rad}}+${s}`;
    if (top) {
      return {
        type: 'num', ans: k / (2 * s), _t: { f: `(sqrt((${k})*x+(${p}))-${s})/(x-(${a}))`, at: a },
        q: R`\(\displaystyle\lim_{x\to ${a}}\frac{\sqrt{${rad}}-${s}}{${xa}}\)`,
        hint: R`Da \(\frac00\). Multiplique arriba y abajo por el conjugado \(${conj}\).`,
        sol: [
          R`Sustituir: \(\frac{\sqrt{${s * s}}-${s}}{0}=\frac00\). Multiplicamos por \(${conj}\) arriba y abajo.`,
          R`Arriba queda \((${rad})-${s * s}=${kxa}\): \(\displaystyle\frac{${kxa}}{${lin(a)}\left(${conj}\right)}=\frac{${k}}{${conj}}\)`,
          R`Sustituyendo: \(\frac{${k}}{${s}+${s}}=${fr(k, 2 * s)}\)`]
      };
    }
    return {
      type: 'num', ans: 2 * s / k, _t: { f: `(x-(${a}))/(sqrt((${k})*x+(${p}))-${s})`, at: a },
      q: R`\(\displaystyle\lim_{x\to ${a}}\frac{${xa}}{\sqrt{${rad}}-${s}}\)`,
      hint: R`La raíz está abajo: multiplique arriba y abajo por \(${conj}\).`,
      sol: [
        R`Sustituir da \(\frac00\). Multiplicamos arriba y abajo por el conjugado \(${conj}\).`,
        R`Abajo queda \((${rad})-${s * s}=${kxa}\): \(\displaystyle\frac{${lin(a)}\left(${conj}\right)}{${kxa}}=\frac{${conj}}{${k}}\)`,
        R`Sustituyendo: \(\frac{${s}+${s}}{${k}}=${fr(2 * s, k)}\)`]
    };
  }

  // constante no nula entre cero: análisis de signos
  function limSign() {
    const a = ri(-5, 5);
    let p, q;
    do { p = nz(-4, 4); q = ri(-8, 8); } while (p * a + q === 0);
    const Nv = p * a + q, sN = Math.sign(Nv), nT = polyTeX([[p, 1], [q, 0]]), nf = `((${p})*x+(${q}))`;
    const kind = pick(['side', 'side', 'sq', 'bi', 'two']);
    const inf = (s) => (s > 0 ? R`+\infty` : R`-\infty`);
    const near = (side) => (a + (side === '+' ? 0.001 : -0.001)).toFixed(3);
    const tag = ' <span class="muted">(inf, -inf o NE)</span>';
    const first = R`Sustituir: el numerador tiende a \(${Nv}\) y el denominador a \(0\). La forma \(\frac{${Nv}}{0}\) no es indeterminada: cada límite lateral es \(+\infty\) o \(-\infty\).`;
    if (kind === 'side' || kind === 'bi') {
      const D = polyTeX([[1, 1], [-a, 0]]);
      if (kind === 'side') {
        const side = pick(['-', '+']), sd = side === '+' ? 1 : -1;
        return {
          type: 'num', ans: sN * sd * Infinity, _t: { f: nf + `/(x-(${a}))`, at: a, side },
          q: R`\(\displaystyle\lim_{x\to ${a}^{${side}}}\frac{${nT}}{${D}}\)` + tag,
          hint: R`¿Qué signo tiene \(${D}\) si \(x\) está un poco ${side === '+' ? 'a la derecha' : 'a la izquierda'} de \(${a}\)?`,
          sol: [first, R`Si \(x\to${a}^{${side}}\) (por ejemplo \(x=${near(side)}\)), \(${D}\to0^{${side}}\).`, R`\(\frac{${Nv}}{0^{${side}}}=${inf(sN * sd)}\)`]
        };
      }
      return {
        type: 'num', ans: 'NE', _t: { f: nf + `/(x-(${a}))`, at: a },
        q: R`\(\displaystyle\lim_{x\to ${a}}\frac{${nT}}{${D}}\)` + tag,
        hint: 'Es un límite bilateral: analice los dos lados por separado.',
        sol: [first, R`Por la izquierda \(${D}\to0^-\): \(${inf(-sN)}\). Por la derecha \(${D}\to0^+\): \(${inf(sN)}\).`, 'Los límites laterales son distintos: el límite no existe.']
      };
    }
    if (kind === 'sq') {
      const D = `${lin(a)}^2`;
      return {
        type: 'num', ans: sN * Infinity, _t: { f: nf + `/((x-(${a}))^2)`, at: a },
        q: R`\(\displaystyle\lim_{x\to ${a}}\frac{${nT}}{${D}}\)` + tag,
        hint: 'Un cuadrado nunca es negativo.',
        sol: [first, R`\(${D}\gt0\) para \(x\neq${a}\): tiende a \(0^+\) por ambos lados.`, R`\(\frac{${Nv}}{0^+}=${inf(sN)}\) por los dos lados.`]
      };
    }
    let b;
    do { b = ri(-5, 5); } while (b === a);
    const side = pick(['-', '+']), sd = side === '+' ? 1 : -1, sD = Math.sign(a - b) * sd;
    const D = (a === 0 || b === 0) ? zeroFirst(a, b) : (Math.random() < 0.5 ? lin(a) + lin(b) : lin(b) + lin(a));
    return {
      type: 'num', ans: sN * sD * Infinity, _t: { f: nf + `/((x-(${a}))*(x-(${b})))`, at: a, side },
      q: R`\(\displaystyle\lim_{x\to ${a}^{${side}}}\frac{${nT}}{${D}}\)` + tag,
      hint: R`Solo el factor \(${lin(a)}\) se anula; el otro tiende a un número con signo conocido.`,
      sol: [first, R`\(${lin(b)}\to${a - b}\) y \(${lin(a)}\to0^{${side}}\), así que el denominador \(\to0^{${ops(sD)}}\).`, R`\(\frac{${Nv}}{0^{${ops(sD)}}}=${inf(sN * sD)}\)`]
    };
  }

  // cocientes con radicales: términos dominantes, índice par → |x|
  function limRad() {
    const toInf = Math.random() < 0.4, s = toInf ? 1 : -1;
    const X = toInf ? R`\infty` : R`-\infty`;
    const kind = pick(['top', 'top', 'bot', 'cube']);
    const C = nz(-6, 6), d = ri(-7, 7), b = nz(-6, 6);
    const lineal = polyTeX([[C, 1], [d, 0]]);
    const absx = R`Índice par: \(\sqrt{x^2}=|x|\). Como \(x\to${X}\), \(|x|=${s > 0 ? 'x' : '-x'}\).`;
    if (kind === 'cube') {
      const A = ri(1, 3);
      return {
        type: 'num', ans: A / C, _t: { f: `((${A * A * A})*x^3+(${b})*x^2)^(1/3)/((${C})*x+(${d}))`, at: toInf ? 'inf' : '-inf' },
        q: R`\(\displaystyle\lim_{x\to${X}}\frac{\sqrt[3]{${polyTeX([[A * A * A, 3], [b, 2]])}}}{${lineal}}\)`,
        hint: R`Índice impar: \(\sqrt[3]{x^3}=x\), sin valor absoluto.`,
        sol: [R`Términos dominantes: \(\displaystyle\lim\frac{\sqrt[3]{${A * A * A}x^3}}{${cf(C, true)}x}=\lim\frac{${A === 1 ? '' : A}x}{${cf(C, true)}x}\)`, toInf ? R`Índice impar: \(\sqrt[3]{x^3}=x\). Queda \(${fr(A, C)}\).` : R`Índice impar, así que no aparece \(|x|\) aunque \(x\) sea negativo: \(${fr(A, C)}\).`]
      };
    }
    // radicando: cuadrado perfecto casi siempre; a veces no (respuesta con raíz)
    const perfect = Math.random() < 0.75;
    const A = perfect ? ri(1, 5) : null, K = perfect ? A * A : pick([2, 3, 5, 6, 7]);
    const rt = perfect ? (A === 1 ? '' : String(A)) : R`\sqrt{${K}}\,`;
    const val = perfect ? A : Math.sqrt(K);
    const sig = (v) => (v < 0 ? '-' : '');
    if (kind === 'top') {
      const ans = s * val / C, _t = { f: `sqrt((${K})*x^2+(${b})*x)/((${C})*x+(${d}))`, at: toInf ? 'inf' : '-inf' };
      const ansT = perfect ? fr(s * A, C) : (Math.abs(C) === 1 ? R`${sig(s * C)}\sqrt{${K}}` : R`${sig(s * C)}\frac{\sqrt{${K}}}{${Math.abs(C)}}`);
      return {
        type: 'num', ans, _t,
        q: R`\(\displaystyle\lim_{x\to${X}}\frac{\sqrt{${polyTeX([[K, 2], [b, 1]])}}}{${lineal}}\)`,
        hint: R`Conserve el término dominante dentro de la raíz y recuerde que \(\sqrt{x^2}=|x|\).${perfect ? '' : ' Puede escribir sqrt(' + K + ')/' + Math.abs(C) + '.'}`,
        sol: [R`Términos dominantes: \(\displaystyle\lim\frac{\sqrt{${K}x^2}}{${cf(C, true)}x}=\lim\frac{${rt}|x|}{${cf(C, true)}x}\)`, absx, R`\(\displaystyle\lim\frac{${s > 0 ? rt + 'x' : rt + '(-x)'}}{${cf(C, true)}x}=${ansT}\)`]
      };
    }
    const c0 = ri(1, 9);
    const ans = s * C / val, _t = { f: `((${C})*x+(${d}))/sqrt((${K})*x^2+(${c0}))`, at: toInf ? 'inf' : '-inf' };
    const ansT = perfect ? fr(s * C, A) : R`${sig(s * C)}\frac{${Math.abs(C)}}{\sqrt{${K}}}`;
    return {
      type: 'num', ans, _t,
      q: R`\(\displaystyle\lim_{x\to${X}}\frac{${lineal}}{\sqrt{${polyTeX([[K, 2], [c0, 0]])}}}\)`,
      hint: R`Abajo, \(\sqrt{${K}x^2}=${rt}|x|\). ¿Cuánto vale \(|x|\) si \(x\to${X}\)?`,
      sol: [R`Términos dominantes: \(\displaystyle\lim\frac{${cf(C, true)}x}{\sqrt{${K}x^2}}=\lim\frac{${cf(C, true)}x}{${rt}|x|}\)`, absx, R`\(\displaystyle\lim\frac{${cf(C, true)}x}{${s > 0 ? rt + 'x' : rt + '(-x)'}}=${ansT}\)`]
    };
  }

  // exponenciales y logaritmos en el infinito
  const EB = [[2, '2', R`\tfrac12`], [3, '3', R`\tfrac13`], [4, '4', R`\tfrac14`], [5, '5', R`\tfrac15`],
    [0.5, '(0.5)', '2'], [0.2, '(0.2)', '5'], [0.4, '(0.4)', '2.5'], [2 / 3, R`\left(\tfrac23\right)`, R`\tfrac32`]];
  function limExpLog() {
    return Math.random() < 0.5 ? limExp() : limLog();
  }
  function limExp() {
    const toInf = Math.random() < 0.6;
    const X = toInf ? R`\infty` : R`-\infty`;
    const term = () => { const [b, bt, inv] = pick(EB); const neg = Math.random() < 0.35; const e = neg ? 1 / b : b; return { tex: `${bt}^{${neg ? '-t' : 't'}}`, fs: `(${b})^(${neg ? '-x' : 'x'})`, neg, inv, e, big: (e > 1) === toInf }; };
    let T1, T2;
    do { T1 = term(); T2 = term(); } while (T1.big && T2.big);
    const P = ri(-6, 6), Q = ri(1, 6), c1 = nz(-3, 4), c2 = ri(1, 4);
    const co = (c) => (Math.abs(c) === 1 ? '' : Math.abs(c) + R`\cdot `);
    const Ntex = (P !== 0 ? P : '') + (c1 < 0 ? '-' : (P !== 0 ? '+' : '')) + co(c1) + T1.tex;
    const Dtex = `${Q}+${co(c2)}${T2.tex}`;
    const say = (T) => `\\(${T.tex}${T.neg ? `=\\left(${T.inv}\\right)^{t}` : ''}\\to${T.big ? '+\\infty' : '0'}\\)`;
    let ans, last;
    if (T2.big) { ans = 0; last = R`El numerador tiende a \(${P}\) y el denominador crece sin cota: \(\frac{${P}}{+\infty}=0\).`; }
    else if (T1.big) { ans = Math.sign(c1) * Infinity; last = R`El numerador tiende a \(${c1 > 0 ? '+' : '-'}\infty\) y el denominador a \(${Q}\gt0\): el límite es \(${c1 > 0 ? '+' : '-'}\infty\).`; }
    else { ans = P / Q; last = R`Queda \(\frac{${P}+0}{${Q}+0}=${fr(P, Q)}\).`; }
    return {
      type: 'num', ans, _t: { f: `(${P}+(${c1})*${T1.fs})/(${Q}+(${c2})*${T2.fs})`, at: toInf ? 'inf' : '-inf', big: [30, 60] },
      q: R`\(\displaystyle\lim_{t\to${X}}\frac{${Ntex}}{${Dtex}}\)` + ' <span class="muted">(inf o -inf si es infinito)</span>',
      hint: R`Decida primero a qué tiende cada exponencial. Recuerde que \(a^{-t}=\left(\frac1a\right)^t\).`,
      sol: [`Con \\(t\\to${X}\\): ${say(T1)} y ${say(T2)}.`, last]
    };
  }
  function limLog() {
    const base = pick(['ln', 'ln', '2', '3', 'half']);
    const LT = { ln: R`\ln`, 2: R`\log_2`, 3: R`\log_3`, half: R`\log_{1/2}` }[base];
    const inv = base === 'half';
    const kind = pick(['same', 'same', 'less', 'more']);
    let A, B, n, m;
    if (kind === 'same') {
      n = m = ri(1, 2);
      [A, B] = pick({ ln: [[4, 3], [5, 2], [3, 1], [2, 5], [7, 2], [1, 4]], 2: [[2, 1], [4, 1], [8, 1], [1, 2], [1, 4], [12, 3]], 3: [[3, 1], [9, 1], [1, 3], [6, 2], [18, 2]], half: [[2, 1], [4, 1], [1, 2], [1, 4], [6, 3]] }[base]);
    } else {
      A = ri(1, 6); B = ri(1, 6);
      [n, m] = kind === 'less' ? pick([[1, 2], [0, 1], [0, 2]]) : pick([[2, 1], [1, 0], [2, 0]]);
    }
    const p = ri(1, 9), q = ri(1, 9);
    const N = n === 0 ? [[A, 0]] : [[A, n], [p, 0]], D = m === 0 ? [[B, 0]] : [[B, m], [q, 0]];
    const lead = R`\frac{${n === 0 ? A : cf(A, true) + xp(n)}}{${m === 0 ? B : cf(B, true) + xp(m)}}`;
    let ans, s1, s2;
    if (kind === 'same') {
      const L = A / B;
      s1 = R`Mismo grado: el argumento tiende a \(${fr(A, B)}\gt0\).`;
      if (base === 'ln') { ans = Math.log(L); s2 = R`El límite es \(\ln\left(${fr(A, B)}\right)\approx${r4(ans)}\).`; }
      else { const bb = { 2: 2, 3: 3, half: 0.5 }[base]; ans = Math.round(Math.log(L) / Math.log(bb)); s2 = R`El límite es \(${LT}\left(${fr(A, B)}\right)=${ans}\).`; }
    } else if (kind === 'less') {
      ans = inv ? Infinity : -Infinity;
      s1 = R`Grado de arriba menor: el argumento tiende a \(0^+\).`;
      s2 = R`Cuando el argumento \(\to0^+\), \(${LT}\to${inv ? '+' : '-'}\infty\)${inv ? ' (base entre 0 y 1)' : ''}.`;
    } else {
      ans = inv ? -Infinity : Infinity;
      s1 = R`Grado de arriba mayor: el argumento tiende a \(+\infty\).`;
      s2 = R`Cuando el argumento \(\to+\infty\), \(${LT}\to${inv ? '-' : '+'}\infty\)${inv ? ' (base entre 0 y 1)' : ''}.`;
    }
    return {
      type: 'num', ans, _t: { f: `ln((${polyStr(N)})/(${polyStr(D)}))` + (base === 'ln' ? '' : `/ln(${{ 2: 2, 3: 3, half: 0.5 }[base]})`), at: 'inf' },
      q: R`\(\displaystyle\lim_{x\to\infty}${LT}\!\left(\frac{${polyTeX(N)}}{${polyTeX(D)}}\right)\)` + ' <span class="muted">(inf o -inf si es infinito; puede escribir ln(…))</span>',
      hint: 'Calcule primero el límite del argumento con términos dominantes; luego aplique el logaritmo.',
      sol: [R`Para \(x\gt0\) el argumento es positivo. Términos dominantes: \(${lead}\).`, s1, s2]
    };
  }

  // discontinuidades de un cociente de polinomios
  function discRational() {
    const cubic = Math.random() < 0.25;
    let zs, Dp, Dtex, Dfac, N, Nfac, rem = null, k = pick([1, 1, 2, 3, -1]);
    if (cubic) {
      const a = ri(1, 4);
      zs = [-a, 0, a];
      Dp = [[1, 3], [-a * a, 1]]; Dtex = polyTeX(Dp); Dfac = `x${lin(a)}${lin(-a)}`;
      rem = Math.random() < 0.7 ? pick(zs) : null;
      if (rem !== null) { N = [[k, 1], [-k * rem, 0]]; }
      else { let q; do { q = nz(-7, 7); } while (zs.includes(q) || zs.includes(-q)); N = [[1, 1], [q, 0]]; }
    } else {
      let a, b;
      do { a = ri(-5, 5); b = ri(-5, 5); } while (a === b);
      zs = [a, b].sort((u, v) => u - v);
      Dp = [[1, 2], [-(a + b), 1], [a * b, 0]]; Dtex = polyTeX(Dp); Dfac = zeroFirst(a, b);
      const mode = pick(['quad', 'quad', 'lin', 'none']);
      if (mode === 'none') { let q; do { q = ri(-7, 7); } while (q === a || q === b); N = [[1, 1], [-q, 0]]; }
      else {
        rem = a;
        if (mode === 'lin') N = [[k, 1], [-k * a, 0]];
        else { let c; do { c = ri(-5, 5); } while (c === a || c === b); N = [[k, 2], [-k * (a + c), 1], [k * a * c, 0]]; }
      }
    }
    const Nv = (x) => evalPoly(N, x);
    // límite en el punto removible: como N(rem) = 0, N/(x−rem) en rem es N'(rem); abajo, el producto de los otros factores
    const dN = (x) => N.reduce((s, [c, e]) => s + (e ? c * e * Math.pow(x, e - 1) : 0), 0);
    const Dv = (x) => zs.filter((z) => z !== rem).reduce((s, z) => s * (x - z), 1);
    const remFr = rem === null ? '' : fr(dN(rem), Dv(rem));
    const fields = [{ label: 'puntos de discontinuidad', set: zs }, ...zs.map((z) => ({ label: R`tipo en \(x=${z}\)`, opts: typeOpts, ans: z === rem ? 0 : 2 }))];
    const sol = [R`Denominador original: \(${Dtex}=${Dfac}\), que se anula en \(x=${zs.join(R`,\ x=`)}\). Esos puntos no están en el dominio.`];
    if (rem !== null) sol.push(R`El factor \(${lin(rem)}\) también está arriba: simplificando (solo para calcular el límite), en \(x=${rem}\) el límite vale \(${remFr}\), finito → <b>removible</b>.`);
    zs.filter((z) => z !== rem).forEach((z) => sol.push(R`En \(x=${z}\) el numerador vale \(${Nv(z)}\neq0\) y el denominador \(0\) → <b>infinita</b>.`));
    return {
      type: 'multi', fields, _t: { f: `(${polyStr(N)})/(${polyStr(Dp)})`, D: polyStr(Dp) },
      q: R`Encuentre y clasifique las discontinuidades de \(f(x)=\dfrac{${polyTeX(N)}}{${Dtex}}\).`,
      hint: 'Factorice el denominador original. En cada cero, vea si el factor también está en el numerador.',
      sol
    };
  }

  function limCont() {
    const a = pick([-2, -1, 1, 2, 3]);
    const p = ri(-6, 6), q = ri(-6, 6);
    const left = Math.random() < 0.5; // ¿el parámetro está en el trozo izquierdo?
    const k = (a * a + q - p) / a;
    const lin1 = R`kx${num(p, false).replace('+0', '').replace('-0', '')}`;
    const quad = R`x^2${num(q, false).replace('+0', '').replace('-0', '')}`;
    const pieces = left
      ? R`\begin{cases}${lin1} & x\lt ${a}\\ ${quad} & x\ge ${a}\end{cases}`
      : R`\begin{cases}${quad} & x\lt ${a}\\ ${lin1} & x\ge ${a}\end{cases}`;
    return {
      type: 'num', ans: k,
      q: R`Halle \(k\) para que \(f(x)=${pieces}\) sea continua en \(\mathbb R\).`,
      hint: R`Ambos trozos son polinomios; solo hay que igualarlos en \(x=${a}\).`,
      sol: [
        R`Trozo con \(k\) en \(x=${a}\): \(${cf(a, true)}k${num(p, false)}\). Trozo cuadrático: \(${a * a}${num(q, false)}=${a * a + q}\).`,
        R`\(${cf(a, true)}k${num(p, false)}=${a * a + q}\Rightarrow k=${fr(a * a + q - p, a)}\)`]
    };
  }

  // parámetro con ecuación cuadrática: punto de unión fijo o x = a
  function contQuad() {
    const variable = Math.random() < 0.5;
    let r1 = ri(-4, 5), r2 = ri(-4, 5);
    if (variable) while (r2 === r1) r2 = ri(-4, 5);
    else if (Math.random() < 0.2) r2 = r1;
    const S = r1 + r2, Pq = r1 * r2;
    const eq = polyTeX([[1, 2], [-S, 1], [Pq, 0]], 'a');
    const roots = [r1, r2].sort((u, v) => u - v);
    const solve = r1 === r2
      ? R`\(${lin(r1, 'a')}^2=0\): una sola solución (raíz doble), \(a=${r1}\).`
      : R`Factorizando: \(${lin(roots[0], 'a')}${lin(roots[1], 'a')}=0\Rightarrow a=${roots[0]}\) o \(a=${roots[1]}\).`;
    if (variable) {
      const m = nz(-4, 5), n = ri(-6, 6), p = m - S, q = n + Pq;
      const L = polyTeX([[1, 2], [p, 1], [q, 0]]), Rr = polyTeX([[m, 1], [n, 0]]);
      const _t = { gap: (r) => r * r + p * r + q - (m * r + n) };
      return {
        type: 'multi', _t, fields: [{ label: R`valores de \(a\)`, set: roots }],
        q: R`Halle todos los valores de \(a\) para que \(f(x)=\begin{cases}${L} & x\lt a\\ ${Rr} & x\ge a\end{cases}\) sea continua en \(\mathbb R\).`,
        hint: R`El punto de unión es \(x=a\): evalúe ambos trozos en \(a\) e iguálelos.`,
        sol: [R`Los trozos son polinomios: solo hay que revisar \(x=a\). Evaluando ambos trozos en \(a\): \(${polyTeX([[1, 2], [p, 1], [q, 0]], 'a')}=${polyTeX([[m, 1], [n, 0]], 'a')}\).`,
          R`\(\iff ${eq}=0\)`, solve,
          R`Comprobación: con \(a=${roots[0]}\) ambos trozos valen \(${m * roots[0] + n}\); con \(a=${roots[1]}\), \(${m * roots[1] + n}\).`]
      };
    }
    const c = ri(-2, 3), mL = nz(-3, 3), nL = ri(-5, 5), Lc = mL * c + nL;
    const B = -S, Dd = Pq + Lc - c;
    const Ltex = polyTeX([[mL, 1], [nL, 0]]);
    const Rtex = 'x+' + polyTeX([[1, 2], [B, 1], [Dd, 0]], 'a');
    return {
      type: 'multi', _t: { gap: (r) => Lc - (c + r * r + B * r + Dd) }, fields: [{ label: R`valores de \(a\)`, set: [r1, r2] }],
      q: R`Halle todos los valores reales de \(a\) para que \(f(x)=\begin{cases}${Ltex} & x\le ${c}\\ ${Rtex} & x\gt ${c}\end{cases}\) sea continua en \(\mathbb R\).`,
      hint: R`Calcule \(f(${c})\) con el trozo que tiene “\(\le\)” e iguálelo con el otro trozo evaluado en \(x=${c}\).`,
      sol: [R`\(f(${c})=${Lc}\). Por la derecha, en \(x=${c}\): \(${c}+${polyTeX([[1, 2], [B, 1], [Dd, 0]], 'a')}=${polyTeX([[1, 2], [B, 1], [Dd + c, 0]], 'a')}\).`,
        R`Igualando: \(${Lc}=${polyTeX([[1, 2], [B, 1], [Dd + c, 0]], 'a')}\iff ${eq}=0\)`, solve]
    };
  }

  function limInf() {
    const n = ri(1, 3), m = ri(1, 3);
    const A = nz(-8, 8), B = nz(-8, 8);
    const toInf = Math.random() < 0.6;
    const N = [[A, n]], D = [[B, m]];
    for (let e = n - 1; e >= 0; e--) N.push([ri(-6, 6), e]);
    for (let e = m - 1; e >= 0; e--) D.push([ri(-6, 6), e]);
    let ans, why;
    const lead = R`\frac{${cf(A, true)}${xp(n)}}{${cf(B, true)}${xp(m)}}`;
    if (n < m) { ans = 0; why = R`El grado de arriba es menor: el límite es \(0\).`; }
    else if (n === m) { ans = A / B; why = R`Mismo grado: \(\frac{${A}}{${B}}=${fr(A, B)}\).`; }
    else {
      const s = Math.sign(A / B) * ((!toInf && (n - m) % 2 === 1) ? -1 : 1);
      ans = s * Infinity;
      why = R`Queda \(${fr(A, B)}\,${xp(n - m)}\) con \(x\to${toInf ? '' : '-'}\infty\): el resultado es \(${s > 0 ? '' : '-'}\infty\).`;
    }
    return {
      type: 'num', ans, _t: { f: `(${polyStr(N)})/(${polyStr(D)})`, at: toInf ? 'inf' : '-inf' },
      q: R`\(\displaystyle\lim_{x\to${toInf ? '' : '-'}\infty}\frac{${polyTeX(N)}}{${polyTeX(D)}}\) <span class="muted">(inf o -inf si es infinito)</span>`,
      hint: 'Solo importan los términos de mayor grado de arriba y de abajo.',
      sol: [R`Términos dominantes: \(\displaystyle\lim ${lead}\)`, why]
    };
  }

  // ---------------------------------------------------------------- Unidad 2
  function derPoly() {
    const kinds = ['int', 'int', 'root', 'neg', 'frac', 'const'];
    const used = new Set();
    const terms = [];
    while (terms.length < 4) {
      const kd = pick(kinds);
      if (used.has(kd) && kd !== 'int') continue;
      used.add(kd);
      const c = nz(-7, 7);
      if (kd === 'int') { const e = ri(2, 6); if (terms.some((t) => t.kd === 'int' && t.e === e)) continue; terms.push({ kd, c, e }); }
      else if (kd === 'root') terms.push({ kd, c });
      else if (kd === 'neg') terms.push({ kd, c, e: ri(1, 3) });
      else if (kd === 'frac') { const [p, d] = pick([[2, 3], [1, 3], [3, 2], [4, 3], [5, 2]]); terms.push({ kd, c, p, d }); }
      else terms.push({ kd, c });
    }
    let f = '', fp = '', str = [], first = true, firstD = true, rew = '', fs = [];
    terms.forEach((t) => {
      fs.push(t.kd === 'int' ? `${t.c}*x^${t.e}` : t.kd === 'root' ? `${t.c}*sqrt(x)` : t.kd === 'neg' ? `${t.c}/x^${t.e}` : t.kd === 'frac' ? `${t.c}*x^(${t.p}/${t.d})` : `${t.c}`);
      if (t.kd === 'int') {
        f += cf(t.c, first) + xp(t.e); rew += cf(t.c, first) + xp(t.e);
        fp += cf(t.c * t.e, firstD) + xp(t.e - 1); str.push(`${t.c * t.e}*x^${t.e - 1}`); firstD = false;
      } else if (t.kd === 'root') {
        f += cf(t.c, first) + R`\sqrt{x}`; rew += cf(t.c, first) + R`x^{1/2}`;
        fp += (t.c < 0 ? '-' : (firstD ? '' : '+')) + R`\frac{${Math.abs(t.c)}}{2\sqrt{x}}`; str.push(`${t.c}/(2*sqrt(x))`); firstD = false;
      } else if (t.kd === 'neg') {
        f += (t.c < 0 ? '-' : (first ? '' : '+')) + R`\frac{${Math.abs(t.c)}}{${xp(t.e)}}`; rew += num(t.c, first) + R`x^{-${t.e}}`;
        const nc = -t.c * t.e;
        fp += (nc < 0 ? '-' : (firstD ? '' : '+')) + R`\frac{${Math.abs(nc)}}{${xp(t.e + 1)}}`; str.push(`${nc}/x^${t.e + 1}`); firstD = false;
      } else if (t.kd === 'frac') {
        f += cf(t.c, first) + R`x^{${t.p}/${t.d}}`; rew += cf(t.c, first) + R`x^{${t.p}/${t.d}}`;
        const nn = t.c * t.p, ne = t.p - t.d;
        const coef = fr(nn, t.d);
        fp += (firstD || coef.startsWith('-') ? '' : '+') + coef + R`x^{${fr(ne, t.d)}}`;
        str.push(`(${nn}/${t.d})*x^(${ne}/${t.d})`); firstD = false;
      } else { f += num(t.c, first); rew += num(t.c, first); }
      first = false;
    });
    return {
      type: 'expr', pre: "f'(x) =", ans: str.join('+'), fs: fs.join('+'), lo: 0.2, hi: 4,
      q: R`Derive \(f(x)=${f}\).`,
      hint: 'Escriba raíces y fracciones como potencias y aplique (xⁿ)′ = n·xⁿ⁻¹.',
      sol: [R`Como potencias: \(f(x)=${rew}\)`, R`\(f'(x)=${fp}\)`]
    };
  }

  function derProd() {
    const A = nz(-5, 5), B = nz(-6, 6), n = ri(1, 3);
    const u = polyTeX([[A, n], [B, 0]]), du = polyTeX([[A * n, n - 1]]);
    const us = `(${A}*x^${n}+${B})`, dus = `(${A * n}*x^${n - 1})`;
    if (Math.random() < 0.5) {
      const k = pick([1, 2, 3, -1, -2]);
      const ek = k === 1 ? 'e^{x}' : `e^{${k === -1 ? '-' : k}x}`;
      return {
        type: 'expr', pre: "f'(x) =", lo: -1.5, hi: 1.5,
        q: R`Derive \(f(x)=(${u})\,${ek}\).`,
        ans: `${dus}*e^(${k}x)+${us}*${k}*e^(${k}x)`, fs: `${us}*e^(${k}x)`,
        hint: R`Producto: \((uv)'=u'v+uv'\), con \((e^{kx})'=ke^{kx}\).`,
        sol: [R`\(u=${u},\ u'=${du};\quad v=${ek},\ v'=${k === 1 ? '' : k === -1 ? '-' : k}${ek}\)`,
          R`\(f'(x)=${du}\,${ek}${k > 0 ? '+' : '-'}${Math.abs(k) === 1 ? '' : Math.abs(k)}(${u})\,${ek}\)`]
      };
    }
    return {
      type: 'expr', pre: "f'(x) =", lo: 0.2, hi: 4,
      q: R`Derive \(f(x)=(${u})\ln x\).`,
      ans: `${dus}*ln(x)+${us}/x`, fs: `${us}*ln(x)`,
      hint: R`Producto, con \((\ln x)'=\frac1x\).`,
      sol: [R`\(u=${u},\ u'=${du};\quad v=\ln x,\ v'=\frac1x\)`, R`\(f'(x)=${du}\ln x+\dfrac{${u}}{x}\)`]
    };
  }

  function derQuot() {
    const A = nz(-5, 5), B = nz(-6, 6), C = nz(1, 4), D = nz(1, 6);
    if (Math.random() < 0.5) {
      const top = polyTeX([[A, 1], [B, 0]]), bot = polyTeX([[C, 2], [D, 0]]);
      const numT = polyTeX([[-A * C, 2], [-2 * B * C, 1], [A * D, 0]]);
      return {
        type: 'expr', pre: "f'(x) =",
        q: R`Derive \(f(x)=\dfrac{${top}}{${bot}}\).`,
        ans: `(${A}*(${C}x^2+${D})-(${A}x+${B})*(${2 * C}x))/(${C}x^2+${D})^2`, fs: `(${A}x+${B})/(${C}x^2+${D})`,
        hint: R`\(\left(\frac fg\right)'=\frac{f'g-fg'}{g^2}\).`,
        sol: [R`\(\displaystyle f'(x)=\frac{${A}(${bot})-(${top})(${2 * C}x)}{(${bot})^2}\)`, R`\(\displaystyle=\frac{${numT}}{(${bot})^2}\)`]
      };
    }
    const top = polyTeX([[A, 2], [B, 0]]), bot = polyTeX([[C, 1], [D, 0]]);
    const numT = polyTeX([[A * C, 2], [2 * A * D, 1], [-B * C, 0]]);
    return {
      type: 'expr', pre: "f'(x) =", lo: 0.1, hi: 4,
      q: R`Derive \(f(x)=\dfrac{${top}}{${bot}}\).`,
      ans: `(${2 * A}x*(${C}x+${D})-(${A}x^2+${B})*${C})/(${C}x+${D})^2`, fs: `(${A}x^2+${B})/(${C}x+${D})`,
      hint: R`\(\left(\frac fg\right)'=\frac{f'g-fg'}{g^2}\).`,
      sol: [R`\(\displaystyle f'(x)=\frac{${2 * A}x(${bot})-(${top})(${C})}{(${bot})^2}\)`, R`\(\displaystyle=\frac{${numT}}{(${bot})^2}\)`]
    };
  }

  function derChain() {
    const t = ri(0, 4);
    if (t === 0) {
      const A = nz(-4, 4), B = nz(-5, 5), n = ri(3, 7);
      const u = polyTeX([[A, 2], [B, 1]]), du = polyTeX([[2 * A, 1], [B, 0]]);
      return { type: 'expr', pre: "f'(x) =", lo: -1.2, hi: 1.2, q: R`Derive \(f(x)=(${u})^{${n}}\).`, ans: `${n}*(${A}x^2+${B}x)^${n - 1}*(${2 * A}x+${B})`, fs: `(${A}x^2+${B}x)^${n}`,
        hint: R`\((u^n)'=n\,u^{n-1}u'\).`, sol: [R`\(u=${u}\), \(u'=${du}\)`, R`\(f'(x)=${n}(${u})^{${n - 1}}(${du})\)`] };
    }
    if (t === 1) {
      const A = nz(-3, 3), B = nz(-5, 5);
      const u = polyTeX([[A, 2], [B, 1]]), du = polyTeX([[2 * A, 1], [B, 0]]);
      return { type: 'expr', pre: "f'(x) =", lo: -1, hi: 1, q: R`Derive \(f(x)=e^{${u}}\).`, ans: `(${2 * A}x+${B})*e^(${A}x^2+${B}x)`, fs: `e^(${A}x^2+${B}x)`,
        hint: R`\((e^u)'=e^u\,u'\).`, sol: [R`\(f'(x)=(${du})\,e^{${u}}\)`] };
    }
    if (t === 2) {
      const A = ri(1, 6), B = ri(1, 9), n = pick([2, 3]);
      const u = polyTeX([[A, n], [B, 0]]), du = polyTeX([[A * n, n - 1]]);
      return { type: 'expr', pre: "f'(x) =", q: R`Derive \(f(x)=\ln(${u})\).`, ans: `(${A * n}x^${n - 1})/(${A}x^${n}+${B})`, fs: `ln(${A}x^${n}+${B})`,
        hint: R`\((\ln u)'=\frac{u'}{u}\).`, sol: [R`\(f'(x)=\dfrac{${du}}{${u}}\)`] };
    }
    if (t === 3) {
      const A = ri(1, 7), B = ri(1, 9);
      const u = polyTeX([[A, 1], [B, 0]]);
      return { type: 'expr', pre: "f'(x) =", lo: 0, hi: 4, q: R`Derive \(f(x)=\sqrt{${u}}\).`, ans: `${A}/(2sqrt(${A}x+${B}))`, fs: `sqrt(${A}x+${B})`,
        hint: R`\((\sqrt u)'=\frac{u'}{2\sqrt u}\).`, sol: [R`\(f'(x)=\dfrac{${A}}{2\sqrt{${u}}}\)`] };
    }
    const a = pick([2, 3, 5, 10]), A = nz(-4, 4), B = ri(-5, 5);
    const u = polyTeX([[A, 2], [B, 0]]);
    return { type: 'expr', pre: "f'(x) =", lo: -1, hi: 1, q: R`Derive \(f(x)=${a}^{${u}}\). <span class="muted">Escriba \(\ln ${a}\) como ln(${a}).</span>`,
      ans: `${a}^(${A}x^2+${B})*ln(${a})*${2 * A}x`, fs: `${a}^(${A}x^2+${B})`,
      hint: R`\((a^u)'=a^u\ln a\cdot u'\).`, sol: [R`\(f'(x)=${a}^{${u}}\ln ${a}\cdot(${2 * A}x)\)`] };
  }

  function tangent() {
    const x0 = ri(-3, 3);
    if (Math.random() < 0.5) {
      const A = nz(-3, 3), B = ri(-6, 6), C = ri(-6, 6);
      const P = [[A, 2], [B, 1], [C, 0]];
      const y0 = evalPoly(P, x0), m = 2 * A * x0 + B, b = y0 - m * x0;
      return { type: 'multi', q: R`Recta tangente a \(f(x)=${polyTeX(P)}\) en \(x=${x0}\), como \(y=mx+b\).`,
        fields: [{ label: R`\(m\)`, ans: m }, { label: R`\(b\)`, ans: b }],
        hint: R`\(m=f'(${x0})\); el punto es \((${x0}, f(${x0}))\).`,
        sol: [R`\(f(${x0})=${y0}\); \(f'(x)=${polyTeX([[2 * A, 1], [B, 0]])}\Rightarrow m=${m}\)`, R`\(y=${y0}+${m}(x-(${x0}))\Rightarrow y=${polyTeX([[m, 1], [b, 0]])}\)`] };
    }
    const A = nz(-2, 2), B = ri(-5, 5), C = ri(-4, 4);
    const P = [[A, 3], [B, 1], [C, 0]];
    const y0 = evalPoly(P, x0), m = 3 * A * x0 * x0 + B, b = y0 - m * x0;
    return { type: 'multi', q: R`Recta tangente a \(f(x)=${polyTeX(P)}\) en \(x=${x0}\), como \(y=mx+b\).`,
      fields: [{ label: R`\(m\)`, ans: m }, { label: R`\(b\)`, ans: b }],
      hint: R`\(f'(x)=${polyTeX([[3 * A, 2], [B, 0]])}\).`,
      sol: [R`\(f(${x0})=${y0}\), \(m=f'(${x0})=${m}\)`, R`\(y=${polyTeX([[m, 1], [b, 0]])}\)`] };
  }

  // ---------------------------------------------------------------- Unidad 3
  function critCubic() {
    let r1, r2, k;
    do { r1 = ri(-4, 3); r2 = ri(r1 + 1, 5); k = pick([1, -1, 2, -2]); } while ((k % 2 !== 0) && ((r1 + r2) % 2 !== 0));
    const c = ri(-8, 8);
    const P = [[k, 3], [-3 * k * (r1 + r2) / 2, 2], [3 * k * r1 * r2, 1], [c, 0]];
    const f = (x) => evalPoly(P, x);
    const xmax = k > 0 ? r1 : r2, xmin = k > 0 ? r2 : r1;
    const dP = polyTeX([[3 * k, 2], [-3 * k * (r1 + r2), 1], [3 * k * r1 * r2, 0]]);
    const fac = (r) => r === 0 ? 'x' : r > 0 ? `(x-${r})` : `(x+${-r})`;
    return { type: 'multi', q: R`Halle el máximo y el mínimo locales de \(f(x)=${polyTeX(P)}\).`,
      fields: [{ label: R`\(x\) del máximo`, ans: xmax }, { label: 'valor máximo', ans: f(xmax) }, { label: R`\(x\) del mínimo`, ans: xmin }, { label: 'valor mínimo', ans: f(xmin) }],
      hint: R`\(f'(x)=${dP}\). Factorice.`,
      sol: [R`\(f'(x)=${dP}=${3 * k}${fac(r1)}${fac(r2)}\) → críticos \(x=${r1}\), \(x=${r2}\).`,
        R`\(f''(x)=${polyTeX([[6 * k, 1], [-3 * k * (r1 + r2), 0]])}\): \(f''(${r1})=${6 * k * r1 - 3 * k * (r1 + r2)}\), \(f''(${r2})=${6 * k * r2 - 3 * k * (r1 + r2)}\).`,
        R`Máximo en \((${xmax}, ${f(xmax)})\); mínimo en \((${xmin}, ${f(xmin)})\).`] };
  }

  function lhop() {
    const t = ri(0, 4);
    const a = nz(-5, 5), b = nz(1, 6);
    if (t === 0) return { type: 'num', ans: a / b, q: R`\(\displaystyle\lim_{x\to0}\frac{e^{${a}x}-1}{${b}x}\)`, hint: 'Forma 0/0: derive arriba y abajo.',
      sol: [R`L’Hôpital: \(\displaystyle\lim_{x\to0}\frac{${a}e^{${a}x}}{${b}}=${fr(a, b)}\)`] };
    if (t === 1) { const A = ri(1, 6); return { type: 'num', ans: A / b, q: R`\(\displaystyle\lim_{x\to0}\frac{\ln(1+${A}x)}{${b}x}\)`, hint: 'Forma 0/0.',
      sol: [R`\(\displaystyle\lim_{x\to0}\frac{\frac{${A}}{1+${A}x}}{${b}}=${fr(A, b)}\)`] }; }
    if (t === 2) { const m = ri(1, 4); return { type: 'num', ans: Math.exp(a * m), tol: 0.002, q: R`\(\displaystyle\lim_{x\to\infty}\left(1${a > 0 ? '+' : '-'}\frac{${Math.abs(a)}}{x}\right)^{${m === 1 ? '' : m}x}\) <span class="muted">(puede escribir e^(…))</span>`,
      hint: R`Forma \(1^\infty\): tome logaritmo, o use \(\lim(1+\frac kx)^{mx}=e^{km}\).`,
      sol: [R`\(\ln y=${m === 1 ? '' : m}x\ln(1${a > 0 ? '+' : '-'}\frac{${Math.abs(a)}}{x})\to ${a * m}\)`, R`\(y\to e^{${a * m}}\approx ${r4(Math.exp(a * m))}\)`] }; }
    if (t === 3) return { type: 'num', ans: a * a / 2, q: R`\(\displaystyle\lim_{x\to0}\frac{e^{${a}x}-1${a > 0 ? '-' : '+'}${Math.abs(a) === 1 ? '' : Math.abs(a)}x}{x^2}\)`, hint: 'Necesita L’Hôpital dos veces.',
      sol: [R`\(\displaystyle\frac{${a}e^{${a}x}${a > 0 ? '-' : '+'}${Math.abs(a)}}{2x}\) (0/0)`, R`\(\displaystyle\frac{${a * a}e^{${a}x}}{2}\to${fr(a * a, 2)}\)`] };
    const n = ri(2, 5);
    return { type: 'num', ans: 1 / n, q: R`\(\displaystyle\lim_{x\to1}\frac{\ln x}{x^{${n}}-1}\)`, hint: 'Forma 0/0.',
      sol: [R`\(\displaystyle\lim_{x\to1}\frac{1/x}{${n}x^{${n - 1}}}=\frac1{${n}}\)`] };
  }

  function optDemand() {
    const t = ri(0, 2);
    if (t === 0) {
      const k = pick([0.01, 0.02, 0.025, 0.04, 0.05, 0.1]), A = pick([500, 800, 1000, 1200, 2000, 3000]);
      const p = 1 / k, I = A / (k * Math.E);
      return { type: 'multi', q: R`La demanda es \(q=${A}e^{-${k}p}\). Halle el precio que maximiza el ingreso y el ingreso máximo.`,
        fields: [{ label: 'precio', ans: p }, { label: 'ingreso máximo', ans: I, tol: 0.001 }],
        hint: R`\(I(p)=${A}p\,e^{-${k}p}\). Derive con producto y factorice \(e^{-${k}p}\).`,
        sol: [R`\(I'(p)=${A}e^{-${k}p}(1-${k}p)=0\Rightarrow p=${r4(p)}\)`, R`\(I(${r4(p)})=${A}\cdot${r4(p)}\,e^{-1}\approx${r4(I)}\)`] };
    }
    if (t === 1) {
      const b = pick([0.5, 1, 2, 4, 5]), a = pick([40, 60, 80, 100, 120, 200]);
      const q = a / (2 * b), I = a * a / (4 * b);
      return { type: 'multi', q: R`La ecuación de demanda es \(p=${a}-${b}q\). Halle la cantidad que maximiza el ingreso y el ingreso máximo.`,
        fields: [{ label: R`\(q\)`, ans: q }, { label: 'ingreso máximo', ans: I }],
        hint: R`\(I(q)=p\cdot q=${a}q-${b}q^2\).`,
        sol: [R`\(I'(q)=${a}-${2 * b}q=0\Rightarrow q=${r4(q)}\)`, R`\(I''=-${2 * b}\lt0\): máximo. \(I=${r4(I)}\)`] };
    }
    const D = pick([1, 2, 5, 10]), L = ri(1, 5), n = ri(3, 12), P0 = D * ri(5, 30);
    const Q0 = 2 * L * n + L * P0 / D;
    const price = P0 + D * n, I = price * (Q0 - L * n);
    return { type: 'multi', q: R`Un negocio vende ${Q0} unidades a \$${P0} cada una. Por cada \$${D} de aumento en el precio deja de vender ${L} unidad${L > 1 ? 'es' : ''}. ¿Qué precio maximiza el ingreso y cuánto es?`,
      fields: [{ label: 'precio', ans: price }, { label: 'ingreso', ans: I }],
      hint: R`\(I(n)=(${P0}+${D}n)(${Q0}-${L}n)\), con \(n\) el número de aumentos.`,
      sol: [R`\(I(n)=(${P0}+${D}n)(${Q0}-${L}n)=${polyTeX([[-D * L, 2], [D * Q0 - L * P0, 1], [P0 * Q0, 0]], 'n')}\)`,
        R`\(I'(n)=${polyTeX([[-2 * D * L, 1], [D * Q0 - L * P0, 0]], 'n')}=0\Rightarrow n=${n}\)`,
        R`Precio \(=${P0}+${D}(${n})=${price}\); unidades \(=${Q0 - L * n}\); ingreso \(=${I}\).`] };
  }

  function interest() {
    const P = pick([1000, 5000, 10000, 25000, 250000, 1000000]), r = pick([3, 4, 5, 6, 7.5, 8, 9, 10, 12]) / 100, t = ri(2, 10);
    const pct = r4(r * 100);
    const v = ri(0, 2);
    if (v === 0) { const A = P * Math.exp(r * t);
      return { type: 'num', ans: A, tol: 0.0005, q: R`Se invierten ${P.toLocaleString('es')} al ${pct} % anual compuesto continuamente. ¿Cuánto habrá a los ${t} años?`,
        hint: R`\(A=Pe^{rt}\) con \(r\) en decimal.`, sol: [R`\(A=${P}e^{${r}\cdot${t}}\approx${r4(A)}\)`] }; }
    if (v === 1) { const m = pick([2, 3]); const T = Math.log(m) / r;
      return { type: 'num', ans: T, tol: 0.002, q: R`¿En cuántos años se ${m === 2 ? 'duplica' : 'triplica'} una inversión al ${pct} % anual compuesto continuamente?`,
        hint: R`\(${m}P=Pe^{${r}t}\).`, sol: [R`\(\ln ${m}=${r}t\Rightarrow t=\frac{\ln ${m}}{${r}}\approx${r4(T)}\) años`] }; }
    const eff = (Math.exp(r) - 1) * 100;
    return { type: 'num', ans: eff, tol: 0.002, q: R`¿Cuál es la tasa efectiva anual (en %) de una tasa del ${pct} % compuesta continuamente?`,
      hint: R`Tasa efectiva \(=e^r-1\).`, sol: [R`\(e^{${r}}-1\approx${r4(eff / 100)}\), o sea ${r4(eff)} %`] };
  }

  // ---------------------------------------------------------------- Unidad 4
  function partial() {
    const terms = [];
    while (terms.length < 3) {
      const m = ri(0, 3), n = ri(0, 3);
      if (m + n === 0 || terms.some((t) => t.m === m && t.n === n)) continue;
      terms.push({ c: nz(-6, 6), m, n });
    }
    const wrt = pick(['x', 'y']);
    const mono = (c, m, n, first) => {
      if (m === 0 && n === 0) return num(c, first);
      return cf(c, first) + xp(m, 'x') + xp(n, 'y');
    };
    let f = '', d = '', s = [], first = true, fd = true, fs = terms.map((t) => `(${t.c})*x^${t.m}*y^${t.n}`);
    terms.forEach((t) => {
      f += mono(t.c, t.m, t.n, first); first = false;
      const e = wrt === 'x' ? t.m : t.n;
      if (e === 0) return;
      const nc = t.c * e;
      const m2 = wrt === 'x' ? t.m - 1 : t.m, n2 = wrt === 'y' ? t.n - 1 : t.n;
      d += mono(nc, m2, n2, fd); fd = false;
      s.push(`(${nc})*x^${m2}*y^${n2}`);
    });
    const withExp = Math.random() < 0.4, k = nz(-3, 3);
    if (withExp) {
      f += R`+e^{${k === 1 ? '' : k === -1 ? '-' : k}xy}`;
      d += (fd ? '' : '+') + R`${k === 1 ? '' : k === -1 ? '-' : k}${wrt === 'x' ? 'y' : 'x'}e^{${k === 1 ? '' : k === -1 ? '-' : k}xy}`;
      s.push(`${k}*${wrt === 'x' ? 'y' : 'x'}*e^(${k}*x*y)`); fs.push(`e^(${k}*x*y)`); fd = false;
    }
    return { type: 'expr', vars: ['x', 'y'], fs: fs.join('+'), wrt, pre: `f_${wrt} =`, lo: -1.4, hi: 1.4, ans: s.join('+') || '0',
      q: R`\(f(x,y)=${f}\). Calcule \(f_${wrt}\).`,
      hint: R`Trate \(${wrt === 'x' ? 'y' : 'x'}\) como constante.`, sol: [R`\(f_${wrt}=${d || '0'}\)`] };
  }

  function opt2() {
    let A, B, C;
    do { A = nz(-3, 3); B = nz(-3, 3); C = ri(-2, 2); } while (4 * A * B - C * C === 0);
    const x0 = ri(-4, 4), y0 = ri(-4, 4);
    const D = -(2 * A * x0 + C * y0), E = -(2 * B * y0 + C * x0);
    const delta = 4 * A * B - C * C;
    const type = delta < 0 ? 2 : (A > 0 ? 1 : 0);
    const names = ['máximo', 'mínimo', 'silla'];
    let f = cf(A, true) + 'x^2' + cf(B, false) + 'y^2';
    if (C) f += cf(C, false) + 'xy';
    if (D) f += cf(D, false) + 'x';
    if (E) f += cf(E, false) + 'y';
    return { type: 'multi', q: R`Halle y clasifique el punto crítico de \(f(x,y)=${f}\).`,
      fields: [{ label: R`\(x\)`, ans: x0 }, { label: R`\(y\)`, ans: y0 }, { label: 'tipo', opts: names, ans: type }],
      hint: R`Resuelva \(f_x=0\), \(f_y=0\) y use \(\Delta=f_{xx}f_{yy}-f_{xy}^2\).`,
      sol: [R`\(f_x=${polyTeX([[2 * A, 1]])}${C ? cf(C, false) + 'y' : ''}${D ? num(D, false) : ''}=0\), \(\ f_y=${polyTeX([[2 * B, 1]], 'y')}${C ? cf(C, false) + 'x' : ''}${E ? num(E, false) : ''}=0\)`,
        R`Solución: \((${x0}, ${y0})\).`,
        R`\(f_{xx}=${2 * A}\), \(f_{yy}=${2 * B}\), \(f_{xy}=${C}\) → \(\Delta=${2 * A}\cdot${2 * B}-${C * C}=${delta}\): <b>${names[type]}</b>.`] };
  }

  function compet() {
    const s1 = pick([1, -1]) * ri(1, 5), s2 = pick([1, -1]) * ri(1, 5);
    const a = ri(100, 500), c = ri(100, 500), b = ri(2, 9), d = ri(2, 9);
    const ans = s1 > 0 && s2 > 0 ? 0 : s1 < 0 && s2 < 0 ? 1 : 2;
    return { type: 'mc', q: R`\(q_1=${a}-${b}p_1${num(s1, false)}p_2\), \(\ q_2=${c}${num(s2, false)}p_1-${d}p_2\). Los productos son:`,
      opts: ['competitivos', 'complementarios', 'ninguno'], ans,
      hint: R`Mire \(\partial q_1/\partial p_2\) y \(\partial q_2/\partial p_1\).`,
      sol: [R`\(\frac{\partial q_1}{\partial p_2}=${s1}\), \(\frac{\partial q_2}{\partial p_1}=${s2}\) → ${['competitivos', 'complementarios', 'ninguno'][ans]}.`] };
  }

  function regr() {
    const n = ri(4, 6), step = pick([1, 2]), x0 = ri(0, 3);
    const a0 = ri(-5, 20), b0 = pick([-3, -2, -1.5, 1, 1.5, 2, 2.5, 3, 4]);
    const xs = [], ys = [];
    for (let i = 0; i < n; i++) { const x = x0 + i * step; xs.push(x); ys.push(Math.round(a0 + b0 * x + ri(-3, 3))); }
    const Sx = xs.reduce((s, v) => s + v, 0), Sy = ys.reduce((s, v) => s + v, 0);
    const Sxy = xs.reduce((s, v, i) => s + v * ys[i], 0), Sxx = xs.reduce((s, v) => s + v * v, 0);
    const b = (n * Sxy - Sx * Sy) / (n * Sxx - Sx * Sx), a = (Sy - b * Sx) / n;
    return { type: 'multi', q: R`Halle la recta de mínimos cuadrados \(y=a+bx\) para \(x\): ${xs.join(', ')}; \(\ y\): ${ys.join(', ')}.`,
      fields: [{ label: R`\(b\)`, ans: b }, { label: R`\(a\)`, ans: a }],
      hint: R`Calcule \(\sum x,\ \sum y,\ \sum xy,\ \sum x^2\) con \(n=${n}\).`,
      sol: [R`\(n=${n}\), \(\sum x=${Sx}\), \(\sum y=${Sy}\), \(\sum xy=${Sxy}\), \(\sum x^2=${Sxx}\)`,
        R`\(b=\dfrac{${n}(${Sxy})-(${Sx})(${Sy})}{${n}(${Sxx})-${Sx}^2}\approx${r4(b)}\)`,
        R`\(a=\dfrac{${Sy}-(${r4(b)})(${Sx})}{${n}}\approx${r4(a)}\)`] };
  }

  const GENS = {
    limFact: { f: limFact, t: '0/0: factorizar', u: 'u1' },
    limRac: { f: limRac, t: '0/0: racionalizar', u: 'u1' },
    limSign: { f: limSign, t: 'Constante entre cero (signos)', u: 'u1' },
    limInf: { f: limInf, t: 'Polinomios al infinito', u: 'u1' },
    limRad: { f: limRad, t: 'Radicales al infinito', u: 'u1' },
    limExpLog: { f: limExpLog, t: 'Exponenciales y logaritmos', u: 'u1' },
    discRational: { f: discRational, t: 'Clasificar discontinuidades', u: 'u1' },
    limCont: { f: limCont, t: 'Parámetro: ecuación lineal', u: 'u1' },
    contQuad: { f: contQuad, t: 'Parámetro: ecuación cuadrática', u: 'u1' },
    derPoly: { f: derPoly, t: 'Potencias y raíces', u: 'u2' },
    derProd: { f: derProd, t: 'Regla del producto', u: 'u2' },
    derQuot: { f: derQuot, t: 'Regla del cociente', u: 'u2' },
    derChain: { f: derChain, t: 'Regla de la cadena', u: 'u2' },
    tangent: { f: tangent, t: 'Recta tangente', u: 'u2' },
    critCubic: { f: critCubic, t: 'Máximos y mínimos', u: 'u3' },
    lhop: { f: lhop, t: 'Regla de L’Hôpital', u: 'u3' },
    optDemand: { f: optDemand, t: 'Optimización de ingreso', u: 'u3' },
    interest: { f: interest, t: 'Interés continuo', u: 'u3' },
    partial: { f: partial, t: 'Derivadas parciales', u: 'u4' },
    opt2: { f: opt2, t: 'Extremos en dos variables', u: 'u4' },
    compet: { f: compet, t: 'Competitivos o complementarios', u: 'u4' },
    regr: { f: regr, t: 'Regresión lineal', u: 'u4' }
  };

  G.CalcGens = GENS;
})(typeof window !== 'undefined' ? window : globalThis);
