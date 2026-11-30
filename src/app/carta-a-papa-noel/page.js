import Link from "next/link";
import CartaEditor from "./CartaEditor";

const URL_PAGINA = "https://papa-noel-ai.vercel.app/carta-a-papa-noel";

export const metadata = {
  title: "Carta a Papá Noel para imprimir (gratis y personalizada)",
  description:
    "Armá la carta a Papá Noel de tus hijos en un minuto: completás su nombre y sus deseos, o la imprimís en blanco para que la escriban a mano. Gratis.",
  alternates: { canonical: URL_PAGINA },
  openGraph: {
    title: "Carta a Papá Noel para imprimir",
    description: "Personalizala o imprimila en blanco para completar a mano. Gratis.",
    url: URL_PAGINA,
    images: ["/og.png"],
  },
};

export default function CartaPage() {
  return (
    <main className="min-h-[100dvh] bg-[#FAF6EF] px-4 py-10 text-[#1C1917] print:bg-white print:p-0">
      <div className="mx-auto max-w-md print:max-w-none">
        <div className="print:hidden">
          <Link
            href="/"
            className="text-sm font-semibold text-[#163829] underline underline-offset-2"
          >
            ← Volver
          </Link>
          <h1 className="mt-4 font-serif text-3xl font-semibold leading-tight text-[#163829]">
            Carta a Papá Noel para imprimir
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#44403C]">
            Completala con tus hijos o dejala en blanco para que la escriban y
            la decoren a mano. Después la imprimís o la guardás como PDF.
          </p>
        </div>

        <CartaEditor />

        <div className="mt-10 rounded-[28px] bg-[#163829] px-5 py-6 text-center text-white print:hidden">
          <p className="font-serif text-xl font-semibold">¿Y si Papá Noel lo llama para contarle que la recibió?</p>
          <p className="mt-2 text-sm leading-relaxed text-white/80">
            Una llamada en vivo de 90 segundos donde Papá Noel sabe su nombre y
            sus secretos. Gratis por tiempo limitado.
          </p>
          <Link
            href="/#formulario"
            className="mt-4 inline-block rounded-2xl bg-[#9E1B24] px-6 py-3.5 text-base font-bold text-white shadow-lg transition hover:bg-[#82151D]"
          >
            Preparar la llamada
          </Link>
          <p className="mt-3 text-xs text-white/70">
            <Link href="/como-hacer-que-papa-noel-llame" className="underline underline-offset-2">
              Cómo funciona, paso a paso
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
