export const revalidate = 60; //60 segundos


import { getPaginatedProductsWithImages } from '@/actions';
import { Pagination, Title, ProductGrid} from '@/components';
import { Gender } from '@prisma/client';




import { redirect } from 'next/navigation';

import React from 'react';
;




interface Props {
  params: Promise<{
    gender: string;
  }>,
  searchParams: Promise< {
    page?: string
  }>
}

export default async function Page({ params, searchParams }: Props) {
  const { gender } = await params;
     const {page} = await searchParams;
     const pageNumber = page ? parseInt(  page) : 1
  
     const {products, totalPages} = await getPaginatedProductsWithImages({
       page: pageNumber,
        gender: gender as Gender
     });

     if(products.length ===0){
        redirect(`/gender/${gender}`)
     }
  


  const labels: Record<string, string> ={
    'men': 'para Hombres',
    'women': 'para Mujeres',
    'kid': 'para Niños',
    'unisex': 'para todos'
  }




  return (
    <>
         <Title 
         title={`Articulos de ${ labels[gender] }`}
         subtitle="Todos los productos"
          className="mb-2"
      />   

      <ProductGrid 
            products={products}
      />

      <Pagination
         totalPages={totalPages}
      />
    </>
  );
}
