// Aquí viven todos los cuadros. Para agregar un trabajo, copia un bloque y cambia sus datos.
// imagen: ruta dentro de img/  ·  arte: dibujo provisorio ("qr" o "lentes") cuando no hay captura.

const CONTACTO = {
  github: "https://github.com/Vicente-Garin",
  linkedin: "https://www.linkedin.com/in/vicente-garin-b93800393/",
  correo: "vicegpereda12@gmail.com",
  telefono: "+56 9 6641 9685"
};

// Herramientas: [logo en img/logos/, nombre, color del logo]
const HERRAMIENTAS = [
  { grupo: "Web y móvil", items: [
    ["react", "React", "#1596c0"], ["react", "React Native", "#1596c0"], ["expo", "Expo", "#000020"], ["html5", "HTML5", "#e34f26"],
    ["css3", "CSS", "#1572b6"], ["vite", "Vite", "#646cff"], ["tailwindcss", "Tailwind", "#0891b2"], ["nodedotjs", "Node.js", "#4c8a3f"], ["express", "Express", "#000000"]
  ] },
  { grupo: "Lenguajes y datos", items: [
    ["javascript", "JavaScript", "#b89b00"], ["typescript", "TypeScript", "#3178c6"], ["python", "Python", "#3776ab"], ["matplotlib", "Matplotlib", "#11557c"],
    ["sql", "SQL", "#5b4a8a"], ["postgresql", "PostgreSQL", "#4169e1"], ["mongodb", "MongoDB", "#3f8f3c"], ["firebase", "Firebase", "#e08600"]
  ] },
  { grupo: "Diseño y trabajo", items: [
    ["git", "Git", "#f05032"], ["github", "GitHub", "#181717"], ["figma", "Figma", "#f24e1e"], ["docker", "Docker", "#2496ed"],
    ["vercel", "Vercel", "#000000"], ["render", "Render", "#12a585"], ["prototipado3d", "Prototipado 3D", "#8a6a24"], ["scamper", "SCAMPER", "#8a6a24"]
  ] }
];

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
