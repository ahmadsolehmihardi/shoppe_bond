import { BiSolidShow } from "react-icons/bi";
import { Link } from "react-router-dom";


const Product = ({ product, addCard }) => {
    const {id, title, category, price, image} = product;

    return (
        <div key={id} className=' w-65 py-10 px-8'>
            <div className='h-75 flex flex-col items-center justify-center border-2 border-gray-200 rounded-xl py-10 px-10 relative group'>
                <img src={image} alt={title} className='group-hover:scale-110 transition-all duration-300' />
                <div className="btn absolute z-10 top-0 right-0 flex flex-col opacity-0 group-hover:opacity-100 transition-all duration-300">
                <button className='bg-red-900 py-2.5 px-2 text-amber-50 font-bold' onClick={()=> addCard(product)}>+</button>
                <Link to={`/product/${id}`} className="bg-gray-100 py-2.5 px-2">
                    <BiSolidShow />
                </Link>
            </div>
            </div>
            <div className='mt-8'>
                <h3 className='text-[14px] font-light text-gray-500'>{category}</h3>
                <h2 className='text-[16px] font-bold text-gray-700'>{title}</h2>
                <h1 className='mt-2 font-black'>$ {price}</h1>
            </div>
        </div>
    )
}

export default Product;
