// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

// 1️⃣ Variables iniciales
let amigos = [];

// 2️⃣ Función para asignar texto a un elemento HTML
function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

// 3️⃣ Función para agregar un amigo
function agregarAmigo() {
    let input = document.getElementById('amigo');
    let nombre = input.value.trim();

    if (nombre === "") {
        alert("Por favor, inserte un nombre.");
        return;
    }

    // Si había un sorteo mostrado, lo limpiamos al empezar una nueva lista
    asignarTextoElemento('#resultado', "");

    amigos.push(nombre);
    input.value = "";
    actualizarLista();
}

// 4️⃣ Función para actualizar la lista en pantalla
function actualizarLista() {
    let lista = document.getElementById('listaAmigos');
    lista.innerHTML = "";

    for (let i = 0; i < amigos.length; i++) {
        let li = document.createElement("li");
        li.textContent = amigos[i];
        lista.appendChild(li);
    }
}

// 5️⃣ Función para sortear un amigo y limpiar lista
function sortearAmigo() {
    if (amigos.length === 0) {
        alert("No hay amigos para sortear.");
        return;
    }

    let indiceAleatorio = Math.floor(Math.random() * amigos.length);
    let amigoSorteado = amigos[indiceAleatorio];

    asignarTextoElemento(
        '#resultado',
        `<li>El amigo secreto es <strong>${amigoSorteado}</strong></li>`
    );

    // Limpiar lista y array después del sorteo
    amigos = [];
    actualizarLista();
}
