
// Elementos del formulario

const formulario = document.getElementById("formularioCita");
const fecha = document.getElementById("fecha");
const mensaje = document.getElementById("mensaje");

// Obtener fecha actual

const hoy = new Date();

const fechaActual =
    hoy.getFullYear() + "-" +
    String(hoy.getMonth() + 1).padStart(2, "0") + "-" +
    String(hoy.getDate()).padStart(2, "0");

// Impedir fechas anteriores

fecha.min = fechaActual;

// Agendar cita

formulario.addEventListener("submit", function(evento) {

    evento.preventDefault();

    mensaje.classList.add("d-none");

    // Obtener los datos

    const cita = {

        id: Date.now(),

        propietario: document.getElementById("propietario").value,

        telefono: document.getElementById("telefono").value,

        correo: document.getElementById("correo").value,

        mascota: document.getElementById("mascota").value,

        tipo: document.getElementById("tipo").value,

        servicio: document.getElementById("servicio").value,

        fecha: document.getElementById("fecha").value,

        hora: document.getElementById("hora").value,

        motivo: document.getElementById("motivo").value,

        estado: "Pendiente"

    };

    // Validar fecha y hora

    const fechaCita = new Date(
        cita.fecha + "T" + cita.hora
    );

    if (fechaCita <= new Date()) {

        alert("Selecciona una fecha y hora futuras.");

        return;

    }

    try {

        // Recuperar citas anteriores

        let citas = JSON.parse(
            localStorage.getItem("citas")
        ) || [];

        // Agregar cita nueva

        citas.push(cita);

        // Guardar cita

        localStorage.setItem(
            "citas",
            JSON.stringify(citas)
        );

        // Limpiar formulario

        formulario.reset();

        // Mostrar mensaje

        mensaje.textContent =
            "¡Solicitud de cita guardada correctamente para " +
            cita.mascota + "!";

        mensaje.classList.remove("d-none");

    } catch (error) {

        alert("No se pudo guardar la cita.");

        console.error(error);

    }

});

// Ocultar mensaje al limpiar

formulario.addEventListener("reset", function() {

    mensaje.classList.add("d-none");

});

// Seleccionar el servicio enviado desde el catálogo.
const servicioSolicitado = new URLSearchParams(location.search).get("servicio");
const selectorServicio = document.getElementById("servicio");
if (Array.from(selectorServicio.options).some(op => op.value === servicioSolicitado)) {
    selectorServicio.value = servicioSolicitado;
}
