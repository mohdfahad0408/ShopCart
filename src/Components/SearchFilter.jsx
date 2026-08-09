import { Search } from 'lucide-react'

const SearchFilter = ({setsearchTerm,searchTerm}) => {

  
  return (
    <div className='mb-5  md:p-5 p-3 bg-gray-900 rounded-2xl shadow-xl border-x border-gary-800'>
      <div className='flex items-center justify-center border border-gray-700 rounded-xl overflow-hidden focus-within:ring-4 focus-within:ring-orange-600/50 transition duration-300 bg-gray-800'>
      <Search className='md:w-5 md:h-5 h-3 w-3 text-gray-500 ml-4 shrink-0'/>
        <input value={searchTerm} onChange={(e)=>setsearchTerm(e.target.value)}  type="text" placeholder='Search Product By Name Or Features' 
        className='w-full sm:placeholder:text-xl placeholder:text-sm   sm:p-2 pt-2 px-2 pb-3 not-odd:outline-none bg-gray-800 placeholder-gray-500' />
      </div>
    </div>
  )
}

export default SearchFilter