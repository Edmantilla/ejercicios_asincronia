// Convertir el ejercicio anterior en una estructura basada en Promesas con .then().

const tomarDatos = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Datos tomados");
            resolve();
        }, 1000);
    });
}

const procesarDatos = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Datos procesados");
            resolve();
        }, 1000);
    });
}

const mostrarResultado = () => {
    console.log("Resultado mostrado");
}

tomarDatos()
    .then(procesarDatos)
    .then(mostrarResultado);

