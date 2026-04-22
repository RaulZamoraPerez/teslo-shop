"use server"

import prisma from "@/lib/prisma"

export const getProductBySlug = async( slug: string)=>{
  try {

     const product = await prisma.product.findFirst({
        include:{
            ProductImage: {
                select:{
                    url: true, //todas las urls de las imagenes
                }
            }
        },
        where:{
            slug: slug
        }
     })
     if(!product) return null

     return {
        ...product,
        images: product.ProductImage.map(image => image.url)// asi porque ProductImage es un array de objetos
     }
    
  } catch (error) {
     console.log(error)
     throw new Error('error al obtener el producto por slug')
  }
}