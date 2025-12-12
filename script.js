// JavaScript Document

console.log("JS cargado correctamente"); 

const imagenes = [
    "media/bauhaus.png",
    "media/folleto.png",
    "media/helados.png"
];

let index = 0;
const img = document.getElementById("imagenCarrusel");

document.querySelector(".next").addEventListener("click", () => {
    index = (index + 1) % imagenes.length;
    img.src = imagenes[index];
});

document.querySelector(".prev").addEventListener("click", () => {
    index = (index - 1 + imagenes.length) % imagenes.length;
    img.src = imagenes[index];
});