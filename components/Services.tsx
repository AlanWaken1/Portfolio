"use client";
import React from "react";
import { motion } from "motion/react";
import { HoverEffect } from "./ui/card-hover-effect";
import { CheckCircle2 } from "lucide-react";
import { servicesData } from "@/data";

const Services = () => {
    return (
        <div className="py-20" id="servicios">
            <h1 className="heading">
                Mis <span className="text-emerald-300">Servicios</span>
            </h1>

            <div className="w-full max-w-5xl mx-auto px-8 mt-16">
                {/* Hero Section del Servicio */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-300/10 via-black-200/50 to-blue-100/10 border border-white/[0.1] p-8 md:p-12 mb-12"
                >
                    <div className="absolute inset-0 bg-dot-white/[0.2] bg-[size:20px_20px] [mask-image:radial-gradient(ellipse_800px_400px_at_center,transparent_20%,black)]"></div>

                    <div className="relative z-10">
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                            Sistema de Gestión Digital para Negocios
                        </h2>
                        <p className="text-white-200 text-lg mb-6">
                            ¿Todavía usas cuadernos o Excel para tu inventario? ¿Pierdes
                            tiempo generando reportes manualmente?
                        </p>
                        <p className="text-white text-xl font-semibold bg-gradient-to-r from-emerald-300 to-blue-100 bg-clip-text text-transparent">
                            Te ayudo a digitalizar tu negocio en 2-3 semanas.
                        </p>
                    </div>
                </motion.div>

                {/* Características del Servicio */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="mb-12"
                >
                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-8 text-center">
                        ¿Qué incluye?
                    </h3>
                    <div className="grid md:grid-cols-2 gap-4">
                        {servicesData.features.map((feature, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="group relative overflow-hidden rounded-xl bg-white/[0.03] border border-white/[0.05] p-4 hover:border-emerald-300/50 transition-all duration-300"
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-emerald-300/10 to-blue-100/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                <div className="relative flex items-start space-x-3">
                                    <CheckCircle2 className="w-6 h-6 text-emerald-300 flex-shrink-0 mt-0.5" />
                                    <p className="text-white-200 group-hover:text-white transition-colors duration-300">
                                        {feature}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Pricing & Timeline */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="grid md:grid-cols-2 gap-6 mb-12"
                >
                    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-300/10 to-emerald-300/5 border border-emerald-300/30 p-8 text-center">
                        <div className="absolute inset-0 bg-gradient-to-r from-emerald-300 to-blue-100 opacity-5 blur-xl"></div>
                        <div className="relative">
                            <p className="text-white-200 text-sm uppercase tracking-wider mb-2">
                                Inversión
                            </p>
                            <p className="text-5xl font-bold bg-gradient-to-r from-emerald-300 to-blue-100 bg-clip-text text-transparent">
                                $400
                            </p>
                            <p className="text-white-200 text-lg mt-1">USD</p>
                        </div>
                    </div>

                    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-100/10 to-blue-100/5 border border-blue-100/30 p-8 text-center">
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-100 to-emerald-300 opacity-5 blur-xl"></div>
                        <div className="relative">
                            <p className="text-white-200 text-sm uppercase tracking-wider mb-2">
                                Tiempo de Entrega
                            </p>
                            <p className="text-5xl font-bold bg-gradient-to-r from-blue-100 to-emerald-300 bg-clip-text text-transparent">
                                2-3
                            </p>
                            <p className="text-white-200 text-lg mt-1">Semanas</p>
                        </div>
                    </div>
                </motion.div>

                {/* Ideal Para */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                    className="mb-12"
                >
                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-8 text-center">
                        Ideal para:
                    </h3>
                    <HoverEffect items={servicesData.idealFor} />
                </motion.div>

                {/* CTA Button */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.8 }}
                    className="text-center"
                >
                    <a
                        href="#contact"
                        className="relative inline-flex h-14 overflow-hidden rounded-full p-[2px] focus:outline-none focus:ring-2 focus:ring-emerald-300 focus:ring-offset-2 focus:ring-offset-black-100"
                    >
                        <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#6EE7B7_0%,#3B82F6_50%,#6EE7B7_100%)]" />
                        <span className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-full bg-black-100 px-8 py-1 text-lg font-bold text-white backdrop-blur-3xl transition-all hover:bg-black-200">
              Solicitar Demo Gratuita 🚀
            </span>
                    </a>
                    <p className="text-white-200 text-sm mt-4">
                        Sin compromiso • Respuesta en 24 horas
                    </p>
                </motion.div>
            </div>
        </div>
    );
};

export default Services;