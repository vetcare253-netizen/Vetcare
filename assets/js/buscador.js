// Buscador de secciones de VetCare (sin servidor).
const raizVetCare = new URL("../../", document.currentScript.src);
document.querySelectorAll("[data-vetcare-buscar]").forEach(form => {
    form.addEventListener("submit", event => {
        event.preventDefault();
        const input = form.querySelector("input");
        const q = input.value.normalize("NFD").replace(/[\\u0300-\\u036f]/g, "").toLowerCase().trim();
        const opciones = [
            [/cita|agend/, "pages/citas.html"],
            [/vacun|consulta|servicio|veterin|peluquer|desparas|odontolog|urgencia|hospital/, "pages/servicios.html"],
            [/registr|cuenta/, "pages/registrar.html"],
            [/sesion|login|ingresar/, "pages/login.html"],
            [/contrasen|recuper/, "pages/recuperar.html"],
            [/producto|alimento|comida/, "index.html#productos"],
            [/mascota|perro|gato|animal/, "index.html#mascotas"],
            [/cliente|testimonio/, "index.html#clientes"],
            [/contact|telefono/, "index.html#contacto"],
            [/inicio|principal/, "index.html"]
        ];
        const resultado = opciones.find(([patron]) => patron.test(q));
        if (resultado) location.href = new URL(resultado[1], raizVetCare).href;
        else alert("No encontramos esa sección. Prueba con citas, productos, mascotas o contacto.");
    });
});
