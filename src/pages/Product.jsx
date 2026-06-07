import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
// import { ShopContext } from '../context/Shopcontext';
import { ShopContext } from '../context/ShopContext';
import { assets } from '../assets/frontend_assets/assets';
import ReletedProducts from '../components/ReletedProducts';

function Product() {

  const { productId } = useParams();
  const { products, currency, addToCart } = useContext(ShopContext);

  const [productData, setProductData] = useState(null);
  const [image, setImage] = useState('');
  const [size, setSize] = useState('');
  const [tab, setTab] = useState('description');

  //  product load
  useEffect(() => {
    const found = products.find(item => item._id === productId);

    if (found) {
      setProductData(found);
      setImage(found.image[0]);
    }
  }, [productId, products]);

  //  add to cart handler
  const handleAddToCart = () => {
    if (!size) {
      alert("Please select size");
      return;
    }
    addToCart(productData._id, size);
  };

  if (!productData) return <div>Loading...</div>;

  return (
    <>
      {/* 🔹 TOP SECTION */}
      <div className='pt-10 flex flex-col sm:flex-row gap-10'>

        {/* LEFT IMAGES */}
        <div className='flex sm:flex-col gap-3'>
          {productData.image.map((item, index) => (
            <img
              key={index}
              src={item}
              onClick={() => setImage(item)}
              className={`w-20 h-20 object-cover cursor-pointer border ${
                item === image ? "border-black" : ""
              }`}
              alt=''
            />
          ))}
        </div>

        {/* MAIN IMAGE */}
        <div className='flex-1 flex justify-center'>
          <img
            src={image}
            className='w-[300px] h-[400px] object-cover'
            alt=''
          />
        </div>

        {/* PRODUCT INFO */}
        <div className='flex-1'>

          <h1 className='font-medium text-2xl mt-2'>
            {productData.name}
          </h1>

          {/* ⭐ Rating */}
          <div className='flex items-center gap-1 mt-2'>
            <img src={assets.star_icon} className="w-3 h-3" />
            <img src={assets.star_icon} className="w-3 h-3" />
            <img src={assets.star_icon} className="w-3 h-3" />
            <img src={assets.star_icon} className="w-3 h-3" />
            <img src={assets.star_dull_icon} className="w-3 h-3" />
            <p className='pl-2'>(122)</p>
          </div>

          {/* 💰 Price */}
          <p className='mt-5 text-3xl font-medium'>
            {currency}{productData.price}
          </p>

          {/*  Description */}
          <p className='mt-4 text-gray-500 md:w-4/5'>
            {productData.description}
          </p>

          {/* Size */}
          <div className='flex flex-col gap-4 my-8'>
            <p>Select size</p>

            <div className='flex gap-4'>
              {productData.sizes.map((item, index) => (
                <button
                  key={index}
                  onClick={() => setSize(item)}
                  className={`border py-2 px-4 bg-gray-100 cursor-pointer ${
                    item === size ? 'border-orange-400' : ''
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* 🛒 Button */}
          <button
            onClick={handleAddToCart}
            className='bg-black text-white px-8 py-3 text-sm active:bg-gray-700 cursor-pointer rounded'
          >
            ADD TO CART
          </button>

          <hr className='mt-8 sm:w-4/5'/>

          {/* Info */}
          <div className='text-sm text-gray-500 mt-5 flex flex-col gap-1'>
            <p>100% Original product.</p>
            <p>Cash on delivery is available on this product</p>
            <p>Easy return and exchange policy within 7 days.</p>
          </div>

        </div>
      </div>

      {/*  TABS SECTION */}
      <div className='mt-20'>

        {/* Tabs */}
        <div className='flex'>
          <button
            onClick={() => setTab('description')}
            className={`border px-5 py-3 text-sm cursor-pointer ${
              tab === 'description' ? 'bg-black text-white' : ''
            }`}
          >
            Description
          </button>

          <button
            onClick={() => setTab('review')}
            className={`border px-5 py-3 text-sm cursor-pointer ${
              tab === 'review' ? 'bg-black text-white' : ''
            }`}
          >
            Review (122)
          </button>
        </div>

        {/* Content */}
        <div className='border p-5 text-sm text-gray-600'>
          {tab === 'description' ? (
            <p>{productData.description}</p>
          ) : (
            <p>No reviews yet. Be the first to review this product.</p>
          )}
        </div>

      </div>

      {/*  RELATED PRODUCTS (alag section) */}
      <ReletedProducts 
        category={productData.category} 
        subCategory={productData.subCategory} 
      />

    </>
  );
}

export default Product;