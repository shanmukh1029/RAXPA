import ProductCard from "@/components/ProductCard";
import { allProducts } from "@/data/products";
import Footer from "@/components/Footer";

export default function ShopPage() {
    return (
        <main className="pt-24 min-h-screen">
            <section className="px-6 lg:px-20 py-12 text-center max-w-4xl mx-auto">
                <span className="text-xs font-bold uppercase tracking-[0.3em] opacity-50 block mb-4 text-primary animate-fade-in-up">
                    Browsing All
                </span>
                <h1 className="text-5xl md:text-7xl font-display font-light leading-tight mb-8 animate-fade-in-up delay-100">
                    The Complete Collection
                </h1>
                <p className="text-lg opacity-80 font-sans font-light leading-relaxed max-w-2xl mx-auto animate-fade-in-up delay-200">
                    Explore our full range of rare specimens, from architectural giants to delicate textures. Each plant is hand-selected for its vitality and form.
                </p>
            </section>

            {/* Premium Toolbar */}
            <div className="sticky top-20 z-40 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-black/5 dark:border-white/10 mb-16">
                <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
                    <span className="text-xs font-bold uppercase tracking-widest opacity-60">{allProducts.length} Specimens</span>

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
            </div>

            <section className="px-6 lg:px-20 pb-24 max-w-[1440px] mx-auto">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
                    {allProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </section>
            <Footer />
        </main>
    );
}
