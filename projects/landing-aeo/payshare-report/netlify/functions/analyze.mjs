const BREVO_API = "https://api.brevo.com/v3/smtp/email";

export default async (req) => {
  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), { status: 405 });
  }

  let body;
  try {
    body = await req.json();
  } catch {
    return new Response(JSON.stringify({ error: "Invalid JSON" }), { status: 400 });
  }

  const { url, email } = body;

  if (!url || !email || !email.includes("@")) {
    return new Response(JSON.stringify({ error: "URL y email son requeridos" }), { status: 400 });
  }

  let parsedUrl;
  try {
    parsedUrl = new URL(url.startsWith("http") ? url : `https://${url}`);
  } catch {
    return new Response(JSON.stringify({ error: "URL inválida" }), { status: 400 });
  }

  const fullUrl = parsedUrl.href;
  const domain = parsedUrl.hostname;

  try {
    // Fetch page + auxiliaries in parallel
    const [htmlRes, robotsRes, llmsRes, sitemapRes] = await Promise.allSettled([
      fetchWithTimeout(fullUrl, 12000),
      fetchWithTimeout(`${parsedUrl.origin}/robots.txt`, 5000),
      fetchWithTimeout(`${parsedUrl.origin}/llms.txt`, 5000),
      fetchWithTimeout(`${parsedUrl.origin}/sitemap.xml`, 5000),
    ]);

    if (htmlRes.status !== "fulfilled" || !htmlRes.value.ok) {
      return new Response(JSON.stringify({ error: `No se pudo acceder a ${fullUrl}` }), { status: 422 });
    }

    const html = await htmlRes.value.text();
    const robotsTxt = robotsRes.status === "fulfilled" && robotsRes.value.ok ? await robotsRes.value.text() : null;
    const llmsTxt = llmsRes.status === "fulfilled" && llmsRes.value.ok ? await llmsRes.value.text() : null;
    const sitemapXml = sitemapRes.status === "fulfilled" && sitemapRes.value.ok ? await sitemapRes.value.text() : null;

    // Analyze
    const categories = analyzeAll(html, robotsTxt, llmsTxt, sitemapXml);
    const score = calcWeightedScore(categories);
    const rank = scoreToRank(score);
    const level = scoreToLevel(score);
    const improvements = generateImprovements(categories);

    // Build email
    const emailHtml = buildEmailHtml({ domain, score, rank, level, categories, improvements, url: fullUrl });

    // Send via Brevo
    const brevoKey = Netlify.env.get("BREVO_API_KEY");
    const senderEmail = Netlify.env.get("BREVO_SENDER_EMAIL") || "hola@jotaroldan.com";

    if (brevoKey) {
      await fetch(BREVO_API, {
        method: "POST",
        headers: {
          "api-key": brevoKey,
          "Content-Type": "application/json",
          "accept": "application/json",
        },
        body: JSON.stringify({
          sender: { name: "AEO Score", email: senderEmail },
          to: [{ email }],
          subject: `Tu AEO Score: ${score}/100 — ${domain}`,
          htmlContent: emailHtml,
        }),
      });
    }

    return new Response(JSON.stringify({
      score,
      rank,
      level,
      domain,
      categories,
      improvements,
    }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });

  } catch (err) {
    return new Response(JSON.stringify({ error: "Error interno: " + err.message }), { status: 500 });
  }
};

// --- Fetch with timeout ---
async function fetchWithTimeout(url, ms) {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), ms);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { "User-Agent": "AEOScore/1.0 (https://aeoranking.netlify.app)" },
      redirect: "follow",
    });
    return res;
  } finally {
    clearTimeout(id);
  }
}

// --- Analysis functions ---
function analyzeAll(html, robotsTxt, llmsTxt, sitemapXml) {
  const lowerHtml = html.toLowerCase();

  return {
    architecture: analyzeArchitecture(html, lowerHtml),
    schema: analyzeSchema(html),
    eeat: analyzeEEAT(html, lowerHtml),
    iaFormat: analyzeIAFormat(html, lowerHtml),
    infrastructure: analyzeInfra(lowerHtml, robotsTxt, sitemapXml),
    citability: analyzeCitability(html, lowerHtml, llmsTxt),
  };
}

