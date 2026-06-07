import { Link } from "react-router-dom";

function ProductItems({ id, image, name, price }) {
  return (
    <Link to={`/product/${id}`} className='text-gray-700 cursor-pointer'>

      <div className='overflow-hidden rounded'>
        <img 
          src={image[0]} 
          alt="" 
          className='hover:scale-110 transition ease-in-out w-full'
        />
      </div>

      <p className='pt-3 pb-1 text-sm'>{name}</p>

      <p className='text-sm font-medium'>₹{price}</p>

    </Link>
  )
}

export default ProductItems