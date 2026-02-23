// 1. Evento CLICK en el botón
document.getElementById("btnSaludo").addEventListener("click", function () {
    document.getElementById("textoSaludo").innerText = "¡Hola! Hiciste clic en el botón.";
});

// 2. Evento CHANGE en el input de texto
document.getElementById("campoTexto").addEventListener("change", function () {
    const texto = document.getElementById("campoTexto").value;
    document.getElementById("resultadoTexto").innerText = "Escribiste: " + texto;
});

// 3. Evento MOUSEOVER en la lista desplegable
document.getElementById("listaOpciones").addEventListener("mouseover", function () {
    document.getElementById("generoSeleccionado").innerText = "Seleccione un genero que lo identifique";
});

// Evento CHANGE para mostrar la opción seleccionada
document.getElementById("listaOpciones").addEventListener("change", function () {
    const genero = document.getElementById("listaOpciones").value;
    
    if(genero){
        document.getElementById("generoSeleccionado").innerText = "Genero elegido: " + genero;
    } else {
        document.getElementById("generoSeleccionado").innerText = "";
    }
});
