import bobinadoImage1 from "../assets/Servicios/Bobinado/1.png";
import bobinadoImage2 from "../assets/Servicios/Bobinado/2.jpg";
import bobinadoImage3 from "../assets/Servicios/Bobinado/3.jpg";
import bobinadoMant1 from"../assets/Servicios/Conversion de motores/1.jpg";
import automatizacionImage from "../assets/Servicios/Control y automatización de motores/1.jpeg";
import automatizacionImage2 from "../assets/Servicios/Control y automatización de motores/2.jpeg";
import mantenimientoPreventivoImage1 from "../assets/Servicios/Mantenimiento preventivo/1.avif";
import mantenimientoPreventivoImage2 from "../assets/Servicios/Mantenimiento preventivo/2.jfif";
import mantenimientoPreventivoImage3 from "../assets/Servicios/Mantenimiento preventivo/3.webp";
import mantenimientoPredictivoImage from "../assets/Servicios/Mantenimiento predictivo/1.png";
import transformadoresImage1 from "../assets/Servicios/Bobinado y mantenimiento de transformadores/1.png";
import transformadoresImage2 from "../assets/Servicios/Bobinado y mantenimiento de transformadores/2.jpeg";
import TroubleshootingImage from "../assets/Servicios/Troubleshoting/1.png";
export const services = {
  bobinado: {

    title:
      "Bobinado",

    cardImage: bobinadoImage1,

    shortDescription:
      "  ",

    description:
      "Restauración de devanados a las condiciones originales.",

    activities: [
      "Evaluación del motor",
      "Desmontaje y limpieza de componentes",
      "Retiro de devanados dañados",
      "Cálculo y diseño de devanados",
      "Fabricación e instalación de devanados",
      "Reemplazo de aislamientos",
      "Reemplazo de rodamientos",
      "Pintura exterior",
      "Pruebas eléctricas",
      "Puesta en marcha y verificación de operación"
    ],

    images: [
      bobinadoImage1,
      bobinadoImage2,
      bobinadoImage3
    ]

  },
  conversion: {

    title:
      "Conversión de motores",

    cardImage: bobinadoMant1,

    shortDescription:
      " ",

    description:
      "Conversión y rediseño de devanados para adaptar motores a las condiciones eléctricas y requerimientos operativos de cada aplicación industrial.",

    descriptionItemsTitle:
      "Soluciones de conversión:",

    descriptionItems: [
      "Conversión de motores trifásicos a monofásicos.",
      "Conversión de tensión y configuración de devanados para operación en alta o baja tensión.",
      "Reconfiguración de conexiones de devanados.",
      "Rediseño de devanados para aplicaciones de mayor demanda.",
      "Cálculo y diseño de devanados para la restauración de las condiciones eléctricas originales del motor."
    ],

    activities: [
      "Evaluación del motor.",
      "Desmontaje y limpieza de componentes.",
      "Retiro de devanados dañados.",
      "Cálculo y diseño de devanados.",
      "Fabricación e instalación de devanados.",
      "Reemplazo de sistemas de aislamiento.",
      "Reemplazo de rodamientos.",
      "Aplicación de pintura exterior.",
      "Pruebas eléctricas.",
      "Puesta en marcha y verificación de operación."
    ],

    images: [bobinadoMant1]

  },
  diagnostico: {

    title:
      "Diagnóstico de fallas (Troubleshooting)",

    cardImage: TroubleshootingImage,

    shortDescription:
      "  ",

    description:
      "Evaluación de las condiciones eléctricas, mecánicas y operativas en motores para identificar fallas, determinar sus causas y establecer acciones correctivas.",

    activities: [
      "Diagnóstico de fallas",
      "Pruebas de aislamiento",
      "Mediciones eléctricas",
      "Identificación de causas de falla"
    ],

    images: [TroubleshootingImage]

  },
  automatizacion: {

    title:
      "Control y automatización de motores",

    cardImage: automatizacionImage,

    shortDescription:
      "  ",
    description:
      "Diseñamos e implementamos soluciones de control y automatización de motores para optimizar sus condiciones de arranque, operación y protección.",

    descriptionItemsTitle:
      "Soluciones de control y automatización:",

    descriptionItems: [
      "Variadores de frecuencia (VFD).",
      "Arrancadores suaves (Softstarter).",
      "Arranque estrella delta.",
      "Arranque con autotransformador.",
      "Arranque reversible.",
      "Sistemas de protección de motores.",
      "Tableros de control y fuerza.",
      "Automatización por PLC."
    ],

    activities: [

      "Evaluación de las condiciones de operación y requerimientos de la aplicación.",
      "Dimensionamiento y selección de equipos de control, protección y maniobra.",
      "Diseño de circuitos de fuerza y control.",
      "Elaboración de diagramas eléctricos.",
      "Configuración y programación de equipos de control.",
      "Fabricación e integración de tableros eléctricos.",
      "Instalación y conexión de componentes.",
      "Pruebas eléctricas y funcionales.",
      "Puesta en marcha y ajuste de parámetros.",
      "Verificación de operación y funcionamiento del sistema.",
      "Documentación técnica del proyecto."
    ],

    images: [automatizacionImage, automatizacionImage2]

  },
  mantenimiento: {

    title:
      "Mantenimiento preventivo",

    cardImage: mantenimientoPreventivoImage1,

    shortDescription:
      "  ",

    description:
      "Mantenimiento preventivo orientado a conservar la confiabilidad, disponibilidad y condiciones de motores y equipos electromecánicos industriales.",

    activities: [
      "Evaluación del motor y condiciones de operación",
      "Desmontaje, limpieza e inspección de componentes",
      "Restauración del sistema de aislamientos",
      "Reemplazo de rodamientos",
      "Ajustes y correcciones mecánicas",
      "Alineación y balanceo",
      "Protección de acabado exterior",
      "Pruebas eléctricas",
      "Puesta en marcha y verificación de operación"
    ],

    images: [
      mantenimientoPreventivoImage1,
      mantenimientoPreventivoImage2,
      mantenimientoPreventivoImage3
    ]

  },
  predictivo: {

    title:
      "Mantenimiento predictivo",

    cardImage: mantenimientoPredictivoImage,

    shortDescription:
      "  ",

    description:
      "Mantenimiento basado en el monitoreo y análisis de la condición de motores y equipos electromecánicos industriales para detectar anomalías, anticipar fallas y optimizar la planificación del mantenimiento preventivo.",

    descriptionItemsTitle: "Técnicas de diagnóstico:",

    descriptionItems: [
      "Análisis de Circuitos de Motor (MCA)",
      "Análisis de vibraciones",
      "Termografía",
      "Pruebas de aislamiento"
    ],

    activities: [
      "Evaluación y diagnóstico del equipo",
      "Medición y análisis de parámetros de condición",
      "Identificación de anomalías y posibles modos de falla",
      "Reporte técnico y diagnóstico",
      "Recomendaciones de mantenimiento",
      "Acciones correctivas o preventivas",
      "Definición de acciones correctivas o preventivas"
    ],

    images: [mantenimientoPredictivoImage]

  },
  transformadores: {

    title:
      "Bobinado y mantenimiento de transformadores de baja y media tensión",

    cardImage: transformadoresImage1,

    shortDescription:
      "Servicio especializado de diagnóstico, mantenimiento y restauración de transformadores de baja y media tensión.",

    description:
      "Servicio especializado de diagnóstico, mantenimiento y restauración de transformadores de baja y media tensión, orientado a preservar su confiabilidad, seguridad y condiciones de operación.",

    activities: [
      "Evaluación e inspección general del transformador",
      "Desmontaje y limpieza de componentes",
      "Inspección del núcleo magnético y devanados",
      "Diagnóstico del sistema de aislamiento",
      "Reparación y reconstrucción de devanados",
      "Reemplazo y restauración de sistemas de aislamiento",
      "Reemplazo de componentes y accesorios",
      "Mantenimiento de conexiones y terminales",
      "Pruebas eléctricas de diagnóstico",
      "Pruebas de aislamiento",
      "Verificación de conexiones y relación de transformación",
      "Aplicación de protección y acabado exterior",
      "Ensamble del transformador",
      "Puesta en servicio y verificación de operación",
      "Elaboración de reporte técnico"
    ],

    images: [
      transformadoresImage1,
      transformadoresImage2
    ]

  },

};