function crearTag(nombreTag) {
    return document.createElement(nombreTag);
}

function ponerTextoAElemento(texto, elemento) {
    elemento.innerText = texto;
}

function agregarAlBody(elemento) {
    document.body.appendChild(elemento);
}

function crearTagConTexto(tag, texto) {
    var nuevoElemento = crearTag(tag);
    ponerTextoAElemento(texto, nuevoElemento);
    return nuevoElemento;
}

function crearTagConTextoYAgregar(tag, texto) {
    var nuevoElemento = crearTagConTexto(tag, texto);
    agregarAlBody(nuevoElemento);
}
