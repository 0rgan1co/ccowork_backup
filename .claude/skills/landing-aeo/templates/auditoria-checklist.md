# Checklist de Auditoría AEO

Evaluar cada factor: **0** = Ausente | **1** = Parcial | **2** = Óptimo

---

## 1. Arquitectura de contenido

| # | Factor | 0 | 1 | 2 | Notas |
|---|--------|---|---|---|-------|
| 1.1 | Chunking semántico: contenido dividido en bloques independientes (~100-200 palabras) | | | | |
| 1.2 | Headings descriptivos (H2/H3 que funcionan como preguntas o statements) | | | | |
| 1.3 | BLUF: cada bloque abre con respuesta directa (40-60 palabras) | | | | |
| 1.4 | Extensión adecuada por bloque (ni demasiado largo ni fragmentado) | | | | |
| 1.5 | Jerarquía de información clara (lo más importante primero) | | | | |

**Subtotal: ___ / 10**

---

## 2. Schema Markup

| # | Factor | 0 | 1 | 2 | Notas |
|---|--------|---|---|---|-------|
| 2.1 | FAQPage schema implementado para preguntas frecuentes | | | | |
| 2.2 | Article/WebPage schema con autor, fecha, publisher | | | | |
| 2.3 | Organization schema con datos completos | | | | |
| 2.4 | Product/Service schema (si aplica) | | | | |
| 2.5 | Schema válido (sin errores en validator) | | | | |

**Subtotal: ___ / 10**

---

## 3. E-E-A-T (Experience, Expertise, Authoritativeness, Trustworthiness)

| # | Factor | 0 | 1 | 2 | Notas |
|---|--------|---|---|---|-------|
| 3.1 | Autoría clara: nombre, bio, credenciales visibles | | | | |
| 3.2 | Experiencia demostrable: casos propios, datos de primera mano | | | | |
| 3.3 | Fuentes externas citadas con links | | | | |
| 3.4 | Fecha de publicación/actualización visible | | | | |
| 3.5 | Señales de confianza: certificaciones, premios, testimonios verificables | | | | |

**Subtotal: ___ / 10**

---

## 4. Formato IA-friendly

| # | Factor | 0 | 1 | 2 | Notas |
|---|--------|---|---|---|-------|
| 4.1 | HTML semántico (article, section, header, main, nav) | | | | |
| 4.2 | Contenido accesible sin JavaScript (SSR/pre-rendering) | | | | |
| 4.3 | FAQ estructurado (preguntas y respuestas claramente delimitadas) | | | | |
| 4.4 | Listas y tablas para datos comparativos | | | | |
| 4.5 | Texto limpio parseable (sin texto en imágenes, sin iframes innecesarios) | | | | |

**Subtotal: ___ / 10**

---

## 5. Infraestructura técnica

| # | Factor | 0 | 1 | 2 | Notas |
|---|--------|---|---|---|-------|
| 5.1 | LCP < 2.5 segundos | | | | |
| 5.2 | robots.txt permite crawling de LLM bots (GPTBot, ClaudeBot, PerplexityBot) | | | | |
| 5.3 | Sitemap XML actualizado e incluye la landing | | | | |
| 5.4 | Meta tags completos (title, description, og:title, og:description) | | | | |
| 5.5 | HTTPS activo y sin mixed content | | | | |

**Subtotal: ___ / 10**

---

## 6. Citabilidad

| # | Factor | 0 | 1 | 2 | Notas |
|---|--------|---|---|---|-------|
| 6.1 | Datos propios citables (estadísticas, benchmarks, resultados originales) | | | | |
| 6.2 | Frases citables ("soundbites") con información concreta | | | | |
| 6.3 | Entity mentions (nombres de personas, organizaciones, metodologías) | | | | |
| 6.4 | llms.txt presente en la raíz del dominio | | | | |
| 6.5 | Contenido único (no duplicado de otras fuentes) | | | | |

**Subtotal: ___ / 10**

---

## Resumen

| Categoría | Puntaje | Máximo |
|-----------|---------|--------|
| 1. Arquitectura de contenido | ___ | 10 |
| 2. Schema Markup | ___ | 10 |
| 3. E-E-A-T | ___ | 10 |
| 4. Formato IA-friendly | ___ | 10 |
| 5. Infraestructura técnica | ___ | 10 |
| 6. Citabilidad | ___ | 10 |
| **TOTAL** | **___** | **60** |

### Escala de interpretación

| Rango | Nivel | Significado |
|-------|-------|-------------|
| 48-60 | Excelente | Landing altamente optimizada para IA |
| 36-47 | Bueno | Base sólida, mejoras puntuales |
| 24-35 | Regular | Oportunidades significativas de mejora |
| 12-23 | Débil | Requiere reestructuración importante |
| 0-11 | Crítico | No está preparada para AEO |

### Top 5 mejoras prioritarias

| # | Mejora | Impacto | Dificultad | Factor |
|---|--------|---------|------------|--------|
| 1 | | Alto/Medio/Bajo | Fácil/Medio/Difícil | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |

---

*Auditoría realizada: ___ | Landing: ___ | Auditor: Claudia*
