// 1. Explorando la asincronía básica
// Ejercicio:
// Escribe un código que imprima “Inicio”, luego una operación con setTimeout que tarde 2 segundos
// y finalmente “Fin”.

console.log("Inicio");

setTimeout(() => {
    console.log("2 segundos");
}, 2000);

console.log("Fin");

