// Contenido del curso: teoría, ejemplos resueltos y ejercicios
(function (G) {
  'use strict';
  const R = String.raw;

  const UNITS = [
    // =====================================================================
    {
      id: 'u1', n: 1, ver: 'b', title: 'Límites y continuidad', color: 'var(--c1)',
      blurb: 'Hacia dónde se acerca una función, cómo calcularlo sin tablas y cuándo una gráfica no tiene saltos.',
      evals: 'Tarea parte 1 (dom 20 dic) · Parcial 1 (lun 21 dic)',
      parts: { I: 'Parte I · Límites de una función en un punto', II: 'Parte II · Límites infinitos y límites al infinito', III: 'Parte III · Continuidad de una función' },
      notes: 'Organizada como los apuntes de clase: Parte I (límites en un punto), Parte II (límites infinitos y al infinito) y Parte III (continuidad).',
      theory: [
        // ---------------- Parte I
        { part: 'I', t: 'La idea de límite', h: R`
<p>El límite \(\lim_{x\to a} f(x)=L\) dice hacia qué valor se acercan las salidas \(f(x)\) cuando las entradas \(x\) se acercan a \(a\) <b>por ambos lados</b>. Describe el comportamiento <b>cerca</b> del punto, no necesariamente el valor en el punto: la función puede no estar definida en \(a\), o valer otra cosa.</p>
<p>Se puede <b>estimar</b> con una tabla de valores (por ejemplo 1.9, 1.99, 1.999 por la izquierda de 2 y 2.1, 2.01, 2.001 por la derecha) o leyendo un gráfico. Una tabla aproxima el resultado, pero no es una demostración algebraica.</p>
<div class="key"><b>Límites laterales.</b> \(\lim_{x\to a^-} f(x)\) se acerca por la izquierda y \(\lim_{x\to a^+} f(x)\) por la derecha. El límite <b>bilateral</b> existe solo si los dos laterales existen y coinciden:
\[\lim_{x\to a} f(x)=L \iff \lim_{x\to a^-} f(x)=\lim_{x\to a^+} f(x)=L\]</div>
<p>En funciones <b>a trozos</b>, para cada lateral se usa la fórmula del trozo que corresponde a ese lado. En un gráfico, el círculo vacío es un punto excluido y el círculo lleno es el valor de la función.</p>
<div class="tip"><b>Tres preguntas que no se deben confundir:</b> ¿está definida \(f(a)\)? (valor en el punto) · ¿hacia dónde se acerca \(f(x)\) por cada lado? (laterales) · ¿coinciden los laterales? (existencia del límite). La tercera no se responde evaluando \(f(a)\).</div>` },
        { part: 'I', t: 'Teoremas y sustitución directa', h: R`
<p>Si \(\lim_{x\to a} f(x)=L\) y \(\lim_{x\to a} g(x)=M\) son finitos:</p>
<div class="scroll"><table><thead><tr><th>Propiedad</th><th>En símbolos</th></tr></thead><tbody>
<tr><td>Suma y resta</td><td>\(\lim (f\pm g)=L\pm M\)</td></tr>
<tr><td>Constante por función</td><td>\(\lim c\,f=c\,L\)</td></tr>
<tr><td>Producto</td><td>\(\lim (f\cdot g)=L\cdot M\)</td></tr>
<tr><td>Cociente</td><td>\(\lim \frac{f}{g}=\frac{L}{M}\), si \(M\neq 0\)</td></tr>
</tbody></table></div>
<p>Potencias, raíces, exponenciales, logaritmos y sus composiciones también se evalúan sustituyendo, siempre que el punto esté en su dominio.</p>
<div class="key"><b>Primer intento: sustituir \(x=a\).</b>
<ol><li>Si la expresión está definida, ese valor es el límite.</li><li>Si aparece \(\frac00\), hay que transformar la expresión (factorizar o racionalizar).</li><li>Si el denominador tiende a 0 y el numerador a un número distinto de 0, el comportamiento es infinito (Parte II).</li></ol></div>` },
        { part: 'I', t: 'La forma 0/0: factorizar', h: R`
<p>\(\frac00\) es una <b>forma indeterminada</b>: no significa que el límite sea 0 ni que no exista. Significa que la sustitución no decide y hay que simplificar.</p>
<div class="key"><b>Clave:</b> si un polinomio vale 0 en \(x=a\), entonces \((x-a)\) es uno de sus factores. Se factoriza arriba y abajo, se cancela \((x-a)\) y se vuelve a sustituir.</div>
<p>En el curso se usan <b>solo tres técnicas</b> de factorización (y combinaciones de ellas):</p>
<ol class="steps">
<li><b>Factor común:</b> \(3x^2-6x=3x(x-2)\).</li>
<li><b>Diferencia de cuadrados:</b> \(a^2-b^2=(a-b)(a+b)\), como \(x^2-16=(x-4)(x+4)\).</li>
<li><b>Inspección:</b> para \(x^2+bx+c\) se buscan \(m\) y \(n\) con \(m+n=b\) y \(mn=c\): \(x^2+bx+c=(x+m)(x+n)\). Por ejemplo, \(x^2-5x+6=(x-2)(x-3)\).</li>
</ol>
<p>Se pueden combinar: \(x^3-5x^2+6x=x(x^2-5x+6)=x(x-2)(x-3)\) (factor común y luego inspección).</p>
<div class="tip"><b>Solo se cancelan factores</b> (cosas que multiplican), nunca términos de una suma. La cancelación vale para \(x\neq a\), que es justamente lo que importa en un límite.</div>` },
        { part: 'I', t: 'Racionalizar con el conjugado', h: R`
<p>Si la indeterminación la causa una raíz, se multiplica <b>numerador y denominador</b> por el conjugado, usando
\[(A-B)(A+B)=A^2-B^2\qquad\text{y}\qquad(\sqrt u-\sqrt v)(\sqrt u+\sqrt v)=u-v\]</p>
<p>La raíz puede estar arriba (racionalizar el numerador) o abajo (racionalizar el denominador): el procedimiento es el mismo. Después de multiplicar aparece el factor \((x-a)\), se cancela y se sustituye.</p>` },
        { part: 'I', t: 'Estrategia y errores frecuentes', h: R`
<ol class="steps">
<li><b>Sustituir</b> \(x=a\). Si está definido, terminó.</li>
<li>Si da \(\frac00\): <b>factorizar</b> (las tres técnicas) o <b>racionalizar</b>.</li>
<li><b>Simplificar</b> y volver a sustituir.</li>
<li>Si da \(\frac{k}{0}\) con \(k\neq0\): revisar signos (Parte II).</li>
</ol>
<div class="tip">Antes de operar, escriba por qué no se puede sustituir directamente y qué identidad va a usar.</div>
<p><b>Errores frecuentes:</b></p>
<ul>
<li>Decir que \(\frac00=0\).</li>
<li>Concluir que el límite no existe solo porque \(f(a)\) no está definida: puede haber un “hueco” con límite finito.</li>
<li>Cancelar términos de una suma en lugar de factores.</li>
<li>Olvidar revisar los dos límites laterales.</li>
<li>Racionalizar multiplicando solo el numerador o solo el denominador.</li>
</ul>` },
        // ---------------- Parte II
        { part: 'II', t: 'Asíntotas: lectura gráfica', h: R`
<div class="scroll"><table><thead><tr><th>Expresión</th><th>Qué describe</th><th>En el gráfico</th></tr></thead><tbody>
<tr><td>\(\lim_{x\to a^\pm} f(x)=\pm\infty\)</td><td>\(x\) se acerca a un número finito y \(f\) crece o decrece sin cota</td><td>asíntota vertical \(x=a\)</td></tr>
<tr><td>\(\lim_{x\to\pm\infty} f(x)=L\)</td><td>\(x\) crece o decrece sin cota y \(f\) se acerca a \(L\)</td><td>asíntota horizontal \(y=L\)</td></tr>
</tbody></table></div>
<p>El símbolo \(\infty\) no es un número: describe un comportamiento. Una función puede cortar su asíntota horizontal en algún punto; la asíntota solo habla de lo que pasa en los extremos.</p>` },
        { part: 'II', t: 'Constante entre infinito y constante entre cero', h: R`
<div class="key"><b>Constante entre infinito.</b> Si el numerador tiende a un número \(c\) y el denominador crece en valor absoluto sin cota, el cociente tiende a 0: \(\dfrac{c}{\pm\infty}=0\).</div>
<p><b>Constante no nula entre cero.</b> \(\frac{c}{0}\) con \(c\neq0\) <b>no</b> es indeterminada: el resultado es \(+\infty\) o \(-\infty\), y el signo depende de cómo se acerca el denominador a 0.</p>
<div class="scroll"><table class="num"><thead><tr><th></th><td>denominador \(\to 0^+\)</td><td>denominador \(\to 0^-\)</td></tr></thead><tbody>
<tr><th>\(c\gt0\)</th><td>\(+\infty\)</td><td>\(-\infty\)</td></tr>
<tr><th>\(c\lt0\)</th><td>\(-\infty\)</td><td>\(+\infty\)</td></tr></tbody></table></div>
<ol class="steps">
<li>Compruebe que el numerador tiende a una constante distinta de 0.</li>
<li>Vea si el denominador tiende a \(0^+\) o a \(0^-\) en el lado estudiado (pruebe un valor como 2.999 o 3.001).</li>
<li>Combine los signos.</li>
<li>Para el límite bilateral, analice ambos lados: si dan distinto, no existe.</li>
</ol>
<div class="tip">Un denominador al cuadrado, como \((x-1)^2\), es siempre positivo: tiende a \(0^+\) por los dos lados. Si el denominador tiene varios factores, el signo lo decide el factor que se anula.</div>` },
        { part: 'II', t: 'Cocientes de polinomios (∞/∞)', h: R`
<p>Cuando \(x\to\pm\infty\), un polinomio se comporta como su <b>término dominante</b> (el de mayor grado). Por eso
\[\lim_{x\to\pm\infty}\frac{a_nx^n+\cdots}{b_mx^m+\cdots}=\lim_{x\to\pm\infty}\frac{a_nx^n}{b_mx^m}=\lim_{x\to\pm\infty}\frac{a_n}{b_m}\,x^{n-m}\]
(equivale a dividir arriba y abajo entre la mayor potencia de \(x\)).</p>
<div class="scroll"><table><thead><tr><th>Grados</th><th>Resultado</th><th>Ejemplo</th></tr></thead><tbody>
<tr><td>arriba &lt; abajo</td><td>0</td><td>\(\lim_{x\to\infty}\frac{3x+1}{x^2-5}=\lim\frac{3x}{x^2}=0\)</td></tr>
<tr><td>arriba = abajo</td><td>cociente de coeficientes principales</td><td>\(\lim_{x\to\infty}\frac{6x^2-x}{2x^2+7}=\frac{6}{2}=3\)</td></tr>
<tr><td>arriba &gt; abajo</td><td>\(\pm\infty\): signo del término \(\frac{a_n}{b_m}x^{n-m}\)</td><td>\(\lim_{x\to-\infty}\frac{x^3}{5x+1}=\lim\frac{x^2}{5}=\infty\)</td></tr>
</tbody></table></div>
<p>Escriba siempre si es \(x\to+\infty\) o \(x\to-\infty\): con potencias impares el signo cambia.</p>` },
        { part: 'II', t: 'Cocientes con radicales', h: R`
<p>Se usa el mismo método de términos dominantes: dentro de cada raíz se conserva el término de mayor grado y luego se simplifica la raíz.</p>
<div class="key">\[\sqrt[n]{x^n}=\begin{cases}|x| & n\text{ par}\\ x & n\text{ impar}\end{cases}\qquad\text{así}\quad \sqrt{x^2}=|x|,\quad \sqrt[3]{x^3}=x,\quad \sqrt[5]{x^5}=x\]
Si \(x\to+\infty\), \(|x|=x\); si \(x\to-\infty\), \(|x|=-x\).</div>
<p>Ejemplos: \(\displaystyle\lim_{x\to-\infty}\frac{\sqrt{4x^2+x}}{x}=\lim\frac{2|x|}{x}=\lim\frac{-2x}{x}=-2\), pero \(\displaystyle\lim_{x\to-\infty}\frac{\sqrt[3]{8x^3+x}}{x}=\lim\frac{2x}{x}=2\).</p>
<div class="tip">Lo que decide si hay valor absoluto es si el <b>índice</b> de la raíz es par o impar. El extremo (\(+\infty\) o \(-\infty\)) solo decide cuánto vale \(|x|\).</div>` },
        { part: 'II', t: 'Exponenciales y logaritmos', h: R`
<div class="scroll"><table class="num"><thead><tr><th>\(a^x\)</th><td>\(x\to+\infty\)</td><td>\(x\to-\infty\)</td></tr></thead><tbody>
<tr><th>\(a\gt1\)</th><td>\(+\infty\)</td><td>\(0^+\)</td></tr>
<tr><th>\(0\lt a\lt1\)</th><td>\(0^+\)</td><td>\(+\infty\)</td></tr></tbody></table></div>
<p>Además, \(a^{-x}=\left(\frac1a\right)^x\): por ejemplo, \(4^{-t}=(0.25)^t\to0\) cuando \(t\to+\infty\). Primero se decide a qué tiende cada término exponencial y luego se analiza la suma o el cociente.</p>
<div class="scroll"><table class="num"><thead><tr><th>\(\log_a x\)</th><td>\(x\to0^+\)</td><td>\(x\to+\infty\)</td></tr></thead><tbody>
<tr><th>\(a\gt1\) (incluye \(\ln\))</th><td>\(-\infty\)</td><td>\(+\infty\)</td></tr>
<tr><th>\(0\lt a\lt1\)</th><td>\(+\infty\)</td><td>\(-\infty\)</td></tr></tbody></table></div>
<div class="key"><b>Para \(\ln(h(x))\):</b> verifique que el argumento sea positivo, calcule \(\lim h(x)\) y luego:
si \(h\to L\gt0\), el límite es \(\ln L\); si \(h\to0^+\), es \(-\infty\); si \(h\to+\infty\), es \(+\infty\). Con base entre 0 y 1 los infinitos se invierten.</div>
<div class="tip">No escriba \(\ln(0)\) como resultado: el logaritmo no está definido en 0. Se escribe \(\ln(h)\to-\infty\) porque \(h\to0^+\).</div>` },
        // ---------------- Parte III
        { part: 'III', t: 'Continuidad en un punto', h: R`
<div class="key"><b>Criterio.</b> \(f\) es continua en \(x=c\) si está definida en \(c\) y \(\lim_{x\to c}f(x)=f(c)\). Es decir, deben coincidir los tres valores:
\[\lim_{x\to c^-}f(x)=\lim_{x\to c^+}f(x)=f(c)\]
Si cualquiera falla, \(f\) no es continua en \(c\).</div>
<p>Que la función esté definida en \(c\) no basta, y que exista el límite tampoco: el límite tiene que coincidir con \(f(c)\). Los polinomios son continuos en todo \(\mathbb R\); los cocientes de polinomios, donde el denominador no es 0; raíces, exponenciales y logaritmos, en su dominio.</p>
<div class="scroll"><table><thead><tr><th>Tipo de discontinuidad</th><th>Qué pasa</th></tr></thead><tbody>
<tr><td><b>Removible</b> (un “hueco”)</td><td>El límite existe (finito), pero \(f(c)\) no existe o es distinto</td></tr>
<tr><td><b>De salto</b></td><td>Los límites laterales existen pero son distintos</td></tr>
<tr><td><b>Infinita</b> (asíntota vertical)</td><td>Algún límite lateral es \(\pm\infty\)</td></tr>
</tbody></table></div>` },
        { part: 'III', t: 'Discontinuidades de funciones racionales', h: R`
<ol class="steps">
<li>Halle los ceros del <b>denominador original</b>. Fuera de ellos, el cociente es continuo.</li>
<li>En cada cero, simplifique (si hay factor común) solo para <b>calcular el límite</b>.</li>
<li>Si el límite es finito, la discontinuidad es <b>removible</b>; si es infinito, es <b>infinita</b>.</li>
</ol>
<div class="tip">Cancelar un factor no “arregla” el punto: el valor excluido sigue fuera del dominio. Por ejemplo, \(\frac{x^2-4x}{x^2-4x}=1\) para \(x\neq0,4\), pero la función tiene discontinuidades removibles en 0 y en 4.</div>` },
        { part: 'III', t: 'Funciones definidas por partes', h: R`
<p>Si cada trozo es continuo en su intervalo, los únicos candidatos a discontinuidad son los <b>puntos de unión</b>. Pero si algún trozo tiene un punto excluido dentro de su propio intervalo (un denominador que se anula), ese punto también hay que revisarlo.</p>
<div class="key"><b>En un punto de unión \(c\):</b>
<ol><li>Calcule \(f(c)\) con el trozo que tiene el “=” (\(\le\) o \(\ge\)).</li><li>Calcule \(\lim_{x\to c^-}f\) con el trozo de la izquierda.</li><li>Calcule \(\lim_{x\to c^+}f\) con el trozo de la derecha.</li><li>Si los tres coinciden, es continua en \(c\); si los laterales difieren, hay un salto.</li></ol></div>` },
        { part: 'III', t: 'Parámetros para garantizar continuidad', h: R`
<ol class="steps">
<li>Identifique el punto de unión \(c\). Puede ser <b>fijo</b> (\(x=2\)) o <b>variable</b> (\(x=a\)).</li>
<li>Escriba el valor de cada trozo en ese punto (límites laterales y valor de la función).</li>
<li>Iguálelos: queda una ecuación con la única incógnita \(a\).</li>
<li>Resuélvala. Si es <b>cuadrática</b>, busque <b>todas</b> las soluciones reales.</li>
<li>Compruebe cada valor en la condición de continuidad.</li>
</ol>
<p><b>Punto fijo:</b> si el cambio de trozo es en \(x=2\), se evalúan ambos trozos en 2. <b>Punto variable:</b> si el cambio es en \(x=a\), se evalúan ambos trozos en \(a\), y casi siempre resulta una ecuación cuadrática.</p>
<div class="key">Para \(Aa^2+Ba+C=0\), el discriminante \(\Delta=B^2-4AC\) dice cuántas soluciones hay: \(\Delta\gt0\), dos; \(\Delta=0\), una (raíz doble); \(\Delta\lt0\), ninguna. Las soluciones son \(a=\dfrac{-B\pm\sqrt\Delta}{2A}\), o se factoriza por inspección.</div>` }
      ],
      examples: [
        // Parte I
        { part: 'I', t: 'Estimar un límite con tabla', q: R`Estime \(\displaystyle\lim_{x\to 2}\frac{x^2+x-6}{x-2}\).`, s: [
          R`La función no está definida en \(x=2\) (da \(\frac{0}{0}\)), pero sí cerca. Evaluamos a ambos lados:`,
          R`<div class="scroll"><table class="num"><thead><tr><th>\(x\)</th><td>1.9</td><td>1.99</td><td>1.999</td><td>2</td><td>2.001</td><td>2.01</td><td>2.1</td></tr></thead><tbody><tr><th>\(f(x)\)</th><td>4.9</td><td>4.99</td><td>4.999</td><td>∄</td><td>5.001</td><td>5.01</td><td>5.1</td></tr></tbody></table></div>`,
          R`Por ambos lados \(f(x)\) se acerca a 5. Se confirma factorizando por inspección: \(\frac{(x+3)(x-2)}{x-2}=x+3\to 5\).`],
          r: R`\(\displaystyle\lim_{x\to 2}\frac{x^2+x-6}{x-2}=5\)` },
        { part: 'I', t: 'Límites laterales en una función a trozos', q: R`Sea \(f(x)=\begin{cases}x^2+1 & x\lt 1\\ 3 & x=1\\ 3x-1 & x\gt 1\end{cases}\). Calcule \(\lim_{x\to1^-}f\), \(\lim_{x\to1^+}f\), \(\lim_{x\to1}f\) y compare con \(f(1)\).`, s: [
          R`Por la izquierda (\(x\lt 1\)) se usa \(x^2+1\): \(\lim_{x\to1^-}f(x)=1^2+1=2\).`,
          R`Por la derecha (\(x\gt1\)) se usa \(3x-1\): \(\lim_{x\to1^+}f(x)=3(1)-1=2\).`,
          R`Los laterales coinciden, así que \(\lim_{x\to1}f(x)=2\).`,
          R`Pero \(f(1)=3\neq 2\): el límite existe y es distinto del valor de la función (discontinuidad <b>removible</b>, Parte III).`],
          r: R`Límite \(=2\), \(f(1)=3\)` },
        { part: 'I', t: 'Sustitución directa con raíz y logaritmo', q: R`Calcule \(\displaystyle\lim_{x\to 2}\left(\sqrt{5x+6}+\ln(x-1)\right)\).`, s: [
          R`Cerca de \(x=2\), \(5x+6\gt0\) y \(x-1\gt0\): ambas expresiones están definidas y son continuas, así que se puede sustituir.`,
          R`\(\sqrt{5(2)+6}+\ln(2-1)=\sqrt{16}+\ln 1=4+0\).`],
          r: R`\(4\)` },
        { part: 'I', t: 'Forma 0/0: diferencia de cuadrados e inspección', q: R`Calcule \(\displaystyle\lim_{x\to -3}\frac{x^2-9}{x^2+5x+6}\).`, s: [
          R`Sustituir: \(\frac{9-9}{9-15+6}=\frac00\). Indeterminado, así que \((x+3)\) es factor arriba y abajo.`,
          R`Arriba, diferencia de cuadrados; abajo, inspección (\(2+3=5\), \(2\cdot3=6\)): \(\displaystyle\frac{(x-3)(x+3)}{(x+2)(x+3)}=\frac{x-3}{x+2}\)`,
          R`Sustituir de nuevo: \(\frac{-3-3}{-3+2}=\frac{-6}{-1}=6\).`],
          r: R`\(6\)` },
        { part: 'I', t: 'Forma 0/0: factor común e inspección', q: R`Calcule \(\displaystyle\lim_{x\to 3}\frac{x^3-x^2-6x}{x^2-3x}\).`, s: [
          R`Sustituir: \(\frac{27-9-18}{9-9}=\frac00\).`,
          R`Factor común \(x\) arriba y abajo: \(\displaystyle\frac{x(x^2-x-6)}{x(x-3)}\).`,
          R`Inspección en \(x^2-x-6\): buscamos \(m+n=-1\), \(mn=-6\) → \(-3\) y \(2\). Entonces \(\displaystyle\frac{x(x-3)(x+2)}{x(x-3)}=x+2\) (para \(x\neq0,3\)).`,
          R`\(\lim_{x\to3}(x+2)=5\).`],
          r: R`\(5\)` },
        { part: 'I', t: 'Racionalizar el numerador', q: R`Calcule \(\displaystyle\lim_{x\to 4}\frac{\sqrt{2x+1}-3}{x-4}\).`, s: [
          R`Sustituir: \(\frac{\sqrt9-3}{0}=\frac00\). Multiplicamos arriba y abajo por el conjugado \(\sqrt{2x+1}+3\):`,
          R`\(\displaystyle\frac{(2x+1)-9}{(x-4)(\sqrt{2x+1}+3)}=\frac{2(x-4)}{(x-4)(\sqrt{2x+1}+3)}=\frac{2}{\sqrt{2x+1}+3}\)`,
          R`Sustituir: \(\frac{2}{3+3}=\frac13\).`],
          r: R`\(\frac13\)` },
        { part: 'I', t: 'Racionalizar el denominador', q: R`Calcule \(\displaystyle\lim_{x\to 3}\frac{x-3}{\sqrt{x+1}-2}\).`, s: [
          R`Sustituir: \(\frac{0}{\sqrt4-2}=\frac00\). La raíz está abajo: multiplicamos por \(\sqrt{x+1}+2\).`,
          R`\(\displaystyle\frac{(x-3)(\sqrt{x+1}+2)}{(x+1)-4}=\frac{(x-3)(\sqrt{x+1}+2)}{x-3}=\sqrt{x+1}+2\)`,
          R`Sustituir: \(\sqrt4+2=4\).`],
          r: R`\(4\)` },
        // Parte II
        { part: 'II', t: 'Constante entre cero: análisis de signos', q: R`Calcule los límites laterales de \(\dfrac{2x+1}{x-3}\) cuando \(x\to3\).`, s: [
          R`Sustituir: \(\frac{7}{0}\). No es indeterminado: es infinito; falta el signo de cada lado.`,
          R`Si \(x\to3^-\) (por ejemplo 2.999), \(x-3\to0^-\): \(\frac{7}{0^-}=-\infty\).`,
          R`Si \(x\to3^+\) (por ejemplo 3.001), \(x-3\to0^+\): \(\frac{7}{0^+}=+\infty\).`,
          R`Los laterales son distintos: el límite bilateral <b>no existe</b>. La recta \(x=3\) es asíntota vertical.`],
          r: R`\(-\infty\) por la izquierda, \(+\infty\) por la derecha; el límite no existe.` },
        { part: 'II', t: 'Denominador al cuadrado', q: R`Calcule \(\displaystyle\lim_{x\to 1}\frac{-3}{(x-1)^2}\).`, s: [
          R`El numerador es \(-3\lt0\). El denominador \((x-1)^2\) es positivo para todo \(x\neq1\): tiende a \(0^+\) por <b>ambos</b> lados.`,
          R`\(\frac{-3}{0^+}=-\infty\) por la izquierda y por la derecha.`],
          r: R`\(-\infty\) (por ambos lados; asíntota vertical \(x=1\))` },
        { part: 'II', t: 'Al infinito: cocientes de polinomios', q: R`Calcule \(\displaystyle\lim_{x\to\infty}\frac{4x^3-2x+1}{2x^3+5x^2}\) y \(\displaystyle\lim_{x\to-\infty}\frac{3x^4+x}{1-2x^2}\).`, s: [
          R`Primero, mismo grado: \(\displaystyle\lim_{x\to\infty}\frac{4x^3}{2x^3}=\frac42=2\).`,
          R`Segundo, términos dominantes: \(\displaystyle\lim_{x\to-\infty}\frac{3x^4}{-2x^2}=\lim_{x\to-\infty}-\frac32x^2=-\infty\) (porque \(x^2\to+\infty\)).`],
          r: R`\(2\) y \(-\infty\)` },
        { part: 'II', t: 'Raíz de índice par cuando x → −∞', q: R`Calcule \(\displaystyle\lim_{x\to-\infty}\frac{\sqrt{9x^2+x}}{3x-2}\).`, s: [
          R`Términos dominantes: \(9x^2\) dentro de la raíz y \(3x\) abajo: \(\displaystyle\lim\frac{\sqrt{9x^2}}{3x}=\lim\frac{3|x|}{3x}\).`,
          R`Índice par → valor absoluto. Como \(x\to-\infty\), \(|x|=-x\): \(\displaystyle\lim\frac{-3x}{3x}=-1\).`],
          r: R`\(-1\)` },
        { part: 'II', t: 'Raíz de índice impar', q: R`Calcule \(\displaystyle\lim_{x\to-\infty}\frac{\sqrt[3]{27x^3-x}}{6x+5}\).`, s: [
          R`Términos dominantes: \(27x^3\) dentro de la raíz y \(6x\) abajo: \(\displaystyle\lim\frac{\sqrt[3]{27x^3}}{6x}=\lim\frac{3x}{6x}\).`,
          R`Índice impar: \(\sqrt[3]{x^3}=x\), sin valor absoluto, aunque \(x\) sea negativo.`,
          R`\(\frac{3x}{6x}=\frac12\).`],
          r: R`\(\frac12\)` },
        { part: 'II', t: 'Exponenciales y logaritmos', q: R`Calcule \(\displaystyle\lim_{x\to\infty}\frac{6-0.4^x}{3+2\cdot5^{-x}}\) y \(\displaystyle\lim_{x\to\infty}\log_{0.5}\!\left(\frac{x^2+1}{x^3+2}\right)\).`, s: [
          R`\(0.4^x\to0\) (base menor que 1) y \(5^{-x}=(0.2)^x\to0\). Entonces el primero vale \(\frac{6-0}{3+0}=2\).`,
          R`Dentro del logaritmo (positivo para \(x\) grande): grado arriba menor que abajo, así que \(\frac{x^2+1}{x^3+2}\to0^+\).`,
          R`Con base \(0.5\lt1\): cuando el argumento \(\to0^+\), \(\log_{0.5}\to+\infty\).`],
          r: R`\(2\) y \(+\infty\)` },
        // Parte III
        { part: 'III', t: 'Discontinuidades de un cociente', q: R`Encuentre y clasifique las discontinuidades de \(f(x)=\dfrac{x^2-4}{x^2-x-2}\).`, s: [
          R`Denominador original: \(x^2-x-2=(x-2)(x+1)=0\Rightarrow x=2\) o \(x=-1\). Ahí \(f\) no está definida.`,
          R`Simplificando para calcular límites: \(f(x)=\frac{(x-2)(x+2)}{(x-2)(x+1)}=\frac{x+2}{x+1}\) para \(x\neq2,-1\).`,
          R`En \(x=2\): el límite es \(\frac43\), finito → <b>removible</b> (\(f(2)\) sigue sin existir).`,
          R`En \(x=-1\): da \(\frac{1}{0}\) → <b>infinita</b>.`],
          r: R`Discontinua en \(x=2\) (removible) y en \(x=-1\) (infinita)` },
        { part: 'III', t: 'Punto excluido dentro de un trozo', q: R`Encuentre las discontinuidades de \(f(x)=\begin{cases}\dfrac{x^2-4}{x+2} & x\lt 1\\[4pt] 2x-3 & x\ge 1\end{cases}\).`, s: [
          R`Dentro del primer trozo, \(x=-2\) anula el denominador. Simplificando, \(\frac{(x-2)(x+2)}{x+2}=x-2\to-4\): límite finito, discontinuidad <b>removible</b> en \(x=-2\).`,
          R`Punto de unión \(x=1\): \(f(1)=2(1)-3=-1\); \(\lim_{x\to1^-}f=1-2=-1\); \(\lim_{x\to1^+}f=-1\).`,
          R`Los tres coinciden: es continua en \(x=1\).`],
          r: R`Única discontinuidad: \(x=-2\) (removible)` },
        { part: 'III', t: 'Parámetro: ecuación lineal', q: R`Halle \(a\) para que \(f(x)=\begin{cases}ax^2-1 & x\lt 2\\ 3x+a & x\ge 2\end{cases}\) sea continua en \(\mathbb{R}\).`, s: [
          R`Cada trozo es un polinomio (continuo). Solo hay que revisar la unión \(x=2\).`,
          R`\(\lim_{x\to2^-}f=4a-1\); \(\ \lim_{x\to2^+}f=6+a\); \(\ f(2)=6+a\).`,
          R`Igualamos: \(4a-1=6+a\Rightarrow 3a=7\Rightarrow a=\frac73\).`],
          r: R`\(a=\frac73\)` },
        { part: 'III', t: 'Parámetro: ecuación cuadrática en un punto fijo', q: R`Halle todos los valores reales de \(a\) para que \(f(x)=\begin{cases}2x+1 & x\le 2\\ x+a^2-2a+3 & x\gt 2\end{cases}\) sea continua en \(\mathbb{R}\).`, s: [
          R`Unión en \(x=2\): \(f(2)=2(2)+1=5\) y \(\lim_{x\to2^+}f=2+a^2-2a+3=a^2-2a+5\).`,
          R`\(5=a^2-2a+5\iff a^2-2a=0\iff a(a-2)=0\) (factor común).`,
          R`Dos soluciones: \(a=0\) o \(a=2\). Con cualquiera de las dos, ambos trozos valen 5 en \(x=2\).`],
          r: R`\(a=0\) o \(a=2\)` },
        { part: 'III', t: 'Parámetro: el punto de unión es x = a', q: R`Halle los valores de \(a\) para que \(h(x)=\begin{cases}x^2-2 & x\lt a\\ x+4 & x\ge a\end{cases}\) sea continua en \(\mathbb{R}\).`, s: [
          R`Los trozos son polinomios: solo hay que imponer continuidad en \(x=a\), evaluando <b>ambos trozos en \(a\)</b>.`,
          R`\(a^2-2=a+4\iff a^2-a-6=0\).`,
          R`Inspección: \(m+n=-1\), \(mn=-6\) → \((a-3)(a+2)=0\), así que \(a=3\) o \(a=-2\).`,
          R`Comprobación: con \(a=3\), ambos valen 7; con \(a=-2\), ambos valen 2.`],
          r: R`\(a=3\) o \(a=-2\)` }
      ],
      exercises: [
        // Parte I
        { part: 'I', type: 'num', q: R`\(\displaystyle\lim_{x\to 3}\frac{x^2+1}{\sqrt{x+6}}\)`, ans: 10 / 3, hint: R`¿El denominador se anula en \(x=3\)? Si no, sustituya.`, sol: R`\(\frac{9+1}{\sqrt9}=\frac{10}{3}\).` },
        { part: 'I', type: 'num', q: R`\(\displaystyle\lim_{x\to 7}\frac{x^2-49}{x-7}\)`, ans: 14, hint: R`Diferencia de cuadrados: \(x^2-49=(x-7)(x+7)\).`, sol: R`\(\frac{(x-7)(x+7)}{x-7}=x+7\to 14\).` },
        { part: 'I', type: 'num', q: R`\(\displaystyle\lim_{x\to 5}\frac{x^2-7x+10}{x^2-25}\)`, ans: 0.3, hint: R`Da 0/0. Inspección arriba y diferencia de cuadrados abajo.`, sol: R`\(\frac{(x-5)(x-2)}{(x-5)(x+5)}=\frac{x-2}{x+5}\to\frac{3}{10}\).` },
        { part: 'I', type: 'num', q: R`\(\displaystyle\lim_{x\to -4}\frac{x^3+4x^2}{x^2-16}\)`, ans: -2, hint: R`Factor común \(x^2\) arriba; diferencia de cuadrados abajo.`, sol: R`\(\frac{x^2(x+4)}{(x-4)(x+4)}=\frac{x^2}{x-4}\to\frac{16}{-8}=-2\).` },
        { part: 'I', type: 'num', q: R`\(\displaystyle\lim_{x\to 9}\frac{\sqrt{x}-3}{x-9}\)`, ans: 1 / 6, hint: R`Multiplique arriba y abajo por el conjugado \(\sqrt x+3\).`, sol: R`\(\frac{x-9}{(x-9)(\sqrt x+3)}=\frac{1}{\sqrt x+3}\to\frac16\).` },
        { part: 'I', type: 'num', q: R`\(\displaystyle\lim_{x\to 6}\frac{x-6}{\sqrt{x+3}-3}\)`, ans: 6, hint: R`La raíz está abajo: multiplique por \(\sqrt{x+3}+3\).`, sol: R`\(\frac{(x-6)(\sqrt{x+3}+3)}{x+3-9}=\sqrt{x+3}+3\to6\).` },
        // Parte II
        { part: 'II', type: 'num', q: R`\(\displaystyle\lim_{x\to 1^-}\frac{x+2}{x-1}\) <span class="muted">(escriba inf o -inf si es infinito)</span>`, ans: -Infinity, hint: R`Da \(\frac30\). ¿Qué signo tiene \(x-1\) si \(x\) es un poco menor que 1?`, sol: R`\(x-1\to0^-\), así que \(\frac{3}{0^-}=-\infty\).` },
        { part: 'II', type: 'num', q: R`\(\displaystyle\lim_{x\to -2}\frac{5}{(x+2)^2}\)`, ans: Infinity, hint: R`Un cuadrado es positivo por ambos lados.`, sol: R`\((x+2)^2\to0^+\) por ambos lados: \(\frac{5}{0^+}=+\infty\).` },
        { part: 'II', type: 'num', q: R`\(\displaystyle\lim_{x\to\infty}\frac{5x^2-3x}{2x^2+7}\)`, ans: 2.5, hint: R`Mismo grado arriba y abajo.`, sol: R`\(\lim\frac{5x^2}{2x^2}=\frac52=2.5\).` },
        { part: 'II', type: 'num', q: R`\(\displaystyle\lim_{x\to-\infty}\frac{x^3-2}{4x^2+x}\)`, ans: -Infinity, hint: R`Términos dominantes: \(\frac{x^3}{4x^2}=\frac x4\).`, sol: R`\(\lim_{x\to-\infty}\frac{x}{4}=-\infty\).` },
        { part: 'II', type: 'num', q: R`\(\displaystyle\lim_{x\to-\infty}\frac{2x+1}{\sqrt{4x^2+3}}\)`, ans: -1, hint: R`\(\sqrt{4x^2}=2|x|\) y, como \(x\to-\infty\), \(|x|=-x\).`, sol: R`\(\lim\frac{2x}{2|x|}=\lim\frac{2x}{-2x}=-1\).` },
        { part: 'II', type: 'num', q: R`\(\displaystyle\lim_{x\to-\infty}\frac{\sqrt[3]{8x^3+x^2}}{4x-1}\)`, ans: 0.5, hint: R`Índice impar: \(\sqrt[3]{8x^3}=2x\), sin valor absoluto.`, sol: R`\(\lim\frac{2x}{4x}=\frac12\).` },
        { part: 'II', type: 'num', q: R`\(\displaystyle\lim_{x\to-\infty}\frac{4\cdot 3^x+1}{3^x+5}\)`, ans: 0.2, hint: R`Si \(x\to-\infty\), entonces \(3^x\to0\).`, sol: R`\(\frac{4(0)+1}{0+5}=\frac15=0.2\).` },
        { part: 'II', type: 'num', q: R`\(\displaystyle\lim_{t\to\infty}\frac{2^t+1}{5+3^{-t}}\)`, ans: Infinity, hint: R`\(2^t\) crece sin cota; \(3^{-t}=(1/3)^t\to0\).`, sol: R`El numerador \(\to+\infty\) y el denominador \(\to5\gt0\): el límite es \(+\infty\).` },
        { part: 'II', type: 'num', q: R`\(\displaystyle\lim_{x\to\infty}\log_2\!\left(\frac{8x^2+1}{x^2+3}\right)\)`, ans: 3, hint: R`Primero el límite del argumento; luego aplique \(\log_2\).`, sol: R`\(\frac{8x^2+1}{x^2+3}\to8\), y \(\log_2 8=3\).` },
        { part: 'II', type: 'num', q: R`\(\displaystyle\lim_{x\to\infty}\ln\!\left(\frac{6x+1}{2x+5}\right)\) <span class="muted">(puede escribir ln(…))</span>`, ans: Math.log(3), hint: R`El argumento tiende a una constante positiva.`, sol: R`\(\frac{6x+1}{2x+5}\to3\gt0\), así que el límite es \(\ln 3\approx1.0986\).` },
        // Parte III
        { part: 'III', type: 'multi', q: R`Sea \(g(x)=\begin{cases}x^2-1 & x\lt 2\\ 5 & x=2\\ 7-x & x\gt 2\end{cases}\). Escriba NE si un límite no existe.`, fields: [
          { label: R`\(\lim_{x\to2^-}g(x)\)`, ans: 3 }, { label: R`\(\lim_{x\to2^+}g(x)\)`, ans: 5 }, { label: R`\(\lim_{x\to2}g(x)\)`, ans: 'NE' }],
          hint: R`Use \(x^2-1\) por la izquierda y \(7-x\) por la derecha.`, sol: R`Izquierda: \(4-1=3\). Derecha: \(7-2=5\). Distintos: el límite no existe (salto).` },
        { part: 'III', type: 'mc', q: R`¿Es continua \(f(x)=\begin{cases}\dfrac{x^2-16}{x-4} & x\neq4\\[4pt] 8 & x=4\end{cases}\) en \(x=4\)?`, opts: ['Sí, es continua', 'No: discontinuidad removible', 'No: discontinuidad de salto', 'No: discontinuidad infinita'], ans: 0,
          hint: R`Calcule el límite y compárelo con el valor asignado.`, sol: R`Para \(x\neq4\), \(f(x)=x+4\to8\), y \(f(4)=8\). Los tres valores coinciden: es continua.` },
        { part: 'III', type: 'multi', q: R`Encuentre y clasifique las discontinuidades de \(f(x)=\dfrac{x^2-1}{x^2+2x-3}\).`, fields: [
          { label: 'puntos de discontinuidad', set: [-3, 1] }, { label: R`tipo en \(x=1\)`, opts: ['removible', 'salto', 'infinita'], ans: 0 }, { label: R`tipo en \(x=-3\)`, opts: ['removible', 'salto', 'infinita'], ans: 2 }],
          hint: R`Factorice el denominador original: \(x^2+2x-3=(x+3)(x-1)\).`, sol: R`\(\frac{(x-1)(x+1)}{(x+3)(x-1)}=\frac{x+1}{x+3}\). En \(x=1\) el límite es \(\frac12\): removible. En \(x=-3\) da \(\frac{-2}{0}\): infinita.` },
        { part: 'III', type: 'mc', q: R`¿Dónde es discontinua \(f(x)=\dfrac{x+3}{x^2+x-6}\) y de qué tipo?`, opts: [
          R`Solo en \(x=2\), infinita`, R`En \(x=-3\) (removible) y en \(x=2\) (infinita)`, R`En \(x=-3\) y \(x=2\), ambas infinitas`, R`Es continua en todo \(\mathbb R\)`], ans: 1,
          hint: R`Los puntos excluidos del denominador original siguen excluidos aunque se simplifique.`, sol: R`\(x^2+x-6=(x+3)(x-2)\). En \(-3\) el límite existe (\(-\frac15\)): removible. En \(2\) da \(\frac10\): infinita.` },
        { part: 'III', type: 'multi', q: R`Encuentre las discontinuidades de \(f(x)=\begin{cases}\dfrac{x^2-9}{x+3} & x\lt 1\\[4pt] x-3 & x\ge 1\end{cases}\).`, fields: [
          { label: 'puntos de discontinuidad', set: [-3] }, { label: 'tipo', opts: ['removible', 'salto', 'infinita'], ans: 0 }],
          hint: R`Revise el punto de unión y también el punto excluido dentro del primer trozo.`, sol: R`En \(x=-3\) (dentro del primer trozo) el límite es \(-6\): removible. En \(x=1\): \(f(1)=-2\) y ambos laterales valen \(-2\): continua.` },
        { part: 'III', type: 'num', q: R`Halle \(k\) para que \(f(x)=\begin{cases}kx+5 & x\lt 3\\ x^2-k & x\ge 3\end{cases}\) sea continua en \(x=3\).`, ans: 1, hint: R`Iguale los dos trozos evaluados en 3.`, sol: R`\(3k+5=9-k\Rightarrow 4k=4\Rightarrow k=1\).` },
        { part: 'III', type: 'num', q: R`Halle \(a\) para que \(p(x)=\begin{cases}x^2+a & x\lt 1\\ 2ax-1 & x\ge 1\end{cases}\) sea continua en \(\mathbb R\).`, ans: 2, hint: R`El único punto dudoso es \(x=1\).`, sol: R`\(1+a=2a-1\Rightarrow a=2\).` },
        { part: 'III', type: 'multi', q: R`Halle <b>todos</b> los valores reales de \(a\) para que \(f(x)=\begin{cases}x^2+1 & x\le 2\\ x+a^2-4a+6 & x\gt 2\end{cases}\) sea continua.`, fields: [{ label: R`valores de \(a\)`, set: [1, 3] }],
          hint: R`\(f(2)=5\). Iguale con \(2+a^2-4a+6\) y resuelva la cuadrática.`, sol: R`\(5=a^2-4a+8\iff a^2-4a+3=0\iff(a-1)(a-3)=0\): \(a=1\) o \(a=3\).` },
        { part: 'III', type: 'multi', q: R`Halle los valores de \(a\) para que \(f(x)=\begin{cases}x^2+2x & x\lt a\\ 4x+3 & x\ge a\end{cases}\) sea continua en \(\mathbb R\).`, fields: [{ label: R`valores de \(a\)`, set: [-1, 3] }],
          hint: R`El punto de unión es \(x=a\): evalúe ambos trozos en \(a\).`, sol: R`\(a^2+2a=4a+3\iff a^2-2a-3=0\iff(a-3)(a+1)=0\): \(a=3\) o \(a=-1\).` },
        { part: 'III', type: 'multi', q: R`Halle los valores de \(a\) para que \(f(x)=\begin{cases}x+1 & x\le 0\\ x+a^2+6a+10 & x\gt 0\end{cases}\) sea continua en \(\mathbb R\).`, fields: [{ label: R`valores de \(a\)`, set: [-3] }],
          hint: R`Resulta una cuadrática con discriminante 0.`, sol: R`\(1=a^2+6a+10\iff a^2+6a+9=0\iff(a+3)^2=0\): una sola solución (raíz doble), \(a=-3\).` }
      ],
      gens: ['limFact', 'limRac', 'limSign', 'limInf', 'limRad', 'limExpLog', 'discRational', 'limCont', 'contQuad']
    },
    // =====================================================================
    {
      id: 'u2', n: 2, title: 'Derivadas', color: 'var(--c2)',
      blurb: 'La pendiente de la tangente, la velocidad de cambio y todas las reglas para derivar rápido.',
      evals: 'Tarea parte 2 (dom 10 ene) · Parcial 2 (lun 11 ene)',
      theory: [
        { t: 'Derivada en un punto', h: R`
<div class="key"><b>Definición (fórmula puntual).</b> La derivada de \(f\) en \(x=a\) es la pendiente de la recta tangente en \((a,f(a))\):
\[f'(a)=\lim_{x\to a}\frac{f(x)-f(a)}{x-a}\]</div>
<p>Al sustituir siempre aparece \(\frac00\); se resuelve factorizando o racionalizando, como en la unidad 1. Si el límite existe, \(f\) es <b>derivable</b> en \(a\).</p>
<p>Notaciones: \(f'(x)\), \(y'\), \(\frac{dy}{dx}\), \(\frac{d}{dx}f(x)\).</p>` },
        { t: 'La derivada como función', h: R`
<div class="key"><b>Definición (fórmula general).</b>
\[f'(x)=\lim_{h\to 0}\frac{f(x+h)-f(x)}{h}\]</div>
<p>Se expande \(f(x+h)\), se cancela lo que no tiene \(h\), se saca \(h\) a factor común y se cancela con el denominador. Al final se sustituye \(h=0\).</p>
<p><b>Interpretación geométrica.</b> La recta tangente a \(f\) en \(x=a\) tiene pendiente \(m=f'(a)\) y pasa por \((a,f(a))\):</p>
\[y=f(a)+f'(a)(x-a)\]
<p><b>Razón de cambio.</b> \(\frac{f(b)-f(a)}{b-a}\) es la razón de cambio <b>promedio</b> entre \(a\) y \(b\) (pendiente de la secante). \(f'(a)\) es la razón de cambio <b>instantánea</b>: cuánto cambia \(f\) por cada unidad que aumenta \(x\), justo en \(a\).</p>` },
        { t: 'Reglas básicas', h: R`
<div class="scroll"><table><thead><tr><th>Función</th><th>Derivada</th></tr></thead><tbody>
<tr><td>\(c\) (constante)</td><td>\(0\)</td></tr>
<tr><td>\(x^n\)</td><td>\(nx^{n-1}\)</td></tr>
<tr><td>\(c\cdot f(x)\)</td><td>\(c\cdot f'(x)\)</td></tr>
<tr><td>\(f(x)\pm g(x)\)</td><td>\(f'(x)\pm g'(x)\)</td></tr>
<tr><td>\(e^x\)</td><td>\(e^x\)</td></tr>
<tr><td>\(a^x\)</td><td>\(a^x\ln a\)</td></tr>
<tr><td>\(\ln x\)</td><td>\(\frac1x\)</td></tr>
<tr><td>\(\log_a x\)</td><td>\(\frac{1}{x\ln a}\)</td></tr>
</tbody></table></div>
<div class="tip">Antes de derivar, escriba raíces y fracciones como potencias: \(\sqrt[3]{x^2}=x^{2/3}\), \(\ \frac{4}{x^3}=4x^{-3}\), \(\ \frac{1}{\sqrt x}=x^{-1/2}\).</div>` },
        { t: 'Producto y cociente', h: R`
<div class="key">\[(f\cdot g)'=f'g+fg'\qquad\qquad \left(\frac fg\right)'=\frac{f'g-fg'}{g^2}\]</div>
<p>En el cociente el orden importa: “derivada de arriba por abajo, <b>menos</b> arriba por derivada de abajo, todo sobre abajo al cuadrado”.</p>
<div class="tip">Si el denominador es solo una constante o una potencia de \(x\), es más rápido separar la fracción: \(\frac{x^3-2x}{x}=x^2-2\).</div>` },
        { t: 'Regla de la cadena', h: R`
<div class="key">\[\big[f(g(x))\big]'=f'(g(x))\cdot g'(x)\]
Se deriva la función “de afuera” dejando igual lo de adentro, y se multiplica por la derivada de lo de adentro.</div>
<div class="scroll"><table><thead><tr><th>Función (\(u\) depende de \(x\))</th><th>Derivada</th></tr></thead><tbody>
<tr><td>\(u^n\)</td><td>\(n\,u^{n-1}\cdot u'\)</td></tr>
<tr><td>\(\sqrt u\)</td><td>\(\dfrac{u'}{2\sqrt u}\)</td></tr>
<tr><td>\(e^u\)</td><td>\(e^u\cdot u'\)</td></tr>
<tr><td>\(a^u\)</td><td>\(a^u\ln a\cdot u'\)</td></tr>
<tr><td>\(\ln u\)</td><td>\(\dfrac{u'}{u}\)</td></tr>
<tr><td>\(\log_a u\)</td><td>\(\dfrac{u'}{u\ln a}\)</td></tr>
</tbody></table></div>` },
        { t: 'Logaritmos: simplificar antes de derivar', h: R`
<p>Con un logaritmo de productos, cocientes o potencias, conviene separarlo primero:</p>
<div class="key">\[\ln(AB)=\ln A+\ln B\qquad \ln\frac AB=\ln A-\ln B\qquad \ln A^n=n\ln A\qquad \ln e^{u}=u\]</div>
<p>Ejemplo: \(\ln\big(x^2\sqrt{x+1}\big)=2\ln x+\frac12\ln(x+1)\), cuya derivada es \(\frac2x+\frac{1}{2(x+1)}\). Mucho más corto que usar la cadena con producto.</p>` },
        { t: 'Derivadas de orden superior', h: R`
<p>La segunda derivada es la derivada de la derivada: \(f''=(f')'\). Siguen \(f'''\), \(f^{(4)}\), … En notación de Leibniz: \(\frac{d^2y}{dx^2}\).</p>
<p>Ejemplo: si \(f(x)=x^4-2x^3\), entonces \(f'=4x^3-6x^2\), \(f''=12x^2-12x\), \(f'''=24x-12\), \(f^{(4)}=24\), \(f^{(5)}=0\).</p>
<p>La segunda derivada mide cómo cambia la pendiente; en la unidad 3 sirve para clasificar máximos y mínimos.</p>` }
      ],
      examples: [
        { t: 'Derivada por definición en un punto', q: R`Con la fórmula puntual, calcule \(f'(2)\) si \(f(x)=x^2-3x\).`, s: [
          R`\(f(2)=4-6=-2\). Entonces \(f'(2)=\displaystyle\lim_{x\to2}\frac{x^2-3x-(-2)}{x-2}=\lim_{x\to2}\frac{x^2-3x+2}{x-2}\)`,
          R`Da \(\frac00\). Factorizamos: \(\displaystyle\frac{(x-1)(x-2)}{x-2}=x-1\)`,
          R`\(\lim_{x\to2}(x-1)=1\).`],
          r: R`\(f'(2)=1\)` },
        { t: 'Definición en un punto con raíz', q: R`Calcule \(f'(4)\) por definición si \(f(x)=\sqrt{x+5}\).`, s: [
          R`\(f(4)=3\). \(\ f'(4)=\displaystyle\lim_{x\to4}\frac{\sqrt{x+5}-3}{x-4}\), que da \(\frac00\).`,
          R`Racionalizamos: \(\displaystyle\frac{(x+5)-9}{(x-4)(\sqrt{x+5}+3)}=\frac{1}{\sqrt{x+5}+3}\)`,
          R`Sustituimos: \(\frac{1}{3+3}=\frac16\).`],
          r: R`\(f'(4)=\frac16\)` },
        { t: 'Derivada por definición general', q: R`Con la fórmula general, derive \(f(x)=3x^2-x\).`, s: [
          R`\(f(x+h)=3(x+h)^2-(x+h)=3x^2+6xh+3h^2-x-h\).`,
          R`\(f(x+h)-f(x)=6xh+3h^2-h=h(6x+3h-1)\).`,
          R`\(\displaystyle f'(x)=\lim_{h\to0}\frac{h(6x+3h-1)}{h}=\lim_{h\to0}(6x+3h-1)=6x-1\).`],
          r: R`\(f'(x)=6x-1\)` },
        { t: 'Definición general con fracción', q: R`Derive por definición \(f(x)=\dfrac{1}{x+2}\).`, s: [
          R`\(\displaystyle\frac{f(x+h)-f(x)}{h}=\frac{\frac{1}{x+h+2}-\frac{1}{x+2}}{h}=\frac{(x+2)-(x+h+2)}{h\,(x+h+2)(x+2)}\)`,
          R`\(\displaystyle=\frac{-h}{h\,(x+h+2)(x+2)}=\frac{-1}{(x+h+2)(x+2)}\)`,
          R`Con \(h\to0\): \(f'(x)=\dfrac{-1}{(x+2)^2}\).`],
          r: R`\(f'(x)=-\frac{1}{(x+2)^2}\)` },
        { t: 'Potencias, raíces y fracciones', q: R`Derive \(f(x)=4x^5-3\sqrt x+\dfrac{2}{x^3}-7\).`, s: [
          R`Reescribimos como potencias: \(f(x)=4x^5-3x^{1/2}+2x^{-3}-7\).`,
          R`\(f'(x)=20x^4-\frac32x^{-1/2}-6x^{-4}\).`],
          r: R`\(f'(x)=20x^4-\dfrac{3}{2\sqrt x}-\dfrac{6}{x^4}\)` },
        { t: 'Regla del producto', q: R`Derive \(f(x)=(x^2+1)e^x\).`, s: [
          R`\(u=x^2+1,\ u'=2x;\quad v=e^x,\ v'=e^x\).`,
          R`\(f'=2x\,e^x+(x^2+1)e^x=e^x(x^2+2x+1)\).`],
          r: R`\(f'(x)=e^x(x+1)^2\)` },
        { t: 'Regla del cociente', q: R`Derive \(f(x)=\dfrac{2x+1}{x^2+3}\).`, s: [
          R`Arriba \(2x+1\) (derivada 2); abajo \(x^2+3\) (derivada \(2x\)).`,
          R`\(\displaystyle f'=\frac{2(x^2+3)-(2x+1)(2x)}{(x^2+3)^2}=\frac{2x^2+6-4x^2-2x}{(x^2+3)^2}\)`],
          r: R`\(f'(x)=\dfrac{-2x^2-2x+6}{(x^2+3)^2}\)` },
        { t: 'Producto con logaritmo', q: R`Derive \(f(x)=(x^3-2x)\ln x\).`, s: [
          R`\(f'=(3x^2-2)\ln x+(x^3-2x)\cdot\frac1x\)`,
          R`\(=(3x^2-2)\ln x+x^2-2\).`],
          r: R`\(f'(x)=(3x^2-2)\ln x+x^2-2\)` },
        { t: 'Regla de la cadena con potencia', q: R`Derive \(f(x)=(3x^2-x)^5\).`, s: [
          R`Afuera: \(u^5\) → \(5u^4\). Adentro: \(u=3x^2-x\) → \(u'=6x-1\).`],
          r: R`\(f'(x)=5(3x^2-x)^4(6x-1)\)` },
        { t: 'Cadena con exponencial, logaritmo y raíz', q: R`Derive \(e^{x^2-3x}\), \(\ \log_3(x^2+1)\) y \(\ \sqrt{1-4x^3}\).`, s: [
          R`\((e^{u})'=e^u u'\): \(\ (e^{x^2-3x})'=(2x-3)e^{x^2-3x}\).`,
          R`\((\log_a u)'=\frac{u'}{u\ln a}\): \(\ (\log_3(x^2+1))'=\dfrac{2x}{(x^2+1)\ln 3}\).`,
          R`\((\sqrt u)'=\frac{u'}{2\sqrt u}\): \(\ (\sqrt{1-4x^3})'=\dfrac{-12x^2}{2\sqrt{1-4x^3}}=\dfrac{-6x^2}{\sqrt{1-4x^3}}\).`],
          r: R`\((2x-3)e^{x^2-3x}\), \(\ \frac{2x}{(x^2+1)\ln3}\), \(\ \frac{-6x^2}{\sqrt{1-4x^3}}\)` },
        { t: 'Simplificar con logaritmos', q: R`Derive \(f(x)=\ln\!\left(\dfrac{x^3\sqrt{x+1}}{x^2+4}\right)\).`, s: [
          R`Separamos con las propiedades: \(f(x)=3\ln x+\frac12\ln(x+1)-\ln(x^2+4)\).`,
          R`Derivamos cada término con \((\ln u)'=\frac{u'}{u}\).`],
          r: R`\(f'(x)=\dfrac3x+\dfrac{1}{2(x+1)}-\dfrac{2x}{x^2+4}\)` },
        { t: 'Recta tangente', q: R`Halle la recta tangente a \(f(x)=x^3-2x\) en \(x=1\).`, s: [
          R`Punto: \(f(1)=1-2=-1\), o sea \((1,-1)\).`,
          R`Pendiente: \(f'(x)=3x^2-2\Rightarrow m=f'(1)=1\).`,
          R`\(y=f(1)+f'(1)(x-1)=-1+1(x-1)\).`],
          r: R`\(y=x-2\)` },
        { t: 'Razón de cambio', q: R`Las ventas de un producto, en miles de unidades, a los \(t\) meses son \(S(t)=120t-3t^2\). Compare la razón de cambio promedio en los primeros 5 meses con la instantánea en \(t=5\).`, s: [
          R`Promedio: \(\frac{S(5)-S(0)}{5-0}=\frac{525-0}{5}=105\) mil unidades por mes.`,
          R`Instantánea: \(S'(t)=120-6t\), así que \(S'(5)=90\) mil unidades por mes.`,
          R`Las ventas siguen creciendo en el mes 5, pero más despacio que el promedio de los primeros meses.`],
          r: R`Promedio 105; instantánea 90 (miles de unidades por mes)` },
        { t: 'Segunda derivada', q: R`Calcule \(f''(x)\) si \(f(x)=x\,e^{2x}\).`, s: [
          R`\(f'=1\cdot e^{2x}+x\cdot 2e^{2x}=e^{2x}(1+2x)\).`,
          R`\(f''=2e^{2x}(1+2x)+e^{2x}\cdot2=e^{2x}(4x+4)\).`],
          r: R`\(f''(x)=4e^{2x}(x+1)\)` }
      ],
      exercises: [
        { type: 'num', q: R`Con la fórmula puntual, calcule \(f'(1)\) para \(f(x)=2x^2+x\).`, ans: 5, hint: R`\(f(1)=3\). Factorice \(2x^2+x-3=(x-1)(2x+3)\).`, sol: R`\(\lim_{x\to1}\frac{(x-1)(2x+3)}{x-1}=5\).` },
        { type: 'expr', pre: "f'(x) =", q: R`Con la fórmula general, derive \(f(x)=x^2+4x\).`, ans: '2x+4', hint: R`\(f(x+h)-f(x)=2xh+h^2+4h\).`, sol: R`\(\lim_{h\to0}\frac{h(2x+h+4)}{h}=2x+4\).` },
        { type: 'expr', pre: "f'(x) =", q: R`Derive \(f(x)=6x^{2/3}-\dfrac{4}{x^2}+\sqrt{x}\).`, ans: '4x^(-1/3)+8x^(-3)+1/(2sqrt(x))', lo: 0.2, hi: 4, hint: R`Escriba \(-4x^{-2}\) y \(x^{1/2}\).`, sol: R`\(f'=4x^{-1/3}+8x^{-3}+\frac{1}{2\sqrt x}\).` },
        { type: 'expr', pre: "f'(x) =", q: R`Derive \(f(x)=(x^2-3x)e^x\).`, ans: 'e^x(x^2-x-3)', hint: R`Producto: \((2x-3)e^x+(x^2-3x)e^x\).`, sol: R`\(e^x(2x-3+x^2-3x)=e^x(x^2-x-3)\).` },
        { type: 'expr', pre: "f'(x) =", q: R`Derive \(f(x)=\dfrac{x+1}{x^2+1}\).`, ans: '(1-2x-x^2)/(x^2+1)^2', hint: R`Cociente: \(\frac{1\cdot(x^2+1)-(x+1)\cdot 2x}{(x^2+1)^2}\).`, sol: R`\(\frac{x^2+1-2x^2-2x}{(x^2+1)^2}=\frac{1-2x-x^2}{(x^2+1)^2}\).` },
        { type: 'expr', pre: "f'(x) =", q: R`Derive \(f(x)=(1-2x^3)^4\).`, ans: '-24x^2(1-2x^3)^3', lo: -1.2, hi: 1.2, hint: R`Cadena: \(4u^3\cdot u'\) con \(u=1-2x^3\).`, sol: R`\(4(1-2x^3)^3(-6x^2)=-24x^2(1-2x^3)^3\).` },
        { type: 'expr', pre: "f'(x) =", q: R`Derive \(f(x)=e^{3x^2+x}\).`, ans: '(6x+1)e^(3x^2+x)', lo: -1.5, hi: 1, hint: R`\((e^u)'=e^u u'\).`, sol: R`\((6x+1)e^{3x^2+x}\).` },
        { type: 'expr', pre: "f'(x) =", q: R`Derive \(f(x)=\ln(x^2+5x)\).`, ans: '(2x+5)/(x^2+5x)', lo: 0.3, hi: 5, hint: R`\((\ln u)'=\frac{u'}{u}\).`, sol: R`\(\frac{2x+5}{x^2+5x}\).` },
        { type: 'expr', pre: "f'(x) =", q: R`Derive \(f(x)=\log_2(3x+1)\). <span class="muted">Escriba \(\ln 2\) como ln(2).</span>`, ans: '3/((3x+1)ln(2))', lo: 0.2, hi: 5, hint: R`\((\log_a u)'=\frac{u'}{u\ln a}\).`, sol: R`\(\frac{3}{(3x+1)\ln 2}\).` },
        { type: 'expr', pre: "f'(x) =", q: R`Derive \(f(x)=x^2\ln(2x+1)\).`, ans: '2x ln(2x+1) + 2x^2/(2x+1)', lo: 0.2, hi: 4, hint: R`Producto, y cadena en el logaritmo.`, sol: R`\(2x\ln(2x+1)+x^2\cdot\frac{2}{2x+1}\).` },
        { type: 'expr', pre: "f'(x) =", q: R`Use propiedades de logaritmos y derive \(f(x)=\ln\!\left(\dfrac{x^2(x+3)^5}{\sqrt{2x+1}}\right)\).`, ans: '2/x+5/(x+3)-1/(2x+1)', lo: 0.2, hi: 4, hint: R`\(f=2\ln x+5\ln(x+3)-\frac12\ln(2x+1)\).`, sol: R`\(\frac2x+\frac{5}{x+3}-\frac12\cdot\frac{2}{2x+1}=\frac2x+\frac5{x+3}-\frac1{2x+1}\).` },
        { type: 'multi', q: R`Recta tangente a \(f(x)=x^2-4x+1\) en \(x=3\), escrita como \(y=mx+b\).`, fields: [{ label: R`\(m\)`, ans: 2 }, { label: R`\(b\)`, ans: -8 }], hint: R`\(f(3)=-2\) y \(f'(x)=2x-4\).`, sol: R`\(m=f'(3)=2\); \(y=-2+2(x-3)=2x-8\).` },
        { type: 'multi', q: R`Recta tangente a \(f(x)=\dfrac{x^2+1}{x}\) en \(x=1\), como \(y=mx+b\).`, fields: [{ label: R`\(m\)`, ans: 0 }, { label: R`\(b\)`, ans: 2 }], hint: R`Separe: \(f(x)=x+x^{-1}\).`, sol: R`\(f'(x)=1-\frac1{x^2}\), \(f'(1)=0\), \(f(1)=2\). Tangente horizontal \(y=2\).` },
        { type: 'expr', pre: "f''(x) =", q: R`Calcule la segunda derivada de \(f(x)=x^3e^x\).`, ans: 'e^x(x^3+6x^2+6x)', lo: -2, hi: 2, hint: R`\(f'=e^x(x^3+3x^2)\). Derive de nuevo con producto.`, sol: R`\(f''=e^x(x^3+3x^2)+e^x(3x^2+6x)=e^x(x^3+6x^2+6x)\).` },
        { type: 'num', q: R`Una empresa tiene utilidades \(U(t)=200t-4t^2\) (miles de dólares) a los \(t\) meses. ¿Cuál es la razón de cambio instantánea en \(t=10\)?`, ans: 120, hint: R`Calcule \(U'(t)\) y evalúe.`, sol: R`\(U'(t)=200-8t\), \(U'(10)=120\) miles de dólares por mes.` }
      ],
      gens: ['derPoly', 'derProd', 'derQuot', 'derChain', 'tangent']
    },
    // =====================================================================
    {
      id: 'u3', n: 3, title: 'Aplicaciones de la derivada', color: 'var(--c3)',
      blurb: 'Costos marginales, L’Hôpital, crecimiento, máximos y mínimos, y problemas de optimización.',
      evals: 'Tarea parte 3 (dom 24 ene) · Parcial 3 (lun 25 ene)',
      theory: [
        { t: 'Análisis marginal', h: R`
<div class="key">Si \(C(q)\) es el costo de producir \(q\) unidades, el <b>costo marginal</b> \(C'(q)\) aproxima el costo de producir <b>una unidad más</b>, la número \(q+1\):
\[C'(q)\approx C(q+1)-C(q)\]
Igual con el ingreso \(I(q)\) y la utilidad \(U(q)=I(q)-C(q)\): \(I'(q)\) e \(U'(q)\) son el ingreso y la utilidad marginal.</div>
<p><b>Costo promedio</b> (por unidad): \(\overline{C}(q)=\dfrac{C(q)}{q}\). Su derivada \(\overline{C}'(q)\) es el <b>costo promedio marginal</b>: cuánto cambia el costo por unidad al producir una más.</p>
<div class="tip">Ojo: \(\overline{C}'\) es la derivada del promedio, \(\left(\frac{C}{q}\right)'\), no el promedio de la derivada.</div>` },
        { t: 'Regla de L’Hôpital', h: R`
<div class="key">Si \(\lim\frac{f(x)}{g(x)}\) da \(\frac00\) o \(\frac{\infty}{\infty}\), entonces
\[\lim\frac{f(x)}{g(x)}=\lim\frac{f'(x)}{g'(x)}\]
Se derivan <b>numerador y denominador por separado</b> (no es la regla del cociente). Si vuelve a salir indeterminado, se aplica otra vez.</div>
<div class="scroll"><table><thead><tr><th>Forma</th><th>Cómo convertirla en 0/0 o ∞/∞</th></tr></thead><tbody>
<tr><td>\(0\cdot\infty\)</td><td>Escribir \(f\cdot g=\dfrac{f}{1/g}\) (se baja el factor más fácil de invertir)</td></tr>
<tr><td>\(\infty-\infty\)</td><td>Combinar en una sola fracción (común denominador) o factorizar</td></tr>
<tr><td>\(1^\infty,\ 0^0,\ \infty^0\)</td><td>Si \(y=f^g\), entonces \(\ln y=g\ln f\). Se calcula \(L=\lim g\ln f\) y la respuesta es \(e^L\)</td></tr>
</tbody></table></div>
<div class="tip">Resultado útil: \(\displaystyle\lim_{x\to\infty}\left(1+\frac kx\right)^{mx}=e^{km}\). De aquí sale la fórmula del interés continuo.</div>` },
        { t: 'Crecimiento y decrecimiento', h: R`
<div class="key">\(f'(x)\gt0\) en un intervalo → \(f\) <b>crece</b> ahí. \(\quad f'(x)\lt0\) → \(f\) <b>decrece</b>.</div>
<ol class="steps">
<li>Calcule \(f'(x)\) y factorícela.</li>
<li>Halle los puntos donde \(f'(x)=0\) o \(f'\) no existe (y los que no están en el dominio).</li>
<li>Ponga esos puntos en una recta numérica y pruebe el signo de \(f'\) en cada intervalo (tabla de signos).</li>
</ol>` },
        { t: 'Máximos y mínimos', h: R`
<p>Un <b>punto crítico</b> es un \(c\) del dominio con \(f'(c)=0\) o \(f'(c)\) no definida. Los extremos locales solo pueden estar en puntos críticos.</p>
<div class="key"><b>Criterio de la primera derivada.</b> Si \(f'\) cambia de \(+\) a \(-\) en \(c\): <b>máximo local</b>. De \(-\) a \(+\): <b>mínimo local</b>. Si no cambia de signo, no hay extremo.</div>
<div class="key"><b>Criterio de la segunda derivada.</b> Si \(f'(c)=0\): \(f''(c)\lt0\) → máximo local; \(f''(c)\gt0\) → mínimo local; \(f''(c)=0\) → el criterio no decide (use la primera derivada).</div>
<p>El valor del extremo es \(f(c)\): el punto es \((c,f(c))\).</p>` },
        { t: 'Problemas de optimización', h: R`
<ol class="steps">
<li><b>Variables:</b> qué se puede escoger (precio, cantidad, número de aumentos…).</li>
<li><b>Función objetivo:</b> lo que se maximiza o minimiza. Ingreso \(I=p\cdot q\); utilidad \(U=I-C\); costo promedio \(\overline C=C/q\).</li>
<li><b>Relaciones:</b> ecuación de demanda, restricciones… y con ellas dejar la función en <b>una sola variable</b>.</li>
<li><b>Derivar, igualar a cero</b> y resolver.</li>
<li><b>Verificar</b> que es máximo o mínimo (segunda derivada o tabla de signos) y responder con unidades.</li>
</ol>
<p><b>Aumento/reducción:</b> si “por cada aumento de ₡\(a\) se pierden \(b\) clientes”, use \(n\) = número de aumentos: precio \(=p_0+an\), clientes \(=q_0-bn\), ingreso \(=(p_0+an)(q_0-bn)\).</p>
<p><b>Pedidos e inventarios:</b> con \(x\) unidades por pedido y demanda total \(D\), el inventario promedio es \(\frac x2\) y se hacen \(\frac Dx\) pedidos. Costo total: \(C(x)=h\cdot\frac x2+K\cdot\frac Dx\) (\(h\): costo de mantener una unidad; \(K\): costo por pedido).</p>` },
        { t: 'Interés en tiempo continuo', h: R`
<p>Con interés compuesto \(n\) veces al año, \(A=P\left(1+\frac rn\right)^{nt}\). Si se compone continuamente (\(n\to\infty\)), el límite da:</p>
<div class="key">\[A=P\,e^{rt}\qquad I=A-P\qquad \text{tasa efectiva anual}=e^r-1\]
\(P\): inversión inicial; \(r\): tasa anual en decimal; \(t\): años.</div>
<p>Para despejar \(t\) o \(r\) se usa el logaritmo natural: \(t=\dfrac{\ln(A/P)}{r}\) y \(r=\dfrac{\ln(A/P)}{t}\).</p>` }
      ],
      examples: [
        { t: 'Costo marginal y costo promedio', q: R`\(C(q)=500+10q+0.02q^2\) dólares. Calcule e interprete \(C'(100)\), \(\overline C(100)\) y \(\overline{C}'(100)\).`, s: [
          R`\(C'(q)=10+0.04q\), así que \(C'(100)=14\): producir la unidad 101 cuesta cerca de \$14. (El costo exacto es \(C(101)-C(100)=1714.02-1700=14.02\).)`,
          R`\(\overline C(q)=\frac{500}{q}+10+0.02q\), y \(\overline C(100)=5+10+2=17\) dólares por unidad.`,
          R`\(\overline{C}'(q)=-\frac{500}{q^2}+0.02\), y \(\overline{C}'(100)=-0.05+0.02=-0.03\): al producir una unidad más, el costo por unidad baja unos 3 centavos.`],
          r: R`\(C'(100)=14\), \(\overline C(100)=17\), \(\overline{C}'(100)=-0.03\)` },
        { t: 'Costo promedio mínimo', q: R`Si \(C(q)=0.5q^2+20q+1800\), ¿cuántas unidades minimizan el costo promedio?`, s: [
          R`\(\overline C(q)=\frac{C(q)}{q}=0.5q+20+\frac{1800}{q}\).`,
          R`\(\overline{C}'(q)=0.5-\frac{1800}{q^2}=0\Rightarrow q^2=3600\Rightarrow q=60\).`,
          R`\(\overline{C}''(q)=\frac{3600}{q^3}\gt0\): es mínimo. \(\overline C(60)=30+20+30=80\).`],
          r: R`60 unidades, con costo promedio de 80 por unidad` },
        { t: 'L’Hôpital: 0/0 dos veces', q: R`\(\displaystyle\lim_{x\to0}\frac{e^x-1-x}{x^2}\)`, s: [
          R`Da \(\frac{1-1-0}{0}=\frac00\). Derivamos arriba y abajo: \(\displaystyle\lim_{x\to0}\frac{e^x-1}{2x}\), otra vez \(\frac00\).`,
          R`De nuevo: \(\displaystyle\lim_{x\to0}\frac{e^x}{2}=\frac12\).`],
          r: R`\(\frac12\)` },
        { t: 'L’Hôpital: ∞/∞', q: R`\(\displaystyle\lim_{x\to\infty}\frac{x^2}{e^x}\)`, s: [
          R`\(\frac\infty\infty\). Derivando: \(\displaystyle\lim\frac{2x}{e^x}\), sigue \(\frac\infty\infty\).`,
          R`Otra vez: \(\displaystyle\lim\frac{2}{e^x}=\frac2\infty=0\). La exponencial crece más rápido que cualquier potencia.`],
          r: R`\(0\)` },
        { t: 'Forma 0·∞', q: R`\(\displaystyle\lim_{x\to0^+}x\ln x\)`, s: [
          R`Es \(0\cdot(-\infty)\). Reescribimos: \(\displaystyle x\ln x=\frac{\ln x}{1/x}\), que da \(\frac{-\infty}{\infty}\).`,
          R`\(\displaystyle\lim\frac{1/x}{-1/x^2}=\lim(-x)=0\).`],
          r: R`\(0\)` },
        { t: 'Forma ∞ − ∞', q: R`\(\displaystyle\lim_{x\to0^+}\left(\frac1x-\frac{1}{e^x-1}\right)\)`, s: [
          R`Común denominador: \(\displaystyle\frac{e^x-1-x}{x(e^x-1)}\), que da \(\frac00\).`,
          R`L’Hôpital: \(\displaystyle\frac{e^x-1}{(e^x-1)+xe^x}\), otra vez \(\frac00\).`,
          R`L’Hôpital: \(\displaystyle\frac{e^x}{e^x+e^x+xe^x}\to\frac{1}{2}\).`],
          r: R`\(\frac12\)` },
        { t: 'Forma 1^∞', q: R`\(\displaystyle\lim_{x\to\infty}\left(1+\frac3x\right)^{2x}\)`, s: [
          R`Sea \(y=\left(1+\frac3x\right)^{2x}\). Entonces \(\ln y=2x\ln\!\left(1+\frac3x\right)=\dfrac{\ln(1+3/x)}{1/(2x)}\), forma \(\frac00\).`,
          R`L’Hôpital: \(\displaystyle\frac{\frac{-3/x^2}{1+3/x}}{-\frac{1}{2x^2}}=\frac{6}{1+3/x}\to6\).`,
          R`Así \(\ln y\to6\), y por lo tanto \(y\to e^6\approx403.43\).`],
          r: R`\(e^6\)` },
        { t: 'Forma ∞^0', q: R`\(\displaystyle\lim_{x\to\infty}\left(e^x+x\right)^{1/x}\)`, s: [
          R`\(\ln y=\dfrac{\ln(e^x+x)}{x}\), forma \(\frac\infty\infty\).`,
          R`L’Hôpital: \(\dfrac{\frac{e^x+1}{e^x+x}}{1}\), otra vez \(\frac\infty\infty\); de nuevo: \(\dfrac{e^x}{e^x+1}\), y una vez más: \(\dfrac{e^x}{e^x}=1\).`,
          R`\(\ln y\to1\Rightarrow y\to e\).`],
          r: R`\(e\)` },
        { t: 'Intervalos de crecimiento y extremos', q: R`Analice \(f(x)=x^3-6x^2+9x+1\).`, s: [
          R`\(f'(x)=3x^2-12x+9=3(x-1)(x-3)\). Puntos críticos: \(x=1\), \(x=3\).`,
          R`<div class="scroll"><table class="num"><thead><tr><th>Intervalo</th><td>\((-\infty,1)\)</td><td>\((1,3)\)</td><td>\((3,\infty)\)</td></tr></thead><tbody><tr><th>Signo de \(f'\)</th><td>+</td><td>−</td><td>+</td></tr><tr><th>\(f\)</th><td>crece</td><td>decrece</td><td>crece</td></tr></tbody></table></div>`,
          R`En \(x=1\) pasa de + a −: máximo local \(f(1)=5\). En \(x=3\) pasa de − a +: mínimo local \(f(3)=1\).`],
          r: R`Máximo local en \((1,5)\), mínimo local en \((3,1)\)` },
        { t: 'Criterio de la segunda derivada', q: R`Halle los extremos de \(g(x)=x\,e^{-x}\).`, s: [
          R`\(g'(x)=e^{-x}-xe^{-x}=e^{-x}(1-x)=0\Rightarrow x=1\) (la exponencial nunca es 0).`,
          R`\(g''(x)=-e^{-x}(1-x)-e^{-x}=e^{-x}(x-2)\). \(\ g''(1)=-e^{-1}\lt0\): máximo.`,
          R`\(g(1)=e^{-1}\approx0.3679\).`],
          r: R`Máximo local en \(\left(1,\frac1e\right)\)` },
        { t: 'Punto crítico donde la derivada no existe', q: R`Clasifique el punto crítico de \(f(x)=x^{2/3}\).`, s: [
          R`\(f'(x)=\frac23x^{-1/3}=\dfrac{2}{3\sqrt[3]{x}}\). Nunca vale 0, pero no existe en \(x=0\) (que sí está en el dominio).`,
          R`Para \(x\lt0\), \(f'\lt0\); para \(x\gt0\), \(f'\gt0\). Cambia de − a +.`],
          r: R`Mínimo local en \((0,0)\)` },
        { t: 'Precio que maximiza el ingreso', q: R`La demanda de un producto es \(q=2000e^{-0.05p}\) unidades si el precio es \(p\) dólares. ¿Qué precio maximiza el ingreso?`, s: [
          R`\(I(p)=p\cdot q=2000p\,e^{-0.05p}\).`,
          R`\(I'(p)=2000e^{-0.05p}+2000p(-0.05)e^{-0.05p}=2000e^{-0.05p}(1-0.05p)=0\Rightarrow p=20\).`,
          R`Para \(p\lt20\), \(I'\gt0\); para \(p\gt20\), \(I'\lt0\): máximo. \(I(20)=40000e^{-1}\approx14\,715.18\).`],
          r: R`\(p=\$20\), ingreso máximo ≈ \$14 715.18` },
        { t: 'Problema de aumento/reducción', q: R`Un hotel de 80 habitaciones las alquila a \$60 por noche y están todas ocupadas. Por cada \$2 de aumento se desocupa una habitación. ¿Qué precio maximiza el ingreso?`, s: [
          R`\(n\) = número de aumentos de \$2. Precio: \(60+2n\). Habitaciones ocupadas: \(80-n\).`,
          R`\(I(n)=(60+2n)(80-n)=4800+100n-2n^2\).`,
          R`\(I'(n)=100-4n=0\Rightarrow n=25\); \(I''=-4\lt0\), máximo.`,
          R`Precio \(=60+50=\$110\), 55 habitaciones ocupadas, \(I=110\cdot55=\$6050\).`],
          r: R`\$110 por noche, ingreso de \$6050` },
        { t: 'Tamaño óptimo de pedido', q: R`Una tienda vende 1200 unidades al año. Mantener una unidad en inventario cuesta \$3 al año y cada pedido cuesta \$50. ¿Cuántas unidades debe pedir cada vez?`, s: [
          R`Con \(x\) unidades por pedido: inventario promedio \(\frac x2\) y \(\frac{1200}{x}\) pedidos al año.`,
          R`\(C(x)=3\cdot\frac x2+50\cdot\frac{1200}{x}=1.5x+\frac{60000}{x}\).`,
          R`\(C'(x)=1.5-\frac{60000}{x^2}=0\Rightarrow x^2=40000\Rightarrow x=200\). \(C''=\frac{120000}{x^3}\gt0\): mínimo.`],
          r: R`200 unidades por pedido, 6 pedidos al año` },
        { t: 'Interés compuesto continuamente', q: R`Se invierten \$10 000 al 6 % anual compuesto continuamente. ¿Cuánto hay a los 5 años? ¿Cuál es la tasa efectiva? ¿En cuánto tiempo se duplica?`, s: [
          R`\(A=10000\,e^{0.06\cdot5}=10000e^{0.3}\approx\$13\,498.59\).`,
          R`Tasa efectiva: \(e^{0.06}-1\approx0.06184\), o sea 6.18 % anual.`,
          R`Duplicar: \(2P=Pe^{0.06t}\Rightarrow\ln2=0.06t\Rightarrow t=\frac{\ln2}{0.06}\approx11.55\) años.`],
          r: R`\$13 498.59; 6.18 %; 11.55 años` }
      ],
      exercises: [
        { type: 'multi', q: R`\(C(q)=0.01q^3-0.6q^2+25q+400\). Calcule el costo marginal y el costo promedio cuando \(q=40\).`, fields: [{ label: R`\(C'(40)\)`, ans: 25 }, { label: R`\(\overline C(40)\)`, ans: 27 }], hint: R`\(C'(q)=0.03q^2-1.2q+25\); \(\overline C=C/q\).`, sol: R`\(C'(40)=48-48+25=25\). \(C(40)=640-960+1000+400=1080\), \(\overline C(40)=27\).` },
        { type: 'num', q: R`\(\displaystyle\lim_{x\to0}\frac{e^{2x}-1}{3x}\)`, ans: 2 / 3, hint: R`Forma 0/0: derive arriba y abajo.`, sol: R`\(\lim\frac{2e^{2x}}{3}=\frac23\).` },
        { type: 'num', q: R`\(\displaystyle\lim_{x\to\infty}\frac{\ln x}{\sqrt x}\)`, ans: 0, hint: R`\(\frac\infty\infty\). \((\sqrt x)'=\frac1{2\sqrt x}\).`, sol: R`\(\frac{1/x}{1/(2\sqrt x)}=\frac{2}{\sqrt x}\to0\).` },
        { type: 'num', q: R`\(\displaystyle\lim_{x\to0}\frac{\ln(1+2x)-2x}{x^2}\)`, ans: -2, hint: R`Necesitará L’Hôpital dos veces.`, sol: R`\(\frac{\frac{2}{1+2x}-2}{2x}\) (0/0) → \(\frac{-4/(1+2x)^2}{2}\to-2\).` },
        { type: 'num', q: R`\(\displaystyle\lim_{x\to0^+}x^2\ln x\)`, ans: 0, hint: R`Escriba \(\frac{\ln x}{x^{-2}}\).`, sol: R`\(\frac{1/x}{-2x^{-3}}=-\frac{x^2}{2}\to0\).` },
        { type: 'num', q: R`\(\displaystyle\lim_{x\to\infty}\left(1-\frac1x\right)^{4x}\) <span class="muted">(puede escribir e^(…))</span>`, ans: Math.exp(-4), tol: 0.002, hint: R`Use \(\lim(1+\frac kx)^{mx}=e^{km}\) o tome logaritmo.`, sol: R`\(k=-1\), \(m=4\): \(e^{-4}\approx0.0183\).` },
        { type: 'num', q: R`\(\displaystyle\lim_{x\to0^+}(1+3x)^{1/x}\)`, ans: Math.exp(3), tol: 0.002, hint: R`\(\ln y=\frac{\ln(1+3x)}{x}\).`, sol: R`L’Hôpital: \(\frac{3/(1+3x)}{1}\to3\), así que \(y\to e^3\approx20.09\).` },
        { type: 'num', q: R`\(\displaystyle\lim_{x\to1^+}\left(\frac{1}{\ln x}-\frac{1}{x-1}\right)\)`, ans: 0.5, hint: R`Común denominador: \(\frac{x-1-\ln x}{(x-1)\ln x}\).`, sol: R`L’Hôpital: \(\frac{1-1/x}{\ln x+(x-1)/x}=\frac{x-1}{x\ln x+x-1}\) (0/0) → \(\frac{1}{\ln x+1+1}\to\frac12\).` },
        { type: 'multi', q: R`Para \(f(x)=2x^3-3x^2-12x+5\), halle el máximo y el mínimo locales.`, fields: [{ label: R`\(x\) del máximo`, ans: -1 }, { label: 'valor máximo', ans: 12 }, { label: R`\(x\) del mínimo`, ans: 2 }, { label: 'valor mínimo', ans: -15 }], hint: R`\(f'(x)=6x^2-6x-12=6(x-2)(x+1)\).`, sol: R`Signos de \(f'\): + en \((-\infty,-1)\), − en \((-1,2)\), + en \((2,\infty)\). Máximo \(f(-1)=12\); mínimo \(f(2)=-15\).` },
        { type: 'mc', q: R`¿En qué intervalos decrece \(f(x)=2x^3-3x^2-12x+5\)?`, opts: [R`\((-\infty,-1)\cup(2,\infty)\)`, R`\((-1,2)\)`, R`\((-2,1)\)`, R`\((2,\infty)\)`], ans: 1, hint: R`Donde \(f'(x)=6(x-2)(x+1)\lt0\).`, sol: R`Entre las raíces \(-1\) y \(2\), el producto \((x-2)(x+1)\) es negativo.` },
        { type: 'multi', q: R`Use el criterio de la segunda derivada con \(g(x)=x\,e^{2x}\).`, fields: [{ label: R`\(x\) crítico`, ans: -0.5 }, { label: R`\(g\) en ese punto`, ans: -1 / (2 * Math.E), tol: 0.002 }, { label: 'tipo', opts: ['máximo local', 'mínimo local', 'ninguno'], ans: 1 }], hint: R`\(g'=e^{2x}(1+2x)\), \(g''=e^{2x}(4+4x)\).`, sol: R`\(x=-\frac12\). \(g''(-\frac12)=2e^{-1}\gt0\): mínimo. \(g(-\frac12)=-\frac{1}{2e}\approx-0.1839\).` },
        { type: 'multi', q: R`Encuentre el máximo de \(f(x)=\dfrac{\ln x}{x}\), \(x\gt0\).`, fields: [{ label: R`\(x\)`, ans: Math.E, tol: 0.002 }, { label: R`\(f(x)\)`, ans: 1 / Math.E, tol: 0.002 }], hint: R`\(f'(x)=\frac{1-\ln x}{x^2}\).`, sol: R`\(1-\ln x=0\Rightarrow x=e\approx2.718\); \(f(e)=\frac1e\approx0.3679\).` },
        { type: 'multi', q: R`La demanda es \(q=1500e^{-0.04p}\) (precio \(p\) en dólares). Halle el precio que maximiza el ingreso y ese ingreso.`, fields: [{ label: 'precio', ans: 25 }, { label: 'ingreso máximo', ans: 37500 / Math.E, tol: 0.001 }], hint: R`\(I(p)=1500p\,e^{-0.04p}\); factorice \(e^{-0.04p}\) al derivar.`, sol: R`\(I'=1500e^{-0.04p}(1-0.04p)=0\Rightarrow p=25\). \(I(25)=37500e^{-1}\approx13\,795.36\).` },
        { type: 'multi', q: R`Un gimnasio tiene 400 socios que pagan ₡20 000 al mes. Por cada ₡500 de aumento en la cuota se pierden 8 socios. ¿Qué cuota maximiza el ingreso y cuánto es?`, fields: [{ label: 'cuota (₡)', ans: 22500 }, { label: 'ingreso (₡)', ans: 8100000 }], hint: R`\(I(n)=(20000+500n)(400-8n)\).`, sol: R`\(I=8\,000\,000+40\,000n-4000n^2\); \(I'=0\Rightarrow n=5\). Cuota ₡22 500, 360 socios, ingreso ₡8 100 000.` },
        { type: 'multi', q: R`Si \(C(q)=2q^2+50q+800\), ¿qué producción minimiza el costo promedio y cuánto vale?`, fields: [{ label: R`\(q\)`, ans: 20 }, { label: R`\(\overline C\) mínimo`, ans: 130 }], hint: R`\(\overline C=2q+50+\frac{800}{q}\).`, sol: R`\(2-\frac{800}{q^2}=0\Rightarrow q=20\); \(\overline C(20)=40+50+40=130\).` },
        { type: 'multi', q: R`Una ferretería vende 4800 sacos de cemento al año. Mantener un saco en inventario cuesta ₡600 al año y cada pedido cuesta ₡10 000. ¿Cuántos sacos por pedido minimizan el costo y cuántos pedidos al año se hacen?`, fields: [{ label: 'sacos por pedido', ans: 400 }, { label: 'pedidos al año', ans: 12 }], hint: R`\(C(x)=600\cdot\frac x2+10000\cdot\frac{4800}{x}\).`, sol: R`\(C'(x)=300-\frac{48\,000\,000}{x^2}=0\Rightarrow x=400\); \(4800/400=12\) pedidos.` },
        { type: 'multi', q: R`Se invierten ₡2 000 000 al 9 % anual compuesto continuamente.`, fields: [{ label: 'monto a los 4 años (₡)', ans: 2000000 * Math.exp(0.36), tol: 0.0005 }, { label: 'tasa efectiva (%)', ans: (Math.exp(0.09) - 1) * 100, tol: 0.002 }, { label: 'años para triplicar', ans: Math.log(3) / 0.09, tol: 0.002 }], hint: R`\(A=Pe^{rt}\); tasa efectiva \(e^r-1\); \(3=e^{0.09t}\).`, sol: R`\(A=2\,000\,000e^{0.36}\approx₡2\,866\,658.6\). Tasa efectiva \(e^{0.09}-1\approx9.42\%\). \(t=\frac{\ln3}{0.09}\approx12.21\) años.` },
        { type: 'num', q: R`¿Qué tasa anual compuesta continuamente (en %) convierte \$5000 en \$8000 en 6 años?`, ans: Math.log(1.6) / 6 * 100, tol: 0.002, hint: R`\(8000=5000e^{6r}\Rightarrow r=\frac{\ln1.6}{6}\).`, sol: R`\(r=\frac{\ln 1.6}{6}\approx0.0783\), es decir 7.83 %.` }
      ],
      gens: ['critCubic', 'lhop', 'optDemand', 'interest']
    },
    // =====================================================================
    {
      id: 'u4', n: 4, title: 'Cálculo con varias variables', color: 'var(--c4)',
      blurb: 'Derivadas parciales, productos competitivos o complementarios, optimización con dos variables y regresión.',
      evals: 'Tarea parte 4 (dom 31 ene) · Parcial 4 (lun 1 feb)',
      theory: [
        { t: 'Funciones de varias variables', h: R`
<p>Una función de dos variables \(z=f(x,y)\) asigna un número a cada par \((x,y)\). En administración aparecen todo el tiempo: el costo de producir \(q_1\) unidades de un artículo y \(q_2\) de otro, \(C(q_1,q_2)\); o la producción según trabajo \(L\) y capital \(K\), \(P(L,K)=A\,L^{\alpha}K^{1-\alpha}\) (Cobb-Douglas).</p>
<p>Evaluar es sustituir: si \(f(x,y)=x^2y-3y\), entonces \(f(2,5)=4\cdot5-15=5\).</p>` },
        { t: 'Derivadas parciales', h: R`
<div class="key">\(f_x=\dfrac{\partial f}{\partial x}\): se deriva respecto a \(x\) tratando \(y\) como <b>constante</b>.<br>\(f_y=\dfrac{\partial f}{\partial y}\): se deriva respecto a \(y\) tratando \(x\) como constante.</div>
<p>Todas las reglas de la unidad 2 siguen valiendo. Ejemplo: si \(f=x^3y^2+5y\), entonces \(f_x=3x^2y^2\) (el \(5y\) es constante) y \(f_y=2x^3y+5\).</p>
<p><b>Segundo orden:</b> \(f_{xx}=(f_x)_x\), \(f_{yy}=(f_y)_y\), \(f_{xy}=(f_x)_y\). Para las funciones del curso, \(f_{xy}=f_{yx}\) (sirve para comprobar).</p>` },
        { t: 'Aplicaciones: marginales y tipos de productos', h: R`
<p>\(\frac{\partial C}{\partial q_1}\) es el <b>costo marginal</b> del primer artículo: cuánto aumenta el costo al producir una unidad más de él, sin cambiar \(q_2\). Con producción \(P(L,K)\), \(\frac{\partial P}{\partial L}\) y \(\frac{\partial P}{\partial K}\) son la <b>productividad marginal</b> del trabajo y del capital.</p>
<p>Con precios \(p_1,p_2\) y demandas \(q_1,q_2\):</p>
<div class="scroll"><table><thead><tr><th>Tipo</th><th>Condición</th><th>Ejemplo</th></tr></thead><tbody>
<tr><td><b>Competitivos</b> (sustitutos)</td><td>\(\frac{\partial q_1}{\partial p_2}\gt0\) y \(\frac{\partial q_2}{\partial p_1}\gt0\)</td><td>café y té: si sube uno, se compra más del otro</td></tr>
<tr><td><b>Complementarios</b></td><td>\(\frac{\partial q_1}{\partial p_2}\lt0\) y \(\frac{\partial q_2}{\partial p_1}\lt0\)</td><td>impresora y tinta: si sube uno, se compra menos de ambos</td></tr>
<tr><td>Ninguno</td><td>signos distintos (o que cambian)</td><td></td></tr>
</tbody></table></div>` },
        { t: 'Optimización con dos variables', h: R`
<ol class="steps">
<li><b>Puntos críticos:</b> resolver el sistema \(f_x=0\), \(f_y=0\).</li>
<li>Calcular \(f_{xx}\), \(f_{yy}\), \(f_{xy}\) y el discriminante \(\Delta=f_{xx}\,f_{yy}-(f_{xy})^2\) en cada punto crítico.</li>
<li>Clasificar con la tabla y evaluar \(f\) en el punto.</li>
</ol>
<div class="scroll"><table><thead><tr><th>\(\Delta\)</th><th>\(f_{xx}\)</th><th>Conclusión</th></tr></thead><tbody>
<tr><td>\(\gt0\)</td><td>\(\lt0\)</td><td>máximo local</td></tr>
<tr><td>\(\gt0\)</td><td>\(\gt0\)</td><td>mínimo local</td></tr>
<tr><td>\(\lt0\)</td><td>—</td><td>punto de silla (ni máximo ni mínimo)</td></tr>
<tr><td>\(=0\)</td><td>—</td><td>el criterio no decide</td></tr>
</tbody></table></div>
<p><b>Dos productos:</b> ingreso \(I=p_1q_1+p_2q_2\); utilidad \(U=(p_1-c_1)q_1+(p_2-c_2)q_2\), con \(c_i\) el costo unitario. Se sustituyen las demandas y se optimiza en \(p_1,p_2\).</p>` },
        { t: 'Mínimos cuadrados y regresión lineal', h: R`
<p>Dados los datos \((x_1,y_1),\dots,(x_n,y_n)\), se busca la recta \(y=a+bx\) que mejor los aproxima. El error en cada punto es \(e_i=a+bx_i-y_i\) y se minimiza la <b>suma de cuadrados de los errores</b> \(SCE=\sum e_i^2\), que es una función de \(a\) y \(b\). Al igualar sus derivadas parciales a cero se obtiene:</p>
<div class="key">\[b=\frac{n\sum xy-\sum x\sum y}{n\sum x^2-\left(\sum x\right)^2}\qquad a=\frac{\sum y-b\sum x}{n}\]</div>
<p><b>Interpretación:</b> \(b\) es cuánto cambia \(y\), en promedio, cuando \(x\) aumenta 1. Con la recta se hacen <b>predicciones</b> sustituyendo un valor de \(x\).</p>
<div class="tip">Organice una tabla con columnas \(x\), \(y\), \(xy\), \(x^2\) y sume cada una. La calculadora en modo estadístico (STAT, y=a+bx) da \(a\) y \(b\) directo para comprobar.</div>` }
      ],
      examples: [
        { t: 'Derivadas parciales', q: R`Calcule \(f_x\) y \(f_y\) si \(f(x,y)=x^3y^2+4xy-e^{2y}\).`, s: [
          R`Respecto a \(x\) (\(y\) constante): \(f_x=3x^2y^2+4y\). El término \(e^{2y}\) es constante.`,
          R`Respecto a \(y\) (\(x\) constante): \(f_y=2x^3y+4x-2e^{2y}\).`],
          r: R`\(f_x=3x^2y^2+4y\), \(\ f_y=2x^3y+4x-2e^{2y}\)` },
        { t: 'Parciales con cociente', q: R`Calcule \(g_x\) y \(g_y\) si \(g(x,y)=\dfrac{x^2+y}{x-y}\).`, s: [
          R`\(\displaystyle g_x=\frac{2x(x-y)-(x^2+y)(1)}{(x-y)^2}=\frac{x^2-2xy-y}{(x-y)^2}\)`,
          R`\(\displaystyle g_y=\frac{1\cdot(x-y)-(x^2+y)(-1)}{(x-y)^2}=\frac{x^2+x}{(x-y)^2}\)`],
          r: R`\(g_x=\frac{x^2-2xy-y}{(x-y)^2}\), \(\ g_y=\frac{x^2+x}{(x-y)^2}\)` },
        { t: 'Segundas derivadas', q: R`Calcule \(f_{xx}\), \(f_{yy}\) y \(f_{xy}\) para \(f(x,y)=x^2e^y+xy^3\).`, s: [
          R`\(f_x=2xe^y+y^3\) y \(f_y=x^2e^y+3xy^2\).`,
          R`\(f_{xx}=2e^y\); \(\ f_{yy}=x^2e^y+6xy\); \(\ f_{xy}=(f_x)_y=2xe^y+3y^2\).`,
          R`Comprobación: \((f_y)_x=2xe^y+3y^2\). Coincide.`],
          r: R`\(f_{xx}=2e^y\), \(f_{yy}=x^2e^y+6xy\), \(f_{xy}=2xe^y+3y^2\)` },
        { t: 'Productividad marginal', q: R`La producción de una fábrica es \(P(L,K)=20L^{0.6}K^{0.4}\). Calcule las productividades marginales con \(L=100\), \(K=100\).`, s: [
          R`\(P_L=12L^{-0.4}K^{0.4}=12\left(\frac KL\right)^{0.4}\), y \(P_K=8L^{0.6}K^{-0.6}=8\left(\frac LK\right)^{0.6}\).`,
          R`Con \(L=K=100\): \(P_L=12\), \(P_K=8\).`,
          R`Una unidad más de trabajo aumenta la producción en unas 12 unidades; una de capital, en unas 8.`],
          r: R`\(P_L=12\), \(P_K=8\)` },
        { t: '¿Competitivos o complementarios?', q: R`Analice (a) \(q_1=100-3p_1+2p_2\), \(q_2=80+p_1-4p_2\) y (b) \(q_1=100e^{-(p_1+p_2)}\), \(q_2=80e^{-p_1-2p_2}\).`, s: [
          R`(a) \(\frac{\partial q_1}{\partial p_2}=2\gt0\) y \(\frac{\partial q_2}{\partial p_1}=1\gt0\): <b>competitivos</b>.`,
          R`(b) \(\frac{\partial q_1}{\partial p_2}=-100e^{-(p_1+p_2)}\lt0\) y \(\frac{\partial q_2}{\partial p_1}=-80e^{-p_1-2p_2}\lt0\): <b>complementarios</b>.`],
          r: R`(a) competitivos; (b) complementarios` },
        { t: 'Mínimo de una función de dos variables', q: R`Halle y clasifique los puntos críticos de \(f(x,y)=x^2+2y^2-2xy-4y+5\).`, s: [
          R`\(f_x=2x-2y=0\) y \(f_y=4y-2x-4=0\). De la primera, \(x=y\); en la segunda, \(2y-4=0\Rightarrow y=2\). Punto crítico \((2,2)\).`,
          R`\(f_{xx}=2\), \(f_{yy}=4\), \(f_{xy}=-2\). \(\Delta=2\cdot4-(-2)^2=4\gt0\) y \(f_{xx}\gt0\): mínimo.`,
          R`\(f(2,2)=4+8-8-8+5=1\).`],
          r: R`Mínimo local en \((2,2)\) con \(f=1\)` },
        { t: 'Punto de silla', q: R`Clasifique los puntos críticos de \(g(x,y)=x^3-3x+y^2-2y\).`, s: [
          R`\(g_x=3x^2-3=0\Rightarrow x=\pm1\); \(\ g_y=2y-2=0\Rightarrow y=1\). Puntos \((1,1)\) y \((-1,1)\).`,
          R`\(g_{xx}=6x\), \(g_{yy}=2\), \(g_{xy}=0\) → \(\Delta=12x\).`,
          R`En \((1,1)\): \(\Delta=12\gt0\), \(g_{xx}=6\gt0\) → mínimo, \(g(1,1)=-3\). En \((-1,1)\): \(\Delta=-12\lt0\) → silla.`],
          r: R`Mínimo en \((1,1)\) con \(g=-3\); silla en \((-1,1)\)` },
        { t: 'Utilidad con dos productos', q: R`Las demandas son \(q_1=120-2p_1+p_2\) y \(q_2=100+p_1-2p_2\); los costos unitarios, \$10 y \$20. Halle los precios que maximizan la utilidad.`, s: [
          R`\(U=(p_1-10)q_1+(p_2-20)q_2\).`,
          R`\(U_{p_1}=q_1+(p_1-10)(-2)+(p_2-20)(1)=120-4p_1+2p_2\).<br>\(U_{p_2}=(p_1-10)(1)+q_2+(p_2-20)(-2)=130+2p_1-4p_2\).`,
          R`Sistema: \(4p_1-2p_2=120\) y \(-2p_1+4p_2=130\). De la primera, \(p_2=2p_1-60\); al sustituir, \(6p_1=370\Rightarrow p_1\approx61.67\), \(p_2\approx63.33\).`,
          R`\(U_{p_1p_1}=-4\), \(U_{p_2p_2}=-4\), \(U_{p_1p_2}=2\): \(\Delta=16-4=12\gt0\) y \(U_{p_1p_1}\lt0\), máximo.`],
          r: R`\(p_1\approx\$61.67\), \(p_2\approx\$63.33\)` },
        { t: 'Recta de regresión', q: R`Halle la recta de mínimos cuadrados para \(x\): 1, 2, 3, 4, 5 y \(y\): 3, 5, 6, 8, 11. Estime \(y\) cuando \(x=6\).`, s: [
          R`\(n=5\), \(\sum x=15\), \(\sum y=33\), \(\sum xy=3+10+18+32+55=118\), \(\sum x^2=55\).`,
          R`\(b=\dfrac{5(118)-15(33)}{5(55)-15^2}=\dfrac{590-495}{50}=1.9\).`,
          R`\(a=\dfrac{33-1.9(15)}{5}=\dfrac{4.5}{5}=0.9\). Recta: \(y=0.9+1.9x\).`,
          R`Predicción: \(y(6)=0.9+11.4=12.3\).`],
          r: R`\(y=0.9+1.9x\); con \(x=6\), \(y\approx12.3\)` }
      ],
      exercises: [
        { type: 'expr', vars: ['x', 'y'], pre: 'f_x =', q: R`\(f(x,y)=3x^2y-5xy^3+2x\). Calcule \(f_x\).`, ans: '6xy-5y^3+2', hint: R`\(y\) es constante.`, sol: R`\(f_x=6xy-5y^3+2\).` },
        { type: 'expr', vars: ['x', 'y'], pre: 'f_y =', q: R`Para la misma \(f(x,y)=3x^2y-5xy^3+2x\), calcule \(f_y\).`, ans: '3x^2-15xy^2', hint: R`\(2x\) es constante respecto a \(y\).`, sol: R`\(f_y=3x^2-15xy^2\).` },
        { type: 'expr', vars: ['x', 'y'], pre: 'f_x =', q: R`\(f(x,y)=e^{x^2y}\). Calcule \(f_x\).`, ans: '2xy e^(x^2 y)', lo: -1.3, hi: 1.3, hint: R`Cadena: \(e^u\cdot u_x\) con \(u=x^2y\).`, sol: R`\(f_x=2xy\,e^{x^2y}\).` },
        { type: 'expr', vars: ['x', 'y'], pre: 'f_y =', q: R`\(f(x,y)=\ln(2x+y^2)\). Calcule \(f_y\).`, ans: '2y/(2x+y^2)', lo: 0.2, hi: 3, hint: R`\((\ln u)_y=\frac{u_y}{u}\).`, sol: R`\(f_y=\frac{2y}{2x+y^2}\).` },
        { type: 'expr', vars: ['x', 'y'], pre: 'f_xy =', q: R`\(f(x,y)=x^3y^2+y\,e^x\). Calcule \(f_{xy}\).`, ans: '6x^2y+e^x', lo: -2, hi: 2, hint: R`Primero \(f_x\), luego derive respecto a \(y\).`, sol: R`\(f_x=3x^2y^2+ye^x\), \(f_{xy}=6x^2y+e^x\).` },
        { type: 'expr', vars: ['x', 'y'], pre: 'f_xx =', q: R`\(f(x,y)=x^2\ln y+y\,e^{2x}\). Calcule \(f_{xx}\).`, ans: '2ln(y)+4y e^(2x)', lo: 0.2, hi: 2.5, hint: R`\(f_x=2x\ln y+2ye^{2x}\).`, sol: R`\(f_{xx}=2\ln y+4ye^{2x}\).` },
        { type: 'multi', q: R`El costo de producir \(q_1\) y \(q_2\) unidades es \(C=0.05q_1^2+30q_1+0.02q_1q_2+45q_2+1500\). Calcule los costos marginales en \(q_1=100\), \(q_2=200\).`, fields: [{ label: R`\(\partial C/\partial q_1\)`, ans: 44 }, { label: R`\(\partial C/\partial q_2\)`, ans: 47 }], hint: R`\(C_{q_1}=0.1q_1+30+0.02q_2\).`, sol: R`\(C_{q_1}=10+30+4=44\); \(C_{q_2}=0.02(100)+45=47\).` },
        { type: 'mc', q: R`\(q_1=300-5p_1+3p_2\), \(q_2=250+2p_1-4p_2\). Los productos son:`, opts: ['competitivos', 'complementarios', 'ninguno'], ans: 0, hint: R`Vea \(\partial q_1/\partial p_2\) y \(\partial q_2/\partial p_1\).`, sol: R`\(3\gt0\) y \(2\gt0\): competitivos.` },
        { type: 'mc', q: R`\(q_1=400-6p_1-2p_2\), \(q_2=350-p_1-5p_2\). Los productos son:`, opts: ['competitivos', 'complementarios', 'ninguno'], ans: 1, hint: R`Signos de los coeficientes cruzados.`, sol: R`\(-2\lt0\) y \(-1\lt0\): complementarios.` },
        { type: 'mc', q: R`\(q_1=\dfrac{100}{p_1+p_2}\), \(q_2=\dfrac{50p_1}{p_2}\). Los productos son:`, opts: ['competitivos', 'complementarios', 'ninguno'], ans: 2, hint: R`\(\frac{\partial q_1}{\partial p_2}=-\frac{100}{(p_1+p_2)^2}\).`, sol: R`\(\frac{\partial q_1}{\partial p_2}\lt0\) pero \(\frac{\partial q_2}{\partial p_1}=\frac{50}{p_2}\gt0\): signos distintos, ninguno.` },
        { type: 'multi', q: R`Puntos críticos de \(f(x,y)=x^2+y^2-6x+8y+10\).`, fields: [{ label: R`\(x\)`, ans: 3 }, { label: R`\(y\)`, ans: -4 }, { label: 'tipo', opts: ['máximo', 'mínimo', 'silla'], ans: 1 }, { label: R`\(f\) en el punto`, ans: -15 }], hint: R`\(f_x=2x-6\), \(f_y=2y+8\).`, sol: R`\((3,-4)\); \(\Delta=4\gt0\), \(f_{xx}=2\gt0\): mínimo. \(f(3,-4)=9+16-18-32+10=-15\).` },
        { type: 'multi', q: R`Puntos críticos de \(g(x,y)=2x^2-y^2+4x+6y\).`, fields: [{ label: R`\(x\)`, ans: -1 }, { label: R`\(y\)`, ans: 3 }, { label: 'tipo', opts: ['máximo', 'mínimo', 'silla'], ans: 2 }], hint: R`\(g_{xx}=4\), \(g_{yy}=-2\).`, sol: R`\(g_x=4x+4=0\), \(g_y=-2y+6=0\) → \((-1,3)\). \(\Delta=4(-2)-0=-8\lt0\): silla.` },
        { type: 'multi', q: R`\(h(x,y)=x^3-12x+y^2+2y\) tiene un mínimo local. Encuéntrelo.`, fields: [{ label: R`\(x\)`, ans: 2 }, { label: R`\(y\)`, ans: -1 }, { label: R`\(h\) mínimo`, ans: -17 }], hint: R`\(h_x=3x^2-12\) da \(x=\pm2\); revise \(\Delta=12x\) en cada uno.`, sol: R`Puntos \((2,-1)\) y \((-2,-1)\). En \((2,-1)\): \(\Delta=24\gt0\), \(h_{xx}=12\gt0\), mínimo \(h=8-24+1-2=-17\). En \((-2,-1)\), silla.` },
        { type: 'multi', q: R`La utilidad de una empresa (miles de \$) es \(U(x,y)=-2x^2-y^2+2xy+20x+10y-100\), con \(x\) e \(y\) los miles invertidos en dos campañas. Maximice.`, fields: [{ label: R`\(x\)`, ans: 15 }, { label: R`\(y\)`, ans: 20 }, { label: 'utilidad máxima', ans: 150 }], hint: R`\(U_x=-4x+2y+20\), \(U_y=-2y+2x+10\).`, sol: R`De \(U_y=0\): \(y=x+5\). En \(U_x\): \(-2x+30=0\Rightarrow x=15\), \(y=20\). \(\Delta=8-4=4\gt0\), \(U_{xx}\lt0\): máximo, \(U=150\).` },
        { type: 'multi', q: R`Una tienda vende dos marcas con demandas \(q_1=90-3p_1+p_2\) y \(q_2=20+p_1-2p_2\). Halle los precios que maximizan el ingreso total y ese ingreso.`, fields: [{ label: R`\(p_1\)`, ans: 20 }, { label: R`\(p_2\)`, ans: 15 }, { label: 'ingreso', ans: 1050 }], hint: R`\(I=p_1q_1+p_2q_2=90p_1-3p_1^2+2p_1p_2+20p_2-2p_2^2\).`, sol: R`\(I_{p_1}=90-6p_1+2p_2=0\), \(I_{p_2}=20+2p_1-4p_2=0\) → \(p_1=20\), \(p_2=15\). \(\Delta=24-4\gt0\), máximo. \(I=20(45)+15(10)=1050\).` },
        { type: 'multi', q: R`Datos: \(x\): 2, 4, 6, 8, 10; \(\ y\): 15, 19, 26, 30, 35. Halle la recta \(y=a+bx\) y prediga \(y\) para \(x=12\).`, fields: [{ label: R`\(b\)`, ans: 2.55 }, { label: R`\(a\)`, ans: 9.7 }, { label: R`\(y(12)\)`, ans: 40.3 }], hint: R`\(\sum x=30\), \(\sum y=125\), \(\sum xy=852\), \(\sum x^2=220\).`, sol: R`\(b=\frac{5(852)-30(125)}{5(220)-900}=\frac{510}{200}=2.55\); \(a=\frac{125-76.5}{5}=9.7\); \(y(12)=9.7+30.6=40.3\).` }
      ],
      gens: ['partial', 'opt2', 'compet', 'regr']
    }
  ];

  // Cronograma del curso (verano 2026–2027)
  const SCHEDULE = [
    { d: '2026-12-15', end: '2026-12-17', k: 'clase', t: 'Límites y continuidad', u: 'u1' },
    { d: '2026-12-20', k: 'tarea', t: 'Tarea parte 1 (5 %)', u: 'u1' },
    { d: '2026-12-21', k: 'parcial', t: 'Parcial 1 (12 %)', u: 'u1' },
    { d: '2026-12-22', end: '2026-12-24', k: 'clase', t: 'Derivadas', u: 'u2' },
    { d: '2026-12-28', end: '2027-01-03', k: 'libre', t: 'Sin clases', u: null },
    { d: '2027-01-05', end: '2027-01-07', k: 'clase', t: 'Derivadas', u: 'u2' },
    { d: '2027-01-10', k: 'tarea', t: 'Tarea parte 2 (9 %)', u: 'u2' },
    { d: '2027-01-11', k: 'parcial', t: 'Parcial 2 (24 %)', u: 'u2' },
    { d: '2027-01-12', end: '2027-01-14', k: 'clase', t: 'Aplicaciones de la derivada', u: 'u3' },
    { d: '2027-01-19', end: '2027-01-21', k: 'clase', t: 'Aplicaciones de la derivada', u: 'u3' },
    { d: '2027-01-24', k: 'tarea', t: 'Tarea parte 3 (9 %)', u: 'u3' },
    { d: '2027-01-25', k: 'parcial', t: 'Parcial 3 (24 %)', u: 'u3' },
    { d: '2027-01-26', end: '2027-01-28', k: 'clase', t: 'Cálculo con varias variables', u: 'u4' },
    { d: '2027-01-31', k: 'tarea', t: 'Tarea parte 4 (5 %)', u: 'u4' },
    { d: '2027-02-01', k: 'parcial', t: 'Parcial 4 (12 %)', u: 'u4' }
  ];

  G.CalcContent = { UNITS, SCHEDULE };
})(typeof window !== 'undefined' ? window : globalThis);
