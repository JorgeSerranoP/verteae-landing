# Auditoría integral de la landing de Verteae

Fecha de la auditoría: 3 de agosto de 2026  
Alcance: repositorio completo, build estático de producción, revisión visual responsive, árbol de accesibilidad, red, Lighthouse y documentación pública vigente.  
Restricción respetada: no se ha modificado la landing ni su comportamiento.

## Resumen ejecutivo

Verteae parte de una base técnica y de marca notablemente mejor que la landing media: Astro genera una página estática, no hay frameworks de UI hidratados ni scripts de terceros, el sistema visual es coherente, las fuentes son locales, el producto se enseña con capturas reales y las animaciones respetan `prefers-reduced-motion`. El build pasa formato, lint y comprobación de tipos. En una ejecución móvil aislada, Lighthouse obtuvo 90/100 en rendimiento y 100/100 en accesibilidad, SEO y buenas prácticas.

El principal problema no es de acabado, sino de prioridad. La página está optimizada primero para contar una historia y solo después para convertir:

- El primer viewport identifica la marca y dramatiza el problema, pero no explica de forma inmediata qué es Verteae ni ofrece una acción.
- El primer CTA aparece aproximadamente a 9,8 alturas de viewport en la prueba móvil; el CTA final, a 15,9.
- La propuesta más diferencial —rutinas breves, sin cuenta obligatoria, instalable y offline— está enterrada en el penúltimo tramo.
- No hay prueba social, autoridad profesional, explicación sobre privacidad ni un marco claro de “bienestar, no diagnóstico”. En un producto relacionado con salud, esta ausencia pesa más que en un SaaS genérico.
- El scrollytelling fijo presenta un fallo reproducible en pantallas móviles bajas: marca, columna, copy y teléfono pueden solaparse o quedar recortados.

La recomendación estratégica no es eliminar la identidad ni convertir la landing en una plantilla SaaS. Es conservar la columna como activo distintivo, pero hacer que el primer viewport resuelva en segundos cuatro preguntas: qué es, para quién, qué beneficio práctico ofrece y cómo empezar. Después, la narrativa puede profundizar.

### Prioridades de negocio

1. Corregir la composición y el pinning en viewports móviles bajos.
2. Mostrar propuesta de valor y CTA en el hero.
3. Acercar una primera prueba del producto y comprimir el recorrido obligatorio.
4. Construir confianza verificable: privacidad, equipo, alcance wellness, revisión experta y prueba real.
5. Instrumentar el funnel antes de optimizar por intuición.

### Estado técnico medido

- Build Astro estático: correcto, 1 página generada.
- `npm run verify`: correcto; 0 errores. Astro muestra únicamente un hint por `Props` declarado y no usado en `BrandLockup.astro`.
- Lighthouse móvil aislado, build productivo:
  - Rendimiento: 90/100.
  - FCP: 1,7 s.
  - LCP: 3,2 s en laboratorio.
  - TBT: 110 ms.
  - CLS: 0.
  - Transferencia total: 418 KiB.
- Lighthouse desktop y móvil:
  - Accesibilidad: 100.
  - SEO: 100.
  - Buenas prácticas: 100.
- Auditoría accesible adicional: un fallo experimental `label-content-name-mismatch` en el botón grande del mockup, aunque la categoría global permanezca en 100.
- Contrastes calculados:
  - `muted-foreground` sobre `neutral`: 5,15:1.
  - `muted-foreground` sobre `surface`: 4,83:1.
  - texto crema sobre CTA sage: 4,54:1.
- Dominio canónico: `https://verteae.com` devolvió 404 durante la auditoría. Puede ser un estado de pre-lanzamiento, pero sería un bloqueo crítico si se publicara ahora.

Los valores de Lighthouse son datos de laboratorio, no Core Web Vitals reales. No hay datos CrUX, Analytics ni Search Console disponibles. Por tanto, no se afirma que la página apruebe o suspenda LCP, INP o CLS en usuarios reales.

## Método y criterio de evidencia

Cada recomendación indica su base:

- **Oficial / normativa:** documentación oficial de Astro o Tailwind, HTML Living Standard, WCAG 2.2, ARIA APG, Google Search Central, web.dev, Comisión Europea, EDPB o AEPD.
- **Práctica aceptada:** investigación UX consolidada o patrones ampliamente usados, por ejemplo Nielsen Norman Group.
- **Benchmark:** datos agregados de plataformas CRO, útiles como referencia, nunca como promesa de uplift.
- **Hipótesis CRO:** debe validarse con eventos, entrevistas o A/B test.
- **Tendencia de producto/diseño:** puede diferenciar la marca, pero no constituye por sí sola una mejora demostrada.

No se ha inferido incumplimiento legal. Las observaciones regulatorias señalan áreas que requieren revisión jurídica según el producto, los datos tratados y los mercados donde opere.

## Fortalezas que conviene preservar

- La arquitectura estática de Astro mantiene el HTML como base y limita el JavaScript al comportamiento necesario.
- `src/pages/index.astro` funciona como composición limpia; copy, constantes y capturas están separados en `src/data` y `src/consts.ts`.
- La columna estilizada es un recurso de marca memorable y coherente con el posicionamiento calmado.
- El sistema sage/cream, la profundidad tonal y las fuentes Outfit/Figtree respetan la dirección de `DESIGN.md`.
- No hay formularios, trackers, embeds ni scripts de terceros en la landing.
- El CTA lleva directamente al onboarding funcional de la app.
- Canonical, Open Graph, Twitter Card, idioma, metadescripción y JSON-LD ya existen.
- Las imágenes tienen dimensiones explícitas y el CLS de laboratorio es 0.
- Las fuentes son locales, WOFF2 y usan `font-display: swap`.
- Los controles principales alcanzan 44–48 px; foco visible y contraste pasan las comprobaciones realizadas.
- El lightbox usa `<dialog>`, queda modal, permite Escape y flechas, y en la prueba devolvió el foco al disparador.
- `DayChapter` ofrece una transcripción estática para lectores de pantalla y el modo de movimiento reducido convierte la escena en flujo normal.

## Hallazgos por categoría

### CRO, mensaje y storytelling

#### 1. Hacer que el hero explique producto, resultado y acción

