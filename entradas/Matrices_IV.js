contenidoEntrada = `
<style>
  .al-blog {
    max-width: 920px;
    margin: 0 auto;
    padding: 28px 24px;
    font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
    line-height: 1.7;
    color: #1f2937;
    background: #ffffff;
  }
  .al-blog h2 {
    font-size: 1.75rem;
    margin-bottom: 12px;
    color: #111827;
  }
  .al-blog h3 {
    font-size: 1.3rem;
    margin: 28px 0 10px;
    color: #0f172a;
    border-left: 4px solid #2563eb;
    padding-left: 12px;
  }
  .al-blog h4 {
    font-size: 1rem;
    margin: 18px 0 8px;
    color: #374151;
  }
  .al-blog p, .al-blog li {
    margin-bottom: 8px;
  }
  .al-blog hr {
    border: none;
    border-top: 1px solid #e5e7eb;
    margin: 28px 0;
  }

  /* Tarjetas para dar aire y orden visual */
  .al-card {
    background: #f8fafc;
    border: 1px solid #e2e8f0;
    border-radius: 10px;
    padding: 18px 20px;
    margin: 16px 0;
  }
  .al-step-title {
    font-weight: 700;
    color: #1e3a8a;
    margin-bottom: 10px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
  }
  .al-badge {
    font-size: 0.85rem;
    font-weight: 600;
    background: #dbeafe;
    color: #1e40af;
    padding: 2px 10px;
    border-radius: 999px;
  }
  .al-result {
    background: #eff6ff;
    border: 1px solid #bfdbfe;
    border-radius: 8px;
    padding: 14px 18px;
    margin-top: 14px;
  }

  /* Contenedor espaciado de expresiones matriciales */
  .mat-row {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 14px;
    margin: 14px 0;
    padding: 8px 4px;
    overflow-x: auto;
  }
  .mat-label {
    font-weight: 600;
    font-size: 1.05rem;
    color: #111827;
  }

  /* Matriz con paréntesis curvos limpios */
  .mat-paren {
    display: inline-flex;
    align-items: stretch;
    font-family: "Cambria Math", "Times New Roman", serif;
    font-size: 1.1rem;
  }
  .mat-paren::before,
  .mat-paren::after {
    content: "";
    width: 10px;
    border-top: 2px solid #111827;
    border-bottom: 2px solid #111827;
  }
  .mat-paren::before {
    border-left: 2.5px solid #111827;
    border-top-left-radius: 14px 50%;
    border-bottom-left-radius: 14px 50%;
    margin-right: 4px;
  }
  .mat-paren::after {
    border-right: 2.5px solid #111827;
    border-top-right-radius: 14px 50%;
    border-bottom-right-radius: 14px 50%;
    margin-left: 4px;
  }

  /* Determinante con barras verticales rectas */
  .mat-det {
    display: inline-flex;
    align-items: stretch;
    font-family: "Cambria Math", "Times New Roman", serif;
    font-size: 1.1rem;
  }
  .mat-det::before,
  .mat-det::after {
    content: "";
    width: 6px;
  }
  .mat-det::before {
    border-left: 2px solid #111827;
  }
  .mat-det::after {
    border-right: 2px solid #111827;
  }

  .mat-paren table,
  .mat-det table {
    border-collapse: collapse;
  }
  .mat-paren td,
  .mat-det td {
    padding: 6px 14px;
    text-align: right;
    white-space: nowrap;
  }
  .mat-aug {
    border-left: 2px dashed #64748b !important;
  }
</style>

<section class="al-blog">
  <h2>Blog de Álgebra Lineal: Matrices IV (Aplicaciones Avanzadas)</h2>
  <p>En esta cuarta y última entrega cerramos nuestro estudio sobre álgebra matricial conectando matrices, determinantes y sistemas de ecuaciones. Aprenderemos a calcular la inversa de matrices de orden superior (<em>n × n</em>), a resolver sistemas mediante la <strong>Regla de Cramer</strong>, a despejar <strong>ecuaciones matriciales</strong> (como AX = B) y a plantear modelos de <strong>ecuaciones cuadráticas</strong> ajustadas mediante matrices.</p>

  <hr>

  <h3>1. Matriz Inversa de Orden n × n (Método de Gauss-Jordan)</h3>
  <h4>Cómo reconocerlo</h4>
  <p>Mientras que para matrices 2×2 existe una fórmula directa rápida, para calcular la inversa de matrices de <strong>3×3, 4×4 o superiores</strong> el método más eficiente es la reducción por filas de Gauss-Jordan. Solo existe si la matriz es cuadrada y su determinante es diferente de cero (<strong>det(A) ≠ 0</strong>).</p>

  <h4>Procedimiento</h4>
  <ol>
    <li><strong>Construir la matriz doble aumentada [A | I]:</strong> Se coloca la matriz original <em>A</em> a la izquierda y la Matriz Identidad <em>I</em> del mismo tamaño a la derecha.</li>
    <li><strong>Aplicar Gauss-Jordan:</strong> Mediante operaciones elementales de fila, se transforma el bloque izquierdo (<em>A</em>) en la Matriz Identidad (<em>I</em>).</li>
    <li><strong>Leer la inversa:</strong> Cuando el lado izquierdo queda convertido en <em>I</em>, el bloque derecho resultante será exactamente <strong>A<sup>-1</sup></strong> (es decir, <strong>[I | A<sup>-1</sup>]</strong>). Si en el proceso aparece una fila completa de ceros en el lado izquierdo, la matriz no tiene inversa.</li>
  </ol>

  <h4>Ejemplo resuelto</h4>
  <div class="mat-row">
    <span class="mat-label">Hallar la inversa de la matriz 3×3: &nbsp; A =</span>
    <div class="mat-paren">
      <table>
        <tr><td>1</td><td>2</td><td>1</td></tr>
        <tr><td>0</td><td>1</td><td>3</td></tr>
        <tr><td>2</td><td>5</td><td>6</td></tr>
      </table>
    </div>
  </div>

  <div class="al-card">
    <div class="al-step-title">Paso 1 — Matriz aumentada [A | I]</div>
    <div class="mat-row">
      <div class="mat-paren">
        <table>
          <tr><td>1</td><td>2</td><td>1</td><td class="mat-aug">1</td><td>0</td><td>0</td></tr>
          <tr><td>0</td><td>1</td><td>3</td><td class="mat-aug">0</td><td>1</td><td>0</td></tr>
          <tr><td>2</td><td>5</td><td>6</td><td class="mat-aug">0</td><td>0</td><td>1</td></tr>
        </table>
      </div>
    </div>
  </div>

  <div class="al-card">
    <div class="al-step-title">
      <span>Paso 2 — Ceros debajo del pivote (1,1)</span>
      <span class="al-badge">F<sub>3</sub> - 2F<sub>1</sub> → F<sub>3</sub></span>
    </div>
    <div class="mat-row">
      <div class="mat-paren">
        <table>
          <tr><td>1</td><td>2</td><td>1</td><td class="mat-aug">1</td><td>0</td><td>0</td></tr>
          <tr><td>0</td><td>1</td><td>3</td><td class="mat-aug">0</td><td>1</td><td>0</td></tr>
          <tr><td>0</td><td>1</td><td>4</td><td class="mat-aug">-2</td><td>0</td><td>1</td></tr>
        </table>
      </div>
    </div>
  </div>

  <div class="al-card">
    <div class="al-step-title">
      <span>Paso 3 — Ceros arriba y abajo del pivote (2,2)</span>
      <span class="al-badge">F<sub>3</sub> - F<sub>2</sub> → F<sub>3</sub></span>
      <span class="al-badge">F<sub>1</sub> - 2F<sub>2</sub> → F<sub>1</sub></span>
    </div>
    <div class="mat-row">
      <div class="mat-paren">
        <table>
          <tr><td>1</td><td>0</td><td>-5</td><td class="mat-aug">1</td><td>-2</td><td>0</td></tr>
          <tr><td>0</td><td>1</td><td>3</td><td class="mat-aug">0</td><td>1</td><td>0</td></tr>
          <tr><td>0</td><td>0</td><td>1</td><td class="mat-aug">-2</td><td>-1</td><td>1</td></tr>
        </table>
      </div>
    </div>
  </div>

  <div class="al-card">
    <div class="al-step-title">
      <span>Paso 4 — Ceros arriba del pivote (3,3)</span>
      <span class="al-badge">F<sub>2</sub> - 3F<sub>3</sub> → F<sub>2</sub></span>
      <span class="al-badge">F<sub>1</sub> + 5F<sub>3</sub> → F<sub>1</sub></span>
    </div>
    <div class="mat-row">
      <div class="mat-paren">
        <table>
          <tr><td>1</td><td>0</td><td>0</td><td class="mat-aug">-9</td><td>-7</td><td>5</td></tr>
          <tr><td>0</td><td>1</td><td>0</td><td class="mat-aug">6</td><td>4</td><td>-3</td></tr>
          <tr><td>0</td><td>0</td><td>1</td><td class="mat-aug">-2</td><td>-1</td><td>1</td></tr>
        </table>
      </div>
    </div>
  </div>

  <div class="al-result">
    <div class="mat-row">
      <span class="mat-label">Resultado: &nbsp; A<sup>-1</sup> =</span>
      <div class="mat-paren">
        <table>
          <tr><td>-9</td><td>-7</td><td>5</td></tr>
          <tr><td>6</td><td>4</td><td>-3</td></tr>
          <tr><td>-2</td><td>-1</td><td>1</td></tr>
        </table>
      </div>
    </div>
  </div>

  <hr>

  <h3>2. Regla de Cramer</h3>
  <h4>Cómo reconocerlo</h4>
  <p>Es un método algebraico directo basado en determinantes para resolver sistemas de ecuaciones lineales cuadrados (mismo número de ecuaciones que de incógnitas, <em>n × n</em>), siempre que el determinante de la matriz de coeficientes sea distinto de cero (<strong>Δ ≠ 0</strong>).</p>

  <h4>Procedimiento</h4>
  <ol>
    <li><strong>Determinante del sistema (Δ):</strong> Calcular el determinante de la matriz de coeficientes <em>A</em>.</li>
    <li><strong>Determinantes por incógnita (Δ<sub>x</sub>, Δ<sub>y</sub>, Δ<sub>z</sub>...):</strong> Para cada variable, construir una nueva matriz sustituyendo su columna correspondiente en <em>A</em> por la columna de términos independientes (<em>b</em>), y calcular su determinante.</li>
    <li><strong>División final:</strong> El valor de cada incógnita se obtiene dividiendo su determinante particular entre el determinante del sistema: <strong>x<sub>i</sub> = Δ<sub>i</sub> / Δ</strong>.</li>
  </ol>

  <h4>Ejemplo resuelto</h4>
  <p>Resolver por Cramer el sistema: <strong>3x - 2y = 7</strong> &nbsp; y &nbsp; <strong>4x + y = 13</strong></p>

  <div class="al-card">
    <div class="al-step-title">Paso 1 — Determinante principal (Δ)</div>
    <div class="mat-row">
      <span class="mat-label">Δ =</span>
      <div class="mat-det">
        <table>
          <tr><td>3</td><td>-2</td></tr>
          <tr><td>4</td><td>1</td></tr>
        </table>
      </div>
      <span>= (3)(1) - (-2)(4) = 3 + 8 = <strong>11</strong></span>
    </div>
  </div>

  <div class="al-card">
    <div class="al-step-title">Paso 2 — Determinantes por incógnita (Δ<sub>x</sub> y Δ<sub>y</sub>)</div>
    <div class="mat-row">
      <span class="mat-label">Δ<sub>x</sub> =</span>
      <div class="mat-det">
        <table>
          <tr><td>7</td><td>-2</td></tr>
          <tr><td>13</td><td>1</td></tr>
        </table>
      </div>
      <span>= (7)(1) - (-2)(13) = 7 + 26 = <strong>33</strong></span>
    </div>

    <div class="mat-row">
      <span class="mat-label">Δ<sub>y</sub> =</span>
      <div class="mat-det">
        <table>
          <tr><td>3</td><td>7</td></tr>
          <tr><td>4</td><td>13</td></tr>
        </table>
      </div>
      <span>= (3)(13) - (7)(4) = 39 - 28 = <strong>11</strong></span>
    </div>
  </div>

  <div class="al-card">
    <div class="al-step-title">Paso 3 — Cálculo de variables</div>
    <ul>
      <li>x = Δ<sub>x</sub> / Δ = 33 / 11 = <strong>3</strong></li>
      <li>y = Δ<sub>y</sub> / Δ = 11 / 11 = <strong>1</strong></li>
    </ul>
  </div>

  <div class="al-result">
    <p><strong>Resultado:</strong> &nbsp; (x, y) = <strong>(3, 1)</strong></p>
  </div>

  <hr>

  <h3>3. Ecuaciones Matriciales</h3>
  <h4>Cómo reconocerlo</h4>
  <p>Son ecuaciones donde la incógnita no es un número real, sino una <strong>matriz completa X</strong> (por ejemplo: <em>A·X = B</em>, <em>X·A = B</em> o <em>A·X + C = B</em>). Como en las matrices <strong>no existe la división</strong> ni la propiedad conmutativa (A·B ≠ B·A), debemos despejar multiplicando por la <strong>matriz inversa (A<sup>-1</sup>)</strong> respetando estrictamente el lado (izquierda o derecha) donde se ubica cada matriz.</p>

  <h4>Procedimiento y Reglas de Despeje</h4>
  <ul>
    <li><strong>Caso 1 (A · X = B):</strong> Como <em>A</em> multiplica por la izquierda, multiplicamos ambos lados por <strong>A<sup>-1</sup> por la izquierda</strong>: &nbsp; A<sup>-1</sup>·A·X = A<sup>-1</sup>·B &nbsp;⇒&nbsp; <strong>X = A<sup>-1</sup> · B</strong></li>
    <li><strong>Caso 2 (X · A = B):</strong> Como <em>A</em> multiplica por la derecha, multiplicamos ambos lados por <strong>A<sup>-1</sup> por la derecha</strong>: &nbsp; X·A·A<sup>-1</sup> = B·A<sup>-1</sup> &nbsp;⇒&nbsp; <strong>X = B · A<sup>-1</sup></strong></li>
    <li><strong>Caso 3 (A · X + C = B):</strong> Primero pasamos sumando/restando la matriz <em>C</em> (A·X = B - C) y luego multiplicamos por la inversa: &nbsp; <strong>X = A<sup>-1</sup> · (B - C)</strong></li>
  </ul>

  <h4>Ejemplo resuelto</h4>
  <div class="mat-row">
    <span class="mat-label">Despejar X en A · X = B, siendo &nbsp; A =</span>
    <div class="mat-paren">
      <table>
        <tr><td>2</td><td>5</td></tr>
        <tr><td>1</td><td>3</td></tr>
      </table>
    </div>
    <span class="mat-label">&nbsp; y &nbsp; B =</span>
    <div class="mat-paren">
      <table>
        <tr><td>4</td><td>-1</td></tr>
        <tr><td>2</td><td>0</td></tr>
      </table>
    </div>
  </div>

  <div class="al-card">
    <div class="al-step-title">Paso 1 — Hallar A<sup>-1</sup></div>
    <div class="mat-row">
      <span>det(A) = (2)(3) - (5)(1) = 1 &nbsp; ⇒ &nbsp;</span>
      <span class="mat-label">A<sup>-1</sup> =</span>
      <div class="mat-paren">
        <table>
          <tr><td>3</td><td>-5</td></tr>
          <tr><td>-1</td><td>2</td></tr>
        </table>
      </div>
    </div>
  </div>

  <div class="al-card">
    <div class="al-step-title">Paso 2 — Aplicar despeje X = A<sup>-1</sup> · B (por la izquierda)</div>
    <div class="mat-row">
      <span class="mat-label">X =</span>
      <div class="mat-paren">
        <table>
          <tr><td>3</td><td>-5</td></tr>
          <tr><td>-1</td><td>2</td></tr>
        </table>
      </div>
      <span class="mat-label">·</span>
      <div class="mat-paren">
        <table>
          <tr><td>4</td><td>-1</td></tr>
          <tr><td>2</td><td>0</td></tr>
        </table>
      </div>
      <span class="mat-label">=</span>
      <div class="mat-paren">
        <table>
          <tr><td>(3)(4) + (-5)(2)</td><td>(3)(-1) + (-5)(0)</td></tr>
          <tr><td>(-1)(4) + (2)(2)</td><td>(-1)(-1) + (2)(0)</td></tr>
        </table>
      </div>
    </div>
  </div>

  <div class="al-result">
    <div class="mat-row">
      <span class="mat-label">Resultado: &nbsp; X =</span>
      <div class="mat-paren">
        <table>
          <tr><td>2</td><td>-3</td></tr>
          <tr><td>0</td><td>1</td></tr>
        </table>
      </div>
    </div>
  </div>

  <hr>

  <h3>4. Ecuaciones Cuadráticas con Matrices (Interpolación Parabólica y Formas Cuadráticas)</h3>
  <h4>Cómo reconocerlo</h4>
  <p>En álgebra lineal, las ecuaciones cuadráticas aparecen en dos contextos principales: hallar la ecuación de una parábola <strong>y = ax² + bx + c</strong> que pasa por tres puntos dados, o representar polinomios de segundo grado en varias variables mediante matrices simétricas (<strong>Formas Cuadráticas: x<sup>T</sup> A x = k</strong>).</p>

  <h4>Procedimiento (Ajuste de Parábola y = ax² + bx + c)</h4>
  <ol>
    <li><strong>Sustituir los 3 puntos (x<sub>i</sub>, y<sub>i</sub>):</strong> Al evaluar cada punto en <em>ax² + bx + c = y</em>, se genera un sistema lineal de 3 ecuaciones donde las incógnitas son los coeficientes <strong>a</strong>, <strong>b</strong> y <strong>c</strong>.</li>
    <li><strong>Formar el sistema matricial M · v = y:</strong> Donde <em>M</em> contiene los valores [x<sub>i</sub>², x<sub>i</sub>, 1], <em>v</em> es el vector [a, b, c]<sup>T</sup> y <em>y</em> contiene las coordenadas verticales.</li>
    <li><strong>Resolver el sistema:</strong> Aplicar Gauss, Gauss-Jordan, Cramer o matriz inversa (<em>v = M<sup>-1</sup> · y</em>) para obtener la función cuadrática exacta.</li>
  </ol>

  <h4>Ejemplo resuelto</h4>
  <p>Hallar la ecuación cuadrática <strong>y = ax² + bx + c</strong> cuya gráfica pasa por los puntos <strong>(1, 6)</strong>, <strong>(-1, 2)</strong> y <strong>(2, 11)</strong>.</p>

  <div class="al-card">
    <div class="al-step-title">Paso 1 — Plantear las ecuaciones sustituyendo (x, y)</div>
    <ul>
      <li>Para (1, 6): &nbsp; a(1)² + b(1) + c = 6 &nbsp;⇒&nbsp; <strong>a + b + c = 6</strong></li>
      <li>Para (-1, 2): &nbsp; a(-1)² + b(-1) + c = 2 &nbsp;⇒&nbsp; <strong>a - b + c = 2</strong></li>
      <li>Para (2, 11): &nbsp; a(2)² + b(2) + c = 11 &nbsp;⇒&nbsp; <strong>4a + 2b + c = 11</strong></li>
    </ul>
  </div>

  <div class="al-card">
    <div class="al-step-title">Paso 2 — Construir el sistema matricial M · v = y y su matriz aumentada</div>
    <div class="mat-row">
      <div class="mat-paren">
        <table>
          <tr><td>1</td><td>1</td><td>1</td></tr>
          <tr><td>1</td><td>-1</td><td>1</td></tr>
          <tr><td>4</td><td>2</td><td>1</td></tr>
        </table>
      </div>
      <div class="mat-paren">
        <table>
          <tr><td>a</td></tr>
          <tr><td>b</td></tr>
          <tr><td>c</td></tr>
        </table>
      </div>
      <span class="mat-label">=</span>
      <div class="mat-paren">
        <table>
          <tr><td>6</td></tr>
          <tr><td>2</td></tr>
          <tr><td>11</td></tr>
        </table>
      </div>
      <span class="mat-label">&nbsp; ⇒ &nbsp;</span>
      <div class="mat-paren">
        <table>
          <tr><td>1</td><td>1</td><td>1</td><td class="mat-aug">6</td></tr>
          <tr><td>1</td><td>-1</td><td>1</td><td class="mat-aug">2</td></tr>
          <tr><td>4</td><td>2</td><td>1</td><td class="mat-aug">11</td></tr>
        </table>
      </div>
    </div>
  </div>

  <div class="al-card">
    <div class="al-step-title">
      <span>Paso 3 — Resolver el sistema (Gauss)</span>
      <span class="al-badge">F<sub>2</sub> - F<sub>1</sub> → F<sub>2</sub></span>
      <span class="al-badge">F<sub>3</sub> - 4F<sub>1</sub> → F<sub>3</sub></span>
    </div>
    <div class="mat-row">
      <div class="mat-paren">
        <table>
          <tr><td>1</td><td>1</td><td>1</td><td class="mat-aug">6</td></tr>
          <tr><td>0</td><td>-2</td><td>0</td><td class="mat-aug">-4</td></tr>
          <tr><td>0</td><td>-2</td><td>-3</td><td class="mat-aug">-13</td></tr>
        </table>
      </div>
    </div>
    <ul>
      <li>De la fila 2: &nbsp; -2b = -4 &nbsp;⇒&nbsp; <strong>b = 2</strong></li>
      <li>De la fila 3: &nbsp; -2(2) - 3c = -13 &nbsp;⇒&nbsp; -3c = -9 &nbsp;⇒&nbsp; <strong>c = 3</strong></li>
      <li>De la fila 1: &nbsp; a + 2 + 3 = 6 &nbsp;⇒&nbsp; <strong>a = 1</strong></li>
    </ul>
  </div>

  <div class="al-result">
    <p><strong>Resultado:</strong> &nbsp; La ecuación cuadrática es <strong>y = x² + 2x + 3</strong></p>
  </div>

  <hr>

  <h3>Mapa de Decisión Final de Álgebra Matricial</h3>
  <p>Para elegir la herramienta exacta frente a cualquier problema matricial, aplica este criterio:</p>
  <div class="al-card">
    <ol>
      <li><strong>¿Necesitas saber si una matriz tiene inversa o si un sistema tiene solución única?</strong> Calcula primero su determinante; si <strong>det(A) = 0</strong>, detente (no es invertible).</li>
      <li><strong>¿Tienes un sistema 2×2 o 3×3 con números enteros y buscas una sola variable?</strong> Usa la <strong>Regla de Cramer</strong>.</li>
      <li><strong>¿Debes resolver una ecuación matricial como A·X = B?</strong> Calcula <strong>A<sup>-1</sup></strong> (por fórmula en 2×2 o Gauss-Jordan en <em>n×n</em>) y multiplica respetando el lado exacto del despeje.</li>
      <li><strong>¿Tienes puntos de una curva polinómica (parábola, cúbica)?</strong> Convierte las evaluaciones de los puntos en un sistema matricial para despejar sus coeficientes.</li>
    </ol>
  </div>
</section>
`;