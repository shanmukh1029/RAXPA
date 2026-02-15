"use client";

import Image from "next/image";
import Link from "next/link";
import { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";

export default function ProductCard({ product }: { product: Product }) {
    const { addToCart } = useCart();

    return (
        <Link href={`/product/${product.id}`} className="group cursor-pointer block">
            <div className="aspect-[4/5] overflow-hidden rounded-sm shadow-md mb-4 relative transition-all duration-500 group-hover:shadow-xl group-hover:shadow-black/10">
                <Image
                    alt={product.name}
                    src={product.image}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-[0.8s] ease-[cubic-bezier(0.16,1,0.3,1)]"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                    {product.tag && (
                        <span className="bg-white/90 text-jet-black px-3 py-1 text-[10px] font-bold uppercase tracking-widest backdrop-blur-sm">
                            {product.tag}
                        </span>
                    )}
                </div>
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        e.preventDefault();
                        addToCart(product);
                    }}
                    className="absolute bottom-0 left-0 w-full bg-white/90 backdrop-blur-md text-jet-black py-4 uppercase text-xs font-bold tracking-widest flex items-center justify-center gap-2 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.85,0,0.15,1)] hover:bg-jet-black hover:text-white z-10"
                    aria-label="Add to cart"
                >
                    Add to Cart
                </button>
            </div>
            <h3 className="text-xl font-display font-medium leading-tight mb-1 group-hover:text-primary transition-colors">
                {product.name}
            </h3>
            <p className="text-xs uppercase tracking-widest opacity-60 font-sans mb-2 line-clamp-1">{product.description}</p>
            <p className="font-sans font-light text-lg">{product.price}</p>
        </Link>
    );
}
