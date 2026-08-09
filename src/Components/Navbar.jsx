import { House, ShoppingCart } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCart } from '../Context/CartContext'

const Navbar = () => {
  const {cartCount}=useCart()
  
  return (
    <header className='sticky z-999 top-0 bg-gary-950/95 backdrop-blur-md shadow-2xl shadow-gray-950/70 border-b border-orange-900'>
      <div className="mx-auto container overflow-hidden px-4 py-4 flex justify-between items-center">
        <div className=' cursor-pointer'>
          <Link to={'/'} className='flex space-x-3  items-center'>
            <House className='md:w-8 md:h-8 w-6 h-6 text-orange-400  drop-shadow-lg' />
            <h1 className='md:text-4xl sm:text-2xl text-xl font-extrabold tracking-widest uppercase'>Shop<span className=' text-orange-400  drop-shadow-lg'>Cart</span> </h1>
          </Link>
        </div>

        <nav >
          <Link to={'/cart'} className='flex items-center space-x-6'>
            <div className='relative p-3 bg-orange-500/10 rounded-xl hover:bg-orange-500/20 transition duration-200 border-2 border-orange-400/50 shadow-lg cursor-pointer '>
              <ShoppingCart className='md:w-6 md:h-6 sm:w-4 sm:h-4 h-2 w-2 text-orange-400'/>
              <div className={`absolute ${cartCount>0?"flex":"hidden"} -right-2 -top-2 bg-orange-600 border-2 border-orange-900 lg:h-7 lg:w-7 lg:-top-3 lg:-right-3  h-5 w-5  justify-center items-center rounded-full`}>{cartCount}</div>
            </div>
          </Link>
        </nav>


      </div>
    </header>
  )
}

export default Navbar