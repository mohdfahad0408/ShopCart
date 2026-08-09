import { ShoppingCart } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCart } from '../Context/CartContext'

const ProductCart = ({ product }) => {
  const { cart, addToCart } = useCart();
  const isInCart = cart.some((item) => item.id === product.id);
  
  return (
    <div className='bg-gray-900 max-w-73.5   rounded-2xl shadow-xl overflow-hidden flex flex-col  h-full transiti duration-500 transform border-gray-800 group hover:scale-[1.03] hover:shadow-orange-900/40 '>
      <Link to={`/product/${product.id}`} className='relative  cursor-pointer overflow-hidden'>
        <img src={product.image} alt={product.name} className='w-full h-56 object-cover object-center transition duration-500 group-hover:scale-110 group-hover:-90' />
        <div className='absolute bottom-0 left-0 bg-orange-600/90 px-5 py-2 text-xl overflow-hidden font-extrabold rounded-tr-xl '>₹{product.price.toFixed(2)}</div>
      </Link>
      <div className='p-5 flex flex-col grow'>

        <Link to={`/product/${product.id}`}>
        <h3 className='text-2xl font-extrabold mb-2 hover:text-orange-400 transition duration-200 line-clamp-1'>{product.name}</h3>
        </Link>
        
        <p className='text-gray-400 text-sm mb-4 line-clamp-3 '>{product.description}</p>
        <div className='rounded-full px-4 py-1 bg-gray-700 w-fit  font-semibold text-xs text-gray-400'>{product.category}</div>

        {isInCart?
        <Link to={'/cart'}>
        <button
        className=' mt-6 bg-gray-600 w-full flex justify-center items-center gap-3 py-2 rounded-full font-bold cursor-pointer shadow-orange-800/50 hover:bg-gray-900 border-2 border-gray-500 active:scale-95 transition duration-300 hover:ring-2 hover:ring-orange-600 tracking-wider uppercase'><ShoppingCart/>
        ViewCart
         </button>
         </Link>
         :
         <button
         onClick={()=>addToCart(product)}
         className=' mt-6 bg-orange-600 w-full flex justify-center items-center gap-3 py-2 rounded-full font-bold cursor-pointer shadow-orange-800/50 hover:bg-orange-700 active:scale-95 transition duration-300 hover:ring-2 hover:ring-orange-600 tracking-wider uppercase'><ShoppingCart/>
         Add To Cart
         </button>
}

      </div>
    </div>
  )
}

export default ProductCart