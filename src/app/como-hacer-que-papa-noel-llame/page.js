import Link from "next/link";
import AgendarNochebuena from "../AgendarNochebuena";

const URL_PAGINA = "https://papa-noel-ai.vercel.app/como-hacer-que-papa-noel-llame";

export const metadata = {
  title: "Cómo hacer que Papá Noel llame a tu hijo (gratis, paso a paso)",
  description:
    "Guía para que Papá Noel llame en vivo a tus hijos desde el celu: qué preparar, qué secretos cargar, a qué hora hacerlo y cómo grabar su reacción. Gratis y sin descargar apps.",
  alternates: { canonical: URL_PAGINA },
  openGraph: {
    title: "Cómo hacer que Papá Noel llame a tu hijo",
    description:
      "Paso a paso para una llamada en vivo con Papá Noel que sabe su nombre y sus secretos.",
    url: URL_PAGINA,
    images: ["/og.png"],
  },
};

const PASOS = [
  {
    titulo: "Abrí la página en el navegador del celu",
    texto:
      "Entrá a papa-noel-ai.vercel.app desde Chrome o Safari. Si te llegó el link por Instagram, X o TikTok, copialo y pegalo en el navegador: esas apps suelen bloquear el micrófono.",
  },
  {
    titulo: "Cargá su nombre, edad y cómo tratarlo",
    texto:
      "Con la edad, Papá Noel ajusta cómo habla: más simple y dulce para los chiquitos, más compinche para los más grandes. Elegí si querés acento argentino o latino neutro.",
  },
  {
    titulo: "Sumá uno o dos secretos",
    texto:
      "Es lo que hace la magia: un logro del año (aprendió a andar en bici, empezó primer grado), el nombre de su mascota o un hermano, o un consejo que quieras que escuche de Papá Noel.",
  },
  {
    titulo: "Prepará el momento",
    texto:
      "Subí el volumen, buscá un lugar sin ruido y, si podés, grabá su cara con otro celular. Cuando suene la llamada entrante, pasale el teléfono y que atienda.",
  },
  {
    titulo: "Dejalo charlar 90 segundos",
    texto:
      "Papá Noel saluda por su nombre, le pregunta cómo está y lo sorprende con los secretos. Al final se despide porque los duendes lo llaman para preparar el trineo.",
  },
];

const IDEAS = [
  "Aprendió a andar en bici sin rueditas",
  "Se le cayó el primer diente",
  "Terminó el jardín o empezó la primaria",
  "Ayuda a poner la mesa o a cuidar a su hermanito",
  "Su perro se llama Rocky y le encanta la pelota",
  "Tiene que animarse a dormir en su cama (consejo de los papás)",
];

const MOMENTOS = [
  {
    titulo: "Antes de armar el arbolito",
    texto: "Papá Noel puede contarle que los duendes ya están mirando cómo decoran la casa.",
  },
  {
    titulo: "Después de escribir la carta",
    texto: "Ideal para que le cuente qué pidió. Papá Noel lo anota sin prometer nada. Si todavía no la escribieron, hay una carta para imprimir más abajo.",
  },
  {
    titulo: "En Nochebuena, antes de las 12",
    texto: "El clásico: una llamada justo antes de que salga el trineo. Agendala para que no se te pase.",
  },
];

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "Cómo hacer que Papá Noel llame a tu hijo",
  description: metadata.description,
  totalTime: "PT5M",
  estimatedCost: { "@type": "MonetaryAmount", currency: "ARS", value: "0" },
  step: PASOS.map((p, i) => ({
    "@type": "HowToStep",
    position: i + 1,
    name: p.titulo,
    text: p.texto,
  })),
};

