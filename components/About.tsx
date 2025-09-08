"use client";
import React from "react";
import { Spotlight } from "./ui/Spotlight";
import { TextGenerateEffect } from "./ui/TextGenerateEffect";

const About = () => {
  return (
    <div className="pb-20 pt-10" id="about">
      {/* Grid pattern background */}
      <div className="absolute inset-0 bg-dot-white/[0.2] bg-[size:20px_20px] [mask-image:radial-gradient(ellipse_800px_400px_at_center,transparent_20%,black)]"></div>

      <div>
        <Spotlight
          className="-top-40 -left-10 md:-left-32 md:-top-20 h-screen"
          fill="white"
        />
        <Spotlight
          className="h-[80vh] w-[50vw] top-10 left-full"
          fill="purple"
        />
        <Spotlight className="left-80 top-28 h-[80vh] w-[50vw]" fill="blue" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4">
        <div className="w-full">
          <TextGenerateEffect
            words="Sobre Mí"
            className="text-center text-[40px] md:text-5xl lg:text-6xl mb-4"
          />

          <div className="w-24 h-1 bg-gradient-to-r from-emerald-300 to-blue-100 mx-auto mb-12"></div>

          <div className="mt-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Imagen/Avatar lado izquierdo */}
              <div className="relative group">
                <div className="relative w-full h-[600px] rounded-3xl bg-gradient-to-br from-emerald-300/10 via-black-200/50 to-blue-100/10 border border-white/[0.1] overflow-hidden">
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-emerald-300 via-blue-100 to-emerald-300 opacity-75 blur-xl group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute inset-1 rounded-3xl bg-[linear-gradient(90deg,rgba(4,7,29,1)_0%,rgba(12,14,35,1)_100%)] flex items-center justify-center">
                    <div className="w-118 h-118 rounded-full bg-gradient-to-br from-emerald-300/30 to-blue-100/30 backdrop-blur-sm border border-white/[0.1] overflow-hidden transform group-hover:scale-105 transition-transform duration-500">
                      <img
                        src="/profile.jpg"
                        alt="Alan - Developer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Partículas flotantes */}
                  <div className="absolute top-10 left-10 w-2 h-2 bg-emerald-300 rounded-full animate-ping"></div>
                  <div className="absolute top-20 right-16 w-3 h-3 bg-blue-100 rounded-full animate-pulse"></div>
                  <div className="absolute bottom-16 left-20 w-2 h-2 bg-white rounded-full animate-bounce"></div>
                  <div className="absolute bottom-20 right-10 w-1 h-1 bg-emerald-300 rounded-full animate-ping"></div>
                </div>
              </div>

              {/* Contenido lado derecho */}
              <div className="space-y-8">
                <div className="space-y-6">
                  <div className="relative">
                    <h3 className="text-3xl md:text-4xl font-bold text-white leading-tight">
                      ¡Hola! Soy{" "}
                      <span className="relative">
                        <span className="bg-gradient-to-r from-emerald-300 to-blue-100 bg-clip-text text-transparent">
                          Alan
                        </span>
                        <div className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-emerald-300 to-blue-100 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                      </span>
                    </h3>
                  </div>

                  <div className="w-20 h-1 bg-gradient-to-r from-emerald-300 to-blue-100"></div>

                  <p className="text-lg text-white-200 leading-relaxed">
                    Soy un{" "}
                    <span className="text-emerald-300 font-semibold">
                      Desarrollador Web Full-Stack
                    </span>{" "}
                    de 21 años, apasionado por crear aplicaciones modernas,
                    escalables y con gran experiencia de usuario. Combino
                    tecnologías como{" "}
                    <b>Next.js, React, Laravel, TailwindCSS y PostgreSQL</b>{" "}
                    para transformar ideas en proyectos reales.
                  </p>

                  <p className="text-white-200 leading-relaxed">
                    Me motiva la innovación y el aprendizaje constante. Desde
                    dashboards administrativos hasta plataformas financieras
                    completas, disfruto enfrentar retos que me permitan crecer y
                    generar impacto con la tecnología.
                  </p>
                </div>

                {/* Intereses */}
                <div className="space-y-4">
                  <h4 className="text-xl font-semibold text-white mb-4">
                    Más Allá del Código
                  </h4>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      {
                        name: "Gym",
                        icon: "💪",
                        color: "from-red-400 to-red-600",
                      },
                      {
                        name: "Música / Piano",
                        icon: "🎵",
                        color: "from-emerald-300 to-pink-500",
                      },
                      {
                        name: "Crecimiento Personal",
                        icon: "🌱",
                        color: "from-green-400 to-emerald-500",
                      },
                      {
                        name: "Café",
                        icon: "☕",
                        color: "from-amber-400 to-orange-500",
                      },
                      {
                        name: "Gaming",
                        icon: "🎮",
                        color: "from-blue-400 to-indigo-500",
                      },
                      {
                        name: "Lectura",
                        icon: "📚",
                        color: "from-teal-400 to-cyan-500",
                      },
                    ].map((interest) => (
                      <div
                        key={interest.name}
                        className="group relative overflow-hidden rounded-lg bg-white/[0.03] border border-white/[0.05] p-3 hover:border-purple/50 transition-all duration-300"
                      >
                        <div
                          className={`absolute inset-0 bg-gradient-to-r ${interest.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                        ></div>
                        <div className="relative flex items-center space-x-2">
                          <span className="text-lg">{interest.icon}</span>
                          <span className="text-sm text-white-200 group-hover:text-white font-medium">
                            {interest.name}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 pt-8 border-t border-white/[0.1]">
                  <div className="text-center group">
                    <div className="text-3xl font-bold bg-gradient-to-r from-emerald-300 to-blue-100 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300">
                      2+
                    </div>
                    <div className="text-sm text-white-200">
                      Años de experiencia
                    </div>
                  </div>
                  <div className="text-center group">
                    <div className="text-3xl font-bold bg-gradient-to-r from-emerald-300 to-blue-100 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300">
                      15+
                    </div>
                    <div className="text-sm text-white-200">
                      Proyectos creados
                    </div>
                  </div>
                  <div className="text-center group">
                    <div className="text-3xl font-bold bg-gradient-to-r from-emerald-300 to-blue-100 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300">
                      100%
                    </div>
                    <div className="text-sm text-white-200">Compromiso</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
