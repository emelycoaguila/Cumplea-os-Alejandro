// ==========================
// BOTÓN ENTRAR
// ==========================

function entrar() {

    let nombre = document.getElementById("nombre").value.trim();

    if(nombre == ""){

        alert("😊 Escribe tu nombre para entrar.");

        return;

    }

    // Guardar el nombre

    localStorage.setItem("visitante", nombre);

    // Ir a la siguiente página

    window.location.href = "sorpresa.html";

}


// ==========================
// MOSTRAR SALUDO
// ==========================

if(window.location.pathname.includes("sorpresa.html")){

    let visitante = localStorage.getItem("visitante");

    if(visitante == null){

        visitante = "Amigo";

    }

    document.getElementById("saludo").innerHTML =
    "🎉 ¡Bienvenido " + visitante + "! 🎉";

}



// ==========================
// VOLVER
// ==========================

function volver(){

    window.location.href = "index.html";

}