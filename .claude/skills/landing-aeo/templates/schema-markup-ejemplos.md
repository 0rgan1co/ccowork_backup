# Schema Markup — Ejemplos JSON-LD

Copiar, adaptar y pegar en el `<head>` de la landing dentro de `<script type="application/ld+json">`.

---

## FAQPage

Para secciones de preguntas frecuentes. Cada par pregunta/respuesta se convierte en un resultado enriquecido.

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "¿Qué es [tema]?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Respuesta directa y completa en 2-3 oraciones. Incluir datos concretos."
      }
    },
    {
      "@type": "Question",
      "name": "¿Cómo funciona [tema]?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Explicación paso a paso. Usar datos y ejemplos específicos."
      }
    },
    {
      "@type": "Question",
      "name": "¿Cuánto cuesta [tema]?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Rango de precios o modelo de pricing. Ser específico."
      }
    }
  ]
}
```

---

## Article

Para contenido editorial, blog posts, guías, reportes.

```json
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Título del artículo (máx 110 caracteres)",
  "description": "Descripción concisa del contenido",
  "author": {
    "@type": "Person",
    "name": "Nombre del Autor",
    "url": "https://ejemplo.com/autor",
    "jobTitle": "Rol o título profesional"
  },
  "publisher": {
    "@type": "Organization",
    "name": "Nombre de la Organización",
    "logo": {
      "@type": "ImageObject",
      "url": "https://ejemplo.com/logo.png"
    }
  },
  "datePublished": "2026-01-15",
  "dateModified": "2026-02-28",
  "image": "https://ejemplo.com/imagen-principal.jpg",
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": "https://ejemplo.com/articulo"
  }
}
```

---

## Product

Para landing de productos o servicios con precio.

```json
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Nombre del Producto/Servicio",
  "description": "Descripción completa del producto",
  "brand": {
    "@type": "Brand",
    "name": "Nombre de Marca"
  },
  "offers": {
    "@type": "Offer",
    "price": "1500",
    "priceCurrency": "USD",
    "availability": "https://schema.org/InStock",
    "url": "https://ejemplo.com/producto"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "reviewCount": "127"
  },
  "review": [
    {
      "@type": "Review",
      "author": {
        "@type": "Person",
        "name": "Cliente Ejemplo"
      },
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": "5"
      },
      "reviewBody": "Testimonio del cliente con detalle específico."
    }
  ]
}
```

---

## Organization

Para la entidad detrás de la landing. Fundamental para E-E-A-T.

```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Nombre de la Organización",
  "url": "https://ejemplo.com",
  "logo": "https://ejemplo.com/logo.png",
  "description": "Descripción concisa de la organización",
  "foundingDate": "2020",
  "founder": {
    "@type": "Person",
    "name": "Nombre del Fundador"
  },
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Buenos Aires",
    "addressCountry": "AR"
  },
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "sales",
    "email": "contacto@ejemplo.com"
  },
  "sameAs": [
    "https://linkedin.com/company/ejemplo",
    "https://twitter.com/ejemplo"
  ]
}
```

---

## HowTo

Para procesos paso a paso, metodologías, tutoriales.

```json
{
  "@context": "https://schema.org",
  "@type": "HowTo",
  "name": "Cómo [lograr resultado]",
  "description": "Guía paso a paso para [objetivo]",
  "totalTime": "PT30M",
  "step": [
    {
      "@type": "HowToStep",
      "position": 1,
      "name": "Paso 1: [Acción]",
      "text": "Descripción detallada del paso. Incluir datos concretos.",
      "image": "https://ejemplo.com/paso1.jpg"
    },
    {
      "@type": "HowToStep",
      "position": 2,
      "name": "Paso 2: [Acción]",
      "text": "Descripción detallada del paso."
    },
    {
      "@type": "HowToStep",
      "position": 3,
      "name": "Paso 3: [Acción]",
      "text": "Descripción detallada del paso."
    }
  ]
}
```

---

## BreadcrumbList

Para navegación jerárquica. Ayuda a LLMs a entender la estructura del sitio.

```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Inicio",
      "item": "https://ejemplo.com"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Servicios",
      "item": "https://ejemplo.com/servicios"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "Nombre del Servicio",
      "item": "https://ejemplo.com/servicios/nombre"
    }
  ]
}
```

---

## Combinación recomendada para landing AEO

Una landing típica debería incluir al menos:

1. **Organization** — Siempre (identifica la entidad)
2. **FAQPage** — Siempre (alto impacto en citabilidad)
3. **Article** o **WebPage** — Siempre (contexto del contenido)
4. **BreadcrumbList** — Siempre (estructura de navegación)
5. **Product/Service** — Si aplica
6. **HowTo** — Si hay proceso paso a paso

### Validación

Después de implementar, validar en:
- [Schema.org Validator](https://validator.schema.org/)
- [Google Rich Results Test](https://search.google.com/test/rich-results)
