
document.addEventListener("DOMContentLoaded", () => {
    
    let totalVisitas = localStorage.getItem("contador_escolar");

    if (totalVisitas === null) {
        totalVisitas = 1;
    } else {
        totalVisitas = parseInt(totalVisitas) + 1;
    }

    localStorage.setItem("contador_escolar", totalVisitas);

    const displayElement = document.getElementById("count");
    if (displayElement) {
        displayElement.innerText = totalVisitas;
    }

    console.log("¡Bienvenido al sistema! Visita número: " + totalVisitas);
});