"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { leerDatosRegalo } from "@/lib/regalo";

export default function RegaloPage() {
  const router = useRouter();
  const [estado, setEstado] = useState({ cargando: true, datos: null });

  useEffect(() => {
    const datos = leerDatosRegalo(window.location.hash);
    // Sacamos los datos de la barra de direcciones apenas los leemos
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname);
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect -- el hash solo existe en el navegador
    setEstado({ cargando: false, datos });
  }, []);

  const atender = async () => {
    try {
      if (navigator.mediaDevices?.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        stream.getTracks().forEach((t) => t.stop());
      }
    } catch {
      // Si lo bloquea, la pantalla de llamada muestra cómo habilitarlo
    }
    try {
      sessionStorage.setItem("datosPapaNoel", JSON.stringify(estado.datos));
      router.push("/llamada");
    } catch {
      router.push("/");
    }
  };

  const { cargando, datos } = estado;

  return (
    <main className="flex min-h-[100dvh] items-center justify-center bg-gradient-to-b from-[#122D21] via-[#163829] to-[#1D4634] px-4 py-10 text-white">
      <div className="w-full max-w-sm text-center">
        {cargando ? null : datos ? (
          <>
            <p className="text-5xl">🎁</p>
            <h1 className="mt-4 font-serif text-3xl font-semibold leading-tight">
              Papá Noel tiene una llamada para {datos.nombre}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-white/80">
              Alguien de la familia la preparó con mucho cariño. Subí el
              volumen, buscá un lugar tranquilo y, si podés, grabá su reacción
              con otro celu.
            </p>
            <button
              onClick={atender}
              className="mt-7 min-h-[56px] w-full cursor-pointer touch-manipulation rounded-2xl bg-[#9E1B24] px-5 py-4 text-base font-bold text-white shadow-lg transition hover:bg-[#82151D]"
            >
              Estoy con {datos.nombre}, ¡que llame!
            </button>
            <p className="mt-4 text-xs leading-relaxed text-white/60">
              Te vamos a pedir permiso para usar el micrófono. La llamada dura
              90 segundos y no se graba.{" "}
              <Link href="/privacidad" className="underline underline-offset-2">
                Privacidad
              </Link>
            </p>
          </>
        ) : (
          <>
            <h1 className="font-serif text-2xl font-semibold">Este link no funciona</h1>
            <p className="mt-3 text-sm leading-relaxed text-white/80">
              Puede que se haya cortado al copiarlo. Pedile a quien te lo mandó
              que lo reenvíe, o prepará tu propia llamada.
            </p>
            <Link
              href="/"
              className="mt-6 inline-block rounded-2xl bg-[#9E1B24] px-6 py-3.5 text-base font-bold text-white"
            >
              Preparar una llamada
            </Link>
          </>
        )}
      </div>
    </main>
  );
}
