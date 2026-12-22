//cantidad de peliculas encontradas
const cantidadPeliculas = document.querySelectorAll("#peli");
console.log("Cantidad de peliculas encontradas: " + cantidadPeliculas.length);
//contenido de cada pelicula
cantidadPeliculas.forEach((peli) => {
    console.log(peli.textContent);
})
//agregar una clase a cada pelicula
cantidadPeliculas.forEach((peli) => {
    peli.classList.add("pelicula");
})
//modificar el contenido de la primera pelicula
const primeraPeli = cantidadPeliculas[0];
primeraPeli.textContent = "El señor de los anillos";
console.log("Contenido de la primera pelicula modificado: " + primeraPeli.textContent);