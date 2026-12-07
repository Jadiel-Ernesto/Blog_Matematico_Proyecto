contenidoEntrada = `
<section>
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
        <li><strong>Matriz Expandida o Aumentada [A | b]:</strong> Se unen ambas partes separadas por una línea vertical (<strong>|</strong>) que representa el signo igual (=).</li>
    </ul>

    <h4>Ejemplo resuelto</h4>
    <p>Convertir el siguiente sistema 3×3 a su matriz expandida:</p>
    <p>
        2x + y - z = 8 <br>
        -3x - y + 2z = -11 <br>
        -2x + y + 2z = -3
    </p>
    <ul>
        <li><strong>Fila 1:</strong> [ 2 &nbsp;&nbsp; 1 &nbsp; -1 &nbsp;|&nbsp;&nbsp; 8 ]</li>
        <li><strong>Fila 2:</strong> [ -3 &nbsp; -1 &nbsp;&nbsp; 2 &nbsp;|&nbsp; -11 ]</li>
        <li><strong>Fila 3:</strong> [ -2 &nbsp;&nbsp; 1 &nbsp;&nbsp; 2 &nbsp;|&nbsp;&nbsp; -3 ]</li>
    </ul>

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
    <p>Resolver por Gauss el sistema anterior: <strong>[[2, 1, -1 | 8], [-3, -1, 2 | -11], [-2, 1, 2 | -3]]</strong></p>
    <ul>
        <li><strong>Paso 1 — Ceros debajo del primer pivote (2):</strong>
            <ul>
                <li>Para F<sub>2</sub>: 2F<sub>2</sub> + 3F<sub>1</sub> → F<sub>2</sub> &nbsp;⇒&nbsp; [-6+6, -2+3, 4-3 | -22+24] = <strong>[0, 1, 1 | 2]</strong></li>
                <li>Para F<sub>3</sub>: F<sub>3</sub> + F<sub>1</sub> → F<sub>3</sub> &nbsp;⇒&nbsp; [-2+2, 1+1, 2-1 | -3+8] = <strong>[0, 2, 1 | 5]</strong></li>
                <li>Matriz actual: [[2, 1, -1 | 8], [0, 1, 1 | 2], [0, 2, 1 | 5]]</li>
            </ul>
        </li>
        <li><strong>Paso 2 — Cero debajo del segundo pivote (1 en F<sub>2</sub>):</strong>
            <ul>
                <li>Para F<sub>3</sub>: F<sub>3</sub> - 2F<sub>2</sub> → F<sub>3</sub> &nbsp;⇒&nbsp; [0-0, 2-2, 1-2 | 5-4] = <strong>[0, 0, -1 | 1]</strong></li>
                <li>Matriz escalonada final: <strong>[[2, 1, -1 | 8], [0, 1, 1 | 2], [0, 0, -1 | 1]]</strong></li>
            </ul>
        </li>
        <li><strong>Paso 3 — Sustitución regresiva:</strong>
            <ul>
                <li>De F<sub>3</sub>: -1z = 1 &nbsp;⇒&nbsp; <strong>z = -1</strong></li>
                <li>En F<sub>2</sub>: y + z = 2 &nbsp;⇒&nbsp; y + (-1) = 2 &nbsp;⇒&nbsp; <strong>y = 3</strong></li>
                <li>En F<sub>1</sub>: 2x + y - z = 8 &nbsp;⇒&nbsp; 2x + 3 - (-1) = 8 &nbsp;⇒&nbsp; 2x + 4 = 8 &nbsp;⇒&nbsp; <strong>x = 2</strong></li>
            </ul>
        </li>
    </ul>
    <p><strong>Resultado:</strong> (x, y, z) = <strong>(2, 3, -1)</strong></p>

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

    <h4>Ejemplo resuelto (continuando el sistema anterior)</h4>
    <p>Partimos de la matriz escalonada obtenida en Gauss: <strong>[[2, 1, -1 | 8], [0, 1, 1 | 2], [0, 0, -1 | 1]]</strong></p>
    <ul>
        <li><strong>Paso 1 — Convertir el tercer pivote en 1:</strong>
            <ul>
                <li>Multiplicamos F<sub>3</sub> por (-1): &nbsp; -F<sub>3</sub> → F<sub>3</sub> &nbsp;⇒&nbsp; <strong>[0, 0, 1 | -1]</strong></li>
            </ul>
        </li>
        <li><strong>Paso 2 — Hacer ceros arriba del tercer pivote (Columna 3):</strong>
            <ul>
                <li>Para F<sub>2</sub>: F<sub>2</sub> - F<sub>3</sub> → F<sub>2</sub> &nbsp;⇒&nbsp; [0, 1, 1-1 | 2-(-1)] = <strong>[0, 1, 0 | 3]</strong></li>
                <li>Para F<sub>1</sub>: F<sub>1</sub> + F<sub>3</sub> → F<sub>1</sub> &nbsp;⇒&nbsp; [2, 1, -1+1 | 8+(-1)] = <strong>[2, 1, 0 | 7]</strong></li>
            </ul>
        </li>
        <li><strong>Paso 3 — Hacer cero arriba del segundo pivote (Columna 2):</strong>
            <ul>
                <li>Para F<sub>1</sub>: F<sub>1</sub> - F<sub>2</sub> → F<sub>1</sub> &nbsp;⇒&nbsp; [2-0, 1-1, 0-0 | 7-3] = <strong>[2, 0, 0 | 4]</strong></li>
            </ul>
        </li>
        <li><strong>Paso 4 — Convertir el primer pivote en 1:</strong>
            <ul>
                <li>Dividimos F<sub>1</sub> entre 2: &nbsp; F<sub>1</sub> / 2 → F<sub>1</sub> &nbsp;⇒&nbsp; <strong>[1, 0, 0 | 2]</strong></li>
            </ul>
        </li>
    </ul>
    <p><strong>Matriz Identidad resultante:</strong></p>
    <ul>
        <li>[ 1 &nbsp; 0 &nbsp; 0 &nbsp;|&nbsp; <strong>2</strong> ] &nbsp;⇒&nbsp; x = 2</li>
        <li>[ 0 &nbsp; 1 &nbsp; 0 &nbsp;|&nbsp; <strong>3</strong> ] &nbsp;⇒&nbsp; y = 3</li>
        <li>[ 0 &nbsp; 0 &nbsp; 1 &nbsp;|&nbsp; <strong>-1</strong> ] &nbsp;⇒&nbsp; z = -1</li>
    </ul>
    <p><strong>Resultado:</strong> (x, y, z) = <strong>(2, 3, -1)</strong></p>

    <hr>

    <h3>Interpretación de los Resultados (Tipos de Solución)</h3>
    <p>Al terminar de escalonar la matriz expandida, la última fila revela inmediatamente la naturaleza del sistema:</p>
    <ol>
        <li><strong>Solución Única (Sistema Compatible Determinado):</strong> Cada variable tiene su pivote limpio (ej. <em>[0, 0, 1 | -1]</em>). Hay exactamente un valor para cada incógnita.</li>
        <li><strong>Sin Solución (Sistema Incompatible):</strong> Aparece una fila contradictoria llena de ceros a la izquierda pero con un número distinto de cero a la derecha (ej. <em>[0, 0, 0 | 5]</em>, que equivale a 0 = 5).</li>
        <li><strong>Infinitas Soluciones (Sistema Compatible Indeterminado):</strong> Aparece una fila completamente llena de ceros (ej. <em>[0, 0, 0 | 0]</em>), indicando que una ecuación era redundante y las soluciones dependen de un parámetro libre.</li>
    </ol>
</section>`;