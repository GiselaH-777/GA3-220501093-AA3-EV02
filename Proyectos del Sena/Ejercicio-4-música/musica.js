// Gustos musicales

// Variables
let personas = [
    {
        nombre: "Laura",
        cedula: 123,
        nacimiento: "2024",
        correo: "camila@gmail.com",
        residencia: "itagui",
        origen: "Colombia",
        canciones: [
            { artista: "Juli", titulo: "tu" },
            { artista: "Antonio solis", titulo: "Me gustas" },
            { artista: "Camila", titulo: "Mientes" },
        ],
    },
];

// Bucle para el menú de opciones
let opcionMenu;
let salidaHTML = "";
do {
    opcionMenu = Number(prompt("Menú:\n1: Agregar persona\n2: Mostrar persona\n3: Salir"));

    if (opcionMenu === 1) {
        // Opción 1: Agregar persona
        let nuevaPersona = {};
        nuevaPersona.nombre = prompt("Digite su nombre");
        nuevaPersona.cedula = prompt("Digite su cedula");
        nuevaPersona.nacimiento = prompt("Digite su nacimiento");
        nuevaPersona.correo = prompt("Digite su correo");
        nuevaPersona.residencia = prompt("Digite su residencia");
        nuevaPersona.origen = prompt("Digite su origen");

        nuevaPersona.canciones = [];
        for (let i = 0; i < 3; i++) {
            let artista = prompt("Artista de la canción " + (i + 1) + ":");
            let titulo = prompt("Título de la canción " + (i + 1) + ":");
            nuevaPersona.canciones.push({ artista: artista, titulo: titulo });
        }

        personas.push(nuevaPersona);
        alert("Persona agregada con éxito.");

    } else if (opcionMenu === 2) {
        // Opción 2: Mostrar persona
        if (personas.length === 0) {
            alert("No hay personas para mostrar.");
            continue;
        }

        let posicionPersona = Number(prompt("Ingrese la posición de la persona (0 a " + (personas.length - 1) + ")"));
        if (posicionPersona >= 0 && posicionPersona < personas.length) { // (&& significa "and" esto entra en las funciones boleanas)
            let datos = personas[posicionPersona];
            // Construir el HTML para mostrar la información
            salidaHTML = "<h3>Información de la persona</h3>";
            salidaHTML += "<p><strong>Nombre:</strong> " + datos.nombre + "</p>";
            salidaHTML += "<p><strong>Cédula:</strong> " + datos.cedula + "</p>";
            salidaHTML += "<p><strong>Nacimiento:</strong> " + datos.nacimiento + "</p>";
            salidaHTML += "<p><strong>Correo:</strong> " + datos.correo + "</p>";
            salidaHTML += "<p><strong>Residencia:</strong> " + datos.residencia + "</p>";
            salidaHTML += "<p><strong>Origen:</strong> " + datos.origen + "</p>";
            salidaHTML += "<h3>Canciones favoritas</h3><ul>";

            // Bucle para mostrar las canciones
            for (let i = 0; i < datos.canciones.length; i++) {
                salidaHTML += "<li><strong>Canción " + (i + 1) + ":</strong> " + datos.canciones[i].artista + " - \"" + datos.canciones[i].titulo + "\"</li>";
            }
            salidaHTML += "</ul>";

        } else {
            alert("Posición no válida.");
        }

    } else if (opcionMenu !== 3) {
        // Opción no válida
        document.getElementById('resultado').innerHTML = salidaHTML;
    }
    
} while (opcionMenu !== 3);

// Mensaje de salida en la consola
salidaHTML += "<h3>Saliendo del programa. ¡Hasta luego!</h3>";
document.getElementById('resultado').innerHTML = salidaHTML;