var baseDeDatosAlumnos = [];

function registrarNuevoAlumno() {
   
    var nombreAlumno = document.getElementById("inputNombre").value;
    var edadAlumno = document.getElementById("inputEdad").value;
    var codigoRegistro = document.getElementById("inputCodigo").value;
    var zonaMensaje = document.getElementById("outputMensaje");

    if (nombreAlumno.trim() === "" || edadAlumno.trim() === "" || codigoRegistro.trim() === "") {
        zonaMensaje.textContent = "❗️ Error: Todos los campos deben estar llenos.";
        return;
    }

    const codigoExistente = baseDeDatosAlumnos.some(alumno => alumno.idRegistro === codigoRegistro);
    if (codigoExistente) {
        zonaMensaje.textContent = " Error: Este código de registro ya se encuentra en el sistema.";
        return;
    }

    baseDeDatosAlumnos.push({ nombre: nombreAlumno, edadValor: parseInt(edadAlumno), idRegistro: codigoRegistro });
    zonaMensaje.textContent = " Miembro registrado exitosamente en el sistema.";
    
    document.getElementById("inputNombre").value = "";
    document.getElementById("inputEdad").value = "";
    document.getElementById("inputCodigo").value = "";
}

function localizarAlumnoPorCodigo() {
    var codigoABuscar = document.getElementById("inputBuscarCodigo").value;
    var zonaMensaje = document.getElementById("outputMensaje");
    
    if (codigoABuscar.trim() === "") {
        zonaMensaje.textContent = "Por favor, ingrese un código para buscar.";
        return;
    }

    let alumnoEncontrado = null;
    for (const alumno of baseDeDatosAlumnos) {
        if (alumno.idRegistro === codigoABuscar) {
            alumnoEncontrado = alumno;
            break;
        }
    }

    if (alumnoEncontrado) {
        zonaMensaje.textContent = `Datos encontrados: Nombre: ${alumnoEncontrado.nombre}, Edad: ${alumnoEncontrado.edadValor}, Código: ${alumnoEncontrado.idRegistro}`;
    } else {
        zonaMensaje.textContent = "No se encontró ningún estudiante con ese código.";
    }
}