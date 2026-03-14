// En este ejercicio vas a pedir al usuario que teclee tres números enteros y 
// el script mostrará como resultado el valor medio de los tres.
// Recuerda que la media de tres números se calcula sumando los tres y dividiendo entre 3.

let num1 = parseInt(prompt("Dime el numero 1, por favor:"));
let num2 = parseInt(prompt("Dime el numero 2, por favor:"));
let num3 = parseInt(prompt("Dime el numero 3, por favor:"));
let mediadeTres = (num1 + num2 + num3)/3;
document.write(`Ejercicio 4 javascript: <br>
    &nbsp;&nbsp;&nbsp; Sacar la media de tres numeros introducidos por parametros <br>
    &nbsp;&nbsp;&nbsp; ${num1}, ${num2}, ${num3} => ${mediadeTres}`);