const imagen=document.getElementById("foto");
console.log(imagen.getAttribute(src));
console.log(imagen.getAttribute(alt));
imagen.setAttribute("src","img/descarga(1).jfif");
imagen.setAttribute("alt","imagen de hoja");
const recomendacion=document.getElementById("recomendacion");
recomendacion.textContent="Acá hay unos tips para que este plato te quede de lujo:";