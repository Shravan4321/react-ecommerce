import React from 'react'
import { assets } from '../assets/frontend_assets/assets'

function Footer() {
  return (
    <div className='bg-gray-600 mt-20 rounded'>
      
      {/* Main Section */}
      <div className='max-w-6xl mx-auto px-6 py-10 
      grid grid-cols-1 sm:grid-cols-[3fr_1fr_1fr] gap-10 text-sm'>

        {/* Left Section */}
        <div>
          <img src={assets.logo} className='mb-5 w-32 filter invert brightness-0' alt='logo'/>
          <p className='text-white leading-6'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. 
            Natus officia quaerat pariatur praesentium consequuntur ad a quidem repellendus aut accusantium.
          </p>
        </div>

        {/* Company Section */}
        <div>
          <p className='text-lg font-semibold mb-4 text-white'>COMPANY</p>
          <ul className='flex flex-col gap-2 text-white'>
            <li className='hover:text-black cursor-pointer'>Home</li>
            <li className='hover:text-black cursor-pointer'>About Us</li>
            <li className='hover:text-black cursor-pointer'>Delivery</li>
            <li className='hover:text-black cursor-pointer'>Privacy Policy</li>
          </ul>
        </div>

        {/* Contact Section */}
        <div>
          <p className='text-lg font-semibold mb-4 text-white'>CONTACT</p>
          <ul className='flex flex-col gap-2 text-white'>
            <li>📞 7070721339</li>
            <li>📧 skmahto1200@gmail.com</li>
          </ul>
        </div>

      </div>

      {/* Bottom Line */}
      <div className='text-center py-4 border-t text-white text-sm'>
        © 2026 Your Company. All rights reserved.
      </div>

    </div>
  )
}

export default Footer