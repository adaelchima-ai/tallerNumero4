
function generarEstructura(tipoTag) {
  return document.createElement(tipoTag);
}

function aplicarEtiquetaTexto(contenido, elemento) {
  elemento.textContent = contenido; 
}

function adjuntarNodo(hijo, padre) {
  padre.appendChild(hijo);
}

function adjuntarACuerpo(etiqueta) {
  document.body.appendChild(etiqueta);
}

function construirElementoConTexto(tag, texto) {
  var nodo = generarEstructura(tag);
  aplicarEtiquetaTexto(texto, nodo);
  return nodo;
}

function dibujarConTextoEnContenedor(tag, texto) {
  var nodo = construirElementoConTexto(tag, texto);
  adjuntarACuerpo(nodo); 
  return nodo;
}