import type { PrivacyContent } from "./types";

const es: PrivacyContent = {
  title: "Política de privacidad",
  description:
    "Política de privacidad del sitio web y de las aplicaciones móviles de Package Sorting Puzzle.",
  effective: "Fecha de entrada en vigor: 8 de diciembre de 2026",
  translationNote:
    "Esta es una traducción del original en coreano. En caso de discrepancia, prevalece la versión coreana.",
  intro: [
    "Jedaeroweb (en adelante, «el Operador») valora la información personal de los usuarios de Package Sorting Puzzle (en adelante, «el Servicio») y cumple la legislación aplicable, incluida la Ley de Protección de Información Personal de la República de Corea.",
    "La presente política de privacidad se aplica al sitio web del Servicio y a sus aplicaciones móviles para iOS y Android.",
  ],
  sections: [
    {
      heading: "Artículo 1. Finalidades del tratamiento",
      blocks: [
        { type: "p", text: "El Operador trata la información personal con las siguientes finalidades:" },
        {
          type: "ol",
          items: [
            "Prestar y operar el servicio de juego",
            "Guardar las puntuaciones y ofrecer el servicio de clasificación",
            "Prevenir el registro de puntuaciones anómalas y el uso fraudulento",
            "Analizar estadísticas de uso del Servicio y detectar errores",
            "Mantener la seguridad del Servicio y responder a incidencias",
            "Mostrar anuncios y operar servicios publicitarios (cuando se utilice un SDK de anuncios)",
          ],
        },
        { type: "p", text: "El Operador no utiliza la información personal para fines distintos de los indicados." },
      ],
    },
    {
      heading: "Artículo 2. Información personal tratada",
      blocks: [
        { type: "p", text: "En principio, el Servicio puede utilizarse sin registrarse." },
        { type: "p", text: "Durante el uso del Servicio pueden generarse o recopilarse los siguientes datos:" },
        {
          type: "table",
          head: ["Categoría", "Datos recopilados", "Finalidad"],
          rows: [
            ["Datos de juego", "Identificador de partida, puntuación, historial de juego", "Ofrecer la clasificación y el servicio de juego"],
            ["Identificador anónimo", "Identificador aleatorio generado para usar el Servicio", "Distinguir a los usuarios y gestionar las puntuaciones"],
            ["Datos de acceso", "Dirección IP, fecha y hora de acceso, registros de solicitudes", "Seguridad y respuesta a incidencias"],
            ["Datos del dispositivo y del entorno", "Sistema operativo, tipo de dispositivo, información del navegador", "Optimización del Servicio y análisis de errores"],
            ["Datos publicitarios", "Identificador publicitario e información de interacción con anuncios", "Mostrar anuncios (si se utiliza el SDK correspondiente)"],
          ],
        },
        { type: "p", text: "La información generada durante el uso del Servicio se trata para prestar el Servicio y con fines de seguridad." },
      ],
    },
    {
      heading: "Artículo 3. Plazo de conservación",
      blocks: [
        { type: "p", text: "El Operador destruye la información personal sin demora una vez alcanzada la finalidad del tratamiento." },
        {
          type: "ol",
          items: [
            "Puntuaciones y datos de clasificación: durante el tiempo necesario para ofrecer el servicio de clasificación",
            "Identificadores anónimos: durante el tiempo necesario para gestionar el historial de juego y la clasificación",
            "Registros de acceso al servidor: durante el tiempo necesario para la seguridad y la respuesta a incidencias",
            "Datos publicitarios: durante el plazo establecido por la política de privacidad del proveedor publicitario y la legislación aplicable",
          ],
        },
        { type: "p", text: "No obstante, la información que deba conservarse durante un periodo determinado por ley se conservará durante dicho periodo." },
      ],
    },
    {
      heading: "Artículo 4. Cesión a terceros",
      blocks: [
        { type: "p", text: "Por regla general, el Operador no cede la información personal de los usuarios a terceros." },
        { type: "p", text: "Se exceptúan los siguientes casos:" },
        {
          type: "ol",
          items: [
            "Cuando el usuario haya dado su consentimiento previo",
            "Cuando exista una disposición legal específica",
            "Cuando las autoridades de investigación lo soliciten conforme a los procedimientos y métodos establecidos por la ley",
          ],
        },
      ],
    },
    {
      heading: "Artículo 5. Encargados del tratamiento y servicios externos",
      blocks: [
        { type: "p", text: "El Operador puede utilizar servicios externos para operar el Servicio." },
        {
          type: "table",
          head: ["Proveedor", "Finalidad", "Datos tratados"],
          rows: [
            ["Google LLC (si se utiliza AdMob)", "Mostrar anuncios móviles y medir su rendimiento", "Identificador publicitario, información del dispositivo, dirección IP, datos de interacción con anuncios, etc."],
            ["Proveedores de servidores y alojamiento", "Almacenar datos del juego y operar el servicio de API", "Datos de uso del Servicio, registros de acceso, etc."],
          ],
        },
        { type: "p", text: "El tratamiento de la información personal mediante servicios externos se rige por las políticas de cada proveedor y la legislación aplicable." },
      ],
    },
    {
      heading: "Artículo 6. Transferencias internacionales",
      blocks: [
        { type: "p", text: "Cuando se utilicen servicios de proveedores extranjeros como Google AdMob, la información personal podrá tratarse o transferirse fuera de la República de Corea." },
        { type: "p", text: "Si dichos servicios se utilizan efectivamente, el Operador informará por separado de los aspectos exigidos por la ley, como el destinatario, el país de destino, los datos transferidos, la finalidad, el momento y el método de la transferencia y el plazo de conservación." },
      ],
    },
    {
      heading: "Artículo 7. Procedimiento y método de destrucción",
      blocks: [
        { type: "p", text: "El Operador destruye la información personal cuando vence su plazo de conservación o se alcanza la finalidad del tratamiento." },
        {
          type: "ol",
          items: [
            "Archivos electrónicos: se eliminan de forma que no puedan recuperarse",
            "Datos en base de datos: se eliminan de la base de datos",
            "Registros y otros datos: se eliminan una vez transcurrido el plazo de conservación establecido",
          ],
        },
      ],
    },
    {
      heading: "Artículo 8. Derechos de los usuarios y forma de ejercerlos",
      blocks: [
        { type: "p", text: "Puede ejercer en cualquier momento los siguientes derechos sobre su información personal:" },
        {
          type: "ol",
          items: [
            "Solicitar el acceso a su información personal",
            "Solicitar la rectificación de su información personal",
            "Solicitar la supresión de su información personal",
            "Solicitar la suspensión del tratamiento de su información personal",
          ],
        },
        { type: "p", text: "Las solicitudes pueden enviarse al contacto de privacidad indicado más abajo, y el Operador las tramitará conforme a la legislación aplicable." },
      ],
    },
    {
      heading: "Artículo 9. Medidas de seguridad",
      blocks: [
        { type: "p", text: "El Operador adopta las siguientes medidas para proteger la información personal:" },
        {
          type: "ol",
          items: [
            "Gestión de los permisos de acceso a la información personal",
            "Control de acceso a servidores y bases de datos",
            "Cifrado de las comunicaciones de red (HTTPS)",
            "Gestión de la seguridad frente a accesos y usos anómalos del Servicio",
            "Actualizaciones de seguridad y mantenimiento de los sistemas que tratan información personal",
          ],
        },
      ],
    },
    {
      heading: "Artículo 10. Cookies y mecanismos de recopilación automática",
      blocks: [
        { type: "p", text: "El sitio web puede utilizar cookies o el almacenamiento local del navegador para prestar el Servicio y mantener su entorno de uso." },
        { type: "p", text: "Las cookies y el almacenamiento local pueden utilizarse, por ejemplo, para guardar la configuración del juego y mantener el entorno de uso." },
        { type: "p", text: "Puede rechazar o eliminar las cookies desde la configuración de su navegador. No obstante, algunas funciones del Servicio podrían verse limitadas." },
      ],
    },
    {
      heading: "Artículo 11. Protección de la información de menores",
      blocks: [
        { type: "p", text: "El Operador concede gran importancia a la protección de la información personal de los menores." },
        { type: "p", text: "Cuando la ley exija el consentimiento de los padres o tutores, el Operador seguirá los procedimientos establecidos por la legislación aplicable." },
      ],
    },
    {
      heading: "Artículo 12. Responsable de privacidad y contacto",
      blocks: [
        { type: "p", text: "Las consultas, reclamaciones y solicitudes de reparación relacionadas con la información personal pueden enviarse al siguiente contacto." },
        {
          type: "contact",
          items: [
            { label: "Operador", value: "Jedaeroweb" },
            { label: "Servicio", value: "Package Sorting Puzzle" },
            { label: "Sitio web", value: "https://sorter.jedaeroweb.co.kr/", kind: "url" },
            { label: "Correo de contacto de privacidad", kind: "email" },
          ],
        },
      ],
    },
    {
      heading: "Artículo 13. Modificaciones de esta política",
      blocks: [
        { type: "p", text: "Esta política de privacidad puede modificarse en función de cambios en la legislación, en el Servicio o en las políticas de operación." },
        { type: "p", text: "Cualquier modificación se anunciará a través del sitio web." },
      ],
    },
  ],
};

export default es;
