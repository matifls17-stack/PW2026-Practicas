//seleccion del titulo del documento y modificación del mismo
const titulo = document.getElementById("titulo");
titulo.textContent = "Formulario de Inscripción a Curso";
//seleccion campos de formulario y consulta
const campos = document.querySelectorAll("#campo");
console.log("Número de campos:", campos.length);
//recorrido de los campos y modificación de su clase
campos.forEach((campo) => {
    campo.classList.add("campo-formulario");
});
//creacion de seccion informativa nueva
const seccionInfo = document.createElement("section");
//contenido y clase de la seccion informativa
const info = document.createElement("h4");
info.textContent = "A tener en cuenta";
const parrafo = document.createElement("p");
parrafo.textContent = "Por favor, asegúrese de completar todos los campos obligatorios antes de enviar el formulario.";
info.appendChild(parrafo);
seccionInfo.appendChild(info);
campos[campos.length -2].appendChild(seccionInfo);
seccionInfo.classList.add("info-formulario");
//seleccion del campo Datos personales y modificacion de su atributo placeholder
const campoalterado= document.getElementById("nombre");
console.log("Campo alterado:", campoalterado);
campoalterado.placeholder = "Ingrese su nombre";
//seleccion del campo Condiciones, en este caso Confirmación y cambio de clase CSS
campos[campos.length -1].classList.add("condiciones");