import { IoMenu, IoClose } from "react-icons/io5";
import { navLinks } from '../Constant'
import { Link } from 'react-router-dom'
import { useState } from "react";

const Navbar = () => {
  const [toggle, setToggle] = useState(false)
  const handleToggle = () => {
    setToggle(!toggle)

  }
  return (
    
      <nav className=' bg-red-400 w-full'>
        <div className='flex justify-between items-center p-4 max-w-[1140px] mx-auto'>
           <div className=''>
          <p className='font-semibold tracking-wider text-2xl'>DailyBlogs</p>
        </div>
        <div className='hidden sm:flex  gap-6'>
           {navLinks.map((navLink) => (
          <div key={navLink.id}>
              <Link to={navLink.path} className='text-md tracking-wider font-semibold'>{navLink.title}</Link>
          </div>
            ))}
        </div>
        <div className="flex sm:hidden" onClick={handleToggle}>
          {toggle ? <IoClose  size={30}/> : <IoMenu size={30} />}
        </div>
        <div className={`${!toggle ? 'hidden' : 'flex flex-col absolute top-20 right-5 bg-red-400 p-4 rounded-xl space-y-3 transition-all duration-300 ease-in-out '}`}>
             {navLinks.map((navLink) => (
          <div key={navLink.id}>
              <Link to={navLink.path} className='text-md tracking-wider'>{navLink.title}</Link>
          </div>
            ))}
           

        </div>
        </div>
      </nav>
    
  )
}

export default Navbar
