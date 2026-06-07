import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/frontend_assets/assets'
import NewsLetter from '../components/NewsLetter'

const About = () => {
  return (
    <div>

      {/* Heading */}
      <div className='text-2xl text-center pt-8 border-t'>
        <Title text1={'ABOUT'} text2={'US'} />
      </div>

      {/* 🔥 Main Section */}
      <div className='my-12 flex flex-col md:flex-row items-center gap-12 px-4 md:px-0'>

        {/* Image Left */}
        <img
          className="w-full md:max-w-[450px] rounded-lg shadow-md"
          src={assets.about_img}
          alt=""
        />

        {/* Text Right */}
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
          <p>
            I am a Frontend Developer skilled in React.js and modern web technologies. I have built an e-commerce website with features like product listing, cart, and responsive design.
          </p>
          <p>
            I am passionate about creating user-friendly and responsive web applications that provide a smooth user experience. I continuously learn and improve my skills by working on real-world projects.
          </p>
          <b className='text-gray-800'>Our Mission</b>
          <p>
            Our mission is to provide high-quality products with a seamless and user-friendly shopping experience. We aim to make online shopping simple, fast, and accessible for everyone. Customer satisfaction and trust are our top priorities.
          </p>
        </div>

      </div>

      {/* 🔥 Extra Features Section */}
      <div className='grid grid-cols-1 sm:grid-cols-3 gap-6 px-4 md:px-0'>

        <div className='border p-6 text-center rounded-lg shadow-sm mb-5'>
          <h3 className='font-semibold text-lg mb-2'>Fast Delivery</h3>
          <p className='text-gray-600 text-sm'>
            We ensure quick and reliable delivery for all your orders.
          </p>
        </div>

        <div className='border p-6 text-center rounded-lg shadow-sm mb-5'>
          <h3 className='font-semibold text-lg mb-2'>Secure Payment</h3>
          <p className='text-gray-600 text-sm'>
            Your payments are safe with our trusted and secure system.
          </p>
        </div>

        <div className='border p-6 text-center rounded-lg shadow-sm mb-5'>
          <h3 className='font-semibold text-lg mb-2'>Best Quality</h3>
          <p className='text-gray-600 text-sm'>
            We provide high-quality products with great customer satisfaction.
          </p>
        </div>

      </div>
      <NewsLetter/>
    </div>
  )
}

export default About