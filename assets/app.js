const storageKey = "estudio-alba-demo-reservas";
let currentSector = "estetica";

const $ = (selector) => document.querySelector(selector);
const servicesEl = $("#services");
const sectorTitle = $("#sector-title");
const sectorDescription = $("#sector-description");
const serviceSelect = $("#service");
const chatLog = $("#chat-log");
const outOfHours = new URLSearchParams(location.search).get("horario") === "fuera";

function addBubble(text, mine = false) {
  const bubble = document.createElement("div");
  bubble.className = `bubble${mine ? " me" : ""}`;
  bubble.textContent = text;
  chatLog.appendChild(bubble);
  bubble.scrollIntoView({ block: "nearest" });
}

function renderSector(sector) {
  currentSector = sector;
  const data = SECTORS[sector];
  document.querySelectorAll("[data-sector]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.sector === sector));
  });
  sectorTitle.textContent = data.headline;
  sectorDescription.textContent = data.description;
  servicesEl.innerHTML = data.services.map((service) => `
    <article class="card service">
      <p class="muted">${service.duration} · precio de ejemplo</p>
      <h3>${service.name}</h3>
      <p class="price">${service.price}</p>
    </article>`).join("");
  serviceSelect.innerHTML = data.services.map((service) =>
    `<option value="${service.name}">${service.name} — ${service.duration}</option>`).join("");
}

document.querySelectorAll("[data-sector]").forEach((button) => {
  button.addEventListener("click", () => renderSector(button.dataset.sector));
});

$("#booking-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const booking = {
    id: Date.now(),
    sector: SECTORS[currentSector].label,
    name: form.get("name"),
    phone: form.get("phone"),
    service: form.get("service"),
    date: form.get("date"),
    time: form.get("time"),
    status: "Solicitada"
  };
  const bookings = JSON.parse(localStorage.getItem(storageKey) || "[]");
  bookings.push(booking);
  localStorage.setItem(storageKey, JSON.stringify(bookings));
  const success = $("#success");
  success.textContent = `Gracias, ${booking.name}. Tu solicitud de ${booking.service} para el ${booking.date} a las ${booking.time} se ha guardado solo en esta demo.`;
  success.classList.add("show");
  event.currentTarget.reset();
  renderSector(currentSector);
});

const replies = {
  reserva: "Puedes solicitar cita desde el formulario. En una versión real, el negocio revisaría la disponibilidad y confirmaría la reserva.",
  precios: "Los precios visibles son ejemplos ficticios para enseñar el diseño de la página.",
  ubicacion: "Estudio Alba es un negocio ficticio creado para esta demostración.",
  persona: "En una versión real, esta opción derivaría la conversación a una persona del equipo."
};

document.querySelectorAll("[data-reply]").forEach((button) => {
  button.addEventListener("click", () => {
    addBubble(button.textContent, true);
    addBubble(replies[button.dataset.reply]);
  });
});

$("#date").min = new Date().toISOString().slice(0, 10);
renderSector(currentSector);
addBubble(outOfHours
  ? "Hola, ahora estamos fuera de horario. Puedes dejar tu solicitud y la revisaremos al abrir. Esto es una demo."
  : "Hola, soy el asistente de demostración de Estudio Alba. ¿En qué puedo ayudarte?");
