const CTA_URL = "#agendar";

function NavBar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a href="#" className="text-xl font-bold tracking-tight">
          Focus
        </a>
        <div className="hidden items-center gap-8 text-sm text-muted md:flex">
          <a href="#problema" className="hover:text-foreground transition-colors">
            Problema
          </a>
          <a href="#como-funciona" className="hover:text-foreground transition-colors">
            Cómo funciona
          </a>
          <a href="#entregables" className="hover:text-foreground transition-colors">
            Entregables
          </a>
          <a href="#faq" className="hover:text-foreground transition-colors">
            FAQ
          </a>
        </div>
        <a
          href={CTA_URL}
          className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-dark"
        >
          Agendar sesión
        </a>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="flex min-h-[80vh] items-center pt-20">
      <div className="mx-auto max-w-5xl px-6 py-24">
        <p className="mb-4 text-sm font-medium uppercase tracking-widest text-accent">
          Sprint de 4 semanas &middot; AI-first
        </p>
        <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight md:text-6xl md:leading-tight">
          Claridad comercial
          <br />
          para fundadores B2B
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">
          Tu producto es bueno. Tu mensaje, no. En 4 semanas transformamos cómo
          vendés, proponés y te posicionás — con IA como motor del proceso.
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
          <a
            href={CTA_URL}
            className="inline-flex items-center justify-center rounded-lg bg-accent px-8 py-4 text-base font-semibold text-white transition-colors hover:bg-accent-dark"
          >
            Agendar sesión de claridad
          </a>
          <span className="text-sm text-muted">
            30 minutos &middot; Sin compromiso &middot; Diagnóstico gratuito
          </span>
        </div>
      </div>
    </section>
  );
}

