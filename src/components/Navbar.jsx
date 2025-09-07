import React from 'react'
import { GoHomeFill } from "react-icons/go";
import { GrTask } from "react-icons/gr";
//

const Navbar = () => {
  return (
   <nav className="flex justify-between bg-violet-950 text-white py-2">
    <div className="logo">
        <img src="./src/logo.png" alt="" className='h-11 w-45 '/>
    </div>
    <ul className='flex gap-8 mx-9'>
        <li className='cursor-pointer hover:text-3xl transition-all  text-2xl'><GoHomeFill /></li>
        <li className='cursor-pointer hover:text-3xl transition-all text-2xl '><GrTask /></li>
    </ul>
   </nav>
  )
}

export default Navbar
