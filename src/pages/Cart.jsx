import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext';
import Title from "../components/Title";
import { assets } from '../assets/frontend_assets/assets';
import { useNavigate } from 'react-router-dom'; 

function Cart() {

  const {
    products,
    currency,
    cartItems,
    removeFromCart,
    updateQuantity
  } = useContext(ShopContext);

  const navigate = useNavigate();

  const [cartData, setCartData] = useState([]);

  useEffect(() => {
    const tempData = [];

    for (const itemId in cartItems) {
      for (const size in cartItems[itemId]) {
        if (cartItems[itemId][size] > 0) {
          tempData.push({
            _id: itemId,
            size: size,
            quantity: cartItems[itemId][size]
          });
        }
      }
    }

    setCartData(tempData);

  }, [cartItems]);

  const getTotal = () => {
    let total = 0;

    cartData.forEach(item => {
      const product = products.find(
        p => p._id.toString() === item._id.toString()
      );
      if (product) {
        total += product.price * item.quantity;
      }
    });

    return total;
  };

  return (
    <div className='border-t pt-14'>

      <div className='text-2xl mb-5'>
        <Title text1={'YOUR'} text2={'CART'} />
      </div>

      <div>
        {
          cartData.length === 0 ? (
            <p>Your cart is empty</p>
          ) : (
            cartData.map((item, index) => {

              const productData = products.find(
                p => p._id.toString() === item._id.toString()
              );
              if (!productData) return null;

              return (
                <div key={index} className='py-4 border-t border-b flex justify-between items-center'>

                  {/* LEFT */}
                  <div className='flex items-center gap-4'>
                    <img className='w-20' src={productData.image[0]} alt='' />

                    <div>
                      <p>{productData.name}</p>
                      <p>{currency}{productData.price}</p>
                      <p className='border px-2 py-1 mt-1'>Size: {item.size}</p>
                    </div>
                  </div>

                  {/* RIGHT */}
                  <div className='flex items-center gap-6'>

                    <input
                      type='number'
                      min={1}
                      value={item.quantity}
                      onChange={(e) =>
                        updateQuantity(item._id, item.size, Number(e.target.value))
                      }
                      className='border w-14 text-center'
                    />

                    <img
                      onClick={() => removeFromCart(item._id, item.size)}
                      className='w-5 cursor-pointer'
                      src={assets.bin_icon}
                      alt='delete'
                    />

                  </div>

                </div>
              )
            })
          )
        }
      </div>

      {/* TOTAL */}
      <div className='mt-10 text-right'>
        <p>Subtotal: {currency}{getTotal()}</p>
        <p>Delivery: {currency}10</p>
        <p className='font-bold'>Total: {currency}{getTotal() + 10}</p>
      </div>

      {/* 🔥 BUTTON (FIXED) */}
      <div className='text-right'>
        <button
          onClick={() => navigate('/placeorder')}   // ✅ ONLY navigation
          className='bg-black text-white px-6 py-2 mt-5'
        >
          PROCEED TO CHECKOUT
        </button>
      </div>

    </div>
  )
}

export default Cart;