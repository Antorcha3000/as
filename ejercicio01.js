// archivo script.js (asegúrate que tenga extensión .js)
let valor = 100;
const mensaje = document.getElementById('mensaje');

if (valor === 100) {
  mensaje.textContent = "🎉 ¡Felicitaciones! El valor es exactamente 100.";
} else {
  mensaje.textContent = "El valor no es 100.";
}
