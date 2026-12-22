//consulta y cambio de imagen
const imagen=document.getElementById("foto");
console.log(imagen.getAttribute("src"));
console.log(imagen.getAttribute("alt"));
imagen.setAttribute("src","img/descarga (1).jfif");
imagen.setAttribute("alt","imagen de hoja");
//cambio de texto en recomendacion
const recomendacion=document.getElementById("recomendacion");
recomendacion.textContent="Acá hay unos tips para que este plato te quede de lujo:";
//lista de ingredientes con estilo
const ingredientes=document.getElementById("ingredient");
ingredientes.style.color="green";
const polenta=document.getElementById("polenta");
polenta.style.color="darkblue";