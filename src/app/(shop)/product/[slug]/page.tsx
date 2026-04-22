export const revalidate = 604800; // 7 days

import { getProductBySlug } from "@/actions";
import {
  ProductMobileSlideshow,
  ProductSlideshow,
  QuantitySelector,
  SizeSelector,
} from "@/components";
import StockLabel from "@/components/product/stock-label/StockLabel";
import { titleFont } from "@/config/fonts";
import type { Metadata, ResolvingMetadata } from 'next'
import { notFound } from "next/navigation";
import { AddToCard } from "./ui/AddToCard";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}



 
export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const slug = (await params).slug
 
  // fetch post information
  const post = await getProductBySlug(slug)
 
  return {
    title: post?.title ?? 'Producto no encontrado',
    description: post?.description,
    openGraph:{
      title: post?.title,
      description: post?.description,
      images: [`/products/${post?.images[1]}`],
    }
  }
}
 

export default async function Page({ params }: Props) {
  const { slug } = await params;

  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="mt-5 mb-20 grid grid-cols-1 md:grid-cols-3 gap-3">
      <div className="col-span-1 md:col-span-2 ">
        {/**slideshow mobile */}
        <ProductMobileSlideshow
          title={product.title}
          images={product.images}
          className="block md:hidden"
        />

        {/**slideshow desktop */}
        <ProductSlideshow
          title={product.title}
          images={product.images}
          className=" hidden md:block "
        />
      </div>

      {/*detalles*/}
      <div className="col-span-1 px-5  ">
        <StockLabel slug={product.slug} />

        <h1
          className={` ${titleFont.className} antialiased font-bold text-xl `}
        >
          {product.title}
        </h1>

        <p className="text-lg mb-5 ">{product?.price}</p>

        <AddToCard product={product} />

        {/*description */}

        <h3 className="font-bold text-sm"> descripcion</h3>
        <p className="font-light">{product?.description}</p>
      </div>
    </div>
  );
}
