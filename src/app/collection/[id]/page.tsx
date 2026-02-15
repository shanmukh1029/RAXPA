import ProductCard from "@/components/ProductCard";
import { collectionsData } from "@/data/products";
import Footer from "@/components/Footer";
import Image from "next/image";
import { notFound } from "next/navigation";

export function generateStaticParams() {
    return Object.keys(collectionsData).map((id) => ({
        id: id,
    }));
}

export default async function CollectionPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const collection = collectionsData[id];

    if (!collection) {
        notFound();
    }

    return (
        <main className="min-h-screen">
            <section className="relative h-[60vh] flex items-center justify-center text-center px-6">
                <Image
                    src={collection.heroImage}
                    alt={collection.title}
                    fill
                    className="object-cover brightness-75"
                    priority
                />
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="z-10 max-w-4xl pt-20 text-white">
                    <span className="text-xs font-bold uppercase tracking-[0.3em] opacity-80 block mb-6 animate-fade-in-up">
                        {collection.feature}
                    </span>
                    <h1 className="text-5xl md:text-7xl font-display font-medium leading-[1.1] tracking-tight mb-6 animate-fade-in-up delay-100">
                        {collection.title}
                    </h1>
                    <p className="text-lg md:text-xl max-w-2xl mx-auto opacity-90 font-serif italic mb-10 animate-fade-in-up delay-200">
                        {collection.subtitle}
                    </p>
                </div>
            </section>

            <section className="px-6 lg:px-20 py-24 bg-background-light dark:bg-background-dark/30">
                <div className="max-w-[1440px] mx-auto">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-black/5 dark:border-white/10 pb-6 gap-6">
                        <div>
                            <h2 className="text-3xl font-display mb-1">{collection.products.length} Specimens</h2>
                            <span className="text-xs font-bold uppercase tracking-widest opacity-50">Curated Selection</span>
                        </div>

                        <div className="flex items-center gap-4">
                            <button className="flex items-center gap-2 px-6 py-2 border border-black/10 dark:border-white/10 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-300 group">
                                Filter
                                <span className="material-symbols-outlined text-lg">filter_list</span>
                            </button>
                            <button className="flex items-center gap-2 px-6 py-2 border border-black/10 dark:border-white/10 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-300 group">
                                Sort
                                <span className="material-symbols-outlined text-lg">sort</span>
                            </button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
                        {collection.products.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
