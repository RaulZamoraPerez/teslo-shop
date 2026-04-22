'use client'
import { titleFont } from "@/config/fonts"
import { useCartStore, useUiStore } from "@/store"
import Link from "next/link"
import { useEffect, useState } from "react"
import { IoCartOutline, IoSearchOutline} from "react-icons/io5"

export const TopMenu = () => {
   const totalItems = useCartStore(state=>state.getTotalItems());
    const openSideMenu = useUiStore(state=>state.openSideMenu)

    const [loaded, setLodaded] = useState(false);

    useEffect(()=>{
        setLodaded(true);
    }, [])


  return (
    <nav className="flex px-5 justify-between items-center w-full">
        {/*logo */}
        <div>
            <Link href="/" className="text-2xl font-bold">
               <span className={` ${titleFont.className} antialiased font-bold`}>Teslo</span>
               <span>| Shop</span>
            </Link>
        </div>
        {/*menu center*/}
        <div className=" hidden sm:block">
              <Link 
                    href="/gender/men"
                    className="m-2 p-2 rounded-md transition-all hover:bg-gray-100">
                    hombre
              </Link>
              <Link 
                    href="/gender/women"
                    className="m-2 p-2 rounded-md transition-all hover:bg-gray-100">
                    Mujeres
              </Link>
              <Link 
                    href="/gender/kid"
                    className="m-2 p-2 rounded-md transition-all hover:bg-gray-100">
                    niños
              </Link>
        </div>
        {/* search cart y menu */}
        <div className=" flex items-center">
            <Link  href="/search" className="mx-2">
                <IoSearchOutline className="w-5 h-5" />
            </Link>

            <Link  href="/cart" className="mx-2">
                <div className="relative">
                   {
                        loaded &&  totalItems > 0  &&(
                         <span className="absolute text-xs rounded-full px-1 font-bold -top-2 -right-2  bg-blue-700 text-white">
                        { totalItems }
                    </span>
                    ) 
                   }
                    <IoCartOutline className="w-5 h-5" />
                </div>
            </Link>
             <button 
              onClick={openSideMenu}
               className="m-2 p-2 rounded-md  transition-all hover:bg-gray-100 "
            >
                 Menu

             </button>
        </div>

       
    </nav>
  )
}
