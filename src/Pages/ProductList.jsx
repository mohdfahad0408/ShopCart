import { useState } from 'react'
import SearchFilter from '../Components/SearchFilter'
import CategoryFilter from '../Components/CategoryFilter'
import { useCart } from '../Context/CartContext'
import ProductCart from "../Components/ProductCart"

const ProductList = () => {
   const {data}=useCart()
  const [search, setsearch] = useState("")
  const [filter, setfilter] = useState("All")

const filterProd = data.filter((prod) => {
  const matchSearch =
    prod.name.toLowerCase().includes(search.toLowerCase()) ||
    prod.description.toLowerCase().includes(search.toLowerCase());

  const matchesCat =
    filter === "All" || prod.category === filter;

  return matchSearch && matchesCat;
});

  return (
    <div className='mx-auto  container px-4 py-4'>
      <SearchFilter  searchTerm={search} setsearchTerm={setsearch}/>
      <CategoryFilter  selectedCategory={filter} setSelectedCategory={setfilter} />
      <h2 className='text-2xl font-semibold mx-auto px-4 my-3 py-2'>Featured Gear ({filterProd.length})</h2>

      <div className='grid justify-items-center grid-cols-1  sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8'>
        {filterProd.map((prod) => <ProductCart key={prod.id} product={prod}/>)}
      </div>
    </div>
  )
}

export default ProductList