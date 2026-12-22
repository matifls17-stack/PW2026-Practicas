//información principal del producto
const producto = document.getElementById("caracteristicas");
//creación de un elemento li para agregar una nueva característica
const caracteristicas = document.createElement("li");
//asigno contenido al elemento li
caracteristicas.textContent = "Suspensión delantera con 100 mm de recorrido";
//agrego clase css
caracteristicas.classList.add("caracteristica-nueva");
//inserto el elemento li a la lista de características
producto.appendChild(caracteristicas);
//elimino el primer li de la lista
const primerLi = document.querySelector("#caracteristicas li");
primerLi.remove();