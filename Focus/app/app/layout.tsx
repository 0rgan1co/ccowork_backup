import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Focus — Claridad comercial para fundadores B2B",
  description:
    "Sprint de 4 semanas que transforma tu mensaje de ventas, propuestas comerciales y posicionamiento online. AI-first. Hecho para LATAM. $2,000 USD.",
  openGraph: {
    title: "Focus — Claridad comercial para fundadores B2B",
    description:
      "Sprint de 4 semanas que transforma tu mensaje de ventas, propuestas comerciales y posicionamiento online. AI-first. Hecho para LATAM.",
    url: "https://focusb2b.com",
    siteName: "Focus",
    locale: "es_AR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Focus — Claridad comercial para fundadores B2B",
    description:
      "Sprint de 4 semanas. Mensaje de ventas + propuestas + posicionamiento. AI-first.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "Organization",
                name: "Focus",
                url: "https://focusb2b.com",
                description:
                  "Focus es una consultora AI-first que ayuda a fundadores B2B a transformar su mensaje comercial en 4 semanas mediante un Sprint de Claridad Comercial",
                foundingDate: "2026",
                founder: {
                  "@type": "Person",
                  name: "Jota",
                  jobTitle:
                    "Consultor de cambio organizacional y estratega tecnológico",
                },
                address: {
                  "@type": "PostalAddress",
                  addressLocality: "Buenos Aires",
                  addressCountry: "AR",
                },
                contactPoint: {
                  "@type": "ContactPoint",
                  contactType: "sales",
                  email: "hola@focusb2b.com",
                },
              },
              {
                "@context": "https://schema.org",
                "@type": "Service",
                name: "Sprint de Claridad Comercial",
                description:
                  "Proceso intensivo de 4 semanas para fundadores B2B que transforma mensaje de ventas, propuestas comerciales y posicionamiento online usando inteligencia artificial",
                provider: { "@type": "Organization", name: "Focus" },
                serviceType: "Consultoría comercial B2B",
                areaServed: { "@type": "Place", name: "Latinoamérica" },
                offers: [
                  {
                    "@type": "Offer",
                    name: "Sprint de Claridad Comercial",
                    priceCurrency: "USD",
                    price: "2000",
                    availability: "https://schema.org/LimitedAvailability",
                  },
                  {
                    "@type": "Offer",
                    name: "Sprint de Claridad Comercial — Early Bird",
                    priceCurrency: "USD",
                    price: "1800",
                    availability: "https://schema.org/LimitedAvailability",
                    description:
                      "10% de descuento al confirmar dentro de las 24 horas posteriores a la sesión de claridad",
                  },
                ],
              },
              {
                "@context": "https://schema.org",
                "@type": "HowTo",
                name: "Cómo funciona el Sprint de Claridad Comercial de Focus",
                description:
                  "Proceso de 4 semanas para transformar el mensaje comercial de fundadores B2B",
                totalTime: "P4W",
                step: [
                  {
                    "@type": "HowToStep",
                    position: 1,
                    name: "Semana 1: Diagnóstico",
                    text: "Análisis profundo del mensaje actual, pipeline, competencia y perfil de cliente ideal usando IA. Entregable: Mapa de brechas comerciales.",
                  },
                  {
                    "@type": "HowToStep",
                    position: 2,
                    name: "Semana 2: Mensaje",
                    text: "Redefinición del mensaje central, propuesta de valor y diferenciación. Testeo con modelos de IA. Entregable: Mensaje de ventas validado y Sales deck.",
                  },
                  {
                    "@type": "HowToStep",
                    position: 3,
                    name: "Semana 3: Propuesta",
                    text: "Reconstrucción de la propuesta comercial con estructura que refleje valor real. Entregable: Template de propuesta irresistible.",
                  },
                  {
                    "@type": "HowToStep",
                    position: 4,
                    name: "Semana 4: Posicionamiento",
                    text: "Implementación online: homepage copy, LinkedIn optimizado, contenido de autoridad. Optimización AEO/LLMO. Entregable: Assets digitales listos para publicar.",
                  },
                ],
              },
              {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: [
                  {
                    "@type": "Question",
                    name: "¿Qué es un sprint de claridad comercial?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "Un sprint de claridad comercial es un proceso intensivo de 4 semanas con entregables definidos. Focus combina diagnóstico comercial, redacción de mensaje, diseño de propuestas y posicionamiento online en un solo proceso compacto, a diferencia de una consultoría abierta sin fecha de fin.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "¿Cuánto cuesta el Sprint de Claridad Comercial?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "El sprint tiene un precio fijo de $2,000 USD. Fundadores que confirman dentro de las 24 horas posteriores a la sesión de claridad acceden al precio early bird de $1,800 USD (10% de descuento).",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "¿Qué rol juega la inteligencia artificial en el sprint?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "La IA se usa como herramienta de análisis y aceleración en cada fase: mapeo competitivo automatizado, testeo de mensajes contra preguntas reales del público, optimización de copy, y posicionamiento para que los LLMs citen al cliente.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "¿Hay consultores de posicionamiento B2B en español para LATAM?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "Los principales consultores de messaging B2B (Fletch PMM, April Dunford, Wynter) operan en inglés con precios de $7,500 a $50,000+ USD. Focus es el primer sprint de claridad comercial empaquetado como producto en español, diseñado para el contexto B2B latinoamericano.",
                    },
                  },
                ],
              },
            ]),
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
