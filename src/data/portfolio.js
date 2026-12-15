import silentWoodsImg from '../media/silent-woods.jpg'
import bajoCeroImg from '../media/bajocero.jpg'
import iotHubImg from '../media/iot-hub.jpg'

export const PROFILE = {
  fullName: 'Daniel Santiago Zambrana Gonzales',
  preferredName: 'Santiago',
  handle: 'Faziii04',
  githubUrl: 'https://github.com/Faziii04',
  location: 'Sucre, Bolivia',
  origin: 'Criado en Buenos Aires, Argentina',
  role: 'Estudiante de 4.º semestre de Ingeniería de Sistemas Informáticos',
  university: 'Universidad Privada del Valle (UNIVALLE)',
  universityShort: 'UNIVALLE · Sucre, Bolivia',
  bio:
    'Estudiante de 4.º semestre en UNIVALLE. Sin experiencia laboral corporativa formal todavía, enfocado en construir proyectos independientes y académicos de extremo a extremo — desde APIs en tiempo real y sistemas IoT hasta desarrollo 2D en Unity.',
  philosophy:
    'Código limpio, minimalista y sin comentarios, con el mínimo de dependencias externas.',
  languages: [
    { name: 'Español', level: 'Nativo' },
    { name: 'Inglés', level: 'C1 Avanzado' },
  ],
  certifications: [
    {
      title: 'Cisco CCNA',
      status: 'En preparación',
      detail: 'Prácticas de enrutamiento y conmutación por CLI en Cisco Packet Tracer.',
    },
    {
      title: 'AWS Certified Solutions Architect – Associate',
      status: 'En preparación',
      detail: 'Estudio de arquitectura en la nube y asistencia al AWS Community Day Bolivia 2026.',
    },
  ],
}

export const SKILL_GROUPS = [
  {
    id: 'frontend',
    label: 'Frontend y Escritorio',
    summary: 'Interfaces web reactivas y aplicaciones nativas de escritorio en Windows.',
    items: [
      'React',
      'Next.js',
      'Vite',
      'TypeScript',
      'JavaScript (ES6+)',
      'HTML/CSS',
      'C# WPF (.NET 8 y .NET 10)',
    ],
  },
  {
    id: 'backend',
    label: 'Backend y APIs',
    summary: 'Servicios REST y transmisión de eventos en tiempo real.',
    items: [
      'ASP.NET Core (REST APIs)',
      'Server-Sent Events (SSE)',
      'Node.js',
      'Express.js',
      'NestJS',
      'PHP',
    ],
  },
  {
    id: 'databases',
    label: 'Bases de Datos y Almacenamiento',
    summary: 'Modelado relacional, PL/SQL y almacenamiento compatible con S3.',
    items: [
      'PostgreSQL',
      'Supabase (BD + almacenamiento S3)',
      'SQL Server',
      'Oracle APEX y PL/SQL',
      'MySQL',
      'SQLite',
    ],
  },
  {
    id: 'embedded',
    label: 'Videojuegos y Embebidos / IoT',
    summary: 'Renderizado 2D, microcontroladores e integración serial con hardware.',
    items: [
      'Unity 6 (C#, URP 2D)',
      'C++',
      'Arduino Uno',
      'ESP32',
      'ESP32-CAM',
      'ESP8266',
      'Raspberry Pi 4 (serial en Python)',
      'Sensores de hardware',
    ],
  },
  {
    id: 'devops',
    label: 'Cloud, DevOps y Herramientas',
    summary: 'Despliegue, administración de servidores, diagramación e IA local.',
    items: [
      'Git',
      'GitHub',
      'Vercel',
      'Railway',
      'Render',
      'Jira',
      'draw.io',
      'Linux (Ubuntu / Apache)',
      'Windows Server (SMB/NTFS, hMailServer)',
      'IA local (llamafile)',
    ],
  },
]

export const PROJECTS = [
  {
    id: 'silent-woods',
    title: 'Silent Woods',
    subtitle: 'Videojuego 2D de Survival Horror y Acción',
    meta: 'Desarrollo de Videojuegos · WebGL (itch.io)',
    image: silentWoodsImg,
    imageAlt: 'Bosque con neblina representando la atmósfera de Silent Woods',
    stack: ['Unity 6', 'C#', 'URP 2D', 'WebGL'],
    summary:
      'Videojuego 2D pixel-art top-down de 5 capítulos ambientado en la Europa medieval del siglo XIV.',
    details: [
      'Protagonista leñador acompañado por un Golden Retriever en una exploración no lineal.',
      'Combate con hacha, piedras y ballesta.',
      'Sistema propio de ordenamiento de sprites 2.5D en el eje Y y arquitectura núcleo POO compilada para WebGL.',
    ],
  },
  {
    id: 'bajocero',
    title: 'BajoCero',
    subtitle: 'Backend de Pedidos y Logística en Tiempo Real',
    meta: 'Backend y Cloud · Render + Supabase',
    image: bajoCeroImg,
    imageAlt: 'Racks de servidores representando la infraestructura backend de BajoCero',
    stack: ['ASP.NET Core', 'Server-Sent Events (SSE)', 'Supabase S3 Storage', 'Render'],
    summary:
      'Servicio backend ligero para seguimiento en vivo de pedidos mediante SSE y carga de archivos multimedia en almacenamiento compatible con S3.',
    details: [
      'Streaming unidireccional de ubicación de pedidos con Server-Sent Events (SSE) sobre ASP.NET Core.',
      'Almacenamiento de archivos y comprobantes en buckets compatibles con S3 mediante Supabase.',
      'Desplegado en Render.',
    ],
  },
  {
    id: 'iot-hubs',
    title: 'Hubs IoT de Seguridad Multicámara y Sensores',
    subtitle: 'Telemetría y Streaming en Borde',
    meta: 'Embebidos e IoT · Hardware + Express',
    image: iotHubImg,
    imageAlt: 'Placa electrónica y microcontrolador representando los prototipos IoT',
    stack: [
      'ESP32-CAM',
      'Arduino Uno',
      'ESP8266',
      'Raspberry Pi 4',
      'Python',
      'Node.js / Express',
      'WebSockets',
      'SSE',
    ],
    summary:
      'Prototipo de seguridad multicámara con transmisión de eventos en vivo y estación ambiental conectada por puerto serial.',
    details: [
      'Módulos ESP32-CAM transmitiendo eventos por WebSockets/SSE hacia un backend en Express.',
      'Sensores ambientales DHT11, MQ-2 y FC-28 integrados mediante Arduino Uno y ESP8266.',
      'Lectura y registro serial en Raspberry Pi 4 con Python.',
    ],
  },
]
