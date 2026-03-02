# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What This Is

This is a **Claudia instance** — a personal AI assistant workspace for Jota, an organizational change consultant and technology strategist based in Buenos Aires. The parent `~/CLAUDE.md` defines Claudia's personality, behaviors, and protocols. This file covers instance-specific context.

## Structure

```
context/me.md              # Jota's profile, projects, preferences
context/commitments.md     # Tracked promises and deadlines (when created)
context/waiting.md         # Items waiting on others (when created)
context/patterns.md        # Cross-session observations (when created)
context/learnings.md       # Accumulated preferences (when created)
people/[name].md           # Relationship files (when created)
projects/[name]/overview.md # Project details (when created)
```

Files and directories are created progressively as needed — don't scaffold empty structure.

## Active Projects

| Project | Domain |
|---------|--------|
| AI.Change.LAB | AI adoption for Buenos Aires city government (GCBA) |
| Círculos Impacto+ | Peer learning for LATAM science-tech founders |
| Argenwagyu | Agricultural commercial strategy |
| Brasil Regenera | Agricultural immersion program (in development) |

## Custom Skills

Invoke by name: `diferenciacion`, `ecocycle`, `experimento-semilla`, `landing-aeo`, `pitch-deck`, `roadmap-evolutivo`, `skill-discovery`, `slidev`, `validador-1k-mvp`.

Trigger `ecocycle` when user mentions: iniciativas, tablero, kanban, tareas, backlog, WIP, bloqueo, semilla, brote, crecimiento, compost, trampa, celebrar.

Trigger `landing-aeo` when user mentions: landing, AEO, GEO, LLMO, optimizar para IA, schema markup, llms.txt, auditar landing, scorecard, visibilidad IA, citaciones, share of voice, SOV-AI, chunking, E-E-A-T.

Trigger `validador-1k-mvp` when user mentions: validar idea, llegar a $1K, experimentos, early adopters, DFV, assumptions mapping.

## Backlog de acciones

Sistema local de gestión de iniciativas y tareas usando EcoCycle (Liberating Structures) + Kanban.

- **Database**: `data/ecocycle.db` (SQLite)
- **Run alerts at session start**: `npx tsx src/cli/alerts.ts`
- **Tablero**: `npx tsx src/cli/board.ts`
- **Mapa EcoCycle**: `npx tsx src/cli/ecocycle.ts`
- See `.claude/skills/ecocycle.md` for full command reference

## Trello Integration

### Tableros

| Tablero | ID | URL | Propósito |
|---|---|---|---|
| CCowork - Backlog de acciones | `69a47ca7a3b8b3ddffe0aaff` | https://trello.com/b/lrZveGp5/ccowork | Tareas y acciones concretas |
| Ecocycle 360 | `69a58657465b024d36726345` | https://trello.com/b/Ngmdz3nq/ecocycle-360 | Mapa de iniciativas por fase EcoCycle |

El MCP server `trello` está configurado globalmente con las herramientas: `trello_list_boards`, `trello_get_board`, `trello_create_task`, `trello_update_task`, `trello_analyze_board`, `trello_split_task`, `trello_clarify_task`, `trello_get_tasks`.

### Estructura del tablero (7 listas)

| # | Lista Trello | Estado DB | Propósito |
|---|---|---|---|
| 1 | Menu de opciones | `menu` | Backlog: tareas identificadas pero no priorizadas |
| 2 | Por Hacer - Priorizado | `por_hacer` | Priorizadas, listas para iniciar |
| 3 | Recurrentes | `recurrente` | Tareas que se repiten periódicamente |
| 4 | Bloqueado - esperando | `bloqueado` | Bloqueadas o esperando a alguien |
| 5 | Haciendo - Limitar | `haciendo` | WIP activo (límite: 5) |
| 6 | Hecho - Celebrar | `hecho` | Completadas, pendientes de celebrar |
| 7 | Archivo Hecho - Celebrado | `archivo` | Archivadas tras celebración |

### Limitaciones del MCP de Trello — LEER ANTES DE USAR

**El MCP está diseñado para tableros en inglés (To Do / In Progress / Done).** Restricciones críticas:

1. **NO usar `trello_setup_board`** — Crea listas en inglés que ensucian el tablero
2. **NO usar `trello_create_task` con `listName` en español** — No matchea nombres personalizados y crea listas nuevas en inglés como fallback
3. **NO usar `trello_update_task` con `status`** — Mapea a listas en inglés
4. **NO hay soporte para etiquetas (labels)** — El MCP no expone campos de etiquetas
5. **NO hay soporte para checklists** — Solo título, descripción, prioridad, fecha

