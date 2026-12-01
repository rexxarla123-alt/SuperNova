
// MENSAJE DE BIENVENIDA EN LA CONSOLA
console.log("Bienvenido a Brainrot Server");

// MOSTRAR MENSAJE AL CARGAR LA PAGINA
window.addEventListener("load", function() {
    console.log("La página se ha cargado correctamente.");
});

// EFECTO DE DESPLAZAMIENTO SUAVE
document.querySelectorAll('a[href^="#"]').forEach(function(enlace) {

    enlace.addEventListener("click", function(evento) {

        const destino = document.querySelector(
            this.getAttribute("href")
        );

        if (destino) {
            evento.preventDefault();

            destino.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});