- **Categoría:** CRO / UX / Storytelling.
- **Descripción:** mantener la marca y la columna, pero añadir en el primer viewport una frase inequívoca sobre el producto, un beneficio concreto y el CTA principal. La línea ya escrita “Bienestar para tu columna, calma para tu día” puede servir como punto de partida, aunque conviene concretar “app” y “rutinas breves”.
- **Evidencias:** el H1 visible es solo “Verteae” (`src/components/BrandLockup.astro:22-30`); el primer beat es “El día te comprime” (`src/data/copy.ts:8-12`); `brand.tagline` existe pero no se consume (`src/data/copy.ts:1-4`).
- **Beneficios:** reduce el tiempo hasta comprender la oferta, mejora message match con campañas y da una salida inmediata a usuarios ya convencidos.
- **Posibles inconvenientes:** puede restar algo de misterio al arranque si se añade demasiado texto; debe mantenerse una composición sobria.
- **Esfuerzo:** Bajo.
- **Impacto:** Alto.
- **Base:** práctica UX aceptada y recomendación de `DESIGN.md:196-202`; la magnitud de mejora es una hipótesis CRO.

#### 2. Llevar el primer CTA al primer viewport

- **Categoría:** CRO.
- **Descripción:** ofrecer “Empezar en la app” en el hero y repetir exactamente la misma acción después de la promesa, sin crear objetivos alternativos.
- **Evidencias:** solo hay dos enlaces de conversión, en producto y cierre (`src/components/ProductChapter.astro:64-71`, `src/components/Close.astro:29-36`). En la prueba móvil, el primero estaba a 8.236 px, aproximadamente 9,8 viewports de 844 px.
- **Beneficios:** captura demanda de alta intención y evita obligar a recorrer la animación para actuar.
- **Posibles inconvenientes:** un CTA demasiado dominante puede romper la calma; se debe usar el único botón sage previsto por viewport.
- **Esfuerzo:** Bajo.
- **Impacto:** Alto.
- **Base:** `DESIGN.md:199-200,263-265` y práctica CRO aceptada; validar posición y copy mediante experimento.

#### 3. Reducir la distancia obligatoria hasta el producto

- **Categoría:** CRO / UX / Animación.
- **Descripción:** comprimir el número de beats o la distancia de pin en móvil, o convertir la secuencia larga en una versión resumida con control del usuario.
- **Evidencias:** la columna fija termina en `+=290%` (`src/components/SpineChapter.astro:115-124`); el capítulo del día calcula `460%` para siete escenas (`src/components/DayChapter.astro:4-5`) y vuelve a fijar el viewport (`src/components/DayChapter.astro:286-295`); producto aparece a unos 8.018 px.
- **Beneficios:** más visitantes llegan a la demostración y al CTA; disminuye la sensación de que el scroll “no avanza”.
- **Posibles inconvenientes:** recortar demasiado puede debilitar el rasgo más distintivo de la marca.
- **Esfuerzo:** Medio.
- **Impacto:** Alto.
- **Base:** práctica UX aceptada; el equilibrio exacto es una hipótesis a validar con profundidad de scroll y entrevistas.

#### 4. Subir los diferenciadores que reducen riesgo

- **Categoría:** CRO / Producto.
- **Descripción:** mostrar cerca del primer CTA, en una sola línea, los argumentos más decisivos que sean verdaderos: sin cuenta obligatoria, instalable, offline y rutinas de pocos minutos.
- **Evidencias:** esos atributos están en `includes.tags` y en un párrafo largo cerca del final (`src/data/copy.ts:123-138`).
- **Beneficios:** responde a fricciones concretas antes de pedir el clic y diferencia Verteae de apps que exigen registro o conexión.
- **Posibles inconvenientes:** una fila de chips en el hero violaría el sistema visual; conviene microcopy breve, no una feature grid.
- **Esfuerzo:** Bajo.
- **Impacto:** Alto.
- **Base:** práctica CRO aceptada y alineación con `DESIGN.md:201-202`.

#### 5. Aclarar precio, registro y qué ocurre tras el clic

- **Categoría:** CRO / Copy.
- **Descripción:** explicar si el acceso es gratuito, si existe suscripción, si se requiere cuenta después y qué verá el usuario al pulsar. No publicar “gratis” hasta confirmar el modelo comercial.
- **Evidencias:** el JSON-LD declara `price: '0'` (`src/components/Seo.astro:29-33`), pero el contenido visible no menciona precio; sí afirma “Sin cuenta obligatoria” (`src/data/copy.ts:127-137`).
- **Beneficios:** reduce incertidumbre en el momento de conversión y evita una discrepancia entre schema, landing y producto.
- **Posibles inconvenientes:** si el modelo cambia con frecuencia, el copy y los datos estructurados deberán mantenerse sincronizados.
- **Esfuerzo:** Bajo.
- **Impacto:** Alto.
- **Base:** directrices oficiales de datos estructurados y práctica CRO aceptada.

#### 6. Resolver las objeciones esenciales con una FAQ breve

- **Categoría:** CRO / UX / Salud.
- **Descripción:** incorporar 5–7 respuestas concisas: duración típica, equipo necesario, dispositivos, funcionamiento offline, cuenta y datos, precio, y cuándo consultar a un profesional.
- **Evidencias:** la landing enlaza una FAQ externa solo en el footer (`src/components/Footer.astro:19-37`), pero no resuelve estas dudas en el flujo persuasivo.
- **Beneficios:** reduce abandono por incertidumbre y añade contenido semántico útil.
- **Posibles inconvenientes:** una FAQ extensa puede romper el final; usar preguntas reales de soporte y no inventar objeciones.
- **Esfuerzo:** Bajo.
- **Impacto:** Alto.
- **Base:** práctica aceptada; priorización a validar con entrevistas, búsquedas internas y soporte.

#### 7. Construir una prueba de confianza verificable

- **Categoría:** CRO / Marca / Salud.
- **Descripción:** añadir una capa de confianza proporcional al estado del producto: quién lo crea, principios de contenido, revisión por fisioterapia si realmente existe, y testimonios beta con consentimiento y resultados no exagerados.
- **Evidencias:** no hay sección de equipo, revisión profesional, metodología, testimonios, cifras de uso ni fuentes en `src/pages/index.astro:12-21` ni en `src/data/copy.ts`.
- **Beneficios:** reduce el riesgo percibido de seguir recomendaciones corporales y refuerza la credibilidad YMYL.
- **Posibles inconvenientes:** no debe inventarse autoridad; obtener testimonios y revisión profesional requiere trabajo externo y control de claims.
- **Esfuerzo:** Medio.
- **Impacto:** Alto.
- **Base:** Google Search Central para contenido de salud y práctica CRO aceptada.

