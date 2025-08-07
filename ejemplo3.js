/*Crear un programa que reciba un valor numerico entero y su valor represente 
una piramide formada por asteriscos (*)
Ejemplo: 3 = *
             ** 
             ***    
*/

function asteriscoPiramide(nivel){
    for( let i = 1; i <= nivel; i++){
        let linea = '';

        for( let j = 0; j < nivel - 1; j++){
            linea += ' ';
        }
        for( let k = 0; k < i; k++){
            linea += '*';
        }
        console.log(linea);
    }
}

asteriscoPiramide(5);



