// Aquí viven todos los cuadros. Para agregar un trabajo, copia un bloque y cambia sus datos.
// imagen: ruta dentro de img/  ·  arte: dibujo provisorio ("qr" o "lentes") cuando no hay captura.

const CONTACTO = {
  github: "https://github.com/Vicente-Garin",
  linkedin: "https://www.linkedin.com/in/vicente-garin-b93800393/",
  correo: "vicegpereda12@gmail.com",
  telefono: "+56 9 6641 9685"
};

const SALAS = [
  {
    id: "principal",
    nombre: "Sala principal",
    texto: "Tres obras destacadas, pensadas para problemas reales de la universidad y de Chiloé.",
    obras: [
      {
        titulo: "BetaQR", anio: 2026, imagen: "", arte: "qr",
        tipo: "Plataforma web (PWA) · Trabajo en equipo",
        tecnica: "React, Vite, Tailwind, Firebase",
        texto: "Registro y monitoreo de las impresoras 3D del laboratorio. Se escanea un código QR pegado en la máquina para iniciar una sesión, y el encargado ve el estado de cada equipo en tiempo real.",
        repo: "https://github.com/Vikktor93/BetaQR"
      },
      {
        titulo: "SeñaCampus", anio: 2026, imagen: "img/senacampus.jpg", forma: "vertical", logo: "img/logo-senacampus.svg",
        tipo: "Aplicación móvil · Autoría propia",
        tecnica: "React Native, Expo, Express, MongoDB, Firebase",
        texto: "Apoyo para estudiantes sordos o hipoacúsicos: escucha la clase y la muestra con subtítulos y Lengua de Señas Chilena, organizada por asignatura. No reemplaza a un intérprete.",
        repo: "https://github.com/Vicente-Garin/SenaCampus"
      },
      {
        titulo: "SincroCarga", anio: 2026, imagen: "img/sincrocarga.jpg",
        tipo: "Plataforma web · Equipo de 4 · Mi rol: QA y documentación",
        tecnica: "React, Vite, Node.js, PostgreSQL",
        texto: "Conecta camiones con espacio disponible y empresas con carga en Chiloé, para reducir los viajes de retorno vacíos.",
        repo: "https://github.com/fatekiDev/SincroCarga-ProyectoWeb"
      }
    ]
  },
  {
    id: "encargos",
    nombre: "Encargos",
    texto: "Trabajos hechos para clientes.",
    obras: [
      {
        titulo: "Landing para una óptica", anio: 2026, imagen: "", arte: "lentes",
        tipo: "Encargo · Página de presentación",
        tecnica: "Ficha en preparación",
        texto: "Página hecha para una óptica. La captura y el enlace se colgarán pronto.",
        repo: ""
      }
    ]
  },
  {
    id: "coleccion",
    nombre: "Colección",
    texto: "Otros trabajos de la carrera y proyectos propios.",
    obras: [
      {
        titulo: "vetChiloé", anio: 2026, imagen: "img/vetchiloe.jpg",
        tipo: "Sistema de gestión veterinaria",
        tecnica: "React, Node.js, Express, PostgreSQL",
        texto: "Fichas clínicas de pacientes con búsqueda en vivo, resumen por especie y arquitectura por capas.",
        repo: "https://github.com/Vikktor93/vetChiloe"
      },
      {
        titulo: "vetChiloé en terreno", anio: 2026, imagen: "img/terreno.jpg", forma: "vertical",
        tipo: "Aplicación móvil",
        tecnica: "React Native, Expo, Firebase",
        texto: "La clínica veterinaria en el celular: consulta de pacientes y registro de visitas en terreno.",
        repo: "https://github.com/Vikktor93/vetChiloe-terreno"
      },
      {
        titulo: "Ayudante IA", anio: 2026, imagen: "", arte: "voz",
        tipo: "Asistente de escritorio por voz",
        tecnica: "Python, Whisper, Gemini",
        texto: "Asistente personal por voz para la agenda, los pendientes y las noticias locales.",
        repo: "https://github.com/Vicente-Garin/Ayudante_IA_1.0"
      }
    ]
  }
];
