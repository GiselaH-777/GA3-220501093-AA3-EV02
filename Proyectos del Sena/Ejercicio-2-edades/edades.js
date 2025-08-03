//Se le solicita al usuario que ingrese su edad.
let edad_menores = 0;
let edad_mayores = 0;
let edad_adultos_mayores = 0;
let edad_baja = 0;
let edad_alta = 0;
let suma_edades = 0;

// Pedir las 10 edades al usuario.
for(let i = 0; i < 10; i++){
    let edad = parseInt(prompt('ingrese su edad:'));
    
    if (edad < 1 || edad > 120) { //si la edad es menor a 1 o mayor a 120, se le solicita que ingrese una edad valida.   (OR = ||)
        edad = parseInt(prompt('ingrese una edad valida:'));
        
    }

    // sumar la edad al total
    suma_edades = suma_edades + edad;
    
    // Si la edad es menor a 18, se le suma 1 a la variable edad_menores.
    if (edad < 18) {
        edad_menores++;
    }
    // Si la edad es mayor a 18, se le suma 1 a la variable edad_mayores.
    if (edad >= 18) {
        edad_mayores++;
    }
    // Si la edad es mayor a 60, se le suma 1 a la variable edad_adultos_mayores.
    if (edad >= 60) {
        edad_adultos_mayores++;
    }
    // Si edad baja es igual a 0, o edad es menor que edad_baja, el resultado es igual a edad.
    if (edad_baja === 0 || edad < edad_baja) {
        edad_baja = edad;
    }
    // Si edad_alta es igual a 0, o edad es mayor que edad_alta, el resultado es igual a edad.
    if (edad_alta === 0 || edad > edad_alta) {
        edad_alta = edad;
    }
}

// Calcular el promedio
let promedio_edad = suma_edades / 10;

// Mostrar resultados en la página.
document.getElementById('resultado').innerHTML =
    'Menores de 18: ' + edad_menores + '<br>' +
    'Mayores de 18: ' + edad_mayores + '<br>' +
    'Adultos mayores (60+): ' + edad_adultos_mayores + '<br>' +
    'Edad más baja: ' + edad_baja + '<br>' +
    'Edad más alta: ' + edad_alta + '<br>' +
    'Promedio de edades: ' + promedio_edad.toFixed(2);