#### 8. Añadir una promesa de privacidad junto al CTA

- **Categoría:** CRO / Privacidad / Salud digital.
- **Descripción:** mostrar un resumen verificable y enlazable, por ejemplo qué funciona sin cuenta, qué se guarda localmente y qué cambia al crear cuenta. La formulación debe corresponder exactamente con las prácticas de la app.
- **Evidencias:** privacidad solo aparece como enlace del footer (`src/consts.ts:5-9`, `src/components/Footer.astro:7-37`); “sin cuenta obligatoria” queda enterrado en Includes.
- **Beneficios:** convierte una fortaleza potencial en argumento de producto y reduce temor ante datos de salud.
- **Posibles inconvenientes:** exige coordinación legal y técnica; una promesa inexacta aumenta el riesgo.
- **Esfuerzo:** Medio.
- **Impacto:** Alto.
- **Base:** orientación oficial EDPB/AEPD y práctica de confianza.

#### 9. Instrumentar el funnel antes de rediseñar más

- **Categoría:** Growth / CRO / Analítica.
- **Descripción:** medir, con una solución compatible con RGPD/ePrivacy, `landing_view`, profundidad por capítulo, apertura del lightbox, CTA por ubicación y continuidad cross-domain hasta inicio de onboarding y primera rutina.
- **Evidencias:** no hay integración ni referencias a Analytics, GTM, Plausible, PostHog, Umami u otra herramienta en la fuente; tampoco hay listeners de tracking en los CTA.
- **Beneficios:** permite priorizar con comportamiento real, atribuir campañas y separar problemas de mensaje, scroll y onboarding.
- **Posibles inconvenientes:** consentimiento, cross-domain y datos de salud requieren diseño de privacidad; evitar grabaciones de sesión o propiedades sensibles por defecto.
- **Esfuerzo:** Medio.
- **Impacto:** Alto.
- **Base:** disciplina CRO ampliamente aceptada; la herramienta y eventos requieren evaluación legal.

#### 10. Probar un CTA persistente solo como experimento móvil

- **Categoría:** CRO / Móvil.
- **Descripción:** tras abandonar el hero, probar una barra inferior compacta que desaparezca al entrar en las secciones con CTA.
- **Evidencias:** el recorrido móvil hasta el primer CTA es de casi diez viewports y no existe navegación fija.
- **Beneficios:** mantiene disponible la acción durante una narrativa larga.
- **Posibles inconvenientes:** puede tapar contenido o foco, reducir la sensación de calma y causar fatiga; debe respetar safe areas y WCAG 2.4.11.
- **Esfuerzo:** Bajo.
- **Impacto:** Medio.
- **Base:** hipótesis CRO; no implementar sin A/B test.

### UX, responsive y diseño visual

#### 11. Eliminar solapamientos en móviles de poca altura

- **Categoría:** UX / Responsive / Conversión.
- **Descripción:** crear una variante para `max-height`, móviles o ambas donde hero y producto usen `min-height`/flujo normal y no se fijen si el contenido no cabe.
- **Evidencias:** hero usa `h-dvh` (`src/components/SpineChapter.astro:14-16`) y producto `h-dvh` más un teléfono de hasta `64dvh` apilado con copy y CTA (`src/components/ProductChapter.astro:21-26,74-123`). En emulación de 375×667, una vértebra se superpuso a “Verteae”; en producto, el encabezado quedó por encima del viewport y el mockup se recortó.
- **Beneficios:** evita una primera impresión rota y garantiza acceso al mensaje y CTA en dispositivos pequeños, navegador con barras visibles y zoom.
- **Posibles inconvenientes:** la versión móvil tendrá menos coreografía que escritorio.
- **Esfuerzo:** Medio.
- **Impacto:** Alto.
- **Base:** responsive design y WCAG reflow; evidencia visual reproducida.

#### 12. Dar al usuario control directo sobre el tour del producto

- **Categoría:** UX / Demo.
- **Descripción:** mantener el crossfade de escritorio, pero ofrecer en móvil swipe, puntos o tabs “Inicio / Rutina / Biblioteca / Cierre” sin exigir scroll largo.
- **Evidencias:** el producto cambia cuatro slides exclusivamente mediante ScrollTrigger (`src/components/ProductChapter.astro:208-247`); el lightbox sí permite anterior/siguiente (`src/components/ScreenshotLightbox.astro:35-102,190-212`).
- **Beneficios:** acelera la evaluación del producto y convierte una interacción ya existente en alternativa accesible al scroll.
- **Posibles inconvenientes:** suma controles y puede aumentar densidad visual; debe evitar duplicar dos carruseles independientes.
- **Esfuerzo:** Medio.
- **Impacto:** Medio.
- **Base:** práctica UX aceptada y tendencia de demo interactiva.

#### 13. Acercar una prueba visual del producto al inicio

- **Categoría:** CRO / Diseño.
- **Descripción:** incorporar un pequeño “product peek” estático después del hero o dentro de su segundo estado, dejando el tour completo más abajo.
- **Evidencias:** las capturas reales solo aparecen en `ProductChapter`, después de dos capítulos fijados (`src/pages/index.astro:14-16`).
- **Beneficios:** demuestra que existe un producto real y conecta antes la promesa abstracta con la interfaz.
- **Posibles inconvenientes:** `DESIGN.md` pide una sola visual dominante en el primer viewport; no conviene competir con la columna.
- **Esfuerzo:** Medio.
- **Impacto:** Alto.
- **Base:** práctica CRO aceptada; ubicación a validar.

#### 14. Sincronizar DESIGN.md y los tokens reales

- **Categoría:** Diseño / Mantenibilidad.
- **Descripción:** decidir una única escala documentada para tipografía y spacing. Actualizar el documento o reducir excepciones del código.
- **Evidencias:** `DESIGN.md:26-77` define display 40 px y headline-lg 28 px; CSS añade 68/56 px y usa headline-lg 32 px (`src/styles/global.css:94-116`). El documento exige escala 4/8/16/24/32/48/72 (`DESIGN.md:203`), mientras los componentes emplean 20, 28, 40, 56 y 80 px, por ejemplo `SpineChapter.astro:15,25` y `HowItWorks.astro:18,28,33`.
- **Beneficios:** evita drift, facilita revisión visual y hace más predecible la adaptación responsive.
- **Posibles inconvenientes:** normalizar todo de forma mecánica podría empeorar composiciones ya afinadas; primero debe resolverse la contradicción documental del gutter de 20 px.
- **Esfuerzo:** Bajo.
- **Impacto:** Medio.
- **Base:** práctica de sistemas de diseño.

