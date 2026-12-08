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

  /* Bloque para sistemas de ecuaciones alineados */
  .sys-block {
    font-family: "Cambria Math", "Times New Roman", serif;
    font-size: 1.1rem;
    background: #f8fafc;
    border-left: 3px solid #64748b;
    padding: 10px 16px;
    margin: 10px 0;
    display: inline-block;
    border-radius: 0 8px 8px 0;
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

  .mat-paren table {
    border-collapse: collapse;
  }
  .mat-paren td {
    padding: 6px 14px;
    text-align: right;
    white-space: nowrap;
  }
  .mat-aug {
    border-left: 2px dashed #64748b !important;
  }
</style>

<section class="al-blog">
  <h2>Blog de Álgebra Lineal: Matrices III (Sistemas de Ecuaciones)</h2>
  <p>En esta tercera entrega aplicamos el poder de las matrices para resolver <strong>sistemas de ecuaciones lineales</strong>. Aprenderemos a representar un sistema mediante una matriz expandida, a reducirla de forma escalonada con el <strong>Método de Gauss</strong> y a llevarla hasta su forma escalonada reducida con el <strong>Método de Gauss-Jordan</strong>.</p>

  <hr>

  <h3>1. Sistemas de Ecuaciones y Matriz Expandida</h3>
  <h4>Cómo reconocerlo</h4>
  <p>Un sistema de ecuaciones lineales es un conjunto de dos o más ecuaciones de primer grado con varias incógnitas (como <em>x</em>, <em>y</em>, <em>z</em>) que deben cumplirse simultáneamente. Para manipularlo matricialmente, todas las ecuaciones deben estar ordenadas con las variables alineadas en columnas a la izquierda y los términos independientes a la derecha del signo igual.</p>

  <h4>Procedimiento de Construcción</h4>
  <ul>
    <li><strong>Matriz de Coeficientes (A):</strong> Se extraen únicamente los números que multiplican a cada variable. Si una variable no aparece en una ecuación, se coloca un <strong>0</strong> en su posición.</li>
    <li><strong>Vector de Términos Independientes (b):</strong> Columna con los resultados situados a la derecha de cada igualdad.</li>
    <li><strong>Matriz Expandida o Aumentada [A | b]:</strong> Se unen ambas partes separadas por una línea vertical punteada que representa el signo igual (=).</li>
  </ul>

  <h4>Ejemplo resuelto</h4>
  <p>Convertir el siguiente sistema 3×3 a su matriz expandida:</p>

  <div class="mat-row">
    <div class="sys-block">
      2x + y - z = 8<br>
      -3x - y + 2z = -11<br>
      -2x + y + 2z = -3
    </div>
    <span class="mat-label">&nbsp; ⇒ &nbsp; [A | b] =</span>
    <div class="mat-paren">
      <table>
        <tr><td>2</td><td>1</td><td>-1</td><td class="mat-aug">8</td></tr>
        <tr><td>-3</td><td>-1</td><td>2</td><td class="mat-aug">-11</td></tr>
        <tr><td>-2</td><td>1</td><td>2</td><td class="mat-aug">-3</td></tr>
      </table>
    </div>
  </div>

  <hr>

  <h3>2. Operaciones Elementales de Fila</h3>
  <h4>Reglas del Juego</h4>
  <p>Para resolver la matriz sin alterar las soluciones del sistema original, solo están permitidas <strong>tres operaciones elementales</strong> entre renglones (denotados como F<sub>1</sub>, F<sub>2</sub>, F<sub>3</sub>):</p>
  <ol>
    <li><strong>Intercambiar dos filas (F<sub>i</sub> ↔ F<sub>j</sub>):</strong> Útil para subir un 1 o un número cómodo a la posición pivote.</li>
    <li><strong>Multiplicar o dividir una fila por un número distinto de cero (k · F<sub>i</sub> → F<sub>i</sub>):</strong> Permite convertir un pivote en 1.</li>
    <li><strong>Sumar o restar a una fila un múltiplo de otra fila (F<sub>i</sub> + k · F<sub>j</sub> → F<sub>i</sub>):</strong> La herramienta principal para generar ceros debajo (o encima) de un pivote.</li>
  </ol>

  <hr>

  <h3>3. Método de Eliminación de Gauss</h3>
  <h4>Cómo reconocerlo (Objetivo)</h4>
  <p>El objetivo del Método de Gauss es transformar la matriz expandida en una <strong>matriz triangular superior</strong> (forma escalonada): lograr que todos los elementos <strong>debajo de la diagonal principal sean ceros</strong>, y luego despejar las incógnitas de abajo hacia arriba mediante <em>sustitución regresiva</em>.</p>

  <h4>Procedimiento</h4>
  <ol>
    <li><strong>Columna 1:</strong> Usar el elemento (1,1) como pivote para hacer <strong>0</strong> las entradas debajo de él (posiciones (2,1) y (3,1)).</li>
    <li><strong>Columna 2:</strong> Usar el elemento (2,2) como nuevo pivote para hacer <strong>0</strong> la entrada debajo de él (posición (3,2)).</li>
    <li><strong>Sustitución regresiva:</strong> Reescribir la última fila como ecuación para hallar <em>z</em>, sustituir en la segunda fila para hallar <em>y</em>, y finalmente en la primera para hallar <em>x</em>.</li>
  </ol>

  <h4>Ejemplo resuelto</h4>
  <p>Resolver por Gauss el sistema anterior:</p>

  <div class="al-card">
    <div class="al-step-title">
      <span>Paso 1 — Ceros debajo del primer pivote (2)</span>
      <span class="al-badge">2F<sub>2</sub> + 3F<sub>1</sub> → F<sub>2</sub></span>
      <span class="al-badge">F<sub>3</sub> + F<sub>1</sub> → F<sub>3</sub></span>
    </div>
    <div class="mat-row">
      <div class="mat-paren">
        <table>
          <tr><td>2</td><td>1</td><td>-1</td><td class="mat-aug">8</td></tr>
          <tr><td>0</td><td>1</td><td>1</td><td class="mat-aug">2</td></tr>
          <tr><td>0</td><td>2</td><td>1</td><td class="mat-aug">5</td></tr>
        </table>
      </div>
    </div>
  </div>

  <div class="al-card">
    <div class="al-step-title">
      <span>Paso 2 — Cero debajo del segundo pivote (1 en F<sub>2</sub>)</span>
      <span class="al-badge">F<sub>3</sub> - 2F<sub>2</sub> → F<sub>3</sub></span>
    </div>
    <div class="mat-row">
      <div class="mat-paren">
        <table>
          <tr><td>2</td><td>1</td><td>-1</td><td class="mat-aug">8</td></tr>
          <tr><td>0</td><td>1</td><td>1</td><td class="mat-aug">2</td></tr>
          <tr><td>0</td><td>0</td><td>-1</td><td class="mat-aug">1</td></tr>
        </table>
      </div>
    </div>
  </div>

  <div class="al-card">
    <div class="al-step-title">Paso 3 — Sustitución regresiva (de abajo hacia arriba)</div>
    <ul>
      <li>De F<sub>3</sub>: &nbsp; -z = 1 &nbsp;⇒&nbsp; <strong>z = -1</strong></li>
      <li>En F<sub>2</sub>: &nbsp; y + z = 2 &nbsp;⇒&nbsp; y + (-1) = 2 &nbsp;⇒&nbsp; <strong>y = 3</strong></li>
      <li>En F<sub>1</sub>: &nbsp; 2x + y - z = 8 &nbsp;⇒&nbsp; 2x + 3 - (-1) = 8 &nbsp;⇒&nbsp; 2x + 4 = 8 &nbsp;⇒&nbsp; <strong>x = 2</strong></li>
    </ul>
  </div>

  <div class="al-result">
    <p><strong>Resultado:</strong> (x, y, z) = <strong>(2, 3, -1)</strong></p>
  </div>

  <hr>

  <h3>4. Método de Gauss-Jordan</h3>
  <h4>Cómo reconocerlo (Objetivo)</h4>
  <p>Es una extensión directa de Gauss. En lugar de detenerse en una matriz triangular, Gauss-Jordan continúa operando hasta convertir la parte izquierda de la matriz en la <strong>Matriz Identidad (I)</strong>: unos (<strong>1</strong>) en toda la diagonal principal y ceros (<strong>0</strong>) tanto <strong>arriba como abajo</strong> de ella. Al finalizar, la solución se lee directamente en la columna derecha sin hacer despejes.</p>

  <h4>Procedimiento</h4>
  <ol>
    <li>Obtener la forma escalonada (ceros abajo de la diagonal) igual que en Gauss.</li>
    <li>Convertir cada pivote de la diagonal principal en <strong>1</strong> dividiendo su fila entre el valor del pivote.</li>
    <li>Hacer <strong>ceros arriba de la diagonal</strong> operando de abajo hacia arriba (primero usando la fila 3 para limpiar la columna 3, y luego la fila 2 para limpiar la columna 2).</li>
  </ol>

  <h4>Ejemplo resuelto (continuando desde la matriz escalonada de Gauss)</h4>

  <div class="al-card">
    <div class="al-step-title">
      <span>Paso 1 — Convertir el tercer pivote en 1</span>
      <span class="al-badge">-F<sub>3</sub> → F<sub>3</sub></span>
    </div>
    <div class="mat-row">
      <div class="mat-paren">
        <table>
          <tr><td>2</td><td>1</td><td>-1</td><td class="mat-aug">8</td></tr>
          <tr><td>0</td><td>1</td><td>1</td><td class="mat-aug">2</td></tr>
          <tr><td>0</td><td>0</td><td>1</td><td class="mat-aug">-1</td></tr>
        </table>
      </div>
    </div>
  </div>

  <div class="al-card">
    <div class="al-step-title">
      <span>Paso 2 — Hacer ceros arriba del tercer pivote (Columna 3)</span>
      <span class="al-badge">F<sub>2</sub> - F<sub>3</sub> → F<sub>2</sub></span>
      <span class="al-badge">F<sub>1</sub> + F<sub>3</sub> → F<sub>1</sub></span>
    </div>
    <div class="mat-row">
      <div class="mat-paren">
        <table>
          <tr><td>2</td><td>1</td><td>0</td><td class="mat-aug">7</td></tr>
          <tr><td>0</td><td>1</td><td>0</td><td class="mat-aug">3</td></tr>
          <tr><td>0</td><td>0</td><td>1</td><td class="mat-aug">-1</td></tr>
        </table>
      </div>
    </div>
  </div>

  <div class="al-card">
    <div class="al-step-title">
      <span>Paso 3 — Hacer cero arriba del segundo pivote y normalizar fila 1</span>
      <span class="al-badge">F<sub>1</sub> - F<sub>2</sub> → F<sub>1</sub></span>
      <span class="al-badge">F<sub>1</sub> / 2 → F<sub>1</sub></span>
    </div>
    <div class="mat-row">
      <span class="mat-label">Matriz Identidad resultante:</span>
      <div class="mat-paren">
        <table>
          <tr><td>1</td><td>0</td><td>0</td><td class="mat-aug"><strong>2</strong></td></tr>
          <tr><td>0</td><td>1</td><td>0</td><td class="mat-aug"><strong>3</strong></td></tr>
          <tr><td>0</td><td>0</td><td>1</td><td class="mat-aug"><strong>-1</strong></td></tr>
        </table>
      </div>
    </div>
  </div>

  <div class="al-result">
    <p><strong>Lectura directa:</strong> &nbsp; x = <strong>2</strong>, &nbsp; y = <strong>3</strong>, &nbsp; z = <strong>-1</strong> &nbsp;&nbsp;⇒&nbsp;&nbsp; Solución: <strong>(2, 3, -1)</strong></p>
  </div>

  <hr>

  <h3>Interpretación de los Resultados (Tipos de Solución)</h3>
  <p>Al terminar de escalonar la matriz expandida, la última fila revela inmediatamente la naturaleza del sistema:</p>

  <div class="al-card">
    <div class="mat-row">
      <span class="mat-label">1. Solución Única (Compatible Determinado):</span>
      <div class="mat-paren">
        <table>
          <tr><td>0</td><td>0</td><td>1</td><td class="mat-aug">-1</td></tr>
        </table>
      </div>
      <span>Cada variable tiene su pivote limpio (z = -1).</span>
    </div>

    <div class="mat-row">
      <span class="mat-label">2. Sin Solución (Incompatible):</span>
      <div class="mat-paren">
        <table>
          <tr><td>0</td><td>0</td><td>0</td><td class="mat-aug">5</td></tr>
        </table>
      </div>
      <span>Fila contradictoria: equivale a <strong>0 = 5</strong> (absurdo).</span>
    </div>

    <div class="mat-row">
      <span class="mat-label">3. Infinitas Soluciones (Compatible Indeterminado):</span>
      <div class="mat-paren">
        <table>
          <tr><td>0</td><td>0</td><td>0</td><td class="mat-aug">0</td></tr>
        </table>
      </div>
      <span>Fila nula (0 = 0): hay una ecuación redundante y un parámetro libre.</span>
    </div>
  </div>
</section>
`;