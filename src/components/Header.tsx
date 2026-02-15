"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useState } from "react";

export default function Header() {
    const { openDrawer, cartCount } = useCart();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <header className="fixed top-0 z-50 w-full bg-petal-white/95 dark:bg-black/95 backdrop-blur-sm transition-all duration-300 border-b border-jet-black/5">
            <div className="max-w-[1440px] mx-auto flex items-center justify-between px-6 lg:px-20 py-6 text-jet-black dark:text-white">
                <Link className="flex items-center gap-2 group z-50" href="/">
                    <span className="text-2xl font-display font-medium tracking-tight">
                        VEDANTA
                    </span>
                </Link>

                <nav className="hidden md:flex items-center gap-12 absolute left-1/2 -translate-x-1/2">
                    <Link
                        className="text-xs font-medium uppercase tracking-[0.2em] hover:opacity-50 transition-opacity duration-300"
                        href="/shop"
                    >
                        Shop
                    </Link>
                    <Link
                        className="text-xs font-medium uppercase tracking-[0.2em] hover:opacity-50 transition-opacity duration-300"
                        href="#"
                    >
                        Collections
                    </Link>
                    <Link
                        className="text-xs font-medium uppercase tracking-[0.2em] hover:opacity-50 transition-opacity duration-300"
                        href="/#services"
                    >
                        Journal
                    </Link>
                </nav>

                <div className="flex items-center gap-8">
                    <button className="hidden sm:flex items-center gap-2 hover:opacity-50 transition-opacity duration-300 group">
                        <span className="material-symbols-outlined text-[20px]">
                            search
                        </span>
                    </button>

                    <button
                        onClick={openDrawer}
                        className="flex items-center gap-2 hover:opacity-50 transition-opacity duration-300"
                    >
                        <span className="text-xs font-medium uppercase tracking-widest hidden sm:block">Cart</span>
                        <span className="material-symbols-outlined text-[20px]">
                            shopping_bag
                        </span>
                        {cartCount > 0 && (
                            <span className="text-[10px] font-bold">
                                ({cartCount})
                            </span>
                        )}
                    </button>

                    <button
                        className="md:hidden material-symbols-outlined text-[24px]"
                        onClick={() => setIsMobileMenuOpen(true)}
                    >
                        menu
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <div
                id="mobile-menu"
                className={`fixed inset-0 z-[60] bg-white/95 backdrop-blur-xl transform transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] flex flex-col justify-center items-center ${isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
                    }`}
            >
                <button
                    id="close-menu"
                    className="absolute top-6 right-6 p-2 rounded-full hover:bg-black/5 transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                >
                    <span className="material-symbols-outlined text-3xl">close</span>
                </button>
                <nav className="flex flex-col gap-8 text-center">
                    <Link
                        className="text-3xl font-display font-medium hover:text-primary transition-colors duration-300"
                        href="/shop"
                        onClick={() => setIsMobileMenuOpen(false)}
                    >
                        Shop
                    </Link>
                    <Link
                        className="text-3xl font-display font-medium hover:text-primary transition-colors duration-300"
                        href="#"
                        onClick={() => setIsMobileMenuOpen(false)}
                    >
                        Collections
                    </Link>
                    <Link
                        className="text-3xl font-display font-medium hover:text-primary transition-colors duration-300"
                        href="/#services"
                        onClick={() => setIsMobileMenuOpen(false)}
                    >
                        Journal
                    </Link>
                    <Link
                        className="text-3xl font-display font-medium hover:text-primary transition-colors duration-300"
                        href="/#testimonials"
                        onClick={() => setIsMobileMenuOpen(false)}
                    >
                        Stories
                    </Link>
                    <div className="w-12 h-px bg-black/10 mx-auto my-4"></div>
                    <Link
                        className="text-xl font-serif italic opacity-60 hover:opacity-100 transition-opacity"
                        href="/collection/indoor"
                        onClick={() => setIsMobileMenuOpen(false)}
                    >
                        Indoor
                    </Link>
                    <Link
                        className="text-xl font-serif italic opacity-60 hover:opacity-100 transition-opacity"
                        href="/collection/outdoor"
                        onClick={() => setIsMobileMenuOpen(false)}
                    >
                        Outdoor
                    </Link>
                </nav>
            </div>
        </header>
    );
}
