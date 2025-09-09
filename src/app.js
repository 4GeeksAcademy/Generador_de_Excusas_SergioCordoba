let who = ['The dog', 'My grandma', 'The mailman', 'My bird']; // Estos son los Arrays = Lista de opciones para generar las excusas.
let action = ['ate', 'peed', 'crushed', 'broke'];
let what = ['my homework', 'my phone', 'the car'];
let when = ['before the class', 'when I was sleeping', 'while I was exercising', 'during my lunch', 'while I was praying'];

function generateExcuse() {
    let randomWho = who[Math.floor(Math.random() * who.length)]; // Math.random: es una funcion de JavaScript que genera un número decimal aleatorio entre 0 y 1, pero nunca llega exactamente a 1. (por ejemplo, 0.123, 0.789, 0.005, etc.).
    let randomAction = action[Math.floor(Math.random() * action.length)] // Math.floor: redondea un número decimal hacia abajo al entero más cercano. Ejemplo: 3.9 = 3; 2.1 = 2 
    let randomWhat = what[Math.floor(Math.random() * what.length)] // El length te dice cuantos elementos tiene ese array: Por ejemplo: what.length = ['my homework', 'my phone', 'the car']. Son 4 cadenas (arrays)
    let randomWhen = when[Math.floor(Math.random() * when.length)] 
    // Ejemplo detallado: Math. random: 0.456; who.length es 4, así que 0.456 * 4 = 1.824 y Math.floor redondea hacia abajo es decir sería 1 entonces who es Grandma.//
    return randomWho + ' ' + randomAction + ' ' + randomWhat + ' ' + randomWhen + '.'; // Esto es lo que devuelve el sistema y que vemos en la pagina web
}

window.onload = function() {
    let excuse = generateExcuse(); // Llama a la función para obtener la excusa

    document.getElementById('excuse').innerHTML = excuse; // Busca el elemento HTML por su id y cambia su contenido
}
