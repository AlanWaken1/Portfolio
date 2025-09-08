import { Timeline } from "./ui/Timeline";
import React from "react";

const Experience = () => {
  const timelineData = [
    {
      title: "2022",
      content: (
        <div>
          <h3 className="text-neutral-800 dark:text-neutral-200 text-xl font-bold mb-4">
            Inicio en la Universidad Tecnológica de León
          </h3>
          <p className="text-neutral-700 dark:text-neutral-300 text-sm md:text-base mb-4">
            Comencé mis estudios en{" "}
            <strong>
              Ingeniería en Entornos Virtuales y Negocios Digitales
            </strong>
            . Primer contacto con programación web y bases de datos.
          </p>
          <div className="flex gap-2 flex-wrap">
            <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full text-sm">
              Primer año
            </span>
            <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300 rounded-full text-sm">
              Fundamentos
            </span>
          </div>
        </div>
      ),
    },
    {
      title: "2023",
      content: (
        <div>
          <h3 className="text-neutral-800 dark:text-neutral-200 text-xl font-bold mb-4">
            Reconocimiento Académico
          </h3>
          <p className="text-neutral-700 dark:text-neutral-300 text-sm md:text-base mb-4">
            Fui reconocido como <strong>segundo mejor promedio</strong> de la
            carrera con calificación de <strong>9.4</strong>. Demuestra
            constancia, disciplina y excelencia académica.
          </p>
          <div className="flex gap-2 flex-wrap">
            <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-300 rounded-full text-sm">
              9.4 GPA
            </span>
            <span className="px-3 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300 rounded-full text-sm">
              2do lugar
            </span>
          </div>
        </div>
      ),
    },
    {
      title: "2024",
      content: (
        <div className="space-y-6">
          {/* Sistema Barbería */}
          <div className="border-l-4 border-blue-500 pl-6">
            <h3 className="text-neutral-800 dark:text-neutral-200 text-xl font-bold mb-4">
              Sistema de Gestión Barbería
            </h3>
            <p className="text-neutral-700 dark:text-neutral-300 text-sm md:text-base mb-4">
              Desarrollé un sistema completo con{" "}
              <strong>Laravel 11, Tailwind y MySQL</strong> para registrar
              cortes y ventas. Incluye exportación de datos a Excel/PDF y panel
              de administración.
            </p>
            <div className="flex gap-2 flex-wrap mb-4">
              <span className="px-3 py-1 bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300 rounded-full text-sm">
                Laravel
              </span>
              <span className="px-3 py-1 bg-cyan-100 dark:bg-cyan-900/30 text-cyan-800 dark:text-cyan-300 rounded-full text-sm">
                Tailwind
              </span>
              <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full text-sm">
                MySQL
              </span>
            </div>
          </div>

          {/* Software Taquería */}
          <div className="border-l-4 border-green-500 pl-6">
            <h3 className="text-neutral-800 dark:text-neutral-200 text-xl font-bold mb-4">
              Software para Taquería
            </h3>
            <p className="text-neutral-700 dark:text-neutral-300 text-sm md:text-base mb-4">
              Creación de un{" "}
              <strong>sistema de pedidos, ventas e inventario</strong>,
              aplicando conceptos avanzados de
              <strong>
                {" "}
                MySQL (transacciones, triggers y procedimientos almacenados)
              </strong>
              . Proyecto destacado en la materia de Base de Datos.
            </p>
            <div className="flex gap-2 flex-wrap">
              <span className="px-3 py-1 bg-black dark:bg-white/20 text-white dark:text-white rounded-full text-sm">
                Next.js
              </span>
              <span className="px-3 py-1 bg-cyan-100 dark:bg-cyan-900/30 text-cyan-800 dark:text-cyan-300 rounded-full text-sm">
                Tailwind
              </span>
              <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full text-sm">
                MySQL
              </span>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "2025",
      content: (
        <div>
          <h3 className="text-neutral-800 dark:text-neutral-200 text-xl font-bold mb-4">
            FinanWaken - Proyecto Estrella
          </h3>
          <p className="text-neutral-700 dark:text-neutral-300 text-sm md:text-base mb-4">
            Desarrollo de una{" "}
            <strong>plataforma de gestión financiera personal</strong> con
            <strong>
              {" "}
              Next.js 15, React 19, TypeScript, Prisma y PostgreSQL
            </strong>
            . Incluye autenticación segura, dashboards dinámicos, objetivos,
            gestión de deuda y análisis visual de gastos.
          </p>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="bg-neutral-100 dark:bg-neutral-800 p-4 rounded-lg">
              <h4 className="font-semibold text-neutral-800 dark:text-neutral-200 mb-2">
                Frontend
              </h4>
              <div className="flex gap-1 flex-wrap">
                <span className="px-2 py-1 bg-black text-white rounded text-xs">
                  Next.js 15
                </span>
                <span className="px-2 py-1 bg-blue-600 text-white rounded text-xs">
                  React 19
                </span>
                <span className="px-2 py-1 bg-blue-500 text-white rounded text-xs">
                  TypeScript
                </span>
              </div>
            </div>
            <div className="bg-neutral-100 dark:bg-neutral-800 p-4 rounded-lg">
              <h4 className="font-semibold text-neutral-800 dark:text-neutral-200 mb-2">
                Backend
              </h4>
              <div className="flex gap-1 flex-wrap">
                <span className="px-2 py-1 bg-teal-600 text-white rounded text-xs">
                  Prisma
                </span>
                <span className="px-2 py-1 bg-blue-700 text-white rounded text-xs">
                  PostgreSQL
                </span>
                <span className="px-2 py-1 bg-green-600 text-white rounded text-xs">
                  Auth
                </span>
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-r from-purple-100 to-blue-100 dark:from-purple-900/30 dark:to-blue-900/30 p-4 rounded-lg">
            <p className="text-sm text-neutral-700 dark:text-neutral-300">
              <strong>Características destacadas:</strong> Dashboard
              interactivo, gestión de objetivos financieros, análisis de gastos
              con gráficos, sistema de deudas y autenticación segura.
            </p>
          </div>
        </div>
      ),
    },
    {
      title: "Futuro",
      content: (
        <div>
          <h3 className="text-neutral-800 dark:text-neutral-200 text-xl font-bold mb-4">
            Próximos Pasos
          </h3>
          <p className="text-neutral-700 dark:text-neutral-300 text-sm md:text-base mb-6">
            Mi visión es seguir creciendo en todos los aspectos: como{" "}
            <strong>Desarrollador Full-Stack</strong>, como profesional y como
            persona. Quiero dominar nuevas tecnologías, mejorar mis hábitos y
            construir una vida que me permita dejar huella en el mundo.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Objetivos Técnicos */}
            <div className="bg-gradient-to-br from-purple-50 to-indigo-50 dark:from-purple-900/20 dark:to-indigo-900/20 p-4 rounded-lg border border-purple-200 dark:border-purple-700">
              <h4 className="font-semibold text-purple-800 dark:text-purple-300 mb-2">
                Objetivos Técnicos
              </h4>
              <ul className="text-sm text-neutral-700 dark:text-neutral-300 space-y-1">
                <li>
                  • Dominar frameworks modernos como React, Astro, Next.js y
                  Laravel
                </li>
                <li>• Perfeccionar bases de datos SQL y NoSQL</li>
                <li>• Aprender sobre Cloud y despliegue profesional</li>
                <li>
                  • Entrar más de lleno a las integraciones y desarrollo de IA
                </li>
                <li>
                  • Crear productos digitales escalables y de alto impacto
                </li>
              </ul>
            </div>

            {/* Impacto Personal */}
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20 p-4 rounded-lg border border-emerald-200 dark:border-emerald-700">
              <h4 className="font-semibold text-emerald-800 dark:text-emerald-300 mb-2">
                Impacto Personal
              </h4>
              <ul className="text-sm text-neutral-700 dark:text-neutral-300 space-y-1">
                <li>• Seguir construyendo disciplina y hábitos sólidos</li>
                <li>• Inspirar a otros con mi ejemplo y mi trabajo</li>
                <li>• Encontrar balance entre vida personal y profesional</li>
                <li>• Ser un referente de mejora constante y pasión</li>
              </ul>
            </div>
          </div>
        </div>
      ),
    },
  ];

  return (
    <div>
      <div className="py-10" id="trayectoria">
        <h1 className="heading">
          Mi
          <span className="text-emerald-300"> Trayectoria</span>
        </h1>
        <div className="flex flex-col items-center justify-center p-4 gap-x-24 gap-y-8 mt-10 max-lg:mt-10"></div>
        <Timeline data={timelineData} />
      </div>
    </div>
  );
};

export default Experience;
