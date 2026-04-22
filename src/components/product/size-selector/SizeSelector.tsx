import  type { Size } from "@/interfaces";
import clsx from "clsx";


interface Props{
    selectedSize?: Size;//TALLA SELECCIONADA
    availableSizes: Size[]; //TALLAS DISPONIBLES
    onSizeChanged : (size: Size)=> void

}
export const SizeSelector = ({ selectedSize, availableSizes, onSizeChanged }: Props) => {
  return (
    <div className="my-5">
        <h3 className="font-bold mb-4">Tallas disponibles</h3>


        <div className="flex ">
               {
                availableSizes.map(size=>(
                    <button
                    onClick={() => onSizeChanged(size)}
                      key={size}
                      className={
                        clsx(
                            "mx-2 hover:underline text-lg",
                            {
                                'underline': selectedSize === size, //si la talla seleccionada es igual a la talla del boton, se subraya
                            }
                        )
                      }
                    >
                        {size}                 
                    </button>
                ))
               }
        </div>

    </div>

  
  )
}
