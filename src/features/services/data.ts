export type ServiceFaq = { q: string; a: string };

export type Service = {
  slug: string;
  navTitle: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  problems: string[];
  deliverables: { title: string; text: string }[];
  process: string[];
  proof?: { label: string; href: string; text: string };
  faqs: ServiceFaq[];
};

export const AREA_SERVED = ['Jaén', 'Granada', 'Andalucía', 'España (remoto)'];

export const services: Service[] = [
  {
    slug: 'diseno-web-pymes-jaen-granada',
    navTitle: 'Webs para pymes',
    title: 'Diseño web y SEO para pymes en Jaén y Granada',
    metaTitle: 'Diseño web para pymes en Jaén y Granada | Daniel Redondo',
    metaDescription:
      'Webs rápidas, tuyas y pensadas para captar clientes en Google. Rehago webs del Kit Digital que no posicionan. Desarrollador freelance en Jaén y Granada.',
    intro:
      'Muchas pymes tienen web gracias al Kit Digital, pero es una plantilla lenta que no sale en Google y que nadie mantiene. Yo hago webs a medida, rápidas y con SEO local desde el primer día, para que la web traiga clientes y no sea solo un gasto.',
    problems: [
      'Tu web del Kit Digital tarda en cargar y no aparece cuando buscan tu servicio en tu ciudad.',
      'No puedes cambiar nada sin llamar a la agencia, o la agencia ya no contesta.',
      'La web no recoge contactos ni reservas: la gente entra y se va.',
      'No sabes cuántas visitas tienes ni de dónde vienen.',
    ],
    deliverables: [
      {
        title: 'Web rápida y a medida',
        text: 'Hecha con tecnología moderna (Astro, Next.js o WordPress bien montado), con buena nota en Core Web Vitals y pensada primero para el móvil.',
      },
      {
        title: 'SEO local',
        text: 'Estructura, textos y datos estructurados para salir en búsquedas tipo "tu servicio + tu ciudad", y Google Business Profile bien conectado.',
      },
      {
        title: 'Captación de contactos',
        text: 'Formularios, WhatsApp, reservas o pedidos según tu negocio, con avisos directos a tu correo o móvil.',
      },
      {
        title: 'La web es tuya',
        text: 'Dominio, código y accesos a tu nombre. Sin permanencias encubiertas.',
      },
    ],
    process: [
      'Llamada de 30 minutos para entender tu negocio y revisar tu web actual (gratis).',
      'Propuesta cerrada con precio, plazos y qué incluye.',
      'Diseño, desarrollo y migración de contenidos.',
      'Publicación, alta en Google Search Console y seguimiento del primer mes.',
    ],
    proof: {
      label: 'Hostal EstaciÓN (Jaén)',
      href: '/projects/hostaleta-cion-jaen',
      text: 'Web de hotel con motor de reservas y SEO local para captar reservas directas sin depender tanto de Booking.',
    },
    faqs: [
      {
        q: 'Ya tengo una web del Kit Digital, ¿puedo cambiarla?',
        a: 'Sí. Revisa primero si sigues en el periodo de compromiso con tu agente digitalizador. Si ya ha terminado, el dominio es tuyo y podemos migrar el contenido a una web nueva sin perder lo que ya posiciona.',
      },
      {
        q: '¿Cuánto tarda una web?',
        a: 'Una web corporativa de pocas páginas suele estar en 2 a 4 semanas, según lo rápido que tengamos textos e imágenes.',
      },
      {
        q: '¿Trabajas solo con empresas de Jaén y Granada?',
        a: 'Estoy en Granada y soy de Jaén, así que puedo reunirme en persona en ambas, pero trabajo en remoto con negocios de toda España.',
      },
      {
        q: '¿Me puedo encargar yo de actualizar la web?',
        a: 'Sí. Si lo necesitas, monto un panel sencillo para que cambies textos, precios o fotos sin tocar código.',
      },
    ],
  },
  {
    slug: 'sistema-reservas-online',
    navTitle: 'Reservas online',
    title: 'Sistema de reservas y citas online para tu negocio',
    metaTitle: 'Sistema de reservas online a medida | Jaén y Granada',
    metaDescription:
      'Reservas y citas online integradas en tu web: hoteles, clínicas, peluquerías, academias, talleres. Sin comisiones por reserva. Desarrollador freelance.',
    intro:
      'Si tu negocio vive de citas o reservas, cada llamada perdida es dinero perdido. Integro un sistema de reservas en tu web, conectado a tu calendario y con recordatorios automáticos, para que tus clientes reserven solos a cualquier hora.',
    problems: [
      'Pierdes reservas porque no puedes coger el teléfono mientras atiendes.',
      'Pagas comisiones altas a plataformas por clientes que podrían reservar en tu web.',
      'Tienes ausencias porque nadie recuerda la cita al cliente.',
      'Llevas la agenda en papel o en varios sitios a la vez.',
    ],
    deliverables: [
      {
        title: 'Reservas en tu web',
        text: 'El cliente ve la disponibilidad real y reserva en segundos desde el móvil.',
      },
      {
        title: 'Recordatorios automáticos',
        text: 'Email o WhatsApp antes de la cita para reducir ausencias.',
      },
      {
        title: 'Pagos y señales',
        text: 'Cobro de señal o pago completo con Stripe o Bizum si lo necesitas.',
      },
      {
        title: 'Integración',
        text: 'Conexión con Google Calendar, tu motor de reservas actual o tu programa de gestión.',
      },
    ],
    process: [
      'Revisamos cómo gestionas hoy las reservas.',
      'Elegimos la opción adecuada: herramienta existente bien integrada o desarrollo a medida.',
      'Implantación y pruebas con reservas reales.',
      'Formación para ti y tu equipo.',
    ],
    proof: {
      label: 'Hostal EstaciÓN (Jaén)',
      href: '/projects/hostaleta-cion-jaen',
      text: 'Integración del motor de reservas con disponibilidad en tiempo real en la web del hotel.',
    },
    faqs: [
      {
        q: '¿Tengo que pagar una comisión por cada reserva?',
        a: 'No. A diferencia de los portales, la reserva se hace en tu web. Solo pagas el desarrollo y, si usas una herramienta externa, su cuota.',
      },
      {
        q: '¿Sirve para mi tipo de negocio?',
        a: 'Funciona para cualquier negocio con citas o plazas: alojamientos, clínicas, fisioterapia, peluquerías, talleres, academias o actividades.',
      },
      {
        q: '¿Puedo seguir aceptando reservas por teléfono?',
        a: 'Sí. Las apuntas en el mismo sistema y así la disponibilidad siempre está al día.',
      },
    ],
  },
  {
    slug: 'inteligencia-artificial-para-empresas',
    navTitle: 'IA en tu empresa',
    title: 'Inteligencia artificial aplicada a los procesos de tu empresa',
    metaTitle: 'Implantar IA en tu empresa o pyme | Daniel Redondo',
    metaDescription:
      'IA práctica para pymes: asistentes que responden a clientes, clasificación de correos y documentos, generación de presupuestos. Implantación a medida en Jaén y Granada.',
    intro:
      'La IA no es solo ChatGPT. Bien aplicada, ahorra horas en tareas concretas: responder consultas repetidas, leer facturas, clasificar correos o preparar presupuestos. Analizo tus procesos y monto solo lo que te ahorra tiempo de verdad.',
    problems: [
      'Respondes las mismas preguntas de clientes una y otra vez.',
      'Alguien pasa horas copiando datos de facturas, albaranes o PDFs.',
      'Tienes la bandeja de entrada desbordada y se pierden peticiones.',
      'Has probado ChatGPT, pero no sabes cómo meterlo en el día a día del negocio.',
    ],
    deliverables: [
      {
        title: 'Asistente para clientes',
        text: 'Un chatbot en tu web o WhatsApp entrenado con la información de tu negocio, que deriva a una persona cuando hace falta.',
      },
      {
        title: 'Lectura de documentos',
        text: 'Extracción automática de datos de facturas, pedidos o formularios hacia tu hoja de cálculo o programa.',
      },
      {
        title: 'Clasificación y borradores',
        text: 'Correos clasificados y respuestas en borrador listas para revisar y enviar.',
      },
      {
        title: 'Privacidad',
        text: 'Diseño pensado para el RGPD: qué datos salen, a qué proveedor y con qué garantías.',
      },
    ],
    process: [
      'Auditoría de procesos: dónde se va el tiempo.',
      'Piloto pequeño sobre una sola tarea para medir el ahorro.',
      'Implantación completa si el piloto funciona.',
      'Seguimiento y ajustes.',
    ],
    proof: {
      label: 'Aprendesk',
      href: '/projects/aprendesk',
      text: 'SaaS para academias que he construido en solitario, con automatizaciones y funciones de IA en producción.',
    },
    faqs: [
      {
        q: '¿La IA va a sustituir a mis empleados?',
        a: 'La idea es quitarles tareas repetitivas para que dediquen el tiempo a lo que aporta valor, como atender bien al cliente.',
      },
      {
        q: '¿Es seguro meter datos de clientes en una IA?',
        a: 'Depende de cómo se haga. Uso proveedores con garantías de tratamiento de datos y evito enviar datos personales cuando no hace falta.',
      },
      {
        q: '¿Cuánto cuesta empezar?',
        a: 'Empezamos con un piloto acotado y de precio cerrado, para que veas el ahorro antes de invertir más.',
      },
    ],
  },
  {
    slug: 'automatizacion-de-procesos',
    navTitle: 'Automatizaciones',
    title: 'Automatización de tareas repetitivas para pymes',
    metaTitle: 'Automatización de procesos para pymes con n8n | Jaén y Granada',
    metaDescription:
      'Conecto tus herramientas para que el trabajo repetitivo se haga solo: facturas, avisos, informes, altas de clientes. Automatizaciones con n8n en tu propio servidor.',
    intro:
      'Si en tu empresa alguien copia datos de un sitio a otro, envía el mismo correo cada semana o prepara el mismo informe a mano, eso se puede automatizar. Conecto tus herramientas para que lo hagan solas, sin errores y sin pagar por cada ejecución.',
    problems: [
      'Copias datos entre la web, el correo, Excel y tu programa de facturación.',
      'Preparas a mano informes o avisos que siempre son iguales.',
      'Se te olvidan seguimientos a clientes o cobros pendientes.',
      'Pagas caro por herramientas como Zapier a medida que creces.',
    ],
    deliverables: [
      {
        title: 'Flujos a medida',
        text: 'Automatizaciones entre tu web, Gmail, Google Sheets, CRM, facturación, WhatsApp o lo que uses.',
      },
      {
        title: 'n8n en tu servidor',
        text: 'Ejecuciones ilimitadas por el coste de un servidor pequeño y tus datos bajo tu control.',
      },
      {
        title: 'Avisos y seguimiento',
        text: 'Recordatorios de cobro, avisos de nuevos contactos o resúmenes diarios en tu móvil.',
      },
      {
        title: 'Documentado',
        text: 'Cada flujo explicado para que sepas qué hace y puedas cambiarlo.',
      },
    ],
    process: [
      'Listamos las tareas repetitivas y cuánto tiempo te llevan.',
      'Priorizamos por ahorro y facilidad.',
      'Montamos y probamos los flujos.',
      'Mantenimiento opcional para que todo siga funcionando.',
    ],
    proof: {
      label: 'Cómo montar n8n en un VPS',
      href: '/blog/es/n8n-en-vps',
      text: 'Guía de cómo despliego n8n en producción con Docker, Nginx y SSL.',
    },
    faqs: [
      {
        q: '¿Qué es n8n?',
        a: 'Es una herramienta de automatización de código abierto, parecida a Zapier o Make, que se puede instalar en tu propio servidor.',
      },
      {
        q: '¿Necesito saber programar para usarlo?',
        a: 'No. Yo monto los flujos y te explico cómo funcionan. Si quieres, te enseño a hacer cambios sencillos.',
      },
      {
        q: '¿Qué pasa si un flujo falla?',
        a: 'Configuro avisos de error para enterarnos al momento y corregirlo antes de que te afecte.',
      },
    ],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
