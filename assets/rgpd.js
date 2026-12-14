"use strict";

// Autoevaluación orientativa: las respuestas viven solo en esta pestaña.
// No hay backend, ni almacenamiento, ni envío de datos.
const ACCIONES = [
  "Reduce el formulario/chat a los datos imprescindibles para la cita (nombre, contacto, servicio y hora) y retira cualquier campo que no uses.",
  "Deja de pedir síntomas, diagnósticos o historial por WhatsApp; deriva esos temas a un canal adecuado y a una persona.",
  "Publica una información de privacidad breve y accesible antes de reservar: quién trata los datos, para qué y cómo contactar.",
  "Pide un consentimiento claro y separado para enviar recordatorios, y guarda constancia de cuándo y cómo se dio.",
  "Ofrece una forma sencilla de dejar de recibir recordatorios (por ejemplo, responder BAJA) y respétala de inmediato.",
  "Limita quién puede ver la agenda y los chats: cuentas individuales, contraseñas robustas y solo el personal que lo necesite.",
  "Revisa tus proveedores (agenda, WhatsApp oficial/BSP, correo) y firma o acepta su contrato de encargado de tratamiento.",
  "Define cuánto tiempo conservas los datos de citas y borra o anonimiza lo que ya no necesites.",
  "Prepara un procedimiento sencillo para atender derechos de acceso, rectificación y supresión en plazo.",
  "Haz copias de seguridad periódicas de la agenda y comprueba que puedes restaurarlas.",
];

function puntuar(respuestas) {
  let puntos = 0;
  let respondidas = 0;
  const pendientes = [];
  respuestas.forEach((respuesta, indice) => {
    if (respuesta === "si") {
      puntos += 1;
      respondidas += 1;
    } else if (respuesta === "no" || respuesta === "nose") {
      respondidas += 1;
      pendientes.push({ indice, respuesta, accion: ACCIONES[indice] });
    }
  });
  return { puntos, total: respuestas.length, respondidas, pendientes };
}

function nivel(puntos, total) {
  if (total === 0) return "";
  const ratio = puntos / total;
  if (ratio >= 0.8) return "Base sólida: revisa los puntos pendientes y mantén el hábito.";
  if (ratio >= 0.5) return "Base en marcha: hay frentes claros que cerrar antes de automatizar más.";
  return "Conviene parar y ordenar lo básico antes de recoger más datos o automatizar.";
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { ACCIONES, puntuar, nivel };
}

if (typeof document !== "undefined") {
  const formulario = document.getElementById("autoevaluacion");
  const resultado = document.getElementById("resultado");
  if (formulario && resultado) {
    formulario.addEventListener("submit", (evento) => {
      evento.preventDefault();
      const respuestas = ACCIONES.map((_, indice) => {
        const elegida = formulario.querySelector(`input[name="q${indice}"]:checked`);
        return elegida ? elegida.value : null;
      });
      const { puntos, total, respondidas, pendientes } = puntuar(respuestas);
      resultado.hidden = false;
      if (respondidas < total) {
        resultado.innerHTML =
          `<h2>Te faltan ${total - respondidas} respuesta(s)</h2>` +
          "<p>Marca una opción en cada afirmación («No lo sé» también cuenta) y vuelve a calcular.</p>";
        return;
      }
      const lista = pendientes.length
        ? "<h3>Acciones pendientes</h3><ul>" +
          pendientes
            .map((p) => `<li><strong>${p.respuesta === "no" ? "No" : "No lo sé"}:</strong> ${p.accion}</li>`)
            .join("") +
          "</ul>"
        : "<p>Sin acciones pendientes en esta autoevaluación. Sigue revisándolo cuando cambies de herramienta o de flujo.</p>";
      resultado.innerHTML =
        `<h2>Tu puntuación orientativa: ${puntos} de ${total}</h2>` +
        `<p>${nivel(puntos, total)}</p>` +
        lista +
        "<p class=\"muted\">Resultado orientativo, no asesoramiento legal. Tus respuestas no se han guardado ni enviado.</p>";
      resultado.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }
}
