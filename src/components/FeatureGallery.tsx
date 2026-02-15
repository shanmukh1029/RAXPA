import Image from "next/image";

export default function FeatureGallery() {
    return (
        <section className="px-6 lg:px-20 py-32 bg-background-light dark:bg-background-dark/30">
            <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                <div className="relative group cursor-pointer">
                    <div className="aspect-[4/5] overflow-hidden relative grayscale-[10%] group-hover:grayscale-0 transition-all duration-700">
                        <Image
                            alt="Variegated Monstera Albo"
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBcumtwC1yqAnLyu_YEXxka9aFtksxKEtR2PhOJEjdUVkSrKMhBA0I8Lx8XVZ27CMC49Re0aVtTpfTq_2o4keSLdpimF-kpNzliNE4BMwMTCrHgJ8EyXD1Uudi6eHAqp8NJ1ogkZ6jgUXKM_OduXM3dHtOnfg7AD3Pk892ivC1mSTBCw7LFYw2K9Ra0qFM27RJgjY3_R1xCr3TEQCRLdfQh90QnBtl1dlUd-x02QR_yRhK1QJedLGsDcZNBVJFXWLcrVaJodZF1-S64"
                            fill
                            className="object-cover transition-transform duration-[1.5s] ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-105"
                        />
                    </div>
                </div>
                <div className="flex flex-col gap-10">
                    <div className="space-y-4">
                        <span className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-40 block">
                            Specimen 012 &mdash; Feature
                        </span>
                        <h2 className="text-5xl md:text-6xl font-display leading-[0.9] font-medium">
                            Monstera <br /> Albo Borsigiana
                        </h2>
                    </div>

                    <div className="space-y-6 text-lg opacity-70 leading-relaxed font-serif max-w-md">
                        <p>
                            A masterpiece of nature, featuring striking white sectoral
                            variegation that makes every leaf a unique work of art.
                        </p>
                        <p>
                            Sourced from the heart of tropical rainforests, explicitly acclimated for indoor sanctuaries.
                        </p>
                    </div>

                    <div className="grid grid-cols-3 gap-8 py-8 border-y border-black/5 dark:border-white/5">
                        <div>
                            <p className="text-[10px] uppercase opacity-40 font-bold mb-2 tracking-widest">
                                Origin
                            </p>
                            <p className="font-display text-lg">Central America</p>
                        </div>
                        <div>
                            <p className="text-[10px] uppercase opacity-40 font-bold mb-2 tracking-widest">
                                Water
                            </p>
                            <p className="font-display text-lg">Weekly</p>
                        </div>
                        <div>
                            <p className="text-[10px] uppercase opacity-40 font-bold mb-2 tracking-widest">
                                Light
                            </p>
                            <p className="font-display text-lg">Bright Indirect</p>
                        </div>
                    </div>

                    <button className="text-xs font-bold uppercase tracking-[0.2em] self-start hover:opacity-50 transition-opacity flex items-center gap-4">
                        View Specimen Details
                        <span className="material-symbols-outlined text-[16px]">
                            arrow_forward
                        </span>
                    </button>
                </div>
            </div>
        </section>
    );
}
