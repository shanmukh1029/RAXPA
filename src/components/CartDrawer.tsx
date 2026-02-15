"use client";

import { useCart } from "@/context/CartContext";
import { useEffect, useState } from "react";

export default function CartDrawer() {
    const {
        cart,
        isDrawerOpen,
        closeDrawer,
        removeFromCart,
        updateQuantity,
        cartTotal,
        clearCart,
    } = useCart();

    const [view, setView] = useState<'cart' | 'shipping'>('cart');
    const [shippingDetails, setShippingDetails] = useState({
        email: '',
        name: '',
        address: '',
        city: '',
        zip: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Reset view when drawer closes
    useEffect(() => {
        if (!isDrawerOpen) {
            // slightly delay reset so it doesn't jump while closing
            const timer = setTimeout(() => setView('cart'), 500);
            return () => clearTimeout(timer);
        }
    }, [isDrawerOpen]);

    // Prevent body scroll when drawer is open
    useEffect(() => {
        if (isDrawerOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => {
            document.body.style.overflow = "";
        };
    }, [isDrawerOpen]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setShippingDetails((prev) => ({ ...prev, [name]: value }));
    };

    const handlePlaceOrder = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1500));

        console.log("Order Placed!", { cart, shippingDetails, total: cartTotal });

        // Success feedback (could be a toast, but for now just console and clear)
        alert(`Order confirmed! Thank you, ${shippingDetails.name}.`);
        clearCart();
        setIsSubmitting(false);
        closeDrawer();
    };

    return (
        <div
            className={`fixed inset-0 z-[100] transition-visibility duration-500 ${isDrawerOpen ? "visible" : "invisible"
                }`}
        >
            {/* Overlay */}
            <div
                className={`absolute inset-0 bg-black/20 backdrop-blur-sm transition-opacity duration-500 ${isDrawerOpen ? "opacity-100" : "opacity-0"
                    }`}
                onClick={closeDrawer}
            />

            {/* Drawer */}
            <div
                className={`absolute top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl transform transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] flex flex-col ${isDrawerOpen ? "translate-x-0" : "translate-x-full"
                    }`}
            >
                <div className="p-6 border-b border-black/5 flex items-center justify-between bg-white z-10">
                    <div className="flex items-center gap-3">
                        {view === 'shipping' && (
                            <button
                                onClick={() => setView('cart')}
                                className="p-2 hover:bg-black/5 rounded-full transition-colors -ml-2"
                            >
                                <span className="material-symbols-outlined text-sm">arrow_back</span>
                            </button>
                        )}
                        <h2 className="font-display text-xl font-bold">
                            {view === 'cart' ? 'Shopping Cart' : 'Shipping Details'}
                        </h2>
                    </div>
                    <button
                        onClick={closeDrawer}
                        className="p-2 hover:bg-black/5 rounded-full transition-colors"
                    >
                        <span className="material-symbols-outlined">close</span>
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-6">
                    {view === 'cart' ? (
                        <>
                            {cart.length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center text-center opacity-40">
                                    <span className="material-symbols-outlined text-6xl mb-4">
                                        shopping_bag
                                    </span>
                                    <p className="font-serif italic text-lg">Your cart is empty</p>
                                </div>
                            ) : (
                                <div className="space-y-6">
                                    {cart.map((item) => (
                                        <div
                                            key={item.id}
                                            className="flex gap-4 py-4 border-b border-black/5 last:border-0"
                                        >
                                            <div className="h-20 w-20 bg-gray-100 rounded-lg overflow-hidden shrink-0">
                                                <img
                                                    src={item.image}
                                                    alt={item.name}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                            <div className="flex-1 flex flex-col justify-between">
                                                <div>
                                                    <div className="flex justify-between items-start mb-1">
                                                        <h4 className="font-display font-medium text-sm pr-4">
                                                            {item.name}
                                                        </h4>
                                                        <button
                                                            onClick={() => removeFromCart(item.id)}
                                                            className="text-xs opacity-50 hover:text-red-500 hover:opacity-100 transition-colors"
                                                        >
                                                            <span className="material-symbols-outlined text-sm">
                                                                close
                                                            </span>
                                                        </button>
                                                    </div>
                                                    <p className="text-xs opacity-60 font-serif italic">
                                                        ${item.price}
                                                    </p>
                                                </div>
                                                <div className="flex items-center justify-between mt-2">
                                                    <div className="flex items-center gap-3 border border-black/10 rounded-full px-2 py-1">
                                                        <button
                                                            onClick={() => updateQuantity(item.id, -1)}
                                                            className="h-4 w-4 flex items-center justify-center hover:bg-black/5 rounded-full transition-colors"
                                                        >
                                                            -
                                                        </button>
                                                        <span className="text-xs font-medium w-4 text-center">
                                                            {item.quantity}
                                                        </span>
                                                        <button
                                                            onClick={() => updateQuantity(item.id, 1)}
                                                            className="h-4 w-4 flex items-center justify-center hover:bg-black/5 rounded-full transition-colors"
                                                        >
                                                            +
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </>
                    ) : (
                        <form id="shipping-form" onSubmit={handlePlaceOrder} className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
                            <div className="space-y-1">
                                <label className="text-xs font-bold uppercase tracking-wider opacity-60">Email</label>
                                <input
                                    required
                                    type="email"
                                    name="email"
                                    value={shippingDetails.email}
                                    onChange={handleInputChange}
                                    className="w-full border border-black/10 rounded-lg px-4 py-3 focus:outline-none focus:border-jet-black transition-colors bg-gray-50/50"
                                    placeholder="johndoe@example.com"
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-bold uppercase tracking-wider opacity-60">Full Name</label>
                                <input
                                    required
                                    type="text"
                                    name="name"
                                    value={shippingDetails.name}
                                    onChange={handleInputChange}
                                    className="w-full border border-black/10 rounded-lg px-4 py-3 focus:outline-none focus:border-jet-black transition-colors bg-gray-50/50"
                                    placeholder="John Doe"
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-bold uppercase tracking-wider opacity-60">Address</label>
                                <input
                                    required
                                    type="text"
                                    name="address"
                                    value={shippingDetails.address}
                                    onChange={handleInputChange}
                                    className="w-full border border-black/10 rounded-lg px-4 py-3 focus:outline-none focus:border-jet-black transition-colors bg-gray-50/50"
                                    placeholder="123 Green St"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label className="text-xs font-bold uppercase tracking-wider opacity-60">City</label>
                                    <input
                                        required
                                        type="text"
                                        name="city"
                                        value={shippingDetails.city}
                                        onChange={handleInputChange}
                                        className="w-full border border-black/10 rounded-lg px-4 py-3 focus:outline-none focus:border-jet-black transition-colors bg-gray-50/50"
                                        placeholder="New York"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-bold uppercase tracking-wider opacity-60">Zip / Postal</label>
                                    <input
                                        required
                                        type="text"
                                        name="zip"
                                        value={shippingDetails.zip}
                                        onChange={handleInputChange}
                                        className="w-full border border-black/10 rounded-lg px-4 py-3 focus:outline-none focus:border-jet-black transition-colors bg-gray-50/50"
                                        placeholder="10001"
                                    />
                                </div>
                            </div>

                            <div className="pt-6 border-t border-black/5 mt-6">
                                <div className="flex justify-between items-center mb-2">
                                    <span className="text-sm opacity-60">Items Total</span>
                                    <span className="font-medium">${cartTotal.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between items-center mb-2">
                                    <span className="text-sm opacity-60">Shipping</span>
                                    <span className="font-medium">Free</span>
                                </div>
                                <div className="flex justify-between items-center pt-4 border-t border-black/5 mt-4">
                                    <span className="font-bold text-lg">Total</span>
                                    <span className="font-display font-bold text-xl">${cartTotal.toFixed(2)}</span>
                                </div>
                            </div>
                        </form>
                    )}
                </div>

                {cart.length > 0 && (
                    <div className="p-6 border-t border-black/5 bg-gray-50 z-10">
                        {view === 'cart' ? (
                            <>
                                <div className="flex justify-between items-center mb-4">
                                    <span className="text-sm font-bold uppercase tracking-widest opacity-60">
                                        Subtotal
                                    </span>
                                    <span className="font-display font-bold text-xl">
                                        ${cartTotal.toFixed(2)}
                                    </span>
                                </div>
                                <p className="text-xs text-center opacity-50 mb-4">
                                    Shipping and taxes calculated at checkout.
                                </p>
                                <button
                                    onClick={() => setView('shipping')}
                                    className="w-full bg-jet-black text-white py-4 rounded-xl font-bold hover:bg-primary transition-colors duration-300"
                                >
                                    Proceed to Shipping
                                </button>
                            </>
                        ) : (
                            <button
                                form="shipping-form"
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full bg-jet-black text-white py-4 rounded-xl font-bold hover:bg-primary transition-colors duration-300 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                            >
                                {isSubmitting ? (
                                    <>
                                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                                        Processing...
                                    </>
                                ) : (
                                    'Place Order'
                                )}
                            </button>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
