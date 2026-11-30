"use client";

import { useState } from "react";

const CAMPOS_VACIOS = { nombre: "", edad: "", portado: "", deseo1: "", deseo2: "", deseo3: "", renos: "" };

function Renglon({ texto, minimo = "100%" }) {
  return (
    <span
      className="inline-block min-h-[1.6em] border-b border-dashed border-[#B8AC97] align-bottom"
      style={{ minWidth: texto ? undefined : minimo }}
    >
      {texto}
    </span>
  );
}

export default function CartaEditor() {
  const [c, setC] = useState(CAMPOS_VACIOS);
  const cambiar = (campo) => (e) => setC({ ...c, [campo]: e.target.value.slice(0, 80) });

  const input =
    "mt-1 w-full rounded-xl border border-[#DCD3C4] bg-white px-3 py-2.5 text-sm text-[#1C1917] outline-none focus:border-[#163829]";

  return (
    <>
      <div className="mt-6 space-y-3 rounded-[28px] border border-[#E5DBC9] bg-white p-5 print:hidden">
        <div className="grid grid-cols-[1fr_88px] gap-3">
          <label className="text-xs font-semibold text-[#44403C]">
            Nombre
            <input className={input} value={c.nombre} onChange={cambiar("nombre")} placeholder="Mateo" />
          </label>
          <label className="text-xs font-semibold text-[#44403C]">
            Edad
            <input className={input} value={c.edad} onChange={cambiar("edad")} inputMode="numeric" placeholder="6" />
          </label>
        </div>
        <label className="block text-xs font-semibold text-[#44403C]">
          Este año me porté bien porque…
          <input className={input} value={c.portado} onChange={cambiar("portado")} placeholder="ayudé a poner la mesa" />
        </label>
        <p className="text-xs font-semibold text-[#44403C]">Te pido…</p>
        {["deseo1", "deseo2", "deseo3"].map((k, i) => (
          <input key={k} className={`${input} !mt-1.5`} value={c[k]} onChange={cambiar(k)} placeholder={`Deseo ${i + 1}`} />
        ))}
        <label className="block text-xs font-semibold text-[#44403C]">
          Para los renos te dejo…
          <input className={input} value={c.renos} onChange={cambiar("renos")} placeholder="zanahorias y agua" />
        </label>
        <p className="text-[11px] leading-relaxed text-[#6B655E]">
          Lo que no completes queda con renglones para escribir a mano. No se
          guarda nada: todo queda en tu celu.
        </p>
        <div className="flex gap-2">
          <button
            onClick={() => window.print()}
            className="min-h-[48px] flex-1 cursor-pointer touch-manipulation rounded-2xl bg-[#9E1B24] px-4 py-3 text-sm font-bold text-white shadow-md transition hover:bg-[#82151D]"
          >
            Imprimir o guardar PDF
          </button>
          <button
            onClick={() => setC(CAMPOS_VACIOS)}
            className="min-h-[48px] cursor-pointer touch-manipulation rounded-2xl border border-[#DCD3C4] bg-[#FAF6EF] px-4 py-3 text-sm font-semibold text-[#44403C] transition hover:bg-[#F3ECE0]"
          >
            En blanco
          </button>
        </div>
      </div>

      {/* La carta: es lo único que sale al imprimir */}
      <section
        aria-label="Vista previa de la carta"
        className="relative mt-6 rounded-[20px] border-[6px] border-double border-[#9E1B24] bg-[#FFFBF3] px-6 py-8 font-serif text-[#1C1917] shadow-[0_20px_50px_-24px_rgba(22,56,41,0.25)] print:mt-0 print:rounded-none print:shadow-none print:[print-color-adjust:exact]"
      >
        <p className="text-center text-xs font-sans font-bold tracking-[0.2em] text-[#9E1B24]">
          ★ POLO NORTE ★
        </p>
        <h2 className="mt-2 text-center text-3xl font-semibold text-[#163829]">Querido Papá Noel:</h2>

        <div className="mt-6 space-y-4 text-[17px] leading-relaxed">
          <p>
            Me llamo <Renglon texto={c.nombre} minimo="9em" /> y tengo{" "}
            <Renglon texto={c.edad} minimo="2.5em" /> años.
          </p>
          <p>
            Este año me porté bien porque <Renglon texto={c.portado} minimo="100%" />
          </p>
          <div>
            <p>Para esta Navidad te pido:</p>
            <ol className="mt-2 space-y-2.5 pl-1">
              {["deseo1", "deseo2", "deseo3"].map((k, i) => (
                <li key={k} className="flex gap-2">
                  <span className="text-[#9E1B24]">{i + 1}.</span>
                  <span className="flex-1">
                    <Renglon texto={c[k]} />
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <p>
            Para los renos te voy a dejar <Renglon texto={c.renos} minimo="100%" />
          </p>
          <p className="pt-2">¡Gracias por pasar por casa!</p>
          <p>
            Con cariño, <Renglon texto={c.nombre} minimo="9em" />
          </p>
        </div>

        <div className="mt-6 rounded-xl border border-dashed border-[#C9A227] p-3 text-center font-sans text-[11px] text-[#6B655E]">
          Espacio para un dibujo ✏️
          <div className="h-24 print:h-40" />
        </div>
        <p className="mt-4 text-center font-sans text-[10px] text-[#8A8178]">papa-noel-ai.vercel.app</p>
      </section>
    </>
  );
}
