# Sprint 30 Días — Optimización AEO

**Landing:** ___
**Proyecto:** ___
**Fecha inicio:** ___
**Scorecard inicial:** ___ / 100

---

## Semana 1: Auditoría de entidades

**Objetivo:** Mapear todas las entidades mencionables y las brechas de información.

### Tareas

- [ ] Identificar entidades principales (personas, organizaciones, productos, conceptos)
- [ ] Verificar presencia de cada entidad en fuentes externas (Wikipedia, LinkedIn, prensa)
- [ ] Mapear "entity gaps": entidades que deberían mencionarse pero no aparecen
- [ ] Documentar qué dicen los LLMs actualmente sobre cada entidad
- [ ] Crear lista priorizada de entidades a fortalecer

### Entregable
Mapa de entidades con estado actual y brechas identificadas.

### Criterio de éxito
Todas las entidades clave identificadas con plan de acción por entidad.

---

## Semana 2: Schema Markup

**Objetivo:** Implementar schema markup completo y validado.

### Tareas

- [ ] Implementar `Organization` schema
- [ ] Implementar `FAQPage` schema
- [ ] Implementar `Article`/`WebPage` schema
- [ ] Implementar `BreadcrumbList`
- [ ] Implementar schemas adicionales según contenido (Product, HowTo, etc.)
- [ ] Validar todos los schemas en Schema.org Validator
- [ ] Verificar en Google Rich Results Test
- [ ] Crear/actualizar `llms.txt`

### Entregable
Todos los JSON-LD implementados y validados sin errores.

### Criterio de éxito
0 errores en validador + llms.txt publicado.

---

## Semana 3: Chunking semántico

**Objetivo:** Reestructurar contenido para máxima citabilidad por LLMs.

### Tareas

- [ ] Reestructurar contenido en bloques de 100-200 palabras
- [ ] Reescribir headings como preguntas/statements descriptivos
- [ ] Aplicar BLUF a cada bloque (respuesta en primeras 40-60 palabras)
- [ ] Agregar datos citables (números, porcentajes, nombres propios)
- [ ] Crear/mejorar sección FAQ (5-8 preguntas basadas en investigación)
- [ ] Verificar E-E-A-T (autoría, fechas, fuentes)
- [ ] Optimizar meta tags (title, description, og:)

### Entregable
Landing reestructurada con contenido citable y BLUF.

### Criterio de éxito
Cada bloque es extraíble independientemente y responde una pregunta específica.

---

## Semana 4: Testing + Scorecard final

**Objetivo:** Medir resultados y documentar mejoras.

### Tareas

- [ ] Ejecutar test con LLMs (template `test-llms.md`)
- [ ] Calcular SOV-AI post-optimización
- [ ] Completar scorecard final
- [ ] Comparar con scorecard inicial
- [ ] Documentar top 3 aprendizajes
- [ ] Definir próximo ciclo de mejora (si aplica)

### Entregable
Scorecard final + comparativa + plan de continuidad.

### Criterio de éxito
Mejora ≥ 15 puntos en scorecard respecto al inicial.

---

## Resumen del sprint

| Semana | Estado | Puntaje parcial | Notas |
|--------|--------|-----------------|-------|
| S1: Entidades | Pendiente | — | |
| S2: Schema | Pendiente | — | |
| S3: Chunking | Pendiente | — | |
| S4: Testing | Pendiente | — | |

**Scorecard inicial:** ___ / 100
**Scorecard final:** ___ / 100
**ΔV:** ___

---

## Integración EcoCycle

Al iniciar este sprint, crear la iniciativa y tareas en ecocycle:

```bash
# Crear iniciativa principal
npx tsx src/cli/board.ts add --title "Sprint AEO: [nombre landing]" --phase brote --project [proyecto]

# Crear tareas semanales (usar el ID de la iniciativa como parent)
npx tsx src/cli/board.ts add --title "S1: Auditoría entidades [landing]" --phase semilla --parent [id]
npx tsx src/cli/board.ts add --title "S2: Schema Markup [landing]" --phase semilla --parent [id]
npx tsx src/cli/board.ts add --title "S3: Chunking semántico [landing]" --phase semilla --parent [id]
npx tsx src/cli/board.ts add --title "S4: Testing + Scorecard [landing]" --phase semilla --parent [id]
```

Mover cada tarea a `brote` al iniciarla y a `crecimiento` al completarla.

---

*Sprint gestionado por Claudia*
