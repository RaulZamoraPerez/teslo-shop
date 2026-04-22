export const revalidate = 60; //60 segundos

import { getPaginatedProductsWithImages } from "@/actions";
import { Pagination, ProductGrid, Title  } from "@/components";
import { redirect } from "next/navigation";





interface Props {
      searchParams: Promise<{page? : string}>
}

export default async function Home({ searchParams }: Props) {

   const {page} = await searchParams;
   const pageNumber = page ? parseInt(  page) : 1

   const {products, currenPage, totalPages} = await getPaginatedProductsWithImages({page: pageNumber});
   
   if(products.length ===0){
      redirect('/')
   }

   console.log( currenPage, totalPages, products.length);
  return (
   <>
      <Title 
         title="tienda"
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
