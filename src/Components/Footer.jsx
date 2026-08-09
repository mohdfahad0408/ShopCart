

const Footer = () => {
  return (
    <div>
      <footer className='bg-gray-950 text-gray-500 text-center p-6  border-t border-gray-800 mt-8 '>
        <p className='text-sm '>
          © {new Date().getFullYear()} .  
          <span > All Rights Reserved | </span>
          <span className='text-orange-300 uppercase'> Shopcart</span>
        </p>

      </footer>
    </div>
  )
}

export default Footer