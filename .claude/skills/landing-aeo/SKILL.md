# Skill: landing-aeo

- **name**: `landing-aeo`
- **description**: Diseño, auditoría y evaluación de landing pages para AEO/GEO/LLMO
- **effort-level**: `session`
- **triggers**: landing, AEO, GEO, LLMO, optimizar para IA, schema markup, llms.txt, auditar landing, scorecard, visibilidad IA, citaciones, share of voice, SOV-AI, chunking, E-E-A-T

---

## Contexto

En la era post-SEO, los LLMs son el nuevo canal de descubrimiento. Una landing optimizada para AEO (Answer Engine Optimization) / GEO (Generative Engine Optimization) / LLMO (LLM Optimization) necesita ser **citable, parseable y semánticamente rica** para que ChatGPT, Perplexity, Claude y otros la referencien en sus respuestas.

Esta skill tiene tres modos de operación:
1. **Diseñar** una landing nueva optimizada para IA
2. **Auditar** una landing existente
3. **Evaluar** en ciclos cortos (scorecard, sprint 30d, test con LLMs)

---

## Modo 1 — Diseñar landing nueva

Activar cuando el usuario quiere crear una landing desde cero o rediseñar una existente.

### Pasos

**Paso 1 — Recopilar brief**
Usar el template `templates/brief-landing.md`. Completar con el usuario:
- Objetivo de la landing
- Público objetivo
- Propuesta de valor
- Competidores directos
- Keywords y preguntas frecuentes
- Assets disponibles (datos, testimonios, casos)

**Paso 2 — Investigar intención**
Generar las preguntas que el público haría a un LLM sobre el tema:
- 10-15 preguntas tipo "¿Qué es...?", "¿Cómo funciona...?", "¿Cuál es mejor...?"
- Agrupar por intención: informacional, comparativa, transaccional
- Priorizar las que tienen mayor probabilidad de generar citación

**Paso 3 — Diseñar arquitectura modular (chunking semántico)**
La landing debe estar organizada en bloques independientes que un LLM pueda extraer:
- Cada sección = 1 chunk citable (~100-200 palabras)
- Usar headings H2/H3 descriptivos (no creativos, sino informativos)
- Cada bloque responde UNA pregunta específica
- Estructura sugerida:
  1. Hero: respuesta directa a la pregunta principal
  2. Problema/Oportunidad
  3. Solución/Propuesta de valor
  4. Cómo funciona (pasos)
  5. Evidencia (datos, casos, testimonios)
  6. FAQ (5-8 preguntas)
  7. CTA con contexto

**Paso 4 — Redactar copy con BLUF**
BLUF = Bottom Line Up Front. Cada bloque:
- Primera oración (40-60 palabras): respuesta directa y completa
- Resto del bloque: evidencia, contexto, detalle
- Usar datos concretos: números, porcentajes, nombres
- Incluir "entity mentions" (personas, organizaciones, metodologías con nombre propio)
- Tono: autoritativo pero accesible

**Paso 5 — Especificar Schema Markup**
Usar los ejemplos de `templates/schema-markup-ejemplos.md`:
- `FAQPage` para la sección de preguntas frecuentes
- `Article` o `WebPage` para el contenido principal
- `Organization` para la entidad detrás
- `Product`/`Service` si aplica
- `HowTo` para procesos paso a paso
- `BreadcrumbList` para navegación

**Paso 6 — Generar llms.txt**
Usar `templates/llms-txt-template.md`:
- Crear archivo `/llms.txt` en la raíz del dominio
- Incluir: descripción de la entidad, URLs importantes, topics, contacto
- Validar formato según especificación

**Paso 7 — Checklist E-E-A-T + specs técnicas**
Verificar:
- [ ] Autoría clara (nombre, bio, credenciales)
- [ ] Experiencia demostrable (casos, datos propios)
- [ ] Fuentes citadas con links
- [ ] Fecha de publicación/actualización visible
- [ ] SSR o pre-rendering (contenido en HTML, no solo JS)
- [ ] LCP < 2.5s
- [ ] HTML semántico limpio (evitar divs innecesarios)
- [ ] Meta tags completos (title, description, og:)
- [ ] Sitemap actualizado
- [ ] robots.txt permite crawling de LLM bots

### Entregable Modo 1
Documento con:
- Brief completado
- Arquitectura de la landing (wireframe textual)
- Copy completo con BLUF
- JSON-LD de Schema Markup
- Archivo llms.txt
- Checklist E-E-A-T verificado

---

## Modo 2 — Auditar landing existente

Activar cuando el usuario quiere evaluar una landing ya publicada.

### Pasos

**Paso 1 — Recibir la landing**
Opciones:
- URL (usar WebFetch para obtener contenido)
- HTML/texto pegado directamente
- Screenshot (analizar visualmente)

**Paso 2 — Evaluar contra checklist**
Usar `templates/auditoria-checklist.md`. Evaluar 6 categorías:

| Categoría | Factores |
|-----------|----------|
| Arquitectura de contenido | Chunking, headings, BLUF, extensión por bloque |
| Schema Markup | Tipos implementados, validez, completitud |
| E-E-A-T | Autoría, experiencia, fuentes, fecha |
| Formato IA-friendly | HTML semántico, parseo limpio, FAQ estructurado |
| Infraestructura técnica | SSR, velocidad, robots.txt, sitemap |
| Citabilidad | Datos propios, frases citables, entity mentions, llms.txt |

**Paso 3 — Puntuar cada factor**
Escala por factor:
- **0** = Ausente
- **1** = Parcial / con problemas
- **2** = Óptimo

