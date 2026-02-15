import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-primary text-petal-white rounded-t-[3rem] lg:rounded-t-[5rem] relative overflow-hidden mt-12">
            <div className="px-6 lg:px-20 py-32">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-white/5 rounded-full blur-[120px] pointer-events-none"></div>
                <div className="max-w-7xl mx-auto flex flex-col items-center relative z-10 text-center">
                    <span className="material-symbols-outlined text-petal-white/80 text-6xl mb-10 animate-hover-shiver">
                        spa
                    </span>
                    <h2 className="text-4xl md:text-6xl font-display leading-tight mb-8 max-w-4xl mx-auto">
                        Join our community of botanical enthusiasts
                    </h2>
                    <p className="text-xl opacity-70 font-serif italic mb-16 max-w-2xl mx-auto font-light">
                        Receive a bi-weekly care guide, expert tips, and early access to our
                        rarest arrivals directly to your inbox.
                    </p>
                    <form className="w-full max-w-xl mx-auto flex flex-col sm:flex-row gap-4 mb-24">
                        <div className="relative flex-1">
                            <input
                                className="w-full bg-white/5 border border-white/10 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary text-white py-5 px-8 transition-all duration-300 hover:bg-white/10 placeholder:text-white/30 text-lg"
                                placeholder="Email Address"
                                type="email"
                            />
                        </div>
                        <button className="btn-primary w-full sm:w-auto px-12 py-5 text-sm shadow-2xl hover:translate-y-[-2px]">
                            Subscribe
                        </button>
                    </form>
                    <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-20"></div>
                    <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-12 text-left">
                        <div className="flex flex-col gap-6">
                            <h4 className="text-sm font-bold tracking-[0.2em] uppercase text-petal-white/60 mb-2">
                                Explore
                            </h4>
                            <Link
                                className="hover:text-white transition-colors duration-300 hover:translate-x-1 inline-block opacity-70 hover:opacity-100"
                                href="/shop"
                            >
                                Shop All Plants
                            </Link>
                            <Link
                                className="hover:text-white transition-colors duration-300 hover:translate-x-1 inline-block opacity-70 hover:opacity-100"
                                href="#"
                            >
                                New Arrivals
                            </Link>
                            <Link
                                className="hover:text-white transition-colors duration-300 hover:translate-x-1 inline-block opacity-70 hover:opacity-100"
                                href="#"
                            >
                                Rare Finds
                            </Link>
                            <Link
                                className="hover:text-white transition-colors duration-300 hover:translate-x-1 inline-block opacity-70 hover:opacity-100"
                                href="#"
                            >
                                Accessories
                            </Link>
                        </div>
                        <div className="flex flex-col gap-6">
                            <h4 className="text-sm font-bold tracking-[0.2em] uppercase text-petal-white/60 mb-2">
                                Company
                            </h4>
                            <Link
                                className="hover:text-white transition-colors duration-300 hover:translate-x-1 inline-block opacity-70 hover:opacity-100"
                                href="#"
                            >
                                Our Story
                            </Link>
                            <Link
                                className="hover:text-white transition-colors duration-300 hover:translate-x-1 inline-block opacity-70 hover:opacity-100"
                                href="#"
                            >
                                Sustainability
                            </Link>
                            <Link
                                className="hover:text-white transition-colors duration-300 hover:translate-x-1 inline-block opacity-70 hover:opacity-100"
                                href="#"
                            >
                                Careers
                            </Link>
                            <Link
                                className="hover:text-white transition-colors duration-300 hover:translate-x-1 inline-block opacity-70 hover:opacity-100"
                                href="#"
                            >
                                Journal
                            </Link>
                        </div>
                        <div className="flex flex-col gap-6">
                            <h4 className="text-sm font-bold tracking-[0.2em] uppercase text-petal-white/60 mb-2">
                                Support
                            </h4>
                            <Link
                                className="hover:text-white transition-colors duration-300 hover:translate-x-1 inline-block opacity-70 hover:opacity-100"
                                href="/#services"
                            >
                                Care Guides
                            </Link>
                            <Link
                                className="hover:text-white transition-colors duration-300 hover:translate-x-1 inline-block opacity-70 hover:opacity-100"
                                href="/#faq"
                            >
                                Shipping & Returns
                            </Link>
                            <Link
                                className="hover:text-white transition-colors duration-300 hover:translate-x-1 inline-block opacity-70 hover:opacity-100"
                                href="/#faq"
                            >
                                FAQ
                            </Link>
                            <Link
                                className="hover:text-white transition-colors duration-300 hover:translate-x-1 inline-block opacity-70 hover:opacity-100"
                                href="/#services"
                            >
                                Contact Us
                            </Link>
                        </div>
                        <div className="flex flex-col gap-6">
                            <h4 className="text-sm font-bold tracking-[0.2em] uppercase text-petal-white/60 mb-2">
                                Social
                            </h4>
                            <a
                                className="hover:text-white transition-colors duration-300 hover:translate-x-1 inline-block opacity-70 hover:opacity-100"
                                href="#"
                            >
                                Instagram
                            </a>
                            <a
                                className="hover:text-white transition-colors duration-300 hover:translate-x-1 inline-block opacity-70 hover:opacity-100"
                                href="#"
                            >
                                Pinterest
                            </a>
                            <a
                                className="hover:text-white transition-colors duration-300 hover:translate-x-1 inline-block opacity-70 hover:opacity-100"
                                href="#"
                            >
                                Twitter
                            </a>
                            <a
                                className="hover:text-white transition-colors duration-300 hover:translate-x-1 inline-block opacity-70 hover:opacity-100"
                                href="#"
                            >
                                LinkedIn
                            </a>
                        </div>
                    </div>
                    <div className="mt-24 pt-8 border-t border-white/10 w-full flex flex-col md:flex-row justify-between items-center gap-6 opacity-40 text-[11px] font-bold tracking-[0.2em] uppercase">
                        <p>© 2024 Verdant Luxury Nursery. All rights reserved.</p>
                        <div className="flex gap-8">
                            <span className="hover:text-white transition-colors cursor-default">
                                New York
                            </span>
                            <span className="hover:text-white transition-colors cursor-default">
                                London
                            </span>
                            <span className="hover:text-white transition-colors cursor-default">
                                Tokyo
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
