const SITIO = "https://papa-noel-ai.vercel.app";

// lastModified: última vez que cambió el contenido de cada página.
// Actualizarla al editar una página para que Google la vuelva a leer antes.
export default function sitemap() {
  return [
    { url: SITIO, lastModified: "2026-12-04", changeFrequency: "weekly", priority: 1 },
    { url: `${SITIO}/como-hacer-que-papa-noel-llame`, lastModified: "2026-11-30", changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITIO}/carta-a-papa-noel`, lastModified: "2026-11-30", changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITIO}/privacidad`, lastModified: "2026-12-05", changeFrequency: "yearly", priority: 0.3 },
  ];
}
