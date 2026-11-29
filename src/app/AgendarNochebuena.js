"use client";

const SITIO = "https://papa-noel-ai.vercel.app";
const TITULO = "Llamada de Papá Noel 🎅";
const DETALLE = `Abrí ${SITIO} desde el celu, cargá los secretos y pasale el teléfono a los chicos.`;

// Nochebuena de este año (o del próximo si ya pasó), 21:00 a 21:15, hora local.
function fechasNochebuena() {
  const hoy = new Date();
  let anio = hoy.getFullYear();
  if (hoy > new Date(anio, 11, 24, 21, 15)) anio += 1;
  return { inicio: `${anio}1224T210000`, fin: `${anio}1224T211500` };
}

function urlGoogleCalendar() {
  const { inicio, fin } = fechasNochebuena();
  const p = new URLSearchParams({
    action: "TEMPLATE",
    text: TITULO,
    dates: `${inicio}/${fin}`,
    details: DETALLE,
  });
  return `https://calendar.google.com/calendar/render?${p}`;
}

function descargarIcs() {
  const { inicio, fin } = fechasNochebuena();
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Papa Noel en Vivo//ES",
    "BEGIN:VEVENT",
    `UID:nochebuena-${inicio}@papa-noel-ai.vercel.app`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").slice(0, 15)}Z`,
    `DTSTART:${inicio}`,
    `DTEND:${fin}`,
    `SUMMARY:${TITULO}`,
    `DESCRIPTION:${DETALLE}`,
    `URL:${SITIO}`,
    "BEGIN:VALARM",
    "TRIGGER:-PT30M",
    "ACTION:DISPLAY",
    `DESCRIPTION:${TITULO}`,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
  const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = "llamada-papa-noel.ics";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

function agendar() {
  // iPhone y Mac abren el .ics directo en Calendario; el resto va a Google Calendar.
  if (/iPhone|iPad|iPod|Macintosh/i.test(navigator.userAgent)) {
    descargarIcs();
  } else {
    window.open(urlGoogleCalendar(), "_blank", "noopener");
  }
}

export default function AgendarNochebuena({ titulo, texto, className = "" }) {
  return (
    <div className={`rounded-2xl border border-[#DCE8E0] bg-[#F4F8F5] px-4 py-4 text-left ${className}`}>
      <p className="text-sm font-bold text-[#163829]">
        {titulo || "📅 Agendá la llamada de Nochebuena"}
      </p>
      <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
        {texto ||
          "Te dejamos un recordatorio el 24 a las 21 h para que Papá Noel llame justo antes de repartir los regalos."}
      </p>
      <button
        onClick={agendar}
        className="mt-3 min-h-[44px] w-full cursor-pointer touch-manipulation rounded-2xl border border-[#163829] bg-white px-5 py-2.5 text-sm font-bold text-[#163829] transition hover:bg-[#EAF2EC]"
      >
        Agregar a mi calendario
      </button>
    </div>
  );
}
