import { assets } from "../assets/frontend_assets/assets"

function Hero() {
  return (
    <div className='flex flex-col sm:flex-row border border-gray-400'>
      
      {/* LEFT SIDE */}
      <div className='w-full sm:w-1/2 flex items-center justify-center py-10 sm:py-0'>
        
        <div className='text-[#414141] space-y-4'>

          {/* TOP LINE + TEXT */}
          <div className='flex items-center gap-2'>
            <span className='w-8 md:w-11 h-[2px] bg-[#414141]'></span>
            <p className='font-medium text-sm md:text-base leading-none'>
              OUR BESTSELLERS
            </p>
          </div>

          {/* HEADING */}
          <h1 className='prata-regular text-3xl sm:text-4xl lg:text-5xl leading-tight'>
            Latest Arrivals
          </h1>

          {/* BUTTON STYLE */}
          <div className='flex items-center gap-2 cursor-pointer group'>
            <p className='font-semibold text-sm md:text-base group-hover:text-black transition'>
              SHOP NOW
            </p>
            <span className='w-8 md:w-11 h-[2px] bg-[#414141] group-hover:bg-black transition'></span>
          </div>

        </div>
      </div>

      {/* RIGHT SIDE IMAGE */}
      <div className='w-full sm:w-1/2'>
        <img 
          className="w-full h-full object-cover" 
          src={assets.hero_img} 
          alt="hero"
        />
      </div>

    </div>
  )
}

export default Hero