#### 15. Mantener la columna como activo de marca, pero no como barrera

- **Categoría:** Brand strategy.
- **Descripción:** preservar el gesto “compresión → alineación” como momento memorable; reducir su duración y asociarlo antes con la utilidad del producto.
- **Evidencias:** la transformación está concentrada en `SpineChapter.astro:69-133` y encaja con el concepto de `docs/landing-guion.md:7-23`.
- **Beneficios:** conserva diferenciación frente a landing pages wellness genéricas sin sacrificar comprensión.
- **Posibles inconvenientes:** una simplificación excesiva puede volver la página más convencional.
- **Esfuerzo:** Medio.
- **Impacto:** Alto.
- **Base:** estrategia de marca y tendencia de scrollytelling; el impacto de conversión es hipótesis.

### Accesibilidad WCAG 2.2 y ARIA

#### 16. Evitar que `autoAlpha` oculte contenido semántico antes del scroll

- **Categoría:** Accesibilidad / Animación.
- **Descripción:** animar visualmente sin retirar del árbol accesible la información estática, o proporcionar una transcripción equivalente como ya hace `DayChapter`.
- **Evidencias:** How It Works, Includes y Close aplican `gsap.set(..., { autoAlpha: 0 })` antes de entrar en viewport (`src/components/HowItWorks.astro:83-108`, `Includes.astro:74-89`, `Close.astro:55-68`). `autoAlpha: 0` añade `visibility:hidden`. En el snapshot inicial, las regiones existían, pero su contenido no estaba disponible en el árbol hasta hacer scroll. `SpineChapter` tampoco ofrece una transcripción de todos los beats.
- **Beneficios:** lectores de pantalla pueden recorrer toda la página sin “activar” secciones mediante scroll; mejora robustez ante automatización y navegación por encabezados.
- **Posibles inconvenientes:** incluir simultáneamente versiones visual y accesible exige evitar duplicados de lectura.
- **Esfuerzo:** Medio.
- **Impacto:** Alto.
- **Base:** WCAG 1.3.1, 2.1.1 y principio de contenido equivalente; prueba manual.

#### 17. Corregir el nombre accesible del botón del teléfono

- **Categoría:** Accesibilidad.
- **Descripción:** hacer que el nombre accesible incluya el texto visible/current slide, por ejemplo “Ampliar pantalla Inicio”, y actualizarlo al cambiar la captura.
- **Evidencias:** el botón contiene texto visual de placeholder y recibe `aria-label="Pulsa para ampliar"` (`src/components/ProductChapter.astro:75-115`). Lighthouse/axe marcó `label-content-name-mismatch` con impacto “serious”, aunque la puntuación global fue 100.
- **Beneficios:** mejora control por voz y coherencia entre lo que se ve y lo que anuncia el control.
- **Posibles inconvenientes:** requiere mantener sincronizado el label con el slide activo.
- **Esfuerzo:** Bajo.
- **Impacto:** Medio.
- **Base:** WCAG 2.5.3 Label in Name y auditoría automatizada.

#### 18. Añadir un atajo “Ir a la app” o “Ver el producto”

- **Categoría:** Accesibilidad / UX.
- **Descripción:** ofrecer al inicio un enlace visible al foco, o un enlace secundario discreto, que salte al producto/CTA.
- **Evidencias:** la página tiene un `<main>` correcto (`src/pages/index.astro:13-20`), pero el recorrido animado es muy largo y no existe navegación interna.
- **Beneficios:** usuarios de teclado, switch y quienes ya conocen el producto pueden evitar el scrollytelling.
- **Posibles inconvenientes:** no debe presentarse como corrección de un incumplimiento automático de WCAG 2.4.1, ya que no existe una navegación repetitiva clásica.
- **Esfuerzo:** Bajo.
- **Impacto:** Medio.
- **Base:** práctica de accesibilidad y UX; no se afirma incumplimiento.

#### 19. Completar la política global de movimiento reducido

- **Categoría:** Accesibilidad / Animación.
- **Descripción:** conservar los fallbacks actuales y añadir una capa CSS para transiciones decorativas, además de reaccionar si la preferencia cambia durante la sesión.
- **Evidencias:** todos los capítulos consultan `prefersReducedMotion()` una vez (`src/lib/gsap.ts:8-10`), pero no hay `@media (prefers-reduced-motion: reduce)` en `global.css`; permanecen transiciones de 150–300 ms.
- **Beneficios:** cobertura más completa y comportamiento consistente.
- **Posibles inconvenientes:** las transiciones cromáticas cortas suelen ser tolerables; no conviene eliminar feedback útil.
- **Esfuerzo:** Bajo.
- **Impacto:** Bajo.
- **Base:** WCAG 2.3.3 y preferencia de usuario.

### SEO técnico y contenido

#### 20. Resolver dominio canónico y despliegue antes del lanzamiento

- **Categoría:** SEO / Operaciones.
- **Descripción:** confirmar el dominio definitivo, desplegar la landing y hacer que `site`, `SITE_URL`, canonical, OG y sitemap usen una única fuente.
- **Evidencias:** `astro.config.mjs:7-8` llama al dominio “placeholder”; `src/consts.ts:1` lo duplica; canonical y OG dependen de esa constante (`src/components/Seo.astro:16-17`). `https://verteae.com` devolvió 404 durante la auditoría.
- **Beneficios:** evita canonicals muertos, compartidos rotos y una página no indexable por ausencia real.
- **Posibles inconvenientes:** depende de DNS y despliegue, no solo de código.
- **Esfuerzo:** Bajo si el hosting ya está preparado; Medio en caso contrario.
- **Impacto:** Alto.
- **Base:** Google Search Central y observación externa puntual.

#### 21. Convertir el H1 en una descripción útil

- **Categoría:** SEO / UX.
- **Descripción:** mantener “Verteae” como señal visual, pero incluir en el H1 o su contenido accesible “app de postura y movilidad con rutinas breves”. Hacer que el cierre use un encabezado descriptivo, no otro H2 “Verteae”.
- **Evidencias:** H1 = “Verteae” (`src/components/BrandLockup.astro:22-30`); el cierre renderiza de nuevo “Verteae” como H2 y “Empieza donde estás” como párrafo (`src/components/Close.astro:18-27`).
- **Beneficios:** mejora comprensión humana, outline y relevancia para búsquedas.
- **Posibles inconvenientes:** la frase no debe convertirse en keyword stuffing ni alterar la identidad visual.
- **Esfuerzo:** Bajo.
- **Impacto:** Alto.
- **Base:** HTML Living Standard, Google Search Central y práctica UX.

