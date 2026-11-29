// Tope de gasto en ElevenLabs.
// Antes de cada llamada miramos cuántos créditos quedan en el plan.
// Si quedan menos que la reserva, no arrancamos la llamada: así nunca se
// corta a la mitad por falta de créditos y queda un resto para los videos.

// ⚙️ AJUSTÁ ACÁ:
// Una llamada completa (90 s) gasta unos 640 créditos.
export const CREDITOS_POR_LLAMADA = 700; // un poco más, por las dudas
export const CREDITOS_RESERVA = 2000; // lo que guardamos para voces de videos, etc.

export async function hayCreditosParaLlamar(apiKey) {
  try {
    const response = await fetch(
      "https://api.elevenlabs.io/v1/user/subscription",
      { headers: { "xi-api-key": apiKey }, cache: "no-store" }
    );
    if (!response.ok) {
      // Si la clave no tiene permiso para leer el plan, no bloqueamos:
      // igual quedan el tope diario y el tope del propio plan.
      console.error("No se pudo leer el saldo de ElevenLabs:", response.status);
      return true;
    }
    const plan = await response.json();
    const quedan =
      Number(plan.character_limit || 0) - Number(plan.character_count || 0);
    return quedan >= CREDITOS_POR_LLAMADA + CREDITOS_RESERVA;
  } catch (error) {
    console.error("Error leyendo el saldo de ElevenLabs:", error);
    return true;
  }
}
