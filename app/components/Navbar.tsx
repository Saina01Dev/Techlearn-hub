
// "use client";

// import {useState} from "react";
// import Link from "next/link";

// export default function Navbar(){
//     const[open , setOpen] = useState(false);
   
//     return(
// <div >
//         <nav className="flex  justify-between  shadow-lg items-center p-6 p-5 w-[90%] mt-4 mx-auto bg-blue-300 text-black rounded-full
//         hover:text-red-600 text-xl md:text-xl">

//             <h1 className="text-xl font-monospace text-gray-600">TechLearn Hub

                
//             </h1>
//              <button
//             className="md:hidden text-2xl"
//             onClick={() => setOpen(!open)}
//           >
//             ☰
//           </button>
            

//             <div className= "hidden space-x-4 font-sans text-gray-500 md:flex gap-6 translate-y max-h-60 "/>
//                 <Link href="/login ">Home</Link>
//                 <Link href="/login ">About us</Link>
//                 <Link href="/login ">Services</Link>
//                 <Link href="/login ">Contact</Link>
                
//                 <Link href="/register">Sign up</Link>

                
                
                
//             </div>
//         </nav>
//         </div>
        
//     );
// }



"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full flex justify-center mt-4">
      <div className=" rounded-full px-6 py-4 w-[90%]  ">
        
        {/* TOP BAR */}
        <div className="flex items-center justify-between bg-sky-300 rounded-xl mx-auto px-10 py-4">
          
          {/* LOGO */}
          <h1 className="text-lg font-semibold">
            TechLearn <br /> Hub
          </h1>

          {/* DESKTOP MENU */}
          <ul className="hidden md:flex items-center gap-6 text-gray-700">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/about">About us</Link></li>
            <li><Link href="/services">Services</Link></li>
            <li><Link href="/contact">Contact</Link></li>
            <li className="font-medium">Sign up</li>
          </ul>

          {/* HAMBURGER */}
          <button
            className="md:hidden text-2xl"
            onClick={() => setOpen(prev => !prev)}
            aria-label="Toggle menu"
          >
            ☰
          </button>
        </div>

        {/* MOBILE MENU */}
        <div
          className={`md:hidden transition-all duration-600 ease-in-out overflow-hidden
            ${open ? "max-h-64 opacity-100 mt-4" : "max-h-0 opacity-0"}
          `}
        >
          <ul className="flex flex-col gap-4 text-gray-700 pb-4">
            <li><Link href="/" onClick={() => setOpen(false)}>Home</Link></li>
            <li><Link href="/about" onClick={() => setOpen(false)}>About us</Link></li>
            <li><Link href="/services" onClick={() => setOpen(false)}>Services</Link></li>
            <li><Link href="/contact" onClick={() => setOpen(false)}>Contact</Link></li>
            <li className="font-medium">Sign up</li>
          </ul>
        </div>

      </div>
    </nav>
  );
}
