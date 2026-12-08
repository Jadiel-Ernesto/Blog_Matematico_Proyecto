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
  .mat-signs td {
    text-align: center;
    font-weight: 700;
  }
  .sarrus-rep td {
    border-top: 1.5px dashed #64748b;
    color: #475569;
  }
</style>

<section class="al-blog">
  <h2>Blog de Álgebra Lineal: Matrices II (Determinantes)</h2>
  <p>En esta segunda parte sobre álgebra matricial profundizamos en el concepto de <strong>determinante</strong>, un valor escalar clave asociado únicamente a las matrices cuadradas. Aprenderemos a calcularlo de forma directa para matrices de 2×2, mediante la Regla de Sarrus para matrices de 3×3 y a través del método general de expansión por cofactores para cualquier dimensión <em>n × n</em>.</p>

  <hr>

  <h3>1. ¿Qué es un Determinante?</h3>
  <h4>Definición y Notación</h4>
  <p>El <strong>determinante</strong> es una función que asigna un único número real (un escalar) a cualquier <strong>matriz cuadrada (n × n)</strong>. Se denota escribiendo <strong>det(A)</strong> o encerrando los elementos de la matriz entre barras verticales <strong>|A|</strong> en lugar de paréntesis.</p>

  <h4>Importancia y Propiedades Clave</h4>
  <ul>
    <li><strong>Criterio de Invertibilidad:</strong> Una matriz cuadrada tiene inversa (A<sup>-1</sup>) si y solo si su determinante es diferente de cero (<strong>det(A) ≠ 0</strong>). Si det(A) = 0, la matriz es <em>singular</em>.</li>
    <li><strong>Interpretación Geométrica:</strong> En 2D representa el factor de escala del área (el área del paralelogramo formado por sus vectores fila/columna); en 3D representa el factor de escala del volumen.</li>
    <li><strong>Filas o Columnas Nulas / Proporcionales:</strong> Si una matriz tiene una fila o columna completa de ceros, o dos filas/columnas iguales o proporcionales, su determinante es automáticamente <strong>0</strong>.</li>
    <li><strong>Matriz Triangular o Diagonal:</strong> El determinante de una matriz diagonal, triangular superior o triangular inferior es simplemente el producto de los elementos de su diagonal principal.</li>
  </ul>

  <hr>

  <h3>2. Determinante de una Matriz 2×2</h3>
  <h4>Cómo reconocerlo</h4>
  <div class="mat-row">
    <span>Se aplica exclusivamente a matrices cuadradas de 2 filas por 2 columnas de la forma &nbsp;</span>
    <span class="mat-label">A =</span>
    <div class="mat-paren">
      <table>
        <tr><td>a</td><td>b</td></tr>
        <tr><td>c</td><td>d</td></tr>
      </table>
    </div>
  </div>

  <h4>Procedimiento</h4>
  <p>Se multiplica la diagonal principal (de arriba a la izquierda hacia abajo a la derecha) y se le resta el producto de la diagonal secundaria (de arriba a la derecha hacia abajo a la izquierda):</p>
  <div class="al-card">
    <div class="mat-row">
      <span class="mat-label">det(A) =</span>
      <div class="mat-det">
        <table>
          <tr><td>a</td><td>b</td></tr>
          <tr><td>c</td><td>d</td></tr>
        </table>
      </div>
      <span class="mat-label">= (a · d) - (b · c)</span>
    </div>
  </div>

  <h4>Ejemplo resuelto</h4>
  <div class="mat-row">
    <span class="mat-label">Calcular el determinante de la matriz: &nbsp; A =</span>
    <div class="mat-paren">
      <table>
        <tr><td>5</td><td>-3</td></tr>
        <tr><td>4</td><td>2</td></tr>
      </table>
    </div>
  </div>

  <div class="al-card">
    <div class="al-step-title">Desarrollo paso a paso</div>
    <div class="mat-row">
      <span class="mat-label">det(A) =</span>
      <div class="mat-det">
        <table>
          <tr><td>5</td><td>-3</td></tr>
          <tr><td>4</td><td>2</td></tr>
        </table>
      </div>
      <span>= (5)(2) - (-3)(4) = 10 - (-12) = 10 + 12 = <strong>22</strong></span>
    </div>
    <ul>
      <li><strong>Producto diagonal principal:</strong> (5) · (2) = 10</li>
      <li><strong>Producto diagonal secundaria:</strong> (-3) · (4) = -12</li>
    </ul>
  </div>

  <div class="al-result">
    <p><strong>Resultado:</strong> &nbsp; det(A) = <strong>22</strong></p>
  </div>

  <hr>

  <h3>3. Determinante de una Matriz 3×3 (Regla de Sarrus)</h3>
  <h4>Cómo reconocerlo</h4>
  <p>Es un método visual rápido exclusivo para matrices cuadradas de <strong>3×3</strong>. <em>Nota: No funciona para matrices de 4×4 ni superiores.</em></p>

  <h4>Procedimiento</h4>
  <ol>
    <li><strong>Repetir filas o columnas:</strong> Se copian las dos primeras filas debajo de la tercera fila (o las dos primeras columnas a la derecha de la tercera columna).</li>
    <li><strong>Diagonales principales (hacia abajo-derecha):</strong> Se multiplican los tres elementos de cada una de las tres diagonales descendentes y se suman sus resultados.</li>
    <li><strong>Diagonales secundarias (hacia abajo-izquierda):</strong> Se multiplican los tres elementos de cada una de las tres diagonales ascendentes/opuestas y se suman sus resultados.</li>
    <li><strong>Resta final:</strong> Al total de las diagonales principales se le resta el total de las diagonales secundarias.</li>
  </ol>

  <h4>Ejemplo resuelto</h4>
  <div class="mat-row">
    <span class="mat-label">Calcular el determinante de &nbsp; B =</span>
    <div class="mat-paren">
      <table>
        <tr><td>2</td><td>-1</td><td>3</td></tr>
        <tr><td>0</td><td>4</td><td>1</td></tr>
        <tr><td>-2</td><td>5</td><td>2</td></tr>
      </table>
    </div>
  </div>

  <div class="al-card">
    <div class="al-step-title">
      <span>Paso 1 — Extensión de Sarrus</span>
      <span class="al-badge">Repitiendo las 2 primeras filas debajo</span>
    </div>
    <div class="mat-row">
      <div class="mat-det">
        <table>
          <tr><td>2</td><td>-1</td><td>3</td></tr>
          <tr><td>0</td><td>4</td><td>1</td></tr>
          <tr><td>-2</td><td>5</td><td>2</td></tr>
          <tr class="sarrus-rep"><td>2</td><td>-1</td><td>3</td></tr>
          <tr><td style="color:#475569;">0</td><td style="color:#475569;">4</td><td style="color:#475569;">1</td></tr>
        </table>
      </div>
    </div>
  </div>

  <div class="al-card">
    <div class="al-step-title">Paso 2 — Suma de diagonales principales (↘) y secundarias (↙)</div>
    <ul>
      <li><strong>Diagonales principales (↘):</strong> (2)(4)(2) + (0)(5)(3) + (-2)(-1)(1) = 16 + 0 + 2 = <strong>18</strong></li>
      <li><strong>Diagonales secundarias (↙):</strong> (3)(4)(-2) + (1)(5)(2) + (2)(-1)(0) = -24 + 10 + 0 = <strong>-14</strong></li>
    </ul>
  </div>

  <div class="al-result">
    <p><strong>Resultado (Principales - Secundarias):</strong> &nbsp; 18 - (-14) = 18 + 14 = <strong>32</strong> &nbsp;⇒&nbsp; det(B) = <strong>32</strong></p>
  </div>

  <hr>

  <h3>4. Expansión por Cofactores (Matrices n × n)</h3>
  <h4>Cómo reconocerlo</h4>
  <p>Es el método universal aplicable a matrices cuadradas de <strong>cualquier dimensión</strong> (3×3, 4×4, 5×5, etc.). Consiste en reducir un determinante de orden <em>n</em> en una suma de determinantes más pequeños de orden <em>n - 1</em>.</p>

  <h4>Procedimiento</h4>
  <ol>
    <li><strong>Elegir una fila o columna estratégica:</strong> Selecciona aquella que contenga la <strong>mayor cantidad de ceros</strong> (ya que cualquier término multiplicado por cero anula el cálculo de su cofactor).</li>
    <li><strong>Matriz de signos:</strong> Cada posición (i, j) tiene un signo asignado según la fórmula <strong>(-1)<sup>i+j</sup></strong>, formando un patrón de tablero de ajedrez que siempre empieza con <strong>+</strong> en la esquina superior izquierda:
      <div class="mat-row">
        <span class="mat-label">Signos 3×3 =</span>
        <div class="mat-paren mat-signs">
          <table>
            <tr><td>+</td><td>-</td><td>+</td></tr>
            <tr><td>-</td><td>+</td><td>-</td></tr>
            <tr><td>+</td><td>-</td><td>+</td></tr>
          </table>
        </div>
      </div>
    </li>
    <li><strong>Calcular cada Cofactor (C<sub>ij</sub>):</strong> Para cada elemento elegido <em>a<sub>ij</sub></em>, se multiplica su signo por el <strong>Menor (M<sub>ij</sub>)</strong>, que es el determinante resultante de eliminar toda la fila <em>i</em> y toda la columna <em>j</em> de ese elemento.</li>
    <li><strong>Sumar los productos:</strong> det(A) = Σ (a<sub>ij</sub> · C<sub>ij</sub>) a lo largo de la fila o columna elegida.</li>
  </ol>

  <h4>Ejemplo resuelto</h4>
  <div class="mat-row">
    <span class="mat-label">Calcular el determinante por cofactores de &nbsp; C =</span>
    <div class="mat-paren">
      <table>
        <tr><td>3</td><td>0</td><td>-2</td></tr>
        <tr><td>4</td><td>1</td><td>5</td></tr>
        <tr><td>-1</td><td>0</td><td>2</td></tr>
      </table>
    </div>
  </div>

  <div class="al-card">
    <div class="al-step-title">
      <span>Paso 1 — Selección estratégica y signos</span>
      <span class="al-badge">Columna 2: [0, 1, 0]</span>
    </div>
    <p>Elegimos la <strong>Columna 2</strong> porque tiene dos ceros, lo que nos ahorra calcular dos determinantes. Sus signos correspondientes son <strong>(-, +, -)</strong>.</p>
  </div>

  <div class="al-card">
    <div class="al-step-title">Paso 2 — Desarrollo de la expansión</div>
    <div class="mat-row">
      <span class="mat-label">det(C) = -0 · M<sub>12</sub> + 1 ·</span>
      <div class="mat-det">
        <table>
          <tr><td>3</td><td>-2</td></tr>
          <tr><td>-1</td><td>2</td></tr>
        </table>
      </div>
      <span class="mat-label">- 0 · M<sub>32</sub></span>
    </div>
    <ul>
      <li>Elemento c<sub>12</sub> = 0 &nbsp;⇒&nbsp; -0 · C<sub>12</sub> = <strong>0</strong></li>
      <li>Elemento c<sub>22</sub> = 1 &nbsp;⇒&nbsp; +1 · [(3)(2) - (-2)(-1)] = 1 · [6 - 2] = <strong>4</strong></li>
      <li>Elemento c<sub>32</sub> = 0 &nbsp;⇒&nbsp; -0 · C<sub>32</sub> = <strong>0</strong></li>
    </ul>
  </div>

  <div class="al-result">
    <p><strong>Resultado:</strong> &nbsp; det(C) = 0 + 4 + 0 = <strong>4</strong></p>
  </div>

  <hr>

  <h3>Guía Rápida: ¿Qué Método Elegir?</h3>
  <p>Selecciona siempre la herramienta más eficiente según el tamaño y estructura de tu matriz:</p>
  <div class="al-card">
    <ol>
      <li><strong>Matriz 1×1:</strong> El determinante es el mismo número único (det([a]) = a).</li>
      <li><strong>Matriz 2×2:</strong> Usa la fórmula directa cruzada: <em>ad - bc</em>.</li>
      <li><strong>Matriz 3×3 densa (sin ceros):</strong> Usa la <strong>Regla de Sarrus</strong> por su rapidez mecánica.</li>
      <li><strong>Matriz 3×3 con ceros o Matrices 4×4 en adelante:</strong> Usa <strong>Expansión por Cofactores</strong> eligiendo siempre la fila o columna con más ceros.</li>
    </ol>
  </div>
</section>
`;