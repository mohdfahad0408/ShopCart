import { CheckCircle,} from 'lucide-react';
import { Link } from 'react-router-dom';

const OrderConfirmation = ({address}) => {
  
  return (
    <div className='container mx-auto pt-12 md:px-8'>
      <div className="p-12 bg-gray-900 rounded-3xl max-w-2xl shadow-2xl mx-auto text-center mt-12 border border-green-700"> 
        <CheckCircle className='text-green-500 mb-6 drop-shadow-2xl  h-24 text-center w-full '/>
        <h2 className='text-4xl mb-4 font-extrabold '> Order Confirmed</h2>
        <p className="text-lg text-gray-300 mb-6">Your transaction is complete.A confirmation mail has been sent to your account</p>

        <div className="p-6 bg-green-900/30 border border-green-700 rounded-xl font-mono text-left text-green-300 text-sm">
        <p className='font-semibold text-lg mb-1 '>{address?.name}</p>
        <p >{address?.address}</p>
        <p >{address?.city},{address?.pin}</p>
        
        </div>
        <Link to={'/'} >
              <button
                className=" text-lg mt-5  bg-orange-600 w-full flex justify-center items-center gap-3 py-3 rounded-full font-bold cursor-pointer shadow-orange-800/50 hover:bg-orange-700 active:scale-95 transition duration-300  tracking-wider uppercase">
                Continue Shopping
              </button>
        </Link>

      </div>
    </div>
  )
}

export default OrderConfirmation