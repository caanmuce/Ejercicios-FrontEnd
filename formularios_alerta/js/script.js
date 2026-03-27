document.addEventListener("DOMContentLoaded", function() {
    const form = document.getElementById("form");
    form.addEventListener("submit", function(event) {
        event.preventDefault();
        let nombre = document.getElementById("nombre").value;
        let email = document.getElementById("email").value;
        let mensaje = document.getElementById("mensaje").value;

        Swal.fire({
                title: "¿Deseas enviar el formulario?",
                text: "¡Asegúrate de que toda la información sea correcta!",
                icon: 'warning',
                showCancelButton: true,
                confirmButtonText: 'Sí, enviar',
                cancelButtonText: 'Cancelar'
            }).then((result) => {
                if (result.isConfirmed) {

                    console.log("Nombre: ", nombre);
                    console.log("Email: ", email);
        console.log("Mensaje: ", mensaje);

                    let datos = `nombre: ${nombre}<br>
                 email: ${email}<br>
                 mensaje: ${mensaje}`;
        document.getElementById("respuesta").innerHTML = `<div style='background: #33ff00;
                                                                        color: #fff;    
                                                                        padding: 10px;
                                                                        border-radius: 3px;
                                                                        margin-top: 20px;
                                                                        width: 300px;
                                                                        margin-left: auto;
                                                                        margin-right: auto;
                                                                        text-align: center;'>
                                                            ${datos}
                                                     </div>`;
        document.getElementById("form").reset();

                    
                    Swal.fire({
                        title: "Registro exitoso",
                        text: `Bienvenido ${nombre}, tu mensaje fue enviado correctamente.`,
                        icon: 'success',
                        confirmButtonText: 'Aceptar'
                    });
                }
            });
    });
});
