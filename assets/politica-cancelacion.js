(function () {
  "use strict";

  var form = document.getElementById("generador");
  if (!form) return;

  var negocio = document.getElementById("negocio");
  var horas = document.getElementById("horas");
  var canal = document.getElementById("canal");
  var cargoTipo = document.getElementById("cargoTipo");
  var cargoValor = document.getElementById("cargoValor");
  var cargoValorWrap = document.getElementById("cargoValorWrap");
  var reprogramar = document.getElementById("reprogramar");
  var tono = document.getElementById("tono");
  var excepciones = document.getElementById("excepciones");
  var error = document.getElementById("error");
  var copiado = document.getElementById("copiado");
  var salidas = {
    web: document.getElementById("salidaWeb"),
    whatsapp: document.getElementById("salidaWhatsapp"),
    confirmacion: document.getElementById("salidaConfirmacion")
  };
  var ultimoTexto = "";

  function fmtNumero(n) {
    return n.toLocaleString("es-ES", { maximumFractionDigits: 2 });
  }

  function textoCargo(tipo, valor) {
    if (tipo === "porcentaje") return "se aplicará un cargo del " + fmtNumero(valor) + " % del importe del servicio reservado";
    if (tipo === "fijo") return "se aplicará un cargo de " + fmtNumero(valor) + " €";
    if (tipo === "senal") return "la señal entregada no se devolverá";
    return "no aplicaremos ningún cargo; solo te pedimos que avises cuanto antes para poder ofrecer el hueco a otra persona";
  }

  function textoReprogramar(valor, formal) {
    if (valor === "siempre") return formal
      ? "Podrá cambiar su cita siempre que exista disponibilidad."
      : "Puedes cambiar tu cita siempre que haya hueco.";
    if (valor === "no") return formal
      ? "No se ofrece reprogramación: para otra fecha deberá realizar una nueva reserva."
      : "No ofrecemos reprogramación: para otra fecha tendrás que hacer una nueva reserva.";
    return formal
      ? "Podrá realizar un cambio de fecha sin coste si avisa con la antelación indicada."
      : "Puedes hacer un cambio de fecha sin coste si avisas con la antelación indicada.";
  }

  function generar() {
    var nombre = negocio.value.trim() || "[NOMBRE DEL NEGOCIO]";
    var h = Number(horas.value);
    var tipo = cargoTipo.value;
    var valor = Number(cargoValor.value);
    var formal = tono.value === "formal";
    var nota = excepciones.value.trim();

    error.hidden = true;
    if (!Number.isInteger(h) || h < 1 || h > 168) {
      error.textContent = "Indica una antelación entre 1 y 168 horas.";
      error.hidden = false;
      horas.focus();
      return false;
    }
    if ((tipo === "porcentaje" || tipo === "fijo") && !(valor > 0)) {
      error.textContent = tipo === "porcentaje"
        ? "Indica el porcentaje del cargo (mayor que 0)."
        : "Indica el importe fijo del cargo (mayor que 0).";
      error.hidden = false;
      cargoValor.focus();
      return false;
    }
    if (tipo === "porcentaje" && valor > 100) {
      error.textContent = "El porcentaje no puede superar el 100 %.";
      error.hidden = false;
      cargoValor.focus();
      return false;
    }

    var cargo = textoCargo(tipo, valor);
    var cambio = textoReprogramar(reprogramar.value, formal);
    var plazo = h === 1 ? "1 hora" : h + " horas";

    var web = formal
      ? "Política de cancelación de " + nombre + "\n\n" +
        "Para cancelar o cambiar su cita, avísenos por " + canal.value + " con al menos " + plazo + " de antelación. " + cambio + "\n\n" +
        "Si cancela con menos antelación o no acude a la cita, " + cargo + ".\n\n" +
        (nota ? nota + "\n\n" : "") +
        "Al reservar, usted acepta esta política. Si tiene cualquier duda, contáctenos por " + canal.value + "."
      : "Política de cancelación de " + nombre + "\n\n" +
        "Si necesitas cancelar o cambiar tu cita, avísanos por " + canal.value + " con al menos " + plazo + " de antelación. " + cambio + "\n\n" +
        "Si cancelas con menos antelación o no vienes, " + cargo + ".\n\n" +
        (nota ? nota + "\n\n" : "") +
        "Al reservar aceptas esta política. ¿Dudas? Escríbenos por " + canal.value + ".";

    var whatsapp = formal
      ? "Hola, le recordamos la política de cancelación de " + nombre + ": puede cancelar o cambiar su cita por " + canal.value + " con al menos " + plazo + " de antelación. Si avisa más tarde o no acude, " + cargo + ". Gracias por su comprensión."
      : "Hola 👋 Te recordamos cómo cancelar en " + nombre + ": avísanos por " + canal.value + " con al menos " + plazo + " de antelación. Si avisas más tarde o no vienes, " + cargo + ". ¡Gracias por avisar!";

    var confirmacion = formal
      ? "Cancelación o cambio sin coste hasta " + plazo + " antes por " + canal.value + "; después, " + cargo + "."
      : "Puedes cancelar o cambiar hasta " + plazo + " antes por " + canal.value + "; después, " + cargo + ".";

    salidas.web.textContent = web;
    salidas.whatsapp.textContent = whatsapp;
    salidas.confirmacion.textContent = confirmacion;
    ultimoTexto = "POLÍTICA COMPLETA (WEB)\n\n" + web +
      "\n\n---\n\nVERSIÓN CORTA (WHATSAPP)\n\n" + whatsapp +
      "\n\n---\n\nFRASE PARA LA CONFIRMACIÓN\n\n" + confirmacion +
      "\n\n---\nBorrador orientativo generado con Nilo Reservas. No es asesoramiento legal: revísalo antes de publicarlo o aplicar cargos.\n";
    return true;
  }

  function actualizarCargo() {
    var necesita = cargoTipo.value === "porcentaje" || cargoTipo.value === "fijo";
    cargoValorWrap.hidden = !necesita;
    cargoValor.placeholder = cargoTipo.value === "porcentaje" ? "Ej.: 50" : "Ej.: 15";
  }

  cargoTipo.addEventListener("change", actualizarCargo);
  actualizarCargo();

  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    generar();
  });

  document.getElementById("ejemplo").addEventListener("click", function () {
    negocio.value = "Estudio Alba";
    horas.value = "24";
    canal.value = "WhatsApp";
    cargoTipo.value = "sin-cargo";
    reprogramar.value = "una";
    tono.value = "cercano";
    excepciones.value = "En caso de urgencia, escríbenos y lo vemos caso a caso.";
    actualizarCargo();
    generar();
  });

  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var el = document.getElementById(btn.getAttribute("data-copy"));
      var texto = el ? el.textContent : "";
      function ok() {
        copiado.textContent = "Copiado. Revísalo antes de publicarlo.";
        copiado.hidden = false;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(texto).then(ok, function () {
          copiado.textContent = "No se pudo copiar automáticamente; selecciona el texto y cópialo a mano.";
          copiado.hidden = false;
        });
      } else {
        copiado.textContent = "Selecciona el texto y cópialo a mano.";
        copiado.hidden = false;
      }
    });
  });

  document.getElementById("descargar").addEventListener("click", function () {
    if (!ultimoTexto && !generar()) return;
    var blob = new Blob([ultimoTexto], { type: "text/plain;charset=utf-8" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "politica-cancelacion.txt";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  });
})();
