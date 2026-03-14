// Un poco de interactividad. 
// En este ejercicio debes escribir un programa que lea el nombre del usuario y 
// salude con un "Hola" seguido del nombre del usuario.
// Para leer el nombre usa un prompt con un texto indicativo como "Escribe tu nombre"

let nombre = prompt("Dime tu nombre: ");
let saludo = "Hola "+ nombre;
document.write(`Ejercicio 3 javascript: <br>
    &nbsp;&nbsp;&nbsp; Saludo interactivo <br>
    &nbsp;&nbsp;&nbsp; Hola ${saludo}`);
    