function analyzeArchitecture(html, lower) {
  let score = 0;
  const details = [];

  // H1 count
  const h1s = (lower.match(/<h1[\s>]/g) || []).length;
  if (h1s === 1) { score += 2; details.push("H1 único ✓"); }
  else if (h1s > 1) { score += 1; details.push(`${h1s} H1s (debería ser 1)`); }
  else { details.push("Sin H1"); }

  // H2/H3 headings
  const h2s = (lower.match(/<h2[\s>]/g) || []).length;
  const h3s = (lower.match(/<h3[\s>]/g) || []).length;
  if (h2s >= 3) { score += 2; details.push(`${h2s} H2s — buena estructura`); }
  else if (h2s >= 1) { score += 1; details.push(`${h2s} H2s — podría tener más`); }
  else { details.push("Sin H2s"); }

  // Text length (body content approximation)
  const textLen = html.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim().length;
  if (textLen > 3000) { score += 2; details.push("Contenido extenso ✓"); }
  else if (textLen > 1000) { score += 1; details.push("Contenido moderado"); }
  else { details.push("Contenido muy corto"); }

  // FAQ detection
  const hasFaq = lower.includes("faq") || lower.includes("preguntas frecuentes") || lower.includes("frequently asked");
  if (hasFaq) { score += 2; details.push("Sección FAQ detectada ✓"); }
  else { details.push("Sin sección FAQ"); }

  // Heading hierarchy
  if (h2s > 0 && h3s > 0) { score += 2; details.push("Jerarquía H2→H3 ✓"); }
  else if (h2s > 0) { score += 1; details.push("Solo H2, sin H3"); }

  return { score: Math.min(score, 10), max: 10, label: "Arquitectura de contenido", details };
}

