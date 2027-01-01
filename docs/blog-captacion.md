# Plan de contenidos de captación (blog)

Este archivo lo usa la tarea programada que escribe artículos para el blog.
Cada ejecución lee este archivo, elige un tema del backlog, publica el artículo y lo mueve a "Publicados".

## Objetivo

Captar pymes y autónomos de Jaén y Granada (y de España en remoto) que necesiten:

- Web nueva o rehacer su web (sobre todo webs del Kit Digital que no funcionan) → `/servicios/diseno-web-pymes-jaen-granada`
- Sistema de reservas o citas online → `/servicios/sistema-reservas-online`
- IA aplicada a procesos → `/servicios/inteligencia-artificial-para-empresas`
- Automatización de tareas repetitivas (n8n) → `/servicios/automatizacion-de-procesos`

## Reglas

- Español, para dueños de negocio sin perfil técnico. Problema real, ejemplo concreto, pasos claros.
- Una intención de búsqueda por artículo. Antes de escribir, comprobar que no canibaliza a uno ya publicado.
- Enlazar a la landing de servicio que corresponda (mínimo 1 vez en el cuerpo) y cerrar con una llamada a la acción a `/contact`.
- Nada de cifras, casos de clientes, testimonios o precios inventados. Si se citan datos (por ejemplo, del Kit Digital), buscarlos y enlazar a la fuente oficial.
- Rotar los cuatro servicios.

## Portadas

Cada artículo lleva su propia portada generada; nunca `placeholder.webp`.

1. Con el `.mdx` ya escrito (el script lee el `title` del frontmatter), ejecutar:
   `node scripts/blog-cover.mjs <slug> <servicio> [lang]`
   - servicio: `web` | `reservas` | `ia` | `auto` | `tech` (guías técnicas). `lang` por defecto `es`.
   - Crea `src/assets/blog/<slug>.webp` (1500x1000) con el título, la etiqueta y el color del servicio.
2. En el frontmatter: `heroImage.url: '../../../../assets/blog/<slug>.webp'` y un `alt` que describa la portada (p. ej. "Portada del artículo: <título>").
3. Revisar la imagen generada (que el título no se corte) antes de hacer commit, e incluirla en el commit.

## Backlog

- [web] Cuánto cuesta una web para una pyme en 2027 y qué debería incluir
- [web] SEO local en Jaén: cómo aparecer cuando buscan tu negocio en tu ciudad
- [web] Google Business Profile para negocios de Granada: guía paso a paso
- [web] WordPress, Wix o web a medida: qué le conviene a un pequeño negocio
- [web] Checklist: 10 cosas que revisar en la web de tu negocio antes de pagar a otra agencia
- [reservas] Sistema de citas online para clínicas y centros de fisioterapia
- [reservas] Cobrar señal al reservar: cuándo compensa y cómo hacerlo sin perder clientes
- [ia] Recepcionista con IA para negocios pequeños: qué hace y cuándo no merece la pena
- [ia] 5 tareas de una pyme que la IA ya puede hacer (y 3 que todavía no)
- [ia] IA y RGPD: qué datos de clientes puedes meter en ChatGPT y cuáles no
- [auto] n8n vs Zapier vs Make para una pyme: comparativa y costes
- [auto] Automatizaciones para academias: matrículas, recibos y avisos a familias
- [auto] Correo de facturas automático: cómo organizar las facturas de proveedores que llegan por email
- [ia] Clasificar correos de clientes con IA para que no se pierda ninguna petición
- [auto] Mini CRM en Google Sheets para una pyme: seguimiento de presupuestos y recordatorios automáticos
- [web] Formulario de contacto que convierte: qué campos pedir y cómo evitar el spam
- [web] Correo profesional con tu dominio: cómo no perder los emails al cambiar de web o de proveedor
- [web] Qué pedir por escrito al contratar una web: dominio, accesos, copias de seguridad y mantenimiento
- [reservas] Lista de espera automática: cómo rellenar los huecos cuando un cliente cancela
- [auto] Avisos automáticos a clientes cuando su pedido o reparación está listo (talleres, tiendas, servicios técnicos)
- [web] Página de preguntas frecuentes que vende: cómo escribirla a partir de lo que te preguntan los clientes (SEO + conversión)
- [auto] Conciliar cobros del banco con tus facturas de forma automática (sin marcar pagos a ciegas)
- [reservas] Pago por adelantado en reservas para particulares: Bizum, tarjeta o transferencia
- [web] Pasar la web de HTTP a HTTPS y quitar el aviso de "no seguro": qué tiene que hacer tu proveedor
- [web] Cómo leer el informe de Rendimiento de Search Console si no eres técnico: qué búsquedas te traen clientes
- [web] Página de "reservar" para hoteles y casas rurales: qué debe mostrar para que el huésped no vuelva a Booking
- [reservas] Channel manager para alojamientos pequeños: qué es y cuándo lo necesitas para no tener reservas duplicadas
- [web] Cómo conseguir más reseñas en Google sin incumplir sus normas (QR, WhatsApp tras el servicio, qué no hacer)
- [auto] Aviso automático de reseñas nuevas en Google con borrador de respuesta por IA para revisar (n8n)

## Publicados

<!-- formato: - AAAA-MM-DD | slug | servicio | keyword principal -->
- 2026-12-09 | web-kit-digital-no-sale-en-google | diseno-web-pymes-jaen-granada | web kit digital no sale en google
- 2026-12-11 | perder-reservas-por-no-coger-el-telefono | sistema-reservas-online | perder reservas por no coger el teléfono
- 2026-12-14 | extraer-datos-de-facturas-con-ia | inteligencia-artificial-para-empresas | extraer datos de facturas con ia
- 2026-12-16 | conectar-formulario-web-google-sheets-whatsapp | automatizacion-de-procesos | conectar formulario web con google sheets
- 2026-12-18 | recuperar-dominio-web-agencia-no-responde | diseno-web-pymes-jaen-granada | recuperar dominio web agencia no responde
- 2026-12-21 | recordatorios-citas-whatsapp-reducir-ausencias | sistema-reservas-online | recordatorios de citas por whatsapp
- 2026-12-23 | chatbot-para-web-de-negocio | inteligencia-artificial-para-empresas | chatbot para web de negocio
- 2026-12-25 | automatizar-recordatorios-facturas-impagadas | automatizacion-de-procesos | automatizar recordatorios de facturas impagadas
- 2026-12-28 | cambiar-web-sin-perder-posicionamiento | diseno-web-pymes-jaen-granada | cambiar de web sin perder posicionamiento
- 2026-12-30 | reservas-directas-vs-booking-reducir-comisiones | sistema-reservas-online | reservas directas vs booking
- 2027-01-01 | responder-resenas-google-con-ia | inteligencia-artificial-para-empresas | responder reseñas de google con ia
