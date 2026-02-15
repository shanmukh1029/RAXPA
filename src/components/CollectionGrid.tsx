import Link from "next/link";
import Image from "next/image";

export default function CollectionGrid() {
    return (
        <section className="px-6 lg:px-20 py-32 max-w-[1440px] mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
                <div className="max-w-xl">
                    <h2 className="text-4xl md:text-5xl font-display mb-6 leading-none">
                        Seasonal <br /> Curations
                    </h2>
                </div>
                <Link
                    href="/shop"
                    className="text-xs font-bold uppercase tracking-[0.2em] border-b border-gray-300 pb-1 hover:border-black transition-all duration-300"
                >
                    View All Collections
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-16">
                <Link
                    href="/collection/indoor"
                    className="md:col-span-8 group cursor-pointer block"
                >
                    <div className="aspect-[16/10] overflow-hidden mb-6 relative grayscale-[20%] group-hover:grayscale-0 transition-all duration-700">
                        <Image
                            alt="Collection of lush indoor floor plants"
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBO7oHu2b97WM8uzgAZB4LZeA19x3uHmareW4fUfnauRecUaUaT3XobCJiNB92y97PT2ihImhJhXq5oPmgAU8j6K7B9KDkjT8EbGnbzV3G-WD11Gj9-OuVd36SFqHoFIVO_fBSK1gYc9I6jiNvERwAq4R90BipX5TQ_eT15d_j7biew_ZsZvGB8xRx3sfpm1VewVjO0RGYEPYn9Nni4recjqPbxuqxo7OFxgh7pVwEjcuRTyC4vu_y49624bU8eMDsTz8kkSGJx1NQm"
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-[1.2s] ease-in-out"
                        />
                    </div>
                    <div className="flex justify-between items-start">
                        <div>
                            <h3 className="text-3xl font-display mb-1 font-medium">
                                Architectural Indoor
                            </h3>
                            <p className="opacity-50 text-sm font-serif italic">
                                Statement pieces for the modern interior
                            </p>
                        </div>
                        <span className="text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0 transform">
                            Explore
                        </span>
                    </div>
                </Link>

                <Link
                    href="/collection/outdoor"
                    className="md:col-span-4 group cursor-pointer block md:mt-24"
                >
                    <div className="aspect-[3/4] overflow-hidden mb-6 relative grayscale-[20%] group-hover:grayscale-0 transition-all duration-700">
                        <Image
                            alt="Zen garden style outdoor plants"
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCuifgu1u1OL4qiEQJoqnry4-pwrwVHlNqvXZYBMnwYxbNM3OvxzwF0ibIA5wS-L-YWjhsbLbfJryrX_wal9lRYX9osLLcfsuMLu_UsVpkSwl8K9FWUKR3j_R9CKeBitgwsLim8XucZvz1yBzsMOfrIt_uZwqbwa7RbD1yGTwsq1htolcz6hX_18pBS1OOtefEpdkfLueX0s2tre4vwP8flokK4IuZAldBWDLUZGMagxtFTWKA5wkZ0VMEyW-2_angrFaNhr-Qm0bFx"
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-[1.2s] ease-in-out"
                        />
                    </div>
                    <div className="flex justify-between items-start">
                        <div>
                            <h3 className="text-2xl font-display mb-1 font-medium">
                                Hardy Outdoor
                            </h3>
                            <p className="opacity-50 text-sm font-serif italic">
                                Resilient species
                            </p>
                        </div>
                    </div>
                </Link>

                <div className="md:col-span-12 grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                    <Link href="/collection/desert" className="group cursor-pointer block">
                        <div className="aspect-square overflow-hidden mb-4 relative grayscale-[20%] group-hover:grayscale-0 transition-all duration-700">
                            <Image
                                alt="Succulent and cactus collection"
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCrQ-5CuvE9Tm_eVIPqulE8WtvVxNp-RIF2vM5FuSgCladQKgdJuLV5RoRinXBd4dC38DToejbpb44UPsaY44nym7-nex5WuYHT50cOxMx7GjhfaQsy2Lx4yEMg6RXaJUwCf-zxz3oOcFnPrswKrXkxqwOCRa2ngduXnpycMXMo_Ych1bXUlO3tqDo-WDEHrRd8fczLXvUaUrLKC4QMuKCMYkB3HcpKil2d9nPaK8M-AkVs_ZCCJ1dV3OedkqLLge3xZBCd2XaFgGXn"
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-[1.2s] ease-in-out"
                            />
                        </div>
                        <h3 className="text-xl font-display">Desert Gems</h3>
                    </Link>

                    <Link href="/collection/textures" className="group cursor-pointer block">
                        <div className="aspect-square overflow-hidden mb-4 relative grayscale-[20%] group-hover:grayscale-0 transition-all duration-700">
                            <Image
                                alt="Detailed texture of a plant leaf"
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC357xnyd0eLP2eQkwBNnqnrkLP8uaiPY-bGwOHNKHh4oqjQx8LKg4m0IiDGf8LhZtoWQKAlK_2z_nzQDAep_87RThkL7PY01E73D1430nJ_uelyjuiBXeVAHIuS7onHhYF5oJaqvJsbEeeh9vXyZe7aQVnf7i7wSi-Cbcsqi7tkA4dyyq5DJiI_UiacwsfpPNSdtZAbHid_bPRxvGoAPMJPE8yiz8HW0Recge7tP0AVj9GmUAIIAPhIOCj0rnqd8_LHOp7p2hsIMR6"
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-[1.2s] ease-in-out"
                            />
                        </div>
                        <h3 className="text-xl font-display">Botanic Textures</h3>
                    </Link>

                    <Link href="/collection/vines" className="group cursor-pointer block">
                        <div className="aspect-square overflow-hidden mb-4 relative grayscale-[20%] group-hover:grayscale-0 transition-all duration-700">
                            <Image
                                alt="Hanging vines and pothos"
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDn0Fo7iN3SKiRke_1628yMgXmGmnYRltv4TjhKV9cJVN7gxxNhRXjL3Wthh8uUvfH0lmtXOAFfpcQf06Ttdq4XMXXH1xR14FA5cPiGImHlPiUzZyb4T9luLrhe7alZkr5nw4GIRk4NqSbDmKBrME9yY5s4brah9D2u7FZHLpJ_9Wbe9rndu8D4ViHz5fVg8beyfG3X6C_Q4encBxpOUp0WetBkwoV0EHO-nk0fIPfbT40LXUPrIHa9tBD78zjklwjPm0OrPENmWLWg"
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-[1.2s] ease-in-out"
                            />
                        </div>
                        <h3 className="text-xl font-display">Trailing Vines</h3>
                    </Link>
                </div>
            </div>
        </section>
    );
}
