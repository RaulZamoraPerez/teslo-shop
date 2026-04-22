"use client";
import { QuantitySelector, SizeSelector } from "@/components";
import { CartProdut, Product, Size } from "@/interfaces";
import { useCartStore } from "@/store";

import React, { useState } from "react";


interface Props{
    product: Product
}
export const AddToCard = ({ product }: Props) => {

    const addProductToCart = useCartStore(state=> state.addProductToCart);
    const [size, setSize] = useState<Size|undefined>();
    const [quantity, setQuantity] = useState<number>(1);
    const [posted, setPosted] = useState(false);


    const addToCart = ()=>{
      setPosted(true);
      if(!size) return; //no hay talla seleccionada
     
      const cartProduct: CartProdut = {
        id: product.slug,
        image: product.images[0],
        price: product.price,
        quantity,
        size,
        slug: product.slug,
        title: product.title
      }
        addProductToCart(cartProduct)
        setPosted(false); // resetear el estado de posted
        setQuantity(1);
        setSize(undefined);

    }

  return (
    <>
     {
      posted  && ! size &&(
          <span className="mt-2 text-red-500 fade-in">
        debe seleccionar una talla
      </span>
      )
     }
      
      {/**selector de tallas */}
      <SizeSelector
        selectedSize={size}
        availableSizes={product.sizes}
        onSizeChanged={setSize}
      />

      {/**selector de cantidad */}
      <QuantitySelector 
        quantity={quantity}
        onQuantityChanged={setQuantity}

      />

      {/**boton agregar al carrito */}
      <button 
        className="btn-primary  my-5"
        onClick={ addToCart}
        >Agrgear al carrito</button>
    </>
  );
};
