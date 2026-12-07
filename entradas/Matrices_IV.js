contenidoEntrada = `
<section>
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
    <p>Hallar la inversa de la matriz 3×3: <strong>A = [[1, 2, 1], [0, 1, 3], [2, 5, 6]]</strong></p>
    <ul>
        <li><strong>Paso 1 — Matriz aumentada [A | I]:</strong>
            <ul>
                <li>F<sub>1</sub>: [ 1 &nbsp; 2 &nbsp; 1 &nbsp;|&nbsp; 1 &nbsp; 0 &nbsp; 0 ]</li>
                <li>F<sub>2</sub>: [ 0 &nbsp; 1 &nbsp; 3 &nbsp;|&nbsp; 0 &nbsp; 1 &nbsp; 0 ]</li>
                <li>F<sub>3</sub>: [ 2 &nbsp; 5 &nbsp; 6 &nbsp;|&nbsp; 0 &nbsp; 0 &nbsp; 1 ]</li>
            </ul>
        </li>
        <li><strong>Paso 2 — Ceros debajo del pivote (1,1):</strong> F<sub>3</sub> - 2F<sub>1</sub> → F<sub>3</sub>
            <ul>
                <li>F<sub>3</sub>: [ 0 &nbsp; 1 &nbsp; 4 &nbsp;|&nbsp; -2 &nbsp; 0 &nbsp; 1 ]</li>
            </ul>
        </li>
        <li><strong>Paso 3 — Ceros arriba y abajo del pivote (2,2):</strong>
            <ul>
                <li>F<sub>3</sub> - F<sub>2</sub> → F<sub>3</sub> &nbsp;⇒&nbsp; F<sub>3</sub>: [ 0 &nbsp; 0 &nbsp; 1 &nbsp;|&nbsp; -2 &nbsp; -1 &nbsp; 1 ]</li>
                <li>F<sub>1</sub> - 2F<sub>2</sub> → F<sub>1</sub> &nbsp;⇒&nbsp; F<sub>1</sub>: [ 1 &nbsp; 0 &nbsp; -5 &nbsp;|&nbsp; 1 &nbsp; -2 &nbsp; 0 ]</li>
            </ul>
        </li>
        <li><strong>Paso 4 — Ceros arriba del pivote (3,3):</strong>
            <ul>
                <li>F<sub>2</sub> - 3F<sub>3</sub> → F<sub>2</sub> &nbsp;⇒&nbsp; F<sub>2</sub>: [ 0 &nbsp; 1 &nbsp; 0 &nbsp;|&nbsp; 6 &nbsp; 4 &nbsp; -3 ]</li>
                <li>F<sub>1</sub> + 5F<sub>3</sub> → F<sub>1</sub> &nbsp;⇒&nbsp; F<sub>1</sub>: [ 1 &nbsp; 0 &nbsp; 0 &nbsp;|&nbsp; -9 &nbsp; -7 &nbsp; 5 ]</li>
            </ul>
        </li>
    </ul>
    <p><strong>Resultado (A<sup>-1</sup>):</strong> [[-9, -7, 5], [6, 4, -3], [-2, -1, 1]]</p>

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
    <ul>
        <li><strong>Paso 1 — Determinante principal (Δ):</strong>
            <ul>
                <li>Δ = det([[3, -2], [4, 1]]) = (3)(1) - (-2)(4) = 3 + 8 = <strong>11</strong></li>
            </ul>
        </li>
        <li><strong>Paso 2 — Determinante para x (Δ<sub>x</sub>, reemplazando columna 1 por [7, 13]):</strong>
            <ul>
                <li>Δ<sub>x</sub> = det([[7, -2], [13, 1]]) = (7)(1) - (-2)(13) = 7 + 26 = <strong>33</strong></li>
            </ul>
        </li>
        <li><strong>Paso 3 — Determinante para y (Δ<sub>y</sub>, reemplazando columna 2 por [7, 13]):</strong>
            <ul>
                <li>Δ<sub>y</sub> = det([[3, 7], [4, 13]]) = (3)(13) - (7)(4) = 39 - 28 = <strong>11</strong></li>
            </ul>
        </li>
        <li><strong>Paso 4 — Cálculo de variables:</strong>
            <ul>
                <li>x = Δ<sub>x</sub> / Δ = 33 / 11 = <strong>3</strong></li>
                <li>y = Δ<sub>y</sub> / Δ = 11 / 11 = <strong>1</strong></li>
            </ul>
        </li>
    </ul>
    <p><strong>Resultado:</strong> (x, y) = <strong>(3, 1)</strong></p>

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
    <p>Despejar y hallar la matriz <strong>X</strong> en la ecuación <strong>A · X = B</strong>, siendo <strong>A = [[2, 5], [1, 3]]</strong> y <strong>B = [[4, -1], [2, 0]]</strong>.</p>
    <ul>
        <li><strong>Paso 1 — Hallar A<sup>-1</sup>:</strong>
            <ul>
                <li>det(A) = (2)(3) - (5)(1) = 6 - 5 = 1</li>
                <li>A<sup>-1</sup> = (1/1) · [[3, -5], [-1, 2]] = <strong>[[3, -5], [-1, 2]]</strong></li>
            </ul>
        </li>
        <li><strong>Paso 2 — Aplicar despeje X = A<sup>-1</sup> · B (por la izquierda):</strong>
            <ul>
                <li>X = [[3, -5], [-1, 2]] · [[4, -1], [2, 0]]</li>
                <li>x<sub>11</sub> = (3)(4) + (-5)(2) = 12 - 10 = <strong>2</strong></li>
                <li>x<sub>12</sub> = (3)(-1) + (-5)(0) = -3 + 0 = <strong>-3</strong></li>
                <li>x<sub>21</sub> = (-1)(4) + (2)(2) = -4 + 4 = <strong>0</strong></li>
                <li>x<sub>22</sub> = (-1)(-1) + (2)(0) = 1 + 0 = <strong>1</strong></li>
            </ul>
        </li>
    </ul>
    <p><strong>Resultado:</strong> X = <strong>[[2, -3], [0, 1]]</strong></p>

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
    <ul>
        <li><strong>Paso 1 — Plantear las ecuaciones sustituyendo (x, y):</strong>
            <ul>
                <li>Para (1, 6): &nbsp; a(1)² + b(1) + c = 6 &nbsp;⇒&nbsp; <strong>a + b + c = 6</strong></li>
                <li>Para (-1, 2): &nbsp; a(-1)² + b(-1) + c = 2 &nbsp;⇒&nbsp; <strong>a - b + c = 2</strong></li>
                <li>Para (2, 11): &nbsp; a(2)² + b(2) + c = 11 &nbsp;⇒&nbsp; <strong>4a + 2b + c = 11</strong></li>
            </ul>
        </li>
        <li><strong>Paso 2 — Construir la matriz expandida [M | y]:</strong>
            <ul>
                <li>[[1, 1, 1 | 6], [1, -1, 1 | 2], [4, 2, 1 | 11]]</li>
            </ul>
        </li>
        <li><strong>Paso 3 — Resolver el sistema (Gauss):</strong>
            <ul>
                <li>F<sub>2</sub> - F<sub>1</sub> → F<sub>2</sub>: &nbsp; [0, -2, 0 | -4] &nbsp;⇒&nbsp; -2b = -4 &nbsp;⇒&nbsp; <strong>b = 2</strong></li>
                <li>F<sub>3</sub> - 4F<sub>1</sub> → F<sub>3</sub>: &nbsp; [0, -2, -3 | -13]. Sustituyendo b = 2: -2(2) - 3c = -13 &nbsp;⇒&nbsp; -3c = -9 &nbsp;⇒&nbsp; <strong>c = 3</strong></li>
                <li>En F<sub>1</sub>: a + 2 + 3 = 6 &nbsp;⇒&nbsp; <strong>a = 1</strong></li>
            </ul>
        </li>
    </ul>
    <p><strong>Resultado:</strong> La ecuación cuadrática es <strong>y = x² + 2x + 3</strong></p>

    <hr>

    <h3>Mapa de Decisión Final de Álgebra Matricial</h3>
    <p>Para elegir la herramienta exacta frente a cualquier problema matricial, aplica este criterio:</p>
    <ol>
        <li><strong>¿Necesitas saber si una matriz tiene inversa o si un sistema tiene solución única?</strong> Calcula primero su determinante; si <strong>det(A) = 0</strong>, detente (no es invertible).</li>
        <li><strong>¿Tienes un sistema 2×2 o 3×3 con números enteros y buscas una sola variable?</strong> Usa la <strong>Regla de Cramer</strong>.</li>
        <li><strong>¿Debes resolver una ecuación matricial como A·X = B?</strong> Calcula <strong>A<sup>-1</sup></strong> (por fórmula en 2×2 o Gauss-Jordan en <em>n×n</em>) y multiplica respetando el lado exacto del despeje.</li>
        <li><strong>¿Tienes puntos de una curva polinómica (parábola, cúbica)?</strong> Convierte las evaluaciones de los puntos en un sistema matricial para despejar sus coeficientes.</li>
    </ol>
</section>`;