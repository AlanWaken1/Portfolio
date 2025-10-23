// 🌐 Navegación principal
export const navItems = [
  { name: "Inicio", link: "#hero" },
  { name: "Sobre mí", link: "#about" },
  { name: "Proyectos", link: "#projects" },
{ name: "Servicios", link: "#servicios" },
  { name: "Filosofía", link: "#filosofia" },
  { name: "Trayectoria", link: "#trayectoria" },
  { name: "Contacto", link: "#contact" },
];

// 🟪 Sección Grid (frases, enfoque y stack)
export const gridItems = [
  {
    id: 1,
    title: "Apasionado por crear aplicaciones web modernas y escalables.",
    description: "",
    className: "lg:col-span-3 md:col-span-6 md:row-span-4 lg:min-h-[60vh]",
    imgClassName: "w-full h-full object-cover",
    titleClassName: "justify-end",
    img: "/bg1.jpg",
    spareImg: "",
  },
  {
    id: 2,
    title: "Me adapto a diferentes entornos.",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "",
    spareImg: "",
  },
  {
    id: 3,
    title: "Mi stack",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-center",
    img: "",
    spareImg: "",
  },
  {
    id: 4,
    title: "Creo experiencias digitales con impacto real.",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "/grid.svg",
    spareImg: "/b4.svg",
  },
  {
    id: 5,
    title: "Actualmente trabajando en FinanWaken",
    description: "Plataforma de gestión de finanzas personales.",
    className: "md:col-span-3 md:row-span-2",
    imgClassName: "absolute right-0 bottom-0 md:w-96 w-60",
    titleClassName: "justify-center md:justify-start lg:justify-center",
    img: "/wallet.png",
    spareImg: "/grid.svg",
  },
  {
    id: 6,
    title: "¿Quieres que trabajemos juntos?",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-center md:max-w-full max-w-60 text-center",
    img: "",
    spareImg: "",
  },
];

// 🟩 Proyectos
export const projects = [
  {
    id: 1,
    title: "FinanWaken",
    des: "Aplicación web Full-Stack para gestión de ingresos, egresos, deudas y objetivos financieros.",
    img: "/finanwaken.png",
    iconLists: ["/next.svg", "/tail.svg", "/ts.svg", "/postgres.svg"],
    link: "https://github.com/AlanWaken1/FinanWaken",
  },
  {
    id: 2,
    title: "Sistema de Gestión Barbería",
    des: "Sistema completo para registrar cortes y ventas con exportación a Excel/PDF.",
    img: "/barberia.png",
    iconLists: ["/laravel.svg", "/tail.svg", "/mysql.svg"],
    link: "https://github.com/AlanWaken1/Barbershop-Project",
  },
  {
    id: 3,
    title: "Software de Gestión para Taquería",
    des: "Plataforma completa para registrar pedidos, controlar ventas y administrar inventario. Implementa transacciones, triggers y procedimientos en MySQL para garantizar consistencia y escalabilidad.",
    img: "/Taqueria.png",
    iconLists: ["/next.svg", "/tail.svg", "/mysql.svg"],
    link: "https://github.com/AlanWaken1/Next_Dashboard_Taqueria",
  },
];

// 🟦 Herramientas que uso
export const companies = [
  {
    id: 1,
    name: "GitHub",
    img: "/github.svg",
    nameImg: "/githubName.svg",
  },
  {
    id: 2,
    name: "Vercel",
    img: "/vercel.svg",
    nameImg: "/vercelName.svg",
  },
  {
    id: 3,
    name: "Figma",
    img: "/figma.svg",
    nameImg: "/figmaName.svg",
  },
  {
    id: 4,
    name: "Notion",
    img: "/notion.svg",
    nameImg: "/notionName.svg",
  },
  {
    id: 5,
    name: "Docker",
    img: "/docker.svg",
    nameImg: "/dockerName.svg",
  },
];

