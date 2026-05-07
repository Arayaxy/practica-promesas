// variables 
const resultContainer = document.querySelector('.resultContainer')
const btn = document.querySelector('#btn')

// eventos

// Cuando el usuario haga clic en el botón:
btn.addEventListener("click", () => {
    //     Mostrar mensaje "Cargando..."
    resultContainer.textContent = "Cargando..."

    obtenerUsuario()
        .then((usuario) => {
            resultContainer.innerHTML = "";

            const pNombre = document.createElement("p");
            pNombre.innerHTML = `${usuario.nombre}`;

            const pCorreo = document.createElement("p");
            pCorreo.innerHTML = `${usuario.correo}`
            
            resultContainer.append(pNombre);
            resultContainer.append(pCorreo)
        }).catch((err) => {
            resultContainer.textContent = err;
        });
})
// FUNCIÓN obtenerUsuario()

//     Retornar una nueva promesa

//         Esperar 2 segundos

//         SI todo sale bien ENTONCES
//             devolver objeto usuario
//                 nombre
//                 correo
//         SI ocurre error ENTONCES
//             devolver error
//         FIN SI
const obtenerUsuario = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const ok = true;
            if (ok) {
                resolve({
                    nombre: "Iñigo ibarlucea",
                    correo: "Iñigo@micasa.com"
                });

            } else {
                reject("No se han podido conseguir datos")
            }
        }, 2000)
    })
}
