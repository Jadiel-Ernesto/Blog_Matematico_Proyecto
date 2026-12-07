contenidoEntrada = `
<section>
    <h2>Blog de Álgebra Lineal: Matrices II (Determinantes)</h2>
    <p>En esta segunda parte sobre álgebra matricial profundizamos en el concepto de <strong>determinante</strong>, un valor escalar clave asociado únicamente a las matrices cuadradas. Aprenderemos a calcularlo de forma directa para matrices de 2×2, mediante la Regla de Sarrus para matrices de 3×3 y a través del método general de expansión por cofactores para cualquier dimensión <em>n × n</em>.</p>

    <hr>

    <h3>1. ¿Qué es un Determinante?</h3>
    <h4>Definición y Notación</h4>
    <p>El <strong>determinante</strong> es una función que asigna un único número real (un escalar) a cualquier <strong>matriz cuadrada (n × n)</strong>. Se denota escribiendo <strong>det(A)</strong> o encerrando los elementos de la matriz entre barras verticales <strong>|A|</strong> en lugar de corchetes.</p>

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
    <p>Se aplica exclusivamente a matrices cuadradas de 2 filas por 2 columnas de la forma <strong>A = [[a, b], [c, d]]</strong>.</p>

    <h4>Procedimiento</h4>
    <p>Se multiplica la diagonal principal (de arriba a la izquierda hacia abajo a la derecha) y se le resta el producto de la diagonal secundaria (de arriba a la derecha hacia abajo a la izquierda):</p>
    <p><strong>det(A) = (a · d) - (b · c)</strong></p>

    <h4>Ejemplo resuelto</h4>
    <p>Calcular el determinante de la matriz: <strong>A = [[5, -3], [4, 2]]</strong></p>
    <ul>
        <li><strong>Producto diagonal principal:</strong> (5) · (2) = 10</li>
        <li><strong>Producto diagonal secundaria:</strong> (-3) · (4) = -12</li>
        <li><strong>Resta de productos:</strong> 10 - (-12) = 10 + 12 = 22</li>
    </ul>
    <p><strong>Resultado:</strong> det(A) = <strong>22</strong></p>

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
    <p>Calcular el determinante de <strong>B = [[2, -1, 3], [0, 4, 1], [-2, 5, 2]]</strong></p>
    <ul>
        <li><strong>Paso 1 — Extensión (repitiendo las 2 primeras filas debajo):</strong>
            <ul>
                <li>Fila 1: &nbsp; 2 &nbsp;&nbsp; -1 &nbsp;&nbsp; 3</li>
                <li>Fila 2: &nbsp; 0 &nbsp;&nbsp;&nbsp; 4 &nbsp;&nbsp; 1</li>
                <li>Fila 3: -2 &nbsp;&nbsp;&nbsp; 5 &nbsp;&nbsp; 2</li>
                <li><em>Rep 1:</em> &nbsp;&nbsp; 2 &nbsp;&nbsp; -1 &nbsp;&nbsp; 3</li>
                <li><em>Rep 2:</em> &nbsp;&nbsp; 0 &nbsp;&nbsp;&nbsp; 4 &nbsp;&nbsp; 1</li>
            </ul>
        </li>
        <li><strong>Paso 2 — Suma de diagonales principales (↘):</strong>
            <ul>
                <li>D1: (2)(4)(2) = 16</li>
                <li>D2: (0)(5)(3) = 0</li>
                <li>D3: (-2)(-1)(1) = 2</li>
                <li><strong>Suma Principales = 16 + 0 + 2 = 18</strong></li>
            </ul>
        </li>
        <li><strong>Paso 3 — Suma de diagonales secundarias (↙):</strong>
            <ul>
                <li>S1: (3)(4)(-2) = -24</li>
                <li>S2: (1)(5)(2) = 10</li>
                <li>S3: (2)(-1)(0) = 0</li>
                <li><strong>Suma Secundarias = -24 + 10 + 0 = -14</strong></li>
            </ul>
        </li>
        <li><strong>Paso 4 — Diferencia (Principales - Secundarias):</strong> 18 - (-14) = 18 + 14 = 32</li>
    </ul>
    <p><strong>Resultado:</strong> det(B) = <strong>32</strong></p>

    <hr>

    <h3>4. Expansión por Cofactores (Matrices n × n)</h3>
    <h4>Cómo reconocerlo</h4>
    <p>Es el método universal aplicable a matrices cuadradas de <strong>cualquier dimensión</strong> (3×3, 4×4, 5×5, etc.). Consiste en reducir un determinante de orden <em>n</em> en una suma de determinantes más pequeños de orden <em>n - 1</em>.</p>

    <h4>Procedimiento</h4>
    <ol>
        <li><strong>Elegir una fila o columna estratégica:</strong> Selecciona aquella que contenga la <strong>mayor cantidad de ceros</strong> (ya que cualquier término multiplicado por cero anula el cálculo de su cofactor).</li>
        <li><strong>Matriz de signos:</strong> Cada posición (i, j) tiene un signo asignado según la fórmula <strong>(-1)<sup>i+j</sup></strong>, formando un patrón de tablero de ajedrez que siempre empieza con <strong>+</strong> en la esquina superior izquierda:
            <ul>
                <li>Para 3×3: [[+, -, +], [-, +, -], [+, -, +]]</li>
            </ul>
        </li>
        <li><strong>Calcular cada Cofactor (C<sub>ij</sub>):</strong> Para cada elemento elegido <em>a<sub>ij</sub></em>, se multiplica su signo por el <strong>Menor (M<sub>ij</sub>)</strong>, que es el determinante resultante de eliminar toda la fila <em>i</em> y toda la columna <em>j</em> de ese elemento.</li>
        <li><strong>Sumar los productos:</strong> det(A) = Σ (a<sub>ij</sub> · C<sub>ij</sub>) a lo largo de la fila o columna elegida.</li>
    </ol>

    <h4>Ejemplo resuelto</h4>
    <p>Calcular el determinante de <strong>C = [[3, 0, -2], [4, 1, 5], [-1, 0, 2]]</strong> usando cofactores.</p>
    <ul>
        <li><strong>Paso 1 — Selección estratégica:</strong> Elegimos la <strong>Columna 2</strong> [0, 1, 0] porque tiene dos ceros, lo que nos ahorra calcular dos determinantes.</li>
        <li><strong>Paso 2 — Signos de la Columna 2:</strong>
            <ul>
                <li>Posición (1,2): (-1)<sup>1+2</sup> = <strong>-</strong></li>
                <li>Posición (2,2): (-1)<sup>2+2</sup> = <strong>+</strong></li>
                <li>Posición (3,2): (-1)<sup>3+2</sup> = <strong>-</strong></li>
            </ul>
        </li>
        <li><strong>Paso 3 — Desarrollo de la expansión:</strong>
            <ul>
                <li>Elemento c<sub>12</sub> = 0 → 0 · C<sub>12</sub> = <strong>0</strong></li>
                <li>Elemento c<sub>22</sub> = 1 → +1 · det([[3, -2], [-1, 2]]) = +1 · [(3)(2) - (-2)(-1)] = 1 · [6 - 2] = <strong>4</strong></li>
                <li>Elemento c<sub>32</sub> = 0 → 0 · C<sub>32</sub> = <strong>0</strong></li>
            </ul>
        </li>
        <li><strong>Paso 4 — Suma total:</strong> 0 + 4 + 0 = 4</li>
    </ul>
    <p><strong>Resultado:</strong> det(C) = <strong>4</strong></p>

    <hr>

    <h3>Guía Rápida: ¿Qué Método Elegir?</h3>
    <p>Selecciona siempre la herramienta más eficiente según el tamaño y estructura de tu matriz:</p>
    <ol>
        <li><strong>Matriz 1×1:</strong> El determinante es el mismo número único (det([a]) = a).</li>
        <li><strong>Matriz 2×2:</strong> Usa la fórmula directa cruzada: <em>ad - bc</em>.</li>
        <li><strong>Matriz 3×3 densa (sin ceros):</strong> Usa la <strong>Regla de Sarrus</strong> por su rapidez mecánica.</li>
        <li><strong>Matriz 3×3 con ceros o Matrices 4×4 en adelante:</strong> Usa <strong>Expansión por Cofactores</strong> eligiendo siempre la fila o columna con más ceros.</li>
    </ol>
</section>`;