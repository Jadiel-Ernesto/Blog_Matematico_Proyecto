contenidoEntrada = `
<section>
    <h2>Blog de Álgebra Lineal: Matrices I</h2>
    <p>En esta primera entrega sobre álgebra matricial exploramos qué es una matriz, cómo clasificarlas según su estructura y las operaciones fundamentales: desde la aritmética básica hasta la multiplicación matricial, la transposición y el cálculo de la inversa para matrices de 2×2.</p>

    <hr>

    <h3>1. Definición y Tipos de Matrices</h3>
    <h4>Definición y Notación</h4>
    <p>Una <strong>matriz</strong> es un arreglo rectangular de números (llamados elementos o entradas) organizados en filas horizontales y columnas verticales. Su tamaño o <strong>dimensión</strong> se expresa como <strong>m × n</strong>, donde <em>m</em> es el número de filas y <em>n</em> el número de columnas. Cada elemento se identifica como <strong>a<sub>ij</sub></strong> (fila <em>i</em>, columna <em>j</em>).</p>

    <h4>Clasificación Principal</h4>
    <ul>
        <li><strong>Matriz Fila (1 × n):</strong> Posee una sola fila. Ejemplo: [ 4 &nbsp; -1 &nbsp; 7 ]</li>
        <li><strong>Matriz Columna (m × 1):</strong> Posee una sola columna.</li>
        <li><strong>Matriz Cuadrada (n × n):</strong> Tiene exactamente el mismo número de filas que de columnas (2×2, 3×3, etc.). Su diagonal principal va de la esquina superior izquierda a la inferior derecha.</li>
        <li><strong>Matriz Nula (0):</strong> Todos sus elementos son iguales a cero.</li>
        <li><strong>Matriz Diagonal:</strong> Matriz cuadrada donde todos los elementos fuera de la diagonal principal son cero.</li>
        <li><strong>Matriz Identidad (I):</strong> Matriz diagonal cuadrada en la que todos los elementos de la diagonal principal son iguales a 1. Actúa como el "1" en la multiplicación de matrices.</li>
    </ul>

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
    <p>Dadas las matrices de dimensión 2×2: <strong>A = [[2, -3], [5, 1]]</strong> y <strong>B = [[4, 6], [-2, 0]]</strong>, calcular <strong>2A - B</strong>.</p>
    <ul>
        <li><strong>Paso 1 — Multiplicación escalar (2A):</strong> Multiplicamos cada entrada de A por 2:
            <ul>
                <li>Fila 1: 2(2) = 4 &nbsp; y &nbsp; 2(-3) = -6</li>
                <li>Fila 2: 2(5) = 10 &nbsp; y &nbsp; 2(1) = 2</li>
                <li>Resulta en: <strong>2A = [[4, -6], [10, 2]]</strong></li>
            </ul>
        </li>
        <li><strong>Paso 2 — Resta posición a posición (2A - B):</strong>
            <ul>
                <li>Posición (1,1): 4 - 4 = 0</li>
                <li>Posición (1,2): -6 - 6 = -12</li>
                <li>Posición (2,1): 10 - (-2) = 10 + 2 = 12</li>
                <li>Posición (2,2): 2 - 0 = 2</li>
            </ul>
        </li>
    </ul>
    <p><strong>Resultado:</strong> [[0, -12], [12, 2]]</p>

    <hr>

    <h3>3. Multiplicación Matricial (A · B)</h3>
    <h4>Cómo reconocerlo (Condición de Compatibilidad)</h4>
    <p>No se multiplica posición por posición. Para multiplicar A · B, el <strong>número de columnas de A debe ser igual al número de filas de B</strong>. Si A es de dimensión <em>m × <strong>p</strong></em> y B es de dimensión <em><strong>p</strong> × n</em>, la matriz resultante C será de dimensión <strong>m × n</strong>. <em>Nota: En matrices, el orden importa (A·B ≠ B·A).</em></p>

    <h4>Procedimiento</h4>
    <p>Cada entrada <strong>c<sub>ij</sub></strong> de la matriz producto se obtiene mediante el producto punto de la <strong>fila i</strong> de la primera matriz por la <strong>columna j</strong> de la segunda matriz (multiplicando par a par y sumando los resultados).</p>

    <h4>Ejemplo resuelto</h4>
    <p>Multiplicar <strong>A (2×3) = [[1, 2, -1], [3, 0, 4]]</strong> por <strong>B (3×2) = [[2, 0], [-1, 5], [3, 1]]</strong></p>
    <ul>
        <li><strong>Verificación de dimensiones:</strong> A es (2×<strong>3</strong>) y B es (<strong>3</strong>×2). Coinciden los internos (3 = 3), por lo que el resultado será una matriz de <strong>2×2</strong>.</li>
        <li><strong>Cálculo de entradas (Fila × Columna):</strong>
            <ul>
                <li><strong>c<sub>11</sub> (Fila 1 de A · Col 1 de B):</strong> (1)(2) + (2)(-1) + (-1)(3) = 2 - 2 - 3 = <strong>-3</strong></li>
                <li><strong>c<sub>12</sub> (Fila 1 de A · Col 2 de B):</strong> (1)(0) + (2)(5) + (-1)(1) = 0 + 10 - 1 = <strong>9</strong></li>
                <li><strong>c<sub>21</sub> (Fila 2 de A · Col 1 de B):</strong> (3)(2) + (0)(-1) + (4)(3) = 6 + 0 + 12 = <strong>18</strong></li>
                <li><strong>c<sub>22</sub> (Fila 2 de A · Col 2 de B):</strong> (3)(0) + (0)(5) + (4)(1) = 0 + 0 + 4 = <strong>4</strong></li>
            </ul>
        </li>
    </ul>
    <p><strong>Resultado:</strong> [[-3, 9], [18, 4]]</p>

    <hr>

    <h3>4. Matriz Transpuesta (A<sup>T</sup>)</h3>
    <h4>Cómo reconocerlo</h4>
    <p>Es una operación aplicable a cualquier matriz sin importar sus dimensiones, denotada con un superíndice <strong>T</strong> (A<sup>T</sup>) o apóstrofo (A').</p>

    <h4>Procedimiento</h4>
    <p>Consiste en intercambiar las filas por las columnas: la primera fila pasa a ser la primera columna, la segunda fila pasa a ser la segunda columna, y así sucesivamente. Si A tiene dimensión <em>m × n</em>, entonces A<sup>T</sup> tendrá dimensión <em>n × m</em>.</p>

    <h4>Ejemplo resuelto</h4>
    <p>Obtener la transpuesta de <strong>M (2×3) = [[7, -2, 5], [0, 4, 9]]</strong></p>
    <ul>
        <li><strong>Fila 1 [7, -2, 5]</strong> se convierte en la <strong>Columna 1</strong>.</li>
        <li><strong>Fila 2 [0, 4, 9]</strong> se convierte en la <strong>Columna 2</strong>.</li>
    </ul>
    <p><strong>Resultado (3×2):</strong> [[7, 0], [-2, 4], [5, 9]]</p>

    <hr>

    <h3>5. Matriz Inversa (2×2)</h3>
    <h4>Cómo reconocerlo (Condición de Invertibilidad)</h4>
    <p>Solo las <strong>matrices cuadradas</strong> pueden tener inversa (denotada como <strong>A<sup>-1</sup></strong>). Para que una matriz 2×2 de la forma <strong>[[a, b], [c, d]]</strong> tenga inversa, su determinante debe ser distinto de cero (<strong>det(A) ≠ 0</strong>). Si det(A) = 0, la matriz es <em>singular</em> y no tiene inversa.</p>

    <h4>Procedimiento</h4>
    <ol>
        <li><strong>Calcular el determinante:</strong> det(A) = (a · d) - (b · c).</li>
        <li><strong>Reorganizar elementos:</strong> Intercambiar de lugar los elementos de la diagonal principal (<em>a</em> y <em>d</em>), y cambiar el signo de los elementos de la diagonal secundaria (<em>-b</em> y <em>-c</em>).</li>
        <li><strong>Multiplicar por 1 / det(A):</strong> Dividir cada entrada de la matriz reorganizada entre el determinante.</li>
    </ol>

    <h4>Ejemplo resuelto</h4>
    <p>Hallar la inversa de la matriz <strong>A = [[4, 7], [2, 6]]</strong></p>
    <ul>
        <li><strong>Paso 1 — Determinante:</strong> det(A) = (4)(6) - (7)(2) = 24 - 14 = <strong>10</strong> (Como 10 ≠ 0, existe inversa).</li>
        <li><strong>Paso 2 — Intercambio y cambio de signos:</strong>
            <ul>
                <li>Intercambiamos 4 y 6 → 6 arriba a la izquierda, 4 abajo a la derecha.</li>
                <li>Cambiamos signo a 7 y 2 → -7 y -2.</li>
                <li>Matriz adjunta: <strong>[[6, -7], [-2, 4]]</strong></li>
            </ul>
        </li>
        <li><strong>Paso 3 — Multiplicar por 1/10:</strong>
            <ul>
                <li>Entrada (1,1): 6 / 10 = 3/5 = 0.6</li>
                <li>Entrada (1,2): -7 / 10 = -0.7</li>
                <li>Entrada (2,1): -2 / 10 = -1/5 = -0.2</li>
                <li>Entrada (2,2): 4 / 10 = 2/5 = 0.4</li>
            </ul>
        </li>
    </ul>
    <p><strong>Resultado (A<sup>-1</sup>):</strong> [[0.6, -0.7], [-0.2, 0.4]]</p>

    <h4>Comprobación (A · A<sup>-1</sup> = I)</h4>
    <p>
        Al multiplicar la matriz original por su inversa debemos obtener la Matriz Identidad:<br>
        [[4, 7], [2, 6]] · [[0.6, -0.7], [-0.2, 0.4]] <br>
        • c<sub>11</sub> = (4)(0.6) + (7)(-0.2) = 2.4 - 1.4 = <strong>1</strong><br>
        • c<sub>12</sub> = (4)(-0.7) + (7)(0.4) = -2.8 + 2.8 = <strong>0</strong><br>
        • c<sub>21</sub> = (2)(0.6) + (6)(-0.2) = 1.2 - 1.2 = <strong>0</strong><br>
        • c<sub>22</sub> = (2)(-0.7) + (6)(0.4) = -1.4 + 2.4 = <strong>1</strong><br>
        Resultado: <strong>[[1, 0], [0, 1]]</strong> (Comprobado)
    </p>

    <hr>

    <h3>Resumen Rápido de Requisitos por Operación</h3>
    <p>Antes de ejecutar cualquier cálculo matricial, verifica siempre las dimensiones:</p>
    <ol>
        <li><strong>Suma y Resta (A ± B):</strong> Exige dimensiones idénticas (<em>m × n</em> con <em>m × n</em>).</li>
        <li><strong>Escalar (k · A) y Transpuesta (A<sup>T</sup>):</strong> No tienen restricciones; aplican a cualquier dimensión.</li>
        <li><strong>Multiplicación (A · B):</strong> Las columnas de A deben igualar a las filas de B (<em>m × <strong>p</strong></em> con <em><strong>p</strong> × n</em>).</li>
        <li><strong>Inversa (A<sup>-1</sup>):</strong> Exige que sea matriz cuadrada (<em>n × n</em>) y que su determinante sea diferente de cero (<strong>det(A) ≠ 0</strong>).</li>
    </ol>
</section>`;