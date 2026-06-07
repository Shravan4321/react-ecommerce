import { useState, useEffect, useRef, useContext } from 'react'
import { assets } from '../assets/frontend_assets/assets'
import { Link, NavLink } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'
// import { ShopContext } from '../context/Shopcontext'

function Navbar() {

  const [visible, setVisible] = useState(false)
  const [showProfile, setShowProfile] = useState(false)
  const profileRef = useRef()
  // const{setShowSearch}=useContext(ShopContext);
  const {setShowSearch,getCartCount} = useContext(ShopContext);

  // 👉 Close profile on outside click + ESC
  useEffect(() => {

    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfile(false)
      }
    }

    const handleEsc = (event) => {
      if (event.key === "Escape") {
        setShowProfile(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    document.addEventListener("keydown", handleEsc)

    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
      document.removeEventListener("keydown", handleEsc)
    }

  }, [])

  const navClass = ({ isActive }) =>
    `flex flex-col items-center gap-1 transition-all duration-300 
     ${isActive ? "text-black font-semibold" : "text-gray-700 hover:text-black"}`

  const hrClass = ({ isActive }) =>
    `w-2/4 border-none h-[1.5px] bg-black transition-all duration-300 
     ${isActive ? "block" : "hidden group-hover:block"}`

  return (
    <div className='relative z-50 flex justify-between items-center py-4 font-medium px-6'>

      {/* LOGO */}
      <Link to="/">
        <img src={assets.logo} alt="logo" className='w-24 sm:w-32 cursor-pointer' />
      </Link>

      {/* DESKTOP NAV */}
      <ul className='hidden sm:flex gap-6 text-sm'>

        <NavLink to='/' className={navClass}>
          {({ isActive }) => (
            <div className="flex flex-col items-center group">
              <p>Home</p>
              <hr className={hrClass({ isActive })} />
            </div>
          )}
        </NavLink>

        <NavLink to='/collection' className={navClass}>
          {({ isActive }) => (
            <div className="flex flex-col items-center group">
              <p>Collection</p>
              <hr className={hrClass({ isActive })} />
            </div>
          )}
        </NavLink>

        <NavLink to='/about' className={navClass}>
          {({ isActive }) => (
            <div className="flex flex-col items-center group">
              <p>About</p>
              <hr className={hrClass({ isActive })} />
            </div>
          )}
        </NavLink>

        <NavLink to='/contact' className={navClass}>
          {({ isActive }) => (
            <div className="flex flex-col items-center group">
              <p>Contact</p>
              <hr className={hrClass({ isActive })} />
            </div>
          )}
        </NavLink>

      </ul>

      {/* RIGHT SIDE */}
      <div className='flex items-center gap-6'>

        {/* SEARCH */}
        <img onClick={()=>setShowSearch(true)} src={assets.search_icon} className='w-5 cursor-pointer' alt="search" />

        {/* PROFILE */}
        <div className='relative' ref={profileRef}>
         <Link to='/login'> <img 
            src={assets.profile_icon} 
            className='w-5 cursor-pointer' 
            alt="profile"
            onClick={() => setShowProfile(!showProfile)}
          /></Link>

          {showProfile && (
            <div className='absolute right-0 top-full mt-3 z-[999]'>
              <div className='flex flex-col gap-2 py-3 px-4 bg-white text-gray-700 rounded shadow-md w-36 items-center'>
                <p className='cursor-pointer hover:text-black'>My Profile</p>
                <p className='cursor-pointer hover:text-black'>Orders</p>
                <p className='cursor-pointer hover:text-black'>Logout</p>
              </div>
            </div>
          )}
        </div>

        {/* CART */}
        <Link to='/cart' className='relative'>
          <img src={assets.cart_icon} className="w-5 min-w-5" alt='cart' />
          <p className='absolute right-[-5px] bottom-[-5px] w-4 text-center leading-4 bg-black text-white aspect-square rounded-full text-[8px]'>
            {getCartCount()}
          </p>
        </Link>

        {/* MENU ICON */}
        <img 
          onClick={() => setVisible(true)} 
          src={assets.menu_icon} 
          className="w-5 cursor-pointer sm:hidden" 
          alt='menu'
        />

      </div>

      {/* OVERLAY */}
      {visible && (
        <div 
          onClick={() => setVisible(false)}
          className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40"
        ></div>
      )}

      {/* SIDEBAR */}
      <div className={`fixed top-0 right-0 bottom-0 bg-white z-50 transition-all duration-300 
        ${visible ? "w-[70%] sm:w-[40%]" : "w-0 pointer-events-none"} overflow-hidden`}>

        {/* CLOSE */}
        <div className='flex justify-end p-4'>
          <img 
            onClick={() => setVisible(false)} 
            src={assets.cross_icon} 
            className='w-5 cursor-pointer' 
            alt="close"
          />
        </div>

        {/* MENU */}
        <div className='flex flex-col items-center gap-6 mt-10 text-lg'>

          <NavLink onClick={()=>setVisible(false)} to='/'>Home</NavLink>
          <NavLink onClick={()=>setVisible(false)} to='/collection'>Collection</NavLink>
          <NavLink onClick={()=>setVisible(false)} to='/about'>About</NavLink>
          <NavLink onClick={()=>setVisible(false)} to='/contact'>Contact</NavLink>

        </div>

      </div>

    </div>
  )
}

export default Navbar