const producto = document.getElementById("producto");
const plazo = document.getElementById("plazo");
const extras = document.querySelectorAll(".extra");
const total = document.getElementById("total");

function calcular(){
let precio = parseInt(producto.value);
extras.forEach(e => { if(e.checked) precio += parseInt(e.value); });
if(plazo.value && plazo.value < 3) precio *= 0.9;
total.textContent = precio;
}

producto.addEventListener("change", calcular);
plazo.addEventListener("input", calcular);
extras.forEach(e => e.addEventListener("change", calcular));