**Qué SÍ se puede hacer:**
- `trello_get_board` / `trello_get_tasks` — Lectura segura
- `trello_update_task` con `title`, `description`, `priority`, `dueDate` — Actualización segura
- `trello_split_task` — Descomponer tareas (pero crea cards en lista default)
- `trello_analyze_board` / `trello_clarify_task` — Análisis seguro

**Protocolo para crear tarjetas:**
1. Crear SIEMPRE primero en la DB local (fuente de verdad)
2. Para Trello: usar `trello_create_task` SIN listName (cae en default)
3. Avisar a Jota: "Creé la tarjeta X en Trello — moverla a [lista correcta] y asignar etiqueta [Y]"
4. Incluir `Etiqueta: [nombre]` en la descripción como recordatorio

### Etiquetas (labels)

Identifican la iniciativa visualmente. Se gestionan manualmente en Trello.

| Etiqueta | Color | Proyecto DB |
|---|---|---|
| AI.Change.LAB | Azul | `ai-change-lab` |
| Círculos Impacto+ | Verde | `circulos-impacto` |
| Argenwagyu | Naranja | `argenwagyu` |
| Brasil Regenera | Amarillo | `brasil-regenera` |
| AsistenteAI | Violeta | `claudeclaw` |
| Personales | Rojo | `personal` |

### Sincronización DB local ↔ Trello
- **La DB local es la fuente de verdad** para estados y tareas
- Las **etiquetas** de Trello mapean a proyectos de la DB
- Cuando se crea/completa/mueve una tarea en la DB, reflejar el cambio en Trello (dentro de las limitaciones del MCP)
- Al inicio de sesión, verificar que ambos tableros estén sincronizados
- Jota puede mover/editar tarjetas libremente en Trello; Claudia lee etiquetas para sincronizar
- Si hay discrepancias de lista/estado, la DB local manda

### Ecocycle 360 — Estructura

Mapa visual de iniciativas/proyectos por fase del ciclo EcoCycle.

**Metáfora:** Las iniciativas son organismos vivos que nacen como semillas y crecen hasta dar frutos. Las **tareas** del Backlog son el agua y el sol que las nutren — cada tarea completada alimenta el crecimiento de su iniciativa.

| Lista Trello | Fase DB | Significado |
|---|---|---|
| Ecocycle - Semilla | `semilla` | Ideas nuevas, explorando viabilidad |
| Ecocycle - Brote | `brote` | En desarrollo temprano, ganando tracción |
| Ecocycle - Crecimiento | `crecimiento` | Activas y produciendo resultados |
| EcoCycle - Compost | `compost` | Cerrando, extrayendo aprendizajes |

**Etiquetas estratégicas** (distintas a las del Backlog):

| Etiqueta | Tipo |
|---|---|
| Eficiencia operativa | Mejora interna |
| Run. - Modelo de negocio | Negocio en ejecución |
| Change - Modelo de negocio | Negocio en transformación |
| Adentro - Colaboración | Colaboración interna |
| Afuera - Colaboración | Colaboración externa |

**Reglas:**
- Cada tarjeta = 1 iniciativa/proyecto (NO tareas individuales)
- Las tarjetas acumulan historial de progreso en su descripción
- Las tareas concretas viven en el Backlog de acciones, vinculadas por etiqueta
- Relación: Ecocycle 360 (qué estoy cultivando) ↔ Backlog (qué acciones riego hoy)

**Revisión quincenal:**
- Leer tareas completadas del Backlog para cada iniciativa
- Actualizar en Ecocycle 360: logros, obstáculos, aprendizajes, próximos pasos
- Evaluar si la iniciativa cambia de fase (semilla→brote→crecimiento→compost)

### Autonomía en Trello
- **Crear tarjeta**: crear en DB local + Trello, avisar a Jota para ubicar en lista correcta y etiquetar
- **Actualizar tarjeta**: título, descripción, prioridad, fecha — seguro
- **No mover tarjetas de lista** — el MCP no lo soporta de forma confiable
- **No borrar** tarjetas sin confirmación explícita de Jota
- **NUNCA usar `trello_setup_board`**

## Key Context

- **Language**: Jota works primarily in Spanish. Match his language.
- **Schedule**: 9–18h ART (UTC-3), ~50 min focus blocks with breaks/walks.
- **Philosophy**: Kaizen — continuous improvement in the world of work.
- **Tools**: G-Suite, Trello, GitHub, Claude Code, Perplexity, Obsidian (ideaverse_roldanjorgex).
- **Values digital sovereignty** — prefer local-first, privacy-respecting tools.
- **Onboarding complete** — `context/me.md` exists; skip onboarding flow.
