//Declaracion de variables de entrada:
const primeraMatriz = [1,1,2,2,3,3];
const segundaMatriz = [4,4,5,5,];

//Combinacion de matrices;
const matrizCombinada = [...primeraMatriz, ...segundaMatriz];

//Eliminar los duplicados 
const matrizPura = [...new Set(matrizCombinada)];

//Orden creciente de la matriz;
const matrizOrder = matrizPura.sort((a, b)=> b - a);

//consulta
console.log(matrizOrder);
