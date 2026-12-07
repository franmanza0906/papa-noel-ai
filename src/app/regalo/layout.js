const TITULO = "🎅 Papá Noel tiene una llamada para vos";
const DESCRIPCION =
  "Alguien de la familia preparó una llamada en vivo de Papá Noel. Abrila cuando estés con el chico, subí el volumen y pasale el celu.";

// Esta es la vista previa que se ve en WhatsApp al mandar la llamada.
export const metadata = {
  title: "Papá Noel tiene una llamada para vos",
  description: DESCRIPCION,
  robots: { index: false, follow: false },
  openGraph: {
    title: TITULO,
    description: DESCRIPCION,
    url: "/regalo",
    siteName: "Papá Noel en Vivo",
    locale: "es_AR",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Papá Noel en Vivo desde el Polo Norte" }],
  },
  twitter: { card: "summary_large_image", title: TITULO, description: DESCRIPCION, images: ["/og.png"] },
};

export default function RegaloLayout({ children }) {
  return children;
}
