// Cambio de unidades.
// en este ejercicio debes convertir a segundos una medida de tiempo dada en horas y minutos.
// Recuerda una hora son 60 minutos y cada minuto son 60 segundos.

let horas = parseInt(prompt("Dime una hora de 0-24:"));
let minutos = parseInt(prompt("Dime un minuto de 0-60"));
let segundos = parseInt(prompt("Dime un segundo de 0-60"));

let segundosH = horas*3600;
let segundosM = minutos*60;
let segundosS = segundos;

let segundosT = segundosH + segundosM +segundosS;

document.write(`Ejercicio 6 javascript: <br>
    &nbsp;&nbsp;&nbsp; Unidades de tiempo <br>
    &nbsp;&nbsp;&nbsp; Los segundos que hay en ${horas} horas, ${minutos} minutos y ${segundos} es ${segundosT}`);