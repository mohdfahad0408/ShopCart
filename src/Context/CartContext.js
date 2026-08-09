import { createContext, useContext } from "react";




export const CartContext = createContext({
    data: [],
    cart: [],
    cartCount: 0,
    cartTotalPrice: 0,
    addToCart: (prod) => { },
    removeItem: (prodId, removeAll) => { },
    clearCart: () => { },
});


export const useCart = () => {
    return useContext(CartContext);
}

export const CartProvider = CartContext.Provider