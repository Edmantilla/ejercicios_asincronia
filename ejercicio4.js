// Ejercicio:
// Crear tres procesos consecutivos(por ejemplo: tomar datos → procesar datos → mostrar
// resultado), cada uno con un setTimeout, y enlazarlos mediante callbacks.

const tomarDatos = (callback) => {
    setTimeout(() => {
        console.log("Datos tomados");
        callback();
    }, 1000);
}

const procesarDatos = (callback) => {
    setTimeout(() => {
        console.log("Datos procesados");
        callback();
    }, 1000);
}

const mostrarResultado = () => {
    console.log("Resultado mostrado");
}

tomarDatos(() => {
    procesarDatos(() => {
        mostrarResultado();
    });
});


