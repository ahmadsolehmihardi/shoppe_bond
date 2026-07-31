import { useContext } from "react";
import { SidebarContext } from "../component/SidebarContext";
import { FaArrowRightToBracket } from "react-icons/fa6";
import {CardContext} from '../component/CardContext'


const Sidebar =()=>{
    const {isOpen, handleClose}= useContext(SidebarContext);
    const {cart, addCard, decreaseCard, totalItems, totalPrice}= useContext(CardContext);

    return(
        <div className={`${isOpen ? "right-0" : "-right-full"} w-96 h-full bg-amber-50 fixed z-50 top-0 py-4 transition-all duration-300 flex flex-col`}>
            <div className="header flex flex-row justify-between items-center px-4 py-2 border-b-2 border-gray-300">
                <div>
                    <h1 className="font-bold text-[14px] text-gray-500">Bond Shope</h1>
                    <p className="text-xs text-gray-500">{totalItems} item di keranjang</p>
                </div>
                <FaArrowRightToBracket onClick={handleClose} className="cursor-pointer"/>

            </div>

            <div className="flex-1 overflow-y-auto px-4 py-4">
                {cart.length === 0 ? (
                    <p className="text-sm text-gray-500">Keranjang masih kosong.</p>
                ) : (
                    <div className="space-y-4">
                        {cart.map((item) => (
                            <div key={item.id} className="flex gap-3 border-b border-gray-200 pb-4">
                                <img src={item.image} alt={item.title} className="w-16 h-16 object-contain bg-white p-2" />
                                <div className="flex-1">
                                    <h2 className="text-sm font-semibold text-gray-700 line-clamp-2">{item.title}</h2>
                                    <div className="mt-2 flex items-center gap-2">
                                        <button
                                            onClick={() => decreaseCard(item.id)}
                                            className="w-7 h-7 flex items-center justify-center bg-gray-200 text-gray-700 font-bold"
                                        >
                                            -
                                        </button>
                                        <span className="w-8 text-center text-sm font-semibold">{item.amount}</span>
                                        <button
                                            onClick={() => addCard(item)}
                                            className="w-7 h-7 flex items-center justify-center bg-red-900 text-white font-bold"
                                        >
                                            +
                                        </button>
                                    </div>
                                    <p className="mt-1 text-sm font-bold">$ {(item.price * item.amount).toFixed(2)}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <div className="border-t-2 border-gray-300 px-4 py-4">
                <div className="flex justify-between text-sm text-gray-600">
                    <span>Item dibeli</span>
                    <span>{totalItems}</span>
                </div>
                <div className="mt-2 flex justify-between font-bold text-gray-800">
                    <span>Total harga</span>
                    <span>$ {totalPrice.toFixed(2)}</span>
                </div>
            </div>
        
        </div>
    )
}

export default Sidebar; 
