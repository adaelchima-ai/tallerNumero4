var claveAleatoria = Math.floor(Math.random() * 100) + 1;

function verificarIntento() {
    var valorIngresado = document.getElementById("prediccionInput").value;
    var areaMensaje = document.getElementById("mensajeRetro");

    if (valorIngresado.trim() === "") {
        areaMensaje.textContent = "¡Ingresa un valor numérico para tratar de adivinar!"; 
        return;
    }

    var intentoNumerico = Number(valorIngresado); 

    if (intentoNumerico === claveAleatoria) {
        areaMensaje.textContent = "¡ere un crack! ese era el número " + claveAleatoria + "!";
        document.getElementById("prediccionInput").disabled = true;
    } else if (intentoNumerico < claveAleatoria) {
        areaMensaje.textContent = "El número está más arriba 🔼";
    } else { 
        areaMensaje.textContent = "El número está más abajo 🔽";
    }
}