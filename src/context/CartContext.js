import React, { createContext, useState, useContext } from 'react';

const CartContext = createContext();

export const useCart = () => {
    return useContext(CartContext);
};

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);

    const addToCart = (product) => {
        setCartItems((prevItems) => [...prevItems, product]);
    };

    const removeFromCart = (productId) => {
        setCartItems((prevItems) => prevItems.filter(item => item.id !== productId));
    };

    const getCartItemCount = () => {
        return cartItems.length;
    };

    return (
        <CartContext.Provider value={{ addToCart, removeFromCart, cartItems, getCartItemCount }}>
            {children}
        </CartContext.Provider>
    );
};
