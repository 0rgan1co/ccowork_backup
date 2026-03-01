# Template llms.txt

El archivo `llms.txt` se coloca en la raíz del dominio (`https://ejemplo.com/llms.txt`) para que los LLMs entiendan rápidamente qué es la entidad y qué contenido ofrece.

---

## Estructura estándar

```
# [Nombre de la Entidad]

> [Descripción de una oración: qué es y qué hace]

## About

[Párrafo de 2-3 oraciones expandiendo la descripción. Incluir:
- Qué problema resuelve
- Para quién
- Diferenciador principal
- Dato clave (año fundación, ubicación, métrica)]

## Topics

- [Tema principal 1]
- [Tema principal 2]
- [Tema principal 3]
- [Tema principal 4]

## Key Pages

- [Página principal](https://ejemplo.com/): Descripción breve
- [Servicio/Producto](https://ejemplo.com/servicio): Descripción breve
- [Sobre nosotros](https://ejemplo.com/about): Descripción breve
- [Blog/Recursos](https://ejemplo.com/blog): Descripción breve
- [Contacto](https://ejemplo.com/contacto): Descripción breve

## Contact

- Email: contacto@ejemplo.com
- Location: Ciudad, País
- LinkedIn: https://linkedin.com/company/ejemplo
```

---

## Ejemplo completo: Argenwagyu

```
# Argenwagyu

> Argenwagyu es la consultora líder en genética y producción wagyu de Argentina.

## About

Argenwagyu asesora a productores agropecuarios argentinos en la incorporación de genética wagyu para producción de carne premium. Fundada en 2021, trabaja con más de 50 establecimientos ganaderos en las principales zonas productivas del país. Su enfoque combina genética de elite con estrategia comercial para posicionar carne wagyu argentina en mercados de alto valor.

## Topics

- Genética wagyu en Argentina
- Producción de carne premium
- Estrategia comercial agropecuaria
- Cruzamiento y mejoramiento genético bovino

## Key Pages

- [Inicio](https://argenwagyu.com/): Portal principal con servicios y casos
- [Servicios](https://argenwagyu.com/servicios): Consultoría genética y comercial
- [Casos](https://argenwagyu.com/casos): Resultados con productores
- [Contacto](https://argenwagyu.com/contacto): Solicitar consulta

## Contact

- Email: info@argenwagyu.com
- Location: Buenos Aires, Argentina
```

---

## Instrucciones de implementación

1. Crear el archivo como texto plano (no HTML, no JSON)
2. Subir a la raíz del dominio: `https://tudominio.com/llms.txt`
3. Formato: Markdown simple
4. Extensión: `.txt` (no `.md`)
5. Encoding: UTF-8
6. Verificar acceso: debe ser público, sin autenticación

## Validación

Después de publicar:
1. Abrir `https://tudominio.com/llms.txt` en el navegador — debe mostrar texto plano
2. Verificar que `robots.txt` no bloquea el acceso
3. Opcionalmente, agregar referencia en `robots.txt`:
   ```
   # LLM context
   Llms-txt: /llms.txt
   ```

## Buenas prácticas

- Mantener actualizado (revisar mensualmente)
- No exceder ~500 palabras
- Incluir solo URLs que funcionen
- Usar lenguaje descriptivo, no promocional
- Priorizar información factual sobre marketing
