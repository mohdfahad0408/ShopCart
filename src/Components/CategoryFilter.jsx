import { data } from '../Data/Data'
import { Tag } from 'lucide-react'


console.log(data)
const availableCategory=["All",...new Set(data.map(prod=>prod.category))]
const CategoryFilter = ({selectedCategory,setSelectedCategory}) => {
  return (
    <div className='flex overflow-scroll scrollbar-none items-center gap-3 border-x rounded-2xl shadow-xl bg-gray-900 py-3'>
      <Tag className='h-5 w-5  text-orange-500 my-2  ml-4 shrink-0'/>
      {availableCategory.map((cat,idx)=>
        <button onClick={()=>setSelectedCategory(cat)} key={idx} className={`px-5 py-2 text-sm md:font-bold rounded-full transition border-2  duration-200 cursor-pointer shadow-md ${selectedCategory.toLowerCase()===cat.toLowerCase()?"bg-amber-600  shadow-orange-800/5 border-amber-600":"text-gray-300 hover:bg-gray-700 hover:text-orange-400  hover:border-orange-800"}`}>{cat}</button>
      )}
    </div>
  )
}

export default CategoryFilter