import Image from "next/image";

export default function Testimonials() {
    return (
        <section
            id="testimonials"
            className="py-32 px-6 lg:px-20 overflow-hidden relative bg-jet-black text-petal-white"
        >
            <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 -skew-x-12 transform translate-x-1/4"></div>
            <div className="max-w-[1440px] mx-auto relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-end mb-24">
                    <h2 className="text-4xl md:text-5xl font-display leading-tight">
                        Cultivated Stories
                    </h2>
                    <span className="text-xs font-bold uppercase tracking-[0.2em] opacity-40">
                        Community Voices
                    </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-24 border-t border-black/10 dark:border-white/10 pt-12">
                    {/* Testimonial 1 */}
                    <div className="flex flex-col gap-8">
                        <div className="flex gap-1 text-accent text-[10px]">
                            <span className="material-symbols-outlined text-sm">star</span>
                            <span className="material-symbols-outlined text-sm">star</span>
                            <span className="material-symbols-outlined text-sm">star</span>
                            <span className="material-symbols-outlined text-sm">star</span>
                            <span className="material-symbols-outlined text-sm">star</span>
                        </div>
                        <p className="font-serif text-xl italic opacity-80 leading-relaxed">
                            "Verdant has completely transformed my approach to biophilic
                            design. The quality of their specimens is unmatched."
                        </p>
                        <div>
                            <h4 className="font-display font-bold text-lg">Elena R.</h4>
                            <p className="text-[10px] uppercase tracking-widest opacity-40">
                                Interior Designer
                            </p>
                        </div>
                    </div>

                    {/* Testimonial 2 */}
                    <div className="flex flex-col gap-8">
                        <div className="flex gap-1 text-accent text-[10px]">
                            <span className="material-symbols-outlined text-sm">star</span>
                            <span className="material-symbols-outlined text-sm">star</span>
                            <span className="material-symbols-outlined text-sm">star</span>
                            <span className="material-symbols-outlined text-sm">star</span>
                            <span className="material-symbols-outlined text-sm">star</span>
                        </div>
                        <p className="font-serif text-xl italic opacity-80 leading-relaxed">
                            "I've been searching for a true Monstera Burle Marx Flame for
                            years. Verdant not only sourced one, but it arrived in pristine
                            condition."
                        </p>
                        <div>
                            <h4 className="font-display font-bold text-lg">Marcus T.</h4>
                            <p className="text-[10px] uppercase tracking-widest opacity-40">
                                Collector
                            </p>
                        </div>
                    </div>

                    {/* Testimonial 3 */}
                    <div className="flex flex-col gap-8">
                        <div className="flex gap-1 text-accent text-[10px]">
                            <span className="material-symbols-outlined text-sm">star</span>
                            <span className="material-symbols-outlined text-sm">star</span>
                            <span className="material-symbols-outlined text-sm">star</span>
                            <span className="material-symbols-outlined text-sm">star</span>
                            <span className="material-symbols-outlined text-sm">star</span>
                        </div>
                        <p className="font-serif text-xl italic opacity-80 leading-relaxed">
                            "The 'Plant Doctor' service saved my Fiddle Leaf Fig! The
                            consultation was thorough and effective."
                        </p>
                        <div>
                            <h4 className="font-display font-bold text-lg">Sarah L.</h4>
                            <p className="text-[10px] uppercase tracking-widest opacity-40">
                                Urban Gardener
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
