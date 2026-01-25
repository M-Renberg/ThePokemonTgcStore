import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import type { PokemonData } from "../PokemonCards/PokemonData";

export interface CartItem {
    pokemon: PokemonData;
    quantity: number;
}

interface cartContextType {
    cart: CartItem[];
    addToCart: (pokemon: PokemonData) => void;
    removeFromCart: (pokemonId: string) => void;
    clearCart: () => void;
    totalPrice: number;
    cartCount: number;
}

const CartContext = createContext<cartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
    const [cart, setCart] = useState<CartItem[]>(() => {
        const savedCart = localStorage.getItem('pokemon-cart');
        return savedCart ? JSON.parse(savedCart) : [];
    });

    useEffect(() => {
        localStorage.setItem('pokemon-cart', JSON.stringify(cart));
    }, [cart]);

    const addToCart = (pokemon: PokemonData) => {
        setCart((prevCart) => {
            const existingItem = prevCart.find(item => item.pokemon.id === pokemon.id);
            if (existingItem) {
                return prevCart.map(item =>
                    item.pokemon.id === pokemon.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            } else {
                return [...prevCart, { pokemon, quantity: 1 }];
            }
        });
    };

    const removeFromCart = (pokemonId: string) => {
        setCart(prevCart => prevCart.filter(item => item.pokemon.id !== pokemonId));
    }
    const clearCart = () => setCart([]);

    const totalPrice = cart.reduce((total, item) => total + (item.pokemon.price * item.quantity), 0);

    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

    return (
        <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, totalPrice, cartCount }}>
            {children}
        </CartContext.Provider>
    )
}

export function useCart() {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('Error')
    }
    return context
}