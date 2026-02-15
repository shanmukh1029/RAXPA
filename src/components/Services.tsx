"use client";

import { useRef } from "react";

export default function Services() {
    const services = [
        {
            id: "01",
            title: "Landscape Architecture",
            description: "From intimate urban balconies to sprawling estate gardens, our design team curates biophilic environments that harmonize with your lifestyle and architectural context.",
            icon: "grid_view"
        },
        {
            id: "02",
            title: "White-Glove Sourcing",
            description: "Hunting for a specific variegated anomaly or a mature specimen tree? Our global network of growers allows us to procure the rarest botanical treasures on your behalf.",
            icon: "local_shipping"
        },
        {
            id: "03",
            title: "Plant Health Diagnostics",
            description: "Our 'Plant Doctors' provide virtual and on-site consultations to diagnose pests, nutrient deficiencies, and environmental stress, prescribing organic treatments.",
            icon: "medical_services"
        }
    ];

    return (
        <section
            id="services"
            className="py-32 px-6 lg:px-20 bg-background-light text-jet-black overflow-hidden"
        >
            <div className="max-w-[1440px] mx-auto">
                <div className="mb-24 flex flex-col md:flex-row justify-between items-end gap-10">
                    <div className="max-w-2xl">
                        <span className="text-xs font-bold uppercase tracking-[0.3em] opacity-40 block mb-6 text-primary">
                            Our Expertise
                        </span>
                        <h2 className="text-5xl md:text-7xl font-display font-medium leading-[0.9] tracking-tight">
                            Comprehensive <br /> Botanical Services
                        </h2>
                    </div>
                    <button className="hidden md:flex text-xs font-bold uppercase tracking-[0.2em] items-center gap-2 hover:gap-4 transition-all duration-300 group border-b border-jet-black/20 pb-1 hover:border-jet-black">
                        Book Consultation
                        <span className="material-symbols-outlined text-sm">
                            arrow_forward
                        </span>
                    </button>
                </div>

                <div className="flex flex-col">
                    {services.map((service) => (
                        <div
                            key={service.id}
                            className="group border-t border-jet-black/10 py-16 md:py-24 flex flex-col md:flex-row gap-12 md:gap-0 transition-all duration-500 hover:bg-jet-black/[0.02]"
                        >
                            <div className="md:w-1/4">
                                <span className="text-6xl md:text-8xl font-display opacity-10 group-hover:opacity-20 transition-opacity duration-500 text-transparent bg-clip-text bg-gradient-to-br from-jet-black to-transparent dark:from-white stroke-text">
                                    {service.id}
                                </span>
                            </div>
                            <div className="md:w-2/4 pr-12">
                                <h3 className="text-3xl md:text-5xl font-display font-medium mb-6 group-hover:translate-x-2 transition-transform duration-500">
                                    {service.title}
                                </h3>
                                <p className="text-lg opacity-60 font-serif leading-relaxed max-w-lg">
                                    {service.description}
                                </p>
                            </div>
                            <div className="md:w-1/4 flex items-center justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-y-4 group-hover:translate-y-0">
                                <span className="material-symbols-outlined text-5xl font-thin opacity-50">
                                    {service.icon}
                                </span>
                            </div>
                        </div>
                    ))}
                    <div className="border-t border-black/10 dark:border-white/10"></div>
                </div>

                <div className="mt-12 md:hidden">
                    <button className="text-xs font-bold uppercase tracking-[0.2em] flex items-center gap-4 hover:gap-6 transition-all duration-300 group">
                        Book Consultation
                        <span className="material-symbols-outlined text-sm">
                            arrow_forward
                        </span>
                    </button>
                </div>
            </div>
        </section>
    );
}
