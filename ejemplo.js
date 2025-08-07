// La matriz (array) de números es el input
const numerosMatriz = [1, 1, 3, 4, 1, 3, 5, 6, 2, 2, 2];

// 1. Objeto para almacenar el conteo de cada número
const conteo = {};

// 2. Iterar sobre la matriz directamente para realizar el conteo
numerosMatriz.forEach(numero => {
    conteo[numero] = (conteo[numero] || 0) + 1;
});

// 3. Generar el texto del resultado
let resultadoTexto = 'El conteo de repeticiones es:\n\n';
for (const numero in conteo) {
    resultadoTexto += ` - El número ${numero} se repite ${conteo[numero]} veces.\n`;
}

// Mostrar el resultado
console.log(resultadoTexto);

