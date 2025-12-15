// Ejercicio integrador 1: Simular un proceso de “consulta de usuario”
// 1. “Buscar usuario” (promesa de 1 segundo)
// 2. “Consultar permisos” (promesa de 2 segundos)
// 3. “Generar reporte final” (promesa de 1 segundo)

// ==========================================
// VERSION 1: CALLBACKS
// ==========================================
console.log("=== INICIO DE VERSIÓN CALLBACKS ===");

function buscarUsuarioCb(callback) {
    setTimeout(() => {
        console.log("Ver. Callbacks: Usuario encontrado");
        callback();
    }, 1000);
}

function consultarPermisosCb(callback) {
    setTimeout(() => {
        console.log("Ver. Callbacks: Permisos verificados");
        callback();
    }, 2000);
}

function generarReporteCb(callback) {
    setTimeout(() => {
        console.log("Ver. Callbacks: Reporte generado");
        callback();
    }, 1000);
}

// Ejecución Callbacks
buscarUsuarioCb(() => {
    consultarPermisosCb(() => {
        generarReporteCb(() => {
            console.log("=== FIN DE VERSIÓN CALLBACKS ===\n");
            iniciarVersionPromesas(); // Cadena a siguiente versión
        });
    });
});


// ==========================================
// VERSION 2: PROMESAS
// ==========================================
function iniciarVersionPromesas() {
    console.log("=== INICIO DE VERSIÓN PROMESAS ===");

    const buscarUsuario = () => {
        return new Promise((resolve) => {
            setTimeout(() => {
                console.log("Ver. Promesas: Usuario encontrado");
                resolve();
            }, 1000);
        });
    };

    const consultarPermisos = () => {
        return new Promise((resolve) => {
            setTimeout(() => {
                console.log("Ver. Promesas: Permisos verificados");
                resolve();
            }, 2000);
        });
    };

    const generarReporte = () => {
        return new Promise((resolve) => {
            setTimeout(() => {
                console.log("Ver. Promesas: Reporte generado");
                resolve();
            }, 1000);
        });
    };

    // Ejecución Promesas
    buscarUsuario()
        .then(consultarPermisos)
        .then(generarReporte)
        .then(() => {
            console.log("=== FIN DE VERSIÓN PROMESAS ===\n");
            iniciarVersionAsync(); // Cadena a siguiente versión
        });
}


// ==========================================
// VERSION 3: ASYNC/AWAIT
// ==========================================
function iniciarVersionAsync() {
    console.log("=== INICIO DE VERSIÓN ASYNC/AWAIT ===");

    // Reutilizamos las funciones de promesas
    const buscarUsuario = () => {
        return new Promise((resolve) => {
            setTimeout(() => {
                console.log("Ver. Async/Await: Usuario encontrado");
                resolve();
            }, 1000);
        });
    };

    const consultarPermisos = () => {
        return new Promise((resolve) => {
            setTimeout(() => {
                console.log("Ver. Async/Await: Permisos verificados");
                resolve();
            }, 2000);
        });
    };

    const generarReporte = () => {
        return new Promise((resolve) => {
            setTimeout(() => {
                console.log("Ver. Async/Await: Reporte generado");
                resolve();
            }, 1000);
        });
    };

    const ejecutarProcesoAsync = async () => {
        try {
            await buscarUsuario();
            await consultarPermisos();
            await generarReporte();
            console.log("=== FIN DE VERSIÓN ASYNC/AWAIT ===");
        } catch (error) {
            console.error("Error:", error);
        }
    };

    ejecutarProcesoAsync();
}

