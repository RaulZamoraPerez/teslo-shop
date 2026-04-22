import { CartProdut } from "@/interfaces";
import { create } from "zustand";
import { persist } from "zustand/middleware";


interface State {
    cart: CartProdut[];
    getTotalItems: () => number;
    addProductToCart: (product: CartProdut) => void;



}


export const useCartStore = create<State>()(

    persist(
        ((set, get) => ({
            cart: [],
            getTotalItems: () => {
                 const { cart } = get()
                 return cart.reduce((total, item) => total + item.quantity, 0);
            },
            addProductToCart: (product: CartProdut) => {

                const { cart } = get();

                //revisar si el producto ya existe en el carrito con la talla seleccionada

                const productInCart = cart.some(item => item.id === product.id && item.size === product.size);

                if (!productInCart) {
                    //no existe el producto
                    set({
                        cart: [...cart, product]
                    })
                    return
                }

                //el producto ya existe, actualizar la cantidad
                const updatedCart = cart.map(item => {
                    if (item.id === product.id && item.size === product.size) {
                        return {
                            ...item,
                            quantity: item.quantity + product.quantity
                        }
                    }
                    return item;
                })
                set({ cart: updatedCart })
            }

        }))
        ,
        {
            name: 'shop-cart', //nombre del storage
          
        }
    )



)