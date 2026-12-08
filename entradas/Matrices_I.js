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

  .mat-paren table {
    border-collapse: collapse;
  }
  .mat-paren td {
    padding: 6px 14px;
    text-align: right;
    white-space: nowrap;
  }

  /* Grid de tarjetas pequeñas para tipos de matrices */
  .types-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 14px;
    margin: 16px 0;
  }
  .type-box {
    background: #f8fafc;
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    padding: 14px 16px;
  }
  .type-box strong {
    display: block;
    color: #1e3a8a;
    margin-bottom: 6px;
  }
</style>

<section class="al-blog">
  <h2>Blog de Álgebra Lineal: Matrices I (Fundamentos y Operaciones)</h2>
  <p>En esta primera entrega sobre álgebra matricial exploramos qué es una matriz, cómo clasificarlas según su estructura y las operaciones fundamentales: desde la aritmética básica hasta la multiplicación matricial, la transposición y el cálculo de la inversa para matrices de 2×2.</p>

  <hr>

  <h3>1. Definición y Tipos de Matrices</h3>
  <h4>Definición y Notación</h4>
  <p>Una <strong>matriz</strong> es un arreglo rectangular de números (llamados elementos o entradas) organizados en filas horizontales y columnas verticales. Su tamaño o <strong>dimensión</strong> se expresa como <strong>m × n</strong>, donde <em>m</em> es el número de filas y <em>n</em> el número de columnas. Cada elemento se identifica como <strong>a<sub>ij</sub></strong> (fila <em>i</em>, columna <em>j</em>).</p>

  <h4>Clasificación Principal (con ejemplos visuales)</h4>
  <div class="types-grid">
    <div class="type-box">
      <strong>Matriz Fila (1 × n)</strong>
      <span>Posee una sola fila horizontal.</span>
      <div class="mat-row">
        <div class="mat-paren">
          <table>
            <tr><td>4</td><td>-1</td><td>7</td></tr>
          </table>
        </div>
      </div>
    </div>

    <div class="type-box">
      <strong>Matriz Columna (m × 1)</strong>
      <span>Posee una sola columna vertical.</span>
      <div class="mat-row">
        <div class="mat-paren">
          <table>
            <tr><td>2</td></tr>
            <tr><td>-5</td></tr>
            <tr><td>9</td></tr>
          </table>
        </div>
      </div>
    </div>

    <div class="type-box">
      <strong>Matriz Cuadrada (n × n)</strong>
      <span>Mismo número de filas que de columnas (ej. 3×3).</span>
      <div class="mat-row">
        <div class="mat-paren">
          <table>
            <tr><td>1</td><td>6</td><td>0</td></tr>
            <tr><td>0</td><td>3</td><td>-5</td></tr>
            <tr><td>0</td><td>0</td><td>1</td></tr>
          </table>
        </div>
      </div>
    </div>

    <div class="type-box">
      <strong>Matriz Nula (0)</strong>
      <span>Todos sus elementos son iguales a cero.</span>
      <div class="mat-row">
        <div class="mat-paren">
          <table>
            <tr><td>0</td><td>0</td></tr>
            <tr><td>0</td><td>0</td></tr>
          </table>
        </div>
      </div>
    </div>

    <div class="type-box">
      <strong>Matriz Diagonal</strong>
      <span>Los elementos fuera de la diagonal principal son 0.</span>
      <div class="mat-row">
        <div class="mat-paren">
          <table>
            <tr><td>4</td><td>0</td><td>0</td></tr>
            <tr><td>0</td><td>-2</td><td>0</td></tr>
            <tr><td>0</td><td>0</td><td>7</td></tr>
          </table>
        </div>
      </div>
    </div>

    <div class="type-box">
      <strong>Matriz Identidad (I)</strong>
      <span>Diagonal principal con unos (1) y el resto ceros.</span>
      <div class="mat-row">
        <div class="mat-paren">
          <table>
            <tr><td>1</td><td>0</td><td>0</td></tr>
            <tr><td>0</td><td>1</td><td>0</td></tr>
            <tr><td>0</td><td>0</td><td>1</td></tr>
          </table>
        </div>
      </div>
    </div>
  </div>

  <hr>

  <h3>2. Suma, Resta y Multiplicación por un Escalar</h3>
  <h4>Cómo reconocerlo (Condición de Existencia)</h4>
  <p>Para sumar o restar dos matrices, ambas deben tener <strong>exactamente la misma dimensión</strong> (mismo número de filas y columnas). La multiplicación por un escalar (un número real <em>k</em>) se puede aplicar a cualquier matriz sin importar su tamaño.</p>

  <h4>Procedimiento</h4>
  <ul>
    <li><strong>Suma / Resta (A ± B):</strong> Se suman o restan los elementos que ocupan exactamente la misma posición (a<sub>ij</sub> ± b<sub>ij</sub>).</li>
    <li><strong>Multiplicación Escalar (k · A):</strong> Se multiplica cada entrada de la matriz por el número escalar <em>k</em>.</li>
  </ul>

  <h4>Ejemplo resuelto</h4>
  <div class="mat-row">
    <span class="mat-label">Dadas &nbsp; A =</span>
    <div class="mat-paren">
      <table>
        <tr><td>2</td><td>-3</td></tr>
        <tr><td>5</td><td>1</td></tr>
      </table>
    </div>
    <span class="mat-label">&nbsp; y &nbsp; B =</span>
    <div class="mat-paren">
      <table>
        <tr><td>4</td><td>6</td></tr>
        <tr><td>-2</td><td>0</td></tr>
      </table>
    </div>
    <span class="mat-label">, calcular <strong>2A - B</strong>.</span>
  </div>

  <div class="al-card">
    <div class="al-step-title">
      <span>Paso 1 — Multiplicación escalar</span>
      <span class="al-badge">2 · A</span>
    </div>
    <div class="mat-row">
      <span class="mat-label">2A = 2 ·</span>
      <div class="mat-paren">
        <table>
          <tr><td>2</td><td>-3</td></tr>
          <tr><td>5</td><td>1</td></tr>
        </table>
      </div>
      <span class="mat-label">=</span>
      <div class="mat-paren">
        <table>
          <tr><td>2(2)</td><td>2(-3)</td></tr>
          <tr><td>2(5)</td><td>2(1)</td></tr>
        </table>
      </div>
      <span class="mat-label">=</span>
      <div class="mat-paren">
        <table>
          <tr><td>4</td><td>-6</td></tr>
          <tr><td>10</td><td>2</td></tr>
        </table>
      </div>
    </div>
  </div>

  <div class="al-card">
    <div class="al-step-title">
      <span>Paso 2 — Resta posición a posición</span>
      <span class="al-badge">2A - B</span>
    </div>
    <div class="mat-row">
      <div class="mat-paren">
        <table>
          <tr><td>4</td><td>-6</td></tr>
          <tr><td>10</td><td>2</td></tr>
        </table>
      </div>
      <span class="mat-label">-</span>
      <div class="mat-paren">
        <table>
          <tr><td>4</td><td>6</td></tr>
          <tr><td>-2</td><td>0</td></tr>
        </table>
      </div>
      <span class="mat-label">=</span>
      <div class="mat-paren">
        <table>
          <tr><td>4 - 4</td><td>-6 - 6</td></tr>
          <tr><td>10 - (-2)</td><td>2 - 0</td></tr>
        </table>
      </div>
    </div>
  </div>

  <div class="al-result">
    <div class="mat-row">
      <span class="mat-label">Resultado: &nbsp; 2A - B =</span>
      <div class="mat-paren">
        <table>
          <tr><td>0</td><td>-12</td></tr>
          <tr><td>12</td><td>2</td></tr>
        </table>
      </div>
    </div>
  </div>

  <hr>

  <h3>3. Multiplicación Matricial (A · B)</h3>
  <h4>Cómo reconocerlo (Condición de Compatibilidad)</h4>
  <p>No se multiplica posición por posición. Para multiplicar A · B, el <strong>número de columnas de A debe ser igual al número de filas de B</strong>. Si A es de dimensión <em>m × <strong>p</strong></em> y B es de dimensión <em><strong>p</strong> × n</em>, la matriz resultante C será de dimensión <strong>m × n</strong>. <em>Nota: En matrices, el orden importa (A·B ≠ B·A).</em></p>

  <h4>Procedimiento</h4>
  <p>Cada entrada <strong>c<sub>ij</sub></strong> de la matriz producto se obtiene mediante el producto punto de la <strong>fila i</strong> de la primera matriz por la <strong>columna j</strong> de la segunda matriz (multiplicando par a par y sumando los resultados).</p>

  <h4>Ejemplo resuelto</h4>
  <div class="mat-row">
    <span class="mat-label">Multiplicar &nbsp; A (2×3) =</span>
    <div class="mat-paren">
      <table>
        <tr><td>1</td><td>2</td><td>-1</td></tr>
        <tr><td>3</td><td>0</td><td>4</td></tr>
      </table>
    </div>
    <span class="mat-label">&nbsp; por &nbsp; B (3×2) =</span>
    <div class="mat-paren">
      <table>
        <tr><td>2</td><td>0</td></tr>
        <tr><td>-1</td><td>5</td></tr>
        <tr><td>3</td><td>1</td></tr>
      </table>
    </div>
  </div>

  <div class="al-card">
    <div class="al-step-title">
      <span>Paso 1 — Verificación de dimensiones</span>
      <span class="al-badge">(2 × 3) · (3 × 2) ⇒ (2 × 2)</span>
    </div>
    <p>Coinciden los valores internos (<strong>3 = 3</strong>), por lo que la matriz resultante tendrá dimensión <strong>2×2</strong>.</p>
  </div>

  <div class="al-card">
    <div class="al-step-title">Paso 2 — Cálculo de entradas (Fila × Columna)</div>
    <ul>
      <li><strong>c<sub>11</sub> (Fila 1 de A · Col 1 de B):</strong> (1)(2) + (2)(-1) + (-1)(3) = 2 - 2 - 3 = <strong>-3</strong></li>
      <li><strong>c<sub>12</sub> (Fila 1 de A · Col 2 de B):</strong> (1)(0) + (2)(5) + (-1)(1) = 0 + 10 - 1 = <strong>9</strong></li>
      <li><strong>c<sub>21</sub> (Fila 2 de A · Col 1 de B):</strong> (3)(2) + (0)(-1) + (4)(3) = 6 + 0 + 12 = <strong>18</strong></li>
      <li><strong>c<sub>22</sub> (Fila 2 de A · Col 2 de B):</strong> (3)(0) + (0)(5) + (4)(1) = 0 + 0 + 4 = <strong>4</strong></li>
    </ul>
  </div>

  <div class="al-result">
    <div class="mat-row">
      <span class="mat-label">Resultado: &nbsp; A · B =</span>
      <div class="mat-paren">
        <table>
          <tr><td>-3</td><td>9</td></tr>
          <tr><td>18</td><td>4</td></tr>
        </table>
      </div>
    </div>
  </div>

  <hr>

  <h3>4. Matriz Transpuesta (A<sup>T</sup>)</h3>
  <h4>Cómo reconocerlo</h4>
  <p>Es una operación aplicable a cualquier matriz sin importar sus dimensiones, denotada con un superíndice <strong>T</strong> (A<sup>T</sup>) o apóstrofo (A').</p>

  <h4>Procedimiento</h4>
  <p>Consiste en intercambiar las filas por las columnas: la primera fila pasa a ser la primera columna, la segunda fila pasa a ser la segunda columna, y así sucesivamente. Si A tiene dimensión <em>m × n</em>, entonces A<sup>T</sup> tendrá dimensión <em>n × m</em>.</p>

  <h4>Ejemplo resuelto</h4>
  <div class="al-card">
    <div class="al-step-title">
      <span>Intercambio de filas por columnas</span>
      <span class="al-badge">2×3 ⇒ 3×2</span>
    </div>
    <div class="mat-row">
      <span class="mat-label">M =</span>
      <div class="mat-paren">
        <table>
          <tr><td>7</td><td>-2</td><td>5</td></tr>
          <tr><td>0</td><td>4</td><td>9</td></tr>
        </table>
      </div>
      <span class="mat-label">&nbsp; ⇒ &nbsp; M<sup>T</sup> =</span>
      <div class="mat-paren">
        <table>
          <tr><td>7</td><td>0</td></tr>
          <tr><td>-2</td><td>4</td></tr>
          <tr><td>5</td><td>9</td></tr>
        </table>
      </div>
    </div>
    <ul>
      <li><strong>Fila 1</strong> (7, -2, 5) pasa a ser la <strong>Columna 1</strong>.</li>
      <li><strong>Fila 2</strong> (0, 4, 9) pasa a ser la <strong>Columna 2</strong>.</li>
    </ul>
  </div>

  <hr>

  <h3>5. Matriz Inversa (2×2)</h3>
  <h4>Cómo reconocerlo (Condición de Invertibilidad)</h4>
  <p>Solo las <strong>matrices cuadradas</strong> pueden tener inversa (denotada como <strong>A<sup>-1</sup></strong>). Para que una matriz 2×2 tenga inversa, su determinante debe ser distinto de cero (<strong>det(A) ≠ 0</strong>). Si det(A) = 0, la matriz es <em>singular</em> y no tiene inversa.</p>

  <h4>Procedimiento</h4>
  <ol>
    <li><strong>Calcular el determinante:</strong> det(A) = (a · d) - (b · c).</li>
    <li><strong>Reorganizar elementos (Adjunta):</strong> Intercambiar de lugar los elementos de la diagonal principal (<em>a</em> y <em>d</em>), y cambiar el signo de los elementos de la diagonal secundaria (<em>-b</em> y <em>-c</em>).</li>
    <li><strong>Multiplicar por 1 / det(A):</strong> Dividir cada entrada de la matriz reorganizada entre el determinante.</li>
  </ol>

  <h4>Ejemplo resuelto</h4>
  <div class="mat-row">
    <span class="mat-label">Hallar la inversa de la matriz &nbsp; A =</span>
    <div class="mat-paren">
      <table>
        <tr><td>4</td><td>7</td></tr>
        <tr><td>2</td><td>6</td></tr>
      </table>
    </div>
  </div>

  <div class="al-card">
    <div class="al-step-title">Paso 1 — Determinante</div>
    <p>det(A) = (4)(6) - (7)(2) = 24 - 14 = <strong>10</strong> &nbsp; (Como 10 ≠ 0, existe inversa).</p>
  </div>

  <div class="al-card">
    <div class="al-step-title">Paso 2 — Intercambio, cambio de signos y división entre det(A)</div>
    <div class="mat-row">
      <span class="mat-label">A<sup>-1</sup> = (1 / 10) ·</span>
      <div class="mat-paren">
        <table>
          <tr><td>6</td><td>-7</td></tr>
          <tr><td>-2</td><td>4</td></tr>
        </table>
      </div>
      <span class="mat-label">=</span>
      <div class="mat-paren">
        <table>
          <tr><td>6/10</td><td>-7/10</td></tr>
          <tr><td>-2/10</td><td>4/10</td></tr>
        </table>
      </div>
    </div>
  </div>

  <div class="al-result">
    <div class="mat-row">
      <span class="mat-label">Resultado: &nbsp; A<sup>-1</sup> =</span>
      <div class="mat-paren">
        <table>
          <tr><td>0.6</td><td>-0.7</td></tr>
          <tr><td>-0.2</td><td>0.4</td></tr>
        </table>
      </div>
    </div>
  </div>

  <div class="al-card">
    <div class="al-step-title">Comprobación (A · A<sup>-1</sup> = I)</div>
    <div class="mat-row">
      <div class="mat-paren">
        <table>
          <tr><td>4</td><td>7</td></tr>
          <tr><td>2</td><td>6</td></tr>
        </table>
      </div>
      <span class="mat-label">·</span>
      <div class="mat-paren">
        <table>
          <tr><td>0.6</td><td>-0.7</td></tr>
          <tr><td>-0.2</td><td>0.4</td></tr>
        </table>
      </div>
      <span class="mat-label">=</span>
      <div class="mat-paren">
        <table>
          <tr><td>2.4 - 1.4</td><td>-2.8 + 2.8</td></tr>
          <tr><td>1.2 - 1.2</td><td>-1.4 + 2.4</td></tr>
        </table>
      </div>
      <span class="mat-label">=</span>
      <div class="mat-paren">
        <table>
          <tr><td>1</td><td>0</td></tr>
          <tr><td>0</td><td>1</td></tr>
        </table>
      </div>
      <span class="al-badge">Comprobado</span>
    </div>
  </div>

  <hr>

  <h3>Resumen Rápido de Requisitos por Operación</h3>
  <p>Antes de ejecutar cualquier cálculo matricial, verifica siempre las dimensiones:</p>
  <div class="al-card">
    <ol>
      <li><strong>Suma y Resta (A ± B):</strong> Exige dimensiones idénticas (<em>m × n</em> con <em>m × n</em>).</li>
      <li><strong>Escalar (k · A) y Transpuesta (A<sup>T</sup>):</strong> No tienen restricciones; aplican a cualquier dimensión.</li>
      <li><strong>Multiplicación (A · B):</strong> Las columnas de A deben igualar a las filas de B (<em>m × <strong>p</strong></em> con <em><strong>p</strong> × n</em>).</li>
      <li><strong>Inversa (A<sup>-1</sup>):</strong> Exige que sea matriz cuadrada (<em>n × n</em>) y que su determinante sea diferente de cero (<strong>det(A) ≠ 0</strong>).</li>
    </ol>
  </div>
</section>
`;