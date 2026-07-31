import { useContext } from 'react'
import woment from '../assets/woman_hero.png'
import {ProductContex }from"../component/ProductContext"
import {CardContext} from '../component/CardContext'
import { SidebarContext } from '../component/SidebarContext'
import Product from '../component/Product';


export const Homepage = () => {
    const {product} = useContext(ProductContex)
    const {addCard} = useContext(CardContext)
    const {setIsOpen} = useContext(SidebarContext)

    const handleAddCard = (product) => {
        addCard(product);
        setIsOpen(true);
    }
 return (    
    <>
        <section className="hero-bg h-full flex md:flex-row flex-col gap-10 justify-center items-center pt-20">
        <div className="left order-1 md:order-0">
            <h6 className='text-2xl font-bold flex items-center gap-4'><span className='w-8 h-0.5 bg-amber-900'></span>New Trend</h6>
            <h1 className='text-[68px] uppercase font-light'>autumn sale stylish <br/><span className='font-bold'>womens</span></h1>
            <button className='text-2xl mt-4 border-b-2 hover:text-amber-500 hover:border-transparent cursor-pointer transition-all'>Discover More</button>
        </div>
        <div className="right order-0  w-50 h-fit">
            <img src={woment} alt="woment" className='w-full h-full' />
        </div>
        </section> 
    <section>
        <div className='grid grid-cols-4 gap-5 px-20 py-10'>
    {product.map((item)=>
        {return <Product key={item.id} product={item} addCard={handleAddCard}/>}
    )}
    </div>
    </section>
    
    </>   
)
}