**Paso 4 — Generar reporte**
- Puntaje total sobre máximo posible
- Puntaje por categoría (gráfico textual)
- Top 5 mejoras con mayor impacto
- Estimación de dificultad (fácil/medio/difícil)
- Quick wins (mejoras de alto impacto y baja dificultad)

**Paso 5 — Versión mejorada (opcional)**
Si el usuario lo pide:
- Reescribir secciones con BLUF
- Generar Schema Markup faltante
- Proponer estructura FAQ
- Crear llms.txt

### Entregable Modo 2
Reporte de auditoría con puntajes, hallazgos clave, y plan de mejoras priorizado.

---

## Modo 3 — Evaluación en ciclos cortos

### 3.1 Scorecard rápido

Activar con: "scorecard", "puntaje de la landing", "cómo está la landing"

Usar `templates/scorecard-aeo.md`. Puntaje ponderado sobre 100:

| Factor | Peso | Qué mide |
|--------|------|----------|
| Citas externas | 33.5% | ¿Otros sitios/LLMs citan esta landing? |
| Fluidez de respuesta | 22.5% | ¿Los LLMs pueden generar respuestas fluidas basándose en el contenido? |
| Estadísticas citables | 20% | ¿Hay datos propios, benchmarks, números concretos? |
| Schema Markup | 10% | ¿Está correctamente implementado? |
| llms.txt | 7% | ¿Existe y está bien formateado? |
| E-E-A-T | 7% | ¿Autoría, experiencia, autoridad, confianza? |

Procedimiento:
1. Evaluar cada factor (0-10)
2. Aplicar peso
3. Sumar puntaje total
4. Comparar con iteración anterior (si existe)
5. Definir 3 acciones para siguiente iteración

### 3.2 Sprint 30 días

Activar con: "sprint 30 días", "plan de mejora de landing", "sprint AEO"

Usar `templates/sprint-30d.md`:

| Semana | Foco | Entregable |
|--------|------|------------|
| 1 | Auditoría de entidades | Mapa de entidades, brechas identificadas |
| 2 | Schema Markup | JSON-LD implementado y validado |
| 3 | Chunking semántico | Contenido reestructurado con BLUF |
| 4 | Testing + Scorecard | Test con LLMs, scorecard final, comparativa |

**Integración EcoCycle:** Al iniciar un sprint, crear automáticamente:
```
# Crear iniciativa
npx tsx src/cli/board.ts add --title "Sprint AEO: [nombre landing]" --phase brote --project [proyecto]

# Crear tareas semanales
npx tsx src/cli/board.ts add --title "S1: Auditoría entidades [landing]" --phase semilla --parent [id-iniciativa]
npx tsx src/cli/board.ts add --title "S2: Schema Markup [landing]" --phase semilla --parent [id-iniciativa]
npx tsx src/cli/board.ts add --title "S3: Chunking semántico [landing]" --phase semilla --parent [id-iniciativa]
npx tsx src/cli/board.ts add --title "S4: Testing + Scorecard [landing]" --phase semilla --parent [id-iniciativa]
```

### 3.3 Test con LLMs

Activar con: "qué dice [LLM] sobre", "test con LLMs", "cómo nos ve la IA", "posicionamiento IA"

Usar `templates/test-llms.md`:

1. Definir 5 preguntas diagnósticas relevantes al negocio
2. Hacer las mismas preguntas a ChatGPT, Perplexity y Claude
3. Registrar para cada respuesta:
   - ¿Menciona la marca/producto?
   - ¿Cita datos de la landing?
   - ¿Posición vs competidores?
   - ¿Exactitud de la información?
4. Calcular SOV-AI (Share of Voice AI): % de menciones propias vs competidores
5. Comparar con test anterior (si existe)

---

## Métricas clave

| Métrica | Definición | Cómo medir |
|---------|-----------|------------|
| **SOV-AI** | Share of Voice en respuestas de LLMs | Test periódico con preguntas diagnósticas |
| **Volumen citaciones** | Cantidad de veces citado por LLMs | Monitoreo manual o herramientas (Otterly, Nudge) |
| **ΔV** | Cambio en volumen de citaciones entre períodos | Comparativa scorecard a scorecard |
| **Tasa conversión LLM** | Conversión de tráfico referido por LLMs | Analytics (utm_source, referrer) |

Referencia: el tráfico referido por LLMs tiene ~4.4x mayor tasa de conversión que búsqueda orgánica tradicional.

---

## Herramientas de referencia

| Herramienta | Uso | Tipo |
|-------------|-----|------|
| **Nudge** | Monitoreo de citaciones en LLMs | SaaS |
| **Otterly.ai** | Tracking de AI visibility | SaaS |
| **Authoritas** | SEO + AEO analytics | SaaS |
| **Schema.org Validator** | Validar JSON-LD | Gratis |
| **Google Rich Results Test** | Verificar schema en Google | Gratis |
| **PageSpeed Insights** | Performance técnico | Gratis |
| **Perplexity** | Test de citación directa | Freemium |

---

## Integración NotebookLM

Cuando se necesiten benchmarks, datos de industria o fundamentos teóricos:
1. Consultar el notebook AEO/GEO en NotebookLM
2. Citar la fuente específica del notebook
3. Usar datos para respaldar recomendaciones del scorecard

Comandos disponibles (si MCP NotebookLM está activo):
- `mcp__notebooklm__search_notebooks` — buscar en notebooks
- `mcp__notebooklm__ask_question` — hacer preguntas al notebook

---

## Integración EcoCycle

Para gestionar sprints y tareas de mejora de landing:
- Crear iniciativas del sprint con `npx tsx src/cli/board.ts add`
- Mover tareas entre fases según progreso
- Usar `npx tsx src/cli/board.ts` para ver tablero
- Ver `.claude/skills/ecocycle.md` para referencia completa de comandos