function analyzeSchema(html) {
  let score = 0;
  const details = [];

  const ldJsonBlocks = html.match(/<script[^>]*type\s*=\s*["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi) || [];

  if (ldJsonBlocks.length === 0) {
    details.push("Sin Schema Markup");
    return { score: 0, max: 10, label: "Schema Markup", details };
  }

  const types = new Set();
  for (const block of ldJsonBlocks) {
    try {
      const content = block.replace(/<\/?script[^>]*>/gi, "");
      const parsed = JSON.parse(content);
      const extractTypes = (obj) => {
        if (obj["@type"]) types.add(obj["@type"]);
        if (obj["@graph"]) obj["@graph"].forEach(extractTypes);
      };
      extractTypes(parsed);
    } catch { /* skip invalid */ }
  }

  if (types.has("FAQPage")) { score += 3; details.push("FAQPage ✓"); }
  if (types.has("Organization") || types.has("LocalBusiness")) { score += 2; details.push("Organization ✓"); }
  else { details.push("Sin Organization schema"); }
  if (types.has("Article") || types.has("WebPage") || types.has("WebSite")) { score += 1; details.push("Article/WebPage ✓"); }
  if (types.has("Product") || types.has("Service") || types.has("SoftwareApplication")) { score += 2; details.push("Product/Service ✓"); }
  if (types.has("BreadcrumbList")) { score += 1; details.push("BreadcrumbList ✓"); }
  if (types.has("HowTo")) { score += 1; details.push("HowTo ✓"); }

  if (types.size > 0 && score === 0) { score = 1; details.push(`Schemas: ${[...types].join(", ")}`); }

  return { score: Math.min(score, 10), max: 10, label: "Schema Markup", details };
}

function analyzeEEAT(html, lower) {
  let score = 0;
  const details = [];

  // Author detection
  if (lower.includes('rel="author"') || lower.includes("author") && (lower.includes("bio") || lower.includes("about"))) {
    score += 2; details.push("Autoría detectada ✓");
  } else if (lower.includes("author") || lower.includes("autor")) {
    score += 1; details.push("Mención de autor parcial");
  } else { details.push("Sin autoría visible"); }

  // Date detection
  const datePatterns = /\b(20\d{2}[-/]\d{2}[-/]\d{2}|(?:enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre|january|february|march|april|may|june|july|august|september|october|november|december)\s+\d{1,2},?\s+20\d{2})\b/i;
  if (datePatterns.test(html)) { score += 2; details.push("Fecha de publicación visible ✓"); }
  else if (lower.includes("datetime") || lower.includes("date")) { score += 1; details.push("Fecha en metadata"); }
  else { details.push("Sin fecha visible"); }

  // External sources
  const extLinks = (html.match(/href\s*=\s*["']https?:\/\/(?!(?:www\.)?(?:facebook|twitter|linkedin|instagram|youtube))[^"']+["']/gi) || []).length;
  if (extLinks >= 3) { score += 2; details.push(`${extLinks} enlaces a fuentes externas ✓`); }
  else if (extLinks >= 1) { score += 1; details.push(`${extLinks} enlace(s) externo(s)`); }
  else { details.push("Sin fuentes externas citadas"); }

  // Trust signals
  const trustSignals = ["certificación", "certification", "premio", "award", "testimonial", "testimonio", "review", "reseña", "verified", "verificado"];
  const foundTrust = trustSignals.filter(s => lower.includes(s));
  if (foundTrust.length >= 2) { score += 2; details.push("Señales de confianza ✓"); }
  else if (foundTrust.length >= 1) { score += 1; details.push("Alguna señal de confianza"); }
  else { details.push("Sin señales de confianza"); }

  // Credentials
  if (lower.includes("phd") || lower.includes("ceo") || lower.includes("fundador") || lower.includes("founder") || lower.includes("director") || lower.includes("expert")) {
    score += 2; details.push("Credenciales detectadas ✓");
  }

  return { score: Math.min(score, 10), max: 10, label: "E-E-A-T", details };
}

function analyzeIAFormat(html, lower) {
  let score = 0;
  const details = [];

  // Semantic HTML tags
  const semanticTags = ["<article", "<section", "<main", "<nav", "<header", "<footer", "<aside"];
  const foundSemantic = semanticTags.filter(t => lower.includes(t));
  if (foundSemantic.length >= 4) { score += 3; details.push(`HTML semántico (${foundSemantic.length} tags) ✓`); }
  else if (foundSemantic.length >= 2) { score += 2; details.push(`HTML parcialmente semántico (${foundSemantic.length} tags)`); }
  else if (foundSemantic.length >= 1) { score += 1; details.push("Poco HTML semántico"); }
  else { details.push("Sin HTML semántico"); }

  // FAQ structured
  const hasFaqStructured = lower.includes("faqpage") || (lower.includes("faq") && (lower.includes("<dt") || lower.includes("<details")));
  if (hasFaqStructured) { score += 2; details.push("FAQ estructurado ✓"); }

  // Lists and tables
  const hasLists = lower.includes("<ul") || lower.includes("<ol");
  const hasTables = lower.includes("<table");
  if (hasLists && hasTables) { score += 2; details.push("Listas y tablas ✓"); }
  else if (hasLists || hasTables) { score += 1; details.push(hasLists ? "Listas presentes" : "Tablas presentes"); }

  // Clean text (no text in images only)
  const imgCount = (lower.match(/<img/g) || []).length;
  const textLen = html.replace(/<[^>]+>/g, "").trim().length;
  if (textLen > 500 && imgCount < textLen / 200) { score += 2; details.push("Balance texto/imágenes ✓"); }
  else if (textLen > 200) { score += 1; details.push("Texto presente pero limitado"); }

  // Meta viewport
  if (lower.includes('name="viewport"')) { score += 1; details.push("Responsive ✓"); }

  return { score: Math.min(score, 10), max: 10, label: "Formato IA-friendly", details };
}

function analyzeInfra(lower, robotsTxt, sitemapXml) {
  let score = 0;
  const details = [];

  // robots.txt
  if (robotsTxt) {
    const robotsLower = robotsTxt.toLowerCase();
    const llmBots = ["gptbot", "claudebot", "perplexitybot"];
    const blocked = llmBots.filter(bot => {
      const botSection = robotsLower.includes(`user-agent: ${bot}`);
      return botSection && robotsLower.includes("disallow: /");
    });
    if (blocked.length === 0) { score += 2; details.push("robots.txt permite LLM bots ✓"); }
    else { score += 1; details.push(`robots.txt bloquea: ${blocked.join(", ")}`); }
  } else { score += 1; details.push("Sin robots.txt (acceso abierto por defecto)"); }

  // Sitemap
  if (sitemapXml && sitemapXml.includes("<url")) {
    const urlCount = (sitemapXml.match(/<url>/g) || []).length;
    if (urlCount >= 3) { score += 2; details.push(`Sitemap con ${urlCount} URLs ✓`); }
    else { score += 1; details.push(`Sitemap con ${urlCount} URL(s)`); }
  } else { details.push("Sin sitemap.xml"); }

  // Meta tags
  const hasTitle = lower.includes("<title");
  const hasDesc = lower.includes('name="description"');
  const hasOg = lower.includes('property="og:');
  if (hasTitle && hasDesc && hasOg) { score += 3; details.push("Meta tags completos (title + desc + OG) ✓"); }
  else if (hasTitle && hasDesc) { score += 2; details.push("Title + Description ✓, sin OG"); }
  else if (hasTitle) { score += 1; details.push("Solo title tag"); }
  else { details.push("Sin meta tags básicos"); }

  // HTTPS (inferred from fetch success)
  score += 1; details.push("HTTPS ✓");

  // Lang attribute
  if (lower.includes('lang="') || lower.includes("lang='")) { score += 1; details.push("Atributo lang ✓"); }

  // Canonical
  if (lower.includes('rel="canonical"')) { score += 1; details.push("Canonical ✓"); }

  return { score: Math.min(score, 10), max: 10, label: "Infraestructura técnica", details };
}

function analyzeCitability(html, lower, llmsTxt) {
  let score = 0;
  const details = [];

  // llms.txt
  if (llmsTxt && llmsTxt.length > 50) {
    score += 3; details.push("llms.txt presente ✓");
  } else if (llmsTxt) {
    score += 1; details.push("llms.txt presente pero muy corto");
  } else { details.push("Sin llms.txt"); }

  // Citable stats (numbers, percentages)
  const statsPattern = /\b\d+[.,]?\d*\s*(%|por ciento|percent|veces|times|x|clientes|clients|users|usuarios|países|countries|years|años)\b/gi;
  const statsMatches = (html.match(statsPattern) || []).length;
  if (statsMatches >= 5) { score += 3; details.push(`${statsMatches} datos citables ✓`); }
  else if (statsMatches >= 2) { score += 2; details.push(`${statsMatches} datos citables`); }
  else if (statsMatches >= 1) { score += 1; details.push("Pocos datos citables"); }
  else { details.push("Sin datos citables"); }

  // Unique content (check text length vs boilerplate ratio)
  const textContent = html.replace(/<script[\s\S]*?<\/script>/gi, "").replace(/<style[\s\S]*?<\/style>/gi, "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
  if (textContent.length > 2000) { score += 2; details.push("Contenido original extenso ✓"); }
  else if (textContent.length > 800) { score += 1; details.push("Contenido moderado"); }
  else { details.push("Poco contenido original"); }

  // Entity mentions (proper nouns — capitalized words in non-heading context)
  const properNouns = (html.match(/(?<=>)[^<]*[A-Z][a-záéíóúñ]*(?:\s+[A-Z][a-záéíóúñ]*)+/g) || []).length;
  if (properNouns >= 5) { score += 2; details.push("Entity mentions frecuentes ✓"); }
  else if (properNouns >= 2) { score += 1; details.push("Algunas entity mentions"); }
  else { details.push("Pocas entity mentions"); }

  return { score: Math.min(score, 10), max: 10, label: "Citabilidad", details };
}

// --- Scoring ---
function calcWeightedScore(cats) {
  // Normalize each category to 0-100 range, then apply weights
  const weights = {
    citability: 0.335,
    iaFormat: 0.225,
    architecture: 0.20,
    schema: 0.10,
    infrastructure: 0.07,
    eeat: 0.07,
  };

  let total = 0;
  for (const [key, weight] of Object.entries(weights)) {
    const cat = cats[key];
    if (cat) total += (cat.score / cat.max) * 100 * weight;
  }
  return Math.round(total);
}

function scoreToRank(score) {
  // Estimate rank in top 100: higher score = lower (better) rank
  if (score >= 80) return Math.max(1, 15 - Math.floor((score - 80) / 2));
  if (score >= 60) return 15 + Math.floor((80 - score) / 1.5);
  if (score >= 40) return 30 + Math.floor((60 - score) / 1);
  if (score >= 20) return 50 + Math.floor((40 - score) / 1);
  return 70 + Math.floor((20 - score) / 0.7);
}

function scoreToLevel(score) {
  if (score >= 80) return "Excelente";
  if (score >= 60) return "Bueno";
  if (score >= 40) return "Regular";
  if (score >= 20) return "Débil";
  return "Crítico";
}

function generateImprovements(cats) {
  const imps = [];

  // Sort categories by score ascending
  const sorted = Object.entries(cats).sort((a, b) => a[1].score - b[1].score);

  const improvementMap = {
    citability: [
      { title: "Crear llms.txt", desc: "Archivo en la raíz con descripción, topics y key pages para que los LLMs identifiquen tu entidad.", impact: "Alto", difficulty: "Fácil" },
      { title: "Agregar datos citables", desc: "Incluí números concretos: porcentajes, cantidad de clientes, años de experiencia, métricas de resultados.", impact: "Alto", difficulty: "Medio" },
    ],
    schema: [
      { title: "Implementar Schema Markup", desc: "Agregá JSON-LD con FAQPage, Organization y el tipo que corresponda a tu contenido.", impact: "Alto", difficulty: "Fácil" },
      { title: "Agregar Organization schema", desc: "JSON-LD con fundador, contacto y redes sociales. Clave para que los LLMs verifiquen tu entidad.", impact: "Alto", difficulty: "Fácil" },
    ],
    eeat: [
      { title: "Visibilizar autoría", desc: "Mostrá quién está detrás: nombre, bio, credenciales. Los LLMs priorizan fuentes con identidad verificable.", impact: "Alto", difficulty: "Fácil" },
      { title: "Agregar fecha de publicación", desc: "Fecha visible en la página. Los LLMs prefieren contenido con fecha reciente.", impact: "Medio", difficulty: "Fácil" },
    ],
    architecture: [
      { title: "Aplicar BLUF a cada sección", desc: "Abrí cada bloque con la respuesta directa en 40-60 palabras. Los LLMs extraen las primeras oraciones.", impact: "Medio", difficulty: "Medio" },
      { title: "Agregar sección FAQ", desc: "5-8 preguntas frecuentes con respuestas concisas. Alto impacto en citabilidad.", impact: "Alto", difficulty: "Fácil" },
    ],
    iaFormat: [
      { title: "Usar HTML semántico", desc: "Reemplazá divs por article, section, main, nav. Facilita el parseo por LLMs.", impact: "Medio", difficulty: "Medio" },
      { title: "Estructurar FAQ con markup", desc: "Usá dt/dd o details/summary para las preguntas frecuentes.", impact: "Medio", difficulty: "Fácil" },
    ],
    infrastructure: [
      { title: "Configurar robots.txt para LLMs", desc: "Permitir GPTBot, ClaudeBot y PerplexityBot explícitamente.", impact: "Alto", difficulty: "Fácil" },
      { title: "Agregar meta tags OG", desc: "Open Graph tags para que los LLMs entiendan el contexto de la página.", impact: "Medio", difficulty: "Fácil" },
    ],
  };

  for (const [key, cat] of sorted) {
    if (imps.length >= 5) break;
    const suggestions = improvementMap[key] || [];
    for (const s of suggestions) {
      if (imps.length >= 5) break;
      // Only suggest if score is low enough
      if (cat.score <= 7) imps.push(s);
    }
  }

  return imps;
}

// --- Email HTML builder ---
function buildEmailHtml({ domain, score, rank, level, categories, improvements, url }) {
  const levelColor = score >= 80 ? "#6c5ce7" : score >= 60 ? "#00cec9" : score >= 40 ? "#fdcb6e" : score >= 20 ? "#e17055" : "#ff6b6b";

  const catRows = Object.values(categories).map(cat => {
    const pct = Math.round((cat.score / cat.max) * 100);
    const barColor = pct >= 70 ? "#00cec9" : pct >= 40 ? "#fdcb6e" : "#ff6b6b";
    return `
      <tr>
        <td style="padding:12px 16px;font-size:14px;color:#e4e4ed;border-bottom:1px solid #2a2a3a;">${cat.label}</td>
        <td style="padding:12px 16px;border-bottom:1px solid #2a2a3a;">
          <div style="background:#1a1a26;border-radius:4px;height:8px;width:100%;">
            <div style="background:${barColor};border-radius:4px;height:8px;width:${pct}%;"></div>
          </div>
        </td>
        <td style="padding:12px 16px;font-size:14px;font-weight:700;color:${barColor};text-align:right;border-bottom:1px solid #2a2a3a;">${cat.score}/${cat.max}</td>
      </tr>`;
  }).join("");

  const impRows = improvements.map((imp, i) => `
    <tr>
      <td style="padding:12px 16px;font-size:13px;color:#6c5ce7;font-weight:700;border-bottom:1px solid #2a2a3a;width:30px;">${i + 1}</td>
      <td style="padding:12px 16px;border-bottom:1px solid #2a2a3a;">
        <div style="font-size:14px;font-weight:600;color:#e4e4ed;margin-bottom:4px;">${imp.title}</div>
        <div style="font-size:12px;color:#8888a0;">${imp.desc}</div>
      </td>
      <td style="padding:12px 16px;font-size:11px;text-align:right;border-bottom:1px solid #2a2a3a;">
        <span style="background:${imp.impact === "Alto" ? "rgba(255,107,107,0.15)" : "rgba(253,203,110,0.15)"};color:${imp.impact === "Alto" ? "#ff6b6b" : "#fdcb6e"};padding:3px 8px;border-radius:4px;font-weight:600;">${imp.impact}</span>
      </td>
    </tr>`).join("");

  return `<!DOCTYPE html>
<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"></head>
<body style="margin:0;padding:0;background:#0a0a0f;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">
<div style="max-width:620px;margin:0 auto;padding:32px 20px;">

  <!-- Header -->
  <div style="text-align:center;padding-bottom:32px;border-bottom:1px solid #2a2a3a;">
    <div style="font-size:12px;font-weight:600;color:#6c5ce7;letter-spacing:2px;text-transform:uppercase;">AEO SCORE</div>
    <h1 style="font-size:22px;color:#e4e4ed;margin:16px 0 8px;">Reporte de Visibilidad IA</h1>
    <p style="font-size:14px;color:#8888a0;margin:0;">${domain}</p>
  </div>

  <!-- Score -->
  <div style="text-align:center;padding:40px 0;">
    <div style="display:inline-block;width:120px;height:120px;border-radius:50%;border:6px solid ${levelColor};position:relative;">
      <div style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);text-align:center;">
        <div style="font-size:36px;font-weight:800;color:${levelColor};">${score}</div>
        <div style="font-size:11px;color:#8888a0;">de 100</div>
      </div>
    </div>
    <div style="margin-top:16px;">
      <span style="display:inline-block;padding:6px 20px;border-radius:20px;font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:1px;background:${levelColor}22;color:${levelColor};border:1px solid ${levelColor}44;">${level} — #${rank} de 100</span>
    </div>
  </div>

  <!-- Categories -->
  <div style="background:#12121a;border:1px solid #2a2a3a;border-radius:12px;overflow:hidden;margin-bottom:32px;">
    <div style="padding:20px 16px 8px;font-size:16px;font-weight:700;color:#e4e4ed;">Desglose por categoría</div>
    <table style="width:100%;border-collapse:collapse;">
      ${catRows}
    </table>
  </div>

  <!-- Improvements -->
  <div style="background:#12121a;border:1px solid #2a2a3a;border-radius:12px;overflow:hidden;margin-bottom:32px;">
    <div style="padding:20px 16px 8px;font-size:16px;font-weight:700;color:#e4e4ed;">Top ${improvements.length} mejoras prioritarias</div>
    <table style="width:100%;border-collapse:collapse;">
      ${impRows}
    </table>
  </div>

  <!-- CTA -->
  <div style="text-align:center;padding:32px 0;border-top:1px solid #2a2a3a;">
    <p style="font-size:14px;color:#8888a0;margin:0 0 16px;">¿Querés mejorar tu score?</p>
    <a href="https://aeoranking.netlify.app" style="display:inline-block;padding:14px 32px;background:#6c5ce7;color:#fff;text-decoration:none;border-radius:10px;font-weight:600;font-size:14px;">Analizar otra landing</a>
  </div>

  <!-- Footer -->
  <div style="text-align:center;padding-top:24px;border-top:1px solid #2a2a3a;">
    <p style="font-size:11px;color:#8888a0;margin:0;">Reporte generado por AEO Score · aeoranking.netlify.app</p>
    <p style="font-size:11px;color:#8888a0;margin:4px 0 0;">Página analizada: ${url}</p>
  </div>

</div>
</body></html>`;
}
