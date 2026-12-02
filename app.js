console.log("TECHNOVA SST está funcionando correctamente");

document.addEventListener("DOMContentLoaded", function() {

    document.getElementById("contenedorMatriz").innerHTML =
        "<p>En este módulo aparecerá la matriz interactiva de peligros.</p>";

    document.getElementById("contenedorPausas").innerHTML =
        "<p>Aquí estarán las rutinas de pausas activas.</p>";

    document.getElementById("contenedorTemporizador").innerHTML =
        "<p>Aquí estará el temporizador de descansos.</p>";

    document.getElementById("contenedorGaleria").innerHTML =
        "<p>Aquí aparecerán las fotografías de antes y después.</p>";

    document.getElementById("contenedorGlosario").innerHTML =
        "<p>Aquí aparecerán los 30 términos de SST.</p>";

    document.getElementById("contenedorErgonomia").innerHTML =
        "<p>Aquí estará el diseño del puesto de trabajo ideal.</p>";

    document.getElementById("contenedorQA").innerHTML =
        "<p>Aquí estará la lista de chequeo de calidad y ergonomía.</p>";

});