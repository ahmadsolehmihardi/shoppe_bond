/* eslint-disable react-refresh/only-export-components */
import { createContext, useEffect, useState } from 'react'

export const ProductContex = createContext();

const ProductProvider = ({children}) => {

  const [product, setProduct] = useState([])
  useEffect(()=>{

    const fatchAPI = async ()=>{
      const respon = await fetch('https://fakestoreapi.com/products');
      const data = await respon.json();
      console.log(data)
      setProduct(data)
     
    }
    fatchAPI();
  },[])

  return (
   <ProductContex.Provider value={{product}}>{children}</ProductContex.Provider>
  )
}

export default ProductProvider;











































// export const ProductContex = createContext();

// export default function ProductProvider({children}) {

//     const [product, setProduct]=useState([])

//     useEffect(()=>{
//       const fatcProduct = async ()=>{
//         const respon = await fetch('https://fakestoreapi.com/products');
//         const data = await respon.json();
//         setProduct(data)
//         console.log(data)
//       }
//       fatcProduct();
//     },[])

//   return (
//    <ProductContex.Provider value={{product}} >{children}</ProductContex.Provider>
//   )
// }

