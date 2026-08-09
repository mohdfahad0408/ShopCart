import { useEffect, useMemo, useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import ProductList from './Pages/ProductList'
import Cart from './Pages/Cart'
import ProductDetail from './Pages/ProductDetail'
import PageNotFound from './Pages/PageNotFound'
import CheckOut from './Pages/CheckOut';
import { CartProvider } from './Context/CartContext'
import { data } from './Data/Data'
import { ToastContainer, Bounce, toast } from 'react-toastify'



const App = () => {
  const [cart, setCart] = useState([])
  useEffect(() => {

  }, [cart])



  const addToCart = (prod) => {
    setCart(prev => {
      const existingItem = prev.find(item => item.id == prod.id);
      if (existingItem) {
        return prev.map(item => item.id == prod.id ? { ...item, quantity: item.quantity + 1 } : item)
      } else {
        toast.success(`${prod.name} Added To Cart`, {
          autoClose: 1500,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          transition: Bounce,
        });
        return [...prev, { ...prod, quantity: 1 }];
      }
    })

  }

  const removeItem = (prodId, removeAll = false) => {

    setCart(prev => {
      const existingItem = prev.find(item => item.id == prodId);
      if (!existingItem) return prev;
      if (removeAll || existingItem.quantity == 1) {
        return prev.filter(item => item.id != prodId)
      }
      return prev.map((prod) => prod.id === prodId ? { ...prod, quantity: prod.quantity - 1 } : prod);
    })
  }

  const clearCart = () => {
    setCart([]);
  }

  const cartCount = useMemo(() => cart.reduce((Total, item) => Total + item.quantity, 0), [cart])
  const cartTotalPrice = useMemo(() => cart.reduce((total, item) => total + item.price * item.quantity, 0), [cart])
  return (
    <>

      <CartProvider value={{ data, cart, cartCount, cartTotalPrice, addToCart, removeItem, clearCart }}>
        <BrowserRouter>
          <ToastContainer
            position="bottom-right"
            autoClose={1500}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick={false}
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="dark"
            transition={Bounce}
            toastStyle={{
              backgroundColor: "var(--color-orange-600)",
              color: "#fff",
              fontWeight: "bolder"
            }}

            progressStyle={{
              background: "#fff",
            }}
          />
          <div className='min-h-screen text-white bg-gray-950 font-sans'>
            <Navbar />
            <Routes>
              <Route path='/' element={<ProductList />} />
              <Route path='/product/:id' element={<ProductDetail />} />
              <Route path='/cart' element={<Cart />} />
              <Route path='/checkout' element={<CheckOut />} />
              <Route path='*' element={<PageNotFound />} />
            </Routes>
            <Footer />
          </div>
        </BrowserRouter>
      </CartProvider>
    </>
  )
}

export default App