export default function GuiaPage() {
  return (
    <main className="min-h-[100dvh] bg-[#FAF6EF] px-4 py-10 text-[#1C1917]">
      <article className="mx-auto max-w-md">
        <Link
          href="/"
          className="text-sm font-semibold text-[#163829] underline underline-offset-2"
        >
          ← Volver
        </Link>

        <h1 className="mt-4 font-serif text-3xl font-semibold leading-tight text-[#163829]">
          Cómo hacer que Papá Noel llame a tu hijo
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#44403C]">
          En 5 minutos podés hacer que Papá Noel llame en vivo a tus hijos desde
          el celular. No es un audio grabado: charla con ellos en tiempo real,
          los llama por su nombre y sabe los secretos que le contaste. Es gratis
          por tiempo limitado y no hay que descargar nada.
        </p>

        <Link
          href="/#formulario"
          className="mt-5 block rounded-2xl bg-[#9E1B24] px-6 py-3.5 text-center text-base font-bold text-white shadow-lg shadow-[#9E1B24]/25 transition hover:bg-[#82151D]"
        >
          Preparar la llamada ahora
        </Link>

        <h2 className="mt-10 font-serif text-2xl font-semibold text-[#163829]">
          Paso a paso
        </h2>
        <ol className="mt-4 space-y-4">
          {PASOS.map((p, i) => (
            <li key={p.titulo} className="flex gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#163829] text-sm font-bold text-white">
                {i + 1}
              </span>
              <div>
                <h3 className="text-base font-bold text-[#163829]">{p.titulo}</h3>
                <p className="mt-1 text-sm leading-relaxed text-[#44403C]">{p.texto}</p>
              </div>
            </li>
          ))}
        </ol>

        <h2 className="mt-10 font-serif text-2xl font-semibold text-[#163829]">
          Ideas de secretos que funcionan
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#44403C]">
          Cuanto más concreto, más se sorprenden. Algunos ejemplos:
        </p>
        <ul className="mt-3 space-y-2">
          {IDEAS.map((idea) => (
            <li
              key={idea}
              className="rounded-xl border border-[#E5DBC9] bg-white px-3.5 py-2.5 text-sm text-[#1C1917]"
            >
              «{idea}»
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs leading-relaxed text-[#6B655E]">
          No hace falta cargar apellido, dirección ni escuela, y Papá Noel nunca
          los pregunta.
        </p>

        <h2 className="mt-10 font-serif text-2xl font-semibold text-[#163829]">
          ¿Cuándo hacer la llamada?
        </h2>
        <div className="mt-4 space-y-3">
          {MOMENTOS.map((m) => (
            <div key={m.titulo} className="rounded-2xl border border-[#E5DBC9] bg-white px-4 py-3.5">
              <h3 className="text-sm font-bold text-[#163829]">{m.titulo}</h3>
              <p className="mt-1 text-sm leading-relaxed text-[#44403C]">{m.texto}</p>
            </div>
          ))}
        </div>
        <AgendarNochebuena className="mt-4" />
        <Link
          href="/carta-a-papa-noel"
          className="mt-3 block rounded-2xl border border-[#E5DBC9] bg-white px-4 py-3.5 text-sm font-bold text-[#163829] transition hover:bg-[#F4F8F5]"
        >
          ✉️ Carta a Papá Noel para imprimir →
        </Link>

        <h2 className="mt-10 font-serif text-2xl font-semibold text-[#163829]">
          ¿Es seguro para los chicos?
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#44403C]">
          Papá Noel no promete regalos, no pide datos personales y lleva
          cualquier tema delicado de vuelta al Polo Norte. El audio no se graba.
          Igual recomendamos que un adulto esté cerca. Más detalles en{" "}
          <Link href="/privacidad" className="font-semibold text-[#163829] underline underline-offset-2">
            privacidad y seguridad
          </Link>
          .
        </p>

        <Link
          href="/#formulario"
          className="mt-8 block rounded-2xl bg-[#9E1B24] px-6 py-3.5 text-center text-base font-bold text-white shadow-lg shadow-[#9E1B24]/25 transition hover:bg-[#82151D]"
        >
          Hacer que Papá Noel llame
        </Link>
      </article>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
    </main>
  );
}
