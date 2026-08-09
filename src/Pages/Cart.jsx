import { useCart } from '../Context/CartContext'
import { Link } from 'react-router-dom'
import { ChevronLeft, Zap } from 'lucide-react'
import CartItem from "../Components/CartItem"

const Cart = () => {
  const { cart, cartCount, cartTotalPrice, addToCart, removeItem, clearCart } = useCart()
  return (
    <div className="container mx-auto px-4  pt-8">
      <div className="flex items-center mb-7">
        <Link to={'/'}>
          <button className='flex cursor-pointer  items-center text-gray-400 hover:text-orange-400 transition duration-200 mb-12 font-semibold text-lg'>
            <ChevronLeft className='h-6 w-6 mr-1' /><span>Back To Store</span>  </button>
        </Link>
      </div>

      <h2 className='text-4xl  font-extrabold mb-10 tracking-tight'>Shopping Cart ({cartCount})</h2>
      <div className='grid grid-cols-1 lg:grid-cols-3 gap-10'>
        <div className="lg:col-span-2 p-3 space-y-4 overflow-scroll max-h-100 border border-gray-800 rounded-2xl ">
          {cart.map((ele) => <CartItem key={ele.id} product={ele} />)}
        </div>
        <div className='lg:col-span-1 p-8 bg-gray-900 rounded-2xl shadow-2xl border sticky top-20 h-fit border-gray-800'>
          <h3 className='text-3xl font-bold mb-5 border-b border-gray-700 pb-3 '><span className='text-orange-400'>₹</span> Order Total</h3>
          <div className="space-y-4 text-xl text-gray-400  flex justify-between">
            <span>Subtotal : </span>
            <span>₹{cartTotalPrice.toFixed(2)}</span>
          </div>
          <div className="space-y-4 text-xl text-gray-400  flex justify-between">
            <span>Shipping (Express) :</span>
            <span className='text-green-400'>Free</span>
          </div>
          <div className="space-y-4 text-xl font-extrabold  pt-6 border-t border-gray-700   flex justify-between">
            <span>Estimate Total : </span>
            <span className='text-orange-400'>₹{cartTotalPrice.toFixed(2)}</span>
          </div>
          <div className={`${cartCount > 0 ? "flex flex-col" : "hidden"}  mt-4 `}>
            <Link to={'/checkout'} >
              <button
                className=" text-lg  bg-orange-600 w-full flex justify-center items-center gap-3 py-3 rounded-full font-bold cursor-pointer shadow-orange-800/50 hover:bg-orange-700 active:scale-95 transition duration-300  tracking-wider uppercase"><Zap />
                Proceed Securely
              </button>
            </Link>
            <p className='self-center text-gray-500 mt-4 '>All Transaction are encrypted and secure</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart