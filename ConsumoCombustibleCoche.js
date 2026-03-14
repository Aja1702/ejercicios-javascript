// Función principal encapsulada para evitar variables globales
function calcularGastoCombustible() {
  // Validación de datos
  const obtenerDatoNumerico = (mensaje) => {
    let valor;
    do {
      valor = parseFloat(prompt(mensaje));
      if (isNaN(valor) || valor <= 0) {
        alert("Debes ingresar un número válido mayor que 0");
      }
    } while (isNaN(valor) || valor <= 0);
    return valor;
  };

  // Entrada de datos con validación
  const kmRecorridos = obtenerDatoNumerico("Ingrese los kilómetros recorridos:");
  const consumoPor100Km = obtenerDatoNumerico("Ingrese el consumo en litros cada 100 km:");
  const precioGasolina = obtenerDatoNumerico("Ingrese el precio actual de la gasolina por litro:");

  // Cálculos
  const consumoTotal = (kmRecorridos / 100) * consumoPor100Km;
  const costoTotal = consumoTotal * precioGasolina;

  // Mostrar resultados en el DOM de forma moderna
  const resultadoHTML = `
    <div class="resultado-combustible">
      <h2>Resultado del cálculo</h2>
      <p><strong>Distancia recorrida:</strong> ${kmRecorridos.toLocaleString()} km</p>
      <p><strong>Consumo por 100 km:</strong> ${consumoPor100Km} litros</p>
      <p><strong>Precio combustible:</strong> ${precioGasolina.toFixed(2)} €/litro</p>
      <p class="total-gasto">Gasto total estimado: <span>${costoTotal.toFixed(2)} €</span></p>
    </div>
  `;

  // Insertar en el DOM
  const contenedor = document.createElement('div');
  contenedor.innerHTML = resultadoHTML;
  document.body.appendChild(contenedor);

  // Estilos básicos embebidos (mejor práctica: usar CSS externo)
  const estilo = document.createElement('style');
  estilo.textContent = `
    .resultado-combustible {
      font-family: Arial, sans-serif;
      max-width: 500px;
      margin: 20px auto;
      padding: 20px;
      border: 1px solid #ddd;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    .total-gasto {
      font-weight: bold;
      margin-top: 15px;
      padding-top: 10px;
      border-top: 1px solid #eee;
    }
    .total-gasto span {
      color: #e63946;
      font-size: 1.2em;
    }
  `;
  document.head.appendChild(estilo);
}

// Ejecutar función principal
calcularGastoCombustible();