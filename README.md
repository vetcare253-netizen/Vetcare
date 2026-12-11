# VetCare

## Estructura del proyecto

```text
VetCare/
├── index.html
├── pages/
│   ├── login.html
│   ├── registrar.html
│   └── recuperar.html
├── assets/
│   ├── css/
│   │   └── index.css
│   └── img/
│       └── (imágenes originales del proyecto)
└── README.md
```

## Cómo ejecutar

1. Descomprime la carpeta.
2. Abre `index.html` en un navegador.
3. Para probar el registro, entra en **Registrarse**.
4. Para iniciar sesión, usa la cuenta creada en ese mismo navegador.

## Notas

- Se conservaron los archivos HTML, el CSS y las imágenes originales.
- Se actualizaron las rutas relativas para reflejar la nueva estructura.
- Bootstrap 5.3.3 continúa cargándose desde jsDelivr, por lo que se necesita conexión a Internet para sus estilos.
- El registro y el inicio de sesión usan `LocalStorage` del navegador; los datos no se sincronizan entre dispositivos ni navegadores.
- La imagen de productos que apuntaba a `./img/productos.jpg` se enlazó a `assets/img/producto1.webp`, ya que ese archivo sí existe en el proyecto original.
- No se incluyó `desktop.ini`, porque es un archivo de configuración de Windows y no forma parte de la aplicación.

## Servicios veterinarios
Nueva vista en pages/servicios.html. Cada tarjeta abre citas.html con el servicio seleccionado. Los servicios y textos son de demostración.