#### 22. Generar sitemap y declararlo en robots.txt

- **Categoría:** SEO técnico.
- **Descripción:** añadir sitemap de build y su URL absoluta en robots.
- **Evidencias:** `public/robots.txt:1-2` solo permite crawling; no existe sitemap ni integración de sitemap en `package.json`/`astro.config.mjs`.
- **Beneficios:** facilita descubrimiento y deja preparada la futura expansión de páginas.
- **Posibles inconvenientes:** en una sola URL no será un factor decisivo ni garantiza indexación.
- **Esfuerzo:** Bajo.
- **Impacto:** Medio.
- **Base:** Google Search Central y documentación oficial de Astro.

#### 23. Validar y alinear el JSON-LD con contenido visible

- **Categoría:** SEO / Datos estructurados.
- **Descripción:** validar como `SoftwareApplication`/tipo más específico aceptado, confirmar `Offer`, y mostrar de forma visible cualquier dato comercial marcado.
- **Evidencias:** existe `WebApplication` con `HealthApplication`, `price: 0` y `sameAs: APP_URL` (`src/components/Seo.astro:19-35`); el precio no aparece en la página.
- **Beneficios:** reduce ambigüedad semántica y riesgo de markup no representativo.
- **Posibles inconvenientes:** Schema.org válido no implica un rich result de Google; no añadir ratings o reviews hasta tener datos reales.
- **Esfuerzo:** Bajo.
- **Impacto:** Medio.
- **Base:** políticas oficiales de datos estructurados de Google.

#### 24. Crear autoridad orgánica más allá de una única landing

- **Categoría:** SEO / Growth / Contenido.
- **Descripción:** desarrollar un pequeño hub revisado por profesional con guías sobre pausas activas, movilidad cotidiana y hábitos frente a pantalla; enlazarlo desde la landing cuando exista.
- **Evidencias:** solo hay una ruta (`src/pages/index.astro`) y ningún enlace interno editorial; el contenido es de producto.
- **Beneficios:** cubre intención informacional, crea enlazado interno y permite demostrar experiencia y fuentes.
- **Posibles inconvenientes:** alto coste editorial; en salud, contenido superficial o generado sin revisión puede perjudicar confianza.
- **Esfuerzo:** Alto.
- **Impacto:** Alto a medio plazo.
- **Base:** Google Search Central people-first/YMYL.

#### 25. Investigar keywords antes de reescribir para SEO

- **Categoría:** SEO / Growth.
- **Descripción:** contrastar “postura”, “movilidad diaria”, “rutinas cortas para espalda” y “pausas activas” con Search Console, Keyword Planner y entrevistas; mapear una intención principal por página.
- **Evidencias:** título y descripción ya cubren postura/movilidad (`src/consts.ts:11-20`), pero no hay datos de demanda, ranking o CTR disponibles.
- **Beneficios:** evita optimizar para términos sin demanda o con intención médica incompatible.
- **Posibles inconvenientes:** volumen no equivale a conversión; los términos de dolor/lesión elevan requisitos de evidencia.
- **Esfuerzo:** Medio.
- **Impacto:** Medio.
- **Base:** hipótesis dependiente de datos externos.

### Rendimiento y Core Web Vitals

#### 26. Optimizar el LCP del hero sin sacrificar identidad

- **Categoría:** Rendimiento / CRO.
- **Descripción:** probar una entrada sin ocultar el texto LCP, reducir el delay del hero, priorizar solo las fuentes del primer viewport y evaluar critical CSS.
- **Evidencias:** Lighthouse aislado registró LCP 3,2 s y un render delay observado de 1,68 s; el LCP fue el párrafo “Horas delante…” de `SpineChapter`. La marca entra con `autoAlpha:0`, delay y animación (`src/components/SpineChapter.astro:98-102`). El CSS render-blocking transfirió 9,5 KiB y Lighthouse estimó 440 ms de oportunidad en ese entorno.
- **Beneficios:** mejora la primera impresión y la probabilidad de cumplir LCP en campo.
- **Posibles inconvenientes:** un solo run local no predice p75; inlinear CSS puede empeorar caché o HTML.
- **Esfuerzo:** Medio.
- **Impacto:** Alto.
- **Base:** web.dev/Lighthouse; validar con varias corridas y RUM.

#### 27. Servir capturas responsive

- **Categoría:** Rendimiento / Imágenes.
- **Descripción:** mover capturas procesables a `src/assets` o generar variantes AVIF/WebP con `srcset` y `sizes` adaptadas al ancho real del mockup.
- **Evidencias:** las capturas de 1158×2534 se sirven desde `public`; markup declara 390×844 (`src/components/ProductChapter.astro:101-110`). Lighthouse estimó 65.786 bytes evitables solo en `home.webp` y 300 ms de LCP potencial en el escenario móvil.
- **Beneficios:** menos transferencia y decodificación en móvil.
- **Posibles inconvenientes:** más variantes y pipeline de imagen; conservar nitidez en DPR altos.
- **Esfuerzo:** Medio.
- **Impacto:** Medio.
- **Base:** HTML Living Standard, Astro Images y Lighthouse.

#### 28. Evitar que las ocho instancias de captura disparen toda la galería al inicio

- **Categoría:** Rendimiento / Arquitectura.
- **Descripción:** reutilizar una única fuente de slides o cargar las imágenes del lightbox al abrirlo. Verificar lazy loading real, no solo el atributo.
- **Evidencias:** cuatro imágenes se renderizan en teléfono y otras cuatro en el diálogo (`ProductChapter.astro:83-112`, `ScreenshotLightbox.astro:58-81`). En el build productivo, las cuatro URLs se solicitaron en la carga inicial pese a `loading="lazy"`; suman unos 305 KiB de 418 KiB totales.
- **Beneficios:** reduce la carga inicial y evita trabajo que muchos visitantes nunca usan.
- **Posibles inconvenientes:** la primera apertura del lightbox puede necesitar precarga inmediata o skeleton.
- **Esfuerzo:** Medio.
- **Impacto:** Alto.
- **Base:** medición de red y buenas prácticas oficiales de lazy loading.

