import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext';
import ProductItems from './ProductItems'

function ReletedProducts({ category, subCategory }) {

  const { products } = useContext(ShopContext);
  const [releted, setReleted] = useState([]);

  useEffect(() => {
    if (products.length > 0) {

      let productCopy = products.filter(
        (item) => item.category === category && item.subCategory === subCategory
      );

      setReleted(productCopy.slice(0, 5)); //  max 5 products

    }
  }, [products, category, subCategory]);

  return (
    <div className='my-20'>

      {/*  Heading */}
      <h2 className='text-2xl font-semibold mb-6 text-center'>
        Related Products
      </h2>

      {/*  Products Grid */}
      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>

        {releted.map((item) => (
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

export default ReletedProducts