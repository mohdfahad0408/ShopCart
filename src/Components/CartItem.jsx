import { useCart } from '../Context/CartContext'
import { X } from 'lucide-react'

const CartItem = ({ product }) => {
  const { addToCart, removeItem } = useCart()
  return (
    <div className="flex flex-col p-4 mb-4 bg-gray-900 rounded-xl shadow-2xl border-gray-800 transition duration-300 hover:border-orange-600/50">
  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
    
    <div className="flex items-center gap-4">
      <img
        src={product.image}
        alt={product.name}
        className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-lg border-2 border-gray-200"
      />

      <div className="flex flex-col justify-center min-w-0">
        <h3 className="text-lg sm:text-xl font-bold line-clamp-2">
          {product.name}
        </h3>
        <p className="text-orange-400 text-base sm:text-lg font-semibold">
          ₹{product.price.toFixed(2)}
        </p>
      </div>
    </div>

    <div className="flex items-center justify-between sm:justify-end gap-5 w-full sm:w-auto">
      <div className="flex w-25 items-center border border-gray-700 rounded-full overflow-hidden shadow-lg shadow-gray-800">
        <button
          onClick={() => removeItem(product.id)}
          className="w-8 h-8 hover:bg-gray-700 transition duration-150"
        >
          -
        </button>

        <span className="px-3 text-sm">
          {product.quantity}
        </span>

        <button
          onClick={() => addToCart(product)}
          className="w-8 h-8 hover:bg-gray-700 transition duration-150"
        >
          +
        </button>
      </div>

      <p className="font-extrabold w-25 text-orange-300 text-right hidden md:block">
        ₹{(product.price * product.quantity).toFixed(2)}
      </p>

      <button  onClick={()=>removeItem(product.id,true)}
        className='p-3 bg-red-800/20 text-red-400 rounded-full hover:bg-red-800/40 transition active:scale-95 duration-150 shadow-md shadow-red-500'>
        <X  className='w-5 h-5 '/>
      </button>
    </div>
  </div>
</div>
  )
}

export default CartItem