// Programa que lee dos vectores de números enteros ordenados ascendentemente,
// valida el ingreso ascendente y luego produce la lista ordenada de la mezcla de los dos.

let lista1 = []; 
let lista2 = []; 
let lista3 = []; 
let lista4 = [];

// Ingreso de datos para lista1
for (let iterador = 0; iterador < 5; iterador++) {
    let numero;
    // Se ejecuta la acción al menos una vez, y si la condición del while es verdadera, se repite
    do {
        // Solicita al usuario un número para la lista1
        numero = Number(prompt('Digite un número para lista1'));

        // Valida si el valor ingresado es un número
        if (isNaN(numero)) { //(isNaN: verifica que el dato ingresado si sea un número.)
            alert('Debe ingresar un número válido');

        // Valida si el número es mayor o igual al anterior (orden ascendente)
        } else if (iterador > 0 && numero < lista1[iterador - 1]) {
            alert('El número no puede ser menor al anterior');
        }
    // Si la entrada no es válida o no es ascendente, repite el ciclo
    } while (isNaN(numero) || (iterador > 0 && numero < lista1[iterador - 1]));
    // Si el número es válido y ascendente, lo agrega a la lista
    lista1.push(numero);
}

// Ingreso de datos para lista2
for (let iterador = 0; iterador < 5; iterador++) {
    let numero;
    // Se ejecuta la acción al menos una vez, y si la condición del while es verdadera, se repite
    do {
        // Solicita al usuario un número para la lista2
        numero = Number(prompt('Digite un número para lista2'));
        
        // Valida si el valor ingresado es un número
        if (isNaN(numero)) { //(isNaN: verifica que el dato ingresado si sea un número.)
            alert('Debe ingresar un número válido');

        // Valida si el número es mayor o igual al anterior (orden ascendente)
        } else if (iterador > 0 && numero < lista2[iterador - 1]) {
            alert('El número no puede ser menor al anterior');
        }
    // Si la entrada no es válida o no es ascendente, repite el ciclo
    } while (isNaN(numero) || (iterador > 0 && numero < lista2[iterador - 1]));
    // Si el número es válido y ascendente, lo agrega a la lista
    lista2.push(numero);
}

// Muestra la lista en desordem
lista4 = lista1.concat(lista2)

// Mezcla y ordena las dos listas
lista3 = lista1.concat(lista2).sort((a, b) => a - b); // Une y ordena ascendentemente

// Muestra el resultado en la página 
document.getElementById('resultado').innerHTML =
    '<p>Lista 1: ' + lista1 + '</p>' +
    '<p>Lista 2: ' + lista2 + '</p>' +
    '<p>Lista mezclada desordenada: ' + lista4.join(', ') + '</p>' +
    '<p>Lista mezclada ordenada: ' + lista3.join(', ') + '</p>';