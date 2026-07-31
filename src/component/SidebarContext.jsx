/* eslint-disable react-refresh/only-export-components */
import { createContext, useState } from "react";

export const SidebarContext = createContext();
const SidebarProvider =({children})=>{
    const[isOpen, setIsOpen]=useState(false);

    
    function handleClose(){
        setIsOpen(false)
    }

    return(
        <SidebarContext.Provider value={{isOpen,setIsOpen,handleClose}}>{children}</SidebarContext.Provider>
    )
}

export default SidebarProvider;
