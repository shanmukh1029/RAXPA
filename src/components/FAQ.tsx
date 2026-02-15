export default function FAQ() {
    return (
        <section
            id="faq"
            className="py-32 px-6 lg:px-20 max-w-[1440px] mx-auto"
        >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
                <div className="lg:col-span-4 sticky top-32">
                    <span className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-40 block mb-6">
                        Support
                    </span>
                    <h2 className="text-4xl md:text-5xl font-display leading-[0.9] mb-8">
                        Common <br /> Inquiries
                    </h2>
                    <p className="text-lg opacity-70 font-serif leading-relaxed mb-8">
                        Everything you need to know about our sourcing, shipping, and guarantees.
                    </p>
                    <a href="#contact" className="text-xs font-bold uppercase tracking-[0.2em] border-b border-gray-300 pb-1 hover:border-black transition-all duration-300 inline-block">
                        Contact Support
                    </a>
                </div>

                <div className="lg:col-span-8 flex flex-col">
                    {/* FAQ Item 1 */}
                    <details className="group border-t border-black/10 dark:border-white/10 pt-8 pb-8 transition-all duration-300 cursor-pointer">
                        <summary className="flex items-center justify-between font-display font-medium text-xl marker:content-none select-none hover:opacity-70 transition-opacity">
                            Packaging & Shipping Integrity
                            <span className="material-symbols-outlined transition-transform duration-300 group-open:rotate-45 text-2xl font-light">
                                add
                            </span>
                        </summary>
                        <div className="pt-6 opacity-70 font-serif leading-relaxed text-lg max-w-2xl">
                            We use a custom-engineered, plastic-free packaging system that
                            secures the pot and foliage separately. Each plant is wrapped in
                            breathable protection to ensure nursery-fresh arrival.
                        </div>
                    </details>

                    {/* FAQ Item 2 */}
                    <details className="group border-t border-black/10 dark:border-white/10 pt-8 pb-8 transition-all duration-300 cursor-pointer">
                        <summary className="flex items-center justify-between font-display font-medium text-xl marker:content-none select-none hover:opacity-70 transition-opacity">
                            Health Guarantee
                            <span className="material-symbols-outlined transition-transform duration-300 group-open:rotate-45 text-2xl font-light">
                                add
                            </span>
                        </summary>
                        <div className="pt-6 opacity-70 font-serif leading-relaxed text-lg max-w-2xl">
                            We offer a 30-Day Happiness Guarantee. If your specimen
                            arrives damaged or fails to thrive despite following our care guide,
                            we will replace it immediately.
                        </div>
                    </details>

                    {/* FAQ Item 3 */}
                    <details className="group border-t border-black/10 dark:border-white/10 pt-8 pb-8 transition-all duration-300 cursor-pointer">
                        <summary className="flex items-center justify-between font-display font-medium text-xl marker:content-none select-none hover:opacity-70 transition-opacity">
                            Sourcing Requests
                            <span className="material-symbols-outlined transition-transform duration-300 group-open:rotate-45 text-2xl font-light">
                                add
                            </span>
                        </summary>
                        <div className="pt-6 opacity-70 font-serif leading-relaxed text-lg max-w-2xl">
                            Our "White-Glove Sourcing" allows you to request specific rare cultivars.
                            Our global network of growers can typically locate most specimens within 2-4 weeks.
                        </div>
                    </details>

                    <div className="border-t border-black/10 dark:border-white/10"></div>
                </div>
            </div>
        </section>
    );
}