#### 29. Cargar GSAP según necesidad y revisar reflows

- **Categoría:** Rendimiento / Animación.
- **Descripción:** conservar GSAP donde aporta narrativa, pero evaluar cargar animaciones inferiores al acercarse al viewport, agrupar inicialización, usar `gsap.matchMedia()` y sustituir propiedades que fuerzan layout por transforms.
- **Evidencias:** GSAP+ScrollTrigger transfiere 44,4 KiB; siete chunks de componente se cargan al inicio. Lighthouse aislado atribuyó 42 ms de reflow principal a GSAP y 3,1 s de trabajo de main thread bajo emulación. `DayChapter` anima `left`/`top` del sol durante el scrub (`DayChapter.astro:301-357`), Spine anima el custom property de `gap` en un flex (`SpineChapter.astro:127-128`) y las seis vértebras mantienen `will-change-transform` toda la sesión (`SpineColumn.astro:21`).
- **Beneficios:** menos trabajo inicial, mejor capacidad de respuesta en móviles modestos y solución unificada para breakpoints/reduced motion.
- **Posibles inconvenientes:** la carga diferida puede producir pop-in si se inicia tarde; migrar el arco y el espaciado a transforms exige preservar exactamente la dirección artística.
- **Esfuerzo:** Medio.
- **Impacto:** Medio.
- **Base:** Lighthouse y práctica de rendimiento GSAP.

#### 30. Definir y verificar caché en el hosting real

- **Categoría:** Rendimiento / Operaciones.
- **Descripción:** assets con hash bajo caché larga e inmutable; HTML con revalidación apropiada; comprobar compresión Brotli/HTTP2 o HTTP3/CDN.
- **Evidencias:** el repositorio no contiene configuración de headers. Astro preview responde `no-cache`, pero ese servidor no representa producción.
- **Beneficios:** visitas repetidas y navegación a la app más rápidas.
- **Posibles inconvenientes:** una política incorrecta puede servir HTML obsoleto; no se puede recomendar una directiva exacta sin conocer hosting.
- **Esfuerzo:** Bajo.
- **Impacto:** Medio.
- **Base:** práctica oficial de performance; requiere validación tras desplegar.

### Arquitectura y mantenibilidad

#### 31. Unificar configuración de URL y metadatos

- **Categoría:** Arquitectura / SEO.
- **Descripción:** derivar canonical y schema de `Astro.site` o de una única configuración tipada.
- **Evidencias:** `https://verteae.com` aparece en `astro.config.mjs:8` y `src/consts.ts:1`.
- **Beneficios:** evita drift en previews, cambios de dominio y metadatos.
- **Posibles inconvenientes:** impacto visible inmediato bajo.
- **Esfuerzo:** Bajo.
- **Impacto:** Medio.
- **Base:** documentación oficial de Astro y mantenibilidad.

#### 32. Aclarar documentación y modularizar la lógica más compleja

- **Categoría:** Mantenibilidad.
- **Descripción:** sustituir el README del starter, completar `AGENTS.md`, extraer el timeline de Day a un módulo testeable y compartir patrones repetidos de CTA/revelado de imágenes. Retirar assets o copy sin uso solo después de verificar intención de producto.
- **Evidencias:** `README.md:1-46` sigue siendo Astro Starter Kit; `AGENTS.md:1-11` remite a arquitectura y reglas que el propio archivo no contiene; `DayChapter.astro` alcanza 430 líneas, con más de 300 de lógica cliente; el reveal/error de imágenes se repite en `ProductChapter.astro:172-191` y `ScreenshotLightbox.astro:137-156`; los CTA principal y final duplican estructura; `brand.tagline` y `exercise.webp` no se consumen; `BrandLockup.astro:5` genera un hint TS.
- **Beneficios:** onboarding correcto, menor riesgo al modificar la coreografía y menos divergencia entre instancias equivalentes.
- **Posibles inconvenientes:** extraer GSAP sin pruebas visuales puede introducir regresiones de timing; no conviene crear abstracciones genéricas para solo dos usos triviales.
- **Esfuerzo:** Medio.
- **Impacto:** Medio.
- **Base:** práctica de ingeniería.

### Seguridad aplicable a la landing

#### 33. Añadir cabeceras defensivas en el hosting

- **Categoría:** Seguridad.
- **Descripción:** definir CSP mínima, HSTS cuando HTTPS esté estable, `X-Content-Type-Options: nosniff`, `Referrer-Policy` y `Permissions-Policy`; usar `frame-ancestors` para controlar embedding.
- **Evidencias:** no hay configuración de headers en el repositorio; no existen scripts de terceros ni formularios, por lo que una CSP estricta es viable. El JSON-LD inline requerirá hash/nonce o una decisión CSP compatible.
- **Beneficios:** reduce XSS, clickjacking, filtración de referrer y acceso accidental a capacidades.
- **Posibles inconvenientes:** CSP mal probada puede bloquear scripts Astro o futuras analíticas; HSTS no debe activarse a ciegas antes de confirmar todos los subdominios.
- **Esfuerzo:** Bajo.
- **Impacto:** Medio.
- **Base:** práctica oficial de seguridad web; configuración final depende del hosting.

#### 34. Mantener la ausencia de scripts de terceros por defecto

- **Categoría:** Seguridad / Privacidad / Rendimiento.
- **Descripción:** si se añade analítica, cargar solo lo necesario, documentar finalidad, revisar transferencias internacionales y evitar pixels publicitarios con datos o eventos de salud.
- **Evidencias:** la red productiva actual contiene únicamente recursos propios; no hay formularios ni peticiones de terceros.
- **Beneficios:** preserva velocidad, privacidad y confianza.
- **Posibles inconvenientes:** limita algunas plataformas de atribución; debe resolverse con medición proporcional.
- **Esfuerzo:** Bajo.
- **Impacto:** Medio.
- **Base:** AEPD/EDPB y buenas prácticas de seguridad.

### Salud, claims y confianza regulatoria

#### 35. Definir explícitamente el alcance wellness

