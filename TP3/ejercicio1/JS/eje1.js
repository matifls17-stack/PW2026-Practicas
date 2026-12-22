//titulo de la pagina
const nuevotitulo = document.getElementById("titulo");
console.log(nuevotitulo.textContent);
nuevotitulo.textContent="Curriculum Vitae";
const titu=document.title;
console.log(titu);
//link de la pagina
const linkdepag=document.URL;
console.log("link de la pagina",linkdepag);
//cambiar color del nombre
const nombre=document.getElementById("nombre");
nombre.classList.add("color");
//estilo del titulo principal
const tituprincipal=document.getElementById("tituprincipal");
tituprincipal.style.color="blue";