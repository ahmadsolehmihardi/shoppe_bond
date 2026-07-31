/* eslint-disable react-refresh/only-export-components */
import { createContext, useState } from "react";

export const CardContext = createContext()

const CardProvider = ({children})=>{
    const [cart, setCart] = useState([]);

    const addCard = (product) => {
        setCart((prevCart) => {
            const item = prevCart.find((cartItem) => cartItem.id === product.id);

            if (item) {
                return prevCart.map((cartItem) =>
                    cartItem.id === product.id
                        ? { ...cartItem, amount: cartItem.amount + 1 }
                        : cartItem
                );
            }

            return [...prevCart, { ...product, amount: 1 }];
        });
    };

    const decreaseCard = (id) => {
        setCart((prevCart) =>
            prevCart
                .map((item) =>
                    item.id === id ? { ...item, amount: item.amount - 1 } : item
                )
                .filter((item) => item.amount > 0)
        );
    };

    const totalItems = cart.reduce((total, item) => total + item.amount, 0);
    const totalPrice = cart.reduce((total, item) => total + item.price * item.amount, 0);
    
    return(
        <CardContext.Provider value={{cart, addCard, decreaseCard, totalItems, totalPrice}}>
            {children}
        </CardContext.Provider>
    )
}

export default CardProvider;