- **Categoría:** Salud digital / Legal / Marca.
- **Descripción:** declarar el propósito previsto del producto y separar bienestar/movilidad cotidiana de diagnóstico, tratamiento o promesas clínicas. Añadir orientación prudente para dolor, lesión o condiciones especiales.
- **Evidencias:** el diseño se define como wellness (`DESIGN.md:152-158`), pero la landing utiliza expresiones como “alinear”, “devolver espacio a la espalda” y “aflojar lo acumulado” (`src/data/copy.ts:9-23,53-85,109-118`) sin explicación de alcance.
- **Beneficios:** reduce interpretación médica implícita y mejora confianza.
- **Posibles inconvenientes:** un disclaimer agresivo puede alarmar; debe redactarse con asesoramiento y en lenguaje humano.
- **Esfuerzo:** Medio.
- **Impacto:** Alto.
- **Base:** guía oficial MDCG de la Comisión Europea; no se afirma que Verteae sea un dispositivo médico.

#### 36. Crear un registro de claims y evidencia

- **Categoría:** Salud digital / Operaciones.
- **Descripción:** inventariar cada afirmación de landing, app y campañas, su interpretación razonable, evidencia y responsable de aprobación.
- **Evidencias:** el copy está centralizado en `src/data/copy.ts`, lo que facilita gobernarlo, pero no hay referencias o notas de substanciación.
- **Beneficios:** evita que futuras variantes de marketing crucen de wellness a claims médicos sin revisión.
- **Posibles inconvenientes:** añade proceso editorial y puede ralentizar campañas.
- **Esfuerzo:** Medio.
- **Impacto:** Alto.
- **Base:** Comisión Europea para propósito médico y principio general de publicidad veraz; revisión jurídica necesaria por mercado.

## Quick Wins: alto impacto y bajo esfuerzo

1. Añadir propuesta de valor y CTA al hero.
2. Mostrar bajo el CTA “sin cuenta obligatoria / instalable / offline” si se confirma.
3. Aclarar precio y qué ocurre tras el clic.
4. Repetir el CTA después de la promesa, manteniendo una sola acción.
5. Cambiar el H1 para incluir producto y categoría sin alterar la marca visible.
6. Convertir “Empieza donde estás” en el encabezado real del cierre.
7. Corregir el nombre accesible “Ampliar pantalla Inicio”.
8. Añadir una FAQ breve con objeciones verificadas.
9. Añadir un enlace inicial para saltar al producto.
10. Unificar `Astro.site` y `SITE_URL`.
11. Añadir sitemap y declararlo en robots.
12. Validar JSON-LD y hacer visible la información comercial marcada.

El arreglo responsive de viewports bajos es prioritario, pero se clasifica como esfuerzo medio porque afecta pinning, alturas y pruebas de animación.

## Mejoras estratégicas

1. Rediseñar el ritmo móvil: flujo normal o scrollytelling abreviado.
2. Crear una capa de confianza real con equipo, privacidad y revisión experta.
3. Instrumentar el funnel landing → app → primera rutina con privacidad por diseño.
4. Construir prueba social/experta con evidencia y consentimiento.
5. Desarrollar un hub editorial people-first revisado por profesional.
6. Convertir el producto en una demo controlable y personalizada.
7. Optimizar carga de GSAP e imágenes a partir de RUM.
8. Formalizar gobernanza de claims y propósito wellness.

## Las 20 mejoras con mayor potencial de conversión

1. **Hero con valor y CTA.** Es la mayor brecha entre intención del visitante y contenido visible; hoy la marca se entiende antes que el producto.
2. **Corregir clipping y solapamientos móviles.** Una composición rota invalida cualquier optimización posterior y afecta directamente al tráfico móvil.
3. **Reducir el scroll hasta producto/CTA.** Casi diez viewports antes de actuar crea abandono evitable.
4. **Subir los diferenciadores de bajo riesgo.** “Sin cuenta”, “offline” e “instalable” son argumentos de decisión, no detalles secundarios.
5. **Aclarar precio y siguiente paso.** Eliminar incertidumbre suele ser más valioso que añadir persuasión.
6. **Confianza verificable para salud.** Autoría, alcance wellness y revisión real reducen el mayor riesgo percibido de la categoría.
7. **Resumen de privacidad junto al CTA.** Puede convertir una ventaja técnica en ventaja comercial.
8. **Instrumentación del funnel.** Sin ella no se puede saber si el cuello de botella está en hero, scroll, clic o onboarding.
9. **FAQ de objeciones reales.** Resuelve fricción con poco coste y alimenta SEO semántico.
10. **Producto visible antes.** Una captura temprana demuestra realidad y reduce abstracción.
11. **Tour móvil controlado por el usuario.** Permite evaluar la app sin someterse al ritmo de la animación.
12. **Prueba social o beta específica.** Testimonios vagos no bastan; usar identidad, contexto y resultado permitido.
13. **Propósito wellness y claims gobernados.** Confianza y conversión sostenibles requieren no prometer más de lo demostrable.
14. **H1 descriptivo.** Mejora simultáneamente claridad, accesibilidad y relevancia orgánica.
15. **Contenido accesible independiente del scroll.** Evita que parte de la propuesta desaparezca para tecnologías de asistencia.
16. **Optimizar LCP del hero.** Un LCP de laboratorio de 3,2 s merece experimento antes de adquirir tráfico.
17. **Cargar capturas bajo demanda y en tamaños responsive.** Las imágenes son aproximadamente el 71% de la transferencia inicial.
18. **Resolver dominio/canonical.** No existe conversión orgánica ni compartida si la URL pública devuelve 404.
19. **Hub educativo revisado.** Es la apuesta de mayor alcance para autoridad y demanda orgánica sostenible.
20. **CTA persistente móvil como test.** Puede compensar la narrativa larga, pero solo debe adoptarse si los datos superan el coste visual.

## Innovación con valor y esfuerzo estimado

### Selector “¿Cuánto tiempo tienes ahora?”

Tres opciones —2, 5 u 8 minutos— que abran la app en una rutina compatible mediante deep link.

- **Valor:** personaliza la promesa en el momento y reduce la distancia entre intención y primera experiencia.
- **Esfuerzo:** Medio/Alto, según soporte de deep links y catálogo.
- **Riesgo:** no prometer duraciones inexistentes; evitar convertirlo en quiz médico.

### Mini demo de una pausa

Una secuencia de 3 pasos con una captura o movimiento sencillo, controlada por el usuario y sin ejecutar ejercicio físico complejo en la landing.

- **Valor:** prueba el tono guiado antes de registrarse.
- **Esfuerzo:** Medio.
- **Riesgo:** debe ser accesible, pausada y no cargar vídeo pesado.

### Visualización “Una semana sin rachas”

Mostrar una semana flexible donde dos o tres pausas forman progreso sin penalizar días vacíos.

