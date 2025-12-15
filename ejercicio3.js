// Ejercicio:
// Crear una función llamada procesarPedido que simule un pedido de comida con un setTimeout de
// 3 segundos y que reciba un callback para mostrar un mensaje final, por ejemplo: “Pedido
// entregado”.

const procesarPedido = (callback) => {
    setTimeout(() => {
        console.log("Pedido entregado");
        callback();
    }, 3000);
}

procesarPedido(() => {
    console.log("Pedido");
});

