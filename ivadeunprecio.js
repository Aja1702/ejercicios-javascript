//Has hecho una compra y sabes el precio del producto y su iva. 
// Haz un script que te calcule el precio total que vas a pagar por tu compra.
//Te recuerdo que para calcular el total debes sumar al precio el resultado de multiplicasr precio por el iva y dividir por 100.

var precio = 300
var iva = 21
var TotalPrecioIva = precio+precio*iva/100
document.write(`Ejercicio 1 javascript: <br> 
    &nbsp;&nbsp;&nbsp; Compra producto: <br>
    &nbsp;&nbsp;&nbsp; 300 € + iva 21% = ${TotalPrecioIva}`);