// export const testimonials = [
//   {
//     quote:
//       "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Adrian's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Adrian is the ideal partner.",
//     name: "Michael Johnson",
//     title: "Director of AlphaStream Technologies",
//   },
//   {
//     quote:
//       "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Adrian's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Adrian is the ideal partner.",
//     name: "Michael Johnson",
//     title: "Director of AlphaStream Technologies",
//   },
//   {
//     quote:
//       "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Adrian's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Adrian is the ideal partner.",
//     name: "Michael Johnson",
//     title: "Director of AlphaStream Technologies",
//   },
//   {
//     quote:
//       "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Adrian's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Adrian is the ideal partner.",
//     name: "Michael Johnson",
//     title: "Director of AlphaStream Technologies",
//   },
//   {
//     quote:
//       "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Adrian's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Adrian is the ideal partner.",
//     name: "Michael Johnson",
//     title: "Director of AlphaStream Technologies",
//   },
// ];

export const workPhilosophy = [
  {
    quote:
      "Cada proyecto es una oportunidad de construir la versión 2.0 de mí mismo",
    name: "Mi mentalidad",
    title: "Crecimiento continuo",
  },
  {
    quote: "El código limpio y las soluciones simples tienen el mayor impacto",
    name: "Mi enfoque técnico",
    title: "Simplicidad poderosa",
  },
  {
    quote:
      "Programar no es solo escribir código, es resolver problemas reales para personas reales",
    name: "Mi propósito",
    title: "Impacto genuino",
  },
  {
    quote:
      "La disciplina en pequeñas acciones diarias construye grandes resultados",
    name: "Mi filosofía",
    title: "Consistencia sobre perfección",
  },
  {
    quote:
      "Aprendo de cada error, me levanto más fuerte y construyo algo mejor",
    name: "Mi resiliencia",
    title: "Evolución constante",
  },
  {
    quote:
      "Quiero crear tecnología que libere a las personas, como yo busco mi propia libertad",
    name: "Mi visión",
    title: "Libertad a través de la creación",
  },
];

// 🟨 Experiencia
export const workExperience = [
  {
    id: 1,
    title: "Creador de FinanWaken",
    desc: "Desarrollé una aplicación completa para gestión financiera usando Next.js y PostgreSQL.",
    className: "md:col-span-2",
    thumbnail: "/card.png",
  },
  {
    id: 2,
    title: "Sistema Barbería",
    desc: "Construí un sistema de gestión con Laravel, MySQL y Tailwind.",
    className: "md:col-span-2",
    thumbnail: "/comp.png",
  },
  {
    id: 3,
    title: "Proyectos Freelance",
    desc: "He trabajado en páginas web personalizadas y aplicaciones a medida.",
    className: "md:col-span-2",
    thumbnail: "/flash.png",
  },
  {
    id: 4,
    title: "Reconocimiento Académico",
    desc: "Segundo mejor promedio en la UTL (2023) con calificación de 9.4.",
    className: "md:col-span-2",
    thumbnail: "/medal.png",
  },
];

// 🔗 Redes sociales
export const socialMedia = [
  {
    id: 1,
    img: "/git.svg",
    link: "https://github.com/AlanWaken1",
  },
  {
    id: 2,
    img: "/insta.svg",
    link: "https://www.instagram.com/alan__waken/",
  },
  {
    id: 3,
    img: "/link.svg",
    link: "https://www.linkedin.com/in/alan-emmanuel-ambriz-calderon/",
  },
];

// 💼 Servicios
export const servicesData = {
    features: [
        "Sistema de inventario web (agregar, editar, eliminar productos)",
        "Notificaciones automáticas (stock bajo, alertas importantes)",
        "Generación de reportes descargables en Excel",
        "Acceso desde cualquier dispositivo (computadora, tablet, celular)",
        "Diseño responsive y fácil de usar",
        "1 mes de soporte técnico incluido",
    ],
    idealFor: [
        {
            title: "Farmacias",
            description: "Control de medicamentos, fechas de caducidad y alertas automáticas",
            icon: "💊",
        },
        {
            title: "Consultorios Médicos",
            description: "Gestión de citas, expedientes y control de inventario médico",
            icon: "🏥",
        },
        {
            title: "Talleres Mecánicos",
            description: "Control de repuestos, servicios y seguimiento de reparaciones",
            icon: "🔧",
        },
        {
            title: "Tiendas de Abarrotes",
            description: "Inventario de productos, ventas y control de stock",
            icon: "🏪",
        },
        {
            title: "Restaurantes Pequeños",
            description: "Gestión de menú, ingredientes y órdenes",
            icon: "🍽️",
        },
        {
            title: "Otros Negocios",
            description: "Cualquier negocio que necesite control de inventario",
            icon: "💼",
        },
    ],
};