- **Valor:** materializa la diferenciación “sin culpa” de forma visual.
- **Esfuerzo:** Medio.
- **Riesgo:** no contradecir `DESIGN.md` con gamificación o estadísticas agresivas.

### Etiqueta de privacidad del producto

Bloque muy breve: qué funciona localmente, qué requiere cuenta, qué sincroniza y cómo borrar datos.

- **Valor:** diferencia a Verteae en una categoría sensible.
- **Esfuerzo:** Medio por la verificación legal/técnica, Bajo en interfaz.
- **Riesgo:** toda afirmación debe corresponder con la app real.

### Comparador honesto “Verteae no es…”

Comparar con entrenamiento largo, rachas y planes rígidos, sin nombrar competidores.

- **Valor:** explica posicionamiento en segundos.
- **Esfuerzo:** Bajo.
- **Riesgo:** evitar lenguaje negativo o claims no demostrables.

### Demo de instalación contextual

Detectar capacidad PWA y cambiar el CTA entre “Abrir”, “Instalar” o “Continuar en el navegador”.

- **Valor:** reduce fricción técnica y hace tangible “instalable”.
- **Esfuerzo:** Medio.
- **Riesgo:** soporte desigual de `beforeinstallprompt`, especialmente iOS.

### Biblioteca educativa revisada

Microguías firmadas/revisadas sobre pausas, movilidad y ergonomía, con fuentes y fecha.

- **Valor:** autoridad, SEO y retención.
- **Esfuerzo:** Alto.
- **Riesgo:** coste de revisión y actualización; no publicar contenido médico genérico.

### “Elige tu momento”

Transformar mañana/mediodía/noche en un selector directo que muestre una pantalla y CTA contextual.

- **Valor:** reutiliza el storytelling existente y da control sin inventar una mecánica nueva.
- **Esfuerzo:** Medio.
- **Riesgo:** mantener alternativa lineal y teclado.

## ¿Qué haría una startup de referencia?

Una startup de producto de primer nivel no convertiría Verteae en una plantilla de tarjetas. Haría cinco movimientos:

1. **Claridad de Headspace/Calm en el primer segundo.** Mantendría la calma visual, pero diría inmediatamente qué obtiene el usuario y ofrecería empezar. El beneficio no dependería de completar una animación.
2. **Demostración de producto al nivel de Linear o Stripe.** Enseñaría una interfaz real pronto, con copy corto que explica el resultado de cada pantalla, no solo la funcionalidad.
3. **Scrollytelling disciplinado al estilo Apple.** Reservaría la coreografía completa para pantallas capaces de sostenerla; móvil y movimiento reducido tendrían una versión más corta, estable y controlable.
4. **Confianza de producto de salud como Oura.** Haría visibles metodología, privacidad, alcance del producto y revisión experta, sin presentar metáforas como evidencia clínica.
5. **Growth con privacidad por diseño.** Mediría todo el funnel, formularía hipótesis pequeñas y evitaría rediseños masivos sin datos. El primer experimento sería hero+CTA frente al hero actual; el segundo, narrativa móvil reducida; el tercero, trust stack.

El resultado seguiría sintiéndose Verteae: silencioso, amable y no competitivo. La diferencia es que la calidad percibida estaría respaldada por claridad, evidencia y control del usuario, no solo por estética.

## Plan de validación recomendado

### Antes de lanzar

- Confirmar dominio, HTTPS, canonical, sitemap y headers.
- Probar 320×568, 360×640, 375×667, 390×844, landscape, zoom 200% y teclado.
- Probar NVDA/Chrome o Firefox y VoiceOver/Safari.
- Validar Rich Results y Schema.org.
- Verificar cada afirmación de precio, cuenta, offline, privacidad y salud con producto/legal.

### Primeras 2–4 semanas con tráfico

- Medir CTR de CTA por ubicación, profundidad por capítulo y continuidad a onboarding.
- Separar móvil/escritorio y fuente de adquisición.
- Recoger 5–8 entrevistas de visitantes/usuarios.
- Ejecutar un test a la vez con métrica primaria y guardrails de rendimiento.

### Hipótesis que no deben decidirse sin datos

- Sticky CTA.
- Cantidad óptima de escenas.
- Inclusión y formato de testimonios.
- Copy exacto del hero.
- Keywords objetivo.
- Impacto real de LCP/INP en conversión.
- Necesidad de vídeo o demo avanzada.

## Referencias consultadas

### Fuentes oficiales y normativas

- Astro, Project Structure e Islands: https://docs.astro.build/en/basics/project-structure/ y https://docs.astro.build/en/concepts/islands/
- Tailwind CSS v4, theme y detección de clases: https://tailwindcss.com/docs/theme y https://tailwindcss.com/docs/detecting-classes-in-source-files
- Core Web Vitals: https://web.dev/articles/vitals
- Medición de Web Vitals: https://web.dev/articles/vitals-measurement-getting-started
- Lighthouse: https://developer.chrome.com/docs/lighthouse
- Google SEO Starter Guide: https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- Google people-first content/YMYL: https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- Datos estructurados: https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data
- WCAG 2.2: https://www.w3.org/WAI/WCAG22/quickref/
- ARIA APG Dialog: https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/
- HTML Living Standard, headings e imágenes: https://html.spec.whatwg.org/multipage/sections.html y https://html.spec.whatwg.org/multipage/images.html
- Comisión Europea, clasificación de software médico: https://health.ec.europa.eu/document/download/b45335c5-1679-4c71-a91c-fc7a4d37f12b_en
- EDPB, privacidad por diseño: https://www.edpb.europa.eu/system/files/documents/files/file1/edpb_guidelines_201904_dataprotection_by_design_and_by_default_v2.0_en.pdf
- AEPD, apps de actividad física, bienestar y salud: https://www.aepd.es/prensa-y-comunicacion/notas-de-prensa/la-aepd-publica-unas-directrices-orientadas-aplicaciones

### Investigación y benchmarks, no normativa

- Nielsen Norman Group, escritura concisa y escaneable: https://www.nngroup.com/articles/concise-scannable-and-objective-how-to-write-for-the-web/
- Nielsen Norman Group, principios de homepage: https://www.nngroup.com/articles/homepage-design-principles/
- Unbounce 2024 Conversion Benchmark Report: https://unbounce.com/conversion-benchmark-report/

Los benchmarks agregados no predicen la conversión de Verteae. Solo sirven para formular hipótesis; la decisión debe basarse en su tráfico, su audiencia y su funnel real.
