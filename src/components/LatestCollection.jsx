import { useContext, useEffect, useState } from 'react'
import Title from './Title'
import ProductItems from './ProductItems'
import { ShopContext } from '../context/ShopContext';
function LatestCollection() {

  // const { products } = useContext(ShopContext);
  const{products} = useContext(ShopContext);
  const [latestProducts, setLatestProducts] = useState([]);

  useEffect(() => {
    setLatestProducts(products.slice(0, 10));
  }, [products]);

  return (
    <div className='my-10'>

      {/* TITLE */}
      <div className='text-center py-8 text-3xl'>
        <Title text1={'LATEST'} text2={'COLLECTION'} />
        
        <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600'>
          Latest fashion products just arrived. Explore now!
        </p>
      </div>

      {/* PRODUCTS */}
      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>

        {latestProducts.map((item) => (
          <ProductItems 
            key={item._id}
            id={item._id}
            image={item.image}
            name={item.name}
            price={item.price}
          />
        ))}

      </div>

    </div>
  )
}

export default LatestCollection