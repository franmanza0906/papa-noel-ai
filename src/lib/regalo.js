// Los datos de una llamada regalada viajan en el link, después del "#".
// Esa parte nunca llega a nuestro servidor: solo la lee el celu que abre el link.

function aBase64Url(texto) {
  const bytes = new TextEncoder().encode(texto);
  let bin = "";
  bytes.forEach((b) => (bin += String.fromCharCode(b)));
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function deBase64Url(cadena) {
  const b64 = cadena.replace(/-/g, "+").replace(/_/g, "/");
  const bin = atob(b64 + "===".slice((b64.length + 3) % 4));
  return new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)));
}

const recortar = (v, n) => (typeof v === "string" ? v.trim().slice(0, n) : "");

export function limpiarDatosRegalo(d) {
  if (!d || typeof d !== "object") return null;
  const nombre = recortar(d.nombre, 30);
  const edad = parseInt(d.edad, 10);
  if (!nombre || isNaN(edad) || edad < 1 || edad > 99) return null;
  return {
    nombre,
    edad,
    genero: ["nino", "nina", "neutro"].includes(d.genero) ? d.genero : "neutro",
    estilo: ["argentino", "neutro"].includes(d.estilo) ? d.estilo : "argentino",
    logro: recortar(d.logro, 140),
    detalleExtra: recortar(d.detalleExtra, 140),
    notaPadres: recortar(d.notaPadres, 140),
  };
}

export function armarLinkRegalo(origen, datos) {
  const limpios = limpiarDatosRegalo(datos);
  if (!limpios) return null;
  return `${origen}/regalo#d=${aBase64Url(JSON.stringify(limpios))}`;
}

export function leerDatosRegalo(hash) {
  try {
    const m = /[#&]d=([A-Za-z0-9_-]+)/.exec(hash || "");
    if (!m) return null;
    return limpiarDatosRegalo(JSON.parse(deBase64Url(m[1])));
  } catch {
    return null;
  }
}
