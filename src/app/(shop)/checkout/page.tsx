
import { Title } from "@/components";
import { initialData } from "@/seed/seed";
import Image from "next/image";
import Link from "next/link";

export default function Page() {

  const productsInCart =[
     initialData.products[0],
      initialData.products[1],
      initialData.products[2],
     
  ]
  return (
    <div className="flex justify-center items-center mb-72 px-10 sm:px-0">
       <div className="flex flex-col  w-[1000px]">
          <Title    
             title="verificar orden"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
             {/*carrito */}
              <div className="flex flex-col mt-5">
                <span className="text-xl ">ajustar elementos</span>
                <Link href="/cart" className="underline mb-5" >
                  editar carrito
                </Link>
            
              {/*items */}
               {
                productsInCart.map(product=>(
                  <div key={product.slug} className="flex mb-5">
                      <Image 
                          src={`/products/${product.images[0]}`} 
                          alt={product.title}
                          width={100}
                          height={100}
                          style={{
                            width: '100px',
                            height: '100px',
                          }}
                          className="mr-5 rounded"
                      />
                      <div>
                        <p>{product.title}</p>
                        <p>${product.price } x 3</p>
                       <p className="font-bold">subtotal: $ {product.price * 3}</p>

                      
                      </div>
                  </div>
                ))
               }
            </div>


             {/*checkout - resumen de orden */}
              <div className="bg-white rounded-xl shadow-xl p-7">

                    <h2 className="text-2xl mb-2 font-bold">direccion de entrega</h2>
                    <div className="mb-10 ">
                      <p className="text-xl">Raul Zamora</p>
                      <p>av. siempre viva 123</p>
                      <p>col. centro</p>
                      <p>alcaldia cuauhtemoc </p>
                      <p>ciudad de mexico</p>
                      <p>cp. 12345</p>
                      <p>555-555-5555</p>
                    </div>

                    {/*divider  */}
                    <div  className="w-full h-0.5 rounded bg-gray-200 mb-10"/>


                   <h2 className="text-2xl mb-2">Resumen de la orden</h2>
                   <div className="grid grid-cols-2">

                     <span >No. Productos</span>
                     <span className="text-right">3 ariticulos</span>

                     <span >Subtotal</span>
                     <span className="text-right">$ 100</span>

                     <span >Impuestos (15%)</span>
                     <span className="text-right">$ 100</span>

                     <span  className="text-2xl mt-5">Total: </span>
                     <span className="mt-5 text-2xl text-right" >$ 100</span>

                   </div >
                   <div className="mt-5 mb-2 f-full">
                     
                     <p className="mb-5">
                         <span className="text-xs">
                           al hacer clic en Colocar orden aceptas nuestros <a href="#" className="underline">terminos y condiciones</a> y <a href="#" className="underline">politica de privacidad</a>

                         </span>
                     </p>

                      <Link 
                        href="/orders/1234" 
                        className="flex justify-center btn-primary "
                      >
                        colocar orden 
                      </Link>
                   </div>
              </div>


          </div>
       </div>
    </div>
  )
}
