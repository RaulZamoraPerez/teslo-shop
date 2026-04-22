'use server';



import prisma from "@/lib/prisma";
import { Gender } from "@prisma/client";




interface PaginationOptions {
    page?: number;
    take?: number;
    gender?: Gender;
}

export const getPaginatedProductsWithImages = async ({
    page = 1,
    take = 12,
    gender 
}: PaginationOptions) => {

    //validacion 
    if (isNaN(Number(page))) page = 1;
    if (page < 1) page = 1;

    try {

        //obtener productos 
        const products = await prisma.product.findMany({
            take: take,                      // se trae 12 productos por página
            skip: (page - 1) * take,          //salta los productos de las páginas anteriores
            include: {
                ProductImage: {
                    take: 2,
                    select: {
                        url: true, //selecciona la url
                    }
                }
            },
            where: {
                gender: gender
            }
        })

        //obtener el total de paginas
       const totalCount = await prisma.product.count({
           where: {
               gender: gender
           }
       });
    const totalPages = Math.ceil(totalCount / take);

        return {
            currenPage: page,
            totalPages: totalPages,
            products: products.map(product  => ({
                ...product,
                images: product.ProductImage.map(image => image.url) //mapea las imágenes para que solo retorne la url
            }))
        }
    } catch (error) {
        throw new Error("no se pudieron obtener los productos", { cause: error });
    }
}