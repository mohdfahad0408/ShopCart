import { MapPin, Package } from "lucide-react"
import { useState } from "react"
import { useCart } from "../Context/CartContext"
import OrderConfirmation from "../Pages/OrderConfirmation"


const CheckOut = () => {
  const {cartTotalPrice,clearCart,cart}=useCart()

  const [isConfirmed, setIsConfirmed] = useState(false)

  const [address, setAddress] = useState({
    name:"",
    address:"",
    city:'',
    pin:"",
  })

  const handleChange=(e)=>{
    const {name,value}=e.target;
    setAddress(prev=>({...prev,[name]:value}))
  }

  const handleSubmit=(e)=>{
    e.preventDefault();
    clearCart();
    setIsConfirmed(true);
  }
 

  if(isConfirmed) return <OrderConfirmation address={address}/>

  return (
    <div className="container mx-auto px-4  pt-8">

      <h2 className='sm:text-5xl text-3xl  font-extrabold sm:mb-10 mb-5 tracking-tight'>Finalize Order</h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

        <div className="lg:col-span-2 bg-gray-900 p-8 rounded-2xl shadow-2xl border border-gray-800">
          <h3 className="sm:text-3xl text-xl font-bold text-orange-400 mb-6 flex items-center space-x-3 border-b border-gray-700 pb-4">
            <span><MapPin className="text-orange-500"/></span>
            <span>Shipping Information</span>
            </h3>
            

            <form onSubmit={handleSubmit} className="space-y-6">
              {Object.keys(address).map(key=>
                <div key={key}>
                  <label className="text-sm block font-semibold mt-5 text-gray-300 capitalize " htmlFor={key}>{key=="pin"?key+" Code":key}</label>
                  <input required className=" mt-1 w-full py-3 border border-gray-700 rounded-xl shadow-inner px-2 bg-gray-800 placeholder:text-gray-500 outline-none"
                  onChange={handleChange}
                  type={key=="pin"?"number":"text"} name={key} value={address[key]} id={key} placeholder={`Enter Your ${key.charAt(0).toUpperCase()+key.slice(1)}`} />
                </div>
              )}

              <div className="pt-6">
                <button  type="submit"
                className=" sm:text-lg text-sm  bg-orange-600 w-full flex justify-center items-center gap-3 py-3 rounded-full font-bold cursor-pointer shadow-orange-800/50 hover:bg-orange-700 active:scale-95 transition duration-300  tracking-wider uppercase">
                ₹ Pay and confirm order (₹{cartTotalPrice.toFixed(2)})
              </button>
              </div>
            </form>
            
        </div>
        {/* order summary in checkout */}
        <div className='lg:col-span-1  h-fit p-8 bg-gray-900 rounded-2xl shadow-2xl border sticky top-20  border-gray-800'>
          <h3 className='text-3xl flex gap-4  items-center font-bold mb-5 border-b border-gray-700 pb-3 '><span className='text-orange-400'> <Package className="h-6 w-6"/></span> Order Total</h3>
          <div id="checkout-item" className="space-y-4 max-h-50  overflow-scroll text-gray-400  mb-5 border-b border-gray-700">
            {cart.map(prod=>(<div key={prod.id} className=" flex justify-between text-base border-b border-gray-800 pb-2">
              <span>{prod.name}</span>
              <span className="text-orange-200">₹{(prod.price * prod.quantity).toFixed(2)}</span>
            </div>))}
          </div>
          <div className="space-y-4 text-xl text-gray-400  flex justify-between">
            <span>Subtotal : </span>
            <span>₹{cartTotalPrice.toFixed(2)}</span>
          </div>
          <div className="space-y-4 text-xl text-gray-400  flex justify-between">
            <span>Shipping (Express) :</span>
            <span className='text-green-400'>Free</span>
          </div>
          <div className="space-y-4 text-xl font-extrabold  pt-6 border-t border-gray-700   flex justify-between">
            <span>Total Due : </span>
            <span className='text-orange-400'>₹{cartTotalPrice.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CheckOut