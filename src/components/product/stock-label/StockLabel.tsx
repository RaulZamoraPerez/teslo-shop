"use client";
import { getStockBySlug } from "@/actions";
import { titleFont } from "@/config/fonts";
import React, { useEffect, useState } from "react";

interface Props {
  slug: string;
}
export default function StockLabel({ slug }: Props) {
  const [stock, setStock] = useState(0);
  const [isloading, setIsLoading] = useState(true);

  useEffect(() => {
    getStock();
  }, []);

  const getStock = async () => {
    const inStock = await getStockBySlug(slug);
    setStock(inStock);
    setIsLoading(false);
  };

  return (
    <>
      {isloading ? (
        <h1
          className={` ${titleFont.className} antialiased font-bold text-lg animate-pulse bg-gray-300`}
        >
          &nbsp;
        </h1>
      ) : (
        <h1
          className={` ${titleFont.className} antialiased font-bold text-lg `}
        >
          Stock: {stock}
        </h1>
      )}
    </>
  );
}