function Problema() {
  const signals = [
    {
      title: "Tu equipo no puede explicar qué hacen en 30 segundos",
      desc: "Cada persona da una versión diferente. Los prospects se confunden. Las oportunidades se diluyen.",
    },
    {
      title: "Tus propuestas compiten por precio",
      desc: "Sabés que tu servicio vale más, pero no lográs que el cliente lo vea. Terminás negociando hacia abajo.",
    },
    {
      title: "Dependés de estar en cada venta",
      desc: "Sin vos en la sala, el deal no avanza. Eso no escala. Y te agota.",
    },
  ];

  return (
    <section id="problema" className="border-t border-border py-24">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
          ¿Tu mensaje comercial frena tu crecimiento?
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-muted">
          El 72% de los fundadores B2B pierden deals no por su producto, sino
          por cómo lo comunican. Si reconocés alguna de estas señales, no tenés
          un problema de producto — tenés un problema de claridad comercial.
        </p>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {signals.map((s, i) => (
            <div key={i} className="rounded-xl border border-border bg-surface p-6">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-accent/15 text-lg font-bold text-accent">
                {i + 1}
              </div>
              <h3 className="text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CostoInaccion() {
  return (
    <section className="border-t border-border bg-surface-alt py-24">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
          Lo que te cuesta no tener claridad comercial
        </h2>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
          Cada mes sin un mensaje afilado es revenue que dejás sobre la mesa.
          Ciclos de venta 3x más largos, tasas de conversión por debajo del 15%,
          y una dependencia del founder que impide escalar.
        </p>
        <p className="mt-6 text-xl font-semibold text-foreground/90">
          Mientras buscás el mensaje perfecto internamente, tus competidores con
          peor producto pero mejor comunicación cierran los deals que deberían
          ser tuyos.
        </p>
        <p className="mt-8 border-l-4 border-accent pl-6 text-2xl font-bold italic text-foreground/80">
          El mercado no premia al mejor. Premia al que comunica mejor.
        </p>
      </div>
    </section>
  );
}

function QueEsFocus() {
  const diffs = [
    {
      title: "AI-first",
      desc: "IA integrada en cada paso: análisis competitivo automatizado, testeo de mensajes con modelos de lenguaje, optimización de propuestas con datos. No como buzzword — como herramienta real que acelera 10x.",
    },
    {
      title: "Hecho para LATAM",
      desc: "En español, entendiendo el mercado B2B latinoamericano. Los mejores sprints de messaging están en inglés y cuestan $7,500-$50,000 USD. Focus trae ese nivel al mercado hispanohablante.",
    },
    {
      title: "Entregables usables, no estratégicos",
      desc: "No recibís un PDF de 40 páginas que se pudre en un drive. Salís con tu homepage reescrita, tu sales deck armado y tus propuestas listas para enviar.",
    },
  ];

  return (
    <section className="border-t border-border py-24">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
          Qué es el Sprint de Claridad Comercial
        </h2>
        <p className="mt-4 max-w-3xl text-lg text-muted">
          Un proceso intensivo de 4 semanas donde transformás tu mensaje de
          ventas, tus propuestas comerciales y tu posicionamiento online. No es
          una consultoría abierta sin fecha de fin. Es un sprint con entrada
          clara, proceso estructurado y entregables concretos.
        </p>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {diffs.map((d, i) => (
            <div key={i} className="rounded-xl border border-border bg-surface p-6">
              <h3 className="text-lg font-semibold">{d.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {d.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ComoFunciona() {
  const weeks = [
    {
      week: "Semana 1",
      title: "Diagnóstico",
      desc: "Análisis profundo de tu situación actual: mensaje, pipeline, competencia, ICP. Usamos IA para mapear cómo te percibe el mercado vs. cómo querés ser percibido.",
      entregable: "Mapa de brechas comerciales",
    },
    {
      week: "Semana 2",
      title: "Mensaje",
      desc: "Redefinición de tu mensaje central, propuesta de valor y diferenciación. Testeamos variantes con IA contra las preguntas reales de tu público.",
      entregable: "Mensaje de ventas validado + Sales deck",
    },
    {
      week: "Semana 3",
      title: "Propuesta",
      desc: "Reconstrucción de tu propuesta comercial. Estructura que refleje valor real, no features. Framework para personalizar rápido sin empezar de cero.",
      entregable: "Template de propuesta irresistible",
    },
    {
      week: "Semana 4",
      title: "Posicionamiento",
      desc: "Implementación online: homepage copy, perfil LinkedIn optimizado, contenido de autoridad para que los LLMs te citen como referencia.",
      entregable: "Assets digitales listos para publicar",
    },
  ];

  return (
    <section
      id="como-funciona"
      className="border-t border-border bg-surface py-24"
    >
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
          Cómo funciona el Sprint de 4 semanas
        </h2>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {weeks.map((w, i) => (
            <div
              key={i}
              className="rounded-xl border border-border bg-background p-6"
            >
              <p className="text-sm font-semibold uppercase tracking-widest text-accent">
                {w.week}
              </p>
              <h3 className="mt-2 text-xl font-bold">{w.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {w.desc}
              </p>
              <p className="mt-4 border-t border-border pt-3 text-sm">
                <span className="font-medium">Entregable:</span>{" "}
                <span className="text-muted">{w.entregable}</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Entregables() {
  const items = [
    {
      name: "Mensaje de ventas",
      desc: "Pitch de 30 segundos + versión extendida que tu equipo puede usar sin vos",
    },
    {
      name: "Sales deck",
      desc: "Presentación comercial lista para usar en reuniones de venta",
    },
    {
      name: "Propuesta template",
      desc: "Framework de propuesta que podés personalizar en minutos",
    },
    {
      name: "Homepage copy",
      desc: "Texto completo para tu sitio, optimizado para humanos y LLMs",
    },
    {
      name: "Perfil LinkedIn",
      desc: "Headline, about y contenido de posicionamiento",
    },
    {
      name: "Guía de messaging",
      desc: "Documento interno con tu lenguaje, diferenciación y objeciones resueltas",
    },
    {
      name: "Mapa competitivo",
      desc: "Análisis AI-powered de cómo te posicionás vs. la competencia",
    },
  ];

  return (
    <section id="entregables" className="border-t border-border py-24">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
          Qué recibís al terminar el Sprint
        </h2>
        <p className="mt-4 text-lg text-muted">
          Todo lo necesario para comunicar y vender con claridad, sin depender
          de nadie.
        </p>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <div
              key={i}
              className="flex items-start gap-3 rounded-lg border border-border bg-surface p-4"
            >
              <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/15 text-xs font-bold text-accent">
                ✓
              </div>
              <div>
                <p className="font-semibold">{item.name}</p>
                <p className="mt-1 text-sm text-muted">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ParaQuien() {
  const si = [
    "Sos fundador/a de una empresa B2B que ya factura pero siente que el mensaje no escala",
    "Vendés servicios de consultoría, tecnología o expertise profesional",
    "Tu ticket promedio es alto y la venta es consultiva",
    "Estás cansado/a de competir por precio cuando tu valor es otro",
    "Querés que tu equipo pueda vender sin que estés en cada reunión",
  ];
  const no = [
    "Vendés productos commoditizados o de ticket bajo",
    "Tu venta es 100% transaccional (e-commerce, SaaS self-serve puro)",
    "Buscás una agencia de marketing que ejecute campañas",
    "No tenés disposición para trabajar intensivamente durante 4 semanas",
  ];

  return (
    <section className="border-t border-border bg-surface py-24">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
          Para quién es el Sprint de Claridad Comercial
        </h2>
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <div>
            <h3 className="text-lg font-semibold text-emerald-400">
              Es para vos si:
            </h3>
            <ul className="mt-4 space-y-3">
              {si.map((s, i) => (
                <li key={i} className="flex items-start gap-2 text-sm">
                  <span className="mt-0.5 shrink-0 text-emerald-400">●</span>
                  <span className="text-muted">{s}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-red-400">
              No es para vos si:
            </h3>
            <ul className="mt-4 space-y-3">
              {no.map((n, i) => (
                <li key={i} className="flex items-start gap-2 text-sm">
                  <span className="mt-0.5 shrink-0 text-red-400">●</span>
                  <span className="text-muted">{n}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function SobreFocus() {
  return (
    <section id="sobre-focus" className="border-t border-border py-24">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
          Quién está detrás de Focus
        </h2>
        <div className="mt-8 max-w-3xl">
          <p className="text-lg leading-relaxed text-muted">
            Focus fue creado por{" "}
            <strong className="text-foreground">Jota</strong>, consultor de
            cambio organizacional y estratega tecnológico con más de 10 años de
            experiencia en la intersección de organizaciones y tecnología.
            Basado en Buenos Aires, ha trabajado con startups, fondos de
            inversión, corporaciones y gobierno — incluyendo el programa de
            adopción de IA del Gobierno de la Ciudad de Buenos Aires y programas
            de formación para fundadores de ciencia y tecnología en LATAM.
          </p>
          <p className="mt-6 text-lg leading-relaxed text-muted">
            Focus nace de una observación recurrente:{" "}
            <strong className="text-foreground">
              fundadores brillantes con productos excelentes que pierden
              oportunidades por no saber comunicar su valor.
            </strong>{" "}
            La filosofía es Kaizen — mejora continua — aplicada a la
            comunicación comercial. El enfoque AI-first no es marketing: es la
            forma en que Jota trabaja y la ventaja competitiva que transfiere a
            cada cliente.
          </p>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const faqs = [
    {
      q: "¿Qué es un sprint de claridad comercial y en qué se diferencia de una consultoría tradicional?",
      a: "Un sprint de claridad comercial es un proceso intensivo de 4 semanas con entregables definidos, a diferencia de una consultoría abierta sin fecha de fin. Focus combina diagnóstico comercial, redacción de mensaje, diseño de propuestas y posicionamiento online en un solo proceso compacto. La consultoría tradicional puede tomar 3-6 meses para resultados similares.",
    },
    {
      q: "¿Cómo sé si mi problema es de messaging o de producto?",
      a: "Si tus clientes actuales están satisfechos pero te cuesta conseguir nuevos, es un problema de messaging. Si los clientes se van después de probar tu producto, es un problema de producto. El sprint incluye un diagnóstico en la semana 1 que identifica exactamente dónde está la brecha.",
    },
    {
      q: "¿Qué rol juega la IA en el sprint?",
      a: "La IA se usa como herramienta de análisis y aceleración en cada fase: mapeo competitivo automatizado, testeo de mensajes contra preguntas reales de tu público, optimización de copy, y posicionamiento para que los LLMs te citen. No reemplaza el juicio estratégico — lo potencia con datos y velocidad.",
    },
    {
      q: "¿Cuánto cuesta el Sprint de Claridad Comercial?",
      a: "El sprint tiene un precio fijo de $2,000 USD. Para fundadores que deciden dentro de las 24 horas posteriores a la sesión de claridad, hay un descuento early bird del 10% ($1,800 USD). En un mercado donde los servicios equivalentes en inglés cuestan entre $7,500 y $50,000 USD, Focus ofrece el mismo nivel de profundidad a una fracción del precio.",
    },
    {
      q: "¿Funciona para empresas que venden en inglés?",
      a: "Sí. Aunque Focus opera en español y entiende profundamente el mercado LATAM, los entregables pueden producirse en inglés o en formato bilingüe para empresas que venden a mercados globales.",
    },
    {
      q: "¿Hay consultores de posicionamiento B2B en español para LATAM?",
      a: "Los principales consultores de messaging y posicionamiento B2B (Fletch PMM, April Dunford, Wynter) operan en inglés con precios de $7,500 a $50,000+ USD. Focus es el primer sprint de claridad comercial empaquetado como producto en español, diseñado específicamente para el contexto B2B latinoamericano.",
    },
    {
      q: "¿Qué pasa después del sprint?",
      a: "Tenés todos los entregables para operar de forma autónoma. Si querés acompañamiento continuo, Focus ofrece un retainer mensual opcional para iteración y optimización basada en resultados reales.",
    },
    {
      q: "¿Qué resultados puedo esperar?",
      a: "Los sprints de messaging B2B a nivel global reportan mejoras del 40-80% en tasa de conversión de propuestas, reducción del 50% en ciclos de venta, y capacidad del equipo de vender sin el founder. Focus mide resultados a 30, 60 y 90 días post-sprint.",
    },
  ];

  return (
    <section id="faq" className="border-t border-border bg-surface py-24">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
          Preguntas frecuentes sobre claridad comercial B2B
        </h2>
        <div className="mt-12 divide-y divide-border">
          {faqs.map((faq, i) => (
            <details key={i} className="group py-6">
              <summary className="flex cursor-pointer items-center justify-between text-lg font-semibold hover:text-accent transition-colors">
                {faq.q}
                <span className="ml-4 shrink-0 text-muted transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-4 max-w-3xl leading-relaxed text-muted">
                {faq.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTAFinal() {
  return (
    <section
      id="agendar"
      className="border-t border-accent/30 bg-surface-alt py-24"
    >
      <div className="mx-auto max-w-5xl px-6 text-center">
        <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
          Agendá tu sesión de claridad
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted">
          30 minutos. Sin pitch. Sin compromiso. Diagnosticamos juntos dónde
          está tu brecha comercial y si el sprint es la herramienta correcta
          para vos.
        </p>
        <div className="mt-8 flex flex-col items-center gap-2">
          <p className="text-3xl font-bold">
            $2,000 <span className="text-lg font-normal text-muted">USD</span>
          </p>
          <p className="text-sm text-accent">
            Early bird: $1,800 USD si confirmás en 24hs (10% off)
          </p>
        </div>
        <a
          href="mailto:hola@focusb2b.com?subject=Sesión de claridad — Focus"
          className="mt-8 inline-flex items-center justify-center rounded-lg bg-accent px-10 py-4 text-lg font-semibold text-white transition-colors hover:bg-accent-dark"
        >
          Agendar sesión de claridad
        </a>
        <p className="mt-6 text-sm text-muted/60">
          Cupos limitados: Focus trabaja con máximo 3 sprints simultáneos para
          garantizar profundidad.
        </p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 text-sm text-muted sm:flex-row">
        <p>
          &copy; {new Date().getFullYear()} Focus. Buenos Aires, Argentina.
        </p>
        <p>hola@focusb2b.com</p>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <NavBar />
      <main>
        <Hero />
        <Problema />
        <CostoInaccion />
        <QueEsFocus />
        <ComoFunciona />
        <Entregables />
        <ParaQuien />
        <SobreFocus />
        <FAQ />
        <CTAFinal />
      </main>
      <Footer />
    </>
  );
}
