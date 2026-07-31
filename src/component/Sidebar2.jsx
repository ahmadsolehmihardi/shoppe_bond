import {useContext} from "react";
import {SidebarContext2} from "./SidebarContext2";

const Sidebar2 = ()=>{
    const{isOpen, handleClose}= useContext(SidebarContext2);
     
    return(
        <div className={`${isOpen ? "translate-x-0" : "translate-x-full"} w-96 h-full fixed z-50 top-0 right-0 bg-amber-300 transition-all duration-500`}>
            <div className="title flex flex-row justify-between items-center px-4 py-2 border-b-2 border-gray-200">
                <h1 className="font-bold text-lg">Shoppe Bond</h1>
                <button onClick={handleClose} className="bg-gray-200 px-2 py-1 rounded-md text-sm">Close</button>
            </div>

        </div>
    )
}

export default Sidebar2;
