import  { useEffect} from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useCart } from '../Context/CartContext';
import { ChevronLeft, ShoppingCart, Tag, Zap } from 'lucide-react';

const ProductDetail = () => {
  const navigate = useNavigate();
  
  const {data} = useCart()
  const { id } = useParams();
  const product = data.find((ele) => ele.id == id);
  useEffect(() => {
    if (!product) {
      navigate('/notfound', { replace: true });
    }
  }, [product, navigate]);

  
  const { cart, addToCart } = useCart();
  const isInCart = cart.some((item) => item.id === product.id);


  return (
    <div className="container mx-auto px-4 py-4 bg-gray-900 min-h-screen rounded-2xl shadow-2xl my-8 p-6 md:p-12 border border-gray-800">
      <Link to={'/'}>
        <button className='flex cursor-pointer  items-center text-gray-400 hover:text-orange-400 transition duration-200 mb-12 font-semibold text-lg'>
          <ChevronLeft className='h-6 w-6 mr-1' /><span>Back To All Products</span>  </button>
      </Link>

      <div className='grid grid-cols-1 overflow-hidden lg:grid-cols-2 gap-1 '>
        <div className="w-full flex justify-center items-center">
          <img src={product.image} alt={product.name} className='w-105 h-105 object-cover rounded-2xl shadow-2xl shadow-gray-950/50 border-4 border-gray-800' />
        </div>
        <div className="flex flex-col justify-between">
          <div>
            <h1 className='sm:text-4xl lg:mt-0 mt-4 text-3xl font-extrabold mb-4 leading-tight tracking-tighter'>{product.name}</h1>
          </div>
          <p className='sm:text-3xl text-2xl font-extrabold  text-orange-400 mb-4 '>₹{product.price.toFixed(2)}</p>
          <h2 className=' sm:text-4xl text-3xl lg:mt-0 mt-4  font-bold text-gray-200 mb-2 border-b border-e-orange-900/50 pb-2 flex items-center space-x-2'><Tag className='h-5 w-5 text-orange-500' /><span>Product Overview</span></h2>
          <p className="text-gray-500 text-lg leading-relaxed mb-3 ">{product.description}</p>
          <div className=' flex lg:mt-0 mt-4 flex-col gap-4 bg-gray-800 px-5 py-3 rounded-2xl border border-gray-600'>
            <p className='flex gap-2 text-lg  text-gray-500'><Zap className='h-6 pt-1 w-6 text-orange-500' /> <span>High-Quality, Professional Grade Material</span></p>
            <p className='flex gap-2 text-lg  text-gray-500'><Zap className='h-6 pt-1 w-6 text-orange-500' /> <span>Comprehensive 1-Year Manufacturer Warranty</span></p>
            <p className='flex gap-2 text-lg  text-gray-500'><Zap className='h-6 pt-1 w-6 text-orange-500' /> <span>Immediate Shipping For In-Stock Items</span></p>
          </div>
          <div>
{isInCart?
        <Link to={'/cart'}>
        <button
         className= 'mt-6 text-lg bg-gray-600 w-full flex justify-center border-2 border-gray-500 items-center gap-3 py-3 rounded-full font-bold cursor-pointer shadow-orange-800/50 hover:bg-gray-900 active:scale-95 transition duration-300 hover:ring-2 hover:ring-orange-600 tracking-wider uppercase'><ShoppingCart/>
        ViewCart
         </button>
         </Link>
         :
         <button
         onClick={()=>addToCart(product)}
         className= 'mt-6 text-lg bg-orange-600 w-full flex justify-center items-center gap-3 py-3 rounded-full font-bold cursor-pointer shadow-orange-800/50 hover:bg-orange-700 active:scale-95 transition duration-300  tracking-wider uppercase'><ShoppingCart/>
         Add To Cart
         </button>
}
            <Link to={"/"}>
              <button className=' mt-2 text-orange-400 text-lg border border-orange-600  w-full flex justify-center items-center gap-3 py-3 rounded-full font-bold cursor-pointer shadow-orange-800/50  active:scale-95 hover:bg-gray-800 transition duration-300   tracking-wider uppercase'>Keep Shopping</button>
            </Link>
          </div>
        </div>
      </div>
    </div>

  )
}

export default ProductDetail