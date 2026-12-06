import Link from "next/link";

export const metadata = {
  title: "Página no encontrada · Papá Noel en Vivo",
};

export default function NoEncontrada() {
  return (
    <main className="flex min-h-[100dvh] items-center justify-center bg-[#FAF6EF] px-4 py-10 text-center">
      <div className="max-w-sm">
        <p className="text-5xl" aria-hidden="true">
          🛷
        </p>
        <h1 className="mt-4 font-serif text-3xl font-semibold leading-tight text-[#163829]">
          Esta página se perdió en la nieve
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#44403C]">
          Los duendes la buscaron por todo el Polo Norte y no la encontraron.
          Pero Papá Noel sigue esperando la llamada.
        </p>
        <Link
          href="/"
          className="mt-6 block rounded-2xl bg-[#9E1B24] px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-[#9E1B24]/25 transition hover:bg-[#82151D]"
        >
          Ir a la llamada con Papá Noel
        </Link>
      </div>
    </main>
  );
}
