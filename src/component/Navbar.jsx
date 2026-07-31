import { LiaShopware } from "react-icons/lia";
import { RiShoppingCart2Line } from "react-icons/ri";
import { useContext } from "react";
import { SidebarContext } from "./SidebarContext";
import { CardContext } from "./CardContext";

export const Navbar = () => {
 const {isOpen, setIsOpen} = useContext(SidebarContext);
 const {totalItems} = useContext(CardContext);

  return (
    <div className="flex justify-between px-32 py-4 fixed z-50 top-0 right-0 left-0 bg-white/80 backdrop-blur">
        <div className="flex gap-3 items-center">
        <LiaShopware className="text-2xl"/>
        <h1 className="font-bold text-[14px] text-gray-500">Shoppe Bond</h1>
        </div>        

        <button className="relative" onClick={()=> {setIsOpen(!isOpen)}}>
            <RiShoppingCart2Line className="text-2xl" />
            {totalItems > 0 && (
                <span className="absolute -top-2 -right-3 min-w-5 h-5 px-1 flex items-center justify-center rounded-full bg-red-900 text-white text-xs font-bold">
                    {totalItems}
                </span>
            )}
        </button>
        {/* <button >sidebar</button> */}
    </div>
  )
}
