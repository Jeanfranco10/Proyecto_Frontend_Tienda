// Obtén una lista de todos los botones con la clase "boton"
const botones = document.querySelectorAll(".botonAgregar");

// Define la función de manejo de clic
function mostrarMensaje() {
    alert("¡Hola! Agregaste un producto.");
}

// Asigna la función de manejo de clic a todos los botones
botones.forEach(boton => {
    boton.addEventListener("click", mostrarMensaje);
});




  
