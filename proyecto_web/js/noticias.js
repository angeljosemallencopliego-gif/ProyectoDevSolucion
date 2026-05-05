fetch('data/noticias.json')
.then(res => res.json())
.then(data => {
const contenedor = document.getElementById('noticias');
data.forEach(n => {
contenedor.innerHTML += `<h3>${n.titulo}</h3><p>${n.texto}</p>`;
});
});