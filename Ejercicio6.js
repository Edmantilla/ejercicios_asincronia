// Crear una promesa que simule un proceso que puede fallar 50% de las veces usando resolve y
// reject.
// Meta: entender .catch() y la importancia del manejo de errores.

const promesa = new Promise((resolve, reject) => {
    setTimeout(() => {
        const numero = Math.random();
        if (numero > 0.5) {
            resolve(numero);
        } else {
            reject(numero);
        }
    }, 1000);
});

promesa
    .then((numero) => {
        console.log("Promesa resuelta con el numero: " + numero);
    })
    .catch((numero) => {
        console.log("Promesa rechazada con el numero: " + numero);
    });


