// Laura Yisela de la Luz Galeano Higinio.
// Ejercicio 1: Figuras Geométricas

// Se le solicita al usuario que ingrese el nombre de la figura geométrica y el cálculo que desea realizar.
let figura = prompt('Ingrese el nombre de la figura geométrica: triangulo, rectangulo, cuadraro, circulo');
let calculo = prompt('Ingrese el cálculo que desea realizar: perimetro, area');
// Se declara esta variable para el resultado del cálculo.
let resultado;

if(figura === "triangulo"){
    if(calculo === 'perimetro'){
        let lado_a = parseFloat(prompt('Ingrese el valor del lado a: '));
        let base_b = parseFloat(prompt('Ingrese el valor del base b: '));
        let lado_c = parseFloat(prompt('Ingrese el valor del lado c: '));
        resultado = lado_a + base_b + lado_c;
        document.getElementById('resultado').innerHTML = 'El perimetro del triangulo, es: ' + resultado;
    }else if(calculo === "area"){
        let base_b = parseFloat(prompt('Ingrese el valor de la base: '));
        let altura_h = parseFloat(prompt('Ingrese el valor de la altura: '));
        resultado = (base_b * altura_h) / 2;
        document.getElementById("resultado").innerHTML = 'El área del triangulo, es: ' + resultado;
    }
}

// Cuadrado:
if(figura === "cuadrado"){
    if(calculo === 'perimetro'){
        let lado = parseFloat(prompt('Ingrese el valor del lado: '));
        resultado = 4 * lado
        document.getElementById('resultado').innerHTML = 'El perimetro del cuadrado, es: ' + resultado;
    }else if(calculo === "area"){
        let lado = parseFloat(prompt('Ingrese el valor del lado: '));
        resultado = lado * lado
        document.getElementById("resultado").innerHTML = 'El área del cuadrado, es: ' + resultado;
    }
}

// Rectángulo:
if(figura === "rectangulo"){
    if(calculo === 'perimetro'){
        let lado = parseFloat(prompt('Ingrese el valor del lado: '));
        let base = parseFloat(prompt('Ingrese el valor del base: '));
        resultado = 2 * (lado + base)
        document.getElementById('resultado').innerHTML = 'El perimetro del rectángulo, es: ' + resultado;
    }else if(calculo === "area"){
        let lado = parseFloat(prompt('Ingrese el valor del lado: '));
        let base = parseFloat(prompt('Ingrese el valor del base: '));
        resultado = lado * base
        document.getElementById("resultado").innerHTML = 'El área del rectángulo, es: ' + resultado;
    }
}

// Círculo:
if(figura === "circulo"){
    if(calculo === 'perimetro'){
        let radio = parseFloat(prompt('Ingrese el valor del radio: '));
        resultado = 2 * (Math.PI * radio * radio)
        document.getElementById('resultado').innerHTML = 'El perimetro del círculo, es: ' + resultado;
        +resultado.toFixed(3)
    }else if(calculo === "area"){
        let radio = parseFloat(prompt('Ingrese el valor del radio: '));
        resultado = Math.PI * radio * radio
        document.getElementById("resultado").innerHTML = 'El área del círculo, es: ' + resultado;
        +resultado.toFixed(3)
    }
}

