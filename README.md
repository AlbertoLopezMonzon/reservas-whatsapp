# Reservas WhatsApp — Estudio Alba

![Portada del proyecto](assets/portada.svg)

Prototipo web de reservas para **Estudio Alba**, un negocio ficticio que trabaja con cita previa. El objetivo es mostrar cómo una página sencilla puede ayudar a solicitar una cita y resolver dudas frecuentes fuera del horario comercial.

> **Importante:** es una demo educativa. No envía mensajes reales, no se conecta a WhatsApp, no guarda datos en un servidor y no representa a un cliente real.

## Demo

Abre [`index.html`](index.html) en el navegador. No necesita instalación ni conexión a internet.

Para ver el panel con las reservas creadas durante la sesión, abre [`panel.html`](panel.html). Los datos se guardan únicamente en el `localStorage` de tu navegador y puedes borrarlos desde el propio panel.

## Kit Reservas WhatsApp (próximamente)

Landing de validación del kit de plantillas, aún sin venta: [`kit.html`](kit.html) · [ver en vivo](https://albertolopezmonzon.github.io/reservas-whatsapp/kit.html)

Mini-guía gratuita con checklist y 5 mensajes esenciales: [`guia.html`](guia.html) · [leer en vivo](https://albertolopezmonzon.github.io/reservas-whatsapp/guia.html)

Artículos SEO de validación: [`blog.html`](blog.html) · [leer en vivo](https://albertolopezmonzon.github.io/reservas-whatsapp/blog.html) — confirmar citas, fuera de horario y recordatorios (opt-in, ventana de 24 h y plantillas).

Calculadora gratuita relacionada: [calculadora de citas perdidas](https://albertolopezmonzon.github.io/calculadora-citas-perdidas/)

## Funcionalidades

- Página responsive para móvil y escritorio.
- Selector de sector: estética, fisioterapia y peluquería.
- Servicios y precios claramente marcados como ejemplos ficticios.
- Formulario de solicitud con datos mínimos: nombre, teléfono, servicio, fecha y hora.
- Confirmación visual de la solicitud.
- Chat simulado con opciones de reserva, precios, ubicación y derivación a una persona.
- Modo fuera de horario mediante `index.html?horario=fuera`.
- Panel local con métricas básicas y listado de reservas de demostración.
- Navegación por teclado, etiquetas en formularios y respeto a `prefers-reduced-motion`.

## Stack

- **HTML5** semántico.
- **CSS** propio, sin frameworks.
- **JavaScript** vanilla.
- **localStorage** para persistencia local de la demo.

No se usan dependencias externas, claves API ni servicios de terceros.

## Estructura

```text
reservas-whatsapp/
├── index.html          # Página principal y formulario
├── panel.html          # Panel local de reservas
├── kit.html            # Landing del kit (próximamente, sin venta)
├── guia.html           # Mini-guía gratuita
├── blog.html           # Índice de artículos SEO
├── confirmar-citas-whatsapp.html
├── whatsapp-fuera-de-horario.html
├── recordatorios-cita-whatsapp.html
├── sitemap.xml
├── robots.txt
├── assets/
│   ├── app.js          # Lógica de la demo
│   ├── data.js         # Datos ficticios por sector
│   ├── styles.css      # Estilos responsive
│   └── portada.svg     # Imagen de presentación
├── docs/
│   ├── flujo-de-cita.md
│   └── privacidad.md
├── LICENSE
└── README.md
```

## Qué aprendí

- A diseñar un flujo completo: descubrir servicios, solicitar cita, confirmar y revisar reservas.
- A separar datos, presentación y lógica en archivos pequeños y comprensibles.
- A pensar en estados reales de uso, como el horario comercial y la derivación a una persona.
- A aplicar privacidad por diseño: no pedir síntomas, diagnósticos ni datos de salud.
- A documentar con honestidad qué hace un prototipo y qué necesitaría una versión real.

## Privacidad y seguridad

- Todos los nombres, servicios y precios son ficticios.
- El formulario no transmite información a ningún servidor.
- Las reservas de prueba permanecen en el navegador de quien abre la demo.
- Una versión real debería usar canales oficiales, consentimiento claro, control de acceso y una política de conservación de datos.

Más detalle en [`docs/privacidad.md`](docs/privacidad.md).

## Roadmap

- [ ] Añadir tests automatizados de interfaz.
- [ ] Mejorar el panel con filtros por fecha y estado.
- [ ] Crear una versión con backend y base de datos.
- [ ] Integrar un calendario real con autenticación.
- [ ] Estudiar la API oficial de WhatsApp Business y sus requisitos de consentimiento.
- [ ] Añadir recordatorios y gestión de cancelaciones.

## Licencia

Proyecto publicado con licencia MIT. Consulta [`LICENSE`](LICENSE).
