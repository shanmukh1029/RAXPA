import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { allProducts, collectionsData } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import Footer from "@/components/Footer";

export function generateStaticParams() {
    return allProducts.map((product) => ({
        id: product.id,
    }));
}

export default async function ProductPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const product = allProducts.find((p) => p.id === id);

    if (!product) {
        return notFound();
    }

    // Find related products (same category, excluding current)
    const relatedProducts = allProducts
        .filter((p) => p.category === product.category && p.id !== product.id)
        .slice(0, 3);

    return (
        <main className="min-h-screen bg-background-light dark:bg-background-dark pt-24 pb-20">
            <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
                {/* Breadcrumb - purely consistent visuals */}
                <nav className="flex items-center text-xs uppercase tracking-widest opacity-60 mb-12 space-x-2">
                    <Link href="/" className="hover:text-primary transition-colors">
                        Home
                    </Link>
                    <span>/</span>
                    <Link href="/shop" className="hover:text-primary transition-colors">
                        Shop
                    </Link>
                    <span>/</span>
                    <span className="text-primary font-medium">{product.name}</span>
                </nav>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start">
                    {/* Product Image Section */}
                    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-neutral-100 dark:bg-neutral-900 shadow-xl">
                        <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            className="object-cover"
                            priority
                            sizes="(max-width: 768px) 100vw, 50vw"
                        />
                    </div>

                    {/* Product Details Section */}
                    <div className="lg:sticky lg:top-32 flex flex-col h-full justify-center">
                        {product.tag && (
                            <span className="inline-block bg-primary/10 text-primary px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] mb-6 w-fit rounded-sm">
                                {product.tag}
                            </span>
                        )}

                        <h1 className="text-4xl md:text-6xl font-display font-light leading-[1.1] mb-4 text-balance">
                            {product.name}
                        </h1>

                        <p className="text-2xl font-sans font-light opacity-80 mb-8 border-b border-neutral-200 dark:border-neutral-800 pb-8">
                            {product.price}
                        </p>

                        <div className="prose prose-lg dark:prose-invert font-sans font-light text-neutral-600 dark:text-neutral-300 mb-10 leading-relaxed max-w-none">
                            <p>{product.description}</p>
                            <p>
                                This specimen has been selected for its exceptional form and vitality.
                                Perfect for adding a touch of {product.category === 'outdoor' ? 'natural grandeur' : 'organic elegance'} to your curated space.
                            </p>
                        </div>

                        {/* Simulated Add to Cart - In a real app this would hook to context */}
                        <button className="w-full bg-jet-black dark:bg-white text-white dark:text-jet-black py-4 px-8 text-sm uppercase tracking-widest hover:bg-primary hover:text-white dark:hover:bg-primary transition-all duration-300 flex items-center justify-center gap-3 group mb-12">
                            <span>Add to Collection</span>
                            <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">arrow_forward</span>
                        </button>

                        {/* Additional Info Accordions (Simulated Visuals) */}
                        <div className="border-t border-neutral-200 dark:border-neutral-800">
                            <div className="py-4 flex justify-between items-center cursor-pointer group">
                                <span className="text-xs uppercase tracking-widest font-medium">Care Instructions</span>
                                <span className="material-symbols-outlined text-sm opacity-50 group-hover:rotate-45 transition-transform">add</span>
                            </div>
                            <div className="py-4 border-t border-neutral-200 dark:border-neutral-800 flex justify-between items-center cursor-pointer group">
                                <span className="text-xs uppercase tracking-widest font-medium">Shipping & Returns</span>
                                <span className="material-symbols-outlined text-sm opacity-50 group-hover:rotate-45 transition-transform">add</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Related Products */}
                {relatedProducts.length > 0 && (
                    <section className="mt-32 border-t border-neutral-200 dark:border-neutral-800 pt-20">
                        <div className="flex items-center justify-between mb-12">
                            <h2 className="text-3xl font-display">Curated For You</h2>
                            <Link href="/shop" className="text-xs uppercase tracking-widest border-b border-black dark:border-white pb-1 hover:text-primary hover:border-primary transition-colors">
                                View All
                            </Link>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                            {relatedProducts.map(p => (
                                <ProductCard key={p.id} product={p} />
                            ))}
                        </div>
                    </section>
                )}
            </div>
            <Footer />
        </main>